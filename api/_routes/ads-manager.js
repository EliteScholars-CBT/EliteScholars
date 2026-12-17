// Ads Manager API: /api/data?route=ads/<op>
//   serve, track                     (public)   which ads to show and counting views and clicks
//   mine, save, submit, pause, resume, remove   (merchant)  their own ads
//   admin-list, admin-review, admin-stop, admin-settings  (admin, needs the "partners" permission)
import { sendOk, sendErr, sendMethodNotAllowed, setCors, readBody } from "../_helpers/response.js";
import { getSupabase, supabaseEnabled } from "../_helpers/supabase.js";
import { checkRateLimit } from "../_helpers/rateLimit.js";
import { merchantIdFromToken, clean, httpsUrl, naira, walletOf, logMarket } from "../_helpers/market.js";
import { adminFromToken } from "./admin.js";
import { sendMail } from "../_helpers/mail.js";
import {
  EXAMS, INTEREST_TAGS, PLACEMENTS, viewsCost, getAdSettings, adMoney, adImage, cleanTargeting, isLive, fitScore, statusLabel, dayList, endExpired,
} from "../_helpers/adsManager.js";

const ip = (req) => req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || "unknown";
const bearer = (req) => (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
const lagosDay = () => new Date(Date.now() + 3600000).toISOString().slice(0, 10);

const adOut = (sb, a, daily = []) => ({
  id: a.id, listingId: a.listing_id, name: a.name, title: a.title, body: a.body, cta: a.cta, link: a.link, image: adImage(sb, a.image_path), imageRaw: a.image_path || "", imagePaths: Array.isArray(a.images) ? a.images : [], images: (Array.isArray(a.images) ? a.images : []).map((x) => adImage(sb, x)).filter(Boolean),
  placements: a.placements || [], targeting: a.targeting || {}, days: a.days, viewsTarget: a.views_target || null, dailyRate: a.daily_rate, cost: a.cost, status: a.status, statusLabel: statusLabel[a.status] || a.status,
  reviewNote: a.review_note || "", startsAt: a.starts_at, endsAt: a.ends_at, submittedAt: a.submitted_at, createdAt: a.created_at,
  impressions: a.impressions, clicks: a.clicks, ctr: a.impressions ? Math.round((a.clicks / a.impressions) * 1000) / 10 : 0,
  daily: daily.filter((d) => d.ad_id === a.id).map((d) => ({ day: d.day, placement: d.placement, impressions: d.impressions, clicks: d.clicks })),
});

async function dailyFor(sb, ids, n = 14) {
  if (!ids.length) return [];
  const from = dayList(n)[0];
  const { data } = await sb.from("market_ad_daily").select("*").in("ad_id", ids).gte("day", from).limit(5000);
  return data || [];
}

export default async function handler(req, res) {
  setCors(res);
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (!supabaseEnabled()) return sendErr(res, "Ads are not available right now.", 503);
  const op = String(req.query?.op || "");
  const sb = getSupabase();

  try {
    /* ─────────── public ─────────── */
    if (op === "serve") {
      await endExpired(sb);
      const settings = await getAdSettings(sb);
      if (!settings.enabled) return sendOk(res, { ads: [] });
      const placement = PLACEMENTS.includes(req.query.placement) ? req.query.placement : "learn";
      const exam = String(req.query.exam || "").toLowerCase();
      const interests = String(req.query.interests || "").toLowerCase().split(",").map((s) => s.trim()).filter((s) => INTEREST_TAGS.includes(s)).slice(0, 30);
      const limit = Math.min(8, Math.max(1, Number(req.query.limit) || 4));
      const { data } = await sb.from("market_ads").select("*, merchants(business_name,status)").eq("status", "approved").contains("placements", [placement]).limit(200);
      const viewer = { exam: EXAMS.includes(exam) ? exam : "", interests };
      const seed = Number(req.query.seed) || Math.floor(Date.now() / 600000);
      const ranked = (data || [])
        .filter((a) => isLive(a) && a.merchants && a.merchants.status === "active")
        .map((a, i) => ({ a, s: fitScore(a, viewer), r: ((seed * 31 + i * 17 + a.id.charCodeAt(0)) % 7) / 10 }))
        .filter((x) => x.s !== null)
        .sort((x, y) => (y.s + y.r) - (x.s + x.r))
        .slice(0, limit);
      return sendOk(res, {
        ads: ranked.map(({ a }) => ({
          id: a.id, title: a.title, desc: a.body, cta: a.cta || "Open", image: adImage(sb, a.image_path), sponsor: a.merchants.business_name,
          link: a.listing_id ? `/market/${a.listing_id}` : a.link, listingId: a.listing_id || null,
        })),
      });
    }

    if (op === "track") {
      if (req.method !== "POST") return sendMethodNotAllowed(res);
      const b = readBody(req);
      const id = String(b.id || "");
      if (!/^[0-9a-f-]{36}$/.test(id)) return sendOk(res, {});
      const clk = b.kind === "click" ? 1 : 0;
      const { allowed } = await checkRateLimit(`adtrack:${clk ? "c" : "i"}:${ip(req)}`, clk ? 90 : 900, 3600);
      if (!allowed) return sendOk(res, {});
      const { data: a } = await sb.from("market_ads").select("id,status,starts_at,ends_at,impressions,views_target").eq("id", id).maybeSingle();
      if (!a || !isLive(a)) return sendOk(res, {});
      const place = PLACEMENTS.includes(b.placement) ? b.placement : "learn";
      await sb.rpc("bump_ad", { p_ad: id, p_day: lagosDay(), p_place: place, p_imp: clk ? 0 : 1, p_clk: clk });
      // the views the merchant paid for have been delivered: finish the ad
      if (!clk && a.views_target && (a.impressions || 0) + 1 >= a.views_target) await sb.from("market_ads").update({ status: "ended", updated_at: new Date().toISOString() }).eq("id", id).eq("status", "approved");
      return sendOk(res, {});
    }

    /* ─────────── admin ─────────── */
    if (op.startsWith("admin-")) {
      const who = adminFromToken(bearer(req));
      if (!who) return sendErr(res, "Session expired. Please sign in again.", 401);
      if (!(who.owner || (who.perms || []).includes("partners"))) return sendErr(res, "You don't have access to that.", 403);
      const actor = `admin:${who.name || who.id}`;

      if (op === "admin-list") {
        await endExpired(sb);
        const [{ data: ads }, { data: ms }] = await Promise.all([
          sb.from("market_ads").select("*").order("submitted_at", { ascending: false, nullsFirst: false }).limit(500),
          sb.from("merchants").select("id,business_name,email").limit(1000),
        ]);
        const name = Object.fromEntries((ms || []).map((m) => [m.id, m]));
        const daily = await dailyFor(sb, (ads || []).map((a) => a.id), 14);
        const list = (ads || []).map((a) => ({ ...adOut(sb, a, daily), merchantId: a.merchant_id, merchant: (name[a.merchant_id] || {}).business_name || "?", merchantEmail: (name[a.merchant_id] || {}).email || "" }));
        const live = list.filter((a) => a.status === "approved");
        return sendOk(res, {
          settings: await getAdSettings(sb), exams: EXAMS, interests: INTEREST_TAGS,
          totals: { pending: list.filter((a) => a.status === "pending").length, live: live.length, impressions: list.reduce((s, a) => s + a.impressions, 0), clicks: list.reduce((s, a) => s + a.clicks, 0), revenue: list.filter((a) => ["approved", "paused", "ended"].includes(a.status)).reduce((s, a) => s + a.cost, 0) },
          ads: list,
        });
      }

      if (req.method !== "POST") return sendMethodNotAllowed(res);
      const b = readBody(req);

      if (op === "admin-settings") {
        const rate = Math.max(0, Math.min(1000000, Math.floor(Number(b.ratePerDay) || 0)));
        const maxDays = Math.max(1, Math.min(365, Math.floor(Number(b.maxDays) || 30)));
        const prev = await getAdSettings(sb);
        const cpm = b.cpm === undefined ? prev.cpm : Math.max(0, Math.min(1000000, Math.floor(Number(b.cpm) || 0)));
        const value = { enabled: b.enabled !== false, ratePerDay: rate, maxDays, cpm };
        await sb.from("settings").upsert({ key: "ad_manager", value }, { onConflict: "key" });
        return sendOk(res, { message: "Ad settings saved.", settings: await getAdSettings(sb) });
      }

      const { data: a } = await sb.from("market_ads").select("*, merchants(id,email,business_name,status)").eq("id", String(b.id || "")).maybeSingle();
      if (!a) return sendErr(res, "Ad not found.", 404);
      const m = a.merchants || {};

      if (op === "admin-review") {
        if (a.status !== "pending") return sendErr(res, "This ad is not waiting for review.");
        const approve = b.decision === "approve";
        const note = clean(b.note, 300);
        if (!approve && note.length < 4) return sendErr(res, "Tell the merchant why it was not approved.");
        let upd;
        if (approve) {
          if (m.status !== "active") return sendErr(res, "This merchant account is not active.");
          const w = await walletOf(sb, a.merchant_id);
          if (a.cost > 0 && w.available < a.cost) return sendErr(res, `The merchant's available balance (${naira(w.available)}) no longer covers this ad (${naira(a.cost)}). Ask them to top up by selling more, or reject with a note.`);
          const start = Date.now();
          upd = { status: "approved", review_note: note || null, reviewed_at: new Date().toISOString(), starts_at: new Date(start).toISOString(), ends_at: new Date(start + a.days * 86400000).toISOString() };
        } else upd = { status: "rejected", review_note: note, reviewed_at: new Date().toISOString() };
        await sb.from("market_ads").update({ ...upd, updated_at: new Date().toISOString() }).eq("id", a.id);
        await logMarket(sb, { merchantId: a.merchant_id, actor, action: approve ? "ad_approved" : "ad_rejected", detail: `${a.title}${note ? ` · ${note}` : ""}` });
        try {
          await sendMail(m.email, approve ? `Your ad is live: ${a.title}` : `Your ad needs changes: ${a.title}`,
            approve ? `Your ad "${a.title}" was approved and is running now for ${a.days} day${a.days === 1 ? "" : "s"}. Open your Ads page to see views and clicks.` : `We could not approve your ad "${a.title}". Reason: ${note}. Edit it and send it again.`,
            { emoji: approve ? "📣" : "📝", heading: approve ? "Your ad is live" : "Your ad was not approved", cta: { label: "Open my ads", url: "https://elitescholars.site/merchants/ads" } });
        } catch { /* mail is best effort */ }
        return sendOk(res, { message: approve ? "Ad approved. It is live now." : "Ad rejected and the merchant was told." });
      }

      if (op === "admin-stop") {
        if (!["approved", "paused"].includes(a.status)) return sendErr(res, "Only a running ad can be stopped.");
        const note = clean(b.note, 300) || "Stopped by Elite Scholars.";
        await sb.from("market_ads").update({ status: "rejected", review_note: note, ends_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq("id", a.id);
        await logMarket(sb, { merchantId: a.merchant_id, actor, action: "ad_stopped", detail: `${a.title} · ${note}` });
        try { await sendMail(m.email, `Your ad was stopped: ${a.title}`, `We stopped your ad "${a.title}". ${note}`, { emoji: "⛔", heading: "Your ad was stopped" }); } catch { /* ignore */ }
        return sendOk(res, { message: "Ad stopped." });
      }
      return sendErr(res, "Unknown request.", 404);
    }

    /* ─────────── merchant ─────────── */
    const mid = merchantIdFromToken(bearer(req));
    if (!mid) return sendErr(res, "Session expired. Please sign in again.", 401);
    const { data: m } = await sb.from("merchants").select("id,email,business_name,status").eq("id", mid).maybeSingle();
    if (!m) return sendErr(res, "This account no longer exists.", 401);

    if (op === "mine") {
      await endExpired(sb);
      const { data: ads } = await sb.from("market_ads").select("*").eq("merchant_id", m.id).order("created_at", { ascending: false }).limit(200);
      const { data: ls } = await sb.from("market_listings").select("id,title,price_ngn,image_path,category,status").eq("merchant_id", m.id).eq("status", "approved").limit(300);
      const w = await walletOf(sb, m.id);
      const money = await adMoney(sb, m.id);
      const daily = await dailyFor(sb, (ads || []).map((a) => a.id), 14);
      return sendOk(res, {
        merchant: { id: m.id, name: m.business_name, active: m.status === "active" },
        settings: await getAdSettings(sb), exams: EXAMS, interests: INTEREST_TAGS,
        balance: { available: Math.max(0, w.available - money.held), spent: money.spent, held: money.held },
        listings: (ls || []).map((l) => ({ id: l.id, title: l.title, price: l.price_ngn, image: adImage(sb, l.image_path), imageRaw: l.image_path || "", category: l.category })),
        ads: (ads || []).map((a) => adOut(sb, a, daily)),
      });
    }

    if (req.method !== "POST") return sendMethodNotAllowed(res);
    const b = readBody(req);

    if (op === "save") {
      if (m.status !== "active") return sendErr(res, "Your merchant account needs to be active to run ads.");
      const settings = await getAdSettings(sb);
      let ad = null;
      if (b.id) {
        const { data } = await sb.from("market_ads").select("*").eq("id", String(b.id)).eq("merchant_id", m.id).maybeSingle();
        if (!data) return sendErr(res, "Ad not found.", 404);
        if (!["draft", "rejected", "paused"].includes(data.status)) return sendErr(res, "Pause the ad (or wait for the review) before changing it.");
        ad = data;
      }
      let listing = null;
      if (b.listingId) {
        const { data } = await sb.from("market_listings").select("id,title,summary,image_path,status").eq("id", String(b.listingId)).eq("merchant_id", m.id).maybeSingle();
        if (!data || data.status !== "approved") return sendErr(res, "Pick one of your live listings.");
        listing = data;
      }
      // Ads run in the marketplace, where an ad is the listing's own card marked Sponsored, so it needs a live listing to open.
      if (!listing) return sendErr(res, "Choose which of your live listings shoppers should open when they tap the ad.");
      const title = clean(b.title || (listing && listing.title), 60);
      const body = clean(b.body || (listing && listing.summary), 160);
      const link = listing ? "" : httpsUrl(b.link);
      if (title.length < 4) return sendErr(res, "Give the ad a headline (at least 4 letters).");
      if (!listing && !link) return sendErr(res, "Add the https:// link people should go to, or pick one of your listings.");
      const days = Math.max(1, Math.min(settings.maxDays, Math.floor(Number(b.days) || 30)));
      const views = Math.max(settings.minViews, Math.min(settings.maxViews, Math.round((Number(b.views) || 5000) / 1000) * 1000));
      const placements = ["market"];
      // Up to 3 pictures that take turns on the sponsored card. Each must be one this merchant uploaded.
      const imagePaths = (Array.isArray(b.imagePaths) ? b.imagePaths : []).map((x) => clean(x, 200)).filter(Boolean).slice(0, 3);
      if (imagePaths.some((x) => !x.startsWith(`${m.id}/`))) return sendErr(res, "One of those images does not belong to your account.");
      const img = imagePaths[0] || (b.imageRaw ? (httpsUrl(b.imageRaw) || clean(b.imageRaw, 200)) : (listing ? listing.image_path : ""));
      const row = {
        listing_id: listing ? listing.id : null, name: clean(b.name, 60) || title, title, body, cta: clean(b.cta, 24) || "Open", link, image_path: img || null, images: imagePaths,
        placements, targeting: cleanTargeting(b.targeting), days, views_target: views, daily_rate: settings.cpm, cost: viewsCost(views, settings.cpm), updated_at: new Date().toISOString(),
      };
      if (ad) await sb.from("market_ads").update({ ...row, status: ad.status === "paused" ? "paused" : "draft" }).eq("id", ad.id);
      else { const ins = await sb.from("market_ads").insert({ ...row, merchant_id: m.id }).select("id").maybeSingle(); ad = ins.data; }
      return sendOk(res, { message: "Saved.", id: ad && ad.id });
    }

    const { data: ad } = await sb.from("market_ads").select("*").eq("id", String(b.id || "")).eq("merchant_id", m.id).maybeSingle();
    if (!ad) return sendErr(res, "Ad not found.", 404);

    if (op === "submit") {
      if (!["draft", "rejected"].includes(ad.status)) return sendErr(res, "This ad was already sent.");
      const settings = await getAdSettings(sb);
      const cost = ad.views_target ? viewsCost(ad.views_target, settings.cpm) : settings.ratePerDay * ad.days;
      if (cost > 0) {
        const w = await walletOf(sb, m.id);
        const money = await adMoney(sb, m.id);
        if (w.available - money.held < cost) return sendErr(res, `This ad costs ${naira(cost)} but your available balance is ${naira(Math.max(0, w.available - money.held))}.`);
      }
      await sb.from("market_ads").update({ status: "pending", cost, daily_rate: ad.views_target ? settings.cpm : settings.ratePerDay, submitted_at: new Date().toISOString(), review_note: null, updated_at: new Date().toISOString() }).eq("id", ad.id);
      await logMarket(sb, { merchantId: m.id, actor: m.email, action: "ad_submitted", detail: ad.title });
      try { const { notifyAdmin } = await import("../_helpers/mail.js"); await notifyAdmin("New ad to review", `${m.business_name} sent an ad for review: "${ad.title}".`, { emoji: "📣", heading: "New ad to review", rows: [["Merchant", m.business_name], ["Ad", ad.title], ["Views", ad.views_target ? String(ad.views_target) : "-"], ["Days", String(ad.days)], ["Cost", naira(cost)]] }); } catch { /* ignore */ }
      return sendOk(res, { message: "Sent for review. We usually reply within a day." });
    }
    if (op === "pause") {
      if (ad.status !== "approved") return sendErr(res, "Only a live ad can be paused.");
      await sb.from("market_ads").update({ status: "paused", updated_at: new Date().toISOString() }).eq("id", ad.id);
      return sendOk(res, { message: "Ad paused. The days left keep counting, so resume it soon." });
    }
    if (op === "resume") {
      if (ad.status !== "paused" || !ad.ends_at || new Date(ad.ends_at).getTime() <= Date.now()) return sendErr(res, "This ad cannot be resumed.");
      await sb.from("market_ads").update({ status: "approved", updated_at: new Date().toISOString() }).eq("id", ad.id);
      return sendOk(res, { message: "Ad is live again." });
    }
    if (op === "remove") {
      if (!["draft", "rejected", "ended"].includes(ad.status)) return sendErr(res, "Pause or finish the ad before removing it.");
      await sb.from("market_ads").delete().eq("id", ad.id);
      return sendOk(res, { message: "Removed." });
    }
    return sendErr(res, "Unknown request.", 404);
  } catch (e) {
    console.error("[ads]", op, e && e.message);
    return sendErr(res, "Something went wrong. Please try again.", 500);
  }
}
