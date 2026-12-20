import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileText } from 'lucide-react';
import { AWARD_ART } from './Art';
import PillRow from './PillRow';
import Lightbox from './Lightbox';
import Badge from './Badge';
import More from './More';
import { ACHIEVEMENTS, AWARD_FEATURES, PROJECTS_DATA } from '../data/portfolioData';
import { small, srcSet } from '../utils/img';

const ease = [0.22, 1, 0.36, 1];
const link = 'group inline-flex items-center gap-1.5 py-1.5 text-sm text-[var(--accent)] hover:text-white transition-colors cursor-pointer';

/* The whole record on the home page, one line per result. A row opens in place to show what it was, with the photos,
   slides and certificates that go with it. There is no separate page. */
function Row({ a, open, onToggle, onLightbox }) {
  const project = a.projectId && PROJECTS_DATA.find((p) => p.id === a.projectId);
  const feature = a.feature && AWARD_FEATURES.find((f) => f.id === a.feature);
  const images = feature ? [feature.lead, ...(feature.photos || []).filter((p) => p.type !== 'video')].filter((p) => p?.src) : [];
  const art = AWARD_ART.find(([name]) => name.test(a.title))?.[1];
  const thumb = feature?.thumb || images[0]?.src || (project?.id === 'orion' && '/media/orion/01-splash.jpg') || a.proofs?.[0]?.src;
  const lbItems = images.map((p) => ({ src: p.src, caption: p.caption }));

  return (
    <li className="award">
      <PillRow title={a.title} strong={a.result} line={project ? `${project.title}, ${a.date}` : a.date} image={thumb && small(thumb)} art={art} badge={a.badge || a.result} onClick={onToggle} expanded={open} />

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="overflow-hidden"
          >
            <div className="award-body">
              <div className="award-text">
                <p className="text-xs text-white/50">{a.organizer}</p>
                <p className="mt-2 text-[15px] text-white/75 leading-relaxed">{feature?.summary || a.detail}</p>
                <div className="mt-3 flex flex-wrap gap-x-5">
                  {project && (
                    <button type="button" className={link} onClick={() => { window.location.hash = `project=${project.id}`; }}>
                      Read the {project.title} write-up <ArrowUpRight size={14} />
                    </button>
                  )}
                  {(a.proofs || []).map((pr, i) => (
                    <button key={pr.src} type="button" className={link} onClick={() => onLightbox((a.proofs).map((x) => ({ src: x.src, caption: x.caption })), i)}>
                      {pr.label} <ArrowUpRight size={14} />
                    </button>
                  ))}
                  {[...(a.links || []), ...(feature?.links || [])].map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={link}>
                      <FileText size={14} /> {l.label} <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>

              {images.length > 0 && (
                <div className={`grid gap-2 self-start ${images.length === 3 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                  {images.slice(0, 6).map((p, i) => (
                    <button
                      key={p.src}
                      type="button"
                      onClick={() => onLightbox(lbItems, i)}
                      aria-label={p.caption}
                      className={`overflow-hidden rounded-2xl bg-white/[0.05] cursor-zoom-in ${i === 0 ? 'col-span-full aspect-[16/9]' : 'aspect-[4/3]'}`}
                    >
                      <img src={small(p.src)} alt={p.caption} loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/* The result I am most proud of, with its photos in view */
function Lead({ a, onLightbox }) {
  const { lead, photos } = AWARD_FEATURES.find((f) => f.id === a.feature);
  const project = PROJECTS_DATA.find((p) => p.id === a.projectId);
  const shown = [lead, ...['fekdi-display', 'expo-hall', 'demo-tablet'].map((n) => photos.find((p) => p.src.includes(n)))];
  const photo = (p, i) => (
    <button key={p.src} type="button" onClick={() => onLightbox(shown, i)} aria-label={p.caption}>
      <img src={small(p.src)} srcSet={i ? undefined : srcSet(p.src)} sizes="(min-width: 900px) 680px, 92vw" alt={p.caption} loading="lazy" decoding="async" />
    </button>
  );
  return (
    <article className="award-lead">
      <div className="award-lead-photo">{photo(shown[0], 0)}</div>
      <div className="tile award-lead-text">
        <Badge result={a.result} />
        <h3>{a.title}</h3>
        <p><strong>{a.result}</strong></p>
        <p>{a.detail}</p>
        <button type="button" className={link} onClick={() => { window.location.hash = `project=${project.id}`; }}>{project.title} <ArrowUpRight size={14} /></button>
      </div>
      <div className="award-lead-more">{shown.slice(1).map((p, i) => photo(p, i + 1))}</div>
    </article>
  );
}

const MAIN = 5; // the awards that matter most for work come first in the data

export default function AwardsSection() {
  const [openIdx, setOpenIdx] = useState(-1);
  const [lightbox, setLightbox] = useState(null);
  const show = (items, index) => setLightbox({ items, index });
  const rows = (from, to) => (
    <ol className="rows">
      {ACHIEVEMENTS.slice(from, to).map((a, k) => {
        const i = from + k;
        return <Row key={a.title} a={a} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? -1 : i)} onLightbox={show} />;
      })}
    </ol>
  );

  return (
    <section id="awards" className="sec">
      <div className="wrap">
        <div className="head"><h2>Awards</h2></div>
        <Lead a={ACHIEVEMENTS[0]} onLightbox={show} />
        {rows(1, MAIN)}
        <More label="More awards">{rows(MAIN)}</More>
      </div>
      <AnimatePresence>
        {lightbox && <Lightbox items={lightbox.items} index={lightbox.index} onClose={() => setLightbox(null)} onIndex={(index) => setLightbox((l) => ({ ...l, index }))} />}
      </AnimatePresence>
    </section>
  );
}
