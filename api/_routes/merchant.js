// Merchant portal API: /api/data?route=merchant/<op>
//   signup, login            (public)
//   me                       dashboard payload (profile, wallet, listings, orders, reviews, payouts, charts)
//   profile, bank, password  account settings
//   listing-save, listing-submit, listing-status, image-url
//   order-track, order-fulfil, stock-set, review-reply, payout
import crypto from "crypto";
import { sendOk, sendErr, sendMethodNotAllowed, setCors, readBody } from "../_helpers/response.js";
import { getSupabase, supabaseEnabled } from "../_helpers/supabase.js";
import { checkRateLimit, clearRateLimit } from "../_helpers/rateLimit.js";
import { hashPartnerPassword, verifyPartnerPassword, encryptText, decryptText, encryptionReady, maskAccount } from "../_helpers/partners.js";
import { notifyAdmin, sendMail } from "../_helpers/mail.js";
import { STAGES, STAGE_LABEL, stageOf } from "../_helpers/tracking.js";
import {
  BUCKET, DEFAULT_RATE, MIN_PAYOUT, TYPES, CATEGORIES, FIELDS_NEEDING_REVIEW, TYPE_LABEL,
  clean, httpsUrl, naira, makeMerchantToken, merchantIdFromToken, logMarket, imageUrl, walletOf, refreshRating, salesSeries,
} from "../_helpers/market.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ip = (req) => req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || "unknown";

async function authed(req, res) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const id = merchantIdFromToken(token);
  if (!id) { sendErr(res, "Session expired. Please sign in again.", 401); return null; }
  const { data } = await getSupabase().from("merchants").select("*").eq("id", id).maybeSingle();
  if (!data) { sendErr(res, "This account no longer exists.", 401); return null; }
  return data;
}

const publicMerchant = (m) => ({
  id: m.id, email: m.email, businessName: m.business_name, ownerName: m.owner_name, phone: m.phone || "", category: m.category || "", description: m.description || "",
  website: m.website || "", status: m.status, rate: Number(m.commission_rate), createdAt: m.created_at,
  bank: { bankName: m.bank_name || "", accountName: m.account_name || "", accountMasked: maskAccount(decryptText(m.account_number_enc)), saved: !!m.account_number_enc },
});

const listingOut = (sb, l) => ({
  id: l.id, type: l.type, title: l.title, summary: l.summary || "", description: l.description || "", category: l.category || "", price: l.price_ngn,
  image: imageUrl(sb, l.image_path), imagePath: l.image_path || "", deliveryUrl: l.delivery_url || "", deliveryNote: l.delivery_note || "", stock: l.stock,
  status: l.status, reviewNote: l.review_note || "", reviewedAt: l.reviewed_at, views: l.views, sold: l.sold, rating: Number(l.rating_avg) || 0, ratingCount: l.rating_count || 0,
  submittedAt: l.submitted_at, createdAt: l.created_at, updatedAt: l.updated_at,
});

async function dashboard(sb, m) {
  const [{ data: listings }, { data: orders }, { data: reviews }, { data: payouts }, wallet, { data: log }] = await Promise.all([
    sb.from("market_listings").select("*").eq("merchant_id", m.id).order("created_at", { ascending: false }).limit(300),
    sb.from("market_orders").select("*").eq("merchant_id", m.id).order("created_at", { ascending: false }).limit(1000),
    sb.from("market_reviews").select("*").eq("merchant_id", m.id).order("created_at", { ascending: false }).limit(300),
    sb.from("market_payouts").select("*").eq("merchant_id", m.id).order("requested_at", { ascending: false }).limit(100),
    walletOf(sb, m.id),
    sb.from("market_log").select("action,detail,actor,created_at,listing_id").eq("merchant_id", m.id).order("created_at", { ascending: false }).limit(40),
  ]);
  const L = listings || [], O = orders || [], R = reviews || [];
  const title = Object.fromEntries(L.map((l) => [l.id, l.title]));
  const paid = O.filter((o) => o.status === "paid");
  const rated = R.filter((r) => r.status === "visible");
  const buyers = new Set(paid.map((o) => o.student_email));
  const repeat = [...buyers].filter((e) => paid.filter((o) => o.student_email === e).length > 1).length;
  return {
    merchant: publicMerchant(m),
    wallet,
    stats: {
      listings: L.length, live: L.filter((l) => l.status === "approved").length, pending: L.filter((l) => l.status === "pending").length,
      views: L.reduce((a, l) => a + l.views, 0), sold: paid.length, buyers: buyers.size, repeatBuyers: repeat,
      toFulfil: paid.filter((o) => o.fulfillment === "pending" && L.find((l) => l.id === o.listing_id)?.type !== "digital").length,
      rating: rated.length ? Math.round((rated.reduce((a, r) => a + r.rating, 0) / rated.length) * 10) / 10 : 0, ratingCount: rated.length,
      conversion: L.reduce((a, l) => a + l.views, 0) ? Math.round((paid.length / L.reduce((a, l) => a + l.views, 0)) * 1000) / 10 : 0,
    },
    series: salesSeries(O, 30),
    listings: L.map((l) => listingOut(sb, l)),
    orders: O.map((o) => ({ id: o.id, listingId: o.listing_id, title: o.title, type: L.find((l) => l.id === o.listing_id)?.type || "digital", student: o.student_name || "Student", email: o.student_email, phone: o.phone, address: o.address, note: o.student_note, merchantNote: o.merchant_note, amount: o.amount, fee: o.fee, net: o.net, status: o.status, fulfillment: o.fulfillment, stage: stageOf(o), tracking: Array.isArray(o.tracking) ? o.tracking : [], trackingCode: o.tracking_code || "", createdAt: o.created_at, fulfilledAt: o.fulfilled_at, txRef: o.tx_ref })),
    reviews: R.map((r) => ({ id: r.id, listingId: r.listing_id, listing: title[r.listing_id] || "Listing", student: r.student_name || "Student", rating: r.rating, comment: r.comment || "", reply: r.merchant_reply || "", repliedAt: r.replied_at, status: r.status, createdAt: r.created_at })),
    payouts: (payouts || []).map((p) => ({ id: p.id, amount: p.amount, status: p.status, reference: p.reference || "", note: p.note || "", requestedAt: p.requested_at, processedAt: p.processed_at })),
    activity: log || [],
    meta: { categories: CATEGORIES, types: TYPES.map((t) => ({ id: t, label: TYPE_LABEL[t] })), minPayout: MIN_PAYOUT },
  };
}

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (!supabaseEnabled()) return sendErr(res, "The marketplace is not available right now.", 503);
  const op = String(req.query?.op || "");
  const sb = getSupabase();

  try {
    if (op === "signup") {
      if (req.method !== "POST") return sendMethodNotAllowed(res);
      const { allowed } = await checkRateLimit(`merchant-signup:${ip(req)}`, 5, 3600);
      if (!allowed) return sendErr(res, "Too many attempts. Try again later.", 429);
      const b = readBody(req);
      const email = clean(b.email, 120).toLowerCase();
      const business = clean(b.businessName, 80), owner = clean(b.ownerName, 80), phone = clean(b.phone, 25);
      if (business.length < 2) return sendErr(res, "Enter your business or brand name.");
      if (owner.length < 2) return sendErr(res, "Enter your full name.");
      if (!EMAIL_RE.test(email)) return sendErr(res, "Enter a valid email address.");
      if (phone.replace(/\D/g, "").length < 10) return sendErr(res, "Enter a valid phone number.");
      if (String(b.password || "").length < 8) return sendErr(res, "Password must be at least 8 characters.");
      if (!b.agree) return sendErr(res, "Please accept the merchant terms to continue.");
      const { data: exists } = await sb.from("merchants").select("id").eq("email", email).maybeSingle();
      if (exists) return sendErr(res, "A merchant account with this email already exists. Sign in instead.");
      const { data, error } = await sb.from("merchants").insert({
        email, password_hash: hashPartnerPassword(b.password), business_name: business, owner_name: owner, phone,
        category: clean(b.category, 60) || null, description: clean(b.description, 600) || null, commission_rate: DEFAULT_RATE,
      }).select("id").maybeSingle();
      if (error || !data) return sendErr(res, "Could not create the account. Try again.", 500);
      await logMarket(sb, { merchantId: data.id, actor: email, action: "signup", detail: business });
      await notifyAdmin("New merchant joined", "A new merchant created an account. Nothing they post goes live until you approve it.", { emoji: "🏪", heading: "New merchant", rows: [["Business", business], ["Owner", owner], ["Email", email], ["Phone", phone]] });
      await sendMail(email, "Welcome to the Elite Scholars marketplace", `Hi ${owner.split(" ")[0]},\n\nYour merchant account for ${business} is ready. Add your first product or service, submit it for review, and we will let you know as soon as it is approved. Elite Scholars keeps ${DEFAULT_RATE}% of each sale and pays you the rest.`, { emoji: "🏪", heading: "Your merchant account is ready", cta: { label: "Open your dashboard", url: "https://elitescholars.site/merchants/dashboard" } });
      return sendOk(res, { token: makeMerchantToken(data.id), message: "Account created." });
    }

    if (op === "login") {
      if (req.method !== "POST") return sendMethodNotAllowed(res);
      const b = readBody(req);
      const email = clean(b.email, 120).toLowerCase();
      const key = `merchant-login:${ip(req)}:${email}`;
      const { allowed } = await checkRateLimit(key, 8, 900);
      if (!allowed) return sendErr(res, "Too many attempts. Try again in a few minutes.", 429);
      const { data: m } = await sb.from("merchants").select("*").eq("email", email).maybeSingle();
      if (!m || !verifyPartnerPassword(b.password, m.password_hash)) return sendErr(res, "Wrong email or password.", 401);
      await clearRateLimit(key);
      await sb.from("merchants").update({ last_login: new Date().toISOString() }).eq("id", m.id);
      return sendOk(res, { token: makeMerchantToken(m.id) });
    }

    const m = await authed(req, res);
    if (!m) return;

    if (op === "me") {
      if (req.method !== "GET") return sendMethodNotAllowed(res);
      return sendOk(res, await dashboard(sb, m));
    }

    // everything below changes things: suspended merchants can look, not act
    const b = req.method === "POST" ? readBody(req) : {};
    if (m.status === "suspended") return sendErr(res, "Your merchant account is suspended. Contact Elite Scholars.", 403);

    if (op === "profile") {
      const patch = { business_name: clean(b.businessName, 80), owner_name: clean(b.ownerName, 80), phone: clean(b.phone, 25), category: clean(b.category, 60) || null, description: clean(b.description, 600) || null, website: httpsUrl(b.website) || null };
      if (patch.business_name.length < 2 || patch.owner_name.length < 2) return sendErr(res, "Business name and your name are required.");
      await sb.from("merchants").update(patch).eq("id", m.id);
      await logMarket(sb, { merchantId: m.id, actor: m.email, action: "profile", detail: "updated business profile" });
      return sendOk(res, { message: "Profile saved." });
    }

    if (op === "bank") {
      if (!encryptionReady()) return sendErr(res, "Bank details cannot be saved yet. Please contact Elite Scholars.", 503);
      const bankName = clean(b.bankName, 60), accountName = clean(b.accountName, 80), acct = String(b.accountNumber || "").replace(/\s/g, "");
      if (!bankName || accountName.length < 2) return sendErr(res, "Enter your bank and the account name.");
      if (!/^\d{10}$/.test(acct)) return sendErr(res, "Account number must be 10 digits.");
      await sb.from("merchants").update({ bank_name: bankName, account_name: accountName, account_number_enc: encryptText(acct) }).eq("id", m.id);
      await logMarket(sb, { merchantId: m.id, actor: m.email, action: "bank", detail: "bank details saved" });
      return sendOk(res, { message: "Bank details saved." });
    }

    if (op === "password") {
      if (!verifyPartnerPassword(b.current, m.password_hash)) return sendErr(res, "Current password is wrong.", 401);
      if (String(b.next || "").length < 8) return sendErr(res, "New password must be at least 8 characters.");
      await sb.from("merchants").update({ password_hash: hashPartnerPassword(b.next) }).eq("id", m.id);
      return sendOk(res, { message: "Password changed." });
    }

    if (op === "image-url") {
      const ext = (String(b.name || "").toLowerCase().match(/\.(jpe?g|png|webp)$/) || [])[1];
      if (!ext) return sendErr(res, "Upload a JPG, PNG or WEBP image.");
      const path = `${m.id}/${crypto.randomBytes(8).toString("hex")}.${ext.replace("jpeg", "jpg")}`;
      const { data, error } = await sb.storage.from(BUCKET).createSignedUploadUrl(path);
      if (error) return sendErr(res, "Could not start the upload. Try again.", 500);
      return sendOk(res, { url: data.signedUrl, path, preview: imageUrl(sb, path) });
    }

    if (op === "listing-save") {
      const type = String(b.type || "");
      if (!TYPES.includes(type)) return sendErr(res, "Choose what you are selling.");
      const title = clean(b.title, 90), summary = clean(b.summary, 160), description = clean(b.description, 3000);
      const price = Math.round(Number(b.price));
      if (title.length < 4) return sendErr(res, "Give it a clear title (at least 4 characters).");
      if (summary.length < 10) return sendErr(res, "Add a one-line summary students will see on the card.");
      if (description.length < 40) return sendErr(res, "Describe what the student gets, in at least a few sentences.");
      if (!(price >= 100 && price <= 5000000)) return sendErr(res, "Price must be between ₦100 and ₦5,000,000.");
      const imagePath = clean(b.imagePath, 200);
      if (imagePath && !imagePath.startsWith(`${m.id}/`)) return sendErr(res, "That image does not belong to your account.");
      const deliveryUrl = httpsUrl(b.deliveryUrl);
      if (type === "digital" && !deliveryUrl) return sendErr(res, "Add the secure link (https) where students get the file after paying, for example a Google Drive or Dropbox link.");
      let stock = null;
      if (type === "physical") { stock = Math.round(Number(b.stock)); if (!(stock >= 0 && stock <= 100000)) return sendErr(res, "Enter how many you have in stock."); }
      const row = { type, title, summary, description, category: CATEGORIES.includes(b.category) ? b.category : "Other", price_ngn: price, image_path: imagePath || null, delivery_url: deliveryUrl || null, delivery_note: clean(b.deliveryNote, 600) || null, stock, updated_at: new Date().toISOString() };

      if (b.id) {
        const { data: cur } = await sb.from("market_listings").select("*").eq("id", String(b.id)).eq("merchant_id", m.id).maybeSingle();
        if (!cur) return sendErr(res, "Listing not found.", 404);
        const changed = FIELDS_NEEDING_REVIEW.some((k) => String(cur[k] ?? "") !== String(row[k] ?? ""));
        const wasLive = ["approved", "paused", "pending"].includes(cur.status);
        const patch = { ...row, ...(changed && wasLive ? { status: "pending", submitted_at: new Date().toISOString(), review_note: null } : {}) };
        if (cur.status === "rejected" && changed) { patch.status = "draft"; }
        await sb.from("market_listings").update(patch).eq("id", cur.id);
        await logMarket(sb, { merchantId: m.id, listingId: cur.id, actor: m.email, action: "listing_edit", detail: title });
        if (patch.status === "pending" && cur.status !== "pending") await notifyAdmin("Listing edited — review again", `${m.business_name} changed a live listing, so it is back in the review queue.`, { emoji: "📝", heading: "Listing needs review", rows: [["Merchant", m.business_name], ["Listing", title]] });
        return sendOk(res, { id: cur.id, status: patch.status || cur.status, message: patch.status === "pending" && cur.status !== "pending" ? "Saved. Because you changed key details, it goes back for a quick review." : "Saved." });
      }
      const { count } = await sb.from("market_listings").select("id", { count: "exact", head: true }).eq("merchant_id", m.id);
      if ((count || 0) >= 60) return sendErr(res, "You have reached the limit of 60 listings.");
      const { data, error } = await sb.from("market_listings").insert({ ...row, merchant_id: m.id }).select("id").maybeSingle();
      if (error || !data) return sendErr(res, "Could not save the listing.", 500);
      await logMarket(sb, { merchantId: m.id, listingId: data.id, actor: m.email, action: "listing_create", detail: title });
      return sendOk(res, { id: data.id, status: "draft", message: "Saved as a draft. Submit it for review when it is ready." });
    }

    if (op === "listing-submit") {
      const { data: l } = await sb.from("market_listings").select("*").eq("id", String(b.id || "")).eq("merchant_id", m.id).maybeSingle();
      if (!l) return sendErr(res, "Listing not found.", 404);
      if (!["draft", "rejected"].includes(l.status)) return sendErr(res, "This listing is already submitted.");
      if (!l.image_path) return sendErr(res, "Add a cover image before submitting. Listings with a clear picture sell far better.");
      await sb.from("market_listings").update({ status: "pending", submitted_at: new Date().toISOString(), review_note: null }).eq("id", l.id);
      await logMarket(sb, { merchantId: m.id, listingId: l.id, actor: m.email, action: "listing_submit", detail: l.title });
      await notifyAdmin("Listing waiting for review", `${m.business_name} submitted a listing.`, { emoji: "🛒", heading: "New listing to review", rows: [["Merchant", m.business_name], ["Listing", l.title], ["Type", TYPE_LABEL[l.type]], ["Price", naira(l.price_ngn)]] });
      return sendOk(res, { message: "Submitted. We review every listing before it goes live, usually within a day." });
    }

    if (op === "listing-status") { // pause, resume or delete
      const { data: l } = await sb.from("market_listings").select("id,title,status,sold").eq("id", String(b.id || "")).eq("merchant_id", m.id).maybeSingle();
      if (!l) return sendErr(res, "Listing not found.", 404);
      const act = String(b.action || "");
      if (act === "pause" && l.status === "approved") await sb.from("market_listings").update({ status: "paused" }).eq("id", l.id);
      else if (act === "resume" && l.status === "paused") await sb.from("market_listings").update({ status: "approved" }).eq("id", l.id);
      else if (act === "delete") {
        if (l.sold > 0) return sendErr(res, "This listing has sales, so it cannot be deleted. Pause it instead.");
        await sb.from("market_listings").delete().eq("id", l.id);
      } else return sendErr(res, "That is not possible for this listing right now.");
      await logMarket(sb, { merchantId: m.id, listingId: l.id, actor: m.email, action: `listing_${act}`, detail: l.title });
      return sendOk(res, {});
    }

    if (op === "order-track") {
      const { data: o } = await sb.from("market_orders").select("*").eq("id", String(b.id || "")).eq("merchant_id", m.id).maybeSingle();
      if (!o || o.status !== "paid") return sendErr(res, "Order not found.", 404);
      if (o.fulfillment !== "pending") return sendErr(res, "This order is already delivered.");
      const { data: l } = await sb.from("market_listings").select("type").eq("id", o.listing_id).maybeSingle();
      const list = STAGES[l?.type] || STAGES.digital;
      const stage = String(b.stage || "");
      const to = list.indexOf(stage), cur = Math.max(0, list.indexOf(stageOf(o)));
      if (to < 1 || stage === "delivered") return sendErr(res, "Pick a valid step.");
      if (to <= cur) return sendErr(res, "This order is already past that step.");
      const note = clean(b.note, 300) || null, code = clean(b.code, 60) || null;
      const events = [...(Array.isArray(o.tracking) ? o.tracking : []), { s: stage, at: new Date().toISOString(), note }];
      await sb.from("market_orders").update({ stage, tracking: events, ...(code ? { tracking_code: code } : {}) }).eq("id", o.id);
      await logMarket(sb, { merchantId: m.id, actor: m.email, action: "order_" + stage, detail: `${o.title} · ${o.tx_ref}` });
      if (stage === "shipped") await sendMail(o.student_email, `Your order is on its way: ${o.title}`, `${m.business_name} has shipped your order "${o.title}".${code ? `\n\nTracking or reference: ${code}` : ""}${note ? `\n\nMessage from the seller: ${note}` : ""}\n\nYou can follow it any time under My orders.`, { emoji: "🚚", heading: "Your order is on its way", cta: { label: "Track my order", url: "https://elitescholars.site/market/orders" } });
      return sendOk(res, { message: `Marked as ${STAGE_LABEL[stage].toLowerCase()}.` });
    }

    if (op === "stock-set") {
      const stock = Math.floor(Number(b.stock));
      if (!Number.isFinite(stock) || stock < 0 || stock > 100000) return sendErr(res, "Enter a stock number from 0 to 100,000.");
      const { data: l } = await sb.from("market_listings").select("id,title,type").eq("id", String(b.id || "")).eq("merchant_id", m.id).maybeSingle();
      if (!l) return sendErr(res, "Listing not found.", 404);
      if (l.type !== "physical") return sendErr(res, "Only physical items have stock.");
      await sb.from("market_listings").update({ stock }).eq("id", l.id);
      await logMarket(sb, { merchantId: m.id, listingId: l.id, actor: m.email, action: "stock", detail: `${l.title} · ${stock} in stock` });
      return sendOk(res, { message: stock ? "Stock updated." : "Marked out of stock." });
    }

    if (op === "order-fulfil") {
      const { data: o } = await sb.from("market_orders").select("*").eq("id", String(b.id || "")).eq("merchant_id", m.id).maybeSingle();
      if (!o || o.status !== "paid") return sendErr(res, "Order not found.", 404);
      if (o.fulfillment !== "pending") return sendOk(res, {});
      const note = clean(b.note, 400) || null;
      const nowIso = new Date().toISOString();
      const events = [...(Array.isArray(o.tracking) ? o.tracking : []), { s: "delivered", at: nowIso, note }];
      await sb.from("market_orders").update({ fulfillment: "delivered", stage: "delivered", tracking: events, merchant_note: note, fulfilled_at: nowIso }).eq("id", o.id);
      await logMarket(sb, { merchantId: m.id, actor: m.email, action: "order_delivered", detail: `${o.title} · ${o.tx_ref}` });
      await sendMail(o.student_email, `Update on your order: ${o.title}`, `Good news: ${m.business_name} has marked your order "${o.title}" as delivered.${note ? `\n\nMessage from the seller: ${note}` : ""}\n\nHow did it go? Open Elite Scholars to leave a rating — it helps other students.`, { emoji: "📦", heading: "Your order was delivered", cta: { label: "Rate your purchase", url: "https://elitescholars.site/market/orders" } });
      return sendOk(res, { message: "Marked as delivered. The money moves to your available balance." });
    }

    if (op === "review-reply") {
      const reply = clean(b.reply, 600);
      if (reply.length < 2) return sendErr(res, "Write your reply first.");
      const { data: r } = await sb.from("market_reviews").select("id").eq("id", String(b.id || "")).eq("merchant_id", m.id).maybeSingle();
      if (!r) return sendErr(res, "Review not found.", 404);
      await sb.from("market_reviews").update({ merchant_reply: reply, replied_at: new Date().toISOString() }).eq("id", r.id);
      await logMarket(sb, { merchantId: m.id, actor: m.email, action: "review_reply", detail: reply.slice(0, 100) });
      return sendOk(res, {});
    }

    if (op === "payout") {
      if (!m.account_number_enc) return sendErr(res, "Add your bank details first (Settings).");
      const w = await walletOf(sb, m.id);
      if (w.available < MIN_PAYOUT) return sendErr(res, `The minimum payout is ${naira(MIN_PAYOUT)}. You have ${naira(Math.max(0, w.available))} available.`);
      const { count } = await sb.from("market_payouts").select("id", { count: "exact", head: true }).eq("merchant_id", m.id).eq("status", "requested");
      if (count) return sendErr(res, "You already have a payout waiting to be processed.");
      const { data, error } = await sb.from("market_payouts").insert({ merchant_id: m.id, amount: w.available }).select("id").maybeSingle();
      if (error || !data) return sendErr(res, "Could not create the request.", 500);
      await logMarket(sb, { merchantId: m.id, actor: m.email, action: "payout_request", detail: naira(w.available) });
      await notifyAdmin("Merchant payout requested", "A merchant has asked to be paid.", { emoji: "💸", heading: "Merchant payout", rows: [["Merchant", m.business_name], ["Amount", naira(w.available)], ["Bank", `${m.bank_name} · ${m.account_name}`]] });
      return sendOk(res, { amount: w.available });
    }

    return sendErr(res, "Unknown request.", 404);
  } catch (e) {
    console.error("[merchant]", op, e?.message);
    return sendErr(res, "Something went wrong. Please try again.", 500);
  }
}
