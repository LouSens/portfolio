import React, { useState } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion';
import Lightbox from './Lightbox';
import { PHOTOS } from '../data/photos';
import { small } from '../utils/img';

const EVENTS = [...new Set(PHOTOS.map((p) => p.tag))].map((tag) => ({ tag, photos: PHOTOS.filter((p) => p.tag === tag) }));
const radius = typeof window !== 'undefined' && window.matchMedia('(min-width: 900px)').matches ? 28 : 16;
const spring = { type: 'spring', stiffness: 210, damping: 28 };

// The first photo is large with two beside it; whatever is left shares the row below.
const span = (i, n) => (i === 0 ? 'lead' : i < 3 ? (n === 2 ? 'tall' : 'side') : `rest-${n - 3}`);

/* Photos kept as one pile per event. One pile is always spread out; press another and its photos fly out of the pile
   while the open ones gather back into theirs. */
export default function PhotoPiles() {
  const [open, setOpen] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const event = EVENTS[open];

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className="wrap">
          <div className="photos-head">
            <div className="head">
              <h2>Competition photos</h2>
              <p>One pile for each event. Press a pile to spread it out.</p>
            </div>
            <div className="photo-piles">
              {EVENTS.map((e, i) => i !== open && (
                <button key={e.tag} type="button" className="photo-pile" onClick={() => setOpen(i)} aria-label={`Show ${e.photos.length} photos from ${e.tag}`}>
                  <span className="photo-pile-stack">
                    {e.photos.slice(0, 3).map((p, j) => (
                      <motion.img key={p.src} layoutId={p.src} transition={spring} src={small(p.src)} alt="" loading="lazy" decoding="async" style={{ rotate: [-2, 7, -9][j], zIndex: 3 - j, borderRadius: 16 }} />
                    ))}
                  </span>
                  <span className="photo-pile-name">{e.tag}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="spread" data-count={event.photos.length}>
            {event.photos.map((p, i) => (
              <motion.button
                key={p.src} type="button" className={`spread-${span(i, event.photos.length)}`} onClick={() => setLightbox(i)} aria-label={`Enlarge: ${p.caption}`}
                initial={i < 3 ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: i < 3 ? 0 : 0.1 + i * 0.03 }}
              >
                <motion.img layoutId={i < 3 ? p.src : undefined} transition={spring} src={small(p.src)} alt={p.caption} loading="lazy" decoding="async" style={{ rotate: 0, borderRadius: radius }} />
                {i === 0 && <span key={event.tag} className="notch notch-left">{event.tag}</span>}
              </motion.button>
            ))}
          </div>
        </div>
      </LayoutGroup>
      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox items={event.photos.map((p) => ({ src: p.src, caption: `${p.caption}, ${p.tag}` }))} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
