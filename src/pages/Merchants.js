// /merchants — landing page + sign up / sign in for marketplace sellers. After signing in they go to /merchants/dashboard.
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getToken, setToken, mcall } from '../utils/mkui';
import { MkIcon, GROUPS, ALL_CATEGORIES, groupOf } from '../utils/mkcats';
import '../styles/merchant.css';
import '../styles/market.css';

const FAQ = [
  ['Who can sell?', 'Shops, designers, writers, makers, resellers and student entrepreneurs who serve Nigerian students: clothes, gadgets, CV and document services, design work, study materials and more. If students would want it, it probably fits.'],
  ['What does it cost to join?', 'Nothing. There is no sign-up fee and no monthly fee. Elite Scholars keeps 10% of each sale and you keep 90%. You pay nothing when you do not sell.'],
  ['How are listings approved?', 'Every product or service is checked by our team before students see it. We look for clear descriptions, honest prices and content that is safe for students. Most listings are reviewed within a day, and if something needs fixing we tell you exactly what.'],
  ['How and when do I get paid?', 'Students pay Elite Scholars securely. Digital items move to your available balance immediately. Services and physical items move once you mark them delivered. Then request a payout to your bank account (minimum ₦2,000) and we pay you after a quick check.'],
  ['What if a student has a problem?', 'Students can rate every purchase and you can reply publicly. If an order goes wrong, our team steps in and can refund the student. Repeated problems can lead to a listing being removed.'],
  ['Can I sell physical items?', 'Yes. You handle delivery yourself using the student’s phone number and address, then mark the order delivered. Add your stock so we never oversell.'],
];

export default function Merchants() {
  const nav = useNavigate();
  const [mode, setMode] = useState('signup');
  const [form, setForm] = useState({ businessName: '', ownerName: '', email: '', phone: '', category: '', description: '', password: '', agree: false });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [open, setOpen] = useState(0);
  const formRef = useRef(null);
  const have = !!getToken();
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const goForm = (m) => { setMode(m); setTimeout(() => formRef.current && formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' }), 30); };

  useEffect(() => { try { document.title = 'Sell to students | Elite Scholars Marketplace'; } catch { /* ignore */ } }, []);

  async function submit(e) {
    e.preventDefault();
    setErr(''); setBusy(true);
    const r = mode === 'signup' ? await mcall('signup', { method: 'POST', body: form }) : await mcall('login', { method: 'POST', body: { email: form.email, password: form.password } });
    setBusy(false);
    if (r.success && r.token) { setToken(r.token); nav('/merchants/dashboard'); return; }
    setErr(r.error || 'Something went wrong. Please try again.');
  }

  return (
    <div className="mk">
      <div className="mk-wrap">
        <nav className="mk-nav">
          <a href="/" className="mk-brand"><img src="/android-chrome-192x192.png" alt="" width="34" height="34" />Elite<b>Scholars</b></a>
          <div className="mk-navlinks">
            <a className="mk-btn ghost sm" href="/market">Browse the marketplace</a>
            {have ? <button type="button" className="mk-btn sm" onClick={() => nav('/merchants/dashboard')}>Open dashboard</button> : <button type="button" className="mk-btn sm" onClick={() => goForm('login')}>Sign in</button>}
          </div>
        </nav>

        <header className="mkx-mhero">
          <div>
            <h1 className="rise">Sell your products and services to <em>students across Nigeria</em></h1>
            <p className="rise d1">Open a free shop, list what you offer and reach students already on Elite Scholars. We handle payments and trust. You keep 90% of every sale.</p>
            <div className="mk-cta rise d2">
              <button type="button" className="mk-btn" onClick={() => goForm('signup')}>Become a merchant</button>
              <button type="button" className="mk-btn ghost" onClick={() => goForm('login')}>I already have an account</button>
            </div>
            <ul className="mk-trust rise d3"><li>Free to join</li><li>Every listing reviewed</li><li>Paid to your bank</li><li>Full sales tracking</li></ul>
          </div>
          <div className="mkx-stage" aria-hidden="true">
            <div className="mkx-float s1"><MkIcon n="career" /><span>CVs & career</span></div>
            <div className="mkx-float s2"><MkIcon n="fashion" /><span>Fashion</span></div>
            <div className="mkx-float s3"><MkIcon n="creative" /><span>Design & print</span></div>
            <div className="mkx-float s4"><MkIcon n="tech" /><span>Gadgets</span></div>
            <div className="mkx-float s5"><MkIcon n="study" /><span>Study</span></div>
            <div className="mkx-float s6"><MkIcon n="campus" /><span>Campus</span></div>
          </div>
        </header>

        <div className="mkx-ticker" aria-hidden="true"><div className="mkx-ticker-in">{[...ALL_CATEGORIES, ...ALL_CATEGORIES].map((c, i) => <span key={i}><MkIcon n={groupOf(c).id} size={15} />{c}</span>)}</div></div>

        <section className="mk-sec">
          <h2>What you can sell</h2>
          <p className="mk-lead">Physical items, digital products and services. If students would want it, list it.</p>
          <div className="mkx-cover">
            {GROUPS.map((g) => (
              <div key={g.id} style={{ '--a': g.from, '--b': g.to }}>
                <div className="ic"><MkIcon n={g.id} size={24} /></div>
                <h3>{g.label}</h3><p>{g.tag}</p>
                <ul>{g.cats.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mk-sec">
          <h2>How it works</h2>
          <p className="mk-lead">From sign-up to your first payout in four simple steps.</p>
          <div className="mkx-flow">
            {[['Create your account', 'Sign up in a minute with your business details.'], ['List what you sell', 'Add photos, a clear price and exactly what the student gets.'], ['We review it', 'Our team checks every listing for quality and safety, usually within a day.'], ['Sell and get paid', 'Students pay securely. You deliver, track every order and withdraw to your bank.']].map(([t, d], i) => (
              <div key={t}><span className="n">{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>

        <section className="mk-sec" ref={formRef}>
          <form className="mk-form mk-card" onSubmit={submit} noValidate>
            <h2 style={{ marginTop: 0 }}>{mode === 'signup' ? 'Create your merchant account' : 'Welcome back'}</h2>
            <div className="mk-seg"><button type="button" className={mode === 'signup' ? 'on' : ''} onClick={() => setMode('signup')}>Sign up</button><button type="button" className={mode === 'login' ? 'on' : ''} onClick={() => setMode('login')}>Sign in</button></div>
            {err && <div className="mk-err" role="alert">{err}</div>}
            {mode === 'signup' && (<>
              <label className="mk-f">Business or brand name<input value={form.businessName} onChange={set('businessName')} maxLength={80} autoComplete="organization" /></label>
              <label className="mk-f">Your full name<input value={form.ownerName} onChange={set('ownerName')} maxLength={80} autoComplete="name" /></label>
            </>)}
            <label className="mk-f">Email<input type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
            {mode === 'signup' && (<>
              <label className="mk-f">Phone number<input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
              <label className="mk-f">What do you sell?
                <select value={form.category} onChange={set('category')}><option value="">Choose one</option>{ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label className="mk-f">About your business <small>Optional. A sentence or two.</small><textarea value={form.description} onChange={set('description')} maxLength={600} /></label>
            </>)}
            <label className="mk-f">Password<input type="password" value={form.password} onChange={set('password')} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} />{mode === 'signup' && <small>At least 8 characters.</small>}</label>
            {mode === 'signup' && <label className="mk-chk"><input type="checkbox" checked={form.agree} onChange={set('agree')} /><span>I agree that Elite Scholars keeps 10% of each sale, that every listing is reviewed before it goes live, and that I will deliver what I sell honestly.</span></label>}
            <button type="submit" className="mk-btn" style={{ width: '100%' }} disabled={busy}>{busy ? 'Please wait…' : mode === 'signup' ? 'Create my account' : 'Sign in'}</button>
          </form>
        </section>

        <section className="mk-sec">
          <h2>Questions merchants ask</h2>
          <div className="mk-faq">{FAQ.map(([q, a], i) => (<div key={q}><button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{q}<span>{open === i ? '−' : '+'}</span></button>{open === i && <p>{a}</p>}</div>))}</div>
        </section>
        <div className="mkx-cta2"><h2>Ready to open your shop?</h2><p>It is free, and you only pay when you sell.</p><button type="button" className="mk-btn" onClick={() => goForm('signup')}>Create my merchant account</button></div>
        <div className="mk-foot">© Elite Scholars · <a href="/terms">Terms</a> · <a href="/privacy">Privacy</a> · <a href="/contact">Contact</a></div>
      </div>
    </div>
  );
}
