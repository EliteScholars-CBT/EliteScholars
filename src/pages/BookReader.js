// /read/:bookId — the in-app reader for paid shop books. Read-only on purpose: the text comes from
// the server only for accounts that bought the book, it is never offered as a download, copying and
// printing are switched off, and every page carries the reader's email as a faint watermark.
import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import BookChapter from '../components/BookBlocks';
import Book3D from '../components/Book3D';
import '../styles/book.css';

const api = (route, params = {}) => {
  const qs = new URLSearchParams({ route, ...params }).toString();
  return fetch(`/api/data?${qs}`).then(async (r) => { let j = null; try { j = await r.json(); } catch { /* ignore */ } return { status: r.status, j }; });
};
const readerEmail = () => { try { return (JSON.parse(localStorage.getItem('ep_user') || 'null') || {}).email || ''; } catch { return ''; } };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;');
const progKey = (id) => `es_bk_${id}`;

export default function BookReader() {
  const { bookId } = useParams();
  const [sp] = useSearchParams();
  const nav = useNavigate();
  const [state, setState] = useState('loading'); // loading | auth | error | ready
  const [errInfo, setErrInfo] = useState('');
  const [books, setBooks] = useState([]);
  const [partId, setPartId] = useState('');
  const [chIdx, setChIdx] = useState(0);
  const [partData, setPartData] = useState(null);
  const [partErr, setPartErr] = useState('');
  const [toc, setToc] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [fs, setFs] = useState(() => { try { return Number(localStorage.getItem('es_bk_fs')) || 17; } catch { return 17; } });
  const [paid, setPaid] = useState(sp.get('paid') === '1');
  const cache = useRef({});
  const scroller = useRef(null);
  const email = useMemo(readerEmail, []);

  const book = books.find((b) => b.id === bookId) || null;
  const part = book ? book.parts.find((p) => p.id === partId) || book.parts[0] : null;

  // ── load the owned books ──
  useEffect(() => {
    let off = false;
    api('library/list').then(({ status, j }) => {
      if (off) return;
      if (status === 401) { setState('auth'); return; }
      if (!j || !j.success) { setErrInfo(`${status}${j && (j.detail || j.error) ? ': ' + (j.detail || j.error) : ''}${j && j.at ? ' [' + j.at + ']' : ''}`); setState('error'); return; }
      setBooks(j.books || []);
      setState('ready');
    }).catch((e) => { if (!off) { setErrInfo(String((e && e.message) || 'network')); setState('error'); } });
    return () => { off = true; };
  }, []);

  // ── restore where they stopped ──
  useEffect(() => {
    if (!book) return;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(progKey(book.id)) || 'null'); } catch { /* ignore */ }
    const p = (saved && book.parts.find((x) => x.id === saved.part)) || book.parts[0];
    if (p) { setPartId(p.id); setChIdx(Math.min(saved && saved.part === p.id ? saved.ch || 0 : 0, p.chapters.length - 1)); }
  }, [book && book.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── load the part being read ──
  useEffect(() => {
    if (!book || !part) return;
    setPartErr('');
    const key = `${book.id}:${part.id}`;
    if (cache.current[key]) { setPartData(cache.current[key]); return; }
    setPartData(null);
    let off = false;
    api('library/book', { id: book.id, part: part.id }).then(({ status, j }) => {
      if (off) return;
      if (status === 401) { setState('auth'); return; }
      if (!j || !j.success) { setPartErr((j && j.error) || 'Could not open this part. Try again.'); return; }
      cache.current[key] = j.part;
      setPartData(j.part);
    }).catch(() => { if (!off) setPartErr('Network problem. Check your connection and try again.'); });
    return () => { off = true; };
  }, [book && book.id, part && part.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── remember position, scroll to top ──
  useEffect(() => {
    if (!book || !part) return;
    try { localStorage.setItem(progKey(book.id), JSON.stringify({ part: part.id, ch: chIdx })); } catch { /* ignore */ }
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [book, part, chIdx]);

  useEffect(() => { try { localStorage.setItem('es_bk_fs', String(fs)); } catch { /* ignore */ } }, [fs]);

  // ── keep the book read-only ──
  useEffect(() => {
    const stop = (e) => { e.preventDefault(); e.stopPropagation(); };
    const key = (e) => {
      const k = String(e.key || '').toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ['p', 's', 'c', 'x', 'a', 'u'].includes(k)) stop(e);
      if (k === 'printscreen') { try { navigator.clipboard && navigator.clipboard.writeText(''); } catch { /* ignore */ } }
    };
    const vis = () => setHidden(document.hidden);
    document.addEventListener('copy', stop); document.addEventListener('cut', stop);
    document.addEventListener('keydown', key, true);
    document.addEventListener('visibilitychange', vis);
    return () => { document.removeEventListener('copy', stop); document.removeEventListener('cut', stop); document.removeEventListener('keydown', key, true); document.removeEventListener('visibilitychange', vis); };
  }, []);

  const goto = useCallback((pid, idx) => { setPartId(pid); setChIdx(idx); setToc(false); }, []);

  const next = () => {
    if (!part) return;
    if (chIdx < part.chapters.length - 1) setChIdx(chIdx + 1);
    else { const i = book.parts.findIndex((p) => p.id === part.id); if (i < book.parts.length - 1) goto(book.parts[i + 1].id, 0); }
  };
  const prev = () => {
    if (!part) return;
    if (chIdx > 0) setChIdx(chIdx - 1);
    else { const i = book.parts.findIndex((p) => p.id === part.id); if (i > 0) { const pp = book.parts[i - 1]; goto(pp.id, pp.chapters.length - 1); } }
  };
  const back = () => { if (window.history.length > 1) nav(-1); else nav('/app'); };
  const signIn = () => { try { sessionStorage.setItem('es_next', `/read/${bookId || ''}`); } catch { /* ignore */ } nav('/app'); };

  const mark = useMemo(() => {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='210'><text x='160' y='105' text-anchor='middle' transform='rotate(-24 160 105)' font-family='Arial' font-size='15' font-weight='700' fill='rgba(70,45,20,0.085)'>${esc(email || 'Elite Scholars')}  ·  Elite Scholars</text></svg>`;
    return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
  }, [email]);

  const shell = (children) => (
    <div className={`bkr${hidden ? ' hidden' : ''}`} onContextMenu={(e) => e.preventDefault()} onDragStart={(e) => e.preventDefault()}>
      {children}
      <div className="bkr-shield">The book is hidden while this tab is in the background.</div>
    </div>
  );

  if (state === 'loading') return shell(<div className="bkr-state"><div>Opening your library…</div></div>);
  if (state === 'auth') return shell(<div className="bkr-state"><h2 style={{ margin: 0, fontFamily: 'Georgia,serif' }}>Sign in to read your books</h2><div style={{ opacity: 0.75, maxWidth: 360 }}>Use the same account you bought with. Your books are tied to it.</div><button type="button" onClick={signIn}>Sign in</button></div>);
  if (state === 'error') return shell(<div className="bkr-state"><div>We could not open your library. Check your connection.</div>{errInfo ? <div style={{ fontSize: 12, opacity: 0.6, marginTop: 6 }}>{errInfo}</div> : null}<button type="button" onClick={() => window.location.reload()}>Try again</button></div>);

  // ── library (no book chosen, or not owned) ──
  if (!book) {
    return shell(
      <>
        <div className="bkr-bar"><button type="button" onClick={back}>Back</button><div className="bkr-title">My library</div><span style={{ width: 38 }} /></div>
        <div className="bkr-lib">
          {books.length === 0 ? (
            <div className="bkr-state" style={{ minHeight: 300 }}>
              <div>{bookId ? 'You have not bought this book yet.' : 'You have no books yet.'}</div>
              <a href="/shop">Browse the shop</a>
            </div>
          ) : (
            <div className="bkr-lib-in">
              {books.map((b) => (
                <div className="bkr-lib-card" key={b.id}>
                  <Book3D book={b} size={170} interactive={false} />
                  <h3>{b.title}</h3>
                  <button type="button" onClick={() => nav(`/read/${b.id}`)}>Read</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </>
    );
  }

  if (!part || !part.chapters || !part.chapters.length) {
    return shell(<div className="bkr-state"><div>This book is still being finished. Please check back soon.</div><button type="button" onClick={back}>Back</button></div>);
  }
  const pos = part ? `${chIdx + 1} / ${part.chapters.length}` : '';
  const chapter = partData && partData.chapters[chIdx];
  const partIdx = part ? book.parts.findIndex((p) => p.id === part.id) : 0;
  const isFirst = partIdx === 0 && chIdx === 0;
  const isLast = part && partIdx === book.parts.length - 1 && chIdx === part.chapters.length - 1;
  const cssVars = part ? { '--bk': part.color, '--bk-tint': part.tint, '--c': part.color, '--bk-fs': `${fs}px` } : {};

  return shell(
    <>
      <div className="bkr-bar">
        <button type="button" onClick={back} aria-label="Back">Back</button>
        <div className="bkr-title">{book.title}</div>
        <span className="bkr-size">
          <button type="button" onClick={() => setFs((f) => Math.max(14, f - 1))} aria-label="Smaller text">A-</button>
          <button type="button" onClick={() => setFs((f) => Math.min(24, f + 1))} aria-label="Larger text">A+</button>
        </span>
        <button type="button" onClick={() => setToc(true)}>Contents</button>
      </div>
      {book.parts.length > 1 && (
        <div className="bkr-tabs">
          {book.parts.map((p) => (
            <button type="button" key={p.id} className={`bkr-tab${part && p.id === part.id ? ' on' : ''}`} style={{ '--c': p.color }} onClick={() => goto(p.id, 0)}>{p.subject}</button>
          ))}
        </div>
      )}
      <div className="bkr-scroll" ref={scroller}>
        {paid && (
          <div className="bkr-page" style={{ marginBottom: 14, padding: '14px 18px', background: '#e8f7ee', color: '#14532d' }}>
            <b>Payment received. Your book is ready.</b> Read it here any time. It stays linked to your account.
            <button type="button" onClick={() => setPaid(false)} style={{ marginLeft: 10, border: 0, background: 'transparent', color: 'inherit', fontWeight: 800, cursor: 'pointer' }}>Dismiss</button>
          </div>
        )}
        <div className="bkr-page" style={cssVars}>
          {chapter ? <BookChapter chapter={chapter} number={chIdx + 1} /> : partErr ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>{partErr}<br /><button type="button" onClick={() => setPartId((x) => x)} style={{ marginTop: 12 }}>Try again</button></div>
          ) : <div style={{ textAlign: 'center', padding: '60px 0', color: '#8a7a66' }}>Loading chapter…</div>}
          <div className="bkr-mark" style={{ backgroundImage: mark, backgroundSize: '320px 210px' }} />
        </div>
      </div>
      <div className="bkr-nav" style={cssVars}>
        <button type="button" onClick={prev} disabled={isFirst}>Previous</button>
        <div className="bkr-pos">{pos}</div>
        <button type="button" className="next" onClick={next} disabled={isLast}>Next</button>
      </div>

      {toc && (
        <div className="bkr-toc">
          <div className="bkr-toc-back" onClick={() => setToc(false)} />
          <div className="bkr-toc-panel">
            <div className="bkr-toc-h">Contents</div>
            {book.parts.map((p) => (
              <div key={p.id} style={{ '--c': p.color, '--t': p.tint }}>
                {book.parts.length > 1 && <div className="bkr-toc-part"><i />{p.subject}</div>}
                {p.chapters.map((c, i) => (
                  <button type="button" key={c.id} className={`bkr-toc-ch${part && p.id === part.id && i === chIdx ? ' on' : ''}`} onClick={() => goto(p.id, i)}>
                    <b>{i + 1}</b><span>{c.title}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
