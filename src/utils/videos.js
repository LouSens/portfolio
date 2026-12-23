/* Demo videos. Nothing is fetched before it is on screen, a phone plays one at a time, and a slow phone, data saver or
   reduced motion shows pictures with a play button instead. */
const is = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches;
const net = (typeof navigator !== 'undefined' && navigator.connection) || {};
const device = typeof navigator !== 'undefined' ? navigator : {};

export const phone = is('(max-width: 680px)');
export const lite = is('(prefers-reduced-motion: reduce)') || !!net.saveData || /2g|3g/.test(net.effectiveType || '')
  || (device.deviceMemory || 8) <= 2 || (device.hardwareConcurrency || 8) <= 2;

export function play(box, wide) {
  let v = box.querySelector('video');
  if (!v) {
    v = document.createElement('video');
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = 'auto';
    v.tabIndex = -1;
    v.src = `/show/${box.dataset.v}-${wide && !phone && !lite ? 'l' : 's'}.mp4`;
    v.onplaying = () => {
      v.classList.add('on');
      box.classList.add('playing');
    };
    box.append(v);
  }
  v.play().catch(() => {});
}

export function drop(box) {
  const v = box?.querySelector('video');
  if (!v) return;
  v.pause();
  box.classList.remove('playing');
  v.removeAttribute('src');
  v.load();
  v.remove();
}

const seen = new Map();
let timer;

/* The videos most in view play; an open project or case study stops the ones behind it */
export function choose() {
  const busy = document.hidden || document.querySelector('dialog[open], .case');
  const best = [...seen].filter(([, r]) => r > 0.55).sort((a, b) => b[1] - a[1]).slice(0, phone ? 1 : 3).map(([el]) => el);
  seen.forEach((_, box) => {
    if (!busy && best.includes(box)) play(box, !!box.closest('.big'));
    else if (phone) drop(box);
    else box.querySelector('video')?.pause();
  });
}

export function watch(boxes) {
  if (lite) return () => {};
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => seen.set(e.target, e.intersectionRatio));
    clearTimeout(timer);
    timer = setTimeout(choose, 180);
  }, { threshold: [0, 0.3, 0.6, 0.9] });
  boxes.forEach((b) => io.observe(b));
  document.addEventListener('visibilitychange', choose);
  return () => {
    io.disconnect();
    clearTimeout(timer);
    seen.clear();
    document.removeEventListener('visibilitychange', choose);
  };
}
