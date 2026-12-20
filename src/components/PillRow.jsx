import React, { useEffect, useRef } from 'react';
import Art from './Art';
import Badge from './Badge';
import { Arrow, Plus } from './Icons';

/* A soft row: words on the left, a pill-shaped picture on the right with a round button set into it. Used for
   everything that opens. `expanded` turns the arrow into a plus that rotates when the row is open. */
export default function PillRow({ title, strong, line, image, art, badge, onClick, expanded }) {
  const opens = expanded !== undefined;
  const ref = useRef(null);
  // No hover on a touch screen, so there the picture and badge play once each time the row reaches the middle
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
      <span className="pill-pic">
        {art ? <Art kind={art} /> : image && <img src={image} alt="" loading="lazy" decoding="async" />}
        <span className="round">{opens ? <Plus /> : <Arrow />}</span>
      </span>
    </button>
  );
}
