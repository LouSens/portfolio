import React from 'react';
import ResumeButton from './ResumeButton';
import { MAIN_PROJECTS } from '../data/mainProjects';
import { HOME, navigate } from '../utils/route';

/* The first screen: my name, one line on what I do, and the five main projects held like a hand of cards. The hand is dealt once on
   load and closes into a pile as you scroll towards the projects, where the same five cards open one by one. */
export default function Hero({ onOpenProject }) {
  const to = (id) => (e) => {
    e.preventDefault();
    navigate(HOME, id);
  };
  return (
    <section id="hero" className="hero">
      <div className="hero-words">
        <h1>David Kurniawan</h1>
        <p>AI student who builds web apps and AI systems</p>
        <div className="hero-actions">
          <a href="#work" onClick={to('work')} className="btn btn-solid">See my projects</a>
          <a href="#contact-form" onClick={to('contact-form')} className="btn btn-soft">Get in touch</a>
          <ResumeButton />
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
