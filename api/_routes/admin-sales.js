// Admin view of the Sales Specialist team: /api/data?route=admin/sales-<op>   (needs the "partners" permission)
//   overview       team totals, every specialist with their numbers, people waiting to be activated, airtime queue, live activity
//   specialist     one specialist in full: schools, conversations, call times, airtime, events
//   activate       switch on the portal for an accepted team member (POST {applicationId} or {partnerId}); sets the 30% commission rate
//   set-status     pause or resume a specialist (POST {id, status})
//   settings       daily target and a private note (POST {id, dailyTarget, notes})
//   slot-save      give a specialist a time to call a school (POST {specialistId, startsAt, leadId?, durationMin?, note?})
//   slot-delete    remove a call time (POST {id})
//   lead-assign    add schools for a specialist, or move one (POST {specialistId, rows:[...]} or {leadId, specialistId})
//   deals          every won school with its deal value, commission and the specialist's bank (GET)
//   deal-action    approve, mark paid or reject a commission (POST {id, action})
//   airtime-action approve, mark sent or decline an airtime request (POST {id, action, note})
import { sendOk, sendErr, sendMethodNotAllowed, setCors, readBody } from "../_helpers/response.js";
import { getSupabase } from "../_helpers/supabase.js";
import { adminFromToken } from "./admin.js";
import { sendMail } from "../_helpers/mail.js";
import { isSalesJob } from "../_helpers/hiring.js";
import { logSales, LEAD_STATUS } from "./sales.js";
import { decryptText } from "../_helpers/partners.js";

export const SALES_RATE = 30;
const D = 86400000, H = 3600000;
const lagosDay = (ms) => new Date(ms + H).toISOString().slice(0, 10);
const s = (v, n) => String(v ?? "").trim().slice(0, n);
const dateOf = (v) => { if (!v) return null; const t = new Date(v); return Number.isFinite(t.getTime()) ? t.toISOString() : null; };

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const who = adminFromToken(token);
  if (!who) return sendErr(res, "Session expired. Please sign in again.", 401);
  if (!(who.owner || (who.perms || []).includes("partners"))) return sendErr(res, "You don't have access to that.", 403);
  const op = String(req.query?.op || "");
  const sb = getSupabase();
  const b = req.method === "POST" ? readBody(req) : {};
  const actor = `admin:${who.name || who.id}`;

  try {
    if (op === "overview") {
      const now = Date.now();
      const [spR, leadR, callR, airR, evR, slotR, appR, jobR] = await Promise.all([
        sb.from("sales_specialists").select("*, partners(id,full_name,email,phone,referral_code,status,last_seen)").order("activated_at", { ascending: false }).limit(300),
        sb.from("sales_leads").select("id,specialist_id,school_name,status,follow_up_at,updated_at,created_at").limit(10000),
        sb.from("sales_calls").select("id,specialist_id,outcome,channel,happened_at").order("happened_at", { ascending: false }).limit(10000),
        sb.from("sales_airtime").select("*").order("requested_at", { ascending: false }).limit(300),
        sb.from("sales_events").select("*").order("created_at", { ascending: false }).limit(80),
        sb.from("sales_slots").select("id,specialist_id,starts_at,done").gte("starts_at", new Date(now - 2 * D).toISOString()).limit(2000),
        sb.from("hiring_applications").select("id,name,email,status,job_id,approved_at,joined_at").in("status", ["approved", "joined"]).order("approved_at", { ascending: false }).limit(500),
        sb.from("hiring_jobs").select("id,title,kind").limit(100),
      ]);
      const SP = spR.data || [], L = leadR.data || [], C = callR.data || [], A = airR.data || [], S = slotR.data || [];
      const jobs = Object.fromEntries((jobR.data || []).map((j) => [j.id, j]));
      const today = lagosDay(now);
      const dayKeys = Array.from({ length: 14 }, (_, i) => lagosDay(now - (13 - i) * D));
      const perDay = Object.fromEntries(dayKeys.map((k) => [k, { day: k, calls: 0, won: 0 }]));
      for (const c of C) { const k = lagosDay(new Date(c.happened_at).getTime()); if (perDay[k]) { perDay[k].calls++; if (c.outcome === "won") perDay[k].won++; } }
      const rows = SP.map((x) => {
        const l = L.filter((q) => q.specialist_id === x.id), c = C.filter((q) => q.specialist_id === x.id);
        const connected = c.filter((q) => !["no_answer", "busy", "wrong_number"].includes(q.outcome)).length;
        return {
          id: x.id, partnerId: x.partner_id, name: x.partners?.full_name || "", email: x.partners?.email || "", phone: x.partners?.phone || "", code: x.partners?.referral_code || "",
          status: x.status, activatedAt: x.activated_at, lastSeen: x.partners?.last_seen || null, dailyTarget: x.daily_target, airtimePhone: x.airtime_phone || "", airtimeNetwork: x.airtime_network || "", notes: x.notes || "",
          schools: l.length, won: l.filter((q) => q.status === "won").length, interested: l.filter((q) => ["interested", "demo", "negotiating"].includes(q.status)).length,
          calls: c.length, callsToday: c.filter((q) => lagosDay(new Date(q.happened_at).getTime()) === today).length, callsWeek: c.filter((q) => new Date(q.happened_at).getTime() > now - 7 * D).length,
          connectRate: c.length ? Math.round((connected / c.length) * 100) : 0, overdue: l.filter((q) => q.follow_up_at && new Date(q.follow_up_at).getTime() <= now && !["won", "lost"].includes(q.status)).length,
          pendingSlots: S.filter((q) => q.specialist_id === x.id && !q.done && new Date(q.starts_at).getTime() >= now - H).length,
          airtimeOpen: A.filter((q) => q.specialist_id === x.id && q.status === "requested").length,
        };
      });
      const name = Object.fromEntries(rows.map((r) => [r.id, r.name]));
      const activePartners = new Set(SP.map((x) => x.partner_id));
      const apps = (appR.data || []).filter((a) => isSalesJob(jobs[a.job_id]));
      const emails = apps.map((a) => String(a.email).toLowerCase());
      const { data: partnerRows } = emails.length ? await sb.from("partners").select("id,email,full_name,status").in("email", emails) : { data: [] };
      const byEmail = Object.fromEntries((partnerRows || []).map((q) => [String(q.email).toLowerCase(), q]));
      const candidates = apps.map((a) => {
        const pr = byEmail[String(a.email).toLowerCase()];
        return { applicationId: a.id, name: a.name, email: a.email, job: jobs[a.job_id]?.title || "Sales specialist", status: a.status, partnerId: pr?.id || null, hasAccount: !!pr, active: pr ? activePartners.has(pr.id) : false };
      }).filter((c) => !c.active);
      return sendOk(res, {
        totals: {
          specialists: SP.length, active: SP.filter((x) => x.status === "active").length, schools: L.length, won: L.filter((q) => q.status === "won").length,
          calls: C.length, callsToday: C.filter((q) => lagosDay(new Date(q.happened_at).getTime()) === today).length, openAirtime: A.filter((q) => q.status === "requested").length,
          overdue: rows.reduce((n, r) => n + r.overdue, 0), perDay: dayKeys.map((k) => perDay[k]),
          funnel: LEAD_STATUS.map((st) => ({ status: st, count: L.filter((q) => q.status === st).length })),
        },
        specialists: rows, candidates,
        airtime: A.map((q) => ({ ...q, specialist: name[q.specialist_id] || "" })),
        events: (evR.data || []).map((e) => ({ ...e, specialist: name[e.specialist_id] || "" })),
      });
    }

    if (op === "specialist") {
      const id = String(req.query.id || "");
      const { data: sp } = await sb.from("sales_specialists").select("*, partners(full_name,email,phone,referral_code)").eq("id", id).maybeSingle();
      if (!sp) return sendErr(res, "Not found.", 404);
      const [l, c, sl, a, e] = await Promise.all([
        sb.from("sales_leads").select("*").eq("specialist_id", id).order("updated_at", { ascending: false }).limit(2000),
        sb.from("sales_calls").select("*").eq("specialist_id", id).order("happened_at", { ascending: false }).limit(1000),
        sb.from("sales_slots").select("*").eq("specialist_id", id).order("starts_at", { ascending: false }).limit(300),
        sb.from("sales_airtime").select("*").eq("specialist_id", id).order("requested_at", { ascending: false }).limit(100),
        sb.from("sales_events").select("*").eq("specialist_id", id).order("created_at", { ascending: false }).limit(100),
      ]);
      const { data: comms } = await sb.from("partner_commissions").select("amount,status").eq("partner_id", sp.partner_id).limit(2000);
      const earned = (comms || []).filter((q) => q.status !== "cancelled").reduce((n, q) => n + Number(q.amount || 0), 0);
      const { count: students } = await sb.from("profiles").select("email", { count: "exact", head: true }).eq("referrer_partner_id", sp.partner_id);
      return sendOk(res, { specialist: sp, leads: l.data || [], calls: c.data || [], slots: sl.data || [], airtime: a.data || [], events: e.data || [], partnerBoard: { students: students || 0, earned } });
    }

    if (op === "deals") {
      const { data: rows } = await sb.from("sales_leads").select("id,specialist_id,school_name,city,deal_value,commission_amount,commission_status,won_at,commission_paid_at,status").eq("status", "won").order("won_at", { ascending: false, nullsFirst: false }).limit(1000);
      const ids = [...new Set((rows || []).map((r) => r.specialist_id))];
      const { data: sps } = ids.length ? await sb.from("sales_specialists").select("id, partners(full_name,email,bank_name,account_name,account_number_enc)").in("id", ids) : { data: [] };
      const who2 = Object.fromEntries((sps || []).map((x) => [x.id, x.partners?.full_name || x.partners?.email || ""]));
      const bankOf = Object.fromEntries((sps || []).map((x) => [x.id, x.partners && x.partners.account_number_enc ? { bankName: x.partners.bank_name || "", accountName: x.partners.account_name || "", accountNumber: decryptText(x.partners.account_number_enc) } : null]));
      const deals = (rows || []).map((r) => ({ ...r, specialist: who2[r.specialist_id] || "", bank: bankOf[r.specialist_id] || null }));
      const sum = (st) => deals.filter((d) => d.commission_status === st).reduce((n, d) => n + Number(d.commission_amount || 0), 0);
      return sendOk(res, { deals, totals: { pending: sum("pending"), approved: sum("approved"), paid: sum("paid") } });
    }

    if (req.method !== "POST") return sendMethodNotAllowed(res);

    if (op === "deal-action") {
      const next = { approve: "approved", paid: "paid", reject: "rejected" }[b.action];
      if (!next) return sendErr(res, "Unknown action.");
      const { data: row } = await sb.from("sales_leads").select("id,specialist_id,school_name,commission_amount,commission_status, sales_specialists(partners(full_name,email))").eq("id", String(b.id || "")).maybeSingle();
      if (!row || !row.commission_status) return sendErr(res, "That deal has no commission to action.", 404);
      const ok = { approved: ["pending"], paid: ["approved", "pending"], rejected: ["pending", "approved"] }[next];
      if (!ok.includes(row.commission_status)) return sendErr(res, `This commission is already ${row.commission_status}.`);
      await sb.from("sales_leads").update({ commission_status: next, commission_paid_at: next === "paid" ? new Date().toISOString() : null, updated_at: new Date().toISOString() }).eq("id", row.id);
      await logSales(sb, row.specialist_id, "commission", `Commission of N${row.commission_amount} for ${row.school_name} ${next}`, actor, row.id);
      const pr = row.sales_specialists?.partners;
      if (pr?.email && next !== "approved") {
        await sendMail(pr.email, next === "paid" ? "Your commission has been paid" : "About your commission",
          next === "paid" ? `We paid your commission of N${row.commission_amount} for ${row.school_name}.` : `We could not approve the commission for ${row.school_name}.${b.note ? ` ${s(b.note, 200)}` : ""}`,
          { emoji: next === "paid" ? "💰" : "ℹ️", heading: next === "paid" ? "Commission paid" : "Commission update" }).catch(() => {});
      }
      return sendOk(res, {});
    }

    if (op === "activate") {
      let partner = null, app = null;
      if (b.applicationId) {
        const { data } = await sb.from("hiring_applications").select("id,name,email,status,job_id").eq("id", String(b.applicationId)).maybeSingle();
        app = data;
        if (!app) return sendErr(res, "Application not found.", 404);
        if (!["approved", "joined"].includes(app.status)) return sendErr(res, "This application has not been accepted yet.");
        const { data: pr } = await sb.from("partners").select("*").ilike("email", app.email).maybeSingle();
        partner = pr;
        if (!partner) return sendErr(res, `${app.name} has not created their partner account yet. They must finish sign-up with the link in their acceptance email first.`);
      } else if (b.partnerId) {
        const { data: pr } = await sb.from("partners").select("*").eq("id", String(b.partnerId)).maybeSingle();
        partner = pr;
      }
      if (!partner) return sendErr(res, "Choose a team member to activate.");
      const { data: existing } = await sb.from("sales_specialists").select("id,status").eq("partner_id", partner.id).maybeSingle();
      if (existing) {
        await sb.from("sales_specialists").update({ status: "active" }).eq("id", existing.id);
      } else {
        const { error } = await sb.from("sales_specialists").insert({ partner_id: partner.id, application_id: app?.id || null, status: "active", activated_at: new Date().toISOString() });
        if (error) return sendErr(res, "Could not activate the portal.");
      }
      await sb.from("partners").update({ commission_rate: SALES_RATE, status: "active", updated_at: new Date().toISOString() }).eq("id", partner.id);
      const { data: sp } = await sb.from("sales_specialists").select("id").eq("partner_id", partner.id).maybeSingle();
      await logSales(sb, sp.id, "activated", `Portal activated by ${actor}. Commission set to ${SALES_RATE}% of each school won.`, actor);
      if (!existing) {
        await sendMail(partner.email, "Your Elite Scholars sales portal is ready", `Hi ${String(partner.full_name || "").split(" ")[0] || "there"}, your sales specialist portal is now active. Sign in with your email and password to see your schools sheet, your pipeline and your call times. You earn ${SALES_RATE}% commission on every school and tutorial centre you win for us.`, {
          emoji: "🚀", heading: "Your sales portal is active",
          rows: [["Portal", "elitescholars.site/sales-specialist"], ["Sign in with", partner.email], ["Commission", `${SALES_RATE}% of each school won`]],
          cta: { label: "Open my portal", url: "https://elitescholars.site/sales-specialist" },
        }).catch(() => {});
      }
      return sendOk(res, { message: `Portal activated for ${partner.full_name}.` });
    }

    if (op === "set-status") {
      const st = b.status === "paused" ? "paused" : "active";
      await sb.from("sales_specialists").update({ status: st }).eq("id", String(b.id || ""));
      await logSales(sb, String(b.id), "status", `Portal ${st === "paused" ? "paused" : "resumed"} by ${actor}`, actor);
      return sendOk(res, {});
    }

    if (op === "settings") {
      const patch = {};
      const t = Math.floor(Number(b.dailyTarget));
      if (Number.isFinite(t) && t >= 1 && t <= 200) patch.daily_target = t;
      if (b.notes !== undefined) patch.notes = s(b.notes, 1000) || null;
      await sb.from("sales_specialists").update(patch).eq("id", String(b.id || ""));
      return sendOk(res, {});
    }

    if (op === "slot-save") {
      const startsAt = dateOf(b.startsAt);
      if (!startsAt) return sendErr(res, "Choose a date and time.");
      const sid = String(b.specialistId || "");
      const { data: sp } = await sb.from("sales_specialists").select("id,partner_id").eq("id", sid).maybeSingle();
      if (!sp) return sendErr(res, "Specialist not found.", 404);
      let lead = null;
      if (b.leadId) { const { data } = await sb.from("sales_leads").select("id,school_name").eq("id", String(b.leadId)).eq("specialist_id", sid).maybeSingle(); lead = data; }
      const note = s(b.note, 200) || (lead ? `Call ${lead.school_name}` : null);
      const { error } = await sb.from("sales_slots").insert({ specialist_id: sid, starts_at: startsAt, duration_min: Math.min(240, Math.max(5, Math.floor(Number(b.durationMin)) || 30)), note });
      if (error) return sendErr(res, "Could not save that call time.");
      if (lead) await sb.from("sales_leads").update({ call_slot_at: startsAt, updated_at: new Date().toISOString() }).eq("id", lead.id);
      await logSales(sb, sid, "slot", `Call time set for ${new Date(startsAt).toISOString().slice(0, 16).replace("T", " ")}${note ? `: ${note}` : ""}`, actor, lead?.id || null);
      return sendOk(res, {});
    }

    if (op === "slot-delete") {
      await sb.from("sales_slots").delete().eq("id", String(b.id || ""));
      return sendOk(res, {});
    }

    if (op === "lead-assign") {
      const sid = String(b.specialistId || "");
      const { data: sp } = await sb.from("sales_specialists").select("id").eq("id", sid).maybeSingle();
      if (!sp) return sendErr(res, "Specialist not found.", 404);
      if (b.leadId) {
        await sb.from("sales_leads").update({ specialist_id: sid, updated_at: new Date().toISOString() }).eq("id", String(b.leadId));
        await logSales(sb, sid, "lead_assigned", "A school was assigned to you", actor, String(b.leadId));
        return sendOk(res, {});
      }
      const rows = (Array.isArray(b.rows) ? b.rows : []).slice(0, 200).map((r) => ({
        specialist_id: sid, school_name: s(r.school_name || r.name, 120), kind: "school", contact_name: s(r.contact_name, 80) || null, phone: s(r.phone, 20) || null,
        city: s(r.city, 60) || null, state: s(r.state, 40) || null, status: "new", source: "admin", created_by: actor,
      })).filter((r) => r.school_name.length >= 2);
      if (!rows.length) return sendErr(res, "Add at least one school.");
      await sb.from("sales_leads").insert(rows);
      await logSales(sb, sid, "lead_assigned", `${rows.length} school${rows.length === 1 ? "" : "s"} added for you by the team`, actor);
      return sendOk(res, { added: rows.length });
    }

    if (op === "airtime-action") {
      const status = { approve: "approved", sent: "sent", decline: "declined" }[b.action];
      if (!status) return sendErr(res, "Unknown action.");
      const { data: row } = await sb.from("sales_airtime").select("*, sales_specialists(partner_id, partners(full_name,email))").eq("id", String(b.id || "")).maybeSingle();
      if (!row) return sendErr(res, "Request not found.", 404);
      await sb.from("sales_airtime").update({ status, admin_note: s(b.note, 200) || null, processed_at: new Date().toISOString() }).eq("id", row.id);
      await logSales(sb, row.specialist_id, "airtime", `Airtime request of N${row.amount} ${status}`, actor);
      const pr = row.sales_specialists?.partners;
      if (pr?.email && (status === "sent" || status === "declined")) {
        await sendMail(pr.email, status === "sent" ? "Your airtime has been sent" : "About your airtime request",
          status === "sent" ? `We sent N${row.amount} airtime to ${row.phone}.` : `We could not approve your N${row.amount} airtime request.${b.note ? ` ${s(b.note, 200)}` : ""}`, { emoji: status === "sent" ? "📞" : "ℹ️", heading: status === "sent" ? "Airtime sent" : "Airtime request update" }).catch(() => {});
      }
      return sendOk(res, {});
    }

    return sendErr(res, "Unknown request.", 404);
  } catch (e) {
    console.error("[admin-sales]", op, e?.message);
    return sendErr(res, "Something went wrong. Please try again.", 500);
  }
}
