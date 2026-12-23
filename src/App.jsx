import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';
import { PROJECTS_DATA } from './data/portfolioData';
import { homeUrl } from './utils/route';
import { setLenis } from './utils/scroll';

const CaseStudy = lazy(() => import('./components/CaseStudy'));
const inAddress = () => {
  const id = window.location.hash.startsWith('#project=') && window.location.hash.slice(9).toLowerCase();
  return (id && PROJECTS_DATA.find((p) => p.id.toLowerCase() === id || p.slug.toLowerCase() === id)) || null;
};

export default function App() {
  const lenis = useRef(null);
  const [project, setProject] = useState(inAddress);
  // The screen it was opened from: the case study grows out of it, and goes back into it
  const from = useRef(null);
  // True when the page is one step back in the history, so closing is the same as the back button
  const stepBack = useRef(false);

  // Smooth scroll for the wheel. Phones already scroll smoothly, and reduced motion means none.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches) return undefined;
    const l = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)) });
    lenis.current = l;
    setLenis(l);
    let raf = requestAnimationFrame(function run(time) {
      l.raf(time);
      raf = requestAnimationFrame(run);
    });
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
      setLenis(null);
    };
  }, []);

  // The address is the state: #project=<id> shows a case study, anything else shows the page
  useEffect(() => {
    const read = () => {
      const next = inAddress();
      if (next) stepBack.current = true;
      setProject((was) => {
        if (next && !was) from.current = document.activeElement?.closest?.('a, button')?.querySelector('img') || null;
        return next;
      });
    };
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  useEffect(() => {
    if (project) lenis.current?.stop();
    else lenis.current?.start();
    document.documentElement.classList.toggle('locked', !!project);
  }, [project]);

  const open = useCallback((p, picture) => {
    from.current = picture || null;
    stepBack.current = true;
    window.history.pushState(null, '', `#project=${p.id}`);
    setProject(p);
  }, []);
  // Going on to the next project stays one step in the history
  const next = useCallback((p) => {
    from.current = null;
    window.history.replaceState(null, '', `#project=${p.id}`);
    setProject(p);
  }, []);
  const close = useCallback(() => {
    if (stepBack.current) {
      stepBack.current = false;
      window.history.back();
      return;
    }
    window.history.replaceState(null, '', homeUrl());
    setProject(null);
  }, []);

  return (
    <div id="top">
      <div inert={project ? '' : undefined}>
        <Navbar />
        <main><Home onOpenProject={open} /></main>
        <Footer />
      </div>
      {project && (
        <Suspense fallback={null}>
          <CaseStudy key={project.id} project={project} from={from} onClose={close} onNext={next} />
        </Suspense>
      )}
    </div>
  );
}
