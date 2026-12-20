import React from 'react';
import { ABOUT, ACHIEVEMENTS, EARLIER_WORK, PROJECTS_DATA, DIGDAYA } from '../data/portfolioData';
import { MARKS } from './Icons';
import { small, srcSet } from '../utils/img';

// Counted from the data on this site, so they change when the lists do. Studying and building since Sept 2024.
const YEARS = Math.max(1, Math.floor((Date.now() - new Date('2024-09-01').getTime()) / (365.25 * 24 * 3600 * 1000)));
const COUNTS = [
  [YEARS, 'years studying and building'],
  [PROJECTS_DATA.length + EARLIER_WORK.length, 'projects and apps built'],
  [ACHIEVEMENTS.length, 'awards and results'],
];
const photo = DIGDAYA.photos.find((p) => p.src.includes('demo-tablet'));

/* Who I am, as one bento grid: the introduction leads, the photo stands beside it, the facts and counts sit below. */
export default function About() {
  return (
    <div className="wrap bento">
      <div className="tile about-intro">
        <h2>Hi, I&apos;m David.</h2>
        <p>
          I&apos;m an AI student at Xiamen University Malaysia. I like building things end to end: the web app, the backend and the models behind it. In team projects I usually take the backend.
        </p>
      </div>
      <figure className="about-photo">
        <img src={small(photo.src)} srcSet={srcSet(photo.src)} sizes="(min-width: 900px) 480px, 92vw" alt={photo.caption} loading="lazy" decoding="async" />
        <figcaption className="glass">{photo.caption}</figcaption>
      </figure>
      <dl className="tile about-facts">
        {ABOUT.facts.map((f) => (
          <div key={f.label}>{MARKS[f.label]}<dt>{f.label}</dt><dd>{f.value}</dd></div>
        ))}
      </dl>
      <dl className="tile tile-accent about-counts">
        {COUNTS.map(([n, label]) => (
          <div key={label}><dt>{n}</dt><dd>{label}</dd></div>
        ))}
      </dl>
    </div>
  );
}
