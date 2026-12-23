import React, { lazy, Suspense, useEffect } from 'react';
import Hero from './Hero';
import Projects from './Projects';
import { setActiveRoom } from '../utils/roomStore';

const Below = lazy(() => import('./Below'));
const IDS = ['hero', 'work', 'about', 'awards', 'stack', 'github', 'inquire'];

/* The home page. One idea runs through it: things are piles you open. Nothing takes over the scroll. */
export default function Home({ onOpenProject }) {
  // Tell the navbar which section is in front of you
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
      <Hero onOpenProject={onOpenProject} />
      <section id="work" className="sec"><Projects onOpenProject={onOpenProject} /></section>
      <Suspense fallback={<div className="min-h-[50svh]" />}><Below onOpenProject={onOpenProject} /></Suspense>
    </>
  );
}
