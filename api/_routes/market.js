// Student marketplace API: /api/data?route=market/<op>
//   list, item       (public)    browse approved listings and read one with its reviews
//   checkout         (signed in) start a Flutterwave payment (students pay Elite Scholars)
//   my-orders        (signed in) what I bought, with delivery details once paid
//   review           (signed in) rate something I bought
import crypto from "crypto";
import { sendOk, sendErr, sendMethodNotAllowed, setCors, readBody } from "../_helpers/response.js";
import { requireUser, parseSessionToken, tokenFromRequest } from "../_helpers/session.js";
import { rateLimitOk } from "../_helpers/guard.js";
import { getSupabase, supabaseEnabled } from "../_helpers/supabase.js";
import { getFirstName } from "../_helpers/premium.js";
import { stageOf } from "../_helpers/tracking.js";
import { CATEGORIES, TYPES, clean, publicListing, refreshRating, logMarket, imageUrl } from "../_helpers/market.js";
import { sponsoredListings } from "../_helpers/adsManager.js";

const FLW_SECRET_KEY = process.env.FLW_SECRET_KEY;

// The demo listings (review_note "demo-seed") are test data: only the owner account sees or buys them.
const DEMO_VIEWER = "michaelokpegboro@gmail.com";
const isDemo = (l) => l && l.review_note === "demo-seed";
const viewerEmail = (req) => { const p = parseSessionToken(tokenFromRequest(req)); return p && p.email ? String(p.email).toLowerCase() : ""; };
const canSeeDemo = (req) => viewerEmail(req) === DEMO_VIEWER;

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (!supabaseEnabled()) return sendErr(res, "The marketplace is not available right now.", 503);
  const op = String(req.query?.op || "");
  const sb = getSupabase();
  try {
    if (op === "list") {
      if (!(await rateLimitOk(req, res, "marketlist", 200, 3600))) return;
      const q = clean(req.query.q, 60).replace(/[%,()]/g, " ");
      let query = sb.from("market_listings").select("*, merchants(id,business_name,status)").eq("status", "approved");
      if (TYPES.includes(req.query.type)) query = query.eq("type", req.query.type);
      if (CATEGORIES.includes(req.query.category)) query = query.eq("category", req.query.category);
      if (q) query = query.or(`title.ilike.%${q}%,summary.ilike.%${q}%`);
      const sort = String(req.query.sort || "popular");
      query = sort === "new" ? query.order("created_at", { ascending: false }) : sort === "price_low" ? query.order("price_ngn", { ascending: true }) : sort === "price_high" ? query.order("price_ngn", { ascending: false }) : sort === "rating" ? query.order("rating_avg", { ascending: false }) : query.order("sold", { ascending: false }).order("created_at", { ascending: false });
      const { data } = await query.limit(120);
      const demoOk = canSeeDemo(req);
      let items = (data || []).filter((l) => l.merchants && l.merchants.status === "active" && (demoOk || !isDemo(l))).map((l) => publicListing(sb, l, l.merchants));
      // Paid ads put a merchant's own listing at the very top, marked "Sponsored" (not while searching).
      if (!q && items.length) {
        const sp = await sponsoredListings(sb, req.query);
        const byId = Object.fromEntries(items.map((i) => [i.id, i]));
        const top = sp.filter((x) => byId[x.listingId]).map((x) => ({ ...byId[x.listingId], sponsored: true, adId: x.adId, adImages: x.images || [] }));
        if (top.length) items = [...top, ...items.filter((i) => !top.some((t) => t.id === i.id))];
      }
      return sendOk(res, { items, categories: CATEGORIES });
    }

    if (op === "item") {
      if (!(await rateLimitOk(req, res, "marketitem", 300, 3600))) return;
      const id = String(req.query.id || "");
      const { data: l } = await sb.from("market_listings").select("*, merchants(id,business_name,description,status,created_at)").eq("id", id).maybeSingle();
      if (!l || l.status !== "approved" || !l.merchants || l.merchants.status !== "active" || (isDemo(l) && !canSeeDemo(req))) return sendErr(res, "This item is not available.", 404);
      await sb.from("market_listings").update({ views: (l.views || 0) + 1 }).eq("id", l.id);
      const { data: rev } = await sb.from("market_reviews").select("rating,comment,student_name,merchant_reply,created_at").eq("listing_id", l.id).eq("status", "visible").order("created_at", { ascending: false }).limit(40);
      const { count: sellerSales } = await sb.from("market_orders").select("id", { count: "exact", head: true }).eq("merchant_id", l.merchant_id).eq("status", "paid");
      return sendOk(res, { item: { ...publicListing(sb, l, l.merchants), deliveryNote: l.type === "digital" ? "" : l.delivery_note || "" }, seller: { name: l.merchants.business_name, about: l.merchants.description || "", since: l.merchants.created_at, sales: sellerSales || 0 }, reviews: (rev || []).map((r) => ({ rating: r.rating, comment: r.comment || "", name: r.student_name || "Student", reply: r.merchant_reply || "", at: r.created_at })) });
    }

    const email = await requireUser(req, res);
    if (!email) return;

    if (op === "checkout") {
      if (req.method !== "POST") return sendMethodNotAllowed(res);
      if (!(await rateLimitOk(req, res, "marketpay", 12, 3600, email))) return;
      const b = readBody(req);
      const { data: l } = await sb.from("market_listings").select("*, merchants(id,business_name,status)").eq("id", String(b.id || "")).maybeSingle();
      if (!l || l.status !== "approved" || !l.merchants || l.merchants.status !== "active" || (isDemo(l) && email.toLowerCase() !== DEMO_VIEWER)) return sendErr(res, "This item is not available right now.", 404);
      if (l.type === "physical" && l.stock != null && l.stock <= 0) return sendErr(res, "Sorry, this is out of stock.");
      const phone = clean(b.phone, 25), address = clean(b.address, 300), note = clean(b.note, 300);
      if (l.type !== "digital" && phone.replace(/\D/g, "").length < 10) return sendErr(res, "Add a phone number so the seller can reach you.");
      if (l.type === "physical" && address.length < 10) return sendErr(res, "Add your full delivery address.");
      if (!FLW_SECRET_KEY) return sendErr(res, "Payment service is not configured. Please contact support.");
      const name = await getFirstName(email);
      const txRef = `ES-MARKET-${Date.now()}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
      const payload = {
        tx_ref: txRef, amount: l.price_ngn, currency: "NGN", redirect_url: `https://elitescholars.site/api/payment/verify?tx_ref=${txRef}`,
        customer: { email, name },
        customizations: { title: "EliteScholars Marketplace", description: l.title.slice(0, 80), logo: "https://elitescholars.site/android-chrome-192x192.png" },
        meta: { plan: "market", listing: l.id, email, expected: l.price_ngn, phone, address, note },
      };
      const r = await fetch("https://api.flutterwave.com/v3/payments", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${FLW_SECRET_KEY}` }, body: JSON.stringify(payload) });
      let d; try { d = JSON.parse(await r.text()); } catch { return sendErr(res, "Payment provider returned an unexpected response. Please try again."); }
      if (d.status !== "success") { console.error("[market] flw", JSON.stringify(d)); return sendErr(res, d.message || "Could not start the payment. Try again."); }
      await logMarket(sb, { merchantId: l.merchant_id, listingId: l.id, actor: email, action: "checkout_started", detail: txRef });
      return sendOk(res, { paymentLink: d.data.link, txRef });
    }

    if (op === "my-orders") {
      const { data: orders } = await sb.from("market_orders").select("*, market_listings(type,delivery_url,delivery_note,image_path), merchants(business_name,phone)").eq("student_email", email).order("created_at", { ascending: false }).limit(200);
      const { data: revs } = await sb.from("market_reviews").select("order_id,rating,comment").eq("student_email", email).limit(500);
      const rv = Object.fromEntries((revs || []).map((r) => [r.order_id, r]));
      return sendOk(res, {
        orders: (orders || []).map((o) => {
          const L = o.market_listings || {};
          return { id: o.id, listingId: o.listing_id, title: o.title, type: L.type, image: imageUrl(sb, L.image_path), seller: o.merchants?.business_name || "Seller", sellerPhone: o.status === "paid" && L.type !== "digital" ? o.merchants?.phone || "" : "",
            amount: o.amount, status: o.status, fulfillment: o.fulfillment, stage: stageOf(o), tracking: Array.isArray(o.tracking) ? o.tracking : [], trackingCode: o.tracking_code || "", createdAt: o.created_at, merchantNote: o.merchant_note || "",
            deliveryUrl: o.status === "paid" && L.type === "digital" ? L.delivery_url || "" : "", deliveryNote: o.status === "paid" ? L.delivery_note || "" : "", review: rv[o.id] || null };
        }),
      });
    }

    if (op === "review") {
      if (req.method !== "POST") return sendMethodNotAllowed(res);
      const b = readBody(req);
      const rating = Math.round(Number(b.rating));
      if (!(rating >= 1 && rating <= 5)) return sendErr(res, "Choose a rating from 1 to 5 stars.");
      const { data: o } = await sb.from("market_orders").select("id,listing_id,merchant_id,status,fulfillment").eq("id", String(b.orderId || "")).eq("student_email", email).maybeSingle();
      if (!o || o.status !== "paid") return sendErr(res, "You can only rate things you have bought.", 403);
      if (o.fulfillment === "pending") return sendErr(res, "You can rate this once the seller marks it as delivered.");
      const { error } = await sb.from("market_reviews").insert({ listing_id: o.listing_id, merchant_id: o.merchant_id, order_id: o.id, student_email: email, student_name: await getFirstName(email), rating, comment: clean(b.comment, 600) || null });
      if (error) return sendErr(res, error.code === "23505" ? "You already rated this purchase." : "Could not save your rating.", error.code === "23505" ? 400 : 500);
      await refreshRating(sb, o.listing_id);
      await logMarket(sb, { merchantId: o.merchant_id, listingId: o.listing_id, actor: email, action: "review", detail: `${rating} stars` });
      return sendOk(res, { message: "Thank you for your feedback." });
    }

    return sendErr(res, "Unknown request.", 404);
  } catch (e) {
    console.error("[market]", op, e?.message);
    return sendErr(res, "Something went wrong. Please try again.", 500);
  }
}
