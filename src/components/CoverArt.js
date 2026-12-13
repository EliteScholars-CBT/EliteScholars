// Cover artwork for the 3D books: the real novel cover, the JAMB Key Points illustration, and fallback art.
import React from 'react';
import novelCover from '../assets/novelCover';

// JAMB Key Points: a stack of the nine subject books under a graduation cap, with formulas floating around it.
function JambArt({ accent, from, to }) {
  const stack = [
    { y: 214, w: 150, c: '#0369A1', x: 45 }, { y: 194, w: 138, c: '#B45309', x: 54 }, { y: 174, w: 146, c: '#065F46', x: 47 },
    { y: 154, w: 132, c: '#7C3AED', x: 58 }, { y: 134, w: 140, c: '#9A3412', x: 52 },
  ];
  const chips = [
    { x: 8, y: 66, r: -9, t: 'x² + y²' }, { x: 174, y: 54, r: 8, t: 'F = ma' }, { x: 178, y: 92, r: -6, t: 'H₂O' },
  ];
  return (
    <svg className="b3d-art" viewBox="0 0 240 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="jk-bg" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
        <radialGradient id="jk-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={accent} stopOpacity="0.55" /><stop offset="1" stopColor={accent} stopOpacity="0" /></radialGradient>
        <linearGradient id="jk-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.55" /></linearGradient>
        <pattern id="jk-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth="1" /></pattern>
      </defs>
      <rect width="240" height="340" fill="url(#jk-bg)" />
      <rect width="240" height="340" fill="url(#jk-grid)" />
      <circle cx="120" cy="120" r="120" fill="url(#jk-glow)" />
      <g fill="none" stroke={accent} strokeOpacity="0.3" strokeWidth="1.2"><circle cx="120" cy="120" r="70" /><circle cx="120" cy="120" r="104" strokeDasharray="3 6" /></g>
      {chips.map((c) => (
        <g key={c.t} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}>
          <rect width="58" height="22" rx="11" fill="#fff" fillOpacity="0.14" stroke="#fff" strokeOpacity="0.3" />
          <text x="29" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Georgia, serif">{c.t}</text>
        </g>
      ))}
      <g transform="translate(0 -34)">
      {stack.map((b) => (
        <g key={b.y}>
          <rect x={b.x} y={b.y} width={b.w} height="18" rx="3" fill={b.c} />
          <rect x={b.x + 6} y={b.y + 4} width={b.w - 12} height="10" rx="2" fill="#fff" fillOpacity="0.9" />
          <rect x={b.x + 6} y={b.y + 4} width={b.w - 12} height="3" fill="#000" fillOpacity="0.08" />
          <rect x={b.x} y={b.y} width="8" height="18" rx="3" fill="#000" fillOpacity="0.22" />
          <rect x={b.x + b.w - 30} y={b.y + 2} width="22" height="3" rx="1.5" fill={accent} fillOpacity="0.9" />
        </g>
      ))}
      <g transform="translate(120 104)">
        <path d="M-52 4L0 -22 52 4 0 30z" fill={accent} />
        <path d="M-52 4L0 30 0 36 -52 10z" fill="#000" fillOpacity="0.18" />
        <path d="M-30 14v22c0 10 60 10 60 0V14L0 28z" fill="#fff" fillOpacity="0.92" />
        <path d="M-30 14L0 28 30 14" fill="none" stroke={accent} strokeWidth="1.5" />
        <path d="M50 6v34" stroke={accent} strokeWidth="2.5" /><circle cx="50" cy="42" r="4" fill={accent} />
      </g>
      </g>
      <rect y="170" width="240" height="170" fill="url(#jk-fade)" />
    </svg>
  );
}

export default function CoverArt({ motif, accent, from, to }) {
  if (motif === 'wounds') return <img className="b3d-art" src={novelCover} alt="" draggable={false} style={{ objectFit: 'cover' }} />;
  if (motif === 'jamb') return <JambArt accent={accent} from={from} to={to} />;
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
