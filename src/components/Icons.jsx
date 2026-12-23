import React from 'react';

/* One line set, 1.8 thick, round ends. An arrow only stands on links that leave the site. */
const Svg = ({ size = 20, children, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{children}</svg>
);

export const Out = (p) => <Svg size={16} {...p}><path d="M7 17 17 7M9 7h8v8" /></Svg>;
export const Plus = (p) => <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>;
export const Menu = (p) => <Svg {...p}><path d="M4 8.5h16M4 15.5h16" /></Svg>;
export const Close = (p) => <Svg {...p}><path d="m6 6 12 12M18 6 6 18" /></Svg>;
export const Left = (p) => <Svg {...p}><path d="m14.5 6-6 6 6 6" /></Svg>;
export const Right = (p) => <Svg {...p}><path d="m9.5 6 6 6-6 6" /></Svg>;
export const Down = (p) => <Svg {...p}><path d="m6 9.5 6 6 6-6" /></Svg>;
export const Check = (p) => <Svg {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></Svg>;

export { Out as Arrow, Out as ArrowUp };
