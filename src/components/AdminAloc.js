import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { makeApi, fmtDT } from './adminApi';

// Owner-only: our own stored copy of the ALOC past questions. Pull from ALOC once, keep forever, use anywhere.
const EXAMS = ['', 'jamb', 'waec', 'neco', 'post-utme'];

export default function AdminAloc({ token, onAuthFail }) {
  const api = useMemo(() => makeApi(token, onAuthFail), [token, onAuthFail]);
  const [st, setSt] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [f, setF] = useState({ subject: '', examType: 'jamb', year: '', maxPages: 5, cursor: '' });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    try { setSt(await api('aloc', { query: { op: 'status' } })); setErr(''); } catch (e) { if (e.message !== 'auth') setErr(e.message); }
  }, [api]);
  useEffect(() => { load(); }, [load]);

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value, ...(k === 'subject' || k === 'examType' || k === 'year' ? { cursor: '' } : {}) }));

  const loadCatalog = async () => {
    setBusy(true); setErr('');
    try { const d = await api('aloc', { query: { op: 'catalog' } }); setSubjects(d.subjects || []); setMsg(`${(d.subjects || []).length} subjects loaded from ALOC (free, no credits used).`); } catch (e) { if (e.message !== 'auth') setErr(e.message); }
    setBusy(false);
  };

  const sync = async () => {
    setBusy(true); setErr(''); setMsg('');
    try {
      const d = await api('aloc', { method: 'POST', query: { op: 'sync' }, body: { subject: f.subject, examType: f.examType, year: f.year, maxPages: Number(f.maxPages) || 5, cursor: f.cursor } });
      setF((p) => ({ ...p, cursor: d.hasMore ? d.nextCursor || '' : '' }));
      setMsg(`${d.inserted} new, ${d.duplicates} already stored, ${d.pages} page(s), ${d.creditsUsed} credit(s) used${d.creditsRemaining !== null ? `, ${d.creditsRemaining} left` : ''}. ${d.note || ''}`);
      await load();
    } catch (e) { if (e.message !== 'auth') setErr(e.message); }
    setBusy(false);
  };

  const download = async (g) => {
    setBusy(true); setErr('');
    try {
      const d = await api('aloc', { query: { op: 'list', subject: g ? g.subject : f.subject, examType: g ? g.examType : f.examType, year: g ? '' : f.year, limit: 1000 } });
      const blob = new Blob([JSON.stringify(d.rows || [], null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `aloc-${(g ? g.examType : f.examType) || 'all'}-${(g ? g.subject : f.subject) || 'all'}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    } catch (e) { if (e.message !== 'auth') setErr(e.message); }
    setBusy(false);
  };

  if (!st) return <div className="adm-card">{err || 'Loading…'}</div>;

  return (
    <div>
      <section className="adm-card">
        <h3 style={{ marginTop: 0 }}>Question bank (ALOC)</h3>
        <p style={{ opacity: 0.8, fontSize: 14, lineHeight: 1.5 }}>
          Every question pulled from ALOC is saved in our own database, so we only pay a credit once per page and can use it any time.
          {' '}<b>{st.total.toLocaleString()}</b> stored{st.creditsRemaining !== null ? <> · <b>{st.creditsRemaining}</b> credits left</> : null}.
          {!st.configured && <> <b>The ALOC key is not set up yet.</b> Add ALOC_ACCESS_TOKEN in Vercel (Production) and redeploy.</>}
        </p>
        {err && <p style={{ color: '#dc2626' }}>{err}</p>}
        {msg && <p style={{ color: '#059669' }}>{msg}</p>}
        <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))' }}>
          <label>Exam
            <select value={f.examType} onChange={set('examType')} style={{ width: '100%' }}>{EXAMS.map((x) => <option key={x} value={x}>{x || 'Any'}</option>)}</select>
          </label>
          <label>Subject
            <input list="aloc-subjects" value={f.subject} onChange={set('subject')} placeholder="e.g. mathematics" style={{ width: '100%' }} />
            <datalist id="aloc-subjects">{subjects.map((s) => <option key={s.name} value={s.name}>{s.displayName}</option>)}</datalist>
          </label>
          <label>Year
            <input value={f.year} onChange={set('year')} inputMode="numeric" placeholder="e.g. 2019" style={{ width: '100%' }} />
          </label>
          <label>Pages (15 questions each)
            <input value={f.maxPages} onChange={set('maxPages')} inputMode="numeric" style={{ width: '100%' }} />
          </label>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
          <button type="button" className="adm-btn" disabled={busy} onClick={loadCatalog}>Load subject list (free)</button>
          <button type="button" className="adm-btn primary" disabled={busy || !st.configured} onClick={sync}>{f.cursor ? 'Continue pulling' : 'Pull from ALOC'}</button>
          <button type="button" className="adm-btn" disabled={busy} onClick={() => download(null)}>Download stored (JSON)</button>
        </div>
        <p style={{ opacity: 0.65, fontSize: 12.5, marginTop: 10 }}>Each page costs 1 credit. Duplicates are skipped automatically. If ALOC asks us to slow down, wait a minute and press Continue.</p>
      </section>

      <section className="adm-card">
        <h3 style={{ marginTop: 0 }}>What we have stored</h3>
        {st.groups.length === 0 ? <p style={{ opacity: 0.7 }}>Nothing stored yet.</p> : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', fontSize: 13.5, borderCollapse: 'collapse' }}>
              <thead><tr style={{ textAlign: 'left' }}><th>Exam</th><th>Subject</th><th>Questions</th><th>Years</th><th /></tr></thead>
              <tbody>{st.groups.map((g) => (
                <tr key={`${g.examType}|${g.subject}`}>
                  <td>{g.examType}</td><td>{g.subject}</td><td>{g.count}</td>
                  <td>{g.years.length ? `${g.years[0]}–${g.years[g.years.length - 1]} (${g.years.length})` : '—'}</td>
                  <td><button type="button" className="adm-btn sm" disabled={busy} onClick={() => download(g)}>Download</button></td>
                </tr>))}</tbody>
            </table>
          </div>
        )}
      </section>

      <section className="adm-card">
        <h3 style={{ marginTop: 0 }}>Recent pulls</h3>
        {st.logs.length === 0 ? <p style={{ opacity: 0.7 }}>No pulls yet.</p> : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
              <thead><tr style={{ textAlign: 'left' }}><th>When</th><th>What</th><th>New</th><th>Dupes</th><th>Credits</th><th>Result</th></tr></thead>
              <tbody>{st.logs.map((l) => (
                <tr key={l.id}>
                  <td>{fmtDT(l.started_at)}</td>
                  <td>{[l.exam_type, l.subject, l.year].filter(Boolean).join(' · ') || 'all'}</td>
                  <td>{l.inserted}</td><td>{l.duplicates}</td><td>{l.credits_used}</td>
                  <td>{l.status}{l.note ? ` – ${l.note}` : ''}</td>
                </tr>))}</tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
