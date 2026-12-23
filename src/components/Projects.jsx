import React, { useEffect, useRef } from 'react';
import { FEATURED, SMALLER } from '../data/showcase';
import { choose, watch } from '../utils/videos';
import { scrub, topOf } from '../utils/scrub';
import Shot from './Shot';

/* Five sheets that pile up. Each arrives at an angle and lies down on the one before; the names stay in sight at the top,
   so the pile ends as a list of the projects. */
export default function Projects({ onOpen }) {
  const pile = useRef(null);
  useEffect(() => watch(pile.current.querySelectorAll('.shot')), []);
  useEffect(() => {
    let timer;
    const settle = () => {
      clearTimeout(timer);
      timer = setTimeout(choose, 160);
    };
    window.addEventListener('scroll', settle, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', settle);
    };
  }, []);
  useEffect(() => scrub(() => {
    const items = [...pile.current.children];
    if (getComputedStyle(items[0]).position !== 'sticky') return [];
    const start = topOf(pile.current);
    const step = items[0].offsetHeight + parseFloat(getComputedStyle(pile.current).rowGap);
    // The scroll position at which each sheet comes to rest
    const rest = items.map((el, i) => start + i * step - parseFloat(getComputedStyle(el).top));
    return items.flatMap((el, i) => {
      const sheet = el.firstElementChild;
      const tilt = i % 2 ? -5 : 5;
      const left = items.length - 1 - i;
      return [
        [el, { transform: [`translateY(${step * 0.12}px) rotate(${tilt}deg)`, 'none'], easing: 'ease-out' }, rest[i] - step * 1.05, rest[i] - step * 0.08],
        ...(left ? [[sheet, { transform: ['none', `scale(${1 - left * 0.018})`] }, rest[i], rest[items.length - 1]]] : []),
      ];
    });
  }), []);

  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="piles">
        <ol className="wrap pile" ref={pile}>
          {FEATURED.map((p, i) => (
            <li key={p.id} style={{ '--i': i, '--g': p.ground }}>
              <article className="sheet">
                <div className="strip"><h3><button type="button" className="over" onClick={() => onOpen(p.id)}>{p.title}</button></h3>{p.result && <span className="res">{p.result}</span>}</div>
                <div className="open">
                  <div className="say">
                    <p className="line">{p.line}</p>
                    <p className="how">{p.how}</p>
                    <p className="part">{p.part}</p>
                    <span className="more" aria-hidden="true">See details <i /></span>
                  </div>
                  <Shot id={p.id} title={p.title} sizes="(max-width: 680px) 213px, (max-width: 1000px) 100vw, 760px" />
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
      <div className="wrap">
        <div className="small">
          {SMALLER.map((p, i) => (
            <article key={p.id} className="in" style={{ '--d': i }}>
              <div className="shot"><img src={`/show/c-${p.id}.webp`} width="640" height="400" loading="lazy" decoding="async" alt="" /></div>
              <h3><a className="over" href={`#project=${p.id}`}>{p.title}</a></h3>
              <p>{p.line}</p>
            </article>
          ))}
        </div>
        <a className="lv in" href="https://louvault.vercel.app" target="_blank" rel="noopener">
          <div><h3>See my design work</h3><p>Components, icons and website designs, collected in Louvault.</p><span className="more">Open Louvault <i /></span></div>
          <img src="/show/louvault.webp" width="900" height="562" loading="lazy" decoding="async" alt="First screen of Louvault" />
        </a>
      </div>
    </section>
  );
}
