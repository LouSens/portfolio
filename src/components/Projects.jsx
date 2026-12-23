import React, { useEffect, useRef } from 'react';
import { FEATURED, SMALLER } from '../data/showcase';
import { watch } from '../utils/videos';
import Shot from './Shot';

export default function Projects({ onOpen }) {
  const grid = useRef(null);
  useEffect(() => watch(grid.current.querySelectorAll('.shot')), []);
  return (
    <section id="projects">
      <div className="wrap">
        <div className="head in"><h2>Projects</h2><p>Each video shows the real app. Open one for my part, the tools and the code.</p></div>
        <div className="grid" ref={grid}>
          {FEATURED.map((p, i) => (
            <article key={p.id} className={i ? 'card in' : 'card in big'} style={{ '--g': p.ground, '--d': i ? (i + 1) % 2 : 0 }}>
              <Shot id={p.id} title={p.title} sizes={i ? '(max-width: 680px) 213px, (max-width: 1000px) 100vw, 610px' : '(max-width: 680px) 213px, (max-width: 1000px) 100vw, 760px'} />
              <div className="txt">
                <h3><button type="button" className="over" onClick={() => onOpen(p.id)}>{p.title}</button></h3>
                {p.result && <span className="res">{p.result}</span>}
                <p>{p.line}</p>
                {i === 0 && <><p className="how">{p.how}</p><p className="part">{p.part}</p></>}
                <span className="more" aria-hidden="true">See details <i /></span>
              </div>
            </article>
          ))}
        </div>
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
