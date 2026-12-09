// /merchants — landing page + sign up / sign in for marketplace sellers. After signing in they go to /merchants/dashboard.
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ic, naira, getToken, setToken, mcall } from '../utils/mkui';
import '../styles/merchant.css';

const FAQ = [
  ['Who can sell?', 'Tutors, authors, school-supply shops, exam-prep businesses, coaches and creators who serve Nigerian students. If students would benefit from it, it probably fits.'],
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
  const [price, setPrice] = useState(5000);
  const [sales, setSales] = useState(20);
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

  const you = Math.round(price * 0.9);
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

        <header className="mk-hero">
          <span className="mk-pill">Merchant programme</span>
          <h1>Sell your products and services to <em>students across Nigeria</em></h1>
          <p>Open a free merchant account, list what you offer and reach students already studying on Elite Scholars. We handle payments and trust. You keep 90% of every sale.</p>
          <div className="mk-cta">
            <button type="button" className="mk-btn" onClick={() => goForm('signup')}>Become a merchant</button>
            <button type="button" className="mk-btn ghost" onClick={() => goForm('login')}>I already have an account</button>
          </div>
          <ul className="mk-trust"><li>Free to join</li><li>Every listing reviewed</li><li>Paid to your bank</li><li>Full sales tracking</li></ul>
        </header>

        <section className="mk-sec">
          <h2>How it works</h2>
          <p className="mk-lead">From sign-up to your first payout in four simple steps.</p>
          <div className="mk-grid">
            {[['Create your account', 'Sign up in a minute with your business details.'], ['List what you sell', 'Add products, services or physical items with photos, a clear price and what the student gets.'], ['We review it', 'Our team checks every listing for quality and safety, usually within a day.'], ['Sell and get paid', 'Students pay securely. You deliver, track every order and withdraw to your bank.']].map(([t, d], i) => (
              <div className="mk-card" key={t}><div className="mk-step">{i + 1}</div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>

        <section className="mk-sec">
          <h2>What you can sell</h2>
          <div className="mk-grid">
            {[['book', 'Digital products', 'Notes, past questions, templates, courses and guides delivered instantly after payment.'], ['users', 'Services', 'Tutoring, coaching, essay help, registration assistance and more. Delivered by you, tracked by us.'], ['box', 'Physical items', 'Stationery, gadgets, uniforms and study materials. You deliver, we track the order.']].map(([ic, t, d]) => (
              <div className="mk-card" key={t}><div className="mk-ic"><Ic n={ic === 'book' ? 'list' : ic} size={22} /></div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>

        <section className="mk-sec">
          <h2>Built so you can see everything</h2>
          <div className="mk-grid">
            {[['chart', 'Live dashboard', 'Sales, views, conversion, repeat buyers and a daily revenue chart.'], ['star', 'Student feedback', 'Ratings and written reviews on every item, with the ability to reply.'], ['wallet', 'Clear wallet', 'Pending, available and paid-out money, and every fee shown on every order.'], ['shield', 'Trust built in', 'Reviewed listings, verified payments and refund protection for students.']].map(([ic, t, d]) => (
              <div className="mk-card" key={t}><div className="mk-ic"><Ic n={ic} size={22} /></div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>

        <section className="mk-sec">
          <h2>What you would earn</h2>
          <div className="mk-calc">
            <div>
              <label style={{ fontWeight: 700 }}>Price of your item: <b style={{ color: 'var(--gold)' }}>{naira(price)}</b>
                <input type="range" min="500" max="50000" step="500" value={price} onChange={(e) => setPrice(Number(e.target.value))} /></label>
              <label style={{ fontWeight: 700, display: 'block', marginTop: 14 }}>Sales per month: <b style={{ color: 'var(--gold)' }}>{sales}</b>
                <input type="range" min="1" max="200" value={sales} onChange={(e) => setSales(Number(e.target.value))} /></label>
              <small style={{ color: 'var(--mute)' }}>An example only. Real results depend on your product and audience.</small>
            </div>
            <div className="mk-split">
              <div><span>Student pays</span><b>{naira(price)}</b></div>
              <div><span>Elite Scholars (10%)</span><b>−{naira(price - you)}</b></div>
              <div className="you"><span>You keep per sale</span><strong>{naira(you)}</strong></div>
              <div><span>{sales} sales a month</span><b>{naira(you * sales)}</b></div>
            </div>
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
                <select value={form.category} onChange={set('category')}><option value="">Choose one</option>{['Books & notes', 'Past questions', 'Courses & lessons', 'Tutoring & coaching', 'Exam registration help', 'Stationery & gadgets', 'Uniforms & clothing', 'Food & snacks', 'Other'].map((c) => <option key={c}>{c}</option>)}</select></label>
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
        <div className="mk-foot">© Elite Scholars · <a href="/terms">Terms</a> · <a href="/privacy">Privacy</a> · <a href="/contact">Contact</a></div>
      </div>
    </div>
  );
}
