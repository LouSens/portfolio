import React, { useEffect, useRef } from 'react';
import { LID, STAGE } from '../../data/mainProjects';
import { GITHUB_USER } from '../../data/portfolioData';
import { useCommits } from '../../utils/github';
import { Out } from '../Icons';
import Slab from '../Slab';
import Hello from './Hello';
import { drawDays, yearPoints } from './days';
import { camera, deck, fit } from './space';

/* The same content as the stage with nothing pinned and nothing moving: for reduced motion and for very low windows */
function Year() {
  const ref = useRef(null);
  useEffect(() => {
    const draw = () => {
      const c = ref.current;
      const see = { vw: c.clientWidth, vh: c.clientHeight, persp: 1500 };
      c.width = see.vw * 2;
      c.height = see.vh * 2;
      const W = 700;
      const onDeck = deck(74, W * 0.3125);
      const turn = see.vw < 600 ? 50 : 24;
      const pose = fit({ x: 0, y: 0, z: -60, rx: -26, ry: 0, rz: 0, s: 1 }, () => yearPoints(W, turn, onDeck), { l: 34, r: see.vw - 14, t: 40, b: see.vh - 24 }, see);
      const ctx = c.getContext('2d');
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      drawDays(ctx, { W, turn, cam: camera(pose, see), onDeck, rise: 1, r: 1, phone: see.vw < 600, wide: see.vw });
    };
    const ro = new ResizeObserver(draw);
    ro.observe(ref.current);
    document.fonts?.ready.then(() => ref.current && draw());
    return () => ro.disconnect();
  }, []);
  return <canvas ref={ref} className="plain-year" aria-hidden="true" />;
}

export default function Plain() {
  const [commits] = useCommits();
  return (
    <>
      <Hello plain />
      <div id="work">
        {STAGE.map((s) => (
          <section key={s.id} className={`plain-one ${s.dark ? 'dark' : ''}`} style={{ background: s.ground }}>
            <div className="wrap">
              <div className="words-still">
                <h2>{s.project.title}</h2>
                <p className="lead">{s.line}</p>
                <ul>{[['On screen', s.see], ['How it decides', s.how], ['What it runs on', s.runs.join(', ')]].map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}</ul>
                <a className="btn" href={`#project=${s.id}`}>Read the case study</a>
                {s.team && <p className="small">{s.team}</p>}
              </div>
              <Slab src={s.shot} alt={`${s.project.title} on screen`} sizes="(min-width: 900px) 600px, 92vw" />
            </div>
          </section>
        ))}
      </div>
      <section id="stack" className="sec wrap plain-tools">
        <h2>Tools I work with</h2>
        <p className="lead">{LID.join(', ')}</p>
        <button type="button" className="link" onClick={() => window.dispatchEvent(new Event('all-tools'))}>See all tools</button>
      </section>
      <section id="github" className="wrap">
        <h2>A year of commits</h2>
        <p className="lead">Every block is a day. {commits.total} commits in {commits.repositories} repositories since {commits.since}.</p>
        <Year />
        <a className="link" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer">See my GitHub <Out /></a>
      </section>
    </>
  );
}
