// api/_helpers/market.js — merchant marketplace logic shared by the merchant, student and admin routes.
// Students pay Elite Scholars (Flutterwave). We keep the commission (10% by default), the rest goes to the
// merchant's wallet. Money is "available" once the order is delivered (digital items are delivered at purchase;
// services and physical items when the merchant marks them delivered). Payouts are requested and approved in admin.
import crypto from "crypto";
import { getSupabase } from "./supabase.js";

export const BUCKET = "market-images";
export const DEFAULT_RATE = 10;
export const MIN_PAYOUT = 2000;
export const TYPES = ["digital", "service", "physical"];
export const TYPE_LABEL = { digital: "Digital product", service: "Service", physical: "Physical item" };
export const CATEGORIES = ["Books & notes", "Past questions", "Courses & lessons", "Exam registration help", "CV & resume writing", "Cover letters & LinkedIn", "Scholarship & admission essays", "Document typing & editing", "Graphic design & logos", "Slides & presentations", "Photography & video", "Printing & branding", "Phones & gadgets", "Computer accessories", "Websites & apps", "Clothing & fashion", "Shoes & bags", "Uniforms", "Jewellery & accessories", "Stationery & school supplies", "Hostel & room essentials", "Beauty & skincare", "Other"];
export const FIELDS_NEEDING_REVIEW = ["title", "summary", "description", "price_ngn", "type", "delivery_url", "image_path", "category"];

export const naira = (n) => `₦${Math.round(Number(n) || 0).toLocaleString("en-NG")}`;
export const clean = (s, max) => String(s == null ? "" : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
export const splitFee = (amount, rate) => { const fee = Math.round((Number(amount) * Number(rate)) / 100); return { fee, net: Number(amount) - fee }; };
export const httpsUrl = (u) => { try { const x = new URL(String(u)); return x.protocol === "https:" ? x.toString() : ""; } catch { return ""; } };

/* ── merchant sessions (their own secret, never interchangeable with partner or admin tokens) ── */
const SESSION_MS = 14 * 24 * 60 * 60 * 1000;
const secret = () => `merchant:${process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || ""}`;
const sig = (b) => crypto.createHmac("sha256", secret()).update(b).digest("hex");
export function makeMerchantToken(id) { const body = `${id}.${Date.now() + SESSION_MS}`; return `${body}.${sig(body)}`; }
export function merchantIdFromToken(token) {
  if (!process.env.ADMIN_PASSWORD && !process.env.ADMIN_SESSION_SECRET) return null;
  const parts = String(token || "").split(".");
  if (parts.length !== 3) return null;
  const [id, exp, s] = parts;
  if (Number(exp) < Date.now()) return null;
  const good = sig(`${id}.${exp}`);
  if (s.length !== good.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(good))) return null;
  return id;
}

export async function logMarket(sb, { merchantId = null, listingId = null, actor, action, detail = "" }) {
  try { await sb.from("market_log").insert({ merchant_id: merchantId, listing_id: listingId, actor: String(actor).slice(0, 80), action, detail: String(detail).slice(0, 400) }); } catch { /* tracking is best effort */ }
}

export const imageUrl = (sb, path) => { if (!path) return null; try { return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl; } catch { return null; } };

// What the public (students) may see of a listing. Never delivery details.
export const publicListing = (sb, l, merchant) => ({
  id: l.id, type: l.type, typeLabel: TYPE_LABEL[l.type], title: l.title, summary: l.summary || "", description: l.description || "", category: l.category || "Other",
  price: l.price_ngn, image: imageUrl(sb, l.image_path), inStock: l.type !== "physical" || l.stock == null || l.stock > 0, stock: l.type === "physical" ? l.stock : null,
  sold: l.sold, rating: Number(l.rating_avg) || 0, ratingCount: l.rating_count || 0,
  merchant: merchant ? { id: merchant.id, name: merchant.business_name } : undefined,
});

// Wallet: pending (paid, not yet delivered), available (delivered, not yet requested), requested, paid out.
// Ads the merchant has paid for (approved, paused or finished) come out of the available balance.
export async function walletOf(sb, merchantId) {
  const [{ data: orders }, { data: payouts }, { data: ads }] = await Promise.all([
    sb.from("market_orders").select("net,fee,amount,fulfillment,status").eq("merchant_id", merchantId).limit(20000),
    sb.from("market_payouts").select("amount,status").eq("merchant_id", merchantId).limit(5000),
    sb.from("market_ads").select("cost,status").eq("merchant_id", merchantId).in("status", ["approved", "paused", "ended"]).limit(2000),
  ]);
  const adSpend = (ads || []).reduce((a, x) => a + (x.cost || 0), 0);
  let pending = 0, cleared = 0, gross = 0, fees = 0, count = 0;
  for (const o of orders || []) {
    if (o.status !== "paid") continue;
    count++; gross += o.amount; fees += o.fee;
    if (o.fulfillment === "pending") pending += o.net; else cleared += o.net;
  }
  let requested = 0, paid = 0;
  for (const p of payouts || []) { if (p.status === "requested") requested += p.amount; else if (p.status === "paid") paid += p.amount; }
  return { pending, available: cleared - requested - paid - adSpend, adSpend, requested, paid, earned: pending + cleared, gross, fees, orders: count, minPayout: MIN_PAYOUT };
}

export async function refreshRating(sb, listingId) {
  const { data } = await sb.from("market_reviews").select("rating").eq("listing_id", listingId).eq("status", "visible").limit(5000);
  const n = (data || []).length;
  const avg = n ? data.reduce((a, r) => a + r.rating, 0) / n : 0;
  await sb.from("market_listings").update({ rating_avg: Math.round(avg * 100) / 100, rating_count: n }).eq("id", listingId);
}

const D = 86400000, H = 3600000;
export const lagosDay = (ms) => new Date(ms + H).toISOString().slice(0, 10);
// last N days of sales, for the charts
export function salesSeries(orders, days = 30) {
  const now = Date.now();
  const labels = [], idx = {};
  for (let i = days - 1; i >= 0; i--) { const d = lagosDay(now - i * D); idx[d] = labels.length; labels.push(d); }
  const revenue = new Array(days).fill(0), count = new Array(days).fill(0);
  for (const o of orders) { if (o.status !== "paid") continue; const i = idx[lagosDay(new Date(o.created_at).getTime())]; if (i !== undefined) { revenue[i] += o.net; count[i]++; } }
  return { labels, revenue, count };
}

export async function getMerchantRow(id) {
  const { data } = await getSupabase().from("merchants").select("*").eq("id", id).maybeSingle();
  return data || null;
}

/* ── recording a paid order (called once Flutterwave confirms; safe to call twice) ── */
export async function recordMarketOrder({ email, txRef, amount, meta, firstName }) {
  const sb = getSupabase();
  const { data: dup } = await sb.from("market_orders").select("id").eq("tx_ref", txRef).maybeSingle();
  if (dup) return { ok: true, duplicate: true };
  const { data: l } = await sb.from("market_listings").select("*").eq("id", String(meta.listing || "")).maybeSingle();
  if (!l) return { ok: false };
  const { data: m } = await sb.from("merchants").select("*").eq("id", l.merchant_id).maybeSingle();
  if (!m) return { ok: false };
  const rate = Number(m.commission_rate);
  const { fee, net } = splitFee(amount, rate);
  const { data: order, error } = await sb.from("market_orders").insert({
    listing_id: l.id, merchant_id: m.id, student_email: email, student_name: firstName || null, title: l.title, amount, fee, net, commission_rate: rate, tx_ref: txRef,
    fulfillment: l.type === "digital" ? "delivered" : "pending", fulfilled_at: l.type === "digital" ? new Date().toISOString() : null,
    phone: clean(meta.phone, 25) || null, address: clean(meta.address, 300) || null, student_note: clean(meta.note, 300) || null,
  }).select("id").maybeSingle();
  if (error) { if (error.code === "23505") return { ok: true, duplicate: true }; console.error("[market] order insert", error.message); return { ok: false }; }
  await sb.from("market_listings").update({ sold: (l.sold || 0) + 1, ...(l.type === "physical" && l.stock != null ? { stock: Math.max(0, l.stock - 1) } : {}) }).eq("id", l.id);
  await logMarket(sb, { merchantId: m.id, listingId: l.id, actor: email, action: "order_paid", detail: `${l.title} · ${naira(amount)} · fee ${naira(fee)}` });
  try {
    const { sendMail, notifyAdmin } = await import("./mail.js");
    const link = "https://elitescholars.site/market/orders";
    await sendMail(email, `Your purchase: ${l.title}`, l.type === "digital"
      ? `Thank you, ${firstName || "there"}. Your payment of ${naira(amount)} for "${l.title}" was successful. Open your orders to get it now.`
      : `Thank you, ${firstName || "there"}. Your payment of ${naira(amount)} for "${l.title}" was successful. ${m.business_name} has been told and will deliver it. You can follow it in your orders.`,
      { emoji: "🛍️", heading: "Payment received", rows: [["Item", l.title], ["Seller", m.business_name], ["Paid", naira(amount)]], cta: { label: "Open my orders", url: link } });
    await sendMail(m.email, `New order: ${l.title}`, `${firstName || "A student"} just bought "${l.title}" for ${naira(amount)}. Your share after Elite Scholars' ${rate}% is ${naira(net)}.${l.type === "digital" ? " The file link was sent to them automatically." : " Please deliver it and mark it delivered in your dashboard so the money moves to your available balance."}`, { emoji: "💰", heading: "You made a sale", rows: [["Item", l.title], ["Amount", naira(amount)], ["You receive", naira(net)]], cta: { label: "Open dashboard", url: "https://elitescholars.site/merchants/dashboard" } });
    if (amount >= 20000) await notifyAdmin("Large marketplace sale", `${naira(amount)} sale for ${m.business_name}.`, { emoji: "💰", heading: "Large sale", rows: [["Merchant", m.business_name], ["Item", l.title], ["Amount", naira(amount)]] });
  } catch (e) { console.warn("[market] mails", e?.message); }
  return { ok: true, duplicate: false, orderId: order.id };
}

export const isMarketRef = (txRef) => /^ES-MARKET-\d{10,}-[A-Z0-9]{4,}$/.test(String(txRef || ""));

// Ask Flutterwave directly (never trust the redirect or webhook body), then record the order once.
export async function finalizeMarketPayment(txRef) {
  if (!isMarketRef(txRef) || !process.env.FLW_SECRET_KEY) return { ok: false };
  try {
    const r = await fetch(`https://api.flutterwave.com/v3/transactions/verify_by_reference?tx_ref=${encodeURIComponent(txRef)}`, { headers: { Authorization: `Bearer ${process.env.FLW_SECRET_KEY}` } });
    const j = JSON.parse(await r.text());
    const t = j?.data;
    if (j?.status !== "success" || !t || t.status !== "successful" || t.currency !== "NGN" || t.tx_ref !== txRef) return { ok: false };
    const meta = t.meta || {};
    const need = Number(meta.expected);
    if (!(need > 0) || !meta.listing || Number(t.amount) < need) return { ok: false };
    const email = String(t.customer?.email || "").toLowerCase().trim();
    if (!email) return { ok: false };
    const { getFirstName } = await import("./premium.js");
    return await recordMarketOrder({ email, txRef, amount: need, meta, firstName: await getFirstName(email) });
  } catch (e) {
    console.error("[market] verify failed:", e?.message);
    return { ok: false };
  }
}
