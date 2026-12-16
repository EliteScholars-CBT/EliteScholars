// Sales portal sign-up: /api/data?route=sales/signup   (public)
// One form creates the partner account (referral link, earnings) and queues the person for portal activation.
// If the email already has a partner account, the same password lets them join the sales team with it.
// The portal opens right away in a "pending" state; admin sees the queue in Marketplace > Sales team, and activating it sets 30% recurring commission.
import { sendOk, sendErr, sendMethodNotAllowed, setCors, readBody } from "../_helpers/response.js";
import { getSupabase, supabaseEnabled } from "../_helpers/supabase.js";
import { checkRateLimit } from "../_helpers/rateLimit.js";
import { hashPartnerPassword, verifyPartnerPassword, makePartnerCode, makePartnerToken } from "../_helpers/partners.js";
import { notifyAdmin } from "../_helpers/mail.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ip = (req) => req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || "unknown";

export default async function handler(req, res) {
  setCors(res);
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return sendMethodNotAllowed(res);
  if (!supabaseEnabled()) return sendErr(res, "Not available right now.", 503);
  const sb = getSupabase();
  try {
    if (!(await checkRateLimit(`sales-signup:${ip(req)}`, 8, 3600)).allowed) return sendErr(res, "Too many attempts. Try again later.", 429);
    const b = readBody(req);
    const email = String(b.email || "").toLowerCase().trim();
    const name = String(b.name || "").trim().slice(0, 80);
    const phone = String(b.phone || "").trim().slice(0, 25);
    const password = String(b.password || "");
    if (name.length < 2) return sendErr(res, "Enter your full name.");
    if (!EMAIL_RE.test(email)) return sendErr(res, "Enter a valid email address.");
    if (phone.replace(/\D/g, "").length < 10) return sendErr(res, "Enter a valid phone number.");
    if (password.length < 8) return sendErr(res, "Password must be at least 8 characters.");

    let partner = null;
    const { data: existing } = await sb.from("partners").select("id,status,password_hash").eq("email", email).maybeSingle();
    if (existing) {
      if (!verifyPartnerPassword(password, existing.password_hash)) return sendErr(res, "This email already has an account. Use Sign in below, or enter that account's password to join the sales team.", 400);
      if (existing.status === "suspended") return sendErr(res, "This account has been suspended. Contact EliteScholars.", 403);
      partner = existing;
    } else {
      for (let i = 0; i < 6 && !partner; i++) {
        const { data, error } = await sb.from("partners").insert({ email, full_name: name, phone, password_hash: hashPartnerPassword(password), referral_code: makePartnerCode(), status: "pending" }).select("id,status").maybeSingle();
        if (error) { if (error.code === "23505" && !/email/.test(error.message)) continue; return sendErr(res, "Could not create the account. Try again.", 500); }
        partner = data;
      }
      if (!partner) return sendErr(res, "Could not create the account. Try again.", 500);
    }

    const { data: sp } = await sb.from("sales_specialists").select("id,status").eq("partner_id", partner.id).maybeSingle();
    if (!sp) {
      // The portal exists straight away in a waiting state: they can look around and complete their profile until the team activates it.
      await sb.from("sales_specialists").insert({ partner_id: partner.id, status: "pending" });
      const { data: mark } = await sb.from("events").select("id").eq("type", "sales_signup").eq("payload->>partner_id", partner.id).limit(1);
      if (!mark || !mark.length) {
        await sb.from("events").insert({ type: "sales_signup", email, payload: { partner_id: partner.id, name, phone } });
        notifyAdmin("New sales specialist to activate", `${name} signed up for the sales portal and is waiting for activation.`, { emoji: "📞", heading: "Sales signup to activate", rows: [["Name", name], ["Email", email], ["Phone", phone]] }).catch(() => {});
      }
    }
    await sb.from("partners").update({ last_login: new Date().toISOString(), last_seen: new Date().toISOString() }).eq("id", partner.id);
    return sendOk(res, { token: makePartnerToken(partner.id), active: !!(sp && sp.status === "active"), joined: !!existing });
  } catch (e) {
    console.error("[sales-signup]", e && e.message);
    return sendErr(res, "Something went wrong. Please try again.", 500);
  }
}
