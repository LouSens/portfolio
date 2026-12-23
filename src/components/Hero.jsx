import React from 'react';
import ResumeButton from './ResumeButton';
import Walls from './Walls';
import { HOME, navigate } from '../utils/route';

/* The first screen: only my name and three buttons, with the work itself curving around them. The walls part as you scroll. */
export default function Hero({ onOpenProject }) {
  const to = (id) => (e) => {
    e.preventDefault();
    navigate(HOME, id);
  };
  return (
    <section id="hero" className="hero">
      <Walls onOpenProject={onOpenProject} />
      <div className="hero-words">
        <h1>David <br />Kurniawan</h1>
        <div className="hero-actions">
          <a href="#work" onClick={to('work')} className="btn btn-solid">See my projects</a>
          <a href="#contact-form" onClick={to('contact-form')} className="btn btn-soft">Get in touch</a>
          <ResumeButton />
        </div>
      </div>
    </section>
  );
}
