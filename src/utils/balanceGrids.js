// Keeps every card grid in the marketplace and merchant pages even: no lonely card or half-empty last row.
// The CSS gives each grid a minimum card width. Here we pick how many columns fit, then try one column fewer
// and keep whichever leaves the last row fuller (e.g. 14 cards: 3 per row beats 4 per row with 2 left over).
const GRIDS = {
  '.mkx-grid': 236, '.mkx-tiles': 210, '.mkx-trust': 230, '.mkx-flow': 210, '.mkx-cover': 250, '.mkx-perks': 240,
  '.mk-grid': 230, '.mk-kpis': 190, '.mk-listings': 260, '.mkm-grid': 240,
};
const PHONE_TWO = ['.mkx-grid', '.mkx-tiles'];
const SEL = Object.keys(GRIDS).join(',');
// grids whose short last row is centred instead of left-aligned
const CENTER = ['.mkx-tiles', '.mkx-cover', '.mkx-trust', '.mkx-flow', '.mkx-perks'];

function pickCols(n, width, gap, minW) {
  const fit = Math.max(1, Math.floor((width + gap) / (minW + gap)));
  const max = Math.min(fit, Math.max(1, n));
  let best = max, bestEmpty = (max - (n % max)) % max;
  for (let c = max - 1; c >= Math.max(1, max - 1); c--) {
    const empty = (c - (n % c)) % c;
    if (empty < bestEmpty) { best = c; bestEmpty = empty; }
  }
  return best;
}

function fix(g) {
  const cs = window.getComputedStyle(g);
  if (cs.display !== 'grid') return;
  const key = Object.keys(GRIDS).find((s) => g.matches(s));
  const full = Array.from(g.children).filter((k) => k.hasAttribute('data-full'));
  const n = g.children.length - full.length;
  const w = g.clientWidth;
  if (!key || !n || !w) return;
  const gap = parseFloat(cs.columnGap) || 14;
  // phones: shop items and category cards are always two per row
  const phone = window.innerWidth <= 640 && PHONE_TWO.includes(key);
  const cols = phone ? Math.min(2, n) : pickCols(n, w, gap, GRIDS[key]);
  full.forEach((k) => { if (k.style.gridColumn !== '1 / -1') k.style.gridColumn = '1 / -1'; });
  const kids = Array.from(g.children).filter((k) => !k.hasAttribute('data-full'));
  const rem = n % cols;
  const centre = rem > 0 && cols > 1 && CENTER.some((s) => g.matches(s));
  const val = centre ? `repeat(${cols * 2}, minmax(0, 1fr))` : `repeat(${cols}, minmax(0, 1fr))`;
  if (g.style.gridTemplateColumns !== val) g.style.gridTemplateColumns = val;
  // centred short last row: every card spans two half-columns, the last row starts half a card in
  kids.forEach((k, i) => {
    let col = '';
    if (centre) col = i >= n - rem && i === n - rem ? `${cols - rem + 1} / span 2` : 'span 2';
    if (k.style.gridColumn !== col) k.style.gridColumn = col;
  });
}

function run() { try { document.querySelectorAll(SEL).forEach(fix); } catch { /* ignore */ } }

if (typeof window !== 'undefined' && !window.__esBalanceGrids) {
  window.__esBalanceGrids = true;
  let raf = 0;
  const later = () => { if (raf) return; raf = window.requestAnimationFrame(() => { raf = 0; run(); }); };
  window.addEventListener('resize', later);
  window.addEventListener('orientationchange', later);
  const start = () => {
    run();
    try { new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); } catch { /* ignore */ }
  };
  if (document.body) start(); else window.addEventListener('DOMContentLoaded', start);
}

export default run;
