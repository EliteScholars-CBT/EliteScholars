// Renders one chapter of a shop book (see api/_helpers/books + /tmp spec). Pure display: the text
// arrives as data from the server, never as HTML, apart from the trusted inline SVG figures.
import React, { useMemo, useState } from 'react';

// **bold**  //italic//  ^{sup}  _{sub}
let uid = 0;
export function inline(str) {
  const s = String(str == null ? '' : str);
  const out = [];
  let buf = '';
  let i = 0;
  const flush = () => { if (buf) { out.push(buf); buf = ''; } };
  while (i < s.length) {
    if (s.startsWith('**', i)) {
      const j = s.indexOf('**', i + 2);
      if (j > i + 2) { flush(); out.push(<strong key={`b${uid++}`}>{inline(s.slice(i + 2, j))}</strong>); i = j + 2; continue; }
    }
    if (s.startsWith('//', i) && s[i - 1] !== ':') {
      const j = s.indexOf('//', i + 2);
      if (j > i + 2) { flush(); out.push(<em key={`e${uid++}`}>{inline(s.slice(i + 2, j))}</em>); i = j + 2; continue; }
    }
    if ((s[i] === '^' || s[i] === '_') && s[i + 1] === '{') {
      const j = s.indexOf('}', i + 2);
      if (j > i + 2) {
        flush();
        const t = s.slice(i + 2, j);
        out.push(s[i] === '^' ? <sup key={`p${uid++}`}>{t}</sup> : <sub key={`s${uid++}`}>{t}</sub>);
        i = j + 1; continue;
      }
    }
    buf += s[i]; i += 1;
  }
  flush();
  return out;
}

const safeSvg = (svg) => String(svg || '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, '');

const ICONS = {
  tip: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />,
  trap: <path d="M12 3l9 16H3L12 3zM12 10v4M12 17v.01" />,
  jamb: <path d="M4 5h16v11H8l-4 4V5zM8 9h8M8 12h5" />,
  mnem: <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2zM9 21h6" />,
  check: <path d="M5 12l4 4 10-10" />,
};
const Ico = ({ name, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);

// Authors tend to write the right answer first, so every question's options are shuffled in a
// fixed, repeatable order (same shuffle for every reader). Options such as "all of the above"
// are left in place because their position matters.
const hashStr = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
function arrange(q) {
  if (!q || !Array.isArray(q.o) || q.o.length < 2) return q;
  if (q.o.some((t) => /\b(all|none) of (the above|these)\b|\bboth\b/i.test(String(t)))) return q;
  const o = q.o.map((t, k) => ({ t, k }));
  let s = hashStr(`${q.q}|${q.o[q.a]}`);
  for (let i = o.length - 1; i > 0; i -= 1) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = o[i]; o[i] = o[j]; o[j] = tmp;
  }
  return { ...q, o: o.map((x) => x.t), a: o.findIndex((x) => x.k === q.a) };
}

function Mcq({ items: raw }) {
  const items = useMemo(() => (raw || []).map(arrange), [raw]);
  const [picked, setPicked] = useState({});
  const done = Object.keys(picked).length;
  const right = items.filter((q, i) => picked[i] === q.a).length;
  return (
    <div className="bk-mcq">
      <div className="bk-mcq-head"><span>Check yourself</span>{done > 0 && <b>{right}/{items.length} correct</b>}</div>
      {items.map((q, i) => {
        const p = picked[i];
        const answered = p !== undefined;
        return (
          <div key={i} className="bk-q">
            <div className="bk-q-text"><span className="bk-q-n">{i + 1}</span><span>{inline(q.q)}</span></div>
            <div className="bk-opts">
              {q.o.map((o, k) => {
                let cls = 'bk-opt';
                if (answered && k === q.a) cls += ' ok';
                else if (answered && k === p) cls += ' bad';
                return (
                  <button type="button" key={k} className={cls} disabled={answered} onClick={() => setPicked((m) => ({ ...m, [i]: k }))}>
                    <span className="bk-opt-l">{'ABCD'[k]}</span><span>{inline(o)}</span>
                  </button>
                );
              })}
            </div>
            {answered && <div className={`bk-why ${p === q.a ? 'ok' : 'bad'}`}><b>{p === q.a ? 'Correct.' : `The answer is ${'ABCD'[q.a]}.`}</b> {inline(q.why)}</div>}
          </div>
        );
      })}
    </div>
  );
}

function Block({ b }) {
  switch (b.t) {
    case 'p': return <p className="bk-p">{inline(b.x)}</p>;
    case 'h': return <h3 className="bk-h">{inline(b.x)}</h3>;
    case 'kp':
      return (
        <div className="bk-kp">
          <div className="bk-kp-title">{inline(b.title || 'Key points')}</div>
          <ul>{b.items.map((it, i) => <li key={i}><span className="bk-tick"><Ico name="check" size={13} /></span><span>{inline(it)}</span></li>)}</ul>
        </div>
      );
    case 'def': return <div className="bk-def"><div className="bk-def-t">{inline(b.term)}</div><div>{inline(b.x)}</div></div>;
    case 'formula':
      return (
        <div className="bk-formula">
          <div className="bk-formula-l">{inline(b.label)}</div>
          <div className="bk-formula-f">{inline(b.f)}</div>
          {b.note && <div className="bk-formula-n">{inline(b.note)}</div>}
        </div>
      );
    case 'table':
      return (
        <div className="bk-table-wrap">
          <table className="bk-table">
            <thead><tr>{b.head.map((h, i) => <th key={i}>{inline(h)}</th>)}</tr></thead>
            <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k}>{inline(String(c))}</td>)}</tr>)}</tbody>
          </table>
          {b.cap && <div className="bk-cap">{inline(b.cap)}</div>}
        </div>
      );
    case 'steps':
      return (
        <div className="bk-steps">
          <div className="bk-steps-t">{inline(b.title || 'Steps')}</div>
          <ol>{b.items.map((it, i) => <li key={i}><span className="bk-step-n">{i + 1}</span><span>{inline(it)}</span></li>)}</ol>
        </div>
      );
    case 'ex':
      return (
        <div className="bk-ex">
          <div className="bk-ex-tag">Worked example</div>
          <div className="bk-ex-q">{inline(b.q)}</div>
          {b.steps && b.steps.length > 0 && <div className="bk-ex-steps">{b.steps.map((s, i) => <div key={i}>{inline(s)}</div>)}</div>}
          <div className="bk-ex-a"><span>Answer</span>{inline(b.a)}</div>
        </div>
      );
    case 'tip': case 'trap': case 'jamb': case 'mnem': {
      const label = { tip: 'Exam tip', trap: 'Watch out', jamb: 'How JAMB asks it', mnem: 'Remember it' }[b.t];
      return <div className={`bk-note bk-${b.t}`}><div className="bk-note-l"><Ico name={b.t} />{label}</div><div>{inline(b.x)}</div></div>;
    }
    case 'compare':
      return (
        <div className="bk-compare">
          {[b.left, b.right].map((s, i) => (
            <div key={i} className={`bk-side bk-side-${i}`}>
              <div className="bk-side-t">{inline(s.title)}</div>
              <ul>{s.items.map((it, k) => <li key={k}>{inline(it)}</li>)}</ul>
            </div>
          ))}
        </div>
      );
    case 'fig':
      return (
        <figure className="bk-fig">
          <div className="bk-fig-art" dangerouslySetInnerHTML={{ __html: safeSvg(b.svg) }} />
          <figcaption>{inline(b.cap)}</figcaption>
        </figure>
      );
    case 'recap':
      return <div className="bk-recap"><div className="bk-recap-t">In short</div><ul>{b.items.map((it, i) => <li key={i}>{inline(it)}</li>)}</ul></div>;
    case 'mcq': return <Mcq items={b.items} />;
    default: return null;
  }
}

export default function BookChapter({ chapter, number }) {
  return (
    <article className="bk-chapter">
      <header className="bk-opener">
        <div className="bk-opener-n">{String(number).padStart(2, '0')}</div>
        <div>
          <div className="bk-opener-k">Chapter {number}</div>
          <h2 className="bk-opener-t">{inline(chapter.title)}</h2>
          {chapter.goal && <p className="bk-opener-g">{inline(chapter.goal)}</p>}
        </div>
      </header>
      {chapter.hero && <div className="bk-hero" dangerouslySetInnerHTML={{ __html: safeSvg(chapter.hero) }} />}
      {chapter.blocks.map((b, i) => <Block key={i} b={b} />)}
    </article>
  );
}
