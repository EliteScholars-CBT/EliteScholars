// Admin → Marketplace: review queue, merchants, listings, orders, payouts, reviews, activity. Commission is kept per order.
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { TrendChart } from './AdminCharts';
import { naira, dt, dtt, Stars } from '../utils/mkui';
import '../styles/merchant.css';
import AdminMerchantAds from './AdminMerchantAds';
import AdminSalesTeam from './AdminSalesTeam';

const LST = { draft: ['Draft', ''], pending: ['In review', 'warn'], approved: ['Live', 'ok'], rejected: ['Rejected', 'bad'], paused: ['Paused', 'blue'] };

function MarketMain({ token, onAuthFail }) {
  const [d, setD] = useState(null);
  const [tab, setTab] = useState('queue');
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [open, setOpen] = useState(null); // listing under review
  const [note, setNote] = useState('');
  const [f, setF] = useState('all');
  const [q, setQ] = useState('');

  const call = useCallback(async (op, body) => {
    const r = await fetch(`/api/data?route=admin/market-${op}`, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { onAuthFail && onAuthFail(j.error); throw new Error('auth'); }
    if (!j.success) throw new Error(j.error || 'Something went wrong.');
    return j;
  }, [token, onAuthFail]);
  const load = useCallback(async () => { try { setD(await call('overview')); setErr(''); } catch (e) { if (e.message !== 'auth') setErr(e.message); } }, [call]);
  useEffect(() => { load(); }, [load]);
  const run = async (op, body, ok) => { try { const r = await call(op, body); setMsg(ok || r.message || 'Done.'); await load(); return true; } catch (e) { if (e.message !== 'auth') setMsg(e.message); return false; } };

  const queue = useMemo(() => (d ? d.listings.filter((l) => l.status === 'pending').sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt)) : []), [d]);
  if (err) return <div className="mk mk-embed"><div className="mk-empty">{err} <button className="mk-btn sm" onClick={load}>Retry</button></div></div>;
  if (!d) return <div className="mk mk-embed"><div className="mk-empty">Loading marketplace…</div></div>;
  const t = d.totals;
  const tabs = [['queue', 'Review queue', queue.length], ['overview', 'Overview'], ['merchants', 'Merchants'], ['listings', 'Listings'], ['orders', 'Orders'], ['payouts', 'Payouts', t.payoutsWaiting], ['reviews', 'Reviews'], ['log', 'Activity']];
  const match = (s) => !q || s.toLowerCase().includes(q.toLowerCase());

  return (
    <div className="mk mk-embed">
      <div className="mkd-h"><div><h1>Marketplace</h1><p>Merchants sell, students pay Elite Scholars, we keep the commission on every order.</p></div><input style={{ maxWidth: 240 }} placeholder="Search this tab" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      {msg && <div className="mk-okmsg" onClick={() => setMsg('')} style={{ cursor: 'pointer' }}>{msg}</div>}
      <div className="mk-filter">{tabs.map(([id, label, n]) => <button key={id} type="button" className={tab === id ? 'on' : ''} onClick={() => { setTab(id); setOpen(null); setQ(''); }}>{label}{n ? ` (${n})` : ''}</button>)}</div>

      {tab === 'overview' && (<>
        <div className="mk-kpis">
          <div className="mk-kpi hl"><small>Our commission</small><strong>{naira(t.commission)}</strong><span>on {naira(t.gross)} sold</span></div>
          <div className="mk-kpi"><small>Orders</small><strong>{t.orders}</strong><span>paid</span></div>
          <div className="mk-kpi"><small>Merchants</small><strong>{t.merchants}</strong><span>{t.activeMerchants} active</span></div>
          <div className="mk-kpi"><small>Live listings</small><strong>{t.live}</strong><span>{t.toReview} waiting for review</span></div>
          <div className="mk-kpi"><small>Owed to merchants</small><strong>{naira(t.owed)}</strong><span>pending + available</span></div>
          <div className="mk-kpi"><small>Payouts waiting</small><strong>{t.payoutsWaiting}</strong><span>to approve</span></div>
        </div>
        <div className="mk-panel"><h3>Commission earned, last 30 days</h3><TrendChart labels={d.series.labels.map((x) => x.slice(5))} values={d.series.revenue} fmt={naira} color="#FBBF24" /></div>
      </>)}

      {tab === 'queue' && (queue.length ? queue.map((l) => (
        <div className="mk-panel" key={l.id} style={{ display: 'grid', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,220px) 1fr', gap: 16 }}>{l.image ? <img src={l.image} alt="" style={{ width: '100%', borderRadius: 12, aspectRatio: '4/3', objectFit: 'cover' }} /> : <div className="mk-ph" style={{ borderRadius: 12, aspectRatio: '4/3' }}>No image</div>}
            <div style={{ display: 'grid', gap: 6, alignContent: 'start' }}><div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><span className="mk-chip">{l.typeLabel}</span><span className="mk-chip">{l.category}</span><span className="mk-chip warn">Submitted {dtt(l.submittedAt)}</span></div>
              <h3 style={{ margin: 0 }}>{l.title}</h3><div className="mk-price">{naira(l.price)}</div><div style={{ color: 'var(--mute)', fontSize: 13 }}>By <b>{l.merchant}</b>{l.stock != null ? ` · ${l.stock} in stock` : ''}</div><p style={{ margin: 0, color: 'var(--sub)', fontSize: 14 }}><b>{l.summary}</b></p><p style={{ margin: 0, color: 'var(--sub)', fontSize: 13.5, whiteSpace: 'pre-wrap' }}>{l.description}</p>
              {l.deliveryUrl && <div style={{ fontSize: 13 }}>Delivery link (check it opens the real content): <a href={l.deliveryUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--v2)', wordBreak: 'break-all' }}>{l.deliveryUrl}</a></div>}{l.deliveryNote && <div style={{ fontSize: 13, color: 'var(--sub)' }}>Delivery note: {l.deliveryNote}</div>}</div></div>
          {open === l.id ? <div><input placeholder="What should the merchant fix? (required to reject; optional note when approving)" value={note} onChange={(e) => setNote(e.target.value)} /><div className="mk-acts" style={{ marginTop: 8 }}><button type="button" className="mk-btn sm" onClick={async () => { if (await run('listing-review', { id: l.id, decision: 'approve', note }, 'Approved and live.')) { setOpen(null); setNote(''); } }}>Approve</button><button type="button" className="mk-btn bad sm" onClick={async () => { if (await run('listing-review', { id: l.id, decision: 'reject', note }, 'Sent back with your note.')) { setOpen(null); setNote(''); } }}>Reject with note</button><button type="button" className="mk-btn ghost sm" onClick={() => setOpen(null)}>Cancel</button></div></div>
            : <div className="mk-acts"><button type="button" className="mk-btn sm" onClick={() => { setOpen(l.id); setNote(''); }}>Review</button></div>}
        </div>)) : <div className="mk-empty">Nothing waiting for review.</div>)}

      {tab === 'merchants' && <div className="mk-panel mk-scroll"><table className="mk-tbl"><thead><tr><th>Merchant</th><th>Listings</th><th>Wallet</th><th>Commission</th><th>Status</th><th /></tr></thead><tbody>{d.merchants.filter((m) => match(`${m.name} ${m.email} ${m.owner}`)).map((m) => (
        <tr key={m.id}><td><b>{m.name}</b><br /><small style={{ color: 'var(--mute)' }}>{m.owner} · {m.email} · {m.phone}</small><br /><small style={{ color: 'var(--mute)' }}>Joined {dt(m.createdAt)} · last seen {m.lastLogin ? dt(m.lastLogin) : 'never'} · {m.bankSaved ? 'bank saved' : 'no bank yet'}</small></td>
          <td>{m.live} live / {m.listings}</td><td>Available <b>{naira(Math.max(0, m.wallet.available))}</b><br /><small style={{ color: 'var(--mute)' }}>pending {naira(m.wallet.pending)} · paid {naira(m.wallet.paid)}</small></td>
          <td><b>{m.rate}%</b><br /><button type="button" className="mk-btn ghost sm" onClick={() => { const v = window.prompt(`Commission for ${m.name} (0 to 50). Applies to new orders only.`, m.rate); if (v !== null && v !== '') run('merchant-action', { id: m.id, action: 'rate', rate: Number(v) }, 'Commission updated.'); }}>Change</button></td>
          <td><span className={`mk-chip ${m.status === 'active' ? 'ok' : 'bad'}`}>{m.status}</span></td>
          <td>{m.status === 'active' ? <button type="button" className="mk-btn bad sm" onClick={() => { const n = window.prompt('Reason for suspending (shown to the merchant):', ''); if (n !== null) run('merchant-action', { id: m.id, action: 'suspend', note: n }, 'Suspended. Their listings are paused.'); }}>Suspend</button> : <button type="button" className="mk-btn sm" onClick={() => run('merchant-action', { id: m.id, action: 'activate' }, 'Reactivated.')}>Reactivate</button>}</td></tr>))}</tbody></table>{!d.merchants.length && <div className="mk-empty">No merchants yet.</div>}</div>}

      {tab === 'listings' && (<><div className="mk-filter">{['all', 'approved', 'pending', 'rejected', 'paused', 'draft'].map((k) => <button key={k} type="button" className={f === k ? 'on' : ''} onClick={() => setF(k)}>{k === 'all' ? 'All' : LST[k][0]}</button>)}</div>
        <div className="mk-panel mk-scroll"><table className="mk-tbl"><thead><tr><th>Listing</th><th>Merchant</th><th>Price</th><th>Views</th><th>Sold</th><th>Rating</th><th>Status</th><th /></tr></thead><tbody>{d.listings.filter((l) => (f === 'all' || l.status === f) && match(`${l.title} ${l.merchant}`)).map((l) => (
          <tr key={l.id}><td><b>{l.title}</b><br /><small style={{ color: 'var(--mute)' }}>{l.typeLabel} · {l.category}</small></td><td>{l.merchant}</td><td>{naira(l.price)}</td><td>{l.views}</td><td>{l.sold}</td><td><Stars v={l.rating} count={l.ratingCount} /></td><td><span className={`mk-chip ${LST[l.status][1]}`}>{LST[l.status][0]}</span>{l.reviewNote && <><br /><small style={{ color: 'var(--mute)' }}>{l.reviewNote}</small></>}</td>
            <td>{l.status === 'approved' && <button type="button" className="mk-btn bad sm" onClick={() => { const n = window.prompt('Why are you taking this down? (the merchant sees this)'); if (n) run('listing-review', { id: l.id, decision: 'reject', note: n }, 'Taken down.'); }}>Take down</button>}{l.status === 'rejected' && <button type="button" className="mk-btn sm" onClick={() => run('listing-review', { id: l.id, decision: 'approve' }, 'Approved.')}>Approve</button>}</td></tr>))}</tbody></table></div></>)}

      {tab === 'orders' && <div className="mk-panel mk-scroll"><table className="mk-tbl"><thead><tr><th>Order</th><th>Merchant</th><th>Student</th><th>Paid</th><th>Our fee</th><th>Merchant gets</th><th>Status</th><th /></tr></thead><tbody>{d.orders.filter((o) => match(`${o.title} ${o.merchant} ${o.email} ${o.txRef}`)).map((o) => (
        <tr key={o.id}><td><b>{o.title}</b><br /><small style={{ color: 'var(--mute)' }}>{dtt(o.createdAt)} · {o.txRef}</small></td><td>{o.merchant}</td><td>{o.student}<br /><small style={{ color: 'var(--mute)' }}>{o.email}</small></td><td>{naira(o.amount)}</td><td>{naira(o.fee)} <small style={{ color: 'var(--mute)' }}>({o.rate}%)</small></td><td>{naira(o.net)}</td>
          <td><span className={`mk-chip ${o.status === 'refunded' ? 'bad' : o.fulfillment === 'pending' ? 'warn' : 'ok'}`}>{o.status === 'refunded' ? 'Refunded' : o.fulfillment === 'pending' ? 'To deliver' : 'Delivered'}</span></td>
          <td>{o.status === 'paid' && <button type="button" className="mk-btn bad sm" onClick={() => { if (window.confirm(`Mark ${o.title} as refunded? Remember to send the ${naira(o.amount)} back from Flutterwave.`)) run('order-refund', { id: o.id }); }}>Refund</button>}</td></tr>))}</tbody></table>{!d.orders.length && <div className="mk-empty">No orders yet.</div>}</div>}

      {tab === 'payouts' && <div className="mk-panel mk-scroll"><table className="mk-tbl"><thead><tr><th>Merchant</th><th>Amount</th><th>Bank</th><th>Requested</th><th>Status</th><th /></tr></thead><tbody>{d.payouts.filter((p) => match(p.merchant)).map((p) => (
        <tr key={p.id}><td><b>{p.merchant}</b></td><td><b>{naira(p.amount)}</b></td><td>{p.bank ? <>{p.bank.bankName}<br />{p.bank.accountName}<br /><b>{p.bank.accountNumber}</b></> : '—'}</td><td>{dtt(p.requestedAt)}</td><td><span className={`mk-chip ${p.status === 'paid' ? 'ok' : p.status === 'rejected' ? 'bad' : 'warn'}`}>{p.status}</span>{(p.reference || p.note) && <><br /><small style={{ color: 'var(--mute)' }}>{p.reference || p.note}</small></>}</td>
          <td>{p.status === 'requested' && <div className="mk-acts"><button type="button" className="mk-btn sm" onClick={() => { const r = window.prompt(`After you transfer ${naira(p.amount)}, enter the transfer reference:`); if (r) run('payout-action', { id: p.id, action: 'paid', reference: r }, 'Marked paid. The merchant was emailed.'); }}>Mark paid</button><button type="button" className="mk-btn bad sm" onClick={() => { const n = window.prompt('Why is this being rejected? (the merchant sees it)'); if (n) run('payout-action', { id: p.id, action: 'rejected', note: n }, 'Rejected.'); }}>Reject</button></div>}</td></tr>))}</tbody></table>{!d.payouts.length && <div className="mk-empty">No payout requests yet.</div>}</div>}

      {tab === 'reviews' && <div className="mk-panel">{d.reviews.filter((r) => match(`${r.merchant} ${r.listing} ${r.comment || ''}`)).map((r) => (
        <div className="mkm-rev" key={r.id} style={{ opacity: r.status === 'hidden' ? .55 : 1 }}><div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}><span><b>{r.student || 'Student'}</b> ({r.email}) on <b>{r.listing}</b> by {r.merchant}</span><span><Stars v={r.rating} /> <small style={{ color: 'var(--mute)' }}>{dt(r.createdAt)}</small></span></div>{r.comment && <p>{r.comment}</p>}{r.reply && <div className="mkm-reply"><b>Merchant:</b> {r.reply}</div>}
          <div className="mk-acts" style={{ marginTop: 8 }}><button type="button" className="mk-btn ghost sm" onClick={() => run('review-action', { id: r.id, action: r.status === 'hidden' ? 'show' : 'hide' }, r.status === 'hidden' ? 'Review is visible again.' : 'Review hidden.')}>{r.status === 'hidden' ? 'Show' : 'Hide'}</button></div></div>))}{!d.reviews.length && <div className="mk-empty">No reviews yet.</div>}</div>}

      {tab === 'log' && <div className="mk-panel"><div className="mk-log">{d.log.filter((x) => match(`${x.merchant} ${x.action} ${x.detail || ''} ${x.actor}`)).map((x) => <div key={x.id}><time>{dtt(x.created_at)}</time><span><b>{x.merchant || 'platform'}</b> · {x.action.replace(/_/g, ' ')}{x.detail ? ` · ${x.detail}` : ''} <small style={{ color: 'var(--mute)' }}>({x.actor})</small></span></div>)}</div>{!d.log.length && <div className="mk-empty">No activity yet.</div>}</div>}
    </div>
  );
}

// The Marketplace tab also holds merchant ads and the sales team, so there is one place for everything that earns.
export default function AdminMarket(props) {
  const [sec, setSec] = useState('market');
  return (
    <div>
      <div className="sp-wrap sp-embed" style={{ marginBottom: 6 }}>
        <nav className="sp-nav" aria-label="Marketplace sections">
          {[['market', 'Marketplace'], ['ads', 'Merchant ads'], ['sales', 'Sales team']].map(([k, l]) => <button key={k} type="button" className={sec === k ? 'on' : ''} onClick={() => setSec(k)}>{l}</button>)}
        </nav>
      </div>
      {sec === 'market' && <MarketMain {...props} />}
      {sec === 'ads' && <AdminMerchantAds {...props} />}
      {sec === 'sales' && <AdminSalesTeam {...props} />}
    </div>
  );
}
