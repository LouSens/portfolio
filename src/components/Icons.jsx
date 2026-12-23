import React from 'react';

/* One line set, 1.8 thick, round ends. An arrow only stands on links that leave the site. */
const Svg = ({ size = 20, children, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{children}</svg>
);

export const Close = (p) => <Svg {...p}><path d="m6 6 12 12M18 6 6 18" /></Svg>;
export const Left = (p) => <Svg {...p}><path d="m14.5 6-6 6 6 6" /></Svg>;
export const Right = (p) => <Svg {...p}><path d="m9.5 6 6 6-6 6" /></Svg>;
