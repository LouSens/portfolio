import React, { useEffect, useRef, useState } from 'react';
import ResumeButton from './ResumeButton';
import { scrub } from '../utils/scrub';

const FAN = [
  { id: 'adept', title: 'Adept', w: [480, 760] },
  { id: 'radar', title: 'RADAR', w: [640, 1100] },
  { id: 'kerjacerdas', title: 'KerjaCerdas', w: [480, 760] },
];

/* Scrolling opens the middle screen into a wall of the real apps, until it fills the window. The screens beside it make
   room and the title arrives last. The first screen stays in place while that happens (.hero is taller than its .stage). */
export default function Hero({ onOpen }) {
  const hero = useRef(null);
  // The wall's picture waits until the first screen has loaded, or the first scroll
  const [wall, setWall] = useState(false);
  useEffect(() => {
    const go = () => setWall(true);
    if (document.readyState === 'complete') go();
    window.addEventListener('load', go, { once: true });
    window.addEventListener('scroll', go, { once: true, passive: true });
    return () => {
      window.removeEventListener('load', go);
      window.removeEventListener('scroll', go);
    };
  }, []);
  useEffect(() => scrub(() => {
    const q = (s) => hero.current.querySelector(s);
    const stage = q('.stage');
    const H = stage.offsetHeight;
    const W = stage.offsetWidth;
    const run = hero.current.offsetHeight - H;
    const at = (t) => run * t;
    const fan = q('.fan');
    const mid = q('.win-radar');
    // The wall starts as the middle screen: same place, same size, same corners
    const top = fan.offsetTop + mid.offsetTop;
    const left = (W - mid.offsetWidth) / 2;
    const corner = parseFloat(getComputedStyle(mid.firstElementChild).borderRadius);
    const from = `inset(${top}px ${left}px ${H - top - mid.offsetHeight}px ${left}px round ${corner}px)`;
    const base = (el) => getComputedStyle(el).transform;
    const side = (el, dir) => [el, { transform: [base(el), `translate(${dir * W * (W < 700 ? 1.1 : 0.8)}px, ${H * 0.04}px) rotate(${dir * 14}deg)`], easing: 'ease-in' }, 0, at(0.56)];
    const arrive = { transform: ['translateY(70px)', 'none'], opacity: [0, 1], easing: 'ease-out' };
    return [
      [q('.words'), { transform: ['none', 'translateY(-120px)'], opacity: [1, 0] }, 0, at(0.36)],
      side(q('.win-adept'), -1),
      side(q('.win-kerjacerdas'), 1),
      [q('.wall'), { opacity: [0, 1], visibility: ['hidden', 'visible'] }, at(0.02), at(0.12)],
      [q('.wall'), { clipPath: [from, 'inset(0px 0px 0px 0px round 0px)'], easing: 'ease-in-out' }, at(0.04), at(0.56)],
      [q('.wall picture'), { transform: ['scale(1.22)', 'none'], easing: 'ease-out' }, at(0.04), at(0.95)],
      [q('.shade'), { opacity: [0, 1] }, at(0.36), at(0.62)],
      [q('.wall h2'), arrive, at(0.5), at(0.7)],
      [q('.wall p'), arrive, at(0.58), at(0.78)],
    ];
  }), []);

  return (
    <header className="hero" ref={hero}>
      <div className="stage">
        <div className="wrap words" onFocus={() => window.scrollY > window.innerHeight * 0.3 && window.scrollTo(0, 0)}>
          <h1>I build web apps and AI systems.</h1>
          <p>I’m David Kurniawan, an AI student at Xiamen University Malaysia. Open to internships and remote <span className="nb">part-time</span> work.</p>
          <div className="act"><a className="btn" href="#projects">See my projects</a><ResumeButton /></div>
        </div>
        <div className="fan">
          {FAN.map(({ id, title, w }) => (
            <div key={id} className={`win win-${id}`}>
              <button type="button" onClick={() => onOpen(id)} aria-label={`See ${title}`}>
                <img src={`/show/f-${id}-s.webp`} srcSet={`/show/f-${id}-s.webp ${w[0]}w, /show/f-${id}-l.webp ${w[1]}w`} sizes={`(max-width: 680px) ${id === 'radar' ? 320 : 160}px, 50vw`} width="1600" height="1000" alt="" {...(id === 'radar' ? { fetchpriority: 'high' } : {})} />
              </button>
            </div>
          ))}
        </div>
        <div className="wall">
          <picture>
            {wall && <source media="(max-width: 680px)" srcSet="/show/wall-s.webp" width="780" height="1688" />}
            {wall && <img src="/show/wall-l.webp" width="1760" height="1100" alt="" decoding="async" />}
          </picture>
          <i className="shade" />
          <div className="wrap"><h2 id="projects-title">Projects</h2><p>Each video shows the real app. Open one for my part, the tools and the code.</p></div>
        </div>
      </div>
    </header>
  );
}
