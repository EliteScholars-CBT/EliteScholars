// Admin view of the merchant marketplace: /api/data?route=admin/market-<op>  (needs the "partners" permission)
//   overview            totals, queue counts, merchants, listings (all statuses), orders, reviews, payouts, activity
//   listing-review      approve or reject a listing (POST {id, decision, note})
//   merchant-action     suspend / activate / set commission rate (POST)
//   order-refund        mark an order refunded (POST)
//   review-action       hide or show a review (POST)
//   payout-action       mark a payout paid or reject it (POST)
import { sendOk, sendErr, sendMethodNotAllowed, setCors, readBody } from "../_helpers/response.js";
import { getSupabase } from "../_helpers/supabase.js";
import { adminFromToken } from "./admin.js";
import { decryptText } from "../_helpers/partners.js";
import { sendMail } from "../_helpers/mail.js";
import { naira, clean, imageUrl, walletOf, refreshRating, logMarket, TYPE_LABEL, salesSeries } from "../_helpers/market.js";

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
      const [{ data: merchants }, { data: listings }, { data: orders }, { data: reviews }, { data: payouts }, { data: log }] = await Promise.all([
        sb.from("merchants").select("id,email,business_name,owner_name,phone,category,description,status,commission_rate,bank_name,account_name,account_number_enc,last_login,created_at").order("created_at", { ascending: false }).limit(500),
        sb.from("market_listings").select("*").order("submitted_at", { ascending: false, nullsFirst: false }).limit(1000),
        sb.from("market_orders").select("*").order("created_at", { ascending: false }).limit(2000),
        sb.from("market_reviews").select("*").order("created_at", { ascending: false }).limit(500),
        sb.from("market_payouts").select("*").order("requested_at", { ascending: false }).limit(300),
        sb.from("market_log").select("*").order("created_at", { ascending: false }).limit(80),
      ]);
      const M = merchants || [], L = listings || [], O = orders || [], R = reviews || [], P = payouts || [];
      const mName = Object.fromEntries(M.map((m) => [m.id, m.business_name]));
      const lTitle = Object.fromEntries(L.map((l) => [l.id, l.title]));
      const paid = O.filter((o) => o.status === "paid");
      const wallets = {};
      for (const m of M) wallets[m.id] = await walletOf(sb, m.id);
      return sendOk(res, {
        totals: { gross: paid.reduce((a, o) => a + o.amount, 0), commission: paid.reduce((a, o) => a + o.fee, 0), orders: paid.length, merchants: M.length, activeMerchants: M.filter((m) => m.status === "active").length, live: L.filter((l) => l.status === "approved").length, toReview: L.filter((l) => l.status === "pending").length, payoutsWaiting: P.filter((p) => p.status === "requested").length, owed: Object.values(wallets).reduce((a, w) => a + Math.max(0, w.available) + w.pending, 0) },
        series: salesSeries(O.map((o) => ({ ...o, net: o.fee })), 30), // commission per day
        merchants: M.map((m) => ({ id: m.id, email: m.email, name: m.business_name, owner: m.owner_name, phone: m.phone, category: m.category, description: m.description, status: m.status, rate: Number(m.commission_rate), bankSaved: !!m.account_number_enc, lastLogin: m.last_login, createdAt: m.created_at, wallet: wallets[m.id], listings: L.filter((l) => l.merchant_id === m.id).length, live: L.filter((l) => l.merchant_id === m.id && l.status === "approved").length })),
        listings: L.map((l) => ({ id: l.id, merchantId: l.merchant_id, merchant: mName[l.merchant_id] || "?", type: l.type, typeLabel: TYPE_LABEL[l.type], title: l.title, summary: l.summary, description: l.description, category: l.category, price: l.price_ngn, image: imageUrl(sb, l.image_path), deliveryUrl: l.delivery_url, deliveryNote: l.delivery_note, stock: l.stock, status: l.status, reviewNote: l.review_note, views: l.views, sold: l.sold, rating: Number(l.rating_avg), ratingCount: l.rating_count, submittedAt: l.submitted_at, reviewedAt: l.reviewed_at, createdAt: l.created_at })),
        orders: O.map((o) => ({ id: o.id, merchant: mName[o.merchant_id] || "?", title: o.title, student: o.student_name, email: o.student_email, amount: o.amount, fee: o.fee, net: o.net, rate: Number(o.commission_rate), status: o.status, fulfillment: o.fulfillment, txRef: o.tx_ref, createdAt: o.created_at, fulfilledAt: o.fulfilled_at, phone: o.phone, address: o.address })),
        reviews: R.map((r) => ({ id: r.id, merchant: mName[r.merchant_id] || "?", listing: lTitle[r.listing_id] || "?", student: r.student_name, email: r.student_email, rating: r.rating, comment: r.comment, reply: r.merchant_reply, status: r.status, createdAt: r.created_at })),
        payouts: P.map((p) => { const m = M.find((x) => x.id === p.merchant_id); return { id: p.id, merchantId: p.merchant_id, merchant: mName[p.merchant_id] || "?", amount: p.amount, status: p.status, reference: p.reference, note: p.note, requestedAt: p.requested_at, processedAt: p.processed_at, bank: m ? { bankName: m.bank_name, accountName: m.account_name, accountNumber: decryptText(m.account_number_enc) } : null }; }),
        log: (log || []).map((x) => ({ ...x, merchant: mName[x.merchant_id] || "" })),
      });
    }

    if (req.method !== "POST") return sendMethodNotAllowed(res);

    if (op === "listing-review") {
      const { data: l } = await sb.from("market_listings").select("*, merchants(email,business_name)").eq("id", String(b.id || "")).maybeSingle();
      if (!l) return sendErr(res, "Listing not found.", 404);
      const approve = b.decision === "approve";
      const note = clean(b.note, 500);
      if (!approve && note.length < 5) return sendErr(res, "Tell the merchant what to fix (at least a short sentence).");
      await sb.from("market_listings").update({ status: approve ? "approved" : "rejected", review_note: note || null, reviewed_at: new Date().toISOString() }).eq("id", l.id);
      await logMarket(sb, { merchantId: l.merchant_id, listingId: l.id, actor, action: approve ? "listing_approved" : "listing_rejected", detail: `${l.title}${note ? ` — ${note}` : ""}` });
      await sendMail(l.merchants.email, approve ? `Approved: ${l.title}` : `Changes needed: ${l.title}`,
        approve ? `Your listing "${l.title}" is approved and now live for students.${note ? `\n\nNote from the team: ${note}` : ""}` : `We could not approve "${l.title}" yet.\n\nWhat to fix: ${note}\n\nEdit it in your dashboard and submit it again.`,
        { emoji: approve ? "✅" : "📝", heading: approve ? "Your listing is live" : "Your listing needs changes", cta: { label: "Open dashboard", url: "https://elitescholars.site/merchants/dashboard" } });
      return sendOk(res, {});
    }

    if (op === "merchant-action") {
      const { data: m } = await sb.from("merchants").select("id,email,business_name,status").eq("id", String(b.id || "")).maybeSingle();
      if (!m) return sendErr(res, "Merchant not found.", 404);
      if (b.action === "suspend" || b.action === "activate") {
        await sb.from("merchants").update({ status: b.action === "suspend" ? "suspended" : "active" }).eq("id", m.id);
        if (b.action === "suspend") await sb.from("market_listings").update({ status: "paused" }).eq("merchant_id", m.id).eq("status", "approved");
        await logMarket(sb, { merchantId: m.id, actor, action: `merchant_${b.action}`, detail: clean(b.note, 200) });
        await sendMail(m.email, b.action === "suspend" ? "Your merchant account was suspended" : "Your merchant account is active again", b.action === "suspend" ? `Your listings are paused while we look into your account.${b.note ? `\n\nReason: ${clean(b.note, 300)}` : ""}\n\nReply to this email if you have questions.` : "You can sign in and sell again. Re-enable your listings from the dashboard.", { emoji: "🏪", heading: "Merchant account update" });
        return sendOk(res, {});
      }
      if (b.action === "rate") {
        const rate = Number(b.rate);
        if (!(rate >= 0 && rate <= 50)) return sendErr(res, "Commission must be between 0 and 50 percent.");
        await sb.from("merchants").update({ commission_rate: rate }).eq("id", m.id);
        await logMarket(sb, { merchantId: m.id, actor, action: "rate_changed", detail: `${rate}% (applies to new orders only)` });
        return sendOk(res, {});
      }
      return sendErr(res, "Unknown action.");
    }

    if (op === "order-refund") {
      const { data: o } = await sb.from("market_orders").select("*").eq("id", String(b.id || "")).maybeSingle();
      if (!o || o.status !== "paid") return sendErr(res, "Order not found.", 404);
      await sb.from("market_orders").update({ status: "refunded" }).eq("id", o.id);
      await logMarket(sb, { merchantId: o.merchant_id, actor, action: "order_refunded", detail: `${o.title} · ${naira(o.amount)} · ${o.tx_ref}. Refund the student in Flutterwave.` });
      return sendOk(res, { message: "Marked refunded and removed from the merchant's balance. Send the money back to the student from your Flutterwave dashboard." });
    }

    if (op === "review-action") {
      const { data: r } = await sb.from("market_reviews").select("id,listing_id").eq("id", String(b.id || "")).maybeSingle();
      if (!r) return sendErr(res, "Review not found.", 404);
      await sb.from("market_reviews").update({ status: b.action === "hide" ? "hidden" : "visible" }).eq("id", r.id);
      await refreshRating(sb, r.listing_id);
      return sendOk(res, {});
    }

    if (op === "payout-action") {
      const { data: p } = await sb.from("market_payouts").select("*, merchants(email,business_name)").eq("id", String(b.id || "")).maybeSingle();
      if (!p || p.status !== "requested") return sendErr(res, "That payout is already handled.", 404);
      const paid = b.action === "paid";
      const ref = clean(b.reference, 80), note = clean(b.note, 300);
      if (paid && !ref) return sendErr(res, "Add the transfer reference or receipt number.");
      if (!paid && !note) return sendErr(res, "Tell the merchant why it was rejected.");
      await sb.from("market_payouts").update({ status: paid ? "paid" : "rejected", reference: ref || null, note: note || null, processed_at: new Date().toISOString() }).eq("id", p.id);
      await logMarket(sb, { merchantId: p.merchant_id, actor, action: paid ? "payout_paid" : "payout_rejected", detail: `${naira(p.amount)} ${ref || note}` });
      await sendMail(p.merchants.email, paid ? `Payout sent: ${naira(p.amount)}` : "Your payout request was not approved", paid ? `We have paid ${naira(p.amount)} to your bank account. Reference: ${ref}.` : `We could not process your payout request of ${naira(p.amount)}. Reason: ${note}. The money is back in your available balance.`, { emoji: paid ? "💸" : "⚠️", heading: paid ? "You have been paid" : "Payout not approved" });
      return sendOk(res, {});
    }

    return sendErr(res, "Unknown request.", 404);
  } catch (e) {
    console.error("[admin-market]", op, e?.message);
    return sendErr(res, "Something went wrong.", 500);
  }
}
