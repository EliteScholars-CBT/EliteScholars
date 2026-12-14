// Merchant dashboard tabs: Orders, Reviews, Payouts, Settings (split from MerchantDash.js).
import React, { useState, useMemo } from 'react';
import { Steps, LABEL, STAGES } from '../components/OrderTrack';
import { naira, dt, dtt, Stars } from '../utils/mkui';

export function Orders({ d, act }) {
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

export function Reviews({ d, act }) {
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

export function Payouts({ d, act, go }) {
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

export function Settings({ d, act }) {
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
