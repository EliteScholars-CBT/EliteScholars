// /merchants/ads: merchant Ads manager. Create ads, target students, send for review, track results.
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Chart, ThemeSwitch } from '../components/MerchantExtras';
import AdEditor, { acall, PLACE, EXAM_LABEL, tagLabel } from '../components/AdEditor';
import { Ic, naira, dt, getToken, setToken, useToast } from '../utils/mkui';
import '../styles/merchant.css';

const CLS = { draft: '', pending: 'warn', approved: 'ok', rejected: 'bad', paused: 'blue', ended: '' };
const BLANK = { id: '', listingId: '', name: '', title: '', body: '', cta: 'Open', link: '', imageRaw: '', days: 7, placements: ['learn', 'market'], targeting: { exams: [], interests: [] } };
const lagos = (off = 0) => new Date(Date.now() + 3600000 - off * 86400000).toISOString().slice(0, 10);

function series(ad) {
  const days = Array.from({ length: 14 }, (_, i) => lagos(13 - i));
  const imp = days.map((d) => ad.daily.filter((x) => x.day === d).reduce((a, x) => a + x.impressions, 0));
  const clk = days.map((d) => ad.daily.filter((x) => x.day === d).reduce((a, x) => a + x.clicks, 0));
  return { labels: days.map((d) => d.slice(5)), imp, clk };
}

function AdCard({ ad, onEdit, act }) {
  const [open, setOpen] = useState(false);
  const s = useMemo(() => series(ad), [ad]);
  const editable = ['draft', 'rejected', 'paused'].includes(ad.status);
  const tg = ad.targeting || {};
  return (
    <div className="mk-panel" style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        {ad.image ? <img src={ad.image} alt="" style={{ width: 96, height: 72, objectFit: 'cover', borderRadius: 12 }} /> : <div className="mk-ph" style={{ width: 96, height: 72, borderRadius: 12, aspectRatio: 'auto' }}><Ic n="mega" /></div>}
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}><span className={`mk-chip ${CLS[ad.status] || ''}`}>{ad.statusLabel}</span>{ad.placements.map((p) => <span key={p} className="mk-chip">{PLACE[p] || p}</span>)}</div>
          <h3 style={{ margin: '2px 0' }}>{ad.title}</h3>
          <div style={{ color: 'var(--sub)', fontSize: 13.5 }}>{ad.body}</div>
          <div style={{ color: 'var(--mute)', fontSize: 12.5, marginTop: 6 }}>
            {ad.days} day{ad.days === 1 ? '' : 's'} · {ad.cost > 0 ? naira(ad.cost) : 'Free launch offer'}
            {ad.startsAt && ad.endsAt ? ` · ${dt(ad.startsAt)} to ${dt(ad.endsAt)}` : ''}
            {' · '}{(tg.exams || []).length ? (tg.exams || []).map((e) => EXAM_LABEL[e] || e).join(', ') : 'All exams'}
            {(tg.interests || []).length ? ` · ${(tg.interests || []).slice(0, 3).map(tagLabel).join(', ')}${tg.interests.length > 3 ? ` +${tg.interests.length - 3}` : ''}` : ''}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 18, textAlign: 'right' }}>
          <div><div style={{ fontSize: 22, fontWeight: 800 }}>{ad.impressions.toLocaleString('en-NG')}</div><small style={{ color: 'var(--mute)' }}>Views</small></div>
          <div><div style={{ fontSize: 22, fontWeight: 800 }}>{ad.clicks.toLocaleString('en-NG')}</div><small style={{ color: 'var(--mute)' }}>Taps</small></div>
          <div><div style={{ fontSize: 22, fontWeight: 800 }}>{ad.ctr}%</div><small style={{ color: 'var(--mute)' }}>Tap rate</small></div>
        </div>
      </div>
      {ad.status === 'rejected' && ad.reviewNote && <div className="mk-note bad"><b>What to fix:</b> {ad.reviewNote}</div>}
      {ad.status === 'pending' && <div className="mk-note">With our team for review. We usually reply within a day.</div>}
      <div className="mk-acts">
        {editable && <button type="button" className="mk-btn ghost sm" onClick={() => onEdit(ad)}>Edit</button>}
        {['draft', 'rejected'].includes(ad.status) && <button type="button" className="mk-btn sm" onClick={() => act('submit', { id: ad.id })}>Send for review</button>}
        {ad.status === 'approved' && <button type="button" className="mk-btn ghost sm" onClick={() => act('pause', { id: ad.id }, 'Ad paused.')}>Pause</button>}
        {ad.status === 'paused' && <button type="button" className="mk-btn sm" onClick={() => act('resume', { id: ad.id }, 'Ad is live again.')}>Resume</button>}
        {ad.status !== 'approved' && <button type="button" className="mk-btn bad sm" onClick={() => { if (window.confirm('Delete this ad for good?')) act('remove', { id: ad.id }, 'Ad deleted.'); }}>Delete</button>}
        {ad.impressions > 0 && <button type="button" className="mk-btn ghost sm" onClick={() => setOpen((v) => !v)}>{open ? 'Hide stats' : 'Last 14 days'}</button>}
      </div>
      {open && <div className="mk-two"><div><small style={{ color: 'var(--mute)' }}>Views per day</small><Chart labels={s.labels} values={s.imp} fmt={(n) => String(n)} kind="area" /></div><div><small style={{ color: 'var(--mute)' }}>Taps per day</small><Chart labels={s.labels} values={s.clk} fmt={(n) => String(n)} kind="area" /></div></div>}
    </div>
  );
}

export default function MerchantAds() {
  const nav = useNavigate();
  const token = getToken();
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  const [form, setForm] = useState(null);
  const [f, setF] = useState('all');
  const [toast, toastNode] = useToast();
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('es_merchant_theme') === 'light' ? 'light' : 'dark'; } catch { return 'dark'; } });
  const flip = () => setTheme((t) => { const n = t === 'light' ? 'dark' : 'light'; try { localStorage.setItem('es_merchant_theme', n); } catch { /* ignore */ } return n; });

  const load = useCallback(async () => {
    const r = await acall('mine', { token });
    if (r.status === 401) { setToken(''); nav('/merchants'); return; }
    if (!r.success) { setErr(r.error || 'Could not load your ads.'); return; }
    setErr(''); setD(r);
  }, [token, nav]);
  useEffect(() => { if (!token) { nav('/merchants'); return; } load(); try { document.title = 'Ads manager | Elite Scholars'; } catch { /* ignore */ } }, [token, nav, load]);

  const act = useCallback(async (op, body, ok) => {
    const r = await acall(op, { method: 'POST', token, body });
    toast(r.success ? (ok || r.message || 'Done.') : (r.error || 'Something went wrong.'));
    if (r.success) await load();
    return r;
  }, [token, load, toast]);

  const shell = (inner) => <div className="mk" data-theme={theme}><div className="mk-wrap">{inner}</div></div>;
  if (err) return shell(<div className="mk-empty">{err} <button type="button" className="mk-btn sm" onClick={load}>Try again</button></div>);
  if (!d) return shell(<div className="mk-empty">Loading your ads…</div>);

  const { ads, balance: b, settings, merchant: m } = d;
  const tot = ads.reduce((a, x) => ({ i: a.i + x.impressions, c: a.c + x.clicks }), { i: 0, c: 0 });
  const list = ads.filter((x) => f === 'all' || x.status === f);
  const live = ads.filter((x) => x.status === 'approved').length;
  const meta = { settings, exams: d.exams, interests: d.interests, listings: d.listings };

  return (
    <div className="mk" data-theme={theme}>
      <div className="mkd">
        <aside className="mkd-side">
          <a href="/merchants" className="mk-brand"><img src="/android-chrome-192x192.png" alt="" width="30" height="30" />Elite<b>Scholars</b></a>
          <a className="mkd-tab" href="/merchants/dashboard"><Ic n="home" />Dashboard</a>
          <button type="button" className="mkd-tab on"><Ic n="mega" />Ads manager</button>
          <a className="mkd-tab" href="/market"><Ic n="tag" />View marketplace</a>
          <div className="mkd-me"><b>{m.name}</b><div style={{ marginTop: 8 }}><button type="button" className="mk-btn ghost sm" onClick={() => { setToken(''); nav('/merchants'); }}>Sign out</button></div></div>
        </aside>
        <main className="mkd-main">
          <div className="mka-top"><ThemeSwitch theme={theme} onToggle={flip} /></div>
          <div className="mkd-h"><div><h1>Ads manager</h1><p>Put your listings in front of the students most likely to want them. Ads show as Sponsored in Learn mode and at the top of the marketplace.</p></div><button type="button" className="mk-btn" disabled={!m.active} onClick={() => setForm({ ...BLANK, targeting: { exams: [], interests: [] }, placements: [...BLANK.placements] })}><Ic n="plus" />New ad</button></div>
          {!settings.enabled && <div className="mk-note bad" style={{ marginBottom: 12 }}>Ads are paused platform-wide right now. Your ads will show again when they are switched back on.</div>}
          {!m.active && <div className="mk-err">Your merchant account needs to be active to run ads.</div>}
          <div className="mk-kpis">
            <div className="mk-kpi hl"><small>Available for ads</small><strong>{naira(b.available)}</strong><span>{settings.ratePerDay > 0 ? `${naira(settings.ratePerDay)} per ad day` : 'Free during launch offer'}</span></div>
            <div className="mk-kpi"><small>Live ads</small><strong>{live}</strong><span>{ads.length} in total</span></div>
            <div className="mk-kpi"><small>Views</small><strong>{tot.i.toLocaleString('en-NG')}</strong><span>All your ads</span></div>
            <div className="mk-kpi"><small>Taps</small><strong>{tot.c.toLocaleString('en-NG')}</strong><span>{tot.i ? `${Math.round((tot.c / tot.i) * 1000) / 10}% tap rate` : 'No views yet'}</span></div>
            <div className="mk-kpi"><small>Spent on ads</small><strong>{naira(b.spent)}</strong><span>{b.held > 0 ? `${naira(b.held)} held for pending ads` : 'Nothing held'}</span></div>
          </div>
          <div className="mk-filter">{[['all', 'All'], ['approved', 'Live'], ['pending', 'In review'], ['draft', 'Drafts'], ['rejected', 'Needs changes'], ['paused', 'Paused'], ['ended', 'Finished']].map(([k, v]) => <button key={k} type="button" className={f === k ? 'on' : ''} onClick={() => setF(k)}>{v} ({k === 'all' ? ads.length : ads.filter((x) => x.status === k).length})</button>)}</div>
          {list.length ? <div style={{ display: 'grid', gap: 14 }}>{list.map((a) => <AdCard key={a.id} ad={a} onEdit={(x) => setForm({ ...BLANK, ...x, listingId: x.listingId || '', link: x.link || '', targeting: { exams: (x.targeting || {}).exams || [], interests: (x.targeting || {}).interests || [] } })} act={act} />)}</div>
            : <div className="mk-empty">{ads.length ? 'Nothing here.' : 'You have no ads yet. Create one to reach students who are studying your subject.'}</div>}
        </main>
      </div>
      {form && <AdEditor initial={form} meta={meta} token={token} onClose={() => setForm(null)} onSaved={load} toast={toast} />}
      {toastNode}
    </div>
  );
}
