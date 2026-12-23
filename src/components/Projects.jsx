import React, { useState } from 'react';
import { REST, ROWS } from '../data/mainProjects';
import { EARLIER_WORK } from '../data/portfolioData';
import { small } from '../utils/img';
import More from './More';
import { Out } from './Icons';

/* The other projects: a list on the left, and on the right their screens standing behind each other. The row you point
   at brings its screen to the front. */
export default function Projects() {
  const [on, setOn] = useState(0);
  const row = (r, k) => (
    <li key={r.id}>
      <a href={`#project=${r.id}`} className="row-link" onMouseEnter={() => setOn(k)} onFocus={() => setOn(k)}>
        <img className="row-shot" src={small(r.shot)} alt="" loading="lazy" decoding="async" />
        <span className="row-words"><strong>{r.project.title}</strong><span>{r.line}</span></span>
        <span className="row-end">{r.result}</span>
      </a>
    </li>
  );
  return (
    <section id="more" className="sec">
      <div className="wrap more-grid">
        <div>
          <h2>More projects</h2>
          <ul className="list">{ROWS.map(row)}</ul>
        </div>
        <div className="deckle" aria-hidden="true">
          {ROWS.map((r, k) => {
            const back = (k - on + ROWS.length) % ROWS.length;
            return <div key={r.id} className="card3d" style={{ '--b': back, zIndex: ROWS.length - back }} onClick={() => { window.location.hash = `project=${r.id}`; }}><i /><i /><i /><img src={small(r.shot)} alt="" loading="lazy" decoding="async" /></div>;
          })}
        </div>
        <div className="more-rest">
          <More label="See all projects">
            <ul className="list list-two">
              {REST.map((p) => (
                <li key={p.id}><a href={`#project=${p.id}`} className="row-link"><span className="row-words"><strong>{p.title}</strong><span>{p.synopsis}</span></span></a></li>
              ))}
              {EARLIER_WORK.map((p) => (
                <li key={p.title}><a href={p.url} target="_blank" rel="noreferrer" className="row-link"><span className="row-words"><strong>{p.title}<Out size={16} /></strong><span>{p.line.replace(', 99% test accuracy reported', '')}</span></span></a></li>
              ))}
            </ul>
          </More>
        </div>
      </div>
    </section>
  );
}
