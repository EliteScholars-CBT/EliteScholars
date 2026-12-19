import React, { useState, useMemo, useEffect } from 'react';
import { Ico, STATUS_LABEL, STATUS_COLOR, KIND_LABEL, CHANNEL_LABEL, OUTCOME_LABEL, when, day, dateVal } from './salesShared';
import '../styles/sales-crm.css';

const STAGES = ['new', 'contacted', 'interested', 'demo', 'negotiating', 'won'];
const DAY = 86400000;
const todayStr = () => new Date().toISOString().slice(0, 10);
const num = (v) => Number(v) || 0;
const digits = (p) => { const d = String(p || '').replace(/\D/g, ''); if (!d) return ''; if (d.startsWith('234')) return d; if (d.startsWith('0')) return `234${d.slice(1)}`; return d; };

export const TEMPLATES = [
  { k: 'intro', label: 'First message', text: 'Good day {name}, my name is {me} from EliteScholars. We help students at schools like {school} prepare for JAMB, WAEC and NECO with CBT practice, past questions and study tools, and your school earns from it too. May I share a short overview with you?' },
  { k: 'follow', label: 'Follow up', text: 'Hello {name}, following up on my earlier message about EliteScholars for {school}. Would you have 10 minutes this week for a quick call or demo?' },
  { k: 'demo', label: 'Demo invite', text: 'Hello {name}, I would like to show you a quick demo of EliteScholars for {school}. It takes about 15 minutes and your students can try it free. What day suits you?' },
  { k: 'thanks', label: 'After a call', text: 'Thank you for your time today, {name}. As discussed, I will send the details for {school}. Please tell me if you have any questions.' },
];
const fill = (t, lead, me) => t.replace(/{school}/g, lead.school_name || 'your school').replace(/{name}/g, lead.contact_name || 'Sir/Ma').replace(/{me}/g, me || '');

export const isOverdue = (l) => !['won', 'lost'].includes(l.status) && l.follow_up_at && dateVal(l.follow_up_at) < todayStr();
export const isStale = (l) => !['won', 'lost'].includes(l.status) && (Date.now() - new Date(l.last_contact_at || l.created_at).getTime()) > 7 * DAY;

const toBody = (l, patch = {}) => ({ ...l, follow_up_at: dateVal(l.follow_up_at) || null, ...patch });

/* ---------- Pipeline board ---------- */
export function Pipeline({ leads, pending, act, reload, open, setTab }) {
  const [q, setQ] = useState('');
  const [showLost, setShowLost] = useState(false);
  const match = (l) => !q || `${l.school_name} ${l.city} ${l.contact_name}`.toLowerCase().includes(q.toLowerCase());
  const cols = useMemo(() => {
    const out = {};
    STAGES.forEach((s) => { out[s] = leads.filter((l) => l.status === s && match(l)); });
    return out;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leads, q]);
  const side = leads.filter((l) => ['lost', 'no_answer'].includes(l.status) && match(l));
  const active = leads.filter((l) => !['won', 'lost'].includes(l.status));
  const students = active.reduce((a, l) => a + num(l.students_estimate), 0);
  const overdue = leads.filter(isOverdue).length;
  const wonCount = leads.filter((l) => l.status === 'won').length;
  const decided = leads.filter((l) => ['won', 'lost'].includes(l.status)).length;
  const rate = decided ? Math.round((wonCount / decided) * 100) : 0;

  const move = async (l, status) => {
    if (pending || status === l.status) return;
    let patch = { status };
    if (status === 'won' && !(Number(l.deal_value) > 0)) { const v = window.prompt('How much is the school paying us? (amount in naira, you can add it later)', ''); if (v === null) return; patch.deal_value = Number(String(v).replace(/[^0-9.]/g, '')) || 0; }
    if (status === 'lost') { const why = window.prompt('Why was this school lost? (short reason)', ''); if (why === null) return; patch.notes = `${l.notes ? `${l.notes}\n` : ''}Lost: ${why || 'no reason given'}`.slice(0, 800); }
    const r = await act('sales/lead-save', toBody(l, patch), `${l.school_name} moved to ${STATUS_LABEL[status]}.`);
    if (r) reload();
  };

  const Card = ({ l }) => (
    <div className={`crm-card${isOverdue(l) ? ' late' : ''}`} style={{ '--c': STATUS_COLOR[l.status] }}>
      <button type="button" className="crm-card-main" onClick={() => open(l.id)}>
        <b>{l.school_name}</b>
        <span>{[l.contact_name, l.city].filter(Boolean).join(' · ') || 'No contact yet'}</span>
        <div className="crm-meta">
          {l.students_estimate ? <i>{l.students_estimate} students</i> : null}
          {l.follow_up_at ? <i className={isOverdue(l) ? 'bad' : ''}><Ico n="clock" size={11} />{day(l.follow_up_at)}</i> : null}
          {isStale(l) && !isOverdue(l) ? <i className="warn">Quiet 7d+</i> : null}
        </div>
        {l.next_action ? <em>{l.next_action}</em> : null}
      </button>
      <select aria-label="Move to stage" value={l.status} disabled={pending} onChange={(e) => move(l, e.target.value)}>
        {Object.keys(STATUS_LABEL).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
      </select>
    </div>
  );

  return (
    <div>
      <div className="crm-kpis">
        <div><small>Open schools</small><b>{active.length}</b></div>
        <div><small>Students in pipeline</small><b>{students.toLocaleString()}</b></div>
        <div className={overdue ? 'bad' : ''}><small>Overdue follow-ups</small><b>{overdue}</b></div>
        <div><small>Win rate</small><b>{rate}%</b></div>
      </div>
      <div className="sp-bar" style={{ marginBottom: 8 }}>
        <input className="sp-search" style={{ maxWidth: 260 }} placeholder="Search the pipeline" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="sp-bar-actions">
          <button type="button" className="sp-btn ghost" onClick={() => setShowLost(!showLost)}>{showLost ? 'Hide' : 'Show'} lost and no answer ({side.length})</button>
          <button type="button" className="sp-btn ghost" onClick={() => setTab('schools')}><Ico n="plus" size={15} />Add schools</button>
        </div>
      </div>
      {!leads.length && <div className="sp-card"><p className="sp-empty">No schools yet. Add them in Schools, then watch them move across the board here.</p></div>}
      <div className="crm-board">
        {STAGES.map((s) => (
          <section key={s} className="crm-col" style={{ '--c': STATUS_COLOR[s] }}>
            <header><span>{STATUS_LABEL[s]}</span><b>{cols[s].length}</b></header>
            <div className="crm-col-body">
              {cols[s].map((l) => <Card key={l.id} l={l} />)}
              {!cols[s].length && <p className="crm-none">Nothing here</p>}
            </div>
          </section>
        ))}
      </div>
      {showLost && (
        <div className="sp-card" style={{ marginTop: 12 }}>
          <h2>Lost and no answer</h2>
          <div className="crm-side">{side.map((l) => <Card key={l.id} l={l} />)}{!side.length && <p className="crm-none">Nothing here</p>}</div>
        </div>
      )}
    </div>
  );
}

/* ---------- Today focus ---------- */
export function Today({ leads, open }) {
  const t = todayStr();
  const list = leads.filter((l) => !['won', 'lost'].includes(l.status) && l.follow_up_at && dateVal(l.follow_up_at) <= t)
    .sort((a, b) => dateVal(a.follow_up_at).localeCompare(dateVal(b.follow_up_at)));
  const stale = leads.filter((l) => isStale(l) && !list.includes(l)).slice(0, 5);
  if (!list.length && !stale.length) return null;
  return (
    <div className="sp-card">
      <h2><Ico n="target" size={17} />Today's focus</h2>
      <div className="crm-list">
        {list.map((l) => (
          <button type="button" key={l.id} className="crm-row" onClick={() => open(l.id)}>
            <span><b>{l.school_name}</b><small>{l.next_action || 'Follow up'}</small></span>
            <i className={dateVal(l.follow_up_at) < t ? 'bad' : ''}>{dateVal(l.follow_up_at) < t ? `Overdue ${day(l.follow_up_at)}` : 'Today'}</i>
          </button>
        ))}
        {stale.map((l) => (
          <button type="button" key={l.id} className="crm-row" onClick={() => open(l.id)}>
            <span><b>{l.school_name}</b><small>No contact for over a week</small></span><i className="warn">Quiet</i>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- School profile drawer ---------- */
export function LeadDrawer({ lead, calls, options, specialistName, pending, busy, act, reload, setD, onClose }) {
  const [f, setF] = useState(() => toBody(lead));
  const [tab, setTab] = useState('log');
  const [log, setLog] = useState({ channel: 'call', outcome: 'no_answer', summary: '', next_step: '', follow_up_at: '', duration_min: '' });
  const [copied, setCopied] = useState('');
  useEffect(() => { setF(toBody(lead)); }, [lead.id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const h = (e) => { if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, [onClose]);

  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const history = useMemo(() => calls.filter((c) => c.lead_id === lead.id).sort((a, b) => new Date(b.happened_at) - new Date(a.happened_at)), [calls, lead.id]);
  const dirty = ['school_name', 'kind', 'contact_name', 'contact_role', 'phone', 'whatsapp', 'email', 'city', 'state', 'students_estimate', 'status', 'next_action', 'follow_up_at', 'notes', 'deal_value']
    .some((k) => String(f[k] ?? '') !== String(k === 'follow_up_at' ? dateVal(lead[k]) : lead[k] ?? ''));

  const save = async () => { const r = await act('sales/lead-save', { ...f, id: lead.id }, 'Saved.'); if (r) reload(); };
  const logIt = async (e) => {
    e.preventDefault();
    const r = await act('sales/call-log', { ...log, leadId: lead.id, duration_min: log.duration_min || 0 }, 'Conversation logged.');
    if (r) { setD(r); setLog({ channel: log.channel, outcome: 'no_answer', summary: '', next_step: '', follow_up_at: '', duration_min: '' }); }
  };
  const copy = (k, text) => { try { navigator.clipboard.writeText(text); setCopied(k); setTimeout(() => setCopied(''), 1800); } catch { /* ignore */ } };
  const wa = digits(f.whatsapp || f.phone);

  return (
    <div className="crm-over" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <aside className="crm-drawer" role="dialog" aria-label={`${lead.school_name} profile`}>
        <header>
          <div><small>{KIND_LABEL[lead.kind] || 'School'}</small><h2>{lead.school_name}</h2>
            <span className="crm-pill" style={{ '--c': STATUS_COLOR[lead.status] }}>{STATUS_LABEL[lead.status]}</span></div>
          <button type="button" className="crm-x" onClick={onClose} aria-label="Close">&times;</button>
        </header>

        <div className="crm-quick">
          {f.phone ? <a className="sp-btn" href={`tel:${f.phone}`}><Ico n="phone" size={15} />Call</a> : <span className="sp-btn ghost off"><Ico n="phone" size={15} />Call</span>}
          {wa ? <a className="sp-btn ghost" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer"><Ico n="chat" size={15} />WhatsApp</a> : <span className="sp-btn ghost off"><Ico n="chat" size={15} />WhatsApp</span>}
          {f.email ? <a className="sp-btn ghost" href={`mailto:${f.email}`}>Email</a> : <span className="sp-btn ghost off">Email</span>}
        </div>

        <div className="crm-stages" role="group" aria-label="Stage">
          {Object.keys(STATUS_LABEL).map((s) => (
            <button type="button" key={s} disabled={pending} className={f.status === s ? 'on' : ''} style={{ '--c': STATUS_COLOR[s] }} onClick={() => set('status', s)}>{STATUS_LABEL[s]}</button>
          ))}
        </div>

        <nav className="crm-tabs">
          {[['log', 'Log conversation'], ['details', 'Details'], ['msgs', 'Message templates'], ['history', `Timeline (${history.length})`]].map(([k, l]) => <button key={k} type="button" className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}
        </nav>

        {tab === 'log' && (
          <form className="crm-form" onSubmit={logIt}>
            <div className="crm-two">
              <label>How<select value={log.channel} onChange={(e) => setLog({ ...log, channel: e.target.value })}>{options.channels.map((c) => <option key={c} value={c}>{CHANNEL_LABEL[c]}</option>)}</select></label>
              <label>Result<select value={log.outcome} onChange={(e) => setLog({ ...log, outcome: e.target.value })}>{options.outcomes.map((c) => <option key={c} value={c}>{OUTCOME_LABEL[c]}</option>)}</select></label>
            </div>
            <label>What was said<textarea rows={3} value={log.summary} placeholder="Who you spoke to, what they asked, any objections" onChange={(e) => setLog({ ...log, summary: e.target.value })} /></label>
            <div className="crm-two">
              <label>Next step<input value={log.next_step} placeholder="e.g. Send brochure" onChange={(e) => setLog({ ...log, next_step: e.target.value })} /></label>
              <label>Follow up on<input type="date" min={todayStr()} value={log.follow_up_at} onChange={(e) => setLog({ ...log, follow_up_at: e.target.value })} /></label>
            </div>
            <button type="submit" className="sp-btn" disabled={busy || pending}>Save conversation</button>
            {pending && <small className="crm-note">Unlocks once your portal is activated.</small>}
          </form>
        )}

        {tab === 'details' && (
          <div className="crm-form">
            <label>School name<input value={f.school_name || ''} onChange={(e) => set('school_name', e.target.value)} /></label>
            <div className="crm-two">
              <label>Contact person<input value={f.contact_name || ''} onChange={(e) => set('contact_name', e.target.value)} /></label>
              <label>Their role<input value={f.contact_role || ''} placeholder="Principal, ICT head" onChange={(e) => set('contact_role', e.target.value)} /></label>
              <label>Phone<input value={f.phone || ''} onChange={(e) => set('phone', e.target.value)} /></label>
              <label>WhatsApp<input value={f.whatsapp || ''} onChange={(e) => set('whatsapp', e.target.value)} /></label>
              <label>Email<input type="email" value={f.email || ''} onChange={(e) => set('email', e.target.value)} /></label>
              <label>Students<input type="number" value={f.students_estimate || ''} onChange={(e) => set('students_estimate', e.target.value)} /></label>
              <label>City<input value={f.city || ''} onChange={(e) => set('city', e.target.value)} /></label>
              <label>State<input value={f.state || ''} onChange={(e) => set('state', e.target.value)} /></label>
              <label>Next action<input value={f.next_action || ''} onChange={(e) => set('next_action', e.target.value)} /></label>
              <label>Follow-up date<input type="date" value={f.follow_up_at || ''} onChange={(e) => set('follow_up_at', e.target.value)} /></label>
            </div>
            {(f.status === 'won' || Number(f.deal_value) > 0) && (
              <label>Deal value (naira, what the school pays us)<input type="number" min="0" value={f.deal_value || ''} disabled={['approved', 'paid'].includes(lead.commission_status)} onChange={(e) => set('deal_value', e.target.value)} />
                {Number(f.deal_value) > 0 && <small className="crm-note">Your commission is worked out when you save. {lead.commission_status ? `Status: ${lead.commission_status}.` : ''}</small>}
              </label>
            )}
            <label>Notes<textarea rows={4} value={f.notes || ''} onChange={(e) => set('notes', e.target.value)} /></label>
          </div>
        )}

        {tab === 'msgs' && (
          <div className="crm-form">
            <p className="crm-note">Pick a message, edit it if you like, then send it on WhatsApp or copy it.</p>
            {TEMPLATES.map((t) => {
              const text = fill(t.text, f, specialistName);
              return (
                <div key={t.k} className="crm-tpl">
                  <b>{t.label}</b><p>{text}</p>
                  <div>
                    {wa && <a className="sp-btn" href={`https://wa.me/${wa}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Send on WhatsApp</a>}
                    <button type="button" className="sp-btn ghost" onClick={() => copy(t.k, text)}><Ico n="copy" size={14} />{copied === t.k ? 'Copied' : 'Copy'}</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'history' && (
          <ol className="crm-time">
            {history.map((c) => (
              <li key={c.id}>
                <b>{CHANNEL_LABEL[c.channel] || c.channel}: {OUTCOME_LABEL[c.outcome] || c.outcome}</b>
                <small>{when(c.happened_at)}{c.duration_min ? ` · ${c.duration_min} min` : ''}</small>
                {c.summary ? <p>{c.summary}</p> : null}
                {c.next_step ? <em>Next: {c.next_step}{c.follow_up_at ? ` (${day(c.follow_up_at)})` : ''}</em> : null}
              </li>
            ))}
            <li className="first"><b>Added</b><small>{when(lead.created_at)}{lead.source ? ` · ${lead.source}` : ''}</small></li>
          </ol>
        )}

        {(tab === 'details' || dirty) && (
          <footer>
            <button type="button" className="sp-btn" disabled={busy || pending || !dirty} onClick={save}>{dirty ? 'Save changes' : 'Saved'}</button>
          </footer>
        )}
      </aside>
    </div>
  );
}

export const exportCsv = (leads) => {
  const cols = ['school_name', 'kind', 'contact_name', 'contact_role', 'phone', 'whatsapp', 'email', 'city', 'state', 'students_estimate', 'status', 'next_action', 'follow_up_at', 'notes'];
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [cols.join(','), ...leads.map((l) => cols.map((c) => esc(c === 'follow_up_at' ? dateVal(l[c]) : l[c])).join(','))].join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = `my-schools-${todayStr()}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
