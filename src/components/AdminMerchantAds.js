// Admin -> Marketplace -> Merchant ads: review queue, live ads with results, and the price per day.
import React, { useState, useEffect, useCallback } from 'react';
import { fmtN, fmtNaira } from './AdminCharts';
import { Tile, when, day } from './salesShared';
import '../styles/sales.css';
import '../styles/sales-admin.css';

const PLACE = { learn: 'Learn mode', market: 'Marketplace', results: 'Results page' };
const STATE = { pending: ['In review', 'warn'], approved: ['Live', 'approved'], paused: ['Paused', ''], rejected: ['Not approved', 'declined'], ended: ['Finished', ''], draft: ['Draft', ''] };
const tagLabel = (t) => String(t).replace(/^subject:/, '').replace(/^shop:/, 'shop: ').replace(/-/g, ' ');

export default function AdminMerchantAds({ token, onAuthFail }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState('pending');
  const [notes, setNotes] = useState({});
  const [cfg, setCfg] = useState({ ratePerDay: 0, cpm: 0, maxDays: 30, enabled: true });

  const call = useCallback(async (op, body) => {
    const r = await fetch(`/api/data?route=admin/ads-${op}`, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { onAuthFail && onAuthFail(j.error); throw new Error('auth'); }
    if (!j.success) throw new Error(j.error || 'Something went wrong.');
    return j;
  }, [token, onAuthFail]);
  const load = useCallback(async () => {
    try { const r = await call('list'); setD(r); setCfg(r.settings); setErr(''); } catch (e) { if (e.message !== 'auth') setErr(e.message); }
  }, [call]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (!msg) return undefined; const t = setTimeout(() => setMsg(''), 4000); return () => clearTimeout(t); }, [msg]);
  const run = async (op, body, ok) => {
    setBusy(true);
    try { const r = await call(op, body); setMsg(ok || r.message || 'Done.'); await load(); } catch (e) { if (e.message !== 'auth') setMsg(e.message); } finally { setBusy(false); }
  };

  if (err) return <div className="sp-wrap sp-embed"><div className="sp-err">{err}</div></div>;
  if (!d) return <div className="sp-wrap sp-embed"><p className="sp-empty">Loading ads...</p></div>;
  const t = d.totals;
  const list = d.ads.filter((a) => filter === 'all' || (filter === 'live' ? a.status === 'approved' : a.status === filter));
  const ctr = t.impressions ? Math.round((t.clicks / t.impressions) * 1000) / 10 : 0;

  return (
    <div className="sp-wrap sp-embed">
      {msg && <div className="sp-ok" role="status">{msg}</div>}
      <section className="sp-tiles">
        <Tile label="Waiting for review" value={fmtN(t.pending)} color="#f5b400" icon="clock" />
        <Tile label="Live now" value={fmtN(t.live)} color="#34d399" icon="trophy" />
        <Tile label="Views and clicks" value={fmtN(t.impressions)} sub={`${fmtN(t.clicks)} clicks, ${ctr}% click rate`} color="#22d3ee" icon="target" />
        <Tile label="Ad income" value={fmtNaira(t.revenue)} sub="taken from merchant balances" color="#8b5cf6" icon="phone" />
      </section>

      <div className="sp-card sp-inline"><h2 style={{ width: '100%', margin: 0 }}>Ad settings</h2>
        <label>Price per day (N)<input type="number" min="0" value={cfg.ratePerDay} onChange={(e) => setCfg({ ...cfg, ratePerDay: e.target.value })} /></label>
        <label>Price per 1,000 views (N)<input type="number" min="0" value={cfg.cpm === undefined ? 0 : cfg.cpm} onChange={(e) => setCfg({ ...cfg, cpm: e.target.value })} /></label>
        <label>Longest ad (days)<input type="number" min="1" max="365" value={cfg.maxDays} onChange={(e) => setCfg({ ...cfg, maxDays: e.target.value })} /></label>
        <label>Ads<select value={cfg.enabled ? 'on' : 'off'} onChange={(e) => setCfg({ ...cfg, enabled: e.target.value === 'on' })}><option value="on">Running</option><option value="off">Switched off</option></select></label>
        <button type="button" className="sp-btn" disabled={busy} onClick={() => run('settings', { ratePerDay: Number(cfg.ratePerDay), cpm: Number(cfg.cpm) || 0, maxDays: Number(cfg.maxDays), enabled: cfg.enabled })}>Save settings</button>
        <p className="sp-hint" style={{ width: '100%' }}>A price of 0 is a free launch offer. Merchants who choose a number of views pay the price per 1,000 views; those who choose days pay the price per day. When the price is above 0, the cost is taken from the merchant's earnings balance when you approve the ad.</p>
      </div>

      <nav className="sp-nav">
        {[['pending', `To review (${t.pending})`], ['live', 'Live'], ['paused', 'Paused'], ['ended', 'Finished'], ['rejected', 'Not approved'], ['all', 'All']].map(([k, l]) => <button key={k} type="button" className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}>{l}</button>)}
      </nav>

      {list.length ? list.map((a) => {
        const st = STATE[a.status] || [a.status, ''];
        const tg = a.targeting || {};
        return (
          <div className="sp-card sp-ad" key={a.id}>
            <div className="sp-ad-head">
              {a.image ? <img src={a.image} alt="" className="sp-ad-img" /> : <div className="sp-ad-img sp-ad-none" />}
              <div className="sp-ad-main">
                <div className="sp-talk-top"><b>{a.title}</b><span className={`sp-badge ${st[1]}`}>{st[0]}</span><small>{a.merchant}</small></div>
                <p>{a.body || 'No description.'}</p>
                <small>Button: {a.cta} - {a.listingId ? 'promotes their listing' : a.link} - {a.days} day{a.days === 1 ? '' : 's'} - {a.cost ? fmtNaira(a.cost) : 'free'}</small>
                <div className="sp-chips">
                  {a.placements.map((p) => <span className="sp-chip" key={p}>{PLACE[p] || p}</span>)}
                  {(tg.exams || []).map((x) => <span className="sp-chip alt" key={x}>{x.toUpperCase()}</span>)}
                  {(tg.interests || []).map((x) => <span className="sp-chip alt" key={x}>{tagLabel(x)}</span>)}
                  {!(tg.exams || []).length && !(tg.interests || []).length && <span className="sp-chip alt">Everyone</span>}
                </div>
              </div>
              <div className="sp-ad-stats"><b>{fmtN(a.impressions)}</b><small>views</small><b>{fmtN(a.clicks)}</b><small>clicks ({a.ctr}%)</small></div>
            </div>
            {a.startsAt && <small className="sp-sub">Runs {when(a.startsAt)} to {when(a.endsAt)}{a.submittedAt ? ` - sent ${day(a.submittedAt)}` : ''}</small>}
            {a.reviewNote && <small className="sp-sub">Note: {a.reviewNote}</small>}
            {a.status === 'pending' && (
              <div className="sp-air-act">
                <input placeholder="Reason (needed to reject)" value={notes[a.id] || ''} onChange={(e) => setNotes({ ...notes, [a.id]: e.target.value })} />
                <button type="button" className="sp-btn" disabled={busy} onClick={() => run('review', { id: a.id, decision: 'approve', note: notes[a.id] || '' })}>Approve</button>
                <button type="button" className="sp-btn ghost" disabled={busy} onClick={() => run('review', { id: a.id, decision: 'reject', note: notes[a.id] || '' })}>Reject</button>
              </div>
            )}
            {(a.status === 'approved' || a.status === 'paused') && (
              <div className="sp-air-act">
                <input placeholder="Reason for stopping" value={notes[a.id] || ''} onChange={(e) => setNotes({ ...notes, [a.id]: e.target.value })} />
                <button type="button" className="sp-btn ghost" disabled={busy} onClick={() => window.confirm('Stop this ad now? The merchant is refunded.') && run('stop', { id: a.id, note: notes[a.id] || '' })}>Stop ad</button>
              </div>
            )}
          </div>
        );
      }) : <p className="sp-empty">Nothing here.</p>}
    </div>
  );
}
