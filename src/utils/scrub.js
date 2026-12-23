/* Movement tied to the scroll position. `build` returns rows of [element, keyframes, from, to] in page pixels.
   Browsers with scroll timelines run it off the main thread; the others get the same movement from a scroll listener. */
export function scrub(build) {
  if (window.matchMedia('(prefers-reduced-motion: reduce), (max-height: 519px)').matches) return () => {};
  const native = 'ScrollTimeline' in window;
  let moves = [];
  let raf = 0;
  let timer;
  let width = window.innerWidth;

  const draw = () => {
    raf = 0;
    moves.forEach(({ a, from, to }) => { a.currentTime = Math.min(1, Math.max(0, (window.scrollY - from) / (to - from))) * 1000; });
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const clear = () => moves.forEach(({ a }) => a.cancel());
  const make = () => {
    clear();
    moves = build().map(([el, frames, from, to]) => {
      if (native) {
        return { a: el.animate(frames, { fill: 'both', timeline: new window.ScrollTimeline({ source: document.documentElement }), rangeStart: `${Math.round(from)}px`, rangeEnd: `${Math.round(to)}px` }) };
      }
      const a = el.animate(frames, { fill: 'both', duration: 1000 });
      a.pause();
      return { a, from, to };
    });
    if (!native) draw();
  };
  // A phone's address bar changes the height all the time; only a new width or a big change counts
  let height = window.innerHeight;
  const resize = () => {
    if (window.innerWidth === width && Math.abs(window.innerHeight - height) < 140) return;
    width = window.innerWidth;
    height = window.innerHeight;
    clearTimeout(timer);
    timer = setTimeout(make, 150);
  };
  make();
  window.addEventListener('resize', resize);
  if (!native) window.addEventListener('scroll', ask, { passive: true });
  return () => {
    clear();
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    window.removeEventListener('scroll', ask);
  };
}

/* Distance from the top of the page, without transforms */
export const topOf = (el) => {
  let y = 0;
  for (let e = el; e; e = e.offsetParent) y += e.offsetTop;
  return y;
};
