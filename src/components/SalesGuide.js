import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Ico } from './salesShared';
import '../styles/sales-guide.css';

// Step-by-step "how to" guides for the sales specialist portal, in the same spirit as the guides students get in the app:
// each one appears once, the first time that part of the portal is opened, and can be read again from the Guides button.
const SUPPORT_EMAIL = 'elitescholars.site@gmail.com';

export const GUIDES = [
  { id: 'start', tab: 'overview', icon: 'home', title: 'Your portal in one minute', steps: [
    'Overview shows today\'s conversations against your daily target, the schools that need a follow-up, and your next call times.',
    'Pipeline is a board of your schools by stage. Schools sheet is your full list. Conversations is where you record every call or chat.',
    'Earnings shows your commission on schools you win. Airtime is where you ask for call credit.',
    'Start with the Getting started list on Overview. Tick every item and you know the whole portal.',
  ] },
  { id: 'schools', tab: 'schools', icon: 'school', title: 'Add and manage your schools', steps: [
    'Press Add row and type the school name, contact person, phone, city and number of students.',
    'Have a list in Excel? Copy the rows, press Paste from Excel, paste them in and press Import rows.',
    'Changes are only kept when you press Save, so save before you leave the page.',
    'Tap the school icon at the end of a row to open that school\'s profile with call, WhatsApp, notes and history.',
    'Export CSV downloads your whole list as a backup.',
  ] },
  { id: 'profile', tab: 'profile', icon: 'school', title: 'Working a school from its profile', steps: [
    'Call opens your phone dialler. WhatsApp opens a chat with the school\'s number.',
    'Tap a stage (New, Contacted, Interested, Demo, Negotiating, Won, Lost) to say where the school is.',
    'Log conversation: choose how you spoke, what happened, the next step and the date to follow up. The stage updates for you.',
    'Message templates give you ready-to-send WhatsApp messages with the school and contact name filled in.',
    'Timeline lists every conversation you have had with this school.',
  ] },
  { id: 'pipeline', tab: 'pipeline', icon: 'target', title: 'How the pipeline works', steps: [
    'Each column is a stage. Each card is a school. Tap a card to open it.',
    'Use the dropdown on a card to move a school to its next stage.',
    'A red card means its follow-up date has passed. "Quiet 7d+" means you have not contacted that school for over a week.',
    'When you move a school to Won you are asked what the school pays us. You can skip it and add it later.',
    'Lost schools and no-answer schools sit under "Show lost and no answer" so the board stays clean.',
  ] },
  { id: 'talks', tab: 'talks', icon: 'chat', title: 'Record every conversation', steps: [
    'Choose the school, how you spoke (call, WhatsApp, visit, email or SMS) and the result.',
    'Write what was said. For WhatsApp, paste the important messages.',
    'Add the next step and the date to follow up. That school then shows in your Follow up list when it is due.',
    'Recording honestly matters: the team sees your activity and uses it to schedule your calls.',
  ] },
  { id: 'plan', tab: 'plan', icon: 'clock', title: 'Your call plan', steps: [
    'Call times from the team appear here with the school and the time to call.',
    'Tick a call time when you have done it.',
    'Below it are your follow-ups: schools you promised to contact again, with the date.',
  ] },
  { id: 'airtime', tab: 'airtime', icon: 'phone', title: 'How to get airtime', steps: [
    'First add the phone number and network that should receive airtime in Settings. Airtime is only sent to that number.',
    'Request an amount between the minimum and maximum shown and say what it is for.',
    'You can have one request waiting at a time. The team approves it and sends it, and you get an email.',
  ] },
  { id: 'earnings', tab: 'earnings', icon: 'trophy', title: 'How you earn', steps: [
    'When a school agrees to join, mark it Won and enter what the school pays us.',
    'Your commission is your rate (shown at the top of the portal) times that amount. It starts as Awaiting approval.',
    'The Elite Scholars team approves it, then pays it into the bank account saved in Settings, so add your bank details first. You get an email when it is paid.',
    'Once a commission is approved you cannot change the amount, so enter it carefully.',
  ] },
  { id: 'settings', tab: 'settings', icon: 'cog', title: 'Complete your profile', steps: [
    'Enter the phone number that should receive airtime and choose its network.',
    'Set your daily conversation target. The ring at the top of the portal tracks it.',
    'Keep the number correct: airtime is only sent to the number saved here.',
    'Under Bank details, add the Nigerian bank account where your commission should be paid. Only the last four digits are shown back to you.',
  ] },
];

const key = (email) => `es_sales_guides_v1_${email || 'anon'}`;
const load = (email) => { try { return JSON.parse(localStorage.getItem(key(email)) || '{}'); } catch { return {}; } };
const save = (email, o) => { try { localStorage.setItem(key(email), JSON.stringify(o)); } catch { /* ignore */ } };

function GuideCard({ guide, onClose }) {
  useEffect(() => { const h = (e) => { if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, [onClose]);
  return createPortal(
    <div className="sg-overlay" role="dialog" aria-modal="true" aria-label={guide.title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sg-card">
        <button type="button" className="sg-x" onClick={onClose} aria-label="Close">&times;</button>
        <div className="sg-ico"><Ico n={guide.icon} size={28} /></div>
        <h3>{guide.title}</h3>
        <ol className="sg-steps">{guide.steps.map((s, i) => <li key={i}><b>{i + 1}</b><span>{s}</span></li>)}</ol>
        <p className="sg-help">Need help? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
        <button type="button" className="sg-ok" onClick={onClose}>Got it</button>
      </div>
    </div>,
    document.body,
  );
}

// Shows the guide for the part of the portal being opened, once. `drawer` is true while a school profile is open.
export function GuideHost({ tab, drawer, email }) {
  const [guide, setGuide] = useState(null);
  const timer = useRef(null);
  const want = drawer ? 'profile' : tab;

  useEffect(() => {
    clearTimeout(timer.current);
    if (!email || guide) return undefined;
    const g = GUIDES.find((x) => x.tab === want);
    if (!g) return undefined;
    if ((load(email).seen || {})[g.id]) return undefined;
    timer.current = setTimeout(() => setGuide(g), drawer ? 900 : 2200);
    return () => clearTimeout(timer.current);
  }, [want, drawer, email, guide]);

  // moving elsewhere hides the guide without counting it as read
  useEffect(() => { if (guide && guide.tab !== want) setGuide(null); }, [want, guide]);

  const close = () => {
    if (!guide) return;
    const st = load(email);
    st.seen = { ...(st.seen || {}), [guide.id]: Date.now() };
    save(email, st);
    setGuide(null);
  };
  return guide ? <GuideCard guide={guide} onClose={close} /> : null;
}

// The Guides button in the header: every guide, to read again at any time.
export function GuideMenu({ email, onGo }) {
  const [open, setOpen] = useState(false);
  const [one, setOne] = useState(null);
  const seen = (load(email).seen) || {};
  return (
    <>
      <button type="button" className="ghost" onClick={() => setOpen(true)}>Guides</button>
      {open && !one && createPortal(
        <div className="sg-overlay" role="dialog" aria-modal="true" aria-label="Guides" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="sg-card">
            <button type="button" className="sg-x" onClick={() => setOpen(false)} aria-label="Close">&times;</button>
            <h3>Guides</h3>
            <p className="sg-sub">Short how-tos for every part of the portal.</p>
            <div className="sg-list">
              {GUIDES.map((g) => (
                <button type="button" key={g.id} onClick={() => { setOne(g); }}>
                  <span className="sg-li"><Ico n={g.icon} size={18} /></span>
                  <span>{g.title}</span>
                  {!seen[g.id] && <i>New</i>}
                </button>
              ))}
            </div>
          </div>
        </div>,
        document.body,
      )}
      {one && <GuideCard guide={one} onClose={() => { const st = load(email); st.seen = { ...(st.seen || {}), [one.id]: Date.now() }; save(email, st); setOne(null); if (onGo && one.tab !== 'profile') onGo(one.tab); setOpen(false); }} />}
    </>
  );
}

// "Getting started": what a new specialist should do first, ticked off from what they have actually done.
export function Checklist({ specialist, partner, leads, calls, setTab }) {
  const items = [
    { k: 'profile', done: !!specialist.airtimePhone, label: 'Add your airtime number', tab: 'settings' },
    { k: 'bank', done: !!(partner && partner.bank && partner.bank.saved), label: 'Add your bank details to be paid', tab: 'settings' },
    { k: 'school', done: leads.length > 0, label: 'Add your first school', tab: 'schools' },
    { k: 'talk', done: calls.length > 0, label: 'Record your first conversation', tab: 'talks' },
    { k: 'move', done: leads.some((l) => l.status !== 'new'), label: 'Move a school along the pipeline', tab: 'pipeline' },
    { k: 'won', done: leads.some((l) => l.status === 'won' && Number(l.deal_value) > 0), label: 'Win a school and add its deal value', tab: 'earnings' },
  ];
  const n = items.filter((i) => i.done).length;
  if (n === items.length) return null;
  return (
    <div className="sp-card">
      <h2><Ico n="check" size={17} />Getting started <span className="sg-count">{n} of {items.length}</span></h2>
      <div className="sg-bar"><i style={{ width: `${(n / items.length) * 100}%` }} /></div>
      <div className="sg-todo">
        {items.map((i) => (
          <button type="button" key={i.k} className={i.done ? 'done' : ''} onClick={() => setTab(i.tab)}>
            <span className="sg-tick">{i.done ? <Ico n="check" size={13} /> : null}</span>{i.label}
          </button>
        ))}
      </div>
    </div>
  );
}
