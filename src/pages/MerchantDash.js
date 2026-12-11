// /merchants/dashboard — the merchant's workspace: overview, analytics, listings, inventory, orders, reviews, payouts, settings.
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Analytics, Inventory, Chart, Bell, ThemeSwitch, buildNotifs, LOW_STOCK } from '../components/MerchantExtras';
import { Steps, LABEL, STAGES } from '../components/OrderTrack';
import { Ic, naira, dt, dtt, Stars, getToken, setToken, mcall, putFile, useToast } from '../utils/mkui';
import '../styles/merchant.css';

const STATUS = { draft: ['Draft', ''], pending: ['In review', 'warn'], approved: ['Live', 'ok'], rejected: ['Needs changes', 'bad'], paused: ['Paused', 'blue'] };
const TYPE = { digital: 'Digital product', service: 'Service', physical: 'Physical item' };
const EMPTY = { id: '', type: 'digital', title: '', summary: '', description: '', category: 'Books & notes', price: '', stock: '', deliveryUrl: '', deliveryNote: '', imagePath: '', image: '' };

function ListingForm({ initial, meta, token, onClose, onSaved, toast }) {
  const [f, setF] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [up, setUp] = useState(null);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  async function pick(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) { setErr('Use an image under 4 MB.'); return; }
    setErr(''); setUp(0);
    const u = await mcall('image-url', { method: 'POST', token, body: { name: file.name } });
    if (!u.success) { setErr(u.error || 'Could not start the upload.'); setUp(null); return; }
    try { await putFile(u.url, file, setUp); setF((x) => ({ ...x, imagePath: u.path, image: u.preview })); }
    catch { setErr('The upload did not finish. Try again.'); }
    setUp(null);
  }
  async function save(submit) {
    setErr(''); setBusy(true);
    const r = await mcall('listing-save', { method: 'POST', token, body: f });
    if (!r.success) { setBusy(false); setErr(r.error || 'Could not save.'); return; }
    if (submit) {
      const s = await mcall('listing-submit', { method: 'POST', token, body: { id: r.id } });
      setBusy(false);
      if (!s.success) { setErr(s.error || 'Saved, but it could not be submitted.'); onSaved(); return; }
      toast(s.message); onSaved(); onClose(); return;
    }
    setBusy(false); toast(r.message || 'Saved.'); onSaved(); onClose();
  }
  const canSubmit = !f.id || ['draft', 'rejected'].includes(initial.status);
  return (
    <div className="mk-modal" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="mk-sheet" role="dialog" aria-modal="true" aria-label="Listing">
        <h2>{f.id ? 'Edit listing' : 'New listing'}</h2>
        <p style={{ color: 'var(--sub)', fontSize: 13.5, marginTop: 0 }}>Be clear and honest. Students decide from this page, and our team reviews it before it goes live.</p>
        {initial.status === 'rejected' && initial.reviewNote && <div className="mk-note" style={{ marginBottom: 12 }}><b>What to fix:</b> {initial.reviewNote}</div>}
        {err && <div className="mk-err" role="alert">{err}</div>}
        <div className="mk-types">{meta.types.map((t) => <button type="button" key={t.id} className={f.type === t.id ? 'on' : ''} onClick={() => setF((x) => ({ ...x, type: t.id }))}>{t.label}</button>)}</div>
        <label className="mk-f">Title<input value={f.title} onChange={set('title')} maxLength={90} placeholder="e.g. JAMB Physics Past Questions 2010–2024 (PDF)" /></label>
        <label className="mk-f">One-line summary <small>Shown on the card. {f.summary.length}/160</small><input value={f.summary} onChange={set('summary')} maxLength={160} /></label>
        <label className="mk-f">Full description <small>What exactly does the student get? Who is it for? How does it work?</small><textarea value={f.description} onChange={set('description')} maxLength={3000} style={{ minHeight: 130 }} /></label>
        <div className="mk-row2">
          <label className="mk-f">Category<select value={f.category} onChange={set('category')}>{meta.categories.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="mk-f">Price (₦)<input type="number" min="100" value={f.price} onChange={set('price')} placeholder="2500" /></label>
        </div>
        {f.type === 'digital' && <label className="mk-f">Secure download link <small>Students get this only after paying. Use an https link (Google Drive, Dropbox, OneDrive…). We check it during review.</small><input value={f.deliveryUrl} onChange={set('deliveryUrl')} placeholder="https://" /></label>}
        {f.type === 'physical' && <label className="mk-f">Stock available<input type="number" min="0" value={f.stock} onChange={set('stock')} /></label>}
        {f.type !== 'digital' && <label className="mk-f">How delivery works <small>Shown to the student after they pay (areas you deliver to, timing, how you will contact them).</small><textarea value={f.deliveryNote} onChange={set('deliveryNote')} maxLength={600} style={{ minHeight: 70 }} /></label>}
        <div className="mk-f">Cover image <small>Clear, bright, no watermarks. JPG, PNG or WEBP under 4 MB.</small>
          <div className="mk-drop">
            {f.image ? <img src={f.image} alt="" /> : <div className="mk-ph" style={{ width: 92, height: 60, borderRadius: 10, aspectRatio: 'auto' }}><Ic n="box" /></div>}
            <div><input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} style={{ padding: 8 }} />{up !== null && <small>Uploading {Math.round(up * 100)}%</small>}</div>
          </div>
        </div>
        <div className="mk-acts" style={{ justifyContent: 'flex-end', marginTop: 8 }}>
          <button type="button" className="mk-btn ghost" onClick={onClose}>Cancel</button>
          <button type="button" className={`mk-btn ${canSubmit ? 'ghost' : ''}`} disabled={busy || up !== null} onClick={() => save(false)}>{busy ? 'Saving…' : canSubmit ? 'Save draft' : 'Save changes'}</button>
          {canSubmit && <button type="button" className="mk-btn" disabled={busy || up !== null} onClick={() => save(true)}>Save and submit for review</button>}
        </div>
      </div>
    </div>
  );
}

export default function MerchantDash() {
  const nav = useNavigate();
  const token = getToken();
  const [d, setD] = useState(null);
  const [tab, setTab] = useState('overview');
  const [err, setErr] = useState('');
  const [form, setForm] = useState(null);
  const [toast, toastNode] = useToast();
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('es_merchant_theme') === 'light' ? 'light' : 'dark'; } catch { return 'dark'; } });
  const flip = () => setTheme((t) => { const n = t === 'light' ? 'dark' : 'light'; try { localStorage.setItem('es_merchant_theme', n); } catch { /* ignore */ } return n; });

  const load = useCallback(async () => {
    const r = await mcall('me', { token });
    if (r.status === 401) { setToken(''); nav('/merchants'); return; }
    if (!r.success) { setErr(r.error || 'Could not load your dashboard.'); return; }
    setErr(''); setD(r);
  }, [token, nav]);
  useEffect(() => { if (!token) { nav('/merchants'); return; } load(); try { document.title = 'Merchant dashboard | Elite Scholars'; } catch { /* ignore */ } }, [token, nav, load]);

  const act = useCallback(async (op, body, ok) => {
    const r = await mcall(op, { method: 'POST', token, body });
    if (r.success) { toast(ok || r.message || 'Done.'); await load(); } else toast(r.error || 'Something went wrong.');
    return r;
  }, [token, load, toast]);

  if (err) return <div className="mk" data-theme={theme}><div className="mk-wrap"><div className="mk-empty">{err} <button className="mk-btn sm" onClick={load}>Try again</button></div></div></div>;
  if (!d) return <div className="mk" data-theme={theme}><div className="mk-wrap"><div className="mk-empty">Loading your dashboard…</div></div></div>;
  const { merchant: m, wallet: w, stats: s } = d;
  const tabs = [['overview', 'Overview', 'home'], ['analytics', 'Analytics', 'chart'], ['listings', 'Listings', 'box', s.pending || ''], ['inventory', 'Inventory', 'box', d.listings.filter((l) => l.type === 'physical' && l.stock <= LOW_STOCK).length || ''], ['orders', 'Orders', 'cart', s.toFulfil || ''], ['reviews', 'Reviews', 'star'], ['payouts', 'Payouts', 'wallet'], ['settings', 'Settings', 'gear']];

  return (
    <div className="mk" data-theme={theme}>
      <div className="mkd">
        <aside className="mkd-side">
          <a href="/merchants" className="mk-brand"><img src="/android-chrome-192x192.png" alt="" width="30" height="30" />Elite<b>Scholars</b></a>
          {tabs.map(([id, label, ic, bd]) => <button key={id} type="button" className={`mkd-tab ${tab === id ? 'on' : ''}`} onClick={() => setTab(id)}><Ic n={ic} />{label}{bd ? <span className="bd">{bd}</span> : null}</button>)}
          <a className="mkd-tab" href="/market"><Ic n="tag" />View marketplace</a>
          <div className="mkd-me"><b>{m.businessName}</b><span>{m.email}</span><div style={{ marginTop: 8, display: 'flex', gap: 8, alignItems: 'center' }}><span className={`mk-chip ${m.status === 'active' ? 'ok' : 'bad'}`}>{m.status}</span><button type="button" className="mk-btn ghost sm" onClick={() => { setToken(''); nav('/merchants'); }}>Sign out</button></div></div>
        </aside>
        <main className="mkd-main">
          <div className="mka-top"><Bell items={buildNotifs(d)} merchantId={m.id} go={setTab} /><ThemeSwitch theme={theme} onToggle={flip} /></div>
          {m.status === 'suspended' && <div className="mk-err">Your account is suspended and your listings are paused. Contact Elite Scholars to resolve this.</div>}
          {tab === 'overview' && <Overview d={d} go={setTab} newListing={() => setForm({ ...EMPTY })} />}
          {tab === 'analytics' && <Analytics d={d} newListing={() => setForm({ ...EMPTY })} />}
          {tab === 'listings' && <Listings d={d} onNew={() => setForm({ ...EMPTY })} onEdit={(l) => setForm({ ...EMPTY, ...l, price: l.price, stock: l.stock ?? '' })} act={act} />}
          {tab === 'inventory' && <Inventory d={d} act={act} newListing={() => setForm({ ...EMPTY, type: 'physical' })} />}
          {tab === 'orders' && <Orders d={d} act={act} />}
          {tab === 'reviews' && <Reviews d={d} act={act} />}
          {tab === 'payouts' && <Payouts d={d} act={act} go={setTab} />}
          {tab === 'settings' && <Settings d={d} act={act} />}
        </main>
      </div>
      {form && <ListingForm initial={form} meta={d.meta} token={token} onClose={() => setForm(null)} onSaved={load} toast={toast} />}
      {toastNode}
    </div>
  );
}

function Overview({ d, go, newListing }) {
  const { merchant: m, wallet: w, stats: s, series } = d;
  const rejected = d.listings.filter((l) => l.status === 'rejected');
  const recent = d.orders.slice(0, 6);
  const total = series.revenue.reduce((a, b) => a + b, 0);
  return (<>
    <div className="mkd-h"><div><h1>Hello, {m.businessName}</h1><p>Here is how your shop is doing. Elite Scholars keeps {m.rate}% of each sale.</p></div><button type="button" className="mk-btn" onClick={newListing}><Ic n="plus" />New listing</button></div>
    {s.listings === 0 && <div className="mk-panel"><h3>Get started</h3><div className="mk-grid">{[['1', 'Add your first listing', 'Photo, price and a clear description.'], ['2', 'Submit it for review', 'We usually respond within a day.'], ['3', 'Add your bank details', 'So you can withdraw your earnings.']].map(([n, t, x]) => <div key={n} className="mk-card"><div className="mk-step">{n}</div><h3>{t}</h3><p>{x}</p></div>)}</div></div>}
    {s.toFulfil > 0 && <div className="mk-note" style={{ marginBottom: 14 }}><b>{s.toFulfil} order{s.toFulfil > 1 ? 's' : ''} waiting for delivery.</b> Mark them delivered to move the money to your available balance. <button type="button" className="mk-btn sm" onClick={() => go('orders')}>Open orders</button></div>}
    {rejected.map((l) => <div key={l.id} className="mk-note bad" style={{ marginBottom: 10 }}><b>“{l.title}” needs changes:</b> {l.reviewNote || 'See the listing for details.'}</div>)}
    <div className="mk-kpis">
      <div className="mk-kpi hl"><small>Available to withdraw</small><strong>{naira(Math.max(0, w.available))}</strong><span>{w.requested ? `${naira(w.requested)} requested` : `Minimum payout ${naira(w.minPayout)}`}</span></div>
      <div className="mk-kpi"><small>Pending delivery</small><strong>{naira(w.pending)}</strong><span>Released when delivered</span></div>
      <div className="mk-kpi"><small>Total earned</small><strong>{naira(w.earned)}</strong><span>{naira(w.fees)} in fees on {naira(w.gross)}</span></div>
      <div className="mk-kpi"><small>Orders</small><strong>{s.sold}</strong><span>{s.buyers} buyers · {s.repeatBuyers} came back</span></div>
      <div className="mk-kpi"><small>Listing views</small><strong>{s.views.toLocaleString('en-NG')}</strong><span>{s.conversion}% bought</span></div>
      <div className="mk-kpi"><small>Rating</small><strong>{s.rating ? s.rating.toFixed(1) : '—'}</strong><span>{s.ratingCount} review{s.ratingCount === 1 ? '' : 's'}</span></div>
    </div>
    <div className="mk-two">
      <div className="mk-panel"><h3>Earnings, last 30 days <span className="mk-chip ok">{naira(total)}</span></h3><Chart labels={series.labels.map((x) => x.slice(5))} values={series.revenue} fmt={naira} kind="area" /></div>
      <div className="mk-panel"><h3>Recent activity</h3>{d.activity.length ? <div className="mk-log">{d.activity.slice(0, 9).map((a, i) => <div key={i}><time>{dtt(a.created_at).split(',')[0]}</time><span>{a.action.replace(/_/g, ' ')}{a.detail ? ` · ${String(a.detail).slice(0, 48)}` : ''}</span></div>)}</div> : <div className="mk-empty">Nothing yet.</div>}</div>
    </div>
    <div className="mk-panel"><h3>Latest orders <button type="button" className="mk-btn ghost sm" onClick={() => go('orders')}>See all</button></h3>
      {recent.length ? <div className="mk-scroll"><table className="mk-tbl"><thead><tr><th>Item</th><th>Student</th><th>You earn</th><th>Status</th><th>Date</th></tr></thead><tbody>{recent.map((o) => <tr key={o.id}><td>{o.title}</td><td>{o.student}</td><td>{naira(o.net)}</td><td><span className={`mk-chip ${o.status === 'refunded' ? 'bad' : o.fulfillment === 'pending' ? 'warn' : 'ok'}`}>{o.status === 'refunded' ? 'Refunded' : o.fulfillment === 'pending' ? 'To deliver' : 'Delivered'}</span></td><td>{dt(o.createdAt)}</td></tr>)}</tbody></table></div> : <div className="mk-empty">Your first sale will appear here.</div>}
    </div>
  </>);
}

function Listings({ d, onNew, onEdit, act }) {
  const [f, setF] = useState('all');
  const list = d.listings.filter((l) => f === 'all' || l.status === f);
  return (<>
    <div className="mkd-h"><div><h1>Listings</h1><p>Every listing is reviewed before students see it. Changing a price, title, description or link sends a live listing back for a quick review.</p></div><button type="button" className="mk-btn" onClick={onNew}><Ic n="plus" />New listing</button></div>
    <div className="mk-filter">{[['all', 'All'], ['approved', 'Live'], ['pending', 'In review'], ['draft', 'Drafts'], ['rejected', 'Needs changes'], ['paused', 'Paused']].map(([k, v]) => <button key={k} type="button" className={f === k ? 'on' : ''} onClick={() => setF(k)}>{v} ({k === 'all' ? d.listings.length : d.listings.filter((l) => l.status === k).length})</button>)}</div>
    {list.length ? <div className="mk-listings">{list.map((l) => { const [lab, cls] = STATUS[l.status] || [l.status, '']; return (
      <div className="mk-lcard" key={l.id}>{l.image ? <img src={l.image} alt="" loading="lazy" /> : <div className="mk-ph">No image yet</div>}
        <div className="mk-lbody"><div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}><span className={`mk-chip ${cls}`}>{lab}</span><span className="mk-chip">{TYPE[l.type]}</span></div>
          <h4>{l.title}</h4><div className="mk-price">{naira(l.price)}</div>
          <div className="mk-meta"><span><Ic n="eye" size={13} /> {l.views}</span><span>{l.sold} sold</span><span><Stars v={l.rating} count={l.ratingCount} /></span>{l.type === 'physical' && <span>{l.stock} in stock</span>}</div>
          {l.status === 'rejected' && l.reviewNote && <div className="mk-note">{l.reviewNote}</div>}
          <div className="mk-acts"><button type="button" className="mk-btn ghost sm" onClick={() => onEdit(l)}>Edit</button>
            {['draft', 'rejected'].includes(l.status) && <button type="button" className="mk-btn sm" onClick={() => act('listing-submit', { id: l.id })}>Submit for review</button>}
            {l.status === 'approved' && <><a className="mk-btn ghost sm" href={`/market/${l.id}`} target="_blank" rel="noreferrer">View</a><button type="button" className="mk-btn ghost sm" onClick={() => act('listing-status', { id: l.id, action: 'pause' }, 'Listing paused.')}>Pause</button></>}
            {l.status === 'paused' && <button type="button" className="mk-btn sm" onClick={() => act('listing-status', { id: l.id, action: 'resume' }, 'Listing is live again.')}>Resume</button>}
            {!l.sold && <button type="button" className="mk-btn bad sm" onClick={() => { if (window.confirm('Delete this listing for good?')) act('listing-status', { id: l.id, action: 'delete' }, 'Deleted.'); }}>Delete</button>}
          </div></div></div>); })}</div>
      : <div className="mk-empty">{d.listings.length ? 'Nothing here.' : 'You have no listings yet. Create your first one.'}</div>}
  </>);
}

function Orders({ d, act }) {
  const [f, setF] = useState('todo');
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(null);
  const [note, setNote] = useState('');
  const [code, setCode] = useState('');
  const rows = useMemo(() => d.orders.filter((o) => (f === 'all' || (f === 'todo' && o.status === 'paid' && o.fulfillment === 'pending') || (f === 'done' && o.status === 'paid' && o.fulfillment !== 'pending') || (f === 'refunded' && o.status === 'refunded')) && (!q || `${o.title} ${o.student} ${o.email}`.toLowerCase().includes(q.toLowerCase()))), [d.orders, f, q]);
  return (<>
    <div className="mkd-h"><div><h1>Orders</h1><p>Digital items are delivered automatically. For services and physical items, update the progress as you go, then mark the order delivered so your money is released.</p></div></div>
    <div className="mk-filter">{[['todo', 'To deliver'], ['done', 'Delivered'], ['refunded', 'Refunded'], ['all', 'All']].map(([k, v]) => <button key={k} type="button" className={f === k ? 'on' : ''} onClick={() => setF(k)}>{v}</button>)}<input style={{ maxWidth: 240, padding: '7px 12px' }} placeholder="Search orders" value={q} onChange={(e) => setQ(e.target.value)} /></div>
    <div className="mk-panel mk-scroll">{rows.length ? <table className="mk-tbl"><thead><tr><th>Order</th><th>Student</th><th>Paid</th><th>You earn</th><th>Status</th><th /></tr></thead><tbody>{rows.map((o) => (
      <tr key={o.id}><td><b>{o.title}</b><br /><small style={{ color: 'var(--mute)' }}>{dtt(o.createdAt)} · {o.txRef.slice(-8)}</small>{o.type !== 'digital' && o.status === 'paid' && <div style={{ marginTop: 10, minWidth: 260 }}><Steps type={o.type} stage={o.stage} events={o.tracking} createdAt={o.createdAt} code={o.trackingCode} notes={false} /></div>}</td>
        <td>{o.student}<br /><small style={{ color: 'var(--mute)' }}>{o.email}{o.phone ? ` · ${o.phone}` : ''}</small>{o.address && <><br /><small>{o.address}</small></>}{o.note && <><br /><small style={{ color: 'var(--gold)' }}>“{o.note}”</small></>}</td>
        <td>{naira(o.amount)}<br /><small style={{ color: 'var(--mute)' }}>fee {naira(o.fee)}</small></td><td><b>{naira(o.net)}</b></td>
        <td><span className={`mk-chip ${o.status === 'refunded' ? 'bad' : o.fulfillment === 'pending' ? 'warn' : 'ok'}`}>{o.status === 'refunded' ? 'Refunded' : o.fulfillment === 'pending' ? 'To deliver' : 'Delivered'}</span></td>
        <td>{o.status === 'paid' && o.fulfillment === 'pending' && (sel === o.id ? (() => {
          const list = STAGES[o.type] || STAGES.digital;
          const next = list.slice(list.indexOf(o.stage || 'paid') + 1).filter((x) => x !== 'delivered');
          const reset = () => { setSel(null); setNote(''); setCode(''); };
          return <div className="mkt-act">
            {o.type === 'physical' && <input placeholder="Tracking number or rider phone (optional)" value={code} onChange={(e) => setCode(e.target.value)} />}
            <input placeholder="Message to the student (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
            <div className="mk-acts">{next.map((x) => <button key={x} type="button" className="mk-btn ghost sm" onClick={async () => { await act('order-track', { id: o.id, stage: x, note, code }); reset(); }}>Mark {LABEL[x].toLowerCase()}</button>)}
              <button type="button" className="mk-btn sm" onClick={async () => { await act('order-fulfil', { id: o.id, note }); reset(); }}>Mark delivered</button>
              <button type="button" className="mk-btn ghost sm" onClick={reset}>Cancel</button></div>
          </div>;
        })() : <button type="button" className="mk-btn sm" onClick={() => { setSel(o.id); setNote(''); setCode(''); }}>Update progress</button>)}</td></tr>))}</tbody></table> : <div className="mk-empty">No orders here.</div>}</div>
  </>);
}

function Reviews({ d, act }) {
  const [reply, setReply] = useState({});
  const avg = d.stats.rating;
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, c: d.reviews.filter((r) => r.rating === n && r.status === 'visible').length }));
  const max = Math.max(1, ...dist.map((x) => x.c));
  return (<>
    <div className="mkd-h"><div><h1>Student feedback</h1><p>Ratings and comments from students who bought from you. Replies are public.</p></div></div>
    <div className="mk-two"><div className="mk-panel"><h3>Overall</h3><div style={{ display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap' }}><div><div style={{ fontSize: 44, fontWeight: 800 }}>{avg ? avg.toFixed(1) : '—'}</div><Stars v={avg} /><div style={{ color: 'var(--mute)', fontSize: 13 }}>{d.stats.ratingCount} reviews</div></div>
      <div style={{ flex: 1, minWidth: 180, display: 'grid', gap: 6 }}>{dist.map((x) => <div key={x.n} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12.5 }}><span style={{ width: 14 }}>{x.n}</span><div style={{ flex: 1, height: 8, borderRadius: 9, background: 'var(--card2)' }}><div style={{ width: `${(x.c / max) * 100}%`, height: '100%', borderRadius: 9, background: 'var(--gold)' }} /></div><span style={{ width: 22, color: 'var(--mute)' }}>{x.c}</span></div>)}</div></div></div></div>
    <div className="mk-panel">{d.reviews.length ? d.reviews.map((r) => (
      <div className="mkm-rev" key={r.id} style={{ opacity: r.status === 'hidden' ? .5 : 1 }}><div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}><span><b>{r.student}</b> on <b>{r.listing}</b></span><span><Stars v={r.rating} /> <small style={{ color: 'var(--mute)' }}>{dt(r.createdAt)}</small></span></div>
        {r.comment && <p>{r.comment}</p>}{r.status === 'hidden' && <small className="mk-chip bad">Hidden by Elite Scholars</small>}
        {r.reply ? <div className="mkm-reply"><b>Your reply:</b> {r.reply}</div> : r.status === 'visible' && <div style={{ display: 'flex', gap: 8, marginTop: 8 }}><input placeholder="Reply publicly" value={reply[r.id] || ''} onChange={(e) => setReply((x) => ({ ...x, [r.id]: e.target.value }))} /><button type="button" className="mk-btn sm" onClick={async () => { const x = await act('review-reply', { id: r.id, reply: reply[r.id] }, 'Reply posted.'); if (x.success) setReply((y) => ({ ...y, [r.id]: '' })); }}>Reply</button></div>}</div>)) : <div className="mk-empty">No reviews yet. They appear after students receive their orders.</div>}</div>
  </>);
}

function Payouts({ d, act, go }) {
  const { wallet: w, merchant: m } = d;
  return (<>
    <div className="mkd-h"><div><h1>Payouts</h1><p>Request a withdrawal once your available balance reaches {naira(w.minPayout)}. We pay to your bank account after a quick check.</p></div></div>
    <div className="mk-kpis">
      <div className="mk-kpi hl"><small>Available</small><strong>{naira(Math.max(0, w.available))}</strong><span>Ready to withdraw</span></div>
      <div className="mk-kpi"><small>Pending delivery</small><strong>{naira(w.pending)}</strong><span>Deliver orders to release</span></div>
      <div className="mk-kpi"><small>Requested</small><strong>{naira(w.requested)}</strong><span>Waiting for approval</span></div>
      <div className="mk-kpi"><small>Paid out</small><strong>{naira(w.paid)}</strong><span>All time</span></div>
    </div>
    <div className="mk-panel"><h3>Withdraw</h3>
      {!m.bank.saved ? <div className="mk-note">Add your bank details first. <button type="button" className="mk-btn sm" onClick={() => go('settings')}>Open settings</button></div>
        : <p style={{ color: 'var(--sub)', marginTop: 0 }}>Paying to <b>{m.bank.bankName}</b> · {m.bank.accountName} · {m.bank.accountMasked}</p>}
      <button type="button" className="mk-btn" disabled={!m.bank.saved || w.available < w.minPayout || w.requested > 0 || m.status !== 'active'} onClick={() => { if (window.confirm(`Request a payout of ${naira(w.available)}?`)) act('payout', {}, 'Payout requested. We will email you when it is paid.'); }}>Request {naira(Math.max(0, w.available))}</button>
    </div>
    <div className="mk-panel mk-scroll"><h3>History</h3>{d.payouts.length ? <table className="mk-tbl"><thead><tr><th>Requested</th><th>Amount</th><th>Status</th><th>Reference / note</th><th>Processed</th></tr></thead><tbody>{d.payouts.map((p) => <tr key={p.id}><td>{dt(p.requestedAt)}</td><td><b>{naira(p.amount)}</b></td><td><span className={`mk-chip ${p.status === 'paid' ? 'ok' : p.status === 'rejected' ? 'bad' : 'warn'}`}>{p.status}</span></td><td>{p.reference || p.note || '—'}</td><td>{dt(p.processedAt)}</td></tr>)}</tbody></table> : <div className="mk-empty">No payouts yet.</div>}</div>
  </>);
}

function Settings({ d, act }) {
  const m = d.merchant;
  const [p, setP] = useState({ businessName: m.businessName, ownerName: m.ownerName, phone: m.phone, category: m.category, description: m.description, website: m.website });
  const [b, setB] = useState({ bankName: m.bank.bankName, accountName: m.bank.accountName, accountNumber: '' });
  const [pw, setPw] = useState({ current: '', next: '' });
  const sp = (k) => (e) => setP((x) => ({ ...x, [k]: e.target.value }));
  return (<>
    <div className="mkd-h"><div><h1>Settings</h1><p>Your business profile, bank details and password.</p></div></div>
    <div className="mk-two">
      <div className="mk-panel"><h3>Business profile</h3>
        <label className="mk-f">Business name<input value={p.businessName} onChange={sp('businessName')} /></label><label className="mk-f">Your name<input value={p.ownerName} onChange={sp('ownerName')} /></label>
        <div className="mk-row2"><label className="mk-f">Phone<input value={p.phone} onChange={sp('phone')} /></label><label className="mk-f">Website <small>Optional, https</small><input value={p.website} onChange={sp('website')} /></label></div>
        <label className="mk-f">About you<textarea value={p.description} onChange={sp('description')} maxLength={600} /></label>
        <button type="button" className="mk-btn" onClick={() => act('profile', p, 'Profile saved.')}>Save profile</button></div>
      <div>
        <div className="mk-panel"><h3>Bank details {m.bank.saved && <span className="mk-chip ok">Saved</span>}</h3>
          <label className="mk-f">Bank<input value={b.bankName} onChange={(e) => setB({ ...b, bankName: e.target.value })} placeholder="e.g. GTBank" /></label>
          <label className="mk-f">Account name<input value={b.accountName} onChange={(e) => setB({ ...b, accountName: e.target.value })} /></label>
          <label className="mk-f">Account number <small>{m.bank.saved ? `Saved as ${m.bank.accountMasked}. Enter a new number to change it.` : '10 digits'}</small><input inputMode="numeric" maxLength={10} value={b.accountNumber} onChange={(e) => setB({ ...b, accountNumber: e.target.value.replace(/\D/g, '') })} /></label>
          <button type="button" className="mk-btn" onClick={async () => { const r = await act('bank', b, 'Bank details saved.'); if (r.success) setB((x) => ({ ...x, accountNumber: '' })); }}>Save bank details</button></div>
        <div className="mk-panel"><h3>Password</h3>
          <label className="mk-f">Current password<input type="password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} autoComplete="current-password" /></label>
          <label className="mk-f">New password<input type="password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} autoComplete="new-password" /></label>
          <button type="button" className="mk-btn ghost" onClick={async () => { const r = await act('password', pw, 'Password changed.'); if (r.success) setPw({ current: '', next: '' }); }}>Change password</button></div>
      </div>
    </div>
  </>);
}
