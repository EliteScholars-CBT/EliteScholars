// Merchant ads: who is looking (exam + interests, from what this device already knows) and view/click counting.
const SHOP_KEY = 'es_shop_interests';
const slug = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);

// Subjects the student has opened in Learn on this device (the app saves progress under es_learn_<exam>_<subject>).
export function adInterests(examType) {
  const tags = [];
  try {
    const prefix = `es_learn_${examType || 'waec'}_`;
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && k.startsWith(prefix)) tags.push(`subject:${slug(k.slice(prefix.length))}`);
    }
    const shop = JSON.parse(localStorage.getItem(SHOP_KEY) || '[]');
    if (Array.isArray(shop)) shop.slice(0, 6).forEach((c) => tags.push(`shop:${slug(c)}`));
  } catch { /* storage can be blocked */ }
  return [...new Set(tags)].slice(0, 24);
}

// Best guess of the exam this student prepares for: the one whose Learn subjects they opened most often.
export function guessExam() {
  const n = {};
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const m = /^es_learn_(jamb|waec|neco|gst|postutme)_/.exec(localStorage.key(i) || '');
      if (m) n[m[1]] = (n[m[1]] || 0) + 1;
    }
  } catch { /* ignore */ }
  return Object.keys(n).sort((a, b) => n[b] - n[a])[0] || '';
}

// Remember a marketplace category the student looked at (most recent first).
export function noteShopInterest(category) {
  if (!category || category === 'all') return;
  try {
    const cur = JSON.parse(localStorage.getItem(SHOP_KEY) || '[]');
    const next = [category, ...(Array.isArray(cur) ? cur : []).filter((c) => c !== category)].slice(0, 8);
    localStorage.setItem(SHOP_KEY, JSON.stringify(next));
  } catch { /* ignore */ }
}

export async function fetchMerchantAds(placement, examType, limit = 3) {
  try {
    const q = new URLSearchParams({ route: 'ads/serve', placement, exam: examType || '', interests: adInterests(examType).join(','), limit: String(limit) });
    const r = await fetch(`/api/data?${q}`);
    const d = await r.json();
    return d && d.success && Array.isArray(d.ads) ? d.ads : [];
  } catch { return []; }
}

const sent = new Set();
export function trackMerchantAd(id, kind, placement) {
  if (!id) return;
  if (kind === 'view') { const k = `${id}:${placement}`; if (sent.has(k)) return; sent.add(k); }
  try {
    fetch('/api/data?route=ads/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, kind, placement }), keepalive: true }).catch(() => {});
  } catch { /* ignore */ }
}
