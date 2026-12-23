/* One place that moves the page, with or without Lenis. */
let lenis = null;
export const setLenis = (l) => { lenis = l; };
export const hasLenis = () => !!lenis;

export const isStill = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const cut = (y) => {
  window.scrollTo({ top: y, behavior: 'instant' });
  lenis?.scrollTo(y, { immediate: true, force: true });
};

/* Go to a place on the page. From far away the page cuts to just before it and plays only the arrival, so nobody has
   to sit through every scene in between. */
export function glideTo(y, { instant = false } = {}) {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const to = Math.max(0, Math.min(max, y));
  if (instant || isStill()) return cut(to);
  const gap = to - window.scrollY;
  const run = window.innerHeight * 0.45;
  if (Math.abs(gap) > window.innerHeight * 1.6) cut(to - Math.sign(gap) * run);
  if (lenis) lenis.scrollTo(to, { duration: 0.9, force: true });
  else window.scrollTo({ top: to, behavior: 'smooth' });
}

export const glideToId = (id, opts) => {
  const el = document.getElementById(id);
  if (!el) return false;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  glideTo(el.getBoundingClientRect().top + window.scrollY - margin, opts);
  return true;
};
