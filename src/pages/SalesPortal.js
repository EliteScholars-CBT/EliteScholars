import React, { useState, useEffect, useCallback } from 'react';
import { Schools, Talks, Plan } from '../components/SalesTabs';
import { Airtime, Earnings, Settings } from '../components/SalesTabs2';
import { Pipeline, LeadDrawer, exportCsv } from '../components/SalesCRM';
import SalesHome from '../components/SalesHome';
import { GuideHost, GuideMenu } from '../components/SalesGuide';
import { Ico, TOKEN_KEY, api } from '../components/salesShared';
import '../styles/admin.css';
import '../styles/sales.css';
import '../styles/sales-auth.css';
import '../styles/sales-crm.css';
import '../styles/sales-simple.css';
import logo from '../assets/elite-scholars-logo.png';

export default function SalesPortal() {
  const [token, setToken] = useState(() => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; } });
  const [form, setForm] = useState({ email: '', password: '' });
  const [reg, setReg] = useState({ name: '', phone: '', email: '', password: '' });
  const [mode, setMode] = useState('signup');
  const [d, setD] = useState(null);
  const [tab, setTab] = useState('overview');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [blocked, setBlocked] = useState('');
  const [openId, setOpenId] = useState('');

  const out = useCallback((text) => { setToken(''); setD(null); try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ } if (text) setErr(text); }, []);
  const load = useCallback(async (tk = token) => {
    if (!tk) return;
    const r = await api('sales/me', { token: tk });
    if (r.status === 401) return out('Session expired. Please sign in again.');
    if (r.status === 403) { setBlocked(r.error || 'Your sales portal is not active.'); return; }
    if (r.success) { setBlocked(''); setD(r); }
  }, [token, out]);
  useEffect(() => { document.title = 'Sales specialist portal | EliteScholars'; load(); }, [load]);
  useEffect(() => { if (d && d.specialist && d.specialist.status === 'pending') setTab((t) => (t === 'overview' ? 'settings' : t)); }, [d && d.specialist && d.specialist.status]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const h = document.documentElement; h.classList.add('sp-body'); document.body.classList.add('sp-body'); return () => { h.classList.remove('sp-body'); document.body.classList.remove('sp-body'); }; }, []);
  useEffect(() => { if (!msg) return undefined; const t = setTimeout(() => setMsg(''), 3500); return () => clearTimeout(t); }, [msg]);

  const act = async (route, body, ok) => {
    setBusy(true); setErr('');
    const r = await api(route, { token, body });
    setBusy(false);
    if (r.status === 401) { out('Session expired. Please sign in again.'); return null; }
    if (!r.success) { setErr(r.error || 'Something went wrong.'); return null; }
    if (ok) setMsg(ok);
    return r;
  };

  const enter = (tk) => { try { localStorage.setItem(TOKEN_KEY, tk); } catch { /* ignore */ } setToken(tk); load(tk); };
  const login = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    const r = await api('partner/login', { body: { email: form.email, password: form.password } });
    setBusy(false);
    if (!r.success || !r.token) { setErr(r.error || 'Could not sign in.'); return; }
    enter(r.token);
  };
  const signup = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    const r = await api('sales/signup', { body: reg });
    setBusy(false);
    if (!r.success || !r.token) { setErr(r.error || 'Could not create your account.'); return; }
    enter(r.token);
  };

  if (!token) {
    const isUp = mode === 'signup';
    const pick = (m) => { setMode(m); setErr(''); };
    const tick = <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></i>;
    return (
      <div className="sa">
        <div className="sa-shell">
          <div className="sa-pitch">
            <a href="/" className="sa-brand"><img src={logo} alt="" width="36" height="36" />EliteScholars</a>
            <h1>Earn <b>30% commission</b> on every school you win for EliteScholars</h1>
            <p>Join the sales team. You get your own portal and a simple way to track every school you talk to, from first call to signed deal.</p>
            <ul className="sa-points">
              <li>{tick}30% commission on every school and tutorial centre you sign up</li>
              <li>{tick}Message templates and call plans to help you open doors</li>
              <li>{tick}A school list, conversation log and daily call plan in one place</li>
              <li>{tick}Daily airtime support while you work</li>
            </ul>
          </div>
          <div className="sa-card">
            <div className="sa-tabs" role="tablist" aria-label="Sign up or sign in">
              <button type="button" role="tab" aria-selected={isUp} onClick={() => pick('signup')}>Sign up</button>
              <button type="button" role="tab" aria-selected={!isUp} onClick={() => pick('signin')}>Sign in</button>
            </div>
            {err && <div className="sa-err" role="alert">{err}</div>}
            {isUp ? (
              <form className="sa-form" onSubmit={signup}>
                <h2>Create your account</h2>
                <p>It takes a minute. You can open your portal right away. Our team switches on the full tools after you sign up.</p>
                <label>Full name<input required placeholder="Your full name" autoComplete="name" value={reg.name} onChange={(e) => setReg({ ...reg, name: e.target.value })} /></label>
                <div className="sa-row">
                  <label>Phone<input type="tel" required placeholder="0801 234 5678" autoComplete="tel" inputMode="tel" value={reg.phone} onChange={(e) => setReg({ ...reg, phone: e.target.value })} /></label>
                  <label>Email<input type="email" required placeholder="you@example.com" autoComplete="email" value={reg.email} onChange={(e) => setReg({ ...reg, email: e.target.value })} /></label>
                </div>
                <label>Password<input type="password" required minLength={8} placeholder="At least 8 characters" autoComplete="new-password" value={reg.password} onChange={(e) => setReg({ ...reg, password: e.target.value })} /></label>
                <button type="submit" className="sa-go" disabled={busy}>{busy ? 'Please wait...' : 'Create account'}</button>
                <p className="sa-note">Already have an account? <button type="button" className="sa-swap" onClick={() => pick('signin')}>Sign in</button></p>
              </form>
            ) : (
              <form className="sa-form" onSubmit={login}>
                <h2>Welcome back</h2>
                <p>Sign in with the email and password you signed up with.</p>
                <label>Email<input type="email" required placeholder="you@example.com" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
                <label>Password<input type="password" required placeholder="Your password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
                <button type="submit" className="sa-go" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
                <p className="sa-note">New here? <button type="button" className="sa-swap" onClick={() => pick('signup')}>Create an account</button></p>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }
  if (blocked) {
    return (
      <div className="sa">
        <div className="sa-card sa-solo" style={{ maxWidth: 460 }}>
          <a href="/" className="sa-brand" style={{ justifySelf: 'center' }}><img src={logo} alt="" width="36" height="36" />EliteScholars</a>
          <h1>{/paused/i.test(blocked) ? 'Portal paused' : 'You are signed up'}</h1>
          <p>{blocked}</p>
          <button type="button" className="sa-go" onClick={() => { setBlocked(''); out(''); }}>Sign out</button>
        </div>
      </div>
    );
  }
  if (!d) return <div className="sa"><div className="sa-card sa-solo" style={{ maxWidth: 360 }}><p>Loading your portal...</p></div></div>;

  const { stats, specialist, partner, leads, calls, slots, airtime, options } = d;
  const pending = specialist.status === 'pending';
  const leadName = Object.fromEntries(leads.map((l) => [l.id, l.school_name]));
  const pct = Math.min(100, Math.round((stats.callsToday / Math.max(1, stats.target)) * 100));
  // Five main tabs. Tabs with two views get a small switch underneath. `tab` still holds the exact view, so guides and shortcuts keep working.
  const groups = [
    { k: 'home', l: 'Home', i: 'home', views: [['overview', 'Home']] },
    { k: 'schools', l: 'Schools', i: 'school', views: [['pipeline', 'Board'], ['schools', 'Spreadsheet']] },
    { k: 'calls', l: 'Calls', i: 'chat', views: [['talks', 'Conversations'], ['plan', 'Call times']] },
    { k: 'money', l: 'Money', i: 'trophy', views: [['earnings', 'Commission'], ['airtime', 'Airtime']] },
    { k: 'settings', l: 'Settings', i: 'cog', views: [['settings', 'Settings']] },
  ];
  const group = groups.find((g) => g.views.some(([v]) => v === tab)) || groups[0];

  return (
    <div className="sp-wrap">
      <header className={`sp-hero${tab === 'overview' ? '' : ' compact'}`}>
        <div className="sp-hero-top">
          <div><small>Sales specialist</small><h1>{partner.name}</h1></div>
          <div className="sp-hero-actions">
            <GuideMenu email={partner.email} onGo={setTab} />
            <button type="button" className="ghost" onClick={() => load()}>Refresh</button>
            <button type="button" className="ghost" onClick={() => out('')}>Sign out</button>
          </div>
        </div>
        {tab === 'overview' && <div className="sp-hero-grid">
          <div className="sp-ring-card">
            <div className="sp-ring" style={{ '--p': pct }}><b>{stats.callsToday}</b><span>of {stats.target}</span></div>
            <div><small>Today's conversations</small><p>{stats.callsToday >= stats.target ? 'Target reached. Well done.' : `${stats.target - stats.callsToday} more to reach your daily target.`}</p></div>
          </div>
          <div className="sp-linkcard">
            <small>Your earnings ({partner.rate}% of each school you win)</small>
            <div className="sp-linkrow"><span>{`N${(stats.earnings.pending + stats.earnings.approved).toLocaleString()} owed, N${stats.earnings.paid.toLocaleString()} paid`}</span><button type="button" onClick={() => setTab('earnings')}>View</button></div>
          </div>
        </div>}
      </header>

      {pending && (
        <div className="sp-pending" role="status">
          <b>Waiting for activation</b>
          <span>Our team will switch your portal on and email you. Until then you can look around and complete your profile in Settings. Adding schools, logging conversations and airtime unlock once you are activated.</span>
          <button type="button" onClick={() => setTab('settings')}>Complete your profile</button>
        </div>
      )}
      <nav className="sp-nav" aria-label="Portal sections">
        {groups.map((g) => <button key={g.k} type="button" className={group.k === g.k ? 'on' : ''} onClick={() => setTab(g.views[0][0])}><Ico n={g.i} size={16} />{g.l}</button>)}
      </nav>
      {group.views.length > 1 && (
        <div className="sp-sub" role="tablist" aria-label={`${group.l} views`}>
          {group.views.map(([v, l]) => <button key={v} type="button" role="tab" aria-selected={tab === v} className={tab === v ? 'on' : ''} onClick={() => setTab(v)}>{l}</button>)}
        </div>
      )}
      {msg && <div className="sp-ok" role="status">{msg}</div>}
      {err && <div className="sp-err" role="alert">{err}</div>}

      {tab === 'overview' && <SalesHome d={d} pending={pending} setTab={setTab} open={setOpenId} />}
      {tab === 'pipeline' && <Pipeline leads={leads} pending={pending} act={act} reload={() => load()} open={setOpenId} setTab={setTab} />}
      {tab === 'schools' && <Schools leads={leads} busy={busy} act={act} reload={() => load()} options={options} setTab={setTab} open={setOpenId} exportCsv={() => exportCsv(leads)} />}
      {tab === 'talks' && <Talks leads={leads} calls={calls} leadName={leadName} options={options} busy={busy} act={act} setD={setD} />}
      {tab === 'plan' && <Plan slots={slots} leads={leads} act={act} reload={() => load()} />}
      {tab === 'airtime' && <Airtime airtime={airtime} specialist={specialist} options={options} busy={busy} act={act} setD={setD} setTab={setTab} />}
      {tab === 'earnings' && <Earnings leads={leads} stats={stats} partner={partner} open={setOpenId} />}
      {openId && leads.find((l) => l.id === openId) && (
        <LeadDrawer lead={leads.find((l) => l.id === openId)} calls={calls} options={options} specialistName={partner.name} pending={pending} busy={busy} act={act} reload={() => load()} setD={setD} onClose={() => setOpenId('')} />
      )}
      <GuideHost tab={tab} drawer={!!openId} email={partner.email} />
      {tab === 'settings' && <Settings specialist={specialist} partner={partner} options={options} busy={busy} act={act} setD={setD} reload={() => load()} />}
    </div>
  );
}
