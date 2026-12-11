// Merchant dashboard extras: analytics tab, notification bell, theme switch and the small charts they use.
// Everything reads the dashboard payload that /api/data?route=merchant/me already returns.
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { naira, dtt, Stars } from '../utils/mkui';
import '../styles/merchant-extra.css';

const TZ = 'Africa/Lagos';
const DAY = 86400000;
const dayKey = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: TZ });
const hourOf = (d) => Number(new Date(d).toLocaleString('en-GB', { hour: '2-digit', hour12: false, timeZone: TZ })) % 24;
const addDays = (k, n) => new Date(new Date(`${k}T00:00:00Z`).getTime() + n * DAY).toISOString().slice(0, 10);
const diffDays = (a, b) => Math.round((new Date(`${b}T00:00:00Z`) - new Date(`${a}T00:00:00Z`)) / DAY);
const dayLabel = (k) => new Date(`${k}T00:00:00Z`).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const hourLabel = (h) => (h === 0 ? '12am' : h < 12 ? `${h}am` : h === 12 ? '12pm' : `${h - 12}pm`);
const compact = (n) => (n >= 1e6 ? `${+(n / 1e6).toFixed(1)}m` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)}k` : String(Math.round(n)));
const niceMax = (m) => { if (m <= 0) return 4; const p = 10 ** Math.floor(Math.log10(m)); const f = m / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };

/* ---------- icons ---------- */
const SVG = ({ children, size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }}>{children}</svg>;
const BellIc = () => <SVG><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" /></SVG>;
const MoonIc = () => <SVG><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></SVG>;
const SunIc = () => <SVG><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></SVG>;
const NIC = {
  cart: <><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5-6" /></>,
  alert: <><path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" /></>,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  cash: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></>,
  box: <><path d="M21 8l-9-5-9 5v8l9 5 9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></>,
};

/* ---------- theme switch ---------- */
export function ThemeSwitch({ theme, onToggle }) {
  return (
    <button type="button" className="mka-icbtn" onClick={onToggle} aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} title={theme === 'light' ? 'Dark mode' : 'Light mode'}>
      {theme === 'light' ? <MoonIc /> : <SunIc />}
    </button>
  );
}

/* ---------- notifications ---------- */
export function buildNotifs(d) {
  const out = [];
  const cut = Date.now() - 14 * DAY;
  const rec = (t) => t && new Date(t).getTime() > cut;
  const s = d.stats;
  if (s.toFulfil > 0) out.push({ id: 'todo-orders', todo: true, icon: 'cart', tone: 'warn', title: `${s.toFulfil} order${s.toFulfil > 1 ? 's' : ''} to deliver`, text: 'Mark them delivered to release your money.', tab: 'orders' });
  d.listings.filter((l) => l.type === 'physical' && l.status === 'approved' && l.stock <= LOW_STOCK).forEach((l) => out.push({ id: `todo-stock-${l.id}`, todo: true, icon: 'box', tone: 'warn', title: l.stock ? `Low stock: ${l.stock} left` : 'Out of stock', text: l.title, tab: 'inventory' }));
  if (!d.merchant.bank.saved) out.push({ id: 'todo-bank', todo: true, icon: 'cash', tone: 'warn', title: 'Add your bank details', text: 'You need them before you can withdraw.', tab: 'settings' });
  d.orders.filter((o) => rec(o.createdAt)).slice(0, 20).forEach((o) => out.push(o.status === 'refunded'
    ? { id: `o-${o.id}`, icon: 'alert', tone: 'bad', title: 'Order refunded', text: `${o.student}: ${o.title}`, at: o.createdAt, tab: 'orders' }
    : { id: `o-${o.id}`, icon: 'cart', tone: 'ok', title: `New order · ${naira(o.net)}`, text: `${o.student} bought ${o.title}`, at: o.createdAt, tab: 'orders' }));
  d.listings.filter((l) => rec(l.reviewedAt) && ['approved', 'rejected'].includes(l.status)).forEach((l) => out.push(l.status === 'approved'
    ? { id: `l-${l.id}-${l.reviewedAt}`, icon: 'check', tone: 'ok', title: 'Your listing is live', text: l.title, at: l.reviewedAt, tab: 'listings' }
    : { id: `l-${l.id}-${l.reviewedAt}`, icon: 'alert', tone: 'bad', title: 'Listing needs changes', text: l.reviewNote ? `${l.title}: ${l.reviewNote}` : l.title, at: l.reviewedAt, tab: 'listings' }));
  d.reviews.filter((r) => rec(r.createdAt) && r.status === 'visible').slice(0, 10).forEach((r) => out.push({ id: `r-${r.id}`, icon: 'star', tone: 'gold', title: `New ${r.rating}-star review`, text: `${r.student} on ${r.listing}${r.comment ? `: “${r.comment.slice(0, 70)}”` : ''}`, at: r.createdAt, tab: 'reviews' }));
  d.payouts.filter((p) => rec(p.processedAt) && ['paid', 'rejected'].includes(p.status)).forEach((p) => out.push(p.status === 'paid'
    ? { id: `p-${p.id}`, icon: 'cash', tone: 'ok', title: `Payout sent · ${naira(p.amount)}`, text: p.reference ? `Reference ${p.reference}` : 'It is on its way to your bank.', at: p.processedAt, tab: 'payouts' }
    : { id: `p-${p.id}`, icon: 'alert', tone: 'bad', title: 'Payout declined', text: p.note || `${naira(p.amount)} went back to your balance.`, at: p.processedAt, tab: 'payouts' }));
  const todo = out.filter((x) => x.todo);
  const rest = out.filter((x) => !x.todo).sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 30);
  return [...todo, ...rest];
}

export function Bell({ items, merchantId, go }) {
  const key = `es_mk_seen_${merchantId}`;
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(() => { try { return Number(localStorage.getItem(key)) || 0; } catch { return 0; } });
  const box = useRef(null);
  const unread = items.filter((i) => i.at && new Date(i.at).getTime() > seen).length;
  const todo = items.filter((i) => i.todo).length;
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', away); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  const markRead = () => { const t = Date.now(); setSeen(t); try { localStorage.setItem(key, String(t)); } catch { /* ignore */ } };
  const badge = unread + todo;
  return (
    <div className="mka-bellwrap" ref={box}>
      <button type="button" className="mka-icbtn" onClick={() => setOpen((o) => !o)} aria-label={`Notifications${badge ? `, ${badge} new` : ''}`} aria-expanded={open}>
        <BellIc />{badge > 0 && <span className="mka-dot">{badge > 9 ? '9+' : badge}</span>}
      </button>
      {open && (
        <div className="mka-pop" role="dialog" aria-label="Notifications">
          <div className="mka-pop-h"><b>Notifications</b>{unread > 0 && <button type="button" onClick={markRead}>Mark all read</button>}</div>
          <div className="mka-pop-b">
            {items.length ? items.map((i) => (
              <button type="button" key={i.id} className={`mka-n ${i.at && new Date(i.at).getTime() > seen ? 'new' : ''}`} onClick={() => { setOpen(false); go(i.tab); }}>
                <span className={`mka-nic ${i.tone}`}><SVG size={16}>{NIC[i.icon]}</SVG></span>
                <span className="mka-nt"><b>{i.title}</b><span>{i.text}</span><small>{i.todo ? 'To do' : dtt(i.at)}</small></span>
              </button>
            )) : <div className="mk-empty">You are all caught up. New orders, reviews and listing updates show up here.</div>}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- charts ---------- */
export function Chart({ labels, values, fmt = (v) => String(v), kind = 'area' }) {
  const [h, setH] = useState(null);
  const gid = useRef(`g${Math.random().toString(36).slice(2, 8)}`).current;
  const W = 640, H = 220, L = 46, R = 10, T = 14, B = 26;
  const n = values.length;
  const max = niceMax(Math.max(0, ...values));
  const bw = (W - L - R) / Math.max(1, n);
  const cx = (i) => L + bw * (i + 0.5);
  const y = (v) => T + (H - T - B) * (1 - v / max);
  const pts = values.map((v, i) => [cx(i), y(v)]);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
  const area = n ? `${line}L${pts[n - 1][0].toFixed(1)} ${H - B}L${pts[0][0].toFixed(1)} ${H - B}Z` : '';
  const step = Math.max(1, Math.ceil(n / 6));
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) / r.width * W;
    setH(Math.max(0, Math.min(n - 1, Math.floor((px - L) / bw))));
  };
  const total = values.reduce((a, b) => a + b, 0);
  if (!n || !total) return <div className="mk-empty">Nothing to chart in this period yet.</div>;
  return (
    <div className="mka-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Chart" onMouseMove={move} onTouchMove={move} onMouseLeave={() => setH(null)} onTouchEnd={() => setH(null)}>
        <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--gold)', stopOpacity: 0.38 }} /><stop offset="1" style={{ stopColor: 'var(--gold)', stopOpacity: 0 }} /></linearGradient></defs>
        {[0, 1, 2, 3, 4].map((t) => { const v = (max * t) / 4; return <g key={t}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="mka-grid" /><text x={L - 8} y={y(v) + 4} textAnchor="end" className="mka-axis">{compact(v)}</text></g>; })}
        {labels.map((l, i) => (i % step === 0 ? <text key={i} x={cx(i)} y={H - 7} textAnchor="middle" className="mka-axis">{l}</text> : null))}
        {kind === 'area' ? (<>
          <path d={area} fill={`url(#${gid})`} />
          <path d={line} fill="none" className="mka-line" />
          {n <= 31 && pts.map((p, i) => (values[i] > 0 ? <circle key={i} cx={p[0]} cy={p[1]} r="2.6" className="mka-pt" /> : null))}
        </>) : values.map((v, i) => <rect key={i} x={L + bw * i + bw * 0.14} width={bw * 0.72} y={y(v)} height={Math.max(v ? 2 : 0, H - B - y(v))} rx={Math.min(5, bw * 0.3)} className={`mka-bar ${h === i ? 'on' : ''}`} />)}
        {h !== null && <><line x1={cx(h)} x2={cx(h)} y1={T} y2={H - B} className="mka-hair" />{kind === 'area' && <circle cx={cx(h)} cy={y(values[h])} r="5" className="mka-hot" />}</>}
      </svg>
      {h !== null && <div className="mka-tip" style={{ left: `${Math.min(86, Math.max(14, (cx(h) / W) * 100))}%` }}><small>{labels[h]}</small><b>{fmt(values[h])}</b></div>}
    </div>
  );
}

function BarList({ rows, fmt = (v) => v, empty = 'Nothing yet.' }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  if (!rows.length) return <div className="mk-empty">{empty}</div>;
  return (
    <div className="mka-bl">
      {rows.map((r) => (
        <div key={r.label} className="mka-bli">
          <div className="mka-blt"><span title={r.label}>{r.label}</span><b>{fmt(r.value)}</b></div>
          <div className="mka-blb"><i style={{ width: `${Math.max(3, (r.value / max) * 100)}%` }} /></div>
          {r.sub && <small>{r.sub}</small>}
        </div>
      ))}
    </div>
  );
}

function Delta({ cur, prev, label }) {
  if (!prev && !cur) return <span className="mka-d">no change</span>;
  if (!prev) return <span className="mka-d up">new {label}</span>;
  const p = Math.round(((cur - prev) / prev) * 100);
  if (p === 0) return <span className="mka-d">same {label}</span>;
  return <span className={`mka-d ${p > 0 ? 'up' : 'down'}`}>{p > 0 ? '▲' : '▼'} {Math.abs(p)}% {label}</span>;
}

/* ---------- analytics tab ---------- */
const RANGES = [['today', 'Today'], ['yesterday', 'Yesterday'], ['7', '7 days'], ['30', '30 days'], ['90', '90 days']];
const TYPE_LABEL = { digital: 'Digital products', service: 'Services', physical: 'Physical items' };
const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function windowOf(r) {
  const T = dayKey(Date.now());
  if (r === 'today') return { from: T, to: T, pf: addDays(T, -1), pt: addDays(T, -1), vs: 'vs yesterday', name: 'today' };
  if (r === 'yesterday') return { from: addDays(T, -1), to: addDays(T, -1), pf: addDays(T, -2), pt: addDays(T, -2), vs: 'vs day before', name: 'yesterday' };
  const N = Number(r);
  const from = addDays(T, -(N - 1));
  return { from, to: T, pf: addDays(from, -N), pt: addDays(from, -1), vs: `vs previous ${N} days`, name: `the last ${N} days` };
}

function sum(orders) {
  const paid = orders.filter((o) => o.status === 'paid');
  const buyers = new Set(paid.map((o) => o.email));
  const rev = paid.reduce((a, o) => a + o.net, 0);
  return { paid, rev, n: paid.length, buyers: buyers.size, aov: paid.length ? rev / paid.length : 0, refunds: orders.filter((o) => o.status === 'refunded').length };
}

export function Analytics({ d, newListing }) {
  const [r, setR] = useState(() => { try { const v = localStorage.getItem('es_mk_range'); return RANGES.some((x) => x[0] === v) ? v : '30'; } catch { return '30'; } });
  const [metric, setMetric] = useState('rev');
  const pick = (v) => { setR(v); try { localStorage.setItem('es_mk_range', v); } catch { /* ignore */ } };
  const w = useMemo(() => windowOf(r), [r]);
  const A = useMemo(() => {
    const inR = (o, a, b) => { const k = dayKey(o.createdAt); return k >= a && k <= b; };
    const cur = d.orders.filter((o) => inR(o, w.from, w.to));
    const prev = d.orders.filter((o) => inR(o, w.pf, w.pt));
    const c = sum(cur), p = sum(prev);
    // buckets: hours for a single day, days otherwise
    const single = w.from === w.to;
    const len = single ? 24 : diffDays(w.from, w.to) + 1;
    const labels = single ? Array.from({ length: 24 }, (_, i) => hourLabel(i)) : Array.from({ length: len }, (_, i) => dayLabel(addDays(w.from, i)));
    const rev = new Array(len).fill(0), cnt = new Array(len).fill(0);
    c.paid.forEach((o) => { const i = single ? hourOf(o.createdAt) : diffDays(w.from, dayKey(o.createdAt)); if (i >= 0 && i < len) { rev[i] += o.net; cnt[i] += 1; } });
    // listings
    const byL = {}; c.paid.forEach((o) => { const x = byL[o.listingId] || (byL[o.listingId] = { label: o.title, value: 0, n: 0 }); x.value += o.net; x.n += 1; });
    const top = Object.values(byL).sort((a, b) => b.value - a.value).slice(0, 6).map((x) => ({ ...x, sub: `${x.n} sold` }));
    const byT = {}; c.paid.forEach((o) => { const k = TYPE_LABEL[o.type] || 'Other'; byT[k] = (byT[k] || 0) + o.net; });
    const catOf = Object.fromEntries(d.listings.map((l) => [l.id, l.category]));
    const byC = {}; c.paid.forEach((o) => { const k = catOf[o.listingId] || 'Other'; byC[k] = (byC[k] || 0) + o.net; });
    const toRows = (m) => Object.entries(m).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value).slice(0, 6);
    // when students buy
    const wk = new Array(7).fill(0), hrs = new Array(24).fill(0);
    c.paid.forEach((o) => { const dow = (new Date(`${dayKey(o.createdAt)}T00:00:00Z`).getUTCDay() + 6) % 7; wk[dow] += 1; hrs[hourOf(o.createdAt)] += 1; });
    const peakH = hrs.indexOf(Math.max(...hrs));
    const peakD = wk.indexOf(Math.max(...wk));
    // new vs returning buyers
    const first = {};
    d.orders.filter((o) => o.status === 'paid').forEach((o) => { const k = dayKey(o.createdAt); if (!first[o.email] || k < first[o.email]) first[o.email] = k; });
    const buyers = [...new Set(c.paid.map((o) => o.email))];
    const returning = buyers.filter((e) => first[e] < w.from).length;
    // delivery speed
    const done = c.paid.filter((o) => o.type !== 'digital' && o.fulfilledAt);
    const hours = done.length ? done.reduce((a, o) => a + (new Date(o.fulfilledAt) - new Date(o.createdAt)) / 3600000, 0) / done.length : null;
    return { c, p, single, labels, rev, cnt, top, byT: toRows(byT), byC: toRows(byC), wk, peakH, peakD, buyers: buyers.length, returning, hours, bestIdx: rev.indexOf(Math.max(...rev)) };
  }, [d.orders, d.listings, w]);

  const { c, p } = A;
  const health = [...d.listings].filter((l) => l.status === 'approved').sort((a, b) => b.views - a.views).slice(0, 8);
  const noSales = d.listings.filter((l) => l.status === 'approved' && l.views >= 20 && l.sold === 0);
  const wkMax = Math.max(...A.wk);
  return (<>
    <div className="mkd-h"><div><h1>Analytics</h1><p>See what sells, when students buy, and how you are growing. Figures are your earnings after Elite Scholars' {d.merchant.rate}% fee.</p></div></div>
    <div className="mk-filter">{RANGES.map(([k, v]) => <button key={k} type="button" className={r === k ? 'on' : ''} onClick={() => pick(k)}>{v}</button>)}</div>

    {d.orders.length === 0 ? (
      <div className="mk-panel"><div className="mk-empty">No sales yet, so there is nothing to analyse. Once students start buying, your charts fill in here.{d.stats.listings === 0 && <><br /><br /><button type="button" className="mk-btn" onClick={newListing}>Create your first listing</button></>}</div></div>
    ) : (<>
      <div className="mk-kpis">
        <div className="mk-kpi hl"><small>Earnings</small><strong>{naira(c.rev)}</strong><span><Delta cur={c.rev} prev={p.rev} label={w.vs} /></span></div>
        <div className="mk-kpi"><small>Orders</small><strong>{c.n}</strong><span><Delta cur={c.n} prev={p.n} label={w.vs} /></span></div>
        <div className="mk-kpi"><small>Buyers</small><strong>{A.buyers}</strong><span>{A.returning} came back</span></div>
        <div className="mk-kpi"><small>Average order</small><strong>{naira(c.aov)}</strong><span><Delta cur={c.aov} prev={p.aov} label={w.vs} /></span></div>
        <div className="mk-kpi"><small>Refunds</small><strong>{c.refunds}</strong><span>{c.refunds ? 'Check these orders' : 'None, well done'}</span></div>
      </div>

      <div className="mk-panel">
        <h3><span>{metric === 'rev' ? 'Earnings' : 'Orders'} {A.single ? `by hour, ${w.name}` : `by day, ${w.name}`}</span>
          <span className="mka-seg"><button type="button" className={metric === 'rev' ? 'on' : ''} onClick={() => setMetric('rev')}>Earnings</button><button type="button" className={metric === 'cnt' ? 'on' : ''} onClick={() => setMetric('cnt')}>Orders</button></span></h3>
        {metric === 'rev' ? <Chart labels={A.labels} values={A.rev} fmt={naira} kind="area" /> : <Chart labels={A.labels} values={A.cnt} fmt={(v) => `${v} order${v === 1 ? '' : 's'}`} kind="bar" />}
        {c.n > 0 && <p className="mka-note">{A.single ? `Your busiest hour was ${hourLabel(A.bestIdx)}.` : `Your best day was ${A.labels[A.bestIdx]} with ${naira(A.rev[A.bestIdx])}.`}</p>}
      </div>

      <div className="mk-two">
        <div className="mk-panel"><h3>Best sellers</h3><BarList rows={A.top} fmt={naira} empty="No sales in this period." /></div>
        <div className="mk-panel"><h3>What kind of sales</h3><BarList rows={A.byT} fmt={naira} empty="No sales in this period." />{A.byC.length > 0 && <><h3 style={{ marginTop: 18 }}>By category</h3><BarList rows={A.byC} fmt={naira} /></>}</div>
      </div>

      <div className="mk-two">
        <div className="mk-panel"><h3>Which days students buy <small className="mka-sm">{c.n ? `Most orders on ${WEEK[A.peakD]}s` : ''}</small></h3>
          {c.n ? <div className="mka-wk">{A.wk.map((v, i) => <div key={i} className={`mka-wkc ${v === wkMax && v > 0 ? 'top' : ''}`}><div className="mka-wkb"><i style={{ height: `${wkMax ? Math.max(4, (v / wkMax) * 100) : 4}%` }} /></div><b>{v}</b><span>{WEEK[i]}</span></div>)}</div> : <div className="mk-empty">No sales in this period.</div>}
          {c.n > 0 && <p className="mka-note">Most students pay around {hourLabel(A.peakH)}. Post or promote around then.</p>}
        </div>
        <div className="mk-panel"><h3>Your buyers</h3>
          <div className="mka-pair"><div><strong>{A.buyers - A.returning}</strong><span>New</span></div><div><strong>{A.returning}</strong><span>Returning</span></div></div>
          {A.hours !== null && <p className="mka-note">You delivered services and physical orders in about <b>{A.hours < 1 ? 'under an hour' : A.hours < 48 ? `${Math.round(A.hours)} hour${Math.round(A.hours) === 1 ? '' : 's'}` : `${Math.round(A.hours / 24)} days`}</b> on average. Faster delivery earns better reviews.</p>}
          <p className="mka-note">Rating: <Stars v={d.stats.rating} /> {d.stats.rating ? d.stats.rating.toFixed(1) : 'no reviews yet'} ({d.stats.ratingCount})</p>
        </div>
      </div>
    </>)}

    <div className="mk-panel mk-scroll"><h3>Listing performance <small className="mka-sm">All time views and sales</small></h3>
      {health.length ? <table className="mk-tbl"><thead><tr><th>Listing</th><th>Views</th><th>Sold</th><th>Bought</th><th>Rating</th></tr></thead><tbody>{health.map((l) => <tr key={l.id}><td><b>{l.title}</b></td><td>{l.views.toLocaleString('en-NG')}</td><td>{l.sold}</td><td>{l.views ? `${Math.round((l.sold / l.views) * 1000) / 10}%` : '—'}</td><td>{l.ratingCount ? <Stars v={l.rating} count={l.ratingCount} /> : '—'}</td></tr>)}</tbody></table> : <div className="mk-empty">Live listings and their views appear here.</div>}
      {noSales.length > 0 && <p className="mka-note"><b>{noSales.length} listing{noSales.length > 1 ? 's have' : ' has'} views but no sales:</b> {noSales.slice(0, 3).map((l) => l.title).join(', ')}. Try a clearer cover image, a better description or a lower price.</p>}
    </div>
  </>);
}

/* ---------- inventory tab ---------- */
export const LOW_STOCK = 3;

export function Inventory({ d, act, newListing }) {
  const [val, setVal] = useState({});
  const items = d.listings.filter((l) => l.type === 'physical');
  const other = d.listings.length - items.length;
  const cut = Date.now() - 14 * DAY;
  const rate = {};
  d.orders.forEach((o) => { if (o.status === 'paid' && new Date(o.createdAt).getTime() > cut) rate[o.listingId] = (rate[o.listingId] || 0) + 1; });
  const rows = [...items].sort((a, b) => (a.stock <= LOW_STOCK ? 0 : 1) - (b.stock <= LOW_STOCK ? 0 : 1) || a.stock - b.stock);
  const units = items.reduce((a, l) => a + (l.stock || 0), 0);
  const worth = items.reduce((a, l) => a + (l.stock || 0) * l.price, 0);
  const out = items.filter((l) => !l.stock).length;
  const low = items.filter((l) => l.stock > 0 && l.stock <= LOW_STOCK).length;
  const sold = items.reduce((a, l) => a + (l.sold || 0), 0);
  const save = (l, n) => act('stock-set', { id: l.id, stock: n }, n ? 'Stock updated.' : 'Marked out of stock.');
  return (<>
    <div className="mkd-h"><div><h1>Inventory</h1><p>Keep your stock right so students never pay for something you no longer have. Stock goes down by one with every sale, and an item shows as sold out at zero.</p></div><button type="button" className="mk-btn" onClick={newListing}>New listing</button></div>
    {items.length === 0 ? (
      <div className="mk-panel"><div className="mk-empty">You have no physical items yet. Digital products and services do not need stock. Add a physical item to track it here.{other > 0 ? ` (${other} digital or service listing${other > 1 ? 's' : ''} not shown.)` : ''}</div></div>
    ) : (<>
      <div className="mk-kpis">
        <div className="mk-kpi hl"><small>Units in stock</small><strong>{units.toLocaleString('en-NG')}</strong><span>{items.length} physical item{items.length > 1 ? 's' : ''}</span></div>
        <div className="mk-kpi"><small>Stock value</small><strong>{naira(worth)}</strong><span>At your selling prices</span></div>
        <div className="mk-kpi"><small>Running low</small><strong>{low}</strong><span>{LOW_STOCK} or fewer left</span></div>
        <div className="mk-kpi"><small>Sold out</small><strong>{out}</strong><span>Hidden from buying</span></div>
        <div className="mk-kpi"><small>Units sold</small><strong>{sold}</strong><span>All time</span></div>
      </div>
      <div className="mk-panel"><h3>Stock by item</h3>
        <div style={{ display: 'grid', gap: 18 }}>
          {rows.map((l) => {
            const st = l.stock || 0;
            const tone = st === 0 ? 'out' : st <= LOW_STOCK ? 'low' : '';
            const pct = st + (l.sold || 0) ? Math.round((st / (st + (l.sold || 0))) * 100) : 0;
            const per = (rate[l.id] || 0) / 14;
            const days = per > 0 && st > 0 ? Math.round(st / per) : null;
            const cur = val[l.id];
            return (
              <div key={l.id} className="mki-row">
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}><b>{l.title}</b><span className={`mk-chip ${st === 0 ? 'bad' : st <= LOW_STOCK ? 'warn' : 'ok'}`}>{st === 0 ? 'Sold out' : st <= LOW_STOCK ? `Only ${st} left` : `${st} in stock`}</span>{l.status !== 'approved' && <span className="mk-chip">{l.status === 'pending' ? 'In review' : l.status}</span>}</div>
                  <div className={`mki-bar ${tone}`} title={`${pct}% of everything you listed is still in stock`}><i style={{ width: `${Math.max(st ? 4 : 0, pct)}%` }} /></div>
                  <small style={{ color: 'var(--mute)' }}>{l.sold || 0} sold · {naira(l.price)} each{days !== null ? ` · about ${days} day${days === 1 ? '' : 's'} of stock at the current pace` : ''}</small>
                </div>
                <div className="mki-set">
                  <input type="number" min="0" max="100000" aria-label={`Stock for ${l.title}`} value={cur === undefined ? st : cur} onChange={(e) => setVal((v) => ({ ...v, [l.id]: e.target.value }))} />
                  <button type="button" className="mk-btn sm" disabled={cur === undefined || cur === '' || Number(cur) === st} onClick={async () => { await save(l, Number(cur)); setVal((v) => { const n = { ...v }; delete n[l.id]; return n; }); }}>Save</button>
                  <button type="button" className="mk-btn ghost sm" onClick={() => save(l, st + 10)}>+10</button>
                </div>
              </div>
            );
          })}
        </div>
        {other > 0 && <p className="mka-note">{other} digital or service listing{other > 1 ? 's do' : ' does'} not use stock, so they are not listed here.</p>}
      </div>
    </>)}
  </>);
}
