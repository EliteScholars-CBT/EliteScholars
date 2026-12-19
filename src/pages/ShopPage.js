// Public /shop and /shop/:slug — anyone can look at the books (3D preview, what is inside, a free
// sample chapter). Buying needs an account, so signed-out visitors are sent to sign in and brought
// straight back here to pay.
import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Book3D from '../components/Book3D';
import BookChapter from '../components/BookBlocks';
import { getSessionToken } from '../utils/sessionFetch';
import { ShopTabs, MarketStrip, OrdersStrip } from '../components/ShopMarket';
import '../styles/book.css';

const SUBJECT_COLORS = { english: '#0369A1', mathematics: '#1D4ED8', physics: '#B45309', chemistry: '#9A3412', biology: '#065F46', economics: '#7C3AED', government: '#3F6212', literature: '#831843', accounting: '#0F766E' };
const FALLBACK = ['#0369A1', '#B45309', '#065F46', '#7C3AED', '#831843', '#0F766E'];
const dot = (s, i) => SUBJECT_COLORS[String(s).toLowerCase()] || FALLBACK[i % FALLBACK.length];

function setMeta(title, desc) {
  try {
    document.title = title;
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
    m.content = desc;
  } catch { /* ignore */ }
}

const Check = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l4 4 10-10" /></svg>);

function TopBar() {
  return (
    <header className="shp-top">
      <Link to="/" className="shp-brand"><img src="/android-chrome-192x192.png" alt="" />Elite Scholars</Link>
      <nav className="shp-nav">
        <Link to="/shop" className="shp-link">Shop</Link>
        <Link to="/market" className="shp-link">Marketplace</Link>
        <Link to="/market/orders" className="shp-link">My orders</Link>
        <Link to="/app" className="shp-cta">Open the app</Link>
      </nav>
    </header>
  );
}

function useBooks() {
  const [items, setItems] = useState(null);
  useEffect(() => {
    let off = false;
    fetch('/api/data?route=site/shop&where=shop').then((r) => r.json()).then((j) => { if (!off) setItems((j && j.items) || []); }).catch(() => { if (!off) setItems([]); });
    return () => { off = true; };
  }, []);
  return items;
}

function Sample({ item, onClose, onBuy }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    let off = false;
    fetch(`/api/data?route=library/sample&id=${encodeURIComponent(item.bookId)}`).then((r) => r.json()).then((j) => {
      if (off) return;
      if (j && j.success) setD(j); else setErr(((j && j.error) || 'The sample is not available yet.') + (j && j.detail ? ` (${j.detail}${j.at ? ' at ' + j.at : ''})` : ''));
    }).catch(() => { if (!off) setErr('Network problem. Try again.'); });
    return () => { off = true; };
  }, [item.bookId]);
  return (
    <div className="shp-modal" onClick={onClose}>
      <div className="shp-modal-in" onClick={(e) => e.stopPropagation()} onContextMenu={(e) => e.preventDefault()}>
        <div className="shp-modal-bar"><span>Free sample: {item.title}</span><button type="button" onClick={onClose}>Close</button></div>
        <div className="bkr-page" style={d ? { '--bk': d.part.color, '--bk-tint': d.part.tint, borderRadius: '0 0 12px 12px', userSelect: 'none', WebkitUserSelect: 'none' } : { borderRadius: '0 0 12px 12px' }}>
          {d ? <BookChapter chapter={d.chapter} number={d.chapter.n || 1} /> : <div style={{ textAlign: 'center', padding: '50px 0', color: '#8a7a66' }}>{err || 'Loading sample…'}</div>}
          {d && (
            <div className="shp-d-buy" style={{ marginTop: 24, justifyContent: 'space-between' }}>
              <div><b>Like what you see?</b><div className="shp-note">Get the full book and read it in the app.</div></div>
              {item.comingSoon ? <button type="button" className="shp-cta" onClick={onClose}>Close</button> : <button type="button" className="shp-cta" onClick={onBuy}>Buy for {item.price}</button>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Detail({ item }) {
  const nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [sample, setSample] = useState(false);

  const buy = useCallback(async () => {
    if (busy) return;
    setErr('');
    if (!getSessionToken()) {
      try { sessionStorage.setItem('es_next', `/shop/${item.slug}?buy=1`); } catch { /* ignore */ }
      nav('/app?src=shop');
      return;
    }
    setBusy(true);
    try {
      const r = await fetch('/api/payment/initiate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ item: item.id }) }).then((x) => x.json());
      if (r && r.owned) { nav(`/read/${r.bookId || item.bookId}`); return; }
      if (r && r.success && r.paymentLink) { window.location.href = r.paymentLink; return; }
      if (r && r.code === 'AUTH') {
        // Session expired. Send them to sign in once; if we were just sent back, do not loop.
        let recent = false;
        try { recent = Date.now() - Number(sessionStorage.getItem('es_next_t') || 0) < 90000; sessionStorage.setItem('es_next_t', String(Date.now())); sessionStorage.setItem('es_next', `/shop/${item.slug}?buy=1`); } catch { /* ignore */ }
        if (recent) { try { sessionStorage.removeItem('es_next'); } catch { /* ignore */ } setErr('Your sign-in has expired. Open the app, sign out, sign in again, then come back here to pay.'); setBusy(false); return; }
        nav('/app?src=shop'); return;
      }
      setErr((r && r.error) || 'Could not start the payment. Please try again.');
    } catch { setErr('Network problem. Check your connection and try again.'); }
    setBusy(false);
  }, [busy, item, nav]);

  // Came back from signing in with ?buy=1: go straight to payment.
  useEffect(() => {
    if (sp.get('buy') === '1' && getSessionToken()) { setSp({}, { replace: true }); buy(); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { setMeta(`${item.title} | Elite Scholars`, item.tagline || item.description); }, [item]);

  return (
    <div className="shp-detail">
      <div className="shp-stage shp-d-stage">
        <Book3D book={item} size={Math.min(250, Math.max(190, (typeof window !== 'undefined' ? window.innerWidth : 360) - 150))} />
      </div>
      <div className="shp-d-wrap">
        <div>
          {item.badge && <span className="shp-badge">{item.badge}</span>}
          <h1 className="shp-d-title">{item.title}</h1>
          <p className="shp-d-tag">{item.tagline}</p>
          <div className="shp-d-buy">
            <div className="shp-price">{item.comingSoon ? 'Coming soon' : item.price}</div>
            {!item.comingSoon && <button type="button" className="shp-cta" disabled={busy} onClick={buy}>{busy ? 'Opening payment…' : 'Buy now'}</button>}
            <button type="button" className="shp-ghost" onClick={() => setSample(true)}>Read a free sample</button>
            {err && <div className="shp-err">{err}</div>}
            {item.comingSoon && <div className="shp-note">We are finishing this book. The first chapter is free to read now, and the full book goes on sale very soon.</div>}
            {!item.comingSoon && <div className="shp-note">One payment, yours for good. Pay securely with Flutterwave (card, bank transfer or USSD). You read it inside the Elite Scholars app, signed in to your account.</div>}
          </div>
        </div>

        <div className="shp-block">
          <h2>About this book</h2>
          <p>{item.description}</p>
        </div>

        <div className="shp-block">
          <h2>What is inside</h2>
          <div className="shp-chips">
            {(item.subjects || []).map((s, i) => <span key={s} className="shp-chip"><i style={{ background: dot(s, i) }} />{s}</span>)}
          </div>
        </div>

        <div className="shp-block">
          <h2>Why students like it</h2>
          <ul className="shp-feat">{(item.features || []).map((f) => <li key={f}><Check /><span>{f}</span></li>)}</ul>
        </div>

        <div className="shp-block shp-faq">
          <h2>Questions</h2>
          <details><summary>Can I download it or print it?</summary><p>No. Books are read inside the app only, and each page carries your email as a watermark. This protects the work of the people who write them, and keeps it fair for everyone who paid.</p></details>
          <details><summary>How do I open it after paying?</summary><p>You are taken straight to the book after payment, and we email you a link too. Any time later, open the Shop tab in the app, or go to elitescholars.site/read, and sign in with the same account.</p></details>
          <details><summary>Can I read it on my phone?</summary><p>Yes. It is designed for phones first and also works on tablets and laptops. You need an internet connection to open a chapter.</p></details>
          <details><summary>Something went wrong with my payment</summary><p>If you were charged and the book does not appear, email elitescholars.site@gmail.com with your payment reference and we will fix it quickly.</p></details>
        </div>
      </div>

      <div className="shp-sticky"><div className="shp-price">{item.comingSoon ? 'Coming soon' : item.price}</div>{item.comingSoon ? <button type="button" className="shp-cta" onClick={() => setSample(true)}>Read free sample</button> : <button type="button" className="shp-cta" disabled={busy} onClick={buy}>{busy ? 'Opening…' : 'Buy now'}</button>}</div>
      {sample && <Sample item={item} onClose={() => setSample(false)} onBuy={() => { setSample(false); buy(); }} />}
    </div>
  );
}

export default function ShopPage() {
  const { slug } = useParams();
  const items = useBooks();
  const books = (items || []).filter((i) => i.kind === 'book');

  useEffect(() => { if (!slug) setMeta('Elite Shop: books for JAMB, WAEC and more | Elite Scholars', 'Illustrated, in-depth revision books for Nigerian students. Preview them in 3D, read a free sample, and read them in the Elite Scholars app.'); }, [slug]);

  if (items === null) return (<div className="shp"><TopBar /><div className="shp-loading">Loading the shop…</div></div>);

  if (slug) {
    const item = books.find((b) => b.slug === slug);
    if (!item) {
      return (
        <div className="shp"><TopBar />
          <div className="shp-main" style={{ textAlign: 'center', paddingTop: 80 }}>
            <h1 className="shp-sec">That book is not in the shop</h1>
            <p style={{ color: '#6d5d4b' }}>It may have moved. Have a look at everything we have.</p>
            <Link to="/shop" className="shp-cta" style={{ background: '#4338ca', color: '#fff' }}>See the shop</Link>
          </div>
        </div>
      );
    }
    return (<div className="shp"><TopBar /><Detail item={item} /></div>);
  }

  return (
    <div className="shp">
      <TopBar />
      <div className="shp-stage">
        <div className="shp-hero">
          <div className="shp-kicker">The Elite Shop</div>
          <h1 className="shp-h1">Books that make revision stick</h1>
          <p className="shp-lead">Illustrated, in-depth and written for the exam. Look inside in 3D, read a free sample, then read the whole thing in the Elite Scholars app.</p>
        </div>
      </div>
      <main className="shp-main">
        <ShopTabs />
        <h2 className="shp-sec" id="shop-books">Books</h2>
        {books.length === 0 ? <p style={{ color: '#6d5d4b' }}>New books are on the way. Check back soon.</p> : (
          <div className="shp-grid">
            {books.map((b) => (
              <Link key={b.id} to={`/shop/${b.slug}`} className="shp-card">
                <div className="shp-card-stage"><Book3D book={b} size={170} interactive={false} /></div>
                <div className="shp-card-body">
                  {b.badge && <span className="shp-badge">{b.badge}</span>}
                  <h3 className="shp-card-t">{b.title}</h3>
                  <p className="shp-card-d">{b.tagline}</p>
                  <div className="shp-card-f"><span className="shp-price">{b.comingSoon ? 'Coming soon' : b.price}</span><span className="shp-view">Look inside</span></div>
                </div>
              </Link>
            ))}
          </div>
        )}
        <MarketStrip />
        <OrdersStrip />
        <div className="shp-trust">
          <div><b>Read it in the app</b>Your books live in your Elite Scholars account, on any phone or laptop.</div>
          <div><b>Protected, fair for everyone</b>No downloads and no printing, so the authors' work stays theirs.</div>
          <div><b>Secure payment</b>Pay by card, bank transfer or USSD through Flutterwave.</div>
        </div>
      </main>
    </div>
  );
}
