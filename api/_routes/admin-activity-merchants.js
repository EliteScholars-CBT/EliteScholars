// /api/admin/activity for the Activity tab: the normal student feed (admin-ops "activity") plus what merchants do,
// taken from the marketplace log: sign-ups, logins, listings, orders delivered, payout requests and what admins decided about them.
import adminOps from "./admin-ops.js";
import { getSupabase, supabaseEnabled } from "../_helpers/supabase.js";
import { resolvePeriod } from "../_helpers/periods.js";
import { adminFromToken } from "./admin.js";

const LABEL = {
  signup: "Signed up as a merchant", login: "Logged in to the merchant dashboard", profile: "Updated the business profile", bank: "Saved bank details",
  listing_create: "Created a listing", listing_edit: "Edited a listing", listing_submit: "Submitted a listing for review", listing_pause: "Paused a listing",
  listing_resume: "Put a listing back live", listing_delete: "Deleted a listing", listing_approved: "Listing approved by admin", listing_rejected: "Listing sent back by admin",
  stock: "Updated stock", order_delivered: "Marked an order delivered", review_reply: "Replied to a review", payout_request: "Requested a payout",
  payout_paid: "Payout sent by admin", payout_rejected: "Payout declined by admin", order_refunded: "Order refunded by admin", rate_changed: "Commission rate changed by admin",
  merchant_approve: "Merchant approved by admin", merchant_suspend: "Merchant suspended by admin", merchant_reinstate: "Merchant reinstated by admin",
};
const SKIP = new Set(["checkout_started", "review"]); // those are students acting, not merchants

const humanise = (a) => String(a).replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

// Hover card data for one merchant (?merchant=<id>). Never returns bank details or password data.
async function merchantCard(req, res) {
  const who = adminFromToken((req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
  if (!who) return res.status(401).json({ success: false, error: "auth" });
  const id = String(req.query.merchant || "").replace(/[^a-zA-Z0-9_-]/g, "");
  if (!id || !supabaseEnabled()) return res.status(200).json({ success: false, error: "Not found." });
  const sb = getSupabase();
  const { data: m } = await sb.from("merchants").select("id,email,business_name,owner_name,phone,category,status,commission_rate,last_login,created_at").eq("id", id).maybeSingle();
  if (!m) return res.status(200).json({ success: false, error: "Merchant not found." });
  const [{ data: ls }, { data: os }, { data: lg }] = await Promise.all([
    sb.from("market_listings").select("status").eq("merchant_id", id).limit(500),
    sb.from("market_orders").select("amount,net,status").eq("merchant_id", id).limit(2000),
    sb.from("market_log").select("action,detail,created_at").eq("merchant_id", id).order("created_at", { ascending: false }).limit(3),
  ]);
  const byStatus = {};
  for (const l of ls || []) byStatus[l.status] = (byStatus[l.status] || 0) + 1;
  const paid = (os || []).filter((o) => o.status === "paid");
  return res.status(200).json({ success: true, merchant: {
    ...m, listings: byStatus, listingCount: (ls || []).length, orders: paid.length,
    gross: paid.reduce((a, o) => a + Number(o.amount || 0), 0), net: paid.reduce((a, o) => a + Number(o.net || 0), 0),
    recent: (lg || []).map((r) => ({ at: r.created_at, text: `${LABEL[r.action] || humanise(r.action)}${r.detail ? ` — ${String(r.detail).slice(0, 80)}` : ""}` })),
  } });
}

export default async function handler(req, res) {
  if (req.query && req.query.merchant) return merchantCard(req, res);
  const cap = { code: 200, body: null, headers: {} };
  const proxy = {
    setHeader: (k, v) => { cap.headers[k] = v; },
    status(c) { cap.code = c; return this; },
    json(o) { cap.body = o; return this; },
    end() { return this; },
  };
  await adminOps(req, proxy);
  Object.entries(cap.headers).forEach(([k, v]) => res.setHeader(k, v));
  const out = cap.body;
  const send = (o) => res.status(cap.code).json(o);
  if (!out || !out.success || cap.code !== 200 || !Array.isArray(out.items) || !supabaseEnabled()) return send(out || { success: false, error: "Could not load." });

  try {
    const q = req.query || {};
    const type = String(q.type || "");
    if (type && type !== "merchant" && !type.startsWith("merchant_")) return send(out);
    const per = resolvePeriod(q.range || "today");
    const before = q.before ? new Date(String(q.before)) : null;
    const sb = getSupabase();
    let lq = sb.from("market_log").select("merchant_id,actor,action,detail,created_at").gte("created_at", per.since).order("created_at", { ascending: false }).limit(120);
    if (before && !isNaN(before)) lq = lq.lt("created_at", before.toISOString()); else lq = lq.lte("created_at", per.until);
    const { data: rows } = await lq;
    const needle = String(q.q || "").toLowerCase().replace(/[^a-z0-9@._ -]/g, "").trim();
    const ids = [...new Set((rows || []).map((r) => r.merchant_id).filter(Boolean))];
    const names = {};
    if (ids.length) { const { data: ms } = await sb.from("merchants").select("id,business_name,email").in("id", ids); for (const m of ms || []) names[m.id] = m; }
    const mine = [];
    for (const r of rows || []) {
      if (SKIP.has(r.action)) continue;
      const m = names[r.merchant_id] || {};
      const who = `${m.business_name || "A merchant"} (merchant)`;
      if (needle && !`${who} ${m.email || ""} ${r.actor || ""}`.toLowerCase().includes(needle)) continue;
      const t = String(r.action).startsWith("merchant_") ? r.action : `merchant_${r.action}`;
      if (type && type !== "merchant" && type !== t) continue;
      mine.push({ at: r.created_at, email: r.merchant_id ? `merchant:${r.merchant_id}` : null, who, kind: "event", type: t, text: `${LABEL[r.action] || humanise(r.action)}${r.detail ? ` — ${String(r.detail).slice(0, 140)}` : ""}` });
    }
    // Logins: the merchant's latest login time (one line per merchant, it is the last visit in the period)
    if (!type || type === "merchant" || type === "merchant_login") {
      let mq = sb.from("merchants").select("id,business_name,email,last_login").gte("last_login", per.since).order("last_login", { ascending: false }).limit(60);
      if (before && !isNaN(before)) mq = mq.lt("last_login", before.toISOString()); else mq = mq.lte("last_login", per.until);
      const { data: lg } = await mq;
      for (const m of lg || []) {
        const who = `${m.business_name || "A merchant"} (merchant)`;
        if (needle && !`${who} ${m.email || ""}`.toLowerCase().includes(needle)) continue;
        mine.push({ at: m.last_login, email: `merchant:${m.id}`, who, kind: "event", type: "merchant_login", text: "Logged in to the merchant dashboard" });
      }
    }
    if (!mine.length) return send(out);
    const items = [...out.items, ...mine].sort((a, b) => new Date(b.at) - new Date(a.at));
    const types = [...(out.types || [])];
    if (!before) {
      const tc = {};
      for (const x of mine) tc[x.type] = (tc[x.type] || 0) + 1;
      for (const [name, count] of Object.entries(tc)) types.push({ name, count });
    }
    return send({ ...out, items: items.slice(0, 160), types });
  } catch (e) {
    console.error("[admin activity merchants]", e && e.message);
    return send(out);
  }
}
