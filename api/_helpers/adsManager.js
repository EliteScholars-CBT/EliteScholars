// Merchant ads (Ads Manager): shared rules for the merchant, public and admin routes.
// An ad is paid for by the merchant's earnings balance when the admin approves it. The price follows the number of views the
// merchant picks (settings key "ad_manager", `cpm` = naira per 1,000 views; the admin can change it). An approved ad runs until it has
// delivered those views or `days` days have passed, whichever comes first.
import { getSupabase } from "./supabase.js";
import { BUCKET, CATEGORIES } from "./market.js";

export const EXAMS = ["jamb", "waec", "neco", "gst", "postutme"];
export const SUBJECT_TAGS = ["english", "mathematics", "physics", "chemistry", "biology", "economics", "government", "literature", "accounting", "geography", "commerce", "civic education", "agricultural science", "computer studies"];
export const PLACEMENTS = ["learn", "market", "results"];
export const slug = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
export const CATEGORY_TAGS = CATEGORIES.map((c) => `shop:${slug(c)}`);
export const INTEREST_TAGS = [...SUBJECT_TAGS.map((s) => `subject:${slug(s)}`), ...CATEGORY_TAGS];

export const DEFAULT_AD_SETTINGS = { enabled: true, ratePerDay: 300, maxDays: 90, minDays: 1, cpm: 1500, minViews: 1000, maxViews: 200000 };
export const viewsCost = (views, cpm) => Math.ceil((Number(views) || 0) / 1000) * (Number(cpm) || 0);

export async function getAdSettings(sb = getSupabase()) {
  try {
    const { data } = await sb.from("settings").select("value").eq("key", "ad_manager").maybeSingle();
    const v = (data && data.value) || {};
    const n = (x, d, lo, hi) => { const k = Math.floor(Number(x)); return Number.isFinite(k) ? Math.min(hi, Math.max(lo, k)) : d; };
    return { enabled: v.enabled !== false, ratePerDay: n(v.ratePerDay, 300, 0, 1000000), maxDays: n(v.maxDays, 90, 1, 365), minDays: 1, cpm: n(v.cpm, 1500, 0, 1000000), minViews: 1000, maxViews: 200000 };
  } catch { return { ...DEFAULT_AD_SETTINGS }; }
}

// What a merchant has spent on ads (counted once the ad is approved) and what is held for ads still in review.
export async function adMoney(sb, merchantId) {
  const { data } = await sb.from("market_ads").select("cost,status").eq("merchant_id", merchantId).limit(2000);
  let spent = 0, held = 0;
  for (const a of data || []) {
    if (a.status === "approved" || a.status === "paused" || a.status === "ended") spent += a.cost || 0;
    else if (a.status === "pending") held += a.cost || 0;
  }
  return { spent, held };
}

export const adImage = (sb, p) => {
  if (!p) return null;
  if (/^https:\/\//.test(p)) return p;
  try { return sb.storage.from(BUCKET).getPublicUrl(p).data.publicUrl; } catch { return null; }
};

export const cleanTargeting = (t) => {
  const exams = (Array.isArray(t && t.exams) ? t.exams : []).map((x) => String(x).toLowerCase()).filter((x) => EXAMS.includes(x));
  const interests = (Array.isArray(t && t.interests) ? t.interests : []).map((x) => String(x).toLowerCase()).filter((x) => INTEREST_TAGS.includes(x));
  return { exams: [...new Set(exams)], interests: [...new Set(interests)].slice(0, 12) };
};

export const isLive = (a, now = Date.now()) => a.status === "approved" && a.starts_at && a.ends_at && new Date(a.starts_at).getTime() <= now && new Date(a.ends_at).getTime() > now && !(a.views_target && (a.impressions || 0) >= a.views_target);

// How well an ad fits a viewer. null = does not fit at all. Broad ads (no targeting) always fit with a low score.
export function fitScore(ad, viewer) {
  const t = ad.targeting || {};
  const exams = t.exams || [], ints = t.interests || [];
  if (exams.length && !(viewer.exam && exams.includes(viewer.exam))) return null;
  let score = 1;
  if (exams.length) score += 2;
  if (ints.length) {
    const hit = ints.filter((i) => viewer.interests.includes(i)).length;
    if (!hit) return null;
    score += 3 * hit;
  }
  return score;
}

export const statusLabel = { draft: "Draft", pending: "In review", approved: "Live", rejected: "Not approved", paused: "Paused", ended: "Finished" };

export function dayList(n) {
  const out = [];
  const H = 3600000, D = 86400000, now = Date.now();
  for (let i = n - 1; i >= 0; i--) out.push(new Date(now - i * D + H).toISOString().slice(0, 10));
  return out;
}

// Finish ads whose time is up (called whenever ads are listed or served).
export async function endExpired(sb) {
  try { await sb.from("market_ads").update({ status: "ended", updated_at: new Date().toISOString() }).eq("status", "approved").lt("ends_at", new Date().toISOString()); } catch { /* best effort */ }
}

// Ads for the marketplace: approved ads that promote one of the merchant's own listings, best fit for this viewer first.
export async function sponsoredListings(sb, query = {}) {
  try {
    const settings = await getAdSettings(sb);
    if (!settings.enabled) return [];
    const exam = String(query.exam || "").toLowerCase();
    const interests = String(query.interests || "").toLowerCase().split(",").map((s) => s.trim()).filter((s) => INTEREST_TAGS.includes(s)).slice(0, 30);
    const viewer = { exam: EXAMS.includes(exam) ? exam : "", interests };
    const { data } = await sb.from("market_ads").select("id,listing_id,status,starts_at,ends_at,targeting,impressions,views_target,images,merchants(status)").eq("status", "approved").contains("placements", ["market"]).not("listing_id", "is", null).limit(100);
    const seed = Math.floor(Date.now() / 600000);
    return (data || [])
      .filter((a) => isLive(a) && a.merchants && a.merchants.status === "active")
      .map((a, i) => ({ adId: a.id, listingId: a.listing_id, images: (Array.isArray(a.images) ? a.images : []).map((x) => adImage(sb, x)).filter(Boolean), s: fitScore(a, viewer), r: ((seed * 31 + i * 17 + a.id.charCodeAt(0)) % 7) / 10 }))
      .filter((x) => x.s !== null)
      .sort((x, y) => (y.s + y.r) - (x.s + x.r))
      .slice(0, 3);
  } catch { return []; }
}
