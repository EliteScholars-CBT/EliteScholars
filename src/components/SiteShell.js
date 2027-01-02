import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import logo from '../assets/elite-scholars-logo.png';
import { WA_CHANNEL } from '../utils/constants';
import '../styles/landing.css';
import '../styles/landing2.css';
import '../styles/sitepages.css';

// Shared frame for About / Privacy / Terms so they look like the landing page:
// same sticky nav, same footer, same type. No "back" button — the nav is enough.
export default function SiteShell({ eyebrow, title, intro, updated, wide, children }) {
  const navigate = useNavigate();
  const fromApp = !!useLocation().state?.fromApp;
  // Search-friendly page title + description (Google reads these for the results listing).
  useEffect(() => {
    const TITLES = {
      'About us': 'About EliteScholars | Free Exam Prep for Nigerian Students',
      'Contact us': 'Contact EliteScholars | Talk to Our Team',
      'For schools': 'EliteScholars for Schools | Class Dashboard, Assignments & Mock Exams',
      'For tutorial & JAMB centres': 'EliteScholars for Tutorial & JAMB Centres | Practice & Mock Exams',
    };
    const prevTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta ? meta.getAttribute('content') : null;
    document.title = TITLES[eyebrow] || `${title} | EliteScholars`;
    if (meta && intro) meta.setAttribute('content', intro);
    return () => { document.title = prevTitle; if (meta && prevDesc !== null) meta.setAttribute('content', prevDesc); };
  }, [eyebrow, title, intro]);
  useEffect(() => {
    const id = (window.location.hash || '').slice(1);
    if (!id) { window.scrollTo(0, 0); return; }
    const t = setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView(); }, 60);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="land sp">
      {fromApp && <button type="button" onClick={() => navigate('/app?src=settings')} style={{ position: 'sticky', top: 0, zIndex: 50, width: '100%', border: 0, padding: '12px 16px', background: '#5B21B6', color: '#fff', fontWeight: 800, fontSize: 15, textAlign: 'left', cursor: 'pointer' }}>← Back to the app</button>}
      <nav className="land-nav">
        <div className="land-nav-inner">
          <a className="land-brand" href="/">
            <img src={logo} alt="EliteScholars" className="land-brand-logo" />
            <span>EliteScholars</span>
          </a>
          <div className="land-nav-links">
            <a href="/#tour">Features</a>
            <a href="/#benefits">Benefits</a>
            <a href="/school">Schools</a>
            <a href="/centre">Tutorial centres</a>
            <a href="/blog/">Blog</a>
            <a href="/app/about">About</a>
            <a href="/contact">Contact</a>
          </div>
          <button className="land-nav-cta" onClick={() => navigate('/app?src=page')}>Open App</button>
        </div>
      </nav>

      <header className="sp-hero">
        <div className="sp-hero-bg" aria-hidden="true">
          <i className="blob b1" /><i className="blob b2" />
        </div>
        <div className="sp-hero-inner">
          {eyebrow && <span className="land-eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
          {updated && <small>Last updated: {updated}</small>}
        </div>
      </header>

      <main className={`sp-main${wide ? ' sp-wide' : ''}`}>{children}</main>

      <footer className="land-footer">
        <div className="land-footer-inner">
          <a className="land-brand" href="/">
            <img src={logo} alt="EliteScholars" className="land-brand-logo" />
            <span>EliteScholars</span>
          </a>
          <div className="land-footer-links">
            <a href="/school">For schools</a>
            <a href="/centre">For tutorial centres</a>
            <a href="/blog/">Blog</a>
            <a href="/app/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/app/terms">Terms</a>
            <a href="/app/privacy">Privacy</a>
            <a href="/partner">Become a partner</a>
            <a href={WA_CHANNEL} target="_blank" rel="noreferrer">WhatsApp Channel</a>
          </div>
          <div className="land-footer-copy">© {new Date().getFullYear()} EliteScholars. Not affiliated with JAMB, WAEC or NECO.</div>
        </div>
      </footer>
    </div>
  );
}
