import React from 'react';

/* The mark: a D and a K cut from one grid, in the colour of the text around it. */
export default function Logo({ className = '' }) {
  return (
    <svg viewBox="2 6 60 52" className={className} fill="currentColor" aria-hidden="true">
      <rect x="4" y="8" width="13" height="48" rx="2.5" />
      <path d="M20.5 8 a24 24 0 0 1 0 48 a1.5 1.5 0 0 1 -1.5 -1.5 V9.5 a1.5 1.5 0 0 1 1.5 -1.5 z" opacity="0.62" />
      <path d="M60 10 a24 24 0 0 1 -16 21.5 V12 a4 4 0 0 1 4 -4 h10 a2 2 0 0 1 2 2 z" opacity="0.62" />
      <path d="M60 54 a24 24 0 0 0 -16 -21.5 V52 a4 4 0 0 0 4 4 h10 a2 2 0 0 0 2 -2 z" />
    </svg>
  );
}
