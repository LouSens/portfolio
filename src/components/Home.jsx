import React, { lazy, Suspense, useEffect, useState } from 'react';
import Stage from './stage/Stage';
import Plain from './stage/Plain';
import { setActiveRoom } from '../utils/roomStore';

const Below = lazy(() => import('./Below'));
const STILL = '(prefers-reduced-motion: reduce), (max-height: 519px)';
const IDS = ['work', 'stack', 'github', 'more', 'about', 'awards', 'inquire'];

export default function Home({ onOpenProject }) {
  const [still, setStill] = useState(() => window.matchMedia(STILL).matches);
  useEffect(() => {
    const mq = window.matchMedia(STILL);
    const change = () => setStill(mq.matches);
    mq.addEventListener('change', change);
    return () => mq.removeEventListener('change', change);
  }, []);

  // Tell the menu which part is in front of you; the stage does this for its own scenes
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActiveRoom(e.target.id)), { rootMargin: '-40% 0px -55% 0px' });
    const watch = () => IDS.forEach((id) => document.getElementById(id) && io.observe(document.getElementById(id)));
    watch();
    const retry = setTimeout(watch, 1200); // the sections that load later
    return () => {
      clearTimeout(retry);
      io.disconnect();
    };
  }, []);

  return (
    <>
      {still ? <Plain /> : <Stage onOpenProject={onOpenProject} />}
      <Suspense fallback={<div style={{ minHeight: '50svh' }} />}><Below /></Suspense>
    </>
  );
}
