import React, { useEffect, useRef } from 'react';
import { drop, lite, play } from '../utils/videos';

/* A project's picture, and its demo video on top once that may play. `own` is for an opened project: its video starts by
   itself, or with the play button where videos do not. */
export default function Shot({ id, title, sizes, own = false }) {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current;
    if (own && !lite) play(el, true);
    return () => drop(el);
  }, [own]);
  return (
    <div className="shot" data-v={id} ref={box}>
      <img src={`/show/p-${id}-s.webp`} srcSet={`/show/p-${id}-s.webp 640w, /show/p-${id}-l.webp 1280w`} sizes={sizes} width="1280" height="800" alt={`The ${title} app`} loading="lazy" decoding="async" />
      {own ? <button type="button" className="play" aria-label="Play the demo" onClick={() => play(box.current, true)} /> : <span className="play" />}
    </div>
  );
}
