import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MAIN_PROJECTS } from '../data/mainProjects';

/* The first screen: one sentence, and the five main projects held like a hand of cards. The hand is dealt once on
   load and closes into a pile as you scroll towards the projects, where the same five cards open one by one. */
export default function Hero({ onOpenProject }) {
  const toWork = (e) => {
    e.preventDefault();
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section id="hero" className="hero">
      <div className="hero-words">
        <h1>I build web apps and AI systems.</h1>
        <p>David Kurniawan, AI student at Xiamen University Malaysia. I work on the backend, the data and the models behind a product.</p>
        <div className="hero-actions">
          <a href="#work" onClick={toWork} className="btn btn-solid">See my projects</a>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="btn btn-soft">Get in touch</a>
        </div>
      </div>
      <ul className="hand" aria-label="Main projects">
        {MAIN_PROJECTS.map(({ project: p, color, peek, peekAt }, i) => (
          <li key={p.id} style={{ '--k': i - 2, '--card': color }}>
            <button type="button" onClick={() => onOpenProject(p)} aria-label={`Open ${p.title}`}>
              <span className="hand-title">{p.title}</span>
              <span className="hand-shot"><img src={peek} alt="" style={{ objectPosition: peekAt }} draggable={false} decoding="async" /></span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
