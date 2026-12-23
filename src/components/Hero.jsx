import React from 'react';
import ResumeButton from './ResumeButton';

const FAN = [
  { id: 'adept', title: 'Adept', w: [480, 760], x: -52, y: 9, a: -6, s: 0.86, z: 2, i: 1 },
  { id: 'radar', title: 'RADAR', w: [640, 1100], x: 0, y: 0, a: 0, s: 1, z: 5, i: 0 },
  { id: 'kerjacerdas', title: 'KerjaCerdas', w: [480, 760], x: 52, y: 9, a: 6, s: 0.86, z: 3, i: 1 },
];

export default function Hero({ onOpen }) {
  return (
    <header className="hero">
      <div className="wrap">
        <h1>I build web apps and AI systems.</h1>
        <p>I’m David Kurniawan, an AI student at Xiamen University Malaysia. Open to internships and remote <span className="nb">part-time</span> work.</p>
        <div className="act"><a className="btn" href="#projects">See my projects</a><ResumeButton /></div>
      </div>
      <div className="fan">
        {FAN.map(({ id, title, w, x, y, a, s, z, i }) => (
          <button key={id} type="button" onClick={() => onOpen(id)} aria-label={`See ${title}`} style={{ '--x': x, '--y': y, '--a': a, '--s': s, '--z': z, '--i': i }}>
            <img src={`/show/f-${id}-s.webp`} srcSet={`/show/f-${id}-s.webp ${w[0]}w, /show/f-${id}-l.webp ${w[1]}w`} sizes={`(max-width: 680px) ${i ? 160 : 320}px, 50vw`} width="1600" height="1000" alt="" {...(i === 0 ? { fetchpriority: 'high' } : {})} />
          </button>
        ))}
      </div>
    </header>
  );
}
