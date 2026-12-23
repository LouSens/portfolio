import React from 'react';
import { Arrow } from './Icons';
import { EARLIER_WORK } from '../data/portfolioData';
import { MAIN_PROJECTS, OTHER_PROJECTS } from '../data/mainProjects';
import { small, srcSet } from '../utils/img';
import Badge from './Badge';
import More from './More';
import PillRow from './PillRow';

/* The main projects: one big screen each, with the result stuck on its corner like a sticker. The first is widest. */
function Work({ onOpen }) {
  return (
    <ul className="work">
      {MAIN_PROJECTS.map(({ project: p, shot }, i) => (
        <li key={p.id}>
          <button type="button" className="work-shot" onClick={() => onOpen(p)} aria-label={`Read about ${p.title}`}>
            <span><img src={small(shot)} srcSet={srcSet(shot, 1600)} sizes={i ? '(min-width: 900px) 560px, 92vw' : '(min-width: 900px) 1180px, 92vw'} alt="" loading="lazy" decoding="async" /></span>
            <Badge result={p.rank?.result} className="stuck" />
          </button>
          <div className="work-text">
            <h3>{p.title}</h3>
            {p.rank && <strong>{p.rank.result}</strong>}
            <p>{p.synopsis}</p>
            <div className="work-links">
              {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">Live site <Arrow size={16} /></a>}
              {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer">Code <Arrow size={16} /></a>}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Projects({ onOpenProject }) {
  return (
    <div className="wrap">
      <div className="head">
        <h2>Selected projects</h2>
      </div>
      <Work onOpen={onOpenProject} />

      <h3 className="sub">More projects</h3>
      <div className="rows">
        {OTHER_PROJECTS.map((p) => (
          <PillRow key={p.id} title={p.title} strong={p.rank?.result} line={p.category} badge={p.rank?.result} onClick={() => onOpenProject(p)} />
        ))}
      </div>

      <More label="Smaller projects">
        <ul className="plain">
          {EARLIER_WORK.map((w) => (
            <li key={w.title}>
              <a href={w.url} target="_blank" rel="noreferrer">
                <span><strong>{w.title}</strong><span>{w.line}</span></span>
                <span className="plain-arrow"><Arrow size={18} /></span>
              </a>
            </li>
          ))}
        </ul>
      </More>
    </div>
  );
}
