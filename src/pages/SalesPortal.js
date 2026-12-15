import React, { useState, useEffect, useCallback } from 'react';
import { Overview, Schools, Talks, Plan } from '../components/SalesTabs';
import { Airtime, Board, Settings } from '../components/SalesTabs2';
import { Ico, TOKEN_KEY, api } from '../components/salesShared';
import '../styles/admin.css';
import '../styles/sales.css';
import logo from '../assets/elite-scholars-logo.png';

export default function SalesPortal() {
  const [token, setToken] = useState(() => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; } });
  const [form, setForm] = useState({ email: '', password: '' });
  const [reg, setReg] = useState({ name: '', phone: '', email: '', password: '' });
  const [d, setD] = useState(null);
  const [tab, setTab] = useState('overview');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [blocked, setBlocked] = useState('');

  const out = useCallback((text) => { setToken(''); setD(null); try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ } if (text) setErr(text); }, []);
  const load = useCallback(async (tk = token) => {
    if (!tk) return;
    const r = await api('sales/me', { token: tk });
    if (r.status === 401) return out('Session expired. Please sign in again.');
    if (r.status === 403) { setBlocked(r.error || 'Your sales portal is not active.'); return; }
    if (r.success) { setBlocked(''); setD(r); }
  }, [token, out]);
  useEffect(() => { document.title = 'Sales specialist portal | EliteScholars'; load(); }, [load]);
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
    return (
      <div className="sp-login">
        <div className="sp-loginbox" style={{ maxWidth: 440 }}>
          <a href="/" className="sp-brand"><img src={logo} alt="" width="34" height="34" />EliteScholars</a>
          <span className="sp-pill">Sales specialist portal</span>
          <form onSubmit={signup} style={{ display: 'grid', gap: 10 }}>
            <h1>Create your account</h1>
            <p>Join the sales team. You get your own portal, your partner link and 30% recurring commission on every school, centre and student you bring. One account, one login.</p>
            <input required placeholder="Full name" autoComplete="name" value={reg.name} onChange={(e) => setReg({ ...reg, name: e.target.value })} />
            <input type="tel" required placeholder="Phone number" autoComplete="tel" inputMode="tel" value={reg.phone} onChange={(e) => setReg({ ...reg, phone: e.target.value })} />
            <input type="email" required placeholder="Email" autoComplete="email" value={reg.email} onChange={(e) => setReg({ ...reg, email: e.target.value })} />
            <input type="password" required minLength={8} placeholder="Password (at least 8 characters)" autoComplete="new-password" value={reg.password} onChange={(e) => setReg({ ...reg, password: e.target.value })} />
            <button type="submit" disabled={busy}>{busy ? 'Please wait...' : 'Sign up'}</button>
            <small>After signing up, our team switches your portal on and emails you.</small>
          </form>
          <hr style={{ border: 0, borderTop: '1px solid rgba(148,163,184,.25)', margin: '18px 0 14px' }} />
          <form onSubmit={login} style={{ display: 'grid', gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>Already have an account? Sign in</h2>
            <input type="email" required placeholder="Email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input type="password" required placeholder="Password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button type="submit" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
          </form>
          {err && <div className="sp-err" role="alert" style={{ marginTop: 12 }}>{err}</div>}
        </div>
      </div>
    );
  }
  if (blocked) {
    return (
      <div className="sp-login"><div className="sp-loginbox">
        <a href="/" className="sp-brand"><img src={logo} alt="" width="34" height="34" />EliteScholars</a>
        <h1>{/paused/i.test(blocked) ? 'Portal paused' : 'You are signed up'}</h1><p>{blocked}</p>
        <button type="button" onClick={() => { setBlocked(''); out(''); }}>Sign out</button>
      </div></div>
    );
  }
  if (!d) return <div className="sp-login"><div className="sp-loginbox"><p>Loading your portal...</p></div></div>;

  const { stats, specialist, partner, leads, calls, slots, airtime, events, links, partnerBoard, options } = d;
  const leadName = Object.fromEntries(leads.map((l) => [l.id, l.school_name]));
  const pct = Math.min(100, Math.round((stats.callsToday / Math.max(1, stats.target)) * 100));
  const tabs = [['overview', 'Overview', 'home'], ['schools', 'Schools', 'school'], ['talks', 'Conversations', 'chat'], ['plan', 'Call plan', 'clock'], ['airtime', 'Airtime', 'phone'], ['board', 'Partner board', 'users'], ['settings', 'Settings', 'cog']];

  return (
    <div className="sp-wrap">
      <header className="sp-hero">
        <div className="sp-hero-top">
          <div><small>Sales specialist</small><h1>{partner.name}</h1></div>
          <div className="sp-hero-actions">
            <button type="button" className="ghost" onClick={() => load()}>Refresh</button>
            <button type="button" className="ghost" onClick={() => out('')}>Sign out</button>
          </div>
        </div>
        <div className="sp-hero-grid">
          <div className="sp-ring-card">
            <div className="sp-ring" style={{ '--p': pct }}><b>{stats.callsToday}</b><span>of {stats.target}</span></div>
            <div><small>Today's conversations</small><p>{stats.callsToday >= stats.target ? 'Target reached. Well done.' : `${stats.target - stats.callsToday} more to reach your daily target.`}</p></div>
          </div>
          <div className="sp-linkcard">
            <small>Your partner link ({partner.rate}% recurring)</small>
            <div className="sp-linkrow"><span>{links.student}</span><button type="button" onClick={() => { try { navigator.clipboard.writeText(links.student); setMsg('Link copied.'); } catch { setMsg('Copy failed.'); } }}>Copy</button></div>
          </div>
        </div>
      </header>

      <nav className="sp-nav" aria-label="Portal sections">
        {tabs.map(([k, l, i]) => <button key={k} type="button" className={tab === k ? 'on' : ''} onClick={() => setTab(k)}><Ico n={i} size={16} />{l}</button>)}
      </nav>
      {msg && <div className="sp-ok" role="status">{msg}</div>}
      {err && <div className="sp-err" role="alert">{err}</div>}

      {tab === 'overview' && <Overview stats={stats} slots={slots} leads={leads} events={events} setTab={setTab} />}
      {tab === 'schools' && <Schools leads={leads} busy={busy} act={act} reload={() => load()} options={options} setTab={setTab} />}
      {tab === 'talks' && <Talks leads={leads} calls={calls} leadName={leadName} options={options} busy={busy} act={act} setD={setD} />}
      {tab === 'plan' && <Plan slots={slots} leads={leads} act={act} reload={() => load()} />}
      {tab === 'airtime' && <Airtime airtime={airtime} specialist={specialist} options={options} busy={busy} act={act} setD={setD} setTab={setTab} />}
      {tab === 'board' && <Board partnerBoard={partnerBoard} links={links} partner={partner} setMsg={setMsg} />}
      {tab === 'settings' && <Settings specialist={specialist} options={options} busy={busy} act={act} setD={setD} />}
    </div>
  );
}
