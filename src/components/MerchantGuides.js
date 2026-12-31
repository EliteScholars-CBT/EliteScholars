import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import '../styles/guides.css';
import '../styles/merchant-guides.css';

// Step-by-step "how to" pop-ups for merchants, the same cards students get in the app: one at a time, never the first
// thing on screen, spaced out, and once a guide is acknowledged (Got it / close) it does not pop up again.
// A small help button keeps every guide readable later.
const SUPPORT_EMAIL = 'elitescholars.site@gmail.com';
const H = 3600000;
const DAY = 24 * H;

const ICONS = {
  home: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  box: 'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
  tag: 'M20 12l-8 8-9-9V3h8zM7.5 7.5h.01',
  truck: 'M1 6h13v10H1zM14 10h4l3 3v3h-7zM6 19a2 2 0 1 0 .01 0M17 19a2 2 0 1 0 .01 0',
  star: 'M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z',
  cash: 'M2 6h20v12H2zM12 9a3 3 0 1 0 .01 0M6 12h.01M18 12h.01',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  gear: 'M12 9a3 3 0 1 0 .01 0M19 12l2-1-2-4-2 1-1-1 1-2-4-2-1 2h-2L9 3 5 5l1 2-1 1-2-1-2 4 2 1v2l-2 1 2 4 2-1 1 1-1 2 4 2 1-2h2l1 2 4-2-1-2 1-1 2 1 2-4-2-1z',
  mega: 'M3 11v3a1 1 0 0 0 1 1h3l8 5V6L7 11H4a1 1 0 0 0-1 0zM19 8a5 5 0 0 1 0 8',
};
const Icon = ({ n }) => (
  <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#6D28D9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[n] || ICONS.home} /></svg>
);

export const MERCHANT_GUIDES = (rate) => [
  { id: 'welcome', tabs: ['overview'], icon: 'home', title: 'Your dashboard in one minute', steps: [
    'Overview shows what you can withdraw, what is waiting to be delivered and how your listings are doing.',
    'Use the tabs to move around: Listings, Inventory, Orders, Reviews, Payouts and Settings.',
    'The bell tells you when something needs you, such as an approved listing, a new order or a payout update.',
    `Elite Scholars keeps ${rate}% of each sale. The rest goes into your balance.`,
  ] },
  { id: 'listing', tabs: ['listings'], icon: 'tag', title: 'How to post a listing', steps: [
    'Press New listing and choose the type: digital product, service or physical item.',
    'Add a clear title, an honest description, a good photo and your price.',
    'Submit it. Elite Scholars reviews every listing before it goes live, and the status shows In review.',
    'Live means students can see and buy it. Needs changes means open it, fix what the note says and submit again.',
  ] },
  { id: 'ads', tabs: ['listings', 'analytics'], icon: 'mega', title: 'Get more students to see your listing', steps: [
    'Open Ads manager from the menu.',
    'Pick the listing you want to promote and set up the ad.',
    'Ads are reviewed before they run, and you pay per 1,000 views.',
    'Check Analytics later to see which listings get views and which turn into sales.',
  ] },
  { id: 'inventory', tabs: ['inventory'], icon: 'box', title: 'Keep your stock right', steps: [
    'Inventory lists your physical items and how many are left.',
    'Update the count whenever you restock so students never order what you do not have.',
    'Items with 3 or fewer left are marked as low, so you can restock in time.',
  ] },
  { id: 'orders', tabs: ['orders'], icon: 'truck', title: 'How to deliver an order', steps: [
    'Orders marked To deliver are paid and waiting for you.',
    'Open the order. For a physical item you can add a tracking number or the rider\'s phone, and a short message to the student.',
    'Use the stage buttons to keep the student updated as you go.',
    'Press Mark delivered when the student has received it. That is when the money moves into your available balance.',
  ] },
  { id: 'reviews', tabs: ['reviews'], icon: 'star', title: 'Reply to your reviews', steps: [
    'Students can rate and review what they bought from you.',
    'Reply to each review politely, even the bad ones. Other students read your replies.',
    'A reply appears under the review once you send it.',
  ] },
  { id: 'payouts', tabs: ['payouts'], icon: 'cash', title: 'How to get paid', steps: [
    'First save your bank details in Settings.',
    'Pending delivery money is released once you mark those orders delivered.',
    'When your available balance reaches the minimum shown on this page, press Request payout.',
    'We check the request and pay it to your bank account. You get a bell alert when it is sent.',
  ] },
  { id: 'analytics', tabs: ['analytics'], icon: 'chart', title: 'Read your analytics', steps: [
    'See what sells, when students buy and how your earnings are growing.',
    'A listing with many views but no sales usually needs a better photo, price or description.',
    `The figures are your earnings after Elite Scholars' ${rate}%.`,
  ] },
  { id: 'settings', tabs: ['settings'], icon: 'gear', title: 'Set up your profile and bank', steps: [
    'Keep your business name, phone and description up to date. Students see them.',
    'Add your bank name, account name and account number so we can pay you.',
    'Change your password here any time.',
  ] },
];

const key = (id) => `es_mguides_v1_${id || 'anon'}`;
const load = (id) => { try { return JSON.parse(localStorage.getItem(key(id)) || '{}'); } catch { return {}; } };
const save = (id, o) => { try { localStorage.setItem(key(id), JSON.stringify(o)); } catch { /* ignore */ } };

export default function MerchantGuides({ tab, merchantId, rate = 10 }) {
  const [guide, setGuide] = useState(null);
  const [manual, setManual] = useState(false);
  const shown = useRef(0);
  const lastAt = useRef(0);
  const start = useRef(Date.now());
  const timer = useRef(null);
  const all = MERCHANT_GUIDES(rate);
  const id = String(merchantId || '');

  useEffect(() => {
    if (!id) return;
    const st = load(id);
    if (!st.firstSeen) { st.firstSeen = Date.now(); save(id, st); }
  }, [id]);

  useEffect(() => {
    clearTimeout(timer.current);
    if (!id || guide) return undefined;
    const st = load(id);
    if (!st.firstSeen) return undefined;
    const now = Date.now();
    const early = now - st.firstSeen < 3 * DAY;
    if (shown.current >= (early ? 2 : 1)) return undefined;
    if (!early && st.nextAt && now < st.nextAt) return undefined;
    if (shown.current > 0 && now - lastAt.current < 2 * 60000) return undefined;
    const seen = st.seen || {};
    if (!all.some((g) => !seen[g.id] && g.tabs.includes(tab))) return undefined;
    const wait = Math.max(12000, 25000 - (now - start.current)); // not the first thing on screen
    timer.current = setTimeout(() => {
      const fresh = load(id);
      const next = all.find((g) => !(fresh.seen || {})[g.id] && g.tabs.includes(tab));
      if (!next) return;
      shown.current += 1; lastAt.current = Date.now();
      setManual(false); setGuide(next);
    }, wait);
    return () => clearTimeout(timer.current);
  }, [tab, id, guide]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (guide && !guide.tabs.includes(tab)) setGuide(null); }, [tab, guide]);

  const close = () => {
    if (!guide) return;
    if (!manual) {
      const st = load(id);
      const now = Date.now();
      st.seen = { ...(st.seen || {}), [guide.id]: now };
      st.nextAt = now + (2 + Math.random() * 4) * H;
      save(id, st);
    }
    setGuide(null);
  };
  const openHelp = () => { const g = all.find((x) => x.tabs.includes(tab)); if (g) { setManual(true); setGuide(g); } };

  return (
    <>
      <button type="button" className="mg-help" onClick={openHelp} aria-label="How this page works" title="How this page works">?</button>
      {guide && createPortal(
        <div className="gd-overlay" role="dialog" aria-modal="true" aria-label={guide.title} onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="gd-card">
            <button className="gd-x" onClick={close} aria-label="Close">&#10005;</button>
            <div className="gd-emoji" aria-hidden="true"><Icon n={guide.icon} /></div>
            <h3>{guide.title}</h3>
            <ol className="gd-steps">{guide.steps.map((s, i) => <li key={i}><b>{i + 1}</b><span>{s}</span></li>)}</ol>
            <div className="gd-help">Need help? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</div>
            <div className="gd-actions"><button className="gd-ok" onClick={close}>Got it</button></div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
