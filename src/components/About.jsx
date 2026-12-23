import React from 'react';
import { ABOUT, DIGDAYA } from '../data/portfolioData';
import Slab from './Slab';

const photo = DIGDAYA.photos.find((p) => p.src.includes('demo-tablet'));

export default function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap about">
        <figure>
          <Slab src={photo.src} alt={photo.caption} sizes="(min-width: 900px) 640px, 92vw" lean />
          <figcaption className="small">{photo.caption}</figcaption>
        </figure>
        <div>
          <h2>About</h2>
          <blockquote className="lead">I expected the engine to be the hard part, but a lot of my time went into UX. The product is not the model, it is the decision it helps someone make.</blockquote>
          <dl className="facts">{ABOUT.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
