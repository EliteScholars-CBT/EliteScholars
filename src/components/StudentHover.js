import React, { useRef, useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { makeApi, fmtDT, ago } from './adminApi';

// Hover a student's name or email anywhere in admin to see everything about them.
// The card appears after a short pause, follows no clicks, and disappears as soon as the pointer leaves.
const cache = new Map(); // email -> { at, data }
const W = 330;
const money = (n) => `₦${Number(n || 0).toLocaleString('en-NG')}`;

function Row({ k, v }) { return <div className="sh-row"><span>{k}</span><b>{v}</b></div>; }

export default function StudentHover({ email, token, children, as: Tag = 'span' }) {
  const api = useMemo(() => makeApi(token, () => {}), [token]);
  const ref = useRef(null);
  const timer = useRef(null);
  const [pos, setPos] = useState(null);
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => () => clearTimeout(timer.current), []);
  const isM = !!email && email.startsWith('merchant:');
  if (!email) return <Tag>{children}</Tag>;

  const show = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const left = Math.max(8, Math.min(r.left, window.innerWidth - W - 8));
      const below = r.bottom + 8;
      const top = below + 360 > window.innerHeight && r.top > 380 ? Math.max(8, r.top - 8) : below;
      setPos({ left, top, up: top < r.top });
      const hit = cache.get(email);
      if (hit && Date.now() - hit.at < 60000) { setD(hit.data); setErr(''); return; }
      setD(null); setErr('');
      (isM ? api('activity', { query: { merchant: email.slice(9) } }) : api('student', { query: { email } })).then((r2) => { cache.set(email, { at: Date.now(), data: r2 }); setD(r2); }).catch((e) => setErr(e.message === 'auth' ? '' : (e.message || 'Could not load.')));
    }, 220);
  };
  const hide = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setPos(null), 60); };

  const s = d && d.student;
  const mm = isM && d && d.merchant;
  const card = pos && createPortal(
    <div className="sh-card" style={{ left: pos.left, top: pos.top, width: W, transform: pos.up ? 'translateY(-100%)' : 'none' }} role="tooltip">
      {err ? <p className="sh-note">{err}</p> : isM && d && !d.merchant ? <p className="sh-note">{d.error || 'Not found.'}</p> : mm ? (<>
        <div className="sh-head"><b>{mm.business_name || 'Merchant'}</b><small>{mm.owner_name ? `${mm.owner_name} · ` : ''}{mm.email}</small></div>
        <Row k="Status" v={mm.status || '—'} />
        <Row k="Category · phone" v={`${mm.category || '—'} · ${mm.phone || '—'}`} />
        <Row k="Commission" v={`${mm.commission_rate ?? '—'}%`} />
        <Row k="Listings" v={`${mm.listingCount} (${Object.entries(mm.listings || {}).map(([k, v]) => `${v} ${k}`).join(', ') || 'none'})`} />
        <Row k="Orders · sales" v={`${mm.orders} · ${money(mm.gross)}`} />
        <Row k="Earned (net)" v={money(mm.net)} />
        <Row k="Joined" v={fmtDT(mm.created_at)} />
        <Row k="Last login" v={mm.last_login ? `${fmtDT(mm.last_login)} (${ago(mm.last_login)})` : '—'} />
        {mm.recent && mm.recent.length > 0 && <div className="sh-recent"><span>Latest</span>{mm.recent.map((a, i) => <small key={i}>{ago(a.at)} · {a.text}</small>)}</div>}
      </>) : !s ? <p className="sh-note">Loading…</p> : (<>
        <div className="sh-head"><b>{s.name || s.username || s.email}</b><small>{s.username ? `@${s.username} · ` : ''}{s.email}</small></div>
        <Row k="Plan" v={s.premium ? `${s.plan} (to ${fmtDT(s.expiresAt)})` : 'Free'} />
        <Row k="Class · exams" v={`${s.type || '—'} · ${(s.exams || []).join(', ') || '—'}`} />
        <Row k="XP · level" v={`${Number(s.xp || 0).toLocaleString('en-NG')} · L${s.level}`} />
        <Row k="Streak (best)" v={`${s.streak} (${s.bestStreak})`} />
        <Row k="Quizzes · accuracy" v={`${s.quizzes} · ${s.accuracy === null || s.accuracy === undefined ? '—' : `${s.accuracy}%`}`} />
        <Row k="Challenges W / L" v={`${s.challengesWon} / ${s.challengesLost}`} />
        <Row k="Joined" v={fmtDT(s.joined)} />
        <Row k="Last seen" v={`${fmtDT(s.lastActive)} (${ago(s.lastActive)})`} />
        <Row k="Last login" v={fmtDT(s.lastLogin)} />
        {s.guardianEmail && <Row k="Parent email" v={s.guardianEmail} />}
        {d.squad && <Row k="Squad" v={d.squad.name} />}
        {d.referrer && <Row k="Referred by" v={d.referrer.name || d.referrer.code || 'Partner'} />}
        {d.payments && d.payments.length > 0 && <Row k="Payments" v={d.payments.length} />}
        {d.activity && d.activity.length > 0 && (
          <div className="sh-recent"><span>Latest</span>{d.activity.slice(0, 3).map((a, i) => <small key={i}>{ago(a.at)} · {a.text}</small>)}</div>
        )}
      </>)}
    </div>, document.body);

  return <Tag ref={ref} className="sh-trigger" onMouseEnter={show} onMouseLeave={hide} onBlur={hide}>{children}{card}</Tag>;
}
