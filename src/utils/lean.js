import { useEffect, useRef } from 'react';

/* Things under the stage stay in the same room: they lie back when they come in and stand up as you reach them.
   Sets --k on every [data-lean] inside, 0 when it enters at the bottom, 1 when it is up. */
export function useLean() {
  const root = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const seen = new Set();
    let raf = 0;
    const draw = () => {
      raf = 0;
      const h = window.innerHeight;
      seen.forEach((el) => {
        const top = el.parentElement.getBoundingClientRect().top;
        const k = Math.min(1, Math.max(0, (h - top) / (h * 0.75)));
        el.style.setProperty('--k', (1 - (1 - k) ** 2).toFixed(3));
      });
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target.firstElementChild) : seen.delete(e.target.firstElementChild)));
      ask();
    }, { rootMargin: '10% 0px' });
    // The parent is watched, not the leaning thing: its own box moves with the lean
    root.current.querySelectorAll('[data-lean]').forEach((el) => io.observe(el.parentElement));
    window.addEventListener('scroll', ask, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', ask);
    };
  }, []);
  return root;
}
