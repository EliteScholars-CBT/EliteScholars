// A real-feeling 3D book (pure CSS transforms) that plays itself: drag to turn it, tap the cover to open it.
// Fore-edge tabs on the right-hand side show the subjects, inside the cover is a contents page.
import React, { useRef, useState, useEffect } from 'react';
import CoverArt from './CoverArt';

const SUBJECT_COLORS = {
  english: '#0369A1', mathematics: '#1D4ED8', physics: '#B45309', chemistry: '#9A3412', biology: '#065F46',
  economics: '#7C3AED', government: '#3F6212', literature: '#831843', accounting: '#0F766E',
};
const FALLBACK = ['#0369A1', '#B45309', '#065F46', '#7C3AED', '#831843', '#0F766E', '#9A3412', '#1D4ED8'];
const colorFor = (name, i) => SUBJECT_COLORS[String(name).toLowerCase()] || FALLBACK[i % FALLBACK.length];
const codeFor = (name) => String(name).replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase();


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
  { y: -30, x: 6, open: false, d: 1500 },
  { y: 40, x: 4, open: false, d: 1700 },
  { y: -8, x: 3, open: true, d: 7200 },
  { y: -30, x: 6, open: false, d: 1500 },
];

// What the open book shows (the cover flips open, then the pages inside change every moment or two).
const PEEK = {
  'jamb-key-points': { stats: [['13', 'subjects'], ['Picture', 'guides'], ['Exam', 'traps']], q: 'Which of these is a renewable source of energy?', opts: ['Coal', 'Solar power', 'Petroleum', 'Natural gas'], ans: 1 },
  'wounds-to-wings': { stats: [['11', 'chapters'], ['434', 'questions'], ['Picture', 'guides']], q: 'Who tells the story in Wounds to Wings?', opts: ['Ade', 'Uncle Deji', 'Jerry', 'Mr Nagoma'], ans: 0 },
};
const DEFAULT_PEEK = { stats: [['Every', 'topic'], ['Picture', 'guides'], ['Practice', 'questions']], q: 'Test yourself as you read', opts: ['Option A', 'Option B', 'Option C', 'Option D'], ans: 1 };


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
  const [slide, setSlide] = useState(0);
  const peek = PEEK[book.bookId || book.id] || PEEK[book.slug] || DEFAULT_PEEK;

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

  // While the book is open, the right-hand page changes every 1.6 seconds: contents, a picture guide, a practice question.
  useEffect(() => {
    if (!open) return undefined;
    setSlide(0);
    const t = setInterval(() => setSlide((n) => (n + 1) % 3), 1600);
    return () => clearInterval(t);
  }, [open]);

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
          <div className="b3d-book" style={{ transform: `translateX(${open ? Math.round(w * (interactive ? 0.55 : 0.27)) : 0}px) scale(${open && !interactive ? 0.74 : 1}) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`, transition: dragging ? 'transform 0.1s linear' : auto ? ease : undefined }}>
            {/* back cover */}
            <div className="b3d-face b3d-back" />
            {/* spine */}
            <div className="b3d-face b3d-spine">
              <span className="b3d-spine-t">{book.title.replace(/: Study Guide$/, '')}</span>
              <span className="b3d-spine-m">ELITE SCHOLARS</span>
            </div>
            {/* fore-edge: plain white page block (no coloured tabs) */}
            <div className="b3d-face b3d-edge">
            </div>
            <div className="b3d-face b3d-top" /><div className="b3d-face b3d-bottom" />
            {/* first page (visible when the cover is open) */}
            <div className="b3d-face b3d-page">
              <div className="b3d-page-in" key={slide}>
                {slide === 0 && (<>
                  <div className="b3d-page-k">Inside this book</div>
                  <ul>
                    {subjects.slice(0, 9).map((sub, i) => <li key={sub}><i style={{ background: colorFor(sub, i) }} />{sub}</li>)}
                    {subjects.length > 9 && <li className="b3d-more">+ {subjects.length - 9} more</li>}
                  </ul>
                  <div className="b3d-page-f">Illustrated &middot; In-depth &middot; Read in the app</div>
                </>)}
                {slide === 1 && (<>
                  <div className="b3d-page-k">Picture guide</div>
                  <svg className="b3d-mini" viewBox="0 0 120 150" aria-hidden="true">
                    <rect x="6" y="8" width="108" height="30" rx="6" fill="var(--from)" /><text x="60" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">Idea</text>
                    <path d="M60 38 V58" stroke="var(--to)" strokeWidth="3" /><path d="M54 54 L60 62 L66 54" fill="var(--to)" />
                    <rect x="6" y="62" width="108" height="30" rx="6" fill="var(--to)" /><text x="60" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">Worked example</text>
                    <path d="M60 92 V112" stroke="var(--accent)" strokeWidth="3" /><path d="M54 108 L60 116 L66 108" fill="var(--accent)" />
                    <rect x="6" y="116" width="108" height="30" rx="6" fill="var(--accent)" /><text x="60" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2b2118">Exam trap</text>
                  </svg>
                  <div className="b3d-page-f">Every topic comes with a diagram</div>
                </>)}
                {slide === 2 && (<>
                  <div className="b3d-page-k">Try one</div>
                  <div className="b3d-q">{peek.q}</div>
                  <div className="b3d-opts">
                    {peek.opts.map((o, i) => <span key={o} className={i === peek.ans ? 'ok' : ''}><b>{'ABCD'[i]}</b>{o}</span>)}
                  </div>
                  <div className="b3d-page-f">Practice questions with explained answers</div>
                </>)}
              </div>
            </div>
            {/* hinged front cover */}
            <div className="b3d-cover" style={{ transform: `translateZ(calc(var(--d) / 2)) rotateY(${open ? (interactive ? -168 : -140) : 0}deg)`, transition: auto ? ease : undefined }} onClick={toggle}>
              <div className="b3d-face b3d-front">
                <CoverArt {...cover} />
                {cover.motif !== 'wounds' && <div className="b3d-front-in">
                  <div className="b3d-brand">ELITE SCHOLARS</div>
                  <div className="b3d-title">{book.coverTitle || book.title.replace(/: Study Guide$/, '')}</div>
                  <div className="b3d-sub">{book.coverSub || (book.tagline || '').split('.')[0]}</div>
                  <div className="b3d-foil" />
                </div>}
                <div className="b3d-gloss" />
              </div>
              <div className="b3d-face b3d-inside">
                <div className="b3d-inside-in">
                  <div className="b3d-page-k">What you get</div>
                  {peek.stats.map(([a, b2]) => <div className="b3d-stat" key={a + b2}><b>{a}</b><span>{b2}</span></div>)}
                  <div className="b3d-inside-f">ELITE SCHOLARS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="b3d-shadow" />
      </div>
    </div>
  );
}
