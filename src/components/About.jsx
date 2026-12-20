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

/* Only what the first screen does not say: the photo on one side, the facts and counts on the other. */
export default function About() {
  return (
    <div className="wrap">
      <div className="head"><h2>About</h2></div>
      <div className="bento">
        <figure className="about-photo">
          <img src={small(photo.src)} srcSet={srcSet(photo.src)} sizes="(min-width: 900px) 580px, 92vw" alt={photo.caption} loading="lazy" decoding="async" />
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
    </div>
  );
}
