import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { makeApi, fmtDT, ago } from './adminApi';

const ORIGIN = typeof window !== 'undefined' ? window.location.origin : 'https://elitescholars.site';
const STAGES = [['submitted', 'To review'], ['applied', 'Applied'], ['invited', 'Task sent'], ['approved', 'Approved'], ['joined', 'Joined'], ['expired', 'Expired'], ['rejected', 'Not taken']];
const STAGE_COLOR = { submitted: '#f59e0b', applied: '#60a5fa', invited: '#a78bfa', approved: '#34d399', joined: '#22c55e', expired: '#f87171', rejected: '#94a3b8' };
const pad = (n) => String(n).padStart(2, '0');
const toParts = (iso) => { if (!iso) return { d: '', t: '' }; const x = new Date(iso); return { d: `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`, t: `${pad(x.getHours())}:${pad(x.getMinutes())}` }; };
const fromParts = (p) => (p && p.d ? new Date(`${p.d}T${p.t || '00:00'}`).toISOString() : '');
const left = (iso, now) => { if (!iso) return ''; const ms = new Date(iso).getTime() - now; if (ms <= 0) return 'passed'; const h = Math.floor(ms / 3600000); return h >= 48 ? `in ${Math.floor(h / 24)} days` : h >= 1 ? `in ${h}h` : `in ${Math.max(1, Math.floor(ms / 60000))} min`; };
const copy = (t) => { try { navigator.clipboard && navigator.clipboard.writeText(t); } catch { /* ignore */ } };

const UNIT_MS = { hours: 3600000, days: 86400000 };
// A deadline is either a picked date + time, or "N days/hours" (from now for applications, after applications close for research).
const mkDl = (iso) => ({ mode: 'date', ...toParts(iso), n: 2, unit: 'days' });
const mkRel = (h, dflt) => (h ? (h % 24 === 0 ? { mode: 'rel', d: '', t: '18:00', n: h / 24, unit: 'days' } : { mode: 'rel', d: '', t: '18:00', n: h, unit: 'hours' }) : { ...dflt });
const toHours = (r) => Math.max(1, Math.round((Number(r.n) || 0) * (r.unit === 'days' ? 24 : 1)));
const EMPTY = { title: 'Promoter', description: '', commission_pct: 40, open: true, apply: { mode: 'rel', d: '', t: '18:00', n: 3, unit: 'days' }, research: { mode: 'rel', d: '', t: '18:00', n: 2, unit: 'days' }, auto_email: true, auto_approve: false, group_url: '', kind: 'promoter', task_days: 2, join_days: 2 };
const EMPTY_SALES = { ...EMPTY, kind: 'sales_specialist', title: 'Sales Call Specialist', commission_pct: 0, task_days: 2, description: 'Full-time, remote role. You will introduce EliteScholars to schools over calls, explain how it helps their students and teachers, and book demos and meetings. Great communication, confidence on the phone and a love for education matter most.' };
const EMPTY_VIDEO = { ...EMPTY, kind: 'video_editor', title: 'Volunteer Video Editor', commission_pct: 0, description: 'Help us make short, scroll-stopping study videos for students. This is a volunteer role: unpaid, but you build your portfolio and join a creative team.' };
const isIntern = (k) => k === 'content_creator_intern' || k === 'office_intern';
const EMPTY_CONTENT = { ...EMPTY, kind: 'content_creator_intern', title: 'Content Creator Intern', commission_pct: 0, auto_email: false, description: 'Create content for the EliteScholars brand: short videos, posts and study tips that help students learn and help more students find us. This is an unpaid internship: you build your portfolio, get real experience and a reference from a live education brand.' };
const EMPTY_OFFICE = { ...EMPTY, kind: 'office_intern', title: 'Office Intern', commission_pct: 0, auto_email: false, description: 'Help EliteScholars run day to day. Tell us the skills you can offer, from video editing, design and document creation to admin work, virtual assistance and using AI tools. This is an unpaid internship: you gain real experience and a reference from a live education brand.' };
// Timer mode ("rel" on applications): nothing is dated yet. The clock starts when the link is first opened.
const calcApply = (a) => (a.mode === 'rel' ? '' : fromParts(a));
const calcResearch = (r, applyIso, applyMode) => (applyMode === 'rel' ? '' : r.mode === 'rel' ? (applyIso ? new Date(new Date(applyIso).getTime() + (Number(r.n) || 0) * UNIT_MS[r.unit]).toISOString() : '') : fromParts(r));
const prettyDt = (iso) => (iso ? new Date(iso).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }) : 'not set');
function DeadlinePicker({ label, value, onChange, relLabel, preview, relOnly }) {
  const set = (k, v) => onChange({ ...value, [k]: v });
  return (
    <div className="adm-field">{label}
      <div className="hire-seg">
        {!relOnly && <button type="button" className={value.mode === 'date' ? 'on' : ''} onClick={() => set('mode', 'date')}>Pick date</button>}
        <button type="button" className={value.mode === 'rel' ? 'on' : ''} onClick={() => set('mode', 'rel')}>{relLabel}</button>
      </div>
      {value.mode === 'date' && !relOnly ? (
        <div className="hire-dt"><input type="date" value={value.d} onChange={(e) => set('d', e.target.value)} /><input type="time" value={value.t} onChange={(e) => set('t', e.target.value)} /></div>
      ) : (
        <div className="hire-dt"><input type="number" min="0" max="365" value={value.n} onChange={(e) => set('n', e.target.value)} /><select value={value.unit} onChange={(e) => set('unit', e.target.value)}><option value="days">days</option><option value="hours">hours</option></select></div>
      )}
      <small className="hire-prev">{preview}</small>
    </div>
  );
}

export default function AdminHiring({ token, onAuthFail }) {
  const api = useMemo(() => makeApi(token, onAuthFail), [token, onAuthFail]);
  const [data, setData] = useState(null);
  const [form, setForm] = useState(null);
  const [open, setOpen] = useState('');       // job id whose applicants are showing
  const [filter, setFilter] = useState({});   // job id -> stage filter
  const [seeApp, setSeeApp] = useState('');
  const [sub, setSub] = useState('jobs');
  // Activity count shows only what is new since the log was last opened; opening the log clears it.
  const [hireSeen, setHireSeen] = useState(() => { try { return localStorage.getItem('adm_hire_seen') || ''; } catch { return ''; } });
  const [actJob, setActJob] = useState('all');
  const [anJob, setAnJob] = useState('all');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const load = useCallback(async () => {
    try { setData(await api('hiring')); setErr(''); } catch (e) { if (e.message !== 'auth') setErr(e.message); }
  }, [api]);
  useEffect(() => { load(); const t = setInterval(load, 45000); return () => clearInterval(t); }, [load]);

  const run = async (path, body, ok) => {
    setBusy(true); setErr(''); setMsg('');
    try { const d = await api(path, { method: 'POST', body }); setMsg(ok || d.message || 'Done.'); await load(); return d; }
    catch (e) { if (e.message !== 'auth') setErr(e.message); return null; }
    finally { setBusy(false); }
  };

  const applyIso = form ? calcApply(form.apply) : '';
  const researchIso = form ? calcResearch(form.research, applyIso, form.apply.mode) : '';
  const save = async () => {
    const body = { kind: form.kind, task_duration_h: Math.max(1, Math.round((Number(form.task_days) || 2) * 24)), join_duration_h: Math.max(1, Math.round((Number(form.join_days) || 2) * 24)), id: form.id, title: form.title, description: form.description, commission_pct: form.commission_pct, open: form.open, apply_deadline: applyIso, research_deadline: researchIso, apply_duration_h: form.apply.mode === 'rel' ? toHours(form.apply) : null, research_duration_h: form.apply.mode === 'rel' ? toHours(form.research) : (form.research.mode === 'rel' ? null : null), auto_email: form.auto_email, auto_approve: form.auto_approve, group_url: form.group_url, slug: form.slug };
    const d = await run('hiring-save', body);
    if (d) setForm(null);
  };

  // The CV opens inside the applicant card (PDF directly, Word through the Office viewer), no download needed.
  const [cvs, setCvs] = useState({});
  useEffect(() => {
    const a = data && data.applications.find((x) => x.id === seeApp);
    if (!a || !a.cv_name || cvs[a.id]) return;
    api(`hiring-cv?id=${encodeURIComponent(a.id)}`).then((d) => { if (d.url) setCvs((c) => ({ ...c, [a.id]: d })); }).catch((e) => { if (e.message !== 'auth') setCvs((c) => ({ ...c, [a.id]: { error: e.message } })); });
  }, [seeApp, data, api]); // eslint-disable-line
  const edit = (j) => setForm({ id: j.id, slug: j.slug, title: j.title, description: j.description, commission_pct: j.commission_pct, open: j.open, apply: j.apply_duration_h ? mkRel(j.apply_duration_h, EMPTY.apply) : mkDl(j.apply_deadline), research: j.apply_duration_h ? mkRel(j.research_duration_h, EMPTY.research) : mkDl(j.research_deadline), auto_email: j.auto_email, auto_approve: j.auto_approve, group_url: j.group_url, kind: j.kind || 'promoter', task_days: (j.task_duration_h || 48) / 24, join_days: (j.join_duration_h || 48) / 24 });

  // A new job starts from the latest job of the same kind: same description, group chat link, commission, timers and switches.
  const startNew = (kind) => {
    const base = kind === 'video_editor' ? EMPTY_VIDEO : kind === 'sales_specialist' ? EMPTY_SALES : kind === 'content_creator_intern' ? EMPTY_CONTENT : kind === 'office_intern' ? EMPTY_OFFICE : EMPTY;
    const prev = data && data.jobs.find((j) => (j.kind || 'promoter') === kind);
    // The sales team joins the same group chat as the promoters, so the first sales job starts from the promoter group link.
    const promoterGroup = kind === 'sales_specialist' && data ? ((data.jobs.find((j) => (j.kind || 'promoter') === 'promoter' && j.group_url) || {}).group_url || '') : isIntern(kind) && data ? ((data.jobs.find((j) => (j.kind === 'video_editor' || isIntern(j.kind)) && j.group_url) || {}).group_url || '') : '';
    setMsg(''); setErr('');
    if (!prev) { setForm({ ...base, group_url: promoterGroup }); return; }
    setForm({ ...base, description: prev.description || base.description, commission_pct: prev.commission_pct ?? base.commission_pct, group_url: prev.group_url || promoterGroup, apply: prev.apply_duration_h ? mkRel(prev.apply_duration_h, base.apply) : base.apply, research: prev.apply_duration_h ? mkRel(prev.research_duration_h, base.research) : base.research, auto_email: prev.auto_email, auto_approve: prev.auto_approve, task_days: (prev.task_duration_h || 48) / 24, join_days: (prev.join_duration_h || 48) / 24, copiedFrom: prev.title });
  };

  // The edit form opens right inside the job being edited (new jobs: at the top), and scrolls into view.
  const formCard = form ? (
        <section className="adm-card hire-adm-form" id="hire-form">
          <h2>{form.id ? 'Edit job' : 'New job'}{isIntern(form.kind) ? ' · unpaid internship' : form.kind === 'video_editor' ? ' · volunteer video editor' : form.kind === 'sales_specialist' ? ' · sales call specialist (full-time, remote)' : ''}</h2>
          {form.copiedFrom && <p className="adm-note">Filled in from your last job, “{form.copiedFrom}”: description, group chat link and settings. Change anything you like before saving.</p>}
          <label className="adm-field">Job title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} maxLength={80} /></label>
          <label className="adm-field">What the job is about (shown on the apply page)<textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} maxLength={3000} /></label>
          <div className="hire-adm-grid">
            {isIntern(form.kind)
              ? <label className="adm-field">Join the group within (days after approval)<input type="number" min="1" max="30" step="0.5" value={form.join_days} onChange={(e) => setForm({ ...form, join_days: e.target.value })} /></label>
              : form.kind !== 'promoter'
              ? <label className="adm-field">{form.kind === 'sales_specialist' ? 'Time to send the pitch video' : 'Time to send the video'} (days, starts when the task email is sent)<input type="number" min="1" max="30" step="0.5" value={form.task_days} onChange={(e) => setForm({ ...form, task_days: e.target.value })} /></label>
              : <label className="adm-field">Commission %<input type="number" min="1" max="90" value={form.commission_pct} onChange={(e) => setForm({ ...form, commission_pct: e.target.value })} /></label>}
            <label className="adm-field">Group chat link (sent when you approve)<input placeholder="https://chat.whatsapp.com/…" value={form.group_url} onChange={(e) => setForm({ ...form, group_url: e.target.value })} /></label>
          </div>
          <div className="hire-adm-grid">
            <DeadlinePicker label="Applications stay open" value={form.apply} onChange={(v) => setForm({ ...form, apply: v, research: v.mode === 'rel' && form.research.mode !== 'rel' ? { ...form.research, mode: 'rel' } : form.research })} relLabel="Timer: starts when link is first opened" preview={form.apply.mode === 'rel' ? `The clock starts the moment someone first opens the link. Applications then stay open ${toHours(form.apply) % 24 === 0 ? `${toHours(form.apply) / 24} day(s)` : `${toHours(form.apply)} hour(s)`}.` : `Closes: ${prettyDt(applyIso)}`} />
            {isIntern(form.kind) ? <span /> : form.kind !== 'promoter' ? <label className="adm-field">Join the group within (days after approval)<input type="number" min="1" max="30" step="0.5" value={form.join_days} onChange={(e) => setForm({ ...form, join_days: e.target.value })} /></label> : <DeadlinePicker label="Research must be in" value={form.research} onChange={(v) => setForm({ ...form, research: v })} relLabel="After applications close" relOnly={form.apply.mode === 'rel'} preview={form.apply.mode === 'rel' ? `Due ${toHours(form.research) % 24 === 0 ? `${toHours(form.research) / 24} day(s)` : `${toHours(form.research)} hour(s)`} after applications close.` : `Due: ${prettyDt(researchIso)}`} />}
          </div>
          {!isIntern(form.kind) && <label className="adm-check"><input type="checkbox" checked={form.auto_email} onChange={(e) => setForm({ ...form, auto_email: e.target.checked })} /> {form.kind !== 'promoter' ? 'Email the screening task to each applicant automatically the moment they apply' : 'Email the research task to everyone automatically the moment they apply'}</label>}
          {!isIntern(form.kind) && <label className="adm-check"><input type="checkbox" checked={form.auto_approve} onChange={(e) => setForm({ ...form, auto_approve: e.target.checked })} /> {form.kind !== 'promoter' ? 'Approve automatically as soon as a video is submitted (otherwise you watch it first)' : 'Approve everyone who sent research automatically when the research deadline passes'}</label>}
          <label className="adm-check"><input type="checkbox" checked={form.open} onChange={(e) => setForm({ ...form, open: e.target.checked })} /> Job is open</label>
          <p className="adm-note">Times are your device time (Lagos). Automatic steps run when the deadline passes: within minutes if you have Hiring open, otherwise at the next scheduled run (morning or evening).</p>
          <div className="adm-inline"><button className="adm-btn" disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save job'}</button><button className="adm-ghost" onClick={() => setForm(null)}>Cancel</button></div>
        </section>
  ) : null;
  const formKey = form ? (form.id || 'new') : '';
  useEffect(() => { if (!formKey) return; const t = setTimeout(() => { const el = document.getElementById('hire-form'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60); return () => clearTimeout(t); }, [formKey]);

  const newestEv = data && data.events && data.events[0] ? data.events[0].created_at : '';
  useEffect(() => {
    if (sub !== 'activity' || !newestEv || newestEv <= hireSeen) return;
    setHireSeen(newestEv);
    try { localStorage.setItem('adm_hire_seen', newestEv); } catch { /* ignore */ }
  }, [sub, newestEv, hireSeen]);
  if (!data) return <div className="adm-card">{err || 'Loading…'}</div>;
  const unseenEv = data.events.filter((e) => e.created_at > hireSeen).length;
  const now = new Date(data.now).getTime();
  const appsOf = (jid) => data.applications.filter((a) => a.job_id === jid);

  return (
    <div>
      <div className="adm-pills hire-sub">
        {[['jobs', 'Jobs'], ['activity', 'Activity'], ['analytics', 'Analytics']].map(([k, l]) => <button key={k} className={sub === k ? 'on' : ''} onClick={() => setSub(k)}>{l}{k === 'activity' && unseenEv > 0 && sub !== 'activity' ? <i>{unseenEv > 99 ? '99+' : unseenEv}</i> : null}</button>)}
      </div>
      {msg && sub !== 'jobs' && <div className="adm-ok">{msg}</div>}
      {sub === 'activity' && <HireActivity data={data} jobId={actJob} setJobId={setActJob} />}
      {sub === 'analytics' && <HireAnalytics data={data} jobId={anJob} setJobId={setAnJob} />}
      {sub === 'jobs' && (
        <>
      <section className="adm-card">
        <div className="adm-card-head"><h2>Hiring</h2><div className="adm-inline"><button className="adm-btn" onClick={() => startNew('promoter')}>+ Promoter job</button><button className="adm-btn" onClick={() => startNew('video_editor')}>+ Volunteer video editor</button><button className="adm-btn" onClick={() => startNew('sales_specialist')}>+ Sales Call Specialist</button><button className="adm-btn" onClick={() => startNew('content_creator_intern')}>+ Content creator intern</button><button className="adm-btn" onClick={() => startNew('office_intern')}>+ Office intern</button></div></div>
        <p className="adm-note">Create a job, share its link (LinkedIn, WhatsApp). Promoters apply, get the research task by email straight away, send it in, and you approve. Volunteer video editors apply, get the video task by email straight away, have 2 days to upload it, and you approve after watching. Approved editors get the group chat link with a join deadline. Sales Call Specialists (full-time, remote) work the same way: they record a 30 to 60 second school pitch after reading elitescholars.site and elitescholars.site/school. Interns (content creator and office) are unpaid: they apply with a CV, you read the application and approve, and they get the group chat link with a join deadline. Office interns also pick the skills they can offer. A CV is required to apply for every role.</p>
        {msg && <div className="adm-ok">{msg}</div>}
        {err && <div className="adm-error">{err}</div>}
      </section>

      {form && !form.id && formCard}

      {data.jobs.map((j) => {
        const apps = appsOf(j.id);
        const cnt = (s) => apps.filter((a) => a.status === s).length;
        const link = `${ORIGIN}/hire/${j.slug}`;
        const f = filter[j.id] || (cnt('submitted') ? 'submitted' : isIntern(j.kind) && cnt('applied') ? 'applied' : 'all');
        const shown = apps.filter((a) => f === 'all' || a.status === f);
        return (
          <section className="adm-card hire-job" key={j.id}>
            <div className="adm-card-head"><h2>{j.title}{j.kind === 'video_editor' && <span className="adm-chip"> volunteer</span>}{isIntern(j.kind) && <span className="adm-chip"> unpaid internship</span>}{j.kind === 'sales_specialist' && <span className="adm-chip"> full-time · remote</span>}{!j.open && <span className="adm-chip"> closed</span>}</h2>
              <div className="adm-inline"><button className="adm-ghost" onClick={() => edit(j)}>Edit</button>
                <button className="adm-ghost" disabled={busy} onClick={() => window.confirm('Delete this job and all its applications?') && run('hiring-delete', { id: j.id }, 'Deleted.')}>Delete</button></div></div>
            {form && form.id === j.id && formCard}
            <div className="hire-link"><code>{link}</code><button className="adm-btn" onClick={() => { copy(link); setMsg('Link copied. Share it on LinkedIn.'); }}>Copy link</button></div>
            <div className="hire-dates">
              {j.apply_duration_h && !j.opened_at && <span>⏳ <b>Timer not started.</b> It starts the moment someone first opens the link ({j.apply_duration_h % 24 === 0 ? `${j.apply_duration_h / 24} day(s)` : `${j.apply_duration_h}h`} to apply{j.research_duration_h ? `, then ${j.research_duration_h % 24 === 0 ? `${j.research_duration_h / 24} day(s)` : `${j.research_duration_h}h`} for research` : ''}).</span>}
              {j.opened_at && <span>🔗 Link first opened: <b>{fmtDT(j.opened_at)}</b></span>}
              <span>⏰ Applications close: <b>{j.apply_deadline ? `${fmtDT(j.apply_deadline)} (${left(j.apply_deadline, now)})` : 'no deadline'}</b></span>
              {isIntern(j.kind) ? <span>🤝 Unpaid internship · you read each application and approve · approved applicants must join the group within <b>{(j.join_duration_h || 48) / 24} day(s)</b></span> : (j.kind === 'video_editor' || j.kind === 'sales_specialist') ? <span>{j.kind === 'sales_specialist' ? '📞' : '🎬'} Each applicant has <b>{(j.task_duration_h || 48) / 24} day(s)</b> to send the {j.kind === 'sales_specialist' ? 'pitch video' : 'video'} · must join the group within <b>{(j.join_duration_h || 48) / 24} day(s)</b> of approval</span> : <span>📝 Research due: <b>{j.research_deadline ? `${fmtDT(j.research_deadline)} (${left(j.research_deadline, now)})` : 'no deadline'}</b></span>}
              <span>✉️ Auto email: <b>{j.auto_email ? (j.invites_sent_at ? 'sent' : 'on') : 'off'}</b> · Auto approve: <b>{j.auto_approve ? 'on' : 'off'}</b>{j.kind !== 'promoter' && j.kind ? ' · no commission' : ` · ${j.commission_pct}%`}{j.group_url ? '' : ' · ⚠️ no group link yet'}</span>
            </div>
            <div className="hire-stages">
              {STAGES.map(([k, l]) => <button key={k} className={f === k ? 'on' : ''} style={{ '--c': STAGE_COLOR[k] }} onClick={() => { setFilter({ ...filter, [j.id]: k }); setOpen(j.id); }}><b>{cnt(k)}</b><span>{l}</span></button>)}
              <button className={f === 'all' ? 'on' : ''} style={{ '--c': '#e2e8f0' }} onClick={() => { setFilter({ ...filter, [j.id]: 'all' }); setOpen(j.id); }}><b>{apps.length}</b><span>All</span></button>
            </div>
            <div className="adm-inline pad">
              {cnt('applied') > 0 && !isIntern(j.kind) && <button className="adm-btn" disabled={busy} onClick={() => window.confirm(`Email the task to ${cnt('applied')} applicant(s) now?`) && run('hiring-job-action', { id: j.id, action: 'invite-all' })}>Send the task to {cnt('applied')} now</button>}
              <button className="adm-ghost" onClick={() => setOpen(open === j.id ? '' : j.id)}>{open === j.id ? 'Hide applicants' : 'Show applicants'}</button>
            </div>
            {open === j.id && (
              <div className="hire-apps">
                {[...shown].sort((a, b) => (a.status === 'submitted' ? -1 : 0) - (b.status === 'submitted' ? -1 : 0)).map((a) => (
                  <div className="hire-app" key={a.id} style={{ '--c': STAGE_COLOR[a.status] }}>
                    <div className="hire-app-top">
                      <div><b>{a.name}</b> {a.status === 'submitted' && <span className="hire-new">NEW</span>} <span className="hire-chip">{(STAGES.find((s) => s[0] === a.status) || [0, a.status])[1]}</span>
                        <small>{a.email}{(a.skills || []).length ? ` · skills: ${a.skills.join(', ')}` : ''} · <a href={`https://wa.me/${String(a.whatsapp).replace(/\D/g, '').replace(/^0/, '234')}`} target="_blank" rel="noreferrer">WhatsApp {a.whatsapp}</a> · applied {ago(a.created_at)}{a.submitted_at ? ` · ${j.kind === 'sales_specialist' ? 'pitch' : j.kind === 'video_editor' ? 'video' : 'research'} ${ago(a.submitted_at)}` : ''}{a.status === 'invited' && a.task_due_at ? ` · task due ${fmtDT(a.task_due_at)}` : ''}{a.status === 'approved' && a.group_deadline_at ? ` · join by ${fmtDT(a.group_deadline_at)}` : ''}</small></div>
                      <button className="adm-ghost" onClick={() => setSeeApp(seeApp === a.id ? '' : a.id)}>{seeApp === a.id ? 'Close' : 'Read'}</button>
                    </div>
                    {seeApp === a.id && (
                      <div className="hire-read">
                        <h4>Why we should choose them</h4><div className="hire-text">{a.why}</div>{(a.skills || []).length > 0 && <><h4>Skills they can offer</h4><div className="hire-text">{a.skills.join(', ')}</div></>}
                        {a.cv_name && (() => { const c = cvs[a.id]; return (
                          <div className="hire-cv">
                            <h4>CV · {a.cv_name}</h4>
                            {!c && <p className="adm-note">Loading CV…</p>}
                            {c && c.error && <p className="adm-note">{c.error}</p>}
                            {c && c.url && (<>
                              <iframe title={`CV of ${a.name}`} className="hire-cv-frame" src={c.kind === 'pdf' ? c.url : `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(c.url)}`} />
                              <a className="adm-ghost hire-cv-open" href={c.kind === 'pdf' ? c.url : `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(c.url)}`} target="_blank" rel="noreferrer">Open full screen ↗</a>
                            </>)}
                          </div>); })()}
                        {isIntern(j.kind) ? null : (j.kind === 'video_editor' || j.kind === 'sales_specialist') ? <VideoView a={a} api={api} /> : <><h4>Research{a.submitted_at ? '' : ' (not sent yet)'}</h4><div className="hire-text">{a.research || '—'}</div></>}
                      </div>
                    )}
                    <div className="adm-inline pad">
                      {a.status === 'applied' && !isIntern(j.kind) && <button className="adm-btn" disabled={busy} onClick={() => run('hiring-app', { id: a.id, action: 'invite' })}>Send task</button>}
                      {a.status === 'invited' && <button className="adm-ghost" disabled={busy} onClick={() => run('hiring-app', { id: a.id, action: 'invite' })}>Send task again</button>}
                      {(a.status === 'submitted' || (isIntern(j.kind) && a.status === 'applied')) && <button className="adm-btn" disabled={busy} onClick={() => window.confirm(`Approve ${a.name}? ${(isIntern(j.kind) || j.kind === 'video_editor' || j.kind === 'sales_specialist') ? 'They get the group chat link by email, with a join deadline.' : 'They get the partner signup link by email. The group chat link and welcome email follow automatically once they register.'}`) && run('hiring-app', { id: a.id, action: 'approve' })}>Approve and email</button>}
                      {a.status === 'approved' && <button className="adm-ghost" disabled={busy} onClick={() => run('hiring-app', { id: a.id, action: 'approve' })}>Resend approval email</button>}
                      {!['rejected', 'joined'].includes(a.status) && <button className="adm-ghost" disabled={busy} onClick={() => window.confirm(`Not take ${a.name} forward? They get a polite email.`) && run('hiring-app', { id: a.id, action: 'reject' })}>Not this time</button>}
                      {a.status === 'rejected' && <button className="adm-ghost" disabled={busy} onClick={() => run('hiring-app', { id: a.id, action: 'reset' })}>Move back to applied</button>}
                    </div>
                  </div>
                ))}
                {!shown.length && <p className="adm-empty">Nobody here yet.</p>}
              </div>
            )}
          </section>
        );
      })}
      {!data.jobs.length && !form && <section className="adm-card"><p className="adm-empty">No jobs yet. Tap “New job” to create the promoter role and get its link.</p></section>}
        </>
      )}
    </div>
  );
}

function VideoView({ a, api }) {
  const [v, setV] = useState(null);
  useEffect(() => {
    if (!a.video_name) return;
    api(`hiring-video?id=${encodeURIComponent(a.id)}`).then(setV).catch((e) => { if (e.message !== 'auth') setV({ error: e.message }); });
  }, [a.id, a.video_name, api]);
  if (!a.video_name) return <><h4>Video</h4><div className="hire-text">Not sent yet.</div></>;
  return (
    <div className="hire-cv">
      <h4>Video{a.topic ? ` · ${a.topic}` : ''}</h4>
      {!v && <p className="adm-note">Loading video…</p>}
      {v && v.error && <p className="adm-note">{v.error}</p>}
      {v && v.url && (
        <>
          <video className="hire-video" controls playsInline preload="metadata" poster={v.thumb || undefined} src={v.url} />
          <p className="adm-note">{v.name}{v.size ? ` · ${(v.size / 1048576).toFixed(1)} MB` : ''}</p>
          {v.thumb && <><h4>Thumbnail</h4><img className="hire-thumb" src={v.thumb} alt="Thumbnail" /></>}
        </>
      )}
    </div>
  );
}

/* ── Activity: everything that happens, newest first, colour-coded ── */
const EV = {
  expired: ['⌛', '#f87171', 'Window closed'],
  link_opened: ['🔗', '#a78bfa', 'Link opened'], apply: ['📨', '#60a5fa', 'Application'], invite: ['✉️', '#c084fc', 'Research task sent'],
  research: ['📝', '#f59e0b', 'Research'], approved: ['✅', '#34d399', 'Approved'], rejected: ['🚫', '#94a3b8', 'Not taken'],
  joined: ['🎉', '#22c55e', 'Joined as partner'], signup_click: ['👆', '#2dd4bf', 'Opened signup link'], group_sent: ['💬', '#38bdf8', 'Group link sent'], group_click: ['✅', '#4ade80', 'Opened group chat'], welcomed: ['🤝', '#fb923c', 'Welcome sent'], auto: ['⚙️', '#38bdf8', 'Automatic step'], job: ['💼', '#e2e8f0', 'Job'],
};
function HireActivity({ data, jobId, setJobId }) {
  const jobName = (id) => (data.jobs.find((j) => j.id === id) || {}).title || 'Job';
  const list = data.events.filter((e) => jobId === 'all' || e.job_id === jobId);
  return (
    <section className="adm-card">
      <div className="adm-card-head"><h2>Hiring activity</h2>
        <select className="hire-sel" value={jobId} onChange={(e) => setJobId(e.target.value)}><option value="all">All jobs</option>{data.jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}</select></div>
      <div className="hire-legend">{Object.entries(EV).map(([k, v]) => <span key={k}><i style={{ background: v[1] }} />{v[2]}</span>)}</div>
      {!list.length && <p className="adm-empty">Nothing yet. Activity appears here as soon as someone opens the link.</p>}
      <ul className="hire-feed">
        {list.map((e) => { const m = EV[e.type] || ['•', '#94a3b8', e.type]; return (
          <li key={e.id} style={{ '--c': m[1] }}><span className="hire-feed-ic">{m[0]}</span><div><b>{e.text}</b><small>{data.jobs.length > 1 ? `${jobName(e.job_id)} · ` : ''}{fmtDT(e.created_at)} · {ago(e.created_at)}</small></div></li>); })}
      </ul>
    </section>
  );
}

/* ── Analytics: funnel, daily trend, timing ── */
function Bars({ labels, values, color }) {
  const max = Math.max(1, ...values);
  return (
    <div className="hire-bars">
      {values.map((v, i) => (<div key={i} className="hire-bar" title={`${labels[i]}: ${v}`}><span style={{ height: `${Math.max(v ? 8 : 2, (v / max) * 100)}%`, background: color }} /><em>{labels[i].slice(8)}</em></div>))}
    </div>
  );
}
function HireAnalytics({ data, jobId, setJobId }) {
  const apps = data.applications.filter((a) => jobId === 'all' || a.job_id === jobId);
  const vws = Object.entries(data.views || {}).filter(([id]) => jobId === 'all' || id === jobId);
  const views = vws.reduce((a, [, v]) => a + v.total, 0);
  const n = (...st) => apps.filter((a) => st.includes(a.status)).length;
  const applied = apps.length;
  const reached = {
    views, applied,
    invited: apps.filter((a) => a.invited_at).length,
    submitted: apps.filter((a) => a.submitted_at).length,
    approved: apps.filter((a) => a.approved_at).length,
    joined: n('joined'),
  };
  const funnel = [['Opened the link', reached.views, '#a78bfa'], ['Applied', reached.applied, '#60a5fa'], ['Got research task', reached.invited, '#c084fc'], ['Sent research', reached.submitted, '#f59e0b'], ['Approved', reached.approved, '#34d399'], ['Joined as partner', reached.joined, '#22c55e'], ['Opened group chat', apps.filter((a) => a.group_clicked_at).length, '#4ade80']];
  const top = Math.max(1, ...funnel.map((f) => f[1]));
  const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : '—');
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * 86400000); return d.toISOString().slice(0, 10); });
  const perDay = (fn) => days.map((d) => fn(d));
  const appsByDay = perDay((d) => apps.filter((a) => String(a.created_at).slice(0, 10) === d).length);
  const viewsByDay = perDay((d) => vws.reduce((a, [, v]) => a + (v.byDay[d] || 0), 0));
  const took = apps.filter((a) => a.invited_at && a.submitted_at).map((a) => (new Date(a.submitted_at) - new Date(a.invited_at)) / 3600000);
  const avgH = took.length ? took.reduce((a, b) => a + b, 0) / took.length : 0;
  const withCv = apps.filter((a) => a.cv_name).length;
  return (
    <>
      <section className="adm-card">
        <div className="adm-card-head"><h2>Hiring analytics</h2>
          <select className="hire-sel" value={jobId} onChange={(e) => setJobId(e.target.value)}><option value="all">All jobs</option>{data.jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}</select></div>
        <div className="hire-kpis">
          <div><b>{views}</b><span>Link opens (60 days)</span></div>
          <div><b>{applied}</b><span>Applications</span></div>
          <div><b>{pct(applied, views)}</b><span>Opened → applied</span></div>
          <div><b>{pct(reached.submitted, reached.invited)}</b><span>Finished the research</span></div>
          <div><b>{avgH ? (avgH < 48 ? `${avgH.toFixed(1)}h` : `${(avgH / 24).toFixed(1)}d`) : '—'}</b><span>Avg time to send research</span></div>
          <div><b>{pct(withCv, applied)}</b><span>Attached a CV</span></div>
        </div>
      </section>
      <section className="adm-card">
        <h2>Funnel</h2>
        <div className="hire-funnel">
          {funnel.map(([l, v, c], i) => (
            <div key={l} className="hire-fn"><span className="hire-fn-l">{l}</span>
              <div className="hire-fn-bar"><div style={{ width: `${Math.max(v ? 4 : 0, (v / top) * 100)}%`, background: c }} /></div>
              <b>{v}</b><small>{i ? pct(v, funnel[i - 1][1]) : ''}</small></div>
          ))}
        </div>
        <p className="adm-note">The percentage on each row is how many of the row above reached that step.</p>
      </section>
      <section className="adm-card">
        <h2>Last 14 days</h2>
        <h4 className="hire-h4">Link opens</h4><Bars labels={days} values={viewsByDay} color="#a78bfa" />
        <h4 className="hire-h4">New applications</h4><Bars labels={days} values={appsByDay} color="#60a5fa" />
      </section>
    </>
  );
}
