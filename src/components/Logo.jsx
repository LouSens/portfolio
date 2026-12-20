import React from 'react';

/* The mark: a D and a K cut from one grid. The stem and the half circle make the D; the two quarter shapes lean on it
   to make the K. */
export default function Logo({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="2 6 60 52" className={className} aria-hidden="true">
      <rect x="4" y="8" width="13" height="48" rx="4" fill="#0E2A2B" />
      <path d="M20.5 8 a24 24 0 0 1 0 48 a1.5 1.5 0 0 1 -1.5 -1.5 V9.5 a1.5 1.5 0 0 1 1.5 -1.5 z" fill="#EC8A5E" />
      <path d="M60 10 a24 24 0 0 1 -16 21.5 V12 a4 4 0 0 1 4 -4 h10 a2 2 0 0 1 2 2 z" fill="#7DB3C9" />
      <path d="M60 54 a24 24 0 0 0 -16 -21.5 V52 a4 4 0 0 0 4 4 h10 a2 2 0 0 0 2 -2 z" fill="#0E2A2B" />
    </svg>
  );
}
