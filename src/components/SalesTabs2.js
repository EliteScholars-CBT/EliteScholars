import React, { useState } from 'react';
import { fmtN, fmtNaira } from './AdminCharts';
import { Ico, Tile, when, day } from './salesShared';

export function Airtime({ airtime, specialist, options, busy, act, setD, setTab }) {
  const [amount, setAmount] = useState('500');
  const [reason, setReason] = useState('');
  const open = airtime.some((a) => a.status === 'requested');
  const submit = async (e) => {
    e.preventDefault();
    const r = await act('sales/airtime', { amount: Number(amount), reason }, 'Request sent. The team has been notified.');
    if (r) { setD(r); setReason(''); }
  };
  return (
    <div className="sp-grid2">
      <form className="sp-card sp-form" onSubmit={submit}>
        <h2>Request airtime</h2>
        {specialist.airtimePhone
          ? <p className="sp-note">Airtime goes to <b>{specialist.airtimePhone}</b>{specialist.airtimeNetwork ? ` (${specialist.airtimeNetwork})` : ''}. <button type="button" className="sp-link" onClick={() => setTab('settings')}>Change number</button></p>
          : <p className="sp-note warn">Add the phone number that should receive airtime first. <button type="button" className="sp-link" onClick={() => setTab('settings')}>Open settings</button></p>}
        <label>Amount (N{options.airtimeMin} to N{options.airtimeMax})<input type="number" min={options.airtimeMin} max={options.airtimeMax} step="50" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>
        <label>What it is for<input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Calls to Lagos schools this week" /></label>
        <button type="submit" className="sp-btn" disabled={busy || open || !specialist.airtimePhone}>{open ? 'A request is waiting' : 'Send request'}</button>
      </form>
      <div className="sp-card"><h2>Your requests</h2>
        {airtime.length ? airtime.map((a) => <div className="sp-row" key={a.id}><div><b>{fmtNaira(a.amount)}</b><small>{when(a.requested_at)} - {a.phone}{a.admin_note ? ` - ${a.admin_note}` : ''}</small></div><span className={`sp-badge ${a.status}`}>{a.status === 'requested' ? 'Waiting' : a.status === 'sent' ? 'Sent' : a.status === 'approved' ? 'Approved' : 'Declined'}</span></div>) : <p className="sp-empty">No requests yet.</p>}
      </div>
    </div>
  );
}

export function Board({ partnerBoard, links, partner, setMsg }) {
  const copy = (t) => { try { navigator.clipboard.writeText(t); setMsg('Link copied.'); } catch { setMsg('Copy failed.'); } };
  const L = [['Students', links.student, 'Share with students and parents'], ['Schools', links.school, 'Send to school owners and principals'], ['Tutorial centres', links.centre, 'For centres and lesson teachers'], ['Study store', links.store, 'Books and key points, with your code']];
  const e = partnerBoard.earnings;
  return (
    <div>
      <section className="sp-tiles">
        <Tile label="Students joined" value={fmtN(partnerBoard.students)} color="#22d3ee" icon="users" />
        <Tile label="Went Pro" value={fmtN(partnerBoard.paying)} color="#34d399" icon="check" />
        <Tile label="Available" value={fmtNaira(e.available)} sub="ready to withdraw" color="#f5b400" icon="target" />
        <Tile label="Earned in total" value={fmtNaira(e.earnedTotal)} sub={`${partner.rate}% recurring`} color="#8b5cf6" icon="trophy" />
      </section>
      <div className="sp-card"><h2>Your invite links</h2>
        <p className="sp-note">You earn {partner.rate}% every time someone you bring pays, again and again. Your code is <b>{partner.code}</b>.</p>
        {L.map(([n, u, s]) => <div className="sp-link-item" key={n}><div><b>{n}</b><small>{s}</small><span>{u}</span></div><button type="button" className="sp-btn ghost" onClick={() => copy(u)}><Ico n="copy" size={15} />Copy</button></div>)}
        <p className="sp-hint">Withdraw earnings and add your bank details from your <a href="/partner">partner dashboard</a>.</p>
      </div>
      <div className="sp-card"><h2>Recent earnings</h2>
        {partnerBoard.recent.length ? partnerBoard.recent.map((c, i) => <div className="sp-row" key={i}><div><b>{c.email}</b><small>{day(c.at)}</small></div><b>{fmtNaira(c.amount)}</b></div>) : <p className="sp-empty">Your first commission will show here.</p>}
      </div>
    </div>
  );
}

export function Settings({ specialist, options, busy, act, setD }) {
  const [f, setF] = useState({ airtimePhone: specialist.airtimePhone, airtimeNetwork: specialist.airtimeNetwork, dailyTarget: specialist.dailyTarget });
  const submit = async (e) => { e.preventDefault(); const r = await act('sales/profile', f, 'Settings saved.'); if (r) setD(r); };
  return (
    <form className="sp-card sp-form narrow" onSubmit={submit}>
      <h2>Settings</h2>
      <label>Phone number for airtime<input value={f.airtimePhone} onChange={(e) => setF({ ...f, airtimePhone: e.target.value })} placeholder="08031234567" inputMode="tel" /></label>
      <label>Network<select value={f.airtimeNetwork || ''} onChange={(e) => setF({ ...f, airtimeNetwork: e.target.value })}><option value="">Choose network</option>{options.networks.map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
      <label>Daily conversation target<input type="number" min="1" max="200" value={f.dailyTarget} onChange={(e) => setF({ ...f, dailyTarget: e.target.value })} /></label>
      <p className="sp-note">Keep this number correct. Airtime is only sent to the number saved here.</p>
      <button type="submit" className="sp-btn" disabled={busy}>Save settings</button>
    </form>
  );
}
