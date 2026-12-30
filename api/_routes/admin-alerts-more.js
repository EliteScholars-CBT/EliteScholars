// /api/admin/alerts: the original bell items (admin-ops "alerts") plus the queues that used to bypass the bell:
// marketplace listings/ads/payout requests, new merchants, sales sign-ups to activate, new payments, app crashes.
import adminOps from "./admin-ops.js";
import { adminFromToken } from "./admin.js";
import { getSupabase, supabaseEnabled } from "../_helpers/supabase.js";

const TEST_PAYER = "makzoapps@gmail.com";

export default async function handler(req, res) {
  // Run the existing handler but keep its answer so we can add to it.
  const cap = { code: 200, body: null, headers: {} };
  const proxy = {
    setHeader: (k, v) => { cap.headers[k] = v; },
    status(c) { cap.code = c; return this; },
    json(o) { cap.body = o; return this; },
    end() { return this; },
  };
  req.query = { ...req.query, op: "alerts" };
  await adminOps(req, proxy);
  Object.entries(cap.headers).forEach(([k, v]) => res.setHeader(k, v));
  const out = cap.body;
  if (!out || !out.success || cap.code !== 200 || !supabaseEnabled()) return res.status(cap.code).json(out || { success: false, error: "Could not load." });

  try {
    const who = adminFromToken((req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
    const need = (p) => !!who && (who.owner || who.perms.includes(p));
    const sb = getSupabase();
    const counts = { ...(out.counts || {}) };
    const items = [...(out.items || [])];
    const cnt = async (table, apply) => { try { const { count } = await apply(sb.from(table).select("id", { count: "exact", head: true })); return count || 0; } catch { return 0; } };
    const add = (kind, text, tab, at = null) => items.push({ kind, text, at, tab });
    const day = (n) => new Date(Date.now() - n * 86400000).toISOString();
    const s = (n) => (n === 1 ? "" : "s");

    if (need("partners")) {
      const mer = await cnt("merchants", (x) => x.gte("created_at", day(2)));
      const lst = await cnt("market_listings", (x) => x.eq("status", "pending"));
      const ads = await cnt("market_ads", (x) => x.eq("status", "pending"));
      const mpo = await cnt("market_payouts", (x) => x.eq("status", "requested"));
      counts.market = mer + lst + ads + mpo;
      if (mer) add("market", `${mer} new merchant${s(mer)} joined in the last 2 days`, "market");
      if (lst) add("market", `${lst} marketplace listing${s(lst)} waiting for review`, "market");
      if (ads) add("market", `${ads} merchant ad${s(ads)} waiting for review`, "market");
      if (mpo) add("market", `${mpo} merchant payout request${s(mpo)} waiting`, "market");
      const sales = await cnt("sales_specialists", (x) => x.eq("status", "pending"));
      counts.sales = sales;
      if (sales) add("sales", `${sales} sales sign-up${s(sales)} waiting to be activated`, "salesteam");
    }
    if (need("analytics")) {
      try {
        const { data } = await sb.from("payments").select("email,plan,amount,created_at").eq("status", "successful").gte("created_at", day(1)).order("created_at", { ascending: false }).limit(10);
        const rows = (data || []).filter((p) => String(p.email || "").toLowerCase() !== TEST_PAYER);
        counts.payments = rows.length;
        rows.slice(0, 3).forEach((p) => add("payment", `Payment: ${p.email} paid \u20a6${Number(p.amount || 0).toLocaleString("en-NG")} for ${p.plan || "a plan"}`, "analytics", p.created_at));
      } catch { /* ignore */ }
    }
    if (need("status")) {
      const n = await cnt("crash_reports", (x) => x.eq("status", "open").gt("created_at", day(7)));
      counts.crashes = n;
      if (n) add("crash", `${n} app crash report${s(n)} this week`, "status");
    }
    return res.status(200).json({ ...out, counts, items, total: Object.values(counts).reduce((a, n) => a + n, 0) });
  } catch {
    return res.status(200).json(out); // never lose the original alerts if the extra queries fail
  }
}
