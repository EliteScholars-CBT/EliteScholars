// Admin: people who signed up on the sales portal and are waiting to be activated.
// /api/data?route=admin/sales-signups   (activate them with admin/sales-activate {partnerId})
import { sendOk, sendErr, setCors } from "../_helpers/response.js";
import { getSupabase } from "../_helpers/supabase.js";
import { adminFromToken } from "./admin.js";

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  const who = adminFromToken((req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
  if (!who) return sendErr(res, "Session expired. Please sign in again.", 401);
  if (!(who.owner || (who.perms || []).includes("partners"))) return sendErr(res, "You don't have access to that.", 403);
  try {
    const sb = getSupabase();
    const { data: ev } = await sb.from("events").select("payload,created_at").eq("type", "sales_signup").order("created_at", { ascending: false }).limit(300);
    const ids = [...new Set((ev || []).map((e) => e.payload && e.payload.partner_id).filter(Boolean))];
    if (!ids.length) return sendOk(res, { signups: [] });
    const [{ data: ps }, { data: sps }] = await Promise.all([
      sb.from("partners").select("id,full_name,email,phone,status").in("id", ids),
      sb.from("sales_specialists").select("partner_id,status").in("partner_id", ids),
    ]);
    const done = new Set((sps || []).filter((x) => x.status !== "pending").map((x) => x.partner_id));
    const when = Object.fromEntries((ev || []).map((e) => [e.payload.partner_id, e.created_at]));
    const signups = (ps || []).filter((p) => !done.has(p.id) && p.status !== "suspended").map((p) => ({ partnerId: p.id, name: p.full_name, email: p.email, phone: p.phone || "", at: when[p.id] || null }));
    signups.sort((a, b) => new Date(b.at || 0) - new Date(a.at || 0));
    return sendOk(res, { signups });
  } catch (e) {
    console.error("[admin sales-signups]", e && e.message);
    return sendErr(res, "Could not load sign-ups.", 500);
  }
}
