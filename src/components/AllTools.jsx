import React, { useEffect, useRef } from 'react';
import { TECH_STACK } from '../data/portfolioData';
import { Close } from './Icons';

/* The full list of tools, in a window of its own so the page stays short */
export default function AllTools() {
  const box = useRef(null);
  useEffect(() => {
    const open = () => box.current.showModal();
    window.addEventListener('all-tools', open);
    return () => window.removeEventListener('all-tools', open);
  }, []);
  return (
    <dialog ref={box} className="sheet" aria-label="All tools" data-lenis-prevent onClick={(e) => e.target === box.current && box.current.close()}>
      <div className="sheet-in">
        <header><h2>All tools</h2><button type="button" className="round" onClick={() => box.current.close()} aria-label="Close"><Close /></button></header>
        {TECH_STACK.map((g) => (
          <section key={g.name}><h3>{g.name}</h3><p>{g.items.map((i) => i.name).join(', ')}</p></section>
        ))}
      </div>
    </dialog>
  );
}
