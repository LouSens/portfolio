import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AROUND, LID, STAGE } from '../../data/mainProjects';
import { GITHUB_USER } from '../../data/portfolioData';
import { small, srcSet } from '../../utils/img';
import { glideTo } from '../../utils/scroll';
import Hello from './Hello';
import { Out } from '../Icons';
import { ICONS } from './icons';
import { busiest, dayName } from './days';
import { useCommits } from '../../utils/github';
import { at, TOTAL, runStage } from './run';

const KEPT_EDGES = [1, 2, 3, 4, 5, 6, 7];

/* A block that stands on a layer: a top and the two sides you can see. Its height is a weight, not decoration. */
const Block = ({ h, className = '', children }) => (
  <span className={`box ${className}`} style={{ '--h': h }}><i className="box-side" /><i className="box-end" /><b>{children}</b></span>
);

// Example futures for RADAR's middle layer: the shape of a simulation, drawn the same way every time, no figures on it
const futures = () => {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
  return Array.from({ length: 21 }, () => {
    let y = 50;
    let d = 'M0 50';
    for (let x = 5; x <= 100; x += 5) d += `L${x} ${(y += rand() * 13).toFixed(1)}`;
    return d;
  });
};

function Layers({ s }) {
  const paths = useMemo(() => (s.paths ? futures() : []), [s]);
  return (
    <>
      <div className="shade" />
      <div className="plate plate-low"><em>What it runs on</em><div className="runs">{s.runs.map((r) => <Block key={r} h={10}>{r}</Block>)}</div></div>
      <div className="plate plate-mid">
        <em>How it decides</em>
        {s.blocks && <div className="weights">{s.blocks.map(([n, name], i) => <Block key={name} h={n} className={n === Math.max(...s.blocks.map((b) => b[0])) ? 'top' : ''}><strong>{n}%</strong>{name}</Block>)}</div>}
        {s.paths && (
          <>
            <div className="futures">{[0, 1, 2].map((k) => (
              <svg key={k} viewBox="0 0 100 100" preserveAspectRatio="none">{paths.filter((_, i) => i % 3 === k).map((d, i) => <path key={d} d={d} className={k === 2 && i === 3 ? 'top' : ''} />)}</svg>
            ))}</div>
            <div className="runs">{s.paths.map((r) => <Block key={r} h={10}>{r}</Block>)}</div>
          </>
        )}
      </div>
    </>
  );
}

const Screen = ({ s, first }) => (
  <>
    <img src={small(s.shot)} srcSet={srcSet(s.shot, 1600)} sizes="(max-width: 899px) 84vw, 54vw" alt="" decoding="async" fetchpriority={first ? 'high' : undefined} loading={first ? 'eager' : 'lazy'} draggable={false} />
    <img className="second" src={small(s.second)} srcSet={srcSet(s.second, 1600)} sizes="(max-width: 899px) 84vw, 54vw" alt="" decoding="async" loading="lazy" draggable={false} />
  </>
);

/* One pinned screen for the first view, the three projects, the laptop and the year. It is one room: the first project
   is already lying there when you arrive, the last one becomes the laptop, and the keys become the days. */
export default function Stage({ onOpenProject }) {
  const root = useRef(null);
  const go = useRef(null);
  const [commits] = useCommits();
  const [touch] = useState(() => window.matchMedia('(hover: none)').matches);

  useEffect(() => {
    const stage = runStage(root.current);
    go.current = stage;
    return stage.stop;
  }, []);

  const jump = (t) => glideTo(root.current.offsetTop + t * go.current.height());
  const open = (s, k) => onOpenProject(s.project, root.current.querySelectorAll('.front')[k]);
  // Tabbing into words that are not on screen yet brings their scene here
  const reach = (t, from, to) => () => {
    const now = (window.scrollY - root.current.offsetTop) / go.current.height();
    if (now < from || now > to) glideTo(root.current.offsetTop + t * go.current.height(), { instant: true });
  };

  return (
    <div className="travel" ref={root} style={{ '--total': TOTAL }}>
      <span id="work" className="stop" style={{ '--t': at.project(0) }} />
      <span id="stack" className="stop" style={{ '--t': at.tools }} />
      <span id="github" className="stop" style={{ '--t': at.year }} />
      <div className="view">
        <div className="grounds" aria-hidden="true">{[...STAGE.map((s) => s.ground), '#F4F5F8'].map((c, i) => <i key={i} style={{ background: c }} />)}</div>

        <div className="space" aria-hidden="true">
          <div className="world">
            {AROUND.map((a) => <div key={a.src} className="far"><i /><img src={small(a.src)} alt="" decoding="async" fetchpriority="low" draggable={false} /></div>)}
            {STAGE.map((s, k) => (
              <div key={s.id} className={`slab ${k ? '' : 'slab-first'} ${s.dark ? 'slab-dark' : ''}`} style={{ '--mid': s.plates[0], '--low': s.plates[1], '--pop': s.pop }}>
                <Layers s={s} />
                {k === STAGE.length - 1 && <div className="deck">{[4, 3, 2, 1].map((n) => <i key={n} style={{ '--n': n }} />)}<div className="deck-top"><span /></div></div>}
                <div className="lid">
                  {KEPT_EDGES.map((n) => <i key={n} className="edge" />)}
                  <div className="front" onClick={(e) => (touch ? e.currentTarget.classList.toggle('flip') : open(s, k))}>
                    <Screen s={s} first={k === 0} />
                    <span className="shine" />
                    {k === STAGE.length - 1 && <span className="display" />}
                  </div>
                  {k === STAGE.length - 1 && (
                    <div className="tools">{LID.map((name) => <span key={name}><svg viewBox="0 0 24 24"><path d={ICONS[name].path} /></svg>{name}</span>)}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <canvas className="days" aria-hidden="true" />

        <Hello onFocus={reach(0, -1, 0.35)} />

        {STAGE.map((s, k) => (
          <article key={s.id} className={`words ${s.dark ? 'dark' : ''}`} onFocus={reach(at.project(k), at.project(k) - 0.15, at.project(k, 0.82))}>
            <h2>{s.project.title}</h2>
            <p className="lead">{s.line}</p>
            <ol>
              {[['On screen', s.see, 0.2], ['How it decides', s.how, 0.5], ['What it runs on', s.runs.join(', '), 0.67]].map(([name, text, p]) => (
                <li key={name}><button type="button" onClick={() => jump(at.project(k, p))}><strong>{name}</strong><span>{text}</span></button></li>
              ))}
            </ol>
            <div className="words-end">
              <button type="button" className="btn" onClick={() => open(s, k)}>Read the case study</button>
              {s.team && <p className="small">{s.team}</p>}
            </div>
          </article>
        ))}

        <section className="tool-words" onFocus={reach(at.tools, at.tools - 0.3, at.tools + 0.15)}>
          <h2>Tools I work with</h2>
          <ul className="sr">{LID.map((t) => <li key={t}>{t}</li>)}</ul>
          <a href="#all-tools" className="link" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event('all-tools')); }}>See all tools</a>
        </section>

        <section className="year-words" onFocus={reach(at.year, at.year - 0.25, 99)}>
          <h2>A year of commits</h2>
          <p className="lead">Every block is a day. {commits.total} commits in {commits.repositories} repositories since {commits.since}.</p>
          <p className="sr">The busiest day was {dayName(busiest.date)}, with {busiest.count} commits.</p>
          <a className="link" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer">See my GitHub <Out /></a>
        </section>

        <nav className="dots" aria-label="Go to">
          {[...STAGE.map((s, k) => [s.project.title, at.project(k)]), ['Tools', at.tools], ['Commits', at.year]].map(([name, t]) => (
            <button key={name} type="button" onClick={() => jump(t)}><span>{name}</span></button>
          ))}
        </nav>
      </div>
    </div>
  );
}
