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

const DEAL_LABEL = { pending: 'Awaiting approval', approved: 'Approved, to be paid', paid: 'Paid', rejected: 'Not approved' };
const DEAL_COLOR = { pending: '#f5b400', approved: '#22d3ee', paid: '#34d399', rejected: '#f87171' };

export function Earnings({ leads, stats, partner, open }) {
  const e = stats.earnings;
  const won = leads.filter((l) => l.status === 'won').sort((a, b) => new Date(b.won_at || b.updated_at) - new Date(a.won_at || a.updated_at));
  const missing = won.filter((l) => !(Number(l.deal_value) > 0));
  return (
    <div>
      <section className="sp-tiles">
        <Tile label="Schools won" value={fmtN(won.length)} color="#8b5cf6" icon="trophy" />
        <Tile label="Awaiting approval" value={fmtNaira(e.pending)} color="#f5b400" icon="clock" />
        <Tile label="Approved" value={fmtNaira(e.approved)} sub="to be paid to you" color="#22d3ee" icon="check" />
        <Tile label="Paid to you" value={fmtNaira(e.paid)} sub={`${partner.rate}% of each deal`} color="#34d399" icon="target" />
      </section>
      {missing.length > 0 && (
        <div className="sp-card"><h2><Ico n="alert" size={17} />Add the deal value</h2>
          <p className="sp-note">You earn {partner.rate}% of what each school pays us. Add the amount for these schools so your commission can be worked out.</p>
          {missing.map((l) => <div className="sp-row" key={l.id}><div><b>{l.school_name}</b><small>Won {day(l.won_at || l.updated_at)}</small></div><button type="button" className="sp-btn" onClick={() => open(l.id)}>Add amount</button></div>)}
        </div>
      )}
      <div className="sp-card"><h2>Schools you have won</h2>
        {won.length ? won.map((l) => (
          <div className="sp-row" key={l.id}>
            <div><b>{l.school_name}</b><small>{Number(l.deal_value) > 0 ? `Deal ${fmtNaira(l.deal_value)}` : 'No amount yet'}{l.won_at ? ` - won ${day(l.won_at)}` : ''}</small></div>
            <div style={{ textAlign: 'right' }}>
              {l.commission_amount ? <b>{fmtNaira(l.commission_amount)}</b> : null}
              {l.commission_status ? <small style={{ color: DEAL_COLOR[l.commission_status], display: 'block' }}>{DEAL_LABEL[l.commission_status]}</small> : null}
            </div>
          </div>
        )) : <p className="sp-empty">No schools won yet. When you win one, mark it Won and add the amount.</p>}
        <p className="sp-hint">Commission is approved by the Elite Scholars team and paid to you directly. Once a commission is approved it can no longer be edited.</p>
      </div>
    </div>
  );
}

export function Settings({ specialist, partner, options, busy, act, setD, reload }) {
  const [f, setF] = useState({ airtimePhone: specialist.airtimePhone, airtimeNetwork: specialist.airtimeNetwork, dailyTarget: specialist.dailyTarget });
  const bank = (partner && partner.bank) || {};
  const [b, setB] = useState({ bankName: bank.bankName || '', accountName: bank.accountName || '', accountNumber: '' });
  const [editBank, setEditBank] = useState(!bank.saved);
  const submit = async (e) => { e.preventDefault(); const r = await act('sales/profile', f, 'Settings saved.'); if (r) setD(r); };
  const saveBank = async (e) => {
    e.preventDefault();
    const r = await act('partner/bank', b, 'Bank details saved.');
    if (r) { setB({ ...b, accountNumber: '' }); setEditBank(false); if (reload) reload(); }
  };
  return (
    <div className="sp-two">
      <form className="sp-card sp-form narrow" onSubmit={submit}>
        <h2>Settings</h2>
        <label>Phone number for airtime<input value={f.airtimePhone} onChange={(e) => setF({ ...f, airtimePhone: e.target.value })} placeholder="08031234567" inputMode="tel" /></label>
        <label>Network<select value={f.airtimeNetwork || ''} onChange={(e) => setF({ ...f, airtimeNetwork: e.target.value })}><option value="">Choose network</option>{options.networks.map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
        <label>Daily conversation target<input type="number" min="1" max="200" value={f.dailyTarget} onChange={(e) => setF({ ...f, dailyTarget: e.target.value })} /></label>
        <p className="sp-note">Keep this number correct. Airtime is only sent to the number saved here.</p>
        <button type="submit" className="sp-btn" disabled={busy}>Save settings</button>
      </form>
      <form className="sp-card sp-form narrow" onSubmit={saveBank}>
        <h2>Bank details for your commission</h2>
        {bank.saved && !editBank ? (
          <>
            <p className="sp-note">Your commission is paid to this account.</p>
            <div className="sp-row"><div><b>{bank.bankName}</b><small>{bank.accountName} - {bank.accountMasked}</small></div><span className="sp-badge">Saved</span></div>
            <button type="button" className="sp-btn ghost" onClick={() => setEditBank(true)}>Change bank details</button>
          </>
        ) : (
          <>
            <label>Bank name<input value={b.bankName} onChange={(e) => setB({ ...b, bankName: e.target.value })} placeholder="e.g. GTBank" required /></label>
            <label>Account name<input value={b.accountName} onChange={(e) => setB({ ...b, accountName: e.target.value })} placeholder="Name on the account" required /></label>
            <label>Account number<input value={b.accountNumber} onChange={(e) => setB({ ...b, accountNumber: e.target.value.replace(/\D/g, '').slice(0, 10) })} placeholder="10-digit account number" inputMode="numeric" maxLength={10} required /></label>
            <p className="sp-note">Use a Nigerian bank account in your own name. Your account number is stored encrypted and only the last four digits are shown back to you.</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="submit" className="sp-btn" disabled={busy}>Save bank details</button>
              {bank.saved && <button type="button" className="sp-btn ghost" onClick={() => setEditBank(false)}>Cancel</button>}
            </div>
          </>
        )}
      </form>
    </div>
  );
}
