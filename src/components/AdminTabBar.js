import { useEffect, useRef, useState } from 'react';

// Shows at most 7 admin tabs; the rest live under a "More" button.
// Which 7: the ones this person opens most. Every visit adds 1 to a tab's score
// and every score is multiplied by 0.92 first, so recent habits count more than old ones.
// Brand-new tabs start at 0 and keep their normal order until they are visited.
const MAX = 7;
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
  } catch { /* storage blocked: fall back to the default order */ }
}
function pickTop(tabs, scores, must) {
  const ranked = tabs.map((t, i) => ({ id: t.id, i, s: scores[t.id] || 0 }))
    .sort((a, b) => (b.s - a.s) || (a.i - b.i)).slice(0, MAX).map((x) => x.id);
  if (must && tabs.some((t) => t.id === must) && !ranked.includes(must)) ranked[MAX - 1] = must;
  return ranked;
}

export default function AdminTabBar({ tabs, cur, onPick, badgeOf }) {
  const key = tabs.map((t) => t.id).join('|');
  const [shown, setShown] = useState(() => pickTop(tabs, readScores(), cur));
  const [open, setOpen] = useState(false);
  const last = useRef('');

  // The set of tabs can change after sign-in (permissions load): recompute then.
  useEffect(() => { setShown(pickTop(tabs, readScores(), cur)); /* eslint-disable-next-line */ }, [key]);

  // Count a visit when the open tab changes. If it was hidden, swap it in for the least-used shown tab.
  useEffect(() => {
    if (!cur || last.current === cur) return;
    last.current = cur;
    bump(cur);
    setShown((prev) => {
      if (prev.includes(cur)) return prev;
      const sc = readScores();
      const out = prev.filter((id) => tabs.some((t) => t.id === id));
      if (out.length < MAX) return [...out, cur];
      let worst = -1; let ws = Infinity;
      out.forEach((id, i) => { const v = sc[id] || 0; if (id !== cur && v <= ws) { ws = v; worst = i; } });
      out[worst] = cur;
      return out;
    });
    /* eslint-disable-next-line */
  }, [cur]);

  const shownTabs = tabs.filter((t) => shown.includes(t.id));
  const hidden = tabs.filter((t) => !shown.includes(t.id));
  const hiddenN = hidden.reduce((a, t) => a + badgeOf(t), 0);

  const btn = (t) => {
    const n = badgeOf(t);
    return <button key={t.id} role="tab" aria-selected={cur === t.id} className={cur === t.id ? 'on' : ''} onClick={() => { setOpen(false); onPick(t); }}>{t.label}{n > 0 && <i className="adm-dot">{n > 9 ? '9+' : n}</i>}</button>;
  };

  return (
    <div className="adm-tabbar">
      <div className="adm-tabs adm-maintabs adm-scroll" role="tablist">{shownTabs.map(btn)}</div>
      {hidden.length > 0 && (
        <div className="adm-more">
          <button type="button" className={'adm-more-btn' + (open ? ' open' : '')} aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen(!open)}>
            More ({hidden.length}){hiddenN > 0 && <i className="adm-dot">{hiddenN > 9 ? '9+' : hiddenN}</i>}
          </button>
          {open && <div className="adm-more-back" onClick={() => setOpen(false)} aria-hidden="true" />}
          {open && (
            <div className="adm-more-menu" role="menu">
              {hidden.map((t) => {
                const n = badgeOf(t);
                return <button key={t.id} role="menuitem" onClick={() => { setOpen(false); onPick(t); }}>{t.label}{n > 0 && <i className="adm-dot">{n > 9 ? '9+' : n}</i>}</button>;
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
