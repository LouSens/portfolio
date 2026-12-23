import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MEASURED, STAGE } from '../data/mainProjects';
import { PROJECTS_DATA } from '../data/portfolioData';
import { small, srcSet } from '../utils/img';
import { isStill } from '../utils/scroll';
import Lightbox from './Lightbox';
import More from './More';
import Workflow from './Workflow';
import ProofScore from './ProofScore';
import { Left, Out } from './Icons';

const EASE = 'cubic-bezier(.2,.8,.2,1)';
const inView = (r) => r.width > 40 && r.bottom > 0 && r.top < window.innerHeight;

export default function CaseStudy({ project: p, from, onClose, onNext }) {
  const box = useRef(null);
  const top = useRef(null);
  const [view, setView] = useState(null);
  const stage = STAGE.find((s) => s.id === p.id);
  const cover = stage?.shot || p.coverImage;
  const tint = stage && !stage.dark ? stage.ground : '#E6EAF3';
  const shots = (p.screenCategories || []).flatMap((c) => c.screens);
  const next = PROJECTS_DATA[(PROJECTS_DATA.indexOf(p) + 1) % PROJECTS_DATA.length];
  const links = [
    p.liveUrl && ['Open the live site', p.liveUrl],
    p.githubUrl && ['See the code', p.githubUrl.replace(/\.git$/, '')],
    p.hfUrl && ['Model on Hugging Face', p.hfUrl],
    p.wandbUrl && ['Training runs', p.wandbUrl],
    ...(p.colabUrls || []).map((c) => [c.label, c.url]),
  ].filter(Boolean);
  const facts = [p.role, stage?.team ? 'team of four' : p.isTeam ? p.team : null, p.year].filter(Boolean).join(', ');

  // The picture travels from where it was to the top of the page
  const fly = useCallback((back) => {
    const start = from.current?.isConnected && from.current.getBoundingClientRect();
    if (isStill() || !start || !inView(start)) return box.current.animate({ opacity: back ? [1, 0] : [0, 1] }, { duration: isStill() ? 0 : 200, fill: 'both' }).finished;
    const end = top.current.getBoundingClientRect();
    const away = `translate(${start.left + start.width / 2 - end.left - end.width / 2}px, ${start.top + start.height / 2 - end.top - end.height / 2}px) scale(${start.width / end.width})`;
    const frames = (a, b) => (back ? [b, a] : [a, b]);
    const o = { duration: back ? 420 : 600, easing: EASE, fill: 'both' };
    box.current.querySelectorAll('[data-late]').forEach((el) => el.animate({ opacity: frames(0, 1), transform: frames('translateY(24px)', 'none') }, back ? { ...o, duration: 160 } : { ...o, delay: 180, duration: 420 }));
    box.current.querySelector('.case-ground').animate({ opacity: frames(0, 1) }, { ...o, duration: back ? 420 : 320 });
    return top.current.animate({ transform: frames(away, 'none') }, o).finished;
  }, [from]);

  useLayoutEffect(() => {
    box.current.focus({ preventScroll: true });
    fly(false);
    const was = document.title;
    document.title = `${p.title}, David Kurniawan`;
    return () => { document.title = was; };
  }, [fly, p]);

  const leave = useCallback(async () => {
    if (box.current.scrollTop > window.innerHeight * 0.4) from.current = null; // the picture is out of sight
    await fly(true);
    onClose();
  }, [fly, from, onClose]);

  useEffect(() => {
    const key = (e) => e.key === 'Escape' && !document.querySelector('dialog[open]') && leave();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [leave]);

  const picture = (s) => (
    <button key={s.src} type="button" className="shot" onClick={() => setView(shots.indexOf(s))}>
      <img src={small(s.src)} alt={s.caption} loading="lazy" decoding="async" /><span className="small">{s.caption}</span>
    </button>
  );
  const decisions = p.process || [];

  return (
    <div className="case" ref={box} role="dialog" aria-modal="true" aria-label={p.title} tabIndex={-1} data-lenis-prevent style={{ '--tint': tint }}>
      <div className="case-ground" aria-hidden="true" />
      <div className="case-bar" data-late=""><div className="wrap"><button type="button" className="btn btn-quiet" onClick={leave}><Left /> Back</button><span>{p.title}</span></div></div>

      <div className="wrap case-top">
        <div data-late="">
          <h1>{p.title}</h1>
          {p.rank && <p className="lead"><strong>{p.rank.result}, {p.rank.event}</strong></p>}
          <p className="lead">{p.synopsis}</p>
          <p className="small">{facts}</p>
          <div className="row">{links.slice(0, 2).map(([name, href], i) => <a key={href} className={i ? 'btn btn-quiet' : 'btn'} href={href} target="_blank" rel="noreferrer">{name} <Out /></a>)}</div>
        </div>
        <div className="case-cover" ref={top}><i /><i /><i /><img src={small(cover)} srcSet={srcSet(cover)} sizes="(min-width: 900px) 700px, 92vw" alt="" /></div>
      </div>

      <div data-late="">
        <section className="wrap case-two">
          <div><h2>The problem</h2><p>{p.problem}</p></div>
          <div><h2>What {p.isTeam ? 'we' : 'I'} built</h2><p>{p.solution}</p></div>
        </section>

        <section className="wrap case-part"><h2>How it works</h2><Workflow workflow={p.workflow} /></section>

        {p.id === 'kerjacerdas' && <section className="wrap case-part"><h2>Try the score</h2><ProofScore /></section>}

        {decisions.length > 0 && (
          <section className="wrap case-part">
            <h2>Decisions</h2>
            <div className="asks">{decisions.map((d, i) => <details key={d.decision} open={i === 0}><summary>{d.decision}</summary><p>{d.reasoning}</p></details>)}</div>
          </section>
        )}

        {MEASURED[p.id] && (
          <section className="wrap case-part"><h2>What was measured</h2><dl className="measured">{MEASURED[p.id].map(([n, what]) => <div key={n}><dt>{n}</dt><dd>{what}</dd></div>)}</dl></section>
        )}

        {p.walkthrough && (
          <section className="wrap case-part"><h2>{p.film ? 'The film' : 'A walkthrough'}</h2>
            <video controls preload="none" playsInline poster={p.walkthrough.poster} src={p.walkthrough.src} />
          </section>
        )}

        {shots.length > 0 && (
          <section className="wrap case-part"><h2>Screens</h2>
            <div className="shots">{shots.slice(0, 4).map(picture)}</div>
            {shots.length > 4 && <More label="More screens"><div className="shots">{shots.slice(4).map(picture)}</div></More>}
          </section>
        )}

        <section className="wrap case-part">
          <More label="How each part works"><dl className="parts">{p.parts.map((x) => <div key={x.title}><dt>{x.title}</dt><dd>{x.text}</dd></div>)}</dl></More>
          {links.length > 2 && <p className="links">{links.slice(2).map(([name, href]) => <a key={href} className="link" href={href} target="_blank" rel="noreferrer">{name} <Out /></a>)}</p>}
        </section>

        <div className="wrap case-end"><button type="button" onClick={() => onNext(next)}><span className="small">Next project</span><strong>{next.title}</strong></button></div>
      </div>
      {view != null && <Lightbox items={shots} index={view} onClose={() => setView(null)} onIndex={setView} />}
    </div>
  );
}
