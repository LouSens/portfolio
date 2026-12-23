import React, { useEffect, useRef } from 'react';
import Badge from './Badge';
import { Arrow, Plus } from './Icons';

/* One line of a list: words on the left, a round button on the right, and a sticker for a result in front of them.
   `expanded` turns the arrow into a plus that rotates when the row is open. */
export default function PillRow({ title, strong, line, badge, onClick, expanded }) {
  const opens = expanded !== undefined;
  const ref = useRef(null);
  // No hover on a touch screen, so there the sticker plays once each time the row reaches the middle
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return undefined;
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('play', e.isIntersecting), { rootMargin: '-30% 0px -30% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <button ref={ref} type="button" className={`pill-row ${badge ? 'has-badge' : ''}`} onClick={onClick} aria-expanded={opens ? expanded : undefined}>
      {badge && <Badge result={badge} />}
      <span className="pill-row-text">
        <span className="pill-row-title">{title}</span>
        {strong && <span className="pill-row-strong">{strong}</span>}
        {line && <span className="pill-row-line">{line}</span>}
      </span>
      <span className="round">{opens ? <Plus /> : <Arrow />}</span>
    </button>
  );
}
