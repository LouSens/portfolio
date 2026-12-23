import React, { useState } from 'react';
import { ACHIEVEMENTS, AWARD_FEATURES, PROJECTS_DATA } from '../data/portfolioData';
import { small } from '../utils/img';
import Lightbox from './Lightbox';
import More from './More';
import Slab from './Slab';
import { Out, Plus } from './Icons';

const MAIN = 5; // the awards that matter most for work come first in the data
const featureOf = (a) => AWARD_FEATURES.find((f) => f.id === a.feature);

/* One result per line. A line opens in place to say what it was, with its photos and papers. */
function Row({ a, open, onToggle, show }) {
  const project = a.projectId && PROJECTS_DATA.find((p) => p.id === a.projectId);
  const f = featureOf(a);
  const pics = f ? [f.lead, ...(f.photos || [])].filter((p) => p?.src && p.type !== 'video').slice(0, 4) : [];
  return (
    <li>
      <button type="button" className="row-link" aria-expanded={open} onClick={onToggle}>
        <span className="row-words"><strong>{a.title}</strong><span>{a.organizer}, {a.date}</span></span>
        <span className="row-end">{a.result}</span>
        <Plus size={20} />
      </button>
      <div className="more-body" data-open={open} inert={open ? undefined : ''}>
        <div>
          <div className="award-open">
            <div>
              <p>{a.detail}</p>
              <p className="links">
                {project && <a className="link" href={`#project=${project.id}`}>{project.title} case study</a>}
                {(a.proofs || []).map((x, i) => <button key={x.src} type="button" className="link" onClick={() => show(a.proofs, i)}>{x.label}</button>)}
                {[...(a.links || []), ...(f?.links || [])].map((l) => <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">{l.label} <Out /></a>)}
              </p>
            </div>
            {pics.length > 0 && <div className="award-pics">{pics.map((p, i) => <button key={p.src} type="button" aria-label={p.caption} onClick={() => show(pics, i)}><img src={small(p.src)} alt={p.caption} loading="lazy" decoding="async" /></button>)}</div>}
          </div>
        </div>
      </div>
    </li>
  );
}

export default function AwardsSection() {
  const [open, setOpen] = useState(-1);
  const [box, setBox] = useState(null);
  const show = (items, index) => setBox({ items, index });
  const rows = (from, to) => (
    <ul className="list">{ACHIEVEMENTS.slice(from, to).map((a, k) => <Row key={a.title} a={a} show={show} open={open === from + k} onToggle={() => setOpen(open === from + k ? -1 : from + k)} />)}</ul>
  );
  const first = ACHIEVEMENTS[0];
  const { lead, photos } = featureOf(first);
  const shown = [lead, ...['fekdi-display', 'expo-hall'].map((n) => photos.find((p) => p.src.includes(n)))];

  return (
    <section id="awards" className="sec">
      <div className="wrap">
        <div className="prize">
          <div className="prize-pics">
            {shown.map((p, i) => <Slab key={p.src} className={`prize-${i}`} src={p.src} alt={p.caption} label={`Open photo: ${p.caption}`} sizes={i ? '320px' : '(min-width: 900px) 640px, 92vw'} lean onClick={() => show(shown, i)} />)}
          </div>
          <div className="prize-words">
            <h2>Awards</h2>
            <h3>{first.title}</h3>
            <p className="lead"><strong>{first.result}</strong></p>
            <p>{first.detail}</p>
            <a className="link" href={`#project=${first.projectId}`}>KerjaCerdas case study</a>
          </div>
        </div>
        {rows(1, MAIN)}
        <More label="More awards">{rows(MAIN)}</More>
      </div>
      {box && <Lightbox items={box.items} index={box.index} onClose={() => setBox(null)} onIndex={(index) => setBox({ ...box, index })} />}
    </section>
  );
}
