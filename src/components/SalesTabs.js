import React, { useState, useEffect, useMemo } from 'react';
import { fmtN, ColumnChart, Donut } from './AdminCharts';
import { Ico, Tile, STATUS_LABEL, KIND_LABEL, CHANNEL_LABEL, OUTCOME_LABEL, STATUS_COLOR, when, day, dateVal, BLANK, GRID_COLS } from './salesShared';

export function Overview({ stats, slots, leads, events, setTab }) {
  const funnel = Object.entries(stats.byStatus).filter(([, n]) => n > 0).map(([k, n]) => ({ name: STATUS_LABEL[k], count: n }));
  const due = leads.filter((l) => l.follow_up_at && new Date(l.follow_up_at).getTime() <= Date.now() && !['won', 'lost'].includes(l.status)).slice(0, 6);
  const next = slots.filter((s) => !s.done && new Date(s.starts_at).getTime() >= Date.now() - 3600000).slice(0, 5);
  return (
    <div>
      <section className="sp-tiles">
        <Tile label="Schools on your list" value={fmtN(stats.schools)} color="#8b5cf6" icon="school" />
        <Tile label="Conversations" value={fmtN(stats.calls)} sub={`${stats.connectRate}% connected`} color="#22d3ee" icon="chat" />
        <Tile label="Interested" value={fmtN(stats.interested)} sub="interested, demo or talking price" color="#f5b400" icon="target" />
        <Tile label="Won" value={fmtN(stats.won)} sub={`${stats.winRate}% of your list`} color="#34d399" icon="trophy" />
      </section>
      <div className="sp-grid2">
        <div className="sp-card"><h2>Conversations, last 14 days</h2>
          <ColumnChart values={stats.perDay.map((x) => x.calls)} labels={stats.perDay.map((x) => x.day.slice(5))} />
        </div>
        <div className="sp-card"><h2>Where your schools are</h2>
          {funnel.length ? <Donut data={funnel} /> : <p className="sp-empty">Add schools to see this.</p>}
        </div>
      </div>
      <div className="sp-grid2">
        <div className="sp-card"><h2>Follow up now {stats.dueFollowUps > 0 && <span className="sp-badge warn">{stats.dueFollowUps}</span>}</h2>
          {due.length ? due.map((l) => <div className="sp-row" key={l.id}><div><b>{l.school_name}</b><small>{l.next_action || 'Follow up'} - was due {day(l.follow_up_at)}</small></div><span className="sp-st" style={{ '--c': STATUS_COLOR[l.status] }}>{STATUS_LABEL[l.status]}</span></div>) : <p className="sp-empty">Nothing overdue.</p>}
        </div>
        <div className="sp-card"><h2>Your next call times</h2>
          {next.length ? next.map((s) => <div className="sp-row" key={s.id}><div><b>{when(s.starts_at)}</b><small>{s.note || 'Call time'} - {s.duration_min} min</small></div></div>) : <p className="sp-empty">No call times set yet. The team will schedule them for you.</p>}
          <button type="button" className="sp-link" onClick={() => setTab('plan')}>Open call plan</button>
        </div>
      </div>
      <div className="sp-card"><h2>Recent activity</h2>
        {events.length ? events.slice(0, 8).map((e) => <div className="sp-row" key={e.id}><div><b>{e.text}</b><small>{when(e.created_at)}</small></div></div>) : <p className="sp-empty">Your actions will show here, and the team sees them too.</p>}
      </div>
    </div>
  );
}

const toRow = (l) => ({ ...BLANK, ...l, students_estimate: l.students_estimate ?? '', follow_up_at: dateVal(l.follow_up_at), contact_name: l.contact_name || '', phone: l.phone || '', whatsapp: l.whatsapp || '', city: l.city || '', notes: l.notes || '' });

export function Schools({ leads, busy, act, reload, options, setTab, open, exportCsv }) {
  const [rows, setRows] = useState(() => leads.map(toRow));
  const [dirty, setDirty] = useState({});
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [paste, setPaste] = useState('');
  const [showPaste, setShowPaste] = useState(false);
  useEffect(() => { if (!Object.keys(dirty).length) setRows(leads.map(toRow)); }, [leads, dirty]);

  const keyOf = (r) => r.id || r._k;
  const edit = (i, k, v) => { setRows((r) => r.map((x, j) => (j === i ? { ...x, [k]: v } : x))); setDirty((m) => ({ ...m, [keyOf(rows[i])]: true })); };
  const addRow = () => { const k = `n${Date.now()}`; setRows((r) => [{ ...BLANK, _k: k }, ...r]); setDirty((m) => ({ ...m, [k]: true })); };
  const shown = useMemo(() => rows.map((r, i) => ({ r, i })).filter(({ r }) => (filter === 'all' || r.status === filter) && (!q || `${r.school_name} ${r.city} ${r.contact_name}`.toLowerCase().includes(q.toLowerCase()))), [rows, q, filter]);
  const count = Object.keys(dirty).length;

  const save = async () => {
    const toSave = rows.filter((r) => dirty[keyOf(r)]);
    const res = await act('sales/lead-bulk', { rows: toSave.map((r) => ({ ...r, follow_up_at: r.follow_up_at || null })) }, 'Saved.');
    if (res) { setDirty({}); reload(); }
  };
  const remove = async (r, i) => {
    if (!r.id) { setRows((x) => x.filter((_, j) => j !== i)); return; }
    if (!window.confirm(`Remove ${r.school_name} from your list?`)) return;
    const res = await act('sales/lead-delete', { id: r.id }, 'Removed.');
    if (res) reload();
  };
  const importPaste = async () => {
    const parsed = paste.split(/\r?\n/).map((l) => l.split(l.includes('\t') ? '\t' : ',').map((c) => c.trim())).filter((c) => c[0] && c[0].length > 1);
    if (!parsed.length) return;
    const body = parsed.map((c) => ({ school_name: c[0], contact_name: c[1], phone: c[2], city: c[3], state: c[4], students_estimate: c[5] }));
    const res = await act('sales/lead-bulk', { rows: body, source: 'paste' }, `Imported ${body.length} row${body.length === 1 ? '' : 's'}.`);
    if (res) { setPaste(''); setShowPaste(false); reload(); }
  };

  return (
    <div className="sp-card">
      <div className="sp-bar">
        <h2>Schools sheet</h2>
        <div className="sp-bar-actions">
          <input className="sp-search" placeholder="Search schools" value={q} onChange={(e) => setQ(e.target.value)} />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All statuses</option>{options.statuses.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select>
          <button type="button" className="sp-btn ghost" onClick={() => setShowPaste(!showPaste)}>Paste from Excel</button>
          {exportCsv && <button type="button" className="sp-btn ghost" onClick={exportCsv}>Export CSV</button>}
          <button type="button" className="sp-btn ghost" onClick={addRow}><Ico n="plus" size={15} />Add row</button>
          <button type="button" className="sp-btn" disabled={busy || !count} onClick={save}>{count ? `Save ${count} change${count === 1 ? '' : 's'}` : 'Saved'}</button>
        </div>
      </div>
      {showPaste && (
        <div className="sp-paste">
          <p>Paste rows with these columns, in order: <b>School, Contact person, Phone, City, State, Number of students</b>. Copy them straight from Excel or Google Sheets.</p>
          <textarea rows={6} value={paste} onChange={(e) => setPaste(e.target.value)} placeholder={'Greenfield College\tMrs Adebayo\t08031234567\tIkeja\tLagos\t450'} />
          <button type="button" className="sp-btn" disabled={busy || !paste.trim()} onClick={importPaste}>Import rows</button>
        </div>
      )}
      <div className="sp-sheet-wrap">
        <table className="sp-sheet">
          <thead><tr><th>School</th><th>Type</th><th>Contact</th><th>Phone</th><th>WhatsApp</th><th>City</th><th>Students</th><th>Status</th><th>Follow-up</th><th>Notes</th><th /></tr></thead>
          <tbody>
            {shown.map(({ r, i }) => (
              <tr key={keyOf(r)} className={dirty[keyOf(r)] ? 'dirty' : ''}>
                {GRID_COLS.map((k) => (
                  <td key={k}>
                    {k === 'kind' ? <select value={r.kind} onChange={(e) => edit(i, k, e.target.value)}>{options.kinds.map((x) => <option key={x} value={x}>{KIND_LABEL[x]}</option>)}</select>
                      : k === 'status' ? <select value={r.status} style={{ color: STATUS_COLOR[r.status] }} onChange={(e) => edit(i, k, e.target.value)}>{options.statuses.map((x) => <option key={x} value={x}>{STATUS_LABEL[x]}</option>)}</select>
                        : k === 'follow_up_at' ? <input type="date" value={r.follow_up_at} onChange={(e) => edit(i, k, e.target.value)} />
                          : <input type={k === 'students_estimate' ? 'number' : 'text'} value={r[k]} onChange={(e) => edit(i, k, e.target.value)} placeholder={k === 'school_name' ? 'School name' : ''} />}
                  </td>
                ))}
                <td className="sp-actions">{r.id && open && <button type="button" title="Open profile" onClick={() => open(r.id)}><Ico n="school" size={15} /></button>}<button type="button" title="Remove" onClick={() => remove(r, i)}><Ico n="trash" size={15} /></button></td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={11} className="sp-empty">No schools yet. Add a row, or paste a list from Excel.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="sp-hint">Changes are saved when you press Save. Record each conversation under <button type="button" className="sp-link" onClick={() => setTab('talks')}>Conversations</button> so the team can follow along.</p>
    </div>
  );
}

export function Talks({ leads, calls, leadName, options, busy, act, setD }) {
  const [f, setF] = useState({ leadId: '', channel: 'call', outcome: 'no_answer', duration_min: '', summary: '', next_step: '', follow_up_at: '' });
  const [filter, setFilter] = useState('all');
  const submit = async (e) => {
    e.preventDefault();
    const r = await act('sales/call-log', { ...f, follow_up_at: f.follow_up_at || null }, 'Conversation saved.');
    if (r) { setD(r); setF({ ...f, summary: '', next_step: '', follow_up_at: '', duration_min: '' }); }
  };
  const list = calls.filter((c) => filter === 'all' || c.channel === filter);
  return (
    <div className="sp-grid2 wide">
      <form className="sp-card sp-form" onSubmit={submit}>
        <h2>Record a conversation</h2>
        <label>School<select required value={f.leadId} onChange={(e) => setF({ ...f, leadId: e.target.value })}><option value="">Choose a school</option>{leads.map((l) => <option key={l.id} value={l.id}>{l.school_name}</option>)}</select></label>
        <div className="sp-two">
          <label>How<select value={f.channel} onChange={(e) => setF({ ...f, channel: e.target.value })}>{options.channels.map((c) => <option key={c} value={c}>{CHANNEL_LABEL[c]}</option>)}</select></label>
          <label>Outcome<select value={f.outcome} onChange={(e) => setF({ ...f, outcome: e.target.value })}>{options.outcomes.map((c) => <option key={c} value={c}>{OUTCOME_LABEL[c]}</option>)}</select></label>
        </div>
        <label>What was said<textarea rows={4} value={f.summary} onChange={(e) => setF({ ...f, summary: e.target.value })} placeholder="Who you spoke to, what they asked, what they agreed. For WhatsApp, paste the important messages." /></label>
        <div className="sp-two">
          <label>Next step<input value={f.next_step} onChange={(e) => setF({ ...f, next_step: e.target.value })} placeholder="Send price list" /></label>
          <label>Minutes<input type="number" min="0" value={f.duration_min} onChange={(e) => setF({ ...f, duration_min: e.target.value })} /></label>
        </div>
        <label>Follow up on<input type="date" value={f.follow_up_at} onChange={(e) => setF({ ...f, follow_up_at: e.target.value })} /></label>
        <button type="submit" className="sp-btn" disabled={busy}>{busy ? 'Saving...' : 'Save conversation'}</button>
      </form>
      <div className="sp-card">
        <div className="sp-bar"><h2>History</h2><select value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All</option>{options.channels.map((c) => <option key={c} value={c}>{CHANNEL_LABEL[c]}</option>)}</select></div>
        {list.length ? list.slice(0, 80).map((c) => (
          <div className="sp-talk" key={c.id}>
            <div className="sp-talk-top"><b>{leadName[c.lead_id] || 'School'}</b><span className="sp-chip">{CHANNEL_LABEL[c.channel]}</span><span className="sp-chip alt">{OUTCOME_LABEL[c.outcome]}</span><small>{when(c.happened_at)}</small></div>
            {c.summary && <p>{c.summary}</p>}
            {(c.next_step || c.follow_up_at) && <small>Next: {c.next_step || 'Follow up'}{c.follow_up_at ? ` on ${day(c.follow_up_at)}` : ''}</small>}
          </div>
        )) : <p className="sp-empty">No conversations recorded yet.</p>}
      </div>
    </div>
  );
}

export function Plan({ slots, leads, act, reload }) {
  const upcoming = slots.filter((s) => !s.done);
  const done = slots.filter((s) => s.done).slice(-10).reverse();
  const toggle = async (s) => { const r = await act('sales/slot-done', { id: s.id, done: !s.done }); if (r) reload(); };
  const Item = ({ s }) => <label className={`sp-slot ${s.done ? 'done' : ''}`}><input type="checkbox" checked={!!s.done} onChange={() => toggle(s)} /><div><b>{when(s.starts_at)}</b><small>{s.note || 'Call time'} - {s.duration_min} min</small></div></label>;
  const due = leads.filter((l) => l.follow_up_at && !['won', 'lost'].includes(l.status)).sort((a, b) => new Date(a.follow_up_at) - new Date(b.follow_up_at)).slice(0, 12);
  return (
    <div className="sp-grid2">
      <div className="sp-card"><h2>Call times from the team</h2>
        {upcoming.length ? upcoming.map((s) => <Item key={s.id} s={s} />) : <p className="sp-empty">No call times yet. You will see them here as soon as the team sets them.</p>}
        {done.length > 0 && <><h3 className="sp-h3">Done</h3>{done.map((s) => <Item key={s.id} s={s} />)}</>}
      </div>
      <div className="sp-card"><h2>Your follow-ups</h2>
        {due.length ? due.map((l) => <div className="sp-row" key={l.id}><div><b>{l.school_name}</b><small>{l.next_action || 'Follow up'}</small></div><span className={`sp-badge ${new Date(l.follow_up_at) <= new Date() ? 'warn' : ''}`}>{day(l.follow_up_at)}</span></div>) : <p className="sp-empty">No follow-ups planned. Set a date when you record a conversation.</p>}
      </div>
    </div>
  );
}
