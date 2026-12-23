import React, { useLayoutEffect, useRef } from 'react';
import { PROJECT_ART } from './Art';
import { Arrow, Code, Live } from './Icons';
import { EARLIER_WORK } from '../data/portfolioData';
import { MAIN_PROJECTS, OTHER_PROJECTS } from '../data/mainProjects';
import { small, srcSet } from '../utils/img';
import Badge from './Badge';
import More from './More';
import PillRow from './PillRow';

/* The main projects as a pile of cards. Each card sticks near the top and the next one slides over it until only its
   title is left, so the pile collapses into a list of names as you scroll. Press a name to bring that card back.
   The movement is CSS only (site.css, "Pile"). */
function Pile({ onOpen }) {
  const back = (i) => {
    const mark = document.getElementById(`pile-${i}`);
    const top = parseFloat(getComputedStyle(mark.nextElementSibling).top) || 0;
    window.scrollTo({ top: mark.getBoundingClientRect().top + window.scrollY - top, behavior: 'smooth' });
  };
  const n = MAIN_PROJECTS.length;
  // Every card gets the height of the tallest, so at the end the whole pile lets go together instead of card by card
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const fit = () => {
      // How tall the screen is with the phone's address bar showing. It stays the same when the bar hides, so a card
      // keeps its layout while you scroll.
      const probe = document.createElement('div');
      probe.style.cssText = 'position:fixed;visibility:hidden;height:100vh;height:100svh';
      document.body.append(probe);
      const tall = probe.offsetHeight;
      probe.remove();
      el.dataset.screen = tall <= 700 ? 'shorter' : tall <= 760 ? 'short' : 'tall';
      el.style.removeProperty('--h');
      el.style.setProperty('--h', `${Math.max(...[...el.querySelectorAll('.pile-card')].map((c) => c.offsetHeight))}px`);
    };
    fit();
    document.fonts?.ready.then(fit);
    let w = window.innerWidth;
    const on = () => window.innerWidth !== w && ((w = window.innerWidth), fit());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return (
    <div ref={ref} className="pile" style={{ '--n': n, timelineScope: MAIN_PROJECTS.map((_, i) => `--pile-${i}`).join(', ') }}>
      {MAIN_PROJECTS.map(({ project: p, color, shot }, i) => (
        <React.Fragment key={p.id}>
          <div id={`pile-${i}`} className="pile-mark" style={{ viewTimelineName: `--pile-${i}` }} aria-hidden="true" />
          <article className="pile-card" style={{ '--i': i, '--card': color, animationTimeline: i < n - 1 ? `--pile-${i + 1}` : undefined }}>
            <h3 className="pile-bar">
              <button type="button" onClick={() => back(i)}>
                <span>{p.title}</span>
                {p.rank && <small><i>{p.rank.result}</i><Badge result={p.rank.result} /></small>}
              </button>
            </h3>
            <div className="pile-body">
              <div className="pile-text">
                <p>{p.synopsis}</p>
                <dl>
                  {p.points.map((m) => (
                    <div key={m.label}><dt>{m.value}</dt><dd>{m.label}</dd></div>
                  ))}
                </dl>
                {(p.liveUrl || p.githubUrl) && (
                  <div className="pile-links">
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer"><Live size={18} /> Live site</a>}
                    {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer"><Code size={18} /> Code</a>}
                  </div>
                )}
              </div>
              <button type="button" className="pile-shot" onClick={() => onOpen(p)} aria-label={`Read about ${p.title}`}>
                <img src={small(shot)} srcSet={srcSet(shot, 1600)} sizes="(min-width: 900px) 640px, 92vw" alt="" loading="lazy" decoding="async" />
                <span className="notch"><span className="round"><Arrow size={24} /></span></span>
              </button>
            </div>
          </article>
        </React.Fragment>
      ))}
    </div>
  );
}

export default function Projects({ onOpenProject }) {
  return (
    <div className="wrap">
      <div className="head">
        <h2>Selected projects</h2>
      </div>
      <Pile onOpen={onOpenProject} />

      <h3 className="sub">More projects</h3>
      <div className="rows rows-2">
        {OTHER_PROJECTS.map((p) => (
          <PillRow key={p.id} title={p.title} strong={p.rank?.result} line={p.category} image={small(p.coverImage)} art={PROJECT_ART[p.id]} onClick={() => onOpenProject(p)} />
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
