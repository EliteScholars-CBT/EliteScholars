import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// One row of admin tabs that shows as many as FIT the screen; the rest go under "More".
// Analytics, Students and Activity are always shown. The remaining room is given to the tabs
// this person opens most (each visit adds 1 to a tab's score; every score is multiplied by 0.92 first,
// so recent habits count more). The tab that is open is always visible.
const PINNED = ['analytics', 'students', 'activity'];
const KEY = 'adm_tab_scores_v1';
const DECAY = 0.92;

function readScores() {
  try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch { return {}; }
}
function bump(id) {
  try {
    const o = readScores();
    Object.keys(o).forEach((k) => { o[k] = Math.round(o[k] * DECAY * 1000) / 1000; });
    o[id] = (o[id] || 0) + 1;
    localStorage.setItem(KEY, JSON.stringify(o));
  } catch { /* storage blocked: default order is used */ }
}

// Pure: which ids fit in `room` px. widths = {id: px}. Priority: pinned, open tab, then most used.
function choose(tabs, widths, scores, cur, room, gap) {
  const prio = [];
  PINNED.forEach((id) => { if (tabs.some((t) => t.id === id)) prio.push(id); });
  if (cur && !prio.includes(cur) && tabs.some((t) => t.id === cur)) prio.push(cur);
  tabs.map((t, i) => ({ id: t.id, i, s: scores[t.id] || 0 })).sort((a, b) => (b.s - a.s) || (a.i - b.i))
    .forEach((x) => { if (!prio.includes(x.id)) prio.push(x.id); });
  const keep = []; let used = 0;
  prio.forEach((id) => {
    const w = (widths[id] || 90) + (keep.length ? gap : 0);
    if (keep.length < PINNED.length + (cur ? 1 : 0) && PINNED.concat(cur).includes(id)) { keep.push(id); used += w; return; }
    if (used + w <= room) { keep.push(id); used += w; }
  });
  return keep;
}

export default function AdminTabBar({ tabs, cur, onPick, badgeOf }) {
  const wrap = useRef(null);
  const meas = useRef(null);
  const scores = useRef(readScores());
  const [shown, setShown] = useState(null); // null until measured: show the pinned three meanwhile
  const [open, setOpen] = useState(false);
  const last = useRef('');
  const key = tabs.map((t) => t.id).join('|');

  const layout = () => {
    const w = wrap.current; const m = meas.current;
    if (!w || !m) return;
    const widths = {};
    m.querySelectorAll('[data-id]').forEach((b) => { widths[b.getAttribute('data-id')] = b.offsetWidth; });
    const moreW = (m.querySelector('[data-more]') || { offsetWidth: 90 }).offsetWidth;
    const total = w.clientWidth;
    const GAP = 2; const CHROME = 14; const SP = 8;
    const all = tabs.reduce((a, t, i) => a + (widths[t.id] || 90) + (i ? GAP : 0), 0);
    let ids;
    if (all + CHROME <= total) ids = tabs.map((t) => t.id);
    else ids = choose(tabs, widths, scores.current, cur, total - moreW - SP - CHROME, GAP);
    setShown((prev) => (prev && prev.length === ids.length && prev.every((x, i) => x === ids[i]) ? prev : ids));
  };

  useLayoutEffect(() => {
    layout();
    let ro;
    if (typeof ResizeObserver !== 'undefined' && wrap.current) { ro = new ResizeObserver(layout); ro.observe(wrap.current); }
    window.addEventListener('resize', layout);
    return () => { if (ro) ro.disconnect(); window.removeEventListener('resize', layout); };
    /* eslint-disable-next-line */
  }, [key, cur]);

  // Count a visit when the open tab changes.
  useEffect(() => {
    if (!cur || last.current === cur) return;
    last.current = cur; bump(cur);
  }, [cur]);

  const ids = shown || tabs.filter((t) => PINNED.includes(t.id)).map((t) => t.id);
  const shownTabs = tabs.filter((t) => ids.includes(t.id));
  const hidden = tabs.filter((t) => !ids.includes(t.id));
  const hiddenN = hidden.reduce((a, t) => a + badgeOf(t), 0);

  const label = (t) => { const n = badgeOf(t); return <>{t.label}{n > 0 && <i className="adm-dot">{n > 9 ? '9+' : n}</i>}</>; };

  return (
    <div className="adm-tabbar" ref={wrap}>
      <div className="adm-tabs adm-maintabs" role="tablist">
        {shownTabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={cur === t.id} className={cur === t.id ? 'on' : ''} onClick={() => { setOpen(false); onPick(t); }}>{label(t)}</button>
        ))}
      </div>
      {hidden.length > 0 && (
        <div className="adm-more">
          <button type="button" className={'adm-more-btn' + (open ? ' open' : '')} aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen(!open)}>
            More ({hidden.length}){hiddenN > 0 && <i className="adm-dot">{hiddenN > 9 ? '9+' : hiddenN}</i>}
          </button>
          {open && <div className="adm-more-back" onClick={() => setOpen(false)} aria-hidden="true" />}
          {open && (
            <div className="adm-more-menu" role="menu">
              {hidden.map((t) => <button key={t.id} role="menuitem" onClick={() => { setOpen(false); onPick(t); }}>{label(t)}</button>)}
            </div>
          )}
        </div>
      )}
      {/* invisible copy used only to measure how wide each tab is */}
      <div className="adm-measure-wrap" aria-hidden="true"><div className="adm-tabs adm-maintabs adm-measure" ref={meas}>
        {tabs.map((t) => <button key={t.id} tabIndex={-1} data-id={t.id}>{label(t)}</button>)}
        <button className="adm-more-btn" tabIndex={-1} data-more="1">More ({Math.max(tabs.length, 10)})<i className="adm-dot">9+</i></button>
      </div></div>
    </div>
  );
}
