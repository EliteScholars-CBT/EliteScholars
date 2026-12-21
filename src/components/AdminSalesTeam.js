// Admin -> Sales team: people who signed up on the sales portal (waiting for activation), then the team itself.
import React, { useState, useEffect, useCallback } from 'react';
import AdminSales from './AdminSales';
import { when } from './salesShared';
import { fmtNaira } from './AdminCharts';
import '../styles/sales.css';
import '../styles/sales-admin.css';

function Signups({ token, onAuthFail }) {
  const [list, setList] = useState([]);
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  const call = useCallback(async (op, body) => {
    const r = await fetch(`/api/data?route=admin/sales-${op}`, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { onAuthFail && onAuthFail(j.error); return { success: false, error: 'auth' }; }
    return j;
  }, [token, onAuthFail]);
  const load = useCallback(async () => { const j = await call('signups'); if (j.success) setList(j.signups || []); }, [call]);
  useEffect(() => { load(); }, [load]);
  const activate = async (s) => {
    setBusy(s.partnerId); setMsg('');
    const j = await call('activate', { partnerId: s.partnerId });
    setBusy('');
    setMsg(j.success ? `Portal activated for ${s.name}. They were emailed.` : (j.error || 'Could not activate.'));
    if (j.success) load();
  };
  if (!list.length && !msg) return null;
  return (
    <div className="sp-wrap sp-embed" style={{ paddingBottom: 0 }}>
      {msg && <div className="sp-ok" role="status">{msg}</div>}
      {list.length > 0 && (
        <div className="sp-card"><h2>Signed up and waiting for activation</h2>
          {list.map((s) => (
            <div className="sp-row" key={s.partnerId}>
              <div><b>{s.name}</b><small>{s.email} - {s.phone}{s.at ? ` - signed up ${when(s.at)}` : ''}</small></div>
              <button type="button" className="sp-btn" disabled={busy === s.partnerId} onClick={() => activate(s)}>{busy === s.partnerId ? 'Activating...' : 'Activate portal'}</button>
            </div>
          ))}
          <p className="sp-hint">Activating opens their portal, sets 30% recurring commission and emails them. Their partner account and link are created at sign-up.</p>
        </div>
      )}
    </div>
  );
}

function Deals({ token, onAuthFail }) {
  const [d, setD] = useState(null);
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  const call = useCallback(async (op, body) => {
    const r = await fetch(`/api/data?route=admin/sales-${op}`, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { onAuthFail && onAuthFail(j.error); return { success: false, error: 'auth' }; }
    return j;
  }, [token, onAuthFail]);
  const load = useCallback(async () => { const j = await call('deals'); if (j.success) setD(j); }, [call]);
  useEffect(() => { load(); }, [load]);
  const act = async (x, action) => {
    if (action === 'reject' && !window.confirm(`Reject the commission for ${x.school_name}?`)) return;
    setBusy(x.id); setMsg('');
    const j = await call('deal-action', { id: x.id, action });
    setBusy('');
    setMsg(j.success ? 'Updated.' : (j.error || 'Could not update.'));
    if (j.success) load();
  };
  if (!d || !d.deals.length) return null;
  const rows = d.deals.filter((x) => x.commission_status || Number(x.deal_value) > 0);
  return (
    <div className="sp-wrap sp-embed" style={{ paddingBottom: 0 }}>
      <div className="sp-card"><h2>Won schools and commission</h2>
        <p className="sp-hint" style={{ marginTop: 0 }}>Awaiting approval {fmtNaira(d.totals.pending)} | Approved, to pay {fmtNaira(d.totals.approved)} | Paid {fmtNaira(d.totals.paid)}</p>
        {msg && <div className="sp-ok" role="status">{msg}</div>}
        {rows.map((x) => (
          <div className="sp-row" key={x.id}>
            <div><b>{x.school_name}</b><small>{x.specialist} - deal {fmtNaira(x.deal_value)} - commission {fmtNaira(x.commission_amount || 0)} - {x.commission_status || 'no status'}{x.won_at ? ` - won ${when(x.won_at)}` : ''}</small>{x.commission_status === 'approved' && <small>{x.bank ? `Pay to: ${x.bank.bankName}, ${x.bank.accountName}, ${x.bank.accountNumber}` : 'No bank details saved yet. Ask them to add them in Settings.'}</small>}</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {x.commission_status === 'pending' && <button type="button" className="sp-btn" disabled={busy === x.id} onClick={() => act(x, 'approve')}>Approve</button>}
              {['pending', 'approved'].includes(x.commission_status) && <button type="button" className="sp-btn ghost" disabled={busy === x.id} onClick={() => act(x, 'paid')}>Mark paid</button>}
              {['pending', 'approved'].includes(x.commission_status) && <button type="button" className="sp-btn ghost" disabled={busy === x.id} onClick={() => act(x, 'reject')}>Reject</button>}
            </div>
          </div>
        ))}
        {!rows.length && <p className="sp-empty">No won schools with a deal value yet.</p>}
      </div>
    </div>
  );
}

export default function AdminSalesTeam(props) {
  return (
    <div>
      <Signups {...props} />
      <Deals {...props} />
      <AdminSales {...props} />
    </div>
  );
}
