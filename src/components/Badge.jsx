import React from 'react';

/* Result stickers, cut out like the ones on the tools laptop. The shape says what kind of result it is: a seal for a placing in a field, a medal on a ribbon for a
   podium or medal, a shield for study. The big figure is the result itself. */
const INK = 'var(--ink)';
const TONES = { blue: ['#C4DCE6', '#5E9BB5'], peach: ['#F4BB9D', '#DD7142'], green: ['#BFDFC9', '#479A6E'], gold: ['#F3DC9C', '#D39B22'], lilac: ['#D2CAE8', '#836DC0'], silver: ['#E3EAEC', '#8FA3AB'] };

const BADGES = [
  [/top 15\b/i, { shape: 'seal', tone: 'green', top: 'TOP', big: '15' }],
  [/top 80|Tier 3/i, { shape: 'seal', tone: 'peach', top: 'TOP', big: '80' }],
  [/silver/i, { shape: 'medal', tone: 'silver', big: '2', star: true }],
  [/24th/, { shape: 'seal', tone: 'gold', top: 'RANK', big: '24' }],
  [/3rd/i, { shape: 'medal', tone: 'peach', big: '3' }],
  [/dean/i, { shape: 'shield', tone: 'lilac', top: 'DEAN’S', big: 'LIST' }],
  [/20%/, { shape: 'seal', tone: 'blue', top: 'TOP', big: '20%' }],
  [/gold/i, { shape: 'medal', tone: 'gold', star: true }],
  [/13th/, { shape: 'seal', tone: 'lilac', top: 'RANK', big: '13' }],
];
export const badgeFor = (result) => BADGES.find(([re]) => re.test(result || ''))?.[1];

// A twelve-lobed seal, as one smooth path
const seal = (() => {
  const n = 12, pt = (a, r) => [32 + r * Math.cos(a), 32 + r * Math.sin(a)].map((v) => v.toFixed(2)).join(' ');
  let d = `M${pt(0, 27)}`;
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n, s = Math.PI / n;
    d += ` Q${pt(a + s * 0.5, 33.5)} ${pt(a + s, 29.5)} Q${pt(a + s * 1.5, 25.5)} ${pt(a + s * 2, 27)}`;
  }
  return d + 'Z';
})();
const star = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, k = i % 2 ? r * 0.48 : r; return `${(cx + k * Math.cos(a)).toFixed(2)},${(cy + k * Math.sin(a)).toFixed(2)}`; }).join(' ');

export default function Badge({ result, className = '' }) {
  const b = badgeFor(result);
  if (!b) return null;
  const [light, deep] = TONES[b.tone];
  const text = { fill: INK, fontFamily: 'Parkinsans, sans-serif', fontWeight: 700, textAnchor: 'middle' };
  return (
    <svg viewBox="0 0 64 64" className={`badge badge-${b.shape} ${className}`} aria-hidden="true">
      {/* The white edge a cut sticker has */}
      <g fill="#fff" stroke="#fff" strokeWidth="8" strokeLinejoin="round">
        {b.shape === 'medal' && <path d="M18 2h28l-6 18h-16z M10 39a22 22 0 1 0 44 0a22 22 0 1 0-44 0z" />}
        {b.shape === 'seal' && <path d={seal} />}
        {b.shape === 'shield' && <path d="M32 3L56 11V32C56 46 46 56 32 61C18 56 8 46 8 32V11Z" />}
      </g>
      {b.shape === 'medal' && (
        <>
          <path d="M18 2 h10 l6 18 h-10 z" fill={INK} /><path d="M46 2 h-10 l-6 18 h10 z" fill={deep} />
          <circle cx="32" cy="39" r="22" fill={deep} /><circle cx="32" cy="39" r="16.5" fill={light} />
          {b.star ? <polygon points={star(32, 40, 10)} fill={INK} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" /> : <text x="32" y="47" fontSize="23" {...text}>{b.big}</text>}
        </>
      )}
      {b.shape === 'seal' && <><path className="badge-seal" d={seal} fill={deep} /><circle cx="32" cy="32" r="22" fill={light} /></>}
      {b.shape === 'shield' && <><path d="M32 3 L56 11 V32 C56 46 46 56 32 61 C18 56 8 46 8 32 V11 Z" fill={deep} stroke={deep} strokeWidth="3" strokeLinejoin="round" /><path d="M32 10 L50 16 V32 C50 43 42 50 32 54 C22 50 14 43 14 32 V16 Z" fill={light} /></>}
      {b.shape !== 'medal' && (
        <><text x="32" y={b.shape === 'shield' ? 27 : 23} fontSize={b.top.length > 3 ? 7.4 : 8} letterSpacing={b.top.length > 3 ? 0 : 0.6} {...text}>{b.top}</text><text x="32" y={b.shape === 'shield' ? 41 : 42} fontSize={b.big.length > 3 ? 14 : b.big.length > 2 ? 16 : 21} letterSpacing="-0.8" {...text}>{b.big}</text></>
      )}
    </svg>
  );
}
