// Sales Specialist portal API: /api/data?route=sales/<op>   (signed in with the partner token; a pending portal can be viewed and its profile completed, the rest needs activation)
//   me             everything the portal shows: profile, schools, calls, call plan, airtime, analytics, earnings, saved bank (masked)
//   lead-save      add or update one school (POST {id?, ...fields, deal_value?}); a won school with a deal value creates a pending commission
//   lead-bulk      save many rows from the spreadsheet or a paste (POST {rows:[...]}); rows with an id update, others are added
//   lead-delete    remove a school (POST {id})
//   call-log       record a conversation: call, WhatsApp chat, visit, email (POST)
//   slot-done      tick a call time off (POST {id, done})
//   profile        airtime phone number, network, daily target (POST)
//   airtime        ask for airtime (POST {amount, reason})
import { sendOk, sendErr, sendMethodNotAllowed, setCors, readBody } from "../_helpers/response.js";
import { getSupabase, supabaseEnabled } from "../_helpers/supabase.js";
import { partnerIdFromToken, getSettings, effectiveRate, decryptText, maskAccount } from "../_helpers/partners.js";
import { checkRateLimit } from "../_helpers/rateLimit.js";
import { notifyAdmin } from "../_helpers/mail.js";

export const LEAD_STATUS = ["new", "contacted", "interested", "demo", "negotiating", "won", "lost", "no_answer"];
export const KINDS = ["school", "tutorial_centre", "individual"];
export const CHANNELS = ["call", "whatsapp", "visit", "email", "sms"];
export const OUTCOMES = ["no_answer", "busy", "wrong_number", "call_back", "interested", "not_interested", "demo_booked", "won", "message_sent", "replied"];
export const NETWORKS = ["MTN", "Airtel", "Glo", "9mobile"];
const AIRTIME_MIN = 100, AIRTIME_MAX = 2000;
const H = 3600000, D = 86400000;
const lagosDay = (ms) => new Date(ms + H).toISOString().slice(0, 10);

const s = (v, n) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, n);
const phoneOf = (v) => { const p = String(v ?? "").replace(/[^\d+]/g, "").slice(0, 16); return p.replace(/\D/g, "").length >= 7 ? p : ""; };
const dateOf = (v) => { if (!v) return null; const t = new Date(v); return Number.isFinite(t.getTime()) ? t.toISOString() : null; };
const num = (v, lo, hi) => { const n = Math.floor(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : null; };

export async function logSales(sb, specialistId, type, text, actor, leadId = null) {
  try { await sb.from("sales_events").insert({ specialist_id: specialistId, lead_id: leadId, type, text: String(text).slice(0, 400), actor }); } catch { /* best effort */ }
}

// The partner who is signed in and who has a sales portal: active, or pending (signed up, waiting for the team to switch it on).
async function authed(req, res) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const id = partnerIdFromToken(token);
  if (!id) { sendErr(res, "Session expired. Please sign in again.", 401); return null; }
  const sb = getSupabase();
  const { data: p } = await sb.from("partners").select("*").eq("id", id).maybeSingle();
  if (!p || p.status === "suspended") { sendErr(res, "This account is not active.", 401); return null; }
  const { data: sp } = await sb.from("sales_specialists").select("*").eq("partner_id", id).maybeSingle();
  if (!sp) { sendErr(res, "Your sales portal has not been activated yet. We will email you the moment it is.", 403); return null; }
  if (sp.status !== "active" && sp.status !== "pending") { sendErr(res, "Your sales portal is paused. Please contact the team.", 403); return null; }
  return { p, sp };
}

const leadRow = (b, specialistId) => {
  const status = LEAD_STATUS.includes(b.status) ? b.status : "new";
  const r = {
    school_name: s(b.school_name ?? b.name, 120), kind: KINDS.includes(b.kind) ? b.kind : "school",
    contact_name: s(b.contact_name, 80) || null, contact_role: s(b.contact_role, 60) || null,
    phone: phoneOf(b.phone) || null, whatsapp: phoneOf(b.whatsapp) || null, email: s(b.email, 120).toLowerCase() || null,
    city: s(b.city, 60) || null, state: s(b.state, 40) || null, students_estimate: num(b.students_estimate, 0, 100000),
    status, next_action: s(b.next_action, 160) || null, follow_up_at: dateOf(b.follow_up_at), notes: s(b.notes, 800) || null,
    updated_at: new Date().toISOString(),
  };
  return { ...r, specialist_id: specialistId };
};

// Deal value and commission for a school that was won. Locked once the team has approved or paid it.
const dealPatch = (ex, status, valueIn, rate) => {
  if (["approved", "paid"].includes(ex.commission_status)) return {};
  const value = valueIn === undefined ? Number(ex.deal_value || 0) : (num(valueIn, 0, 100000000) || 0);
  if (status !== "won") return { deal_value: value, commission_amount: null, commission_status: null, won_at: null };
  return {
    deal_value: value, won_at: ex.won_at || new Date().toISOString(),
    commission_amount: value > 0 ? Math.round((value * rate) / 100) : null,
    commission_status: value > 0 ? "pending" : null,
  };
};

export async function portalData(sp, p) {
  const sb = getSupabase();
  const [leads, calls, slots, air, evs] = await Promise.all([
    sb.from("sales_leads").select("*").eq("specialist_id", sp.id).order("updated_at", { ascending: false }).limit(2000),
    sb.from("sales_calls").select("*").eq("specialist_id", sp.id).order("happened_at", { ascending: false }).limit(1500),
    sb.from("sales_slots").select("*").eq("specialist_id", sp.id).order("starts_at", { ascending: true }).limit(500),
    sb.from("sales_airtime").select("*").eq("specialist_id", sp.id).order("requested_at", { ascending: false }).limit(100),
    sb.from("sales_events").select("*").eq("specialist_id", sp.id).order("created_at", { ascending: false }).limit(60),
  ]);
  const L = leads.data || [], C = calls.data || [], S = slots.data || [], A = air.data || [];
  const now = Date.now();
  const days = 14;
  const dayKeys = Array.from({ length: days }, (_, i) => lagosDay(now - (days - 1 - i) * D));
  const perDay = Object.fromEntries(dayKeys.map((k) => [k, { day: k, calls: 0, connected: 0, won: 0 }]));
  const connected = (c) => !["no_answer", "busy", "wrong_number"].includes(c.outcome);
  for (const c of C) { const k = lagosDay(new Date(c.happened_at).getTime()); if (perDay[k]) { perDay[k].calls++; if (connected(c)) perDay[k].connected++; if (c.outcome === "won") perDay[k].won++; } }
  const today = lagosDay(now);
  const callsToday = C.filter((c) => lagosDay(new Date(c.happened_at).getTime()) === today).length;
  const byStatus = {}; for (const st of LEAD_STATUS) byStatus[st] = 0;
  for (const l of L) byStatus[l.status] = (byStatus[l.status] || 0) + 1;
  const won = byStatus.won || 0;
  const conn = C.filter(connected).length;
  const settings = await getSettings();
  const wonLeads = L.filter((l) => l.status === "won");
  const sumBy = (st) => wonLeads.filter((l) => l.commission_status === st).reduce((n, l) => n + Number(l.commission_amount || 0), 0);
  const earnings = { pending: sumBy("pending"), approved: sumBy("approved"), paid: sumBy("paid"), needsValue: wonLeads.filter((l) => !(Number(l.deal_value) > 0)).length, dealValue: wonLeads.reduce((n, l) => n + Number(l.deal_value || 0), 0) };
  return {
    specialist: { id: sp.id, status: sp.status, airtimePhone: sp.airtime_phone || "", airtimeNetwork: sp.airtime_network || "", dailyTarget: sp.daily_target || 20, activatedAt: sp.activated_at },
    partner: { name: p.full_name, email: p.email, code: p.referral_code, rate: effectiveRate(p, settings), bank: { bankName: p.bank_name || "", accountName: p.account_name || "", accountMasked: maskAccount(decryptText(p.account_number_enc)), saved: !!p.account_number_enc } },
    leads: L, calls: C, slots: S, airtime: A, events: evs.data || [],
    stats: {
      schools: L.length, calls: C.length, callsToday, target: sp.daily_target || 20, connectRate: C.length ? Math.round((conn / C.length) * 100) : 0,
      won, winRate: L.length ? Math.round((won / L.length) * 100) : 0, interested: (byStatus.interested || 0) + (byStatus.demo || 0) + (byStatus.negotiating || 0),
      dueFollowUps: L.filter((l) => l.follow_up_at && new Date(l.follow_up_at).getTime() <= now && !["won", "lost"].includes(l.status)).length,
      upcomingSlots: S.filter((x) => !x.done && new Date(x.starts_at).getTime() >= now - H).length,
      byStatus, perDay: dayKeys.map((k) => perDay[k]), earnings,
    },
    options: { statuses: LEAD_STATUS, kinds: KINDS, channels: CHANNELS, outcomes: OUTCOMES, networks: NETWORKS, airtimeMin: AIRTIME_MIN, airtimeMax: AIRTIME_MAX },
  };
}

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (!supabaseEnabled()) return sendErr(res, "Not available right now.", 503);
  const op = String(req.query?.op || "");
  const a = await authed(req, res);
  if (!a) return;
  const { p, sp } = a;
  const sb = getSupabase();
  const actor = `specialist:${p.full_name || p.email}`;
  try {
    if (op === "me") {
      await sb.from("partners").update({ last_seen: new Date().toISOString(), inactivity_warned_at: null }).eq("id", p.id);
      return sendOk(res, await portalData(sp, p));
    }
    if (req.method !== "POST") return sendMethodNotAllowed(res);
    // Signed up but not switched on yet: they can see the portal and complete their profile, nothing else.
    if (sp.status === "pending" && op !== "profile") return sendErr(res, "Your portal is waiting for activation. Our team will switch it on and email you. Until then you can complete your profile in Settings.", 403);
    if (!(await checkRateLimit(`sales:${p.id}`, 400, 3600)).allowed) return sendErr(res, "Too many changes in a short time. Please wait a moment.", 429);
    const b = readBody(req);

    if (op === "lead-save") {
      const row = leadRow(b, sp.id);
      if (row.school_name.length < 2) return sendErr(res, "Enter the name of the school.");
      if (b.id) {
        const { data: ex } = await sb.from("sales_leads").select("id,deal_value,commission_status,won_at").eq("id", String(b.id)).eq("specialist_id", sp.id).maybeSingle();
        if (!ex) return sendErr(res, "Could not save that school.");
        Object.assign(row, dealPatch(ex, row.status, b.deal_value, effectiveRate(p, await getSettings())));
        const { data, error } = await sb.from("sales_leads").update(row).eq("id", String(b.id)).eq("specialist_id", sp.id).select().maybeSingle();
        if (error || !data) return sendErr(res, "Could not save that school.");
        await logSales(sb, sp.id, "lead_update", `${row.school_name}: ${row.status.replace("_", " ")}`, actor, data.id);
        if (row.status === "won") await notifyAdmin("Sales: school won", `${p.full_name} marked ${row.school_name} as won.`).catch(() => {});
        return sendOk(res, { lead: data });
      }
      const { data, error } = await sb.from("sales_leads").insert({ ...row, source: "portal", created_by: actor }).select().maybeSingle();
      if (error) return sendErr(res, "Could not add that school.");
      await logSales(sb, sp.id, "lead_added", `Added ${row.school_name}`, actor, data.id);
      return sendOk(res, { lead: data });
    }

    if (op === "lead-bulk") {
      const rows = (Array.isArray(b.rows) ? b.rows : []).slice(0, 300);
      if (!rows.length) return sendErr(res, "There is nothing to save.");
      let added = 0, updated = 0, skipped = 0;
      for (const r of rows) {
        const row = leadRow(r, sp.id);
        if (row.school_name.length < 2) { skipped++; continue; }
        if (r.id) {
          const { data } = await sb.from("sales_leads").update(row).eq("id", String(r.id)).eq("specialist_id", sp.id).select("id").maybeSingle();
          if (data) updated++; else skipped++;
        } else {
          const { error } = await sb.from("sales_leads").insert({ ...row, source: b.source === "paste" ? "paste" : "sheet", created_by: actor });
          if (error) skipped++; else added++;
        }
      }
      await logSales(sb, sp.id, "lead_bulk", `Spreadsheet saved: ${added} added, ${updated} updated`, actor);
      return sendOk(res, { added, updated, skipped });
    }

    if (op === "lead-delete") {
      const { data: l } = await sb.from("sales_leads").select("school_name").eq("id", String(b.id || "")).eq("specialist_id", sp.id).maybeSingle();
      if (!l) return sendErr(res, "School not found.", 404);
      await sb.from("sales_leads").delete().eq("id", String(b.id)).eq("specialist_id", sp.id);
      await logSales(sb, sp.id, "lead_deleted", `Removed ${l.school_name}`, actor);
      return sendOk(res, {});
    }

    if (op === "call-log") {
      const channel = CHANNELS.includes(b.channel) ? b.channel : "call";
      const outcome = OUTCOMES.includes(b.outcome) ? b.outcome : "no_answer";
      let lead = null;
      if (b.leadId) {
        const { data } = await sb.from("sales_leads").select("*").eq("id", String(b.leadId)).eq("specialist_id", sp.id).maybeSingle();
        lead = data;
      }
      if (!lead) return sendErr(res, "Choose the school this conversation was with.");
      const summary = s(b.summary, 2000);
      if (channel !== "call" && summary.length < 3) return sendErr(res, "Write a short note about the conversation.");
      const followUp = dateOf(b.follow_up_at);
      const { error } = await sb.from("sales_calls").insert({
        specialist_id: sp.id, lead_id: lead.id, channel, direction: b.direction === "inbound" ? "inbound" : "outbound", outcome,
        duration_min: num(b.duration_min, 0, 600), summary: summary || null, next_step: s(b.next_step, 200) || null, follow_up_at: followUp,
        happened_at: dateOf(b.happened_at) || new Date().toISOString(),
      });
      if (error) return sendErr(res, "Could not save the conversation.");
      const nextStatus = outcome === "won" ? "won" : outcome === "not_interested" ? "lost" : outcome === "demo_booked" ? "demo" : outcome === "interested" ? "interested" : ["no_answer", "busy", "wrong_number"].includes(outcome) ? (lead.status === "new" ? "no_answer" : lead.status) : lead.status === "new" ? "contacted" : lead.status;
      await sb.from("sales_leads").update({ status: nextStatus, next_action: s(b.next_step, 160) || lead.next_action, follow_up_at: followUp || (["won", "lost"].includes(nextStatus) ? null : lead.follow_up_at), last_contact_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq("id", lead.id);
      await logSales(sb, sp.id, "conversation", `${channel} with ${lead.school_name}: ${outcome.replace(/_/g, " ")}`, actor, lead.id);
      if (outcome === "won") await notifyAdmin("Sales: school won", `${p.full_name} won ${lead.school_name}.`).catch(() => {});
      return sendOk(res, await portalData(sp, p));
    }

    if (op === "slot-done") {
      await sb.from("sales_slots").update({ done: !!b.done }).eq("id", String(b.id || "")).eq("specialist_id", sp.id);
      return sendOk(res, {});
    }

    if (op === "profile") {
      const phone = phoneOf(b.airtimePhone);
      if (b.airtimePhone && !phone) return sendErr(res, "Enter a valid phone number for airtime.");
      const network = NETWORKS.includes(b.airtimeNetwork) ? b.airtimeNetwork : null;
      const target = num(b.dailyTarget, 1, 200) || sp.daily_target || 20;
      await sb.from("sales_specialists").update({ airtime_phone: phone || null, airtime_network: network, daily_target: target }).eq("id", sp.id);
      await logSales(sb, sp.id, "profile", `Airtime number ${phone ? "updated" : "cleared"}${network ? ` (${network})` : ""}`, actor);
      return sendOk(res, await portalData({ ...sp, airtime_phone: phone || null, airtime_network: network, daily_target: target }, p));
    }

    if (op === "airtime") {
      if (!sp.airtime_phone) return sendErr(res, "Add the phone number to receive airtime first (Settings).");
      const amount = num(b.amount, 0, 1000000);
      if (!amount || amount < AIRTIME_MIN || amount > AIRTIME_MAX) return sendErr(res, `Request between N${AIRTIME_MIN} and N${AIRTIME_MAX}.`);
      const { count } = await sb.from("sales_airtime").select("id", { count: "exact", head: true }).eq("specialist_id", sp.id).eq("status", "requested");
      if (count) return sendErr(res, "You already have a request waiting. We will process it first.");
      const reason = s(b.reason, 200) || null;
      const { error } = await sb.from("sales_airtime").insert({ specialist_id: sp.id, amount, phone: sp.airtime_phone, network: sp.airtime_network, reason });
      if (error) return sendErr(res, "Could not send your request.");
      await logSales(sb, sp.id, "airtime", `Requested N${amount} airtime for ${sp.airtime_phone}`, actor);
      await notifyAdmin("Sales: airtime request", `${p.full_name} asked for N${amount} airtime (${sp.airtime_network || "network not set"} ${sp.airtime_phone}).${reason ? ` Reason: ${reason}` : ""}`).catch(() => {});
      return sendOk(res, await portalData(sp, p));
    }

    return sendErr(res, "Unknown request.", 404);
  } catch (e) {
    console.error("[sales]", op, e?.message);
    return sendErr(res, "Something went wrong. Please try again.", 500);
  }
}
