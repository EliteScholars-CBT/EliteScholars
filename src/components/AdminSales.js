// Admin -> Sales team: activate portals, watch every specialist, set call times, handle airtime requests.
import React, { useState, useEffect, useCallback } from 'react';
import { fmtN, fmtNaira, ColumnChart, Donut } from './AdminCharts';
import { Tile, STATUS_LABEL, STATUS_COLOR, CHANNEL_LABEL, OUTCOME_LABEL, KIND_LABEL, when, day } from './salesShared';
import '../styles/sales.css';
import '../styles/sales-admin.css';

const ago = (s) => {
  if (!s) return 'never';
  const m = Math.round((Date.now() - new Date(s).getTime()) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  if (m < 1440) return `${Math.floor(m / 60)}h ago`;
  return `${Math.floor(m / 1440)}d ago`;
};

export default function AdminSales({ token, onAuthFail }) {
  const [d, setD] = useState(null);
  const [open, setOpen] = useState(null);
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const call = useCallback(async (op, body, query = '') => {
    const r = await fetch(`/api/data?route=admin/sales-${op}${query}`, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) { onAuthFail && onAuthFail(j.error); throw new Error('auth'); }
    if (!j.success) throw new Error(j.error || 'Something went wrong.');
    return j;
  }, [token, onAuthFail]);
  const load = useCallback(async () => { try { setD(await call('overview')); setErr(''); } catch (e) { if (e.message !== 'auth') setErr(e.message); } }, [call]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (!msg) return undefined; const t = setTimeout(() => setMsg(''), 3500); return () => clearTimeout(t); }, [msg]);
  const run = async (op, body, ok) => {
    setBusy(true);
    try { const r = await call(op, body); setMsg(ok || r.message || 'Done.'); await load(); return true; } catch (e) { if (e.message !== 'auth') setMsg(e.message); return false; } finally { setBusy(false); }
  };

  if (err) return <div className="sp-wrap sp-embed"><div className="sp-err">{err}</div></div>;
  if (!d) return <div className="sp-wrap sp-embed"><p className="sp-empty">Loading the sales team...</p></div>;
  if (open) return <Detail id={open} call={call} run={run} busy={busy} back={() => { setOpen(null); load(); }} msg={msg} />;

  const t = d.totals;
  const funnel = t.funnel.filter((x) => x.count > 0).map((x) => ({ name: STATUS_LABEL[x.status], count: x.count }));
  const openAir = d.airtime.filter((a) => a.status === 'requested');
  return (
    <div className="sp-wrap sp-embed">
      {msg && <div className="sp-ok" role="status">{msg}</div>}
      <section className="sp-tiles">
        <Tile label="Active specialists" value={`${t.active}/${t.specialists}`} color="#8b5cf6" icon="users" />
        <Tile label="Schools tracked" value={fmtN(t.schools)} sub={`${t.won} won`} color="#34d399" icon="school" />
        <Tile label="Conversations today" value={fmtN(t.callsToday)} sub={`${fmtN(t.calls)} in total`} color="#22d3ee" icon="chat" />
        <Tile label="Needs attention" value={fmtN(t.openAirtime + t.overdue)} sub={`${t.openAirtime} airtime, ${t.overdue} overdue follow-ups`} color="#f5b400" icon="alert" />
      </section>

      {d.candidates.length > 0 && (
        <div className="sp-card"><h2>Accepted and waiting for their portal</h2>
          {d.candidates.map((c) => (
            <div className="sp-row" key={c.applicationId}>
              <div><b>{c.name}</b><small>{c.email} - {c.job} - {c.hasAccount ? 'partner account ready' : 'has not created their partner account yet'}</small></div>
              <button type="button" className="sp-btn" disabled={busy || !c.hasAccount} onClick={() => run('activate', { applicationId: c.applicationId }, `Portal activated for ${c.name}.`)}>Activate portal</button>
            </div>
          ))}
          <p className="sp-hint">Activating gives them the portal at /sales-specialist, sets their commission to 30% of each school they win and emails them.</p>
        </div>
      )}

      <div className="sp-grid2">
        <div className="sp-card"><h2>Conversations, last 14 days</h2><ColumnChart values={t.perDay.map((x) => x.calls)} labels={t.perDay.map((x) => x.day.slice(5))} /></div>
        <div className="sp-card"><h2>Schools by stage</h2>{funnel.length ? <Donut data={funnel} /> : <p className="sp-empty">No schools yet.</p>}</div>
      </div>

      <div className="sp-card"><h2>Team</h2>
        {d.specialists.length ? (
          <div className="sp-sheet-wrap"><table className="sp-sheet sp-team">
            <thead><tr><th>Name</th><th>Status</th><th>Schools</th><th>Today</th><th>7 days</th><th>Connect</th><th>Won</th><th>Overdue</th><th>Seen</th><th /></tr></thead>
            <tbody>{d.specialists.map((s) => (
              <tr key={s.id}>
                <td><b>{s.name}</b><small>{s.email}</small></td>
                <td><span className={`sp-badge ${s.status === 'active' ? 'approved' : 'warn'}`}>{s.status === 'active' ? 'Active' : 'Paused'}</span></td>
                <td>{s.schools}</td><td>{s.callsToday}/{s.dailyTarget}</td><td>{s.callsWeek}</td><td>{s.connectRate}%</td><td>{s.won}</td><td>{s.overdue || '-'}</td><td>{ago(s.lastSeen)}</td>
                <td className="sp-rowbtns"><button type="button" className="sp-btn ghost" onClick={() => setOpen(s.id)}>Open</button><button type="button" className="sp-btn ghost" disabled={busy} onClick={() => run('set-status', { id: s.id, status: s.status === 'active' ? 'paused' : 'active' }, s.status === 'active' ? 'Portal paused.' : 'Portal resumed.')}>{s.status === 'active' ? 'Pause' : 'Resume'}</button></td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : <p className="sp-empty">No specialists yet. Accept a Sales Call Specialist in Hiring, then activate their portal here.</p>}
      </div>

      <div className="sp-grid2">
        <div className="sp-card"><h2>Airtime requests {openAir.length > 0 && <span className="sp-badge warn">{openAir.length}</span>}</h2>
          {d.airtime.length ? d.airtime.slice(0, 15).map((a) => <Airtime key={a.id} a={a} busy={busy} run={run} />) : <p className="sp-empty">No requests yet.</p>}
        </div>
        <div className="sp-card"><h2>Live activity</h2>
          {d.events.length ? d.events.slice(0, 25).map((e) => <div className="sp-row" key={e.id}><div><b>{e.text}</b><small>{e.specialist || 'Team'} - {when(e.created_at)}</small></div></div>) : <p className="sp-empty">Nothing yet.</p>}
        </div>
      </div>
    </div>
  );
}

function Airtime({ a, busy, run }) {
  const [note, setNote] = useState('');
  const act = (action, ok) => run('airtime-action', { id: a.id, action, note }, ok);
  return (
    <div className="sp-row sp-air">
      <div><b>{fmtNaira(a.amount)} - {a.specialist}</b><small>{a.network || 'Network not set'} {a.phone} - {when(a.requested_at)}{a.reason ? ` - ${a.reason}` : ''}</small></div>
      {a.status === 'requested' || a.status === 'approved' ? (
        <div className="sp-air-act">
          <input placeholder="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
          <button type="button" className="sp-btn" disabled={busy} onClick={() => act('sent', 'Marked as sent. They have been emailed.')}>Mark sent</button>
          {a.status === 'requested' && <button type="button" className="sp-btn ghost" disabled={busy} onClick={() => act('approve', 'Approved.')}>Approve</button>}
          <button type="button" className="sp-btn ghost" disabled={busy} onClick={() => act('decline', 'Declined.')}>Decline</button>
        </div>
      ) : <span className={`sp-badge ${a.status}`}>{a.status === 'sent' ? 'Sent' : 'Declined'}</span>}
    </div>
  );
}

function Detail({ id, call, run, busy, back, msg }) {
  const [x, setX] = useState(null);
  const [slot, setSlot] = useState({ startsAt: '', leadId: '', durationMin: 30, note: '' });
  const [paste, setPaste] = useState('');
  const [target, setTarget] = useState('');
  const [notes, setNotes] = useState('');
  const [tab, setTab] = useState('schools');
  const load = useCallback(async () => {
    try { const r = await call('specialist', null, `&id=${id}`); setX(r); setTarget(String(r.specialist.daily_target || 20)); setNotes(r.specialist.notes || ''); } catch { /* auth handled */ }
  }, [call, id]);
  useEffect(() => { load(); }, [load]);
  if (!x) return <div className="sp-wrap sp-embed"><p className="sp-empty">Loading...</p></div>;
  const { specialist: sp, leads, calls, slots, airtime, events, partnerBoard } = x;
  const nm = Object.fromEntries(leads.map((l) => [l.id, l.school_name]));
  const wrap = async (op, body, ok) => { if (await run(op, body, ok)) load(); };
  const addSlot = async (e) => { e.preventDefault(); await wrap('slot-save', { specialistId: sp.id, startsAt: slot.startsAt ? new Date(slot.startsAt).toISOString() : '', leadId: slot.leadId, durationMin: Number(slot.durationMin), note: slot.note }, 'Call time set.'); setSlot({ ...slot, note: '', leadId: '' }); };
  const addSchools = async () => {
    const rows = paste.split(/\r?\n/).map((l) => l.split(l.includes('\t') ? '\t' : ',').map((c) => c.trim())).filter((c) => c[0] && c[0].length > 1).map((c) => ({ school_name: c[0], contact_name: c[1], phone: c[2], city: c[3], state: c[4] }));
    if (rows.length) { await wrap('lead-assign', { specialistId: sp.id, rows }, `${rows.length} school${rows.length === 1 ? '' : 's'} added.`); setPaste(''); }
  };
  const tabs = [['schools', `Schools (${leads.length})`], ['talks', `Conversations (${calls.length})`], ['plan', 'Call times'], ['air', `Airtime (${airtime.length})`], ['log', 'Activity']];
  return (
    <div className="sp-wrap sp-embed">
      {msg && <div className="sp-ok" role="status">{msg}</div>}
      <div className="sp-bar"><div><button type="button" className="sp-link" onClick={back}>Back to team</button><h2>{sp.partners?.full_name}</h2><small className="sp-sub">{sp.partners?.email} - code {sp.partners?.referral_code} - airtime {sp.airtime_phone || 'number not set'} {sp.airtime_network || ''}</small></div></div>
      <section className="sp-tiles">
        <Tile label="Schools" value={fmtN(leads.length)} sub={`${leads.filter((l) => l.status === 'won').length} won`} color="#8b5cf6" icon="school" />
        <Tile label="Conversations" value={fmtN(calls.length)} color="#22d3ee" icon="chat" />
        <Tile label="Students brought" value={fmtN(partnerBoard.students)} color="#34d399" icon="users" />
        <Tile label="Commission earned" value={fmtNaira(partnerBoard.earned)} sub="30% recurring" color="#f5b400" icon="trophy" />
      </section>
      <div className="sp-card sp-inline">
        <label>Daily target<input type="number" min="1" max="200" value={target} onChange={(e) => setTarget(e.target.value)} /></label>
        <label className="grow">Private note<input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Only the team sees this" /></label>
        <button type="button" className="sp-btn" disabled={busy} onClick={() => wrap('settings', { id: sp.id, dailyTarget: Number(target), notes }, 'Saved.')}>Save</button>
      </div>
      <nav className="sp-nav">{tabs.map(([k, l]) => <button key={k} type="button" className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</nav>

      {tab === 'schools' && (
        <div className="sp-card"><h2>Their schools</h2>
          <div className="sp-paste"><p>Give them more schools. Paste rows: <b>School, Contact, Phone, City, State</b>.</p><textarea rows={3} value={paste} onChange={(e) => setPaste(e.target.value)} /><button type="button" className="sp-btn" disabled={busy || !paste.trim()} onClick={addSchools}>Add schools</button></div>
          <div className="sp-sheet-wrap"><table className="sp-sheet sp-team"><thead><tr><th>School</th><th>Type</th><th>Contact</th><th>Phone</th><th>City</th><th>Status</th><th>Follow-up</th><th>Last contact</th></tr></thead>
            <tbody>{leads.map((l) => <tr key={l.id}><td><b>{l.school_name}</b></td><td>{KIND_LABEL[l.kind]}</td><td>{l.contact_name || '-'}</td><td>{l.phone || '-'}</td><td>{l.city || '-'}</td><td><span className="sp-st" style={{ '--c': STATUS_COLOR[l.status] }}>{STATUS_LABEL[l.status]}</span></td><td>{l.follow_up_at ? day(l.follow_up_at) : '-'}</td><td>{l.last_contact_at ? when(l.last_contact_at) : '-'}</td></tr>)}
              {!leads.length && <tr><td colSpan={8} className="sp-empty">No schools yet.</td></tr>}</tbody></table></div>
        </div>
      )}
      {tab === 'talks' && (
        <div className="sp-card"><h2>Everything they recorded</h2>
          {calls.length ? calls.slice(0, 100).map((c) => (
            <div className="sp-talk" key={c.id}><div className="sp-talk-top"><b>{nm[c.lead_id] || 'School'}</b><span className="sp-chip">{CHANNEL_LABEL[c.channel]}</span><span className="sp-chip alt">{OUTCOME_LABEL[c.outcome]}</span><small>{when(c.happened_at)}</small></div>{c.summary && <p>{c.summary}</p>}{c.next_step && <small>Next: {c.next_step}</small>}</div>
          )) : <p className="sp-empty">Nothing recorded yet.</p>}
        </div>
      )}
      {tab === 'plan' && (
        <div className="sp-grid2">
          <form className="sp-card sp-form" onSubmit={addSlot}><h2>Give a call time</h2>
            <label>Date and time<input type="datetime-local" required value={slot.startsAt} onChange={(e) => setSlot({ ...slot, startsAt: e.target.value })} /></label>
            <label>School (optional)<select value={slot.leadId} onChange={(e) => setSlot({ ...slot, leadId: e.target.value })}><option value="">Any school</option>{leads.map((l) => <option key={l.id} value={l.id}>{l.school_name}</option>)}</select></label>
            <div className="sp-two"><label>Minutes<input type="number" min="5" max="240" value={slot.durationMin} onChange={(e) => setSlot({ ...slot, durationMin: e.target.value })} /></label><label>Note<input value={slot.note} onChange={(e) => setSlot({ ...slot, note: e.target.value })} placeholder="Ask for the principal" /></label></div>
            <button type="submit" className="sp-btn" disabled={busy}>Set call time</button>
          </form>
          <div className="sp-card"><h2>Call times</h2>
            {slots.length ? slots.map((s) => <div className="sp-row" key={s.id}><div><b>{when(s.starts_at)}</b><small>{s.note || 'Call time'} - {s.duration_min} min - {s.done ? 'done' : 'not yet'}</small></div><button type="button" className="sp-btn ghost" disabled={busy} onClick={() => wrap('slot-delete', { id: s.id }, 'Removed.')}>Remove</button></div>) : <p className="sp-empty">No call times yet.</p>}
          </div>
        </div>
      )}
      {tab === 'air' && (
        <div className="sp-card"><h2>Airtime history</h2>
          {airtime.length ? airtime.map((a) => <div className="sp-row" key={a.id}><div><b>{fmtNaira(a.amount)}</b><small>{when(a.requested_at)} - {a.phone}{a.reason ? ` - ${a.reason}` : ''}</small></div><span className={`sp-badge ${a.status}`}>{a.status}</span></div>) : <p className="sp-empty">No requests.</p>}
        </div>
      )}
      {tab === 'log' && (
        <div className="sp-card"><h2>Activity</h2>
          {events.length ? events.map((e) => <div className="sp-row" key={e.id}><div><b>{e.text}</b><small>{when(e.created_at)}</small></div></div>) : <p className="sp-empty">Nothing yet.</p>}
        </div>
      )}
    </div>
  );
}
