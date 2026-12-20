import React from 'react';

/* The site's own icons: rounded, solid and a little heavy, to sit with the Parkinsans letters. */
const Svg = ({ size = 20, children, ...p }) => <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...p}>{children}</svg>;
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const Arrow = (p) => <Svg {...p}><path {...stroke} d="M6.5 17.5 L17 7 M8.5 6.5 H17.5 V15.5" /></Svg>;
export const ArrowUp = (p) => <Svg {...p}><path {...stroke} d="M12 19 V5.5 M5.8 11.2 L12 5 L18.2 11.2" /></Svg>;
export const Plus = (p) => <Svg {...p}><path {...stroke} d="M12 5 V19 M5 12 H19" /></Svg>;
export const Menu = (p) => <Svg {...p}><path {...stroke} d="M4 8.5 H20 M9 15.5 H20" /></Svg>;
export const Close = (p) => <Svg {...p}><path {...stroke} d="M6 6 L18 18 M18 6 L6 18" /></Svg>;
export const Code = (p) => <Svg {...p}><path {...stroke} d="M8 6.5 L2.8 12 L8 17.5 M16 6.5 L21.2 12 L16 17.5" /></Svg>;
export const Live = (p) => <Svg {...p}><rect x="2" y="4" width="20" height="16" rx="5" fill="currentColor" /><path d="M10 8.7 L15.6 12 L10 15.3 Z" fill="var(--on, #fff)" stroke="var(--on, #fff)" strokeWidth="1.2" strokeLinejoin="round" /></Svg>;

// Two-tone marks for the facts about me
const Mark = ({ bg, children }) => <span className="mark" style={{ background: bg }}><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">{children}</svg></span>;
export const MARKS = {
  Studying: <Mark bg="#C4DCE6"><path d="M6 11 V16.5 Q12 20.5 18 16.5 V11 Z" fill="#5E9BB5" /><path d="M12 4 L22.5 9.2 L12 14.4 L1.5 9.2 Z" fill="var(--ink)" /></Mark>,
  Focus: <Mark bg="#D2CAE8"><rect x="3" y="3" width="11" height="15" rx="3" fill="#836DC0" transform="rotate(-10 8 10)" /><rect x="9.5" y="6" width="11.5" height="15.5" rx="3" fill="var(--ink)" /></Mark>,
  'In a team': <Mark bg="#F4BB9D"><rect x="2.5" y="3" width="19" height="8" rx="3" fill="#DD7142" /><rect x="2.5" y="13" width="19" height="8" rx="3" fill="var(--ink)" /><circle cx="7" cy="7" r="1.5" fill="#F4BB9D" /><circle cx="7" cy="17" r="1.5" fill="#F4BB9D" /></Mark>,
};
