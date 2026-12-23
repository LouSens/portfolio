import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PROJECTS_DATA } from '../data/projects';
import { FEATURED, MEASURED } from '../data/showcase';
import { small, srcSet } from '../utils/img';
import { choose } from '../utils/videos';
import Lightbox from './Lightbox';
import ProofScore from './ProofScore';
import Shot from './Shot';
import Workflow from './Workflow';
import { Left } from './Icons';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SIZES = '(max-width: 1000px) 100vw, 760px';

export default function CaseStudy({ id, onClose, onNext }) {
  const p = PROJECTS_DATA.find((x) => x.id === id);
  const box = useRef(null);
  const [view, setView] = useState(null);
  const film = FEATURED.find((f) => f.id === p.id);
  const shots = (p.screenCategories || []).flatMap((c) => c.screens);
  const next = PROJECTS_DATA[(PROJECTS_DATA.indexOf(p) + 1) % PROJECTS_DATA.length];
  const links = [
    p.liveUrl && ['Open the app', p.liveUrl],
    p.githubUrl && ['See the code', p.githubUrl.replace(/\.git$/, '')],
    p.hfUrl && ['Model on Hugging Face', p.hfUrl],
    p.wandbUrl && ['Training runs', p.wandbUrl],
    ...(p.colabUrls || []).map((c) => [c.label, c.url]),
  ].filter(Boolean);
  const facts = [
    p.rank && ['Result', `${p.rank.result}, ${p.rank.event}`],
    ['My part', film?.part || [p.role, p.isTeam && p.team].filter(Boolean).join(', ')],
    ['When', p.year],
  ].filter(Boolean);

  useLayoutEffect(() => {
    const was = document.title;
    document.title = `${p.title}, David Kurniawan`;
    box.current.focus({ preventScroll: true });
    if (!still()) box.current.animate({ opacity: [0, 1], transform: ['translateY(40px)', 'none'] }, { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
    choose();
    return () => {
      document.title = was;
      setTimeout(choose);
    };
  }, [p]);

  const leave = useCallback(async () => {
    if (!still()) await box.current.animate({ opacity: [1, 0], transform: ['none', 'translateY(40px)'] }, { duration: 180, easing: 'ease-in', fill: 'forwards' }).finished;
    onClose();
  }, [onClose]);

  useEffect(() => {
    const key = (e) => e.key === 'Escape' && !document.querySelector('dialog[open]') && leave();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [leave]);

  const pictures = (list) => (
    <div className="pics">
      {list.map((s) => (
        <button key={s.src} type="button" onClick={() => setView(shots.indexOf(s))}>
          <img src={small(s.src)} alt="" loading="lazy" decoding="async" /><span>{s.caption}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="case" ref={box} role="dialog" aria-modal="true" aria-label={p.title} tabIndex={-1} style={{ '--g': film?.ground || '#f3f4f7' }}>
      <div className="case-bar"><button type="button" className="btn pale" onClick={leave}><Left /> Back</button></div>

      <header className="case-top">
        <div className="wrap">
          <div>
            <h1>{p.title}</h1>
            <p>{p.synopsis}</p>
            <div className="act">{links.map(([name, href], i) => <a key={href} className={i ? 'btn pale' : 'btn'} href={href} target="_blank" rel="noopener">{name}</a>)}</div>
          </div>
          {film ? <Shot id={p.id} title={p.title} sizes={SIZES} own /> : <div className="shot"><img src={small(p.coverImage)} srcSet={srcSet(p.coverImage)} sizes={SIZES} alt="" /></div>}
          <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </header>

      <div className="wrap">
        <section><h2>The problem</h2><p>{p.problem}</p></section>
        <section><h2>What {p.isTeam ? 'we' : 'I'} built</h2><p>{p.solution}</p></section>
        <section><h2>How it works</h2><Workflow workflow={p.workflow} /></section>
        {p.id === 'kerjacerdas' && <section><h2>Try the score</h2><ProofScore /></section>}
        {MEASURED[p.id] && <section><h2>What was measured</h2><dl className="measured">{MEASURED[p.id].map(([n, what]) => <div key={n}><dt>{n}</dt><dd>{what}</dd></div>)}</dl></section>}
        {shots.length > 0 && (
          <section><h2>Screens</h2>
            <div>
              {pictures(shots.slice(0, 4))}
              {shots.length > 4 && <details><summary>More screens</summary>{pictures(shots.slice(4))}</details>}
            </div>
          </section>
        )}
        {p.process?.length > 0 && <section><h2>Decisions</h2><div>{p.process.map((d) => <details key={d.decision}><summary>{d.decision}</summary><p>{d.reasoning}</p></details>)}</div></section>}
        <section><h2>The parts</h2><div>{p.parts.map((x) => <details key={x.title}><summary>{x.title}</summary><p>{x.text}</p></details>)}</div></section>
        <button type="button" className="case-next" onClick={() => onNext(next.id)}><span>Next project</span><strong>{next.title}</strong></button>
      </div>
      {view != null && <Lightbox items={shots} index={view} onClose={() => setView(null)} onIndex={setView} />}
    </div>
  );
}
