// Admin -> Sales team: people who signed up on the sales portal (waiting for activation), then the team itself.
import React, { useState, useEffect, useCallback } from 'react';
import AdminSales from './AdminSales';
import { when } from './salesShared';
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

export default function AdminSalesTeam(props) {
  return (
    <div>
      <Signups {...props} />
      <AdminSales {...props} />
    </div>
  );
}
