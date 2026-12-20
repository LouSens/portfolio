import React from 'react';

/* Pictures drawn for projects and awards that have no good photo. Solid simple shapes in the colours of the project
   cards. The subject sits on the left, because the round button covers the right end of the pill. */
const INK = 'var(--ink)', W = '#FFFFFF';
const BLUE = ['#C4DCE6', '#5E9BB5'], PEACH = ['#F4BB9D', '#DD7142'], GREEN = ['#BFDFC9', '#479A6E'], GOLD = ['#EFD9A0', '#D39B22'], LILAC = ['#D2CAE8', '#836DC0'];

const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
const Star = ({ x, y, r, fill }) => (
  <polygon fill={fill} stroke={fill} strokeWidth={r * 0.35} strokeLinejoin="round" points={Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, k = i % 2 ? r * 0.48 : r; return `${x + k * Math.cos(a)},${y + k * Math.sin(a)}`; }).join(' ')} />
);

const ART = {
  // Indonesian Legal RAG: search a pile of documents, land on one line
  legal: [LILAC[0], (
    <>
      <rect x="62" y="20" width="52" height="66" rx="8" fill={LILAC[1]} transform="rotate(14 88 53)" />
      <rect x="22" y="15" width="54" height="74" rx="8" fill={W} transform="rotate(-6 49 52)" />
      <g transform="rotate(-6 49 52)"><rect x="31" y="27" width="28" height="5" rx="2.5" fill={LILAC[1]} /><rect x="31" y="39" width="36" height="5" rx="2.5" fill={LILAC[0]} /><rect x="31" y="51" width="36" height="9" rx="4" fill={GOLD[0]} /><rect x="31" y="67" width="24" height="5" rx="2.5" fill={LILAC[0]} /></g>
      <g className="art-look"><path d="M78 66 L92 80" stroke={INK} strokeWidth="9" {...line} /><circle cx="67" cy="55" r="16" fill={W} fillOpacity="0.35" stroke={INK} strokeWidth="6.5" /></g>
    </>
  )],
  // dPickleBall: paddle, ball and its path over the net
  pickle: [GREEN[0], (
    <>
      <path d="M0 74 H200" stroke={W} strokeWidth="5" /><path d="M128 74 V48" stroke={W} strokeWidth="5" />
      <path d="M72 30 Q104 6 150 30" stroke={INK} strokeWidth="3.5" strokeDasharray="0.1 9" {...line} />
      <g className="art-swing"><g transform="rotate(-24 42 50)"><rect x="37" y="62" width="10" height="28" rx="5" fill={INK} /><rect x="22" y="10" width="40" height="56" rx="18" fill={PEACH[1]} /><rect x="28" y="16" width="28" height="44" rx="13" fill={PEACH[0]} /></g></g>
      <g className="art-ball"><circle cx="80" cy="36" r="13" fill={GOLD[0]} /><g fill={GOLD[1]}><circle cx="76" cy="31" r="2.2" /><circle cx="84" cy="32" r="2.2" /><circle cx="80" cy="38" r="2.2" /><circle cx="74" cy="41" r="2.2" /><circle cx="86" cy="42" r="2.2" /></g></g>
    </>
  )],
  // Gold forecast: bars of gold under a price line
  gold: [GOLD[0], (
    <>
      {[[16, 62], [60, 62], [38, 40]].map(([x, y], i) => (
        <g key={i}><path d={`M${x + 8} ${y} h28 l8 20 h-44 z`} fill={GOLD[1]} stroke={GOLD[1]} strokeWidth="4" strokeLinejoin="round" /><path d={`M${x + 12} ${y + 5} h16`} stroke={W} strokeOpacity="0.7" strokeWidth="4" {...line} /></g>
      ))}
      <path className="art-draw" pathLength="1" d="M12 34 L32 24 L48 29 L72 12 L96 24 L124 10 L160 22" stroke={INK} strokeWidth="5" {...line} />
    </>
  )],
  // Movie recommender: a fan of posters, one picked
  movie: [PEACH[0], (
    <>
      <g className="art-left"><rect x="20" y="22" width="38" height="54" rx="8" fill={BLUE[1]} transform="rotate(-14 39 49)" /></g>
      <g className="art-right"><rect x="66" y="22" width="38" height="54" rx="8" fill={GOLD[1]} transform="rotate(14 85 49)" /></g>
      <rect x="39" y="14" width="46" height="64" rx="9" fill={INK} />
      <path d="M55 31 L73 42 L55 53 Z" fill={W} stroke={W} strokeWidth="4" strokeLinejoin="round" />
      <Star x={53} y={66} r={4.4} fill={GOLD[0]} /><Star x={65} y={66} r={4.4} fill={GOLD[0]} /><Star x={77} y={66} r={4.4} fill={GOLD[0]} />
    </>
  )],
  // Dean's List: graduation cap
  cap: [BLUE[0], (
    <>
      <path d="M32 48 V68 Q54 84 78 68 V48 Z" fill={BLUE[1]} />
      <path d="M55 18 L104 42 L55 66 L6 42 Z" fill={INK} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M55 42 L94 50" stroke={GOLD[0]} strokeWidth="4.5" {...line} /><g className="art-tassel"><path d="M94 50 V68" stroke={GOLD[0]} strokeWidth="4.5" {...line} /><circle cx="94" cy="72" r="6" fill={GOLD[1]} /></g>
      <Star x={128} y={26} r={8} fill={W} />
    </>
  )],
  // International Quant Championship: market candles
  quant: [GREEN[0], (
    <>
      {[[22, 46, 26, GREEN[1]], [42, 34, 30, INK], [62, 40, 18, PEACH[1]], [82, 20, 34, GREEN[1]], [102, 14, 26, INK], [122, 26, 24, PEACH[1]], [142, 12, 30, GREEN[1]]].map(([x, y, h, c], i) => (
        <g key={x} className="art-rise" style={{ '--d': `${i * 45}ms` }}><path d={`M${x} ${y - 9} V${y + h + 9}`} stroke={c} strokeWidth="3.5" {...line} /><rect x={x - 7} y={y} width="14" height={h} rx="4.5" fill={c} /></g>
      ))}
    </>
  )],
  // Physics gold medal
  medal: [GOLD[0], (
    <>
      <g className="art-hang"><path d="M30 0 H52 L64 36 H46 Z" fill={BLUE[1]} /><path d="M80 0 H58 L46 36 H64 Z" fill={PEACH[1]} />
      <circle cx="55" cy="56" r="28" fill={GOLD[1]} /><circle cx="55" cy="56" r="21" fill="#F8EBC6" />
      <g stroke={INK} strokeWidth="3" fill="none"><ellipse cx="55" cy="56" rx="15" ry="5.6" transform="rotate(30 55 56)" /><ellipse cx="55" cy="56" rx="15" ry="5.6" transform="rotate(-30 55 56)" /></g><circle cx="55" cy="56" r="3.6" fill={INK} /></g>
    </>
  )],
  // Physics olympiad: an atom
  atom: [LILAC[0], (
    <>
      <g className="art-spin"><g stroke={LILAC[1]} strokeWidth="5" fill="none">{[0, 60, 120].map((r) => <ellipse key={r} cx="52" cy="46" rx="36" ry="13.5" transform={`rotate(${r} 52 46)`} />)}</g>
      <circle cx="52" cy="46" r="9.5" fill={INK} /><circle cx="88" cy="46" r="6.5" fill={PEACH[1]} /><circle cx="34" cy="14.8" r="6.5" fill={GOLD[1]} /><circle cx="34" cy="77.2" r="6.5" fill={BLUE[1]} /></g>
    </>
  )],
  // SEA-CICSIC, Omni-QC: a circuit board under inspection
  chip: [BLUE[0], (
    <>
      <g stroke={BLUE[1]} strokeWidth="5" {...line}>{[30, 46, 62].map((y) => <path key={y} d={`M6 ${y} H104`} />)}{[39, 55, 71].map((x) => <path key={x} d={`M${x} 4 V88`} />)}</g>
      <rect x="25" y="16" width="60" height="60" rx="13" fill={INK} /><rect x="38" y="29" width="34" height="34" rx="8" fill={GREEN[0]} />
      <path className="art-draw" pathLength="1" d="M47 46 l6 6 l11 -12" stroke={INK} strokeWidth="5" {...line} />
      <path d="M104 30 H150 M104 62 H134" stroke={BLUE[1]} strokeWidth="5" {...line} /><circle cx="154" cy="30" r="6" fill={PEACH[1]} /><circle cx="138" cy="62" r="6" fill={GOLD[1]} />
    </>
  )],
};

export const PROJECT_ART = { 'legal-rag': 'legal', dpickleball: 'pickle', 'gold-forecast': 'gold', 'movie-recommender': 'movie' };
export const AWARD_ART = [[/CICSIC/, 'chip'], [/Dean/, 'cap'], [/Quant/, 'quant'], [/ONSK/, 'medal'], [/OSN/, 'atom']];

export default function Art({ kind }) {
  const [bg, shapes] = ART[kind];
  return (
    <svg viewBox="0 0 200 92" preserveAspectRatio="xMinYMid slice" style={{ background: bg }} aria-hidden="true">{shapes}</svg>
  );
}
