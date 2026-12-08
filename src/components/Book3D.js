// A real-feeling 3D book (pure CSS transforms) that plays itself: drag to turn it, tap the cover to open it.
// Fore-edge tabs on the right-hand side show the subjects, inside the cover is a contents page.
import React, { useRef, useState, useEffect } from 'react';

const SUBJECT_COLORS = {
  english: '#0369A1', mathematics: '#1D4ED8', physics: '#B45309', chemistry: '#9A3412', biology: '#065F46',
  economics: '#7C3AED', government: '#3F6212', literature: '#831843', accounting: '#0F766E',
};
const FALLBACK = ['#0369A1', '#B45309', '#065F46', '#7C3AED', '#831843', '#0F766E', '#9A3412', '#1D4ED8'];
const colorFor = (name, i) => SUBJECT_COLORS[String(name).toLowerCase()] || FALLBACK[i % FALLBACK.length];
const codeFor = (name) => String(name).replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase();

function CoverArt({ motif, accent, from, to }) {
  if (motif === 'school') {
    return (
      <svg className="b3d-art" viewBox="0 0 240 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={from} /><stop offset="0.62" stopColor={to} /><stop offset="1" stopColor="#F59E0B" /></linearGradient>
        </defs>
        <rect width="240" height="340" fill="url(#sk)" />
        <circle cx="178" cy="150" r="40" fill={accent} opacity="0.95" />
        <circle cx="178" cy="150" r="58" fill={accent} opacity="0.18" />
        <g fill="#04281f" opacity="0.92">
          <rect x="0" y="236" width="240" height="104" />
          <rect x="14" y="196" width="34" height="48" /><rect x="52" y="178" width="26" height="66" />
          <rect x="82" y="206" width="40" height="38" /><rect x="128" y="188" width="30" height="56" />
          <rect x="162" y="210" width="36" height="34" /><rect x="202" y="190" width="24" height="54" />
          <path d="M96 236v-52h52v52z" fill="#06382c" /><path d="M90 184l32-26 32 26z" fill="#06382c" />
        </g>
        <g fill={accent} opacity="0.9">
          <rect x="108" y="200" width="8" height="10" /><rect x="124" y="200" width="8" height="10" />
          <rect x="108" y="218" width="8" height="10" /><rect x="124" y="218" width="8" height="10" />
          <rect x="20" y="206" width="6" height="8" /><rect x="32" y="206" width="6" height="8" /><rect x="58" y="190" width="6" height="8" /><rect x="132" y="198" width="6" height="8" />
        </g>
        <g fill="#fff" opacity="0.92" transform="translate(30 84) rotate(-14)">
          <path d="M0 8l46-4 18-8 4 2-12 9 10 12-4 2-14-9-48 2z" />
        </g>
        <path d="M0 262c40-10 80 8 120 0s80-12 120 0v78H0z" fill="#031f18" opacity="0.55" />
      </svg>
    );
  }
  return (
    <svg className="b3d-art" viewBox="0 0 240 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="jb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
        <radialGradient id="jg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={accent} stopOpacity="0.55" /><stop offset="1" stopColor={accent} stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="240" height="340" fill="url(#jb)" />
      <circle cx="120" cy="150" r="128" fill="url(#jg)" />
      <g stroke={accent} strokeOpacity="0.22" strokeWidth="1.2" fill="none">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => {
          const a = (k * Math.PI) / 6;
          return <line key={k} x1={120} y1={150} x2={120 + Math.cos(a) * 190} y2={150 + Math.sin(a) * 190} />;
        })}
        <circle cx="120" cy="150" r="52" /><circle cx="120" cy="150" r="84" />
      </g>
      <g transform="translate(120 150)">
        <path d="M-52 -4c18-12 36-12 52 4 16-16 34-16 52-4v48c-18-10-36-10-52 4-16-14-34-14-52-4z" fill="#fff" />
        <path d="M0 0v52" stroke={from} strokeWidth="3" />
        <path d="M-38 12h26M-38 24h26M-38 36h22M12 12h26M12 24h26M12 36h22" stroke={to} strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        <path d="M-30 -52l30-16 30 16-30 16z" fill={accent} />
        <path d="M-18 -42v14c0 6 36 6 36 0v-14" fill="none" stroke={accent} strokeWidth="5" />
        <path d="M30 -52v22" stroke={accent} strokeWidth="3" /><circle cx="30" cy="-28" r="4" fill={accent} />
      </g>
    </svg>
  );
}

// The book plays itself: it turns to show the fore-edge subject tabs, then the spine, opens, rests, and closes.
// Dragging or tapping pauses the show for a few seconds.
const SHOW = [
  { y: -30, x: 6, open: false, d: 1700 },
  { y: 52, x: 4, open: false, d: 2600 },
  { y: -68, x: 4, open: false, d: 2600 },
  { y: -16, x: 5, open: true, d: 4600 },
  { y: -30, x: 6, open: false, d: 2200 },
];
const SHOW_CARD = [
  { y: -30, x: 6, open: false, d: 1800 },
  { y: 40, x: 4, open: false, d: 2200 },
  { y: -26, x: 5, open: true, d: 2600 },
  { y: -30, x: 6, open: false, d: 1800 },
];

// Each book gets its own choreography (direction, order, pace, start delay) so a row of books never moves in step.
const hashOf = (str) => { let h = 7; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; };
const PACE = [1, 1.25, 0.85, 1.4];
function choreo(script, key) {
  const h = hashOf(String(key || 'book'));
  const flip = h % 2 ? -1 : 1;                 // turns left or right first
  const spin = script.map((st) => ({ ...st, y: flip === -1 ? -st.y - 60 : st.y, d: Math.round(st.d * PACE[(h >> 3) % PACE.length]) }));
  const rot = (h >> 5) % spin.length;          // starts at a different point in the show
  return { steps: spin.slice(rot).concat(spin.slice(0, rot)), delay: 300 + ((h >> 9) % 5) * 700 };
}

export default function Book3D({ book, size = 240, interactive = true, auto = true }) {
  const cover = book.cover || { from: '#1e1b4b', to: '#4338ca', accent: '#F5B82E', motif: 'jamb' };
  const subjects = book.subjects || [];
  const w = size, h = Math.round(size * 1.42), d = Math.round(size * 0.2);
  const [rot, setRot] = useState({ y: -30, x: 6 });
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const drag = useRef(null);
  const moved = useRef(false);
  const reduce = useRef(false);
  const pause = useRef(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => { try { reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* ignore */ } }, []);

  useEffect(() => {
    if (!auto || reduce.current) return undefined;
    const { steps: script, delay } = choreo(interactive ? SHOW : SHOW_CARD, book.bookId || book.id || book.title);
    let i = 0; let timer;
    const run = () => {
      if (Date.now() < pause.current) { timer = setTimeout(run, 800); return; }
      const st = script[i % script.length];
      setRot({ y: st.y, x: st.x }); setOpen(st.open);
      i += 1; timer = setTimeout(run, st.d);
    };
    timer = setTimeout(run, delay);
    return () => clearTimeout(timer);
  }, [auto, interactive, book.bookId, book.id, book.title]);

  const onDown = (e) => {
    if (!interactive) return;
    pause.current = Date.now() + 8000; setDragging(true);
    drag.current = { x: e.clientX, y: e.clientY, ry: rot.y, rx: rot.x };
    moved.current = false;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) { moved.current = true; setTouched(true); }
    setRot({ y: Math.max(-200, Math.min(80, drag.current.ry + dx * 0.55)), x: Math.max(-28, Math.min(28, drag.current.rx - dy * 0.25)) });
  };
  const onUp = () => { drag.current = null; setDragging(false); pause.current = Date.now() + 8000; };
  const toggle = () => {
    if (moved.current) return;
    pause.current = Date.now() + 8000;
    setTouched(true);
    setOpen((o) => {
      const next = !o;
      setRot((r) => ({ ...r, y: next ? -14 : -30 }));
      return next;
    });
  };

  const style = { '--w': `${w}px`, '--h': `${h}px`, '--d': `${d}px`, '--from': cover.from, '--to': cover.to, '--accent': cover.accent };
  const bandH = subjects.length ? 100 / subjects.length : 100;
  const ease = 'transform 1.5s cubic-bezier(0.45, 0.05, 0.25, 1)';

  return (
    <div className={`b3d${auto ? ' auto' : ''}${touched || reduce.current || auto ? ' touched' : ''}${interactive ? ' wide' : ''}${open ? ' is-open' : ''}`} style={style}>
      <div
        className="b3d-scene"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        role="img"
        aria-label={`${book.title}, 3D view of the book`}
      >
        <div className="b3d-sway">
          <div className="b3d-book" style={{ transform: `translateX(${open ? Math.round(w * (interactive ? 0.55 : 0.08)) : 0}px) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`, transition: dragging ? 'transform 0.1s linear' : auto ? ease : undefined }}>
            {/* back cover */}
            <div className="b3d-face b3d-back" />
            {/* spine */}
            <div className="b3d-face b3d-spine">
              <span className="b3d-spine-t">{book.title.replace(/: Study Guide$/, '')}</span>
              <span className="b3d-spine-m">ELITE SCHOLARS</span>
            </div>
            {/* fore-edge with subject tabs */}
            <div className="b3d-face b3d-edge">
              {subjects.map((s, i) => (
                <div key={s} className="b3d-tab" style={{ height: `${bandH}%`, background: colorFor(s, i) }} title={s}><span>{codeFor(s)}</span></div>
              ))}
            </div>
            <div className="b3d-face b3d-top" /><div className="b3d-face b3d-bottom" />
            {/* first page (visible when the cover is open) */}
            <div className="b3d-face b3d-page">
              <div className="b3d-page-in">
                <div className="b3d-page-k">Inside this book</div>
                <ul>
                  {subjects.map((s, i) => <li key={s}><i style={{ background: colorFor(s, i) }} />{s}</li>)}
                </ul>
                <div className="b3d-page-f">Illustrated &middot; In-depth &middot; Read in the app</div>
              </div>
            </div>
            {/* hinged front cover */}
            <div className="b3d-cover" style={{ transform: `translateZ(calc(var(--d) / 2)) rotateY(${open ? (interactive ? -168 : -62) : 0}deg)`, transition: auto ? ease : undefined }} onClick={toggle}>
              <div className="b3d-face b3d-front">
                <CoverArt {...cover} />
                <div className="b3d-front-in">
                  <div className="b3d-brand">ELITE SCHOLARS</div>
                  <div className="b3d-title">{book.coverTitle || book.title.replace(/: Study Guide$/, '')}</div>
                  <div className="b3d-sub">{book.coverSub || (book.tagline || '').split('.')[0]}</div>
                  <div className="b3d-foil" />
                </div>
                <div className="b3d-gloss" />
              </div>
              <div className="b3d-face b3d-inside" />
            </div>
          </div>
        </div>
        <div className="b3d-shadow" />
      </div>
    </div>
  );
}
