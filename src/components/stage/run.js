import { AROUND, STAGE } from '../../data/mainProjects';
import { both, clamp, mix, out, part } from '../../utils/motion';
import { setActiveRoom, setGround } from '../../utils/roomStore';
import { hasLenis } from '../../utils/scroll';
import { blend, camera, css, deck, fit } from './space';
import { drawDays, yearPoints } from './days';

/* The timeline. 1 is one screen of scrolling. The place of the scroll is the place in the scene, so scrolling back
   plays it back. */
const START = 1;
const EACH = 1.25;
const N = STAGE.length;
const LAPTOP = START + EACH * N;
const YEAR = LAPTOP + 0.9;
export const TOTAL = YEAR + 0.95;
export const at = { project: (k, p = 0.2) => START + (k + p) * EACH, tools: LAPTOP + 0.82, year: YEAR + 0.93 };
export const STACK = '(max-width: 899px), (max-aspect-ratio: 21/20)'; // scene above, words below

const LEAN = 74; // the angle of the keyboard half against the lid
const show = (el, o) => {
  el.style.opacity = o;
  el.style.pointerEvents = o > 0.6 ? 'auto' : 'none';
};

export function runStage(root) {
  const $ = (q) => root.querySelector(q);
  const all = (q) => [...root.querySelectorAll(q)];
  const [view, hello, canvas, toolWords, yearWords, dots] = ['.view', '.hello', '.days', '.tool-words', '.year-words', '.dots'].map($);
  const grounds = all('.grounds i');
  const fars = all('.far');
  const words = all('.words').map((el) => ({ el, li: [...el.querySelectorAll('li')] }));
  const slabs = all('.slab').map((el) => {
    const one = (q) => el.querySelector(q);
    return { el, lid: one('.lid'), front: one('.front'), shine: one('.shine'), edges: [...el.querySelectorAll('.edge')], mid: one('.plate-mid'), low: one('.plate-low'), shade: one('.shade'), blocks: [...el.querySelectorAll('.weights .box')], futures: one('.futures'), deck: one('.deck'), display: one('.display'), tools: [...el.querySelectorAll('.tools span')] };
  });
  const marks = [...dots.children];
  const ctx = canvas.getContext('2d');
  const mq = window.matchMedia(STACK);
  const mouse = window.matchMedia('(hover: hover)').matches;

  let g = {}; // sizes of this window
  let y = window.scrollY;
  let [mx, my, px, py] = [0, 0, 0, 0];
  let dirty = true;
  let raf = 0;
  let live = true;
  let spots = [];
  let hover;
  let drawn = false;

  function measure() {
    const vw = view.clientWidth;
    const vh = view.clientHeight;
    const stack = mq.matches;
    const bar = document.querySelector('.nav-bar')?.offsetHeight || 64;
    const W = slabs[0].el.offsetWidth;
    const H = W * 0.625;
    const persp = parseFloat(getComputedStyle(view).getPropertyValue('--persp')) || 1500;
    const wordsH = Math.max(...words.map((w) => w.el.offsetHeight));
    // The free part of the window: beside the words on a laptop, above them on a phone
    const top = bar;
    const bottom = stack ? vh - wordsH - vh * 0.03 : vh;
    const room = bottom - top;
    const homeY = (top + bottom) / 2 - vh / 2;
    const lay = clamp((room * (stack ? 0.88 : 0.95) - 1.95 * vw * 0.08) / (0.633 * W), 0.4, stack ? 0.62 : 0.66);
    const gap = clamp((room * (stack ? 0.88 : 0.95) - 0.633 * W * lay) / 1.95, 24, vw * (stack ? 0.24 : 0.15));
    const flat = Math.min(1, (room * 0.94) / H);
    const see = { vw, vh, persp };
    // Laptop: the slab stands up in the middle, under its title
    const titleB = toolWords.offsetTop + toolWords.offsetHeight;
    const side = stack ? vw * 0.05 : vw * 0.12;
    const onDeck = deck(LEAN, H / 2);
    const depth = W * 0.58;
    const laptop = fit({ x: 0, y: 0, z: -60, rx: -5, ry: 0, rz: 0, s: 1 }, () => [[-W / 2, -H / 2, 0], [W / 2, -H / 2, 0], onDeck(-W / 2, depth, 0), onDeck(W / 2, depth, 0)], { l: side, r: vw - side, t: titleB + 16, b: stack ? Math.min(vh - 28, titleB + 16 + (vw - side * 2) * 0.9) : vh - 36 }, see);
    // Year: the same keys seen from above, running away from you
    const turn = stack ? 64 : 24;
    const area = stack ? { l: vw * 0.04, r: vw * 0.93, t: bar + 24, b: yearWords.offsetTop - 12 } : { l: vw * 0.05, r: vw * 0.95, t: bar + 34, b: vh - 28 };
    const year = fit({ x: 0, y: 0, z: stack ? -500 : -60, rx: -26, ry: 0, rz: 0, s: 1 }, () => yearPoints(W, turn, onDeck), area, see);
    const dpr = Math.min(vw > 1600 ? 1.5 : 2, window.devicePixelRatio || 1);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    view.style.setProperty('--unit', `${((gap * 0.62) / 45 / 1).toFixed(3)}px`);
    g = { vw, vh, stack, W, H, persp, homeX: stack ? 0 : vw * 0.19, homeY, lay, gap, flat, see, laptop, year, turn, dpr, onDeck, depth };
    dirty = true;
  }

  function draw() {
    const { vw, vh, stack, W, persp } = g;
    const t = clamp((y - root.offsetTop) / vh, 0, TOTAL);

    // 1. The camera moves in. Near screens pass faster than far ones, and none of them ever stands behind the name.
    const cam = both(part(t, 0, 1.15)) * 3700;
    AROUND.forEach((a, n) => {
      const el = fars[n];
      const d = a.z + cam;
      const off = t > 1.15 || d > persp * 0.56 || (stack && a.px == null);
      el.style.visibility = off ? 'hidden' : '';
      if (off) return;
      const reach = (persp - a.z) / persp;
      el.style.transform = `translate3d(${(stack ? a.px : a.x) * vw * reach + px * 30}px,${(stack ? a.py : a.y) * Math.max(vh, stack ? 0 : 860) * reach + py * 20}px,${d}px) rotateY(${(stack ? a.px : a.x) < 0 ? 26 : -26}deg)`;
      el.style.opacity = clamp((d + 3600) / 1100) * (1 - part(d, persp * 0.3, persp * 0.55));
    });
    const bye = part(t, 0, 0.75);
    hello.style.transform = `perspective(1500px) translate3d(0,${bye * (stack ? -90 : -30)}px,${bye * (stack ? 130 : 420)}px)`;
    show(hello, 1 - part(t, 0.18, 0.55));

    // 2. The projects
    const now = clamp(Math.floor((t - START + 0.18) / EACH), 0, N - 1);
    const q = part(t, LAPTOP, YEAR);
    const r = part(t, YEAR, TOTAL);
    slabs.forEach((o, k) => {
      const p = (t - START - k * EACH) / EACH;
      const last = k === N - 1;
      const there = (k === 0 || p > -0.14) && (last ? r < 0.45 : p < 1.06);
      o.el.style.visibility = there ? 'visible' : 'hidden';
      if (!there) {
        [o.mid, o.low, o.deck].forEach((e) => { if (e) e.style.visibility = 'hidden'; });
        return;
      }
      const come = k === 0 ? both(part(t, 0.08, 1.1)) : out(part(p, -0.14, 0.14));
      const apart = both(part(p, 0.28, 0.48)) * (1 - both(part(p, 0.74, 0.9)));
      const leave = last ? 0 : part(p, 0.82, 1.06) ** 1.6;
      let pose = {
        x: k === 0 ? mix(0, g.homeX, come) : mix(g.homeX + vw * 0.42, g.homeX, come),
        y: (k === 0 ? mix(vh * (stack ? 0.41 : 0.47), g.homeY, come) : g.homeY) + apart * g.gap * 0.1,
        z: k === 0 ? mix(stack ? -150 : -260, -120, come) : mix(-1700, -120, come),
        rx: mix(k === 0 ? mix(38, 5, come) : 5, stack ? 52 : 54, apart),
        ry: mix(k === 0 ? mix(0, -19, come) : mix(-64, -19, come), 0, apart) + part(p, 0.08, 0.28) * 9 * (1 - apart),
        rz: mix(0, stack ? -30 : -34, apart),
        s: mix(k === 0 ? mix(1, g.flat, come) : g.flat, g.lay, apart),
      };
      pose.x += leave * vw * 0.42;
      pose.y -= leave * vh * 0.35;
      pose.z += leave * 380;
      pose.ry -= leave * 26;
      if (last && q > 0) pose = blend(blend(pose, g.laptop, both(part(q, 0, 0.42))), g.year, both(part(r, 0, 0.5)));
      const calm = 1 - part(r, 0, 0.2);
      pose.rx -= py * 4 * calm;
      pose.ry += px * 6 * calm;
      o.el.style.transform = css(pose);
      o.el.style.opacity = '';

      const gap = g.gap * apart;
      const up = gap * 1.35;
      const gone = 1 - part(leave, 0.5, 0.95);
      const fold = last ? both(part(r, 0, 0.3)) : 0;
      // Whatever lies on top of the layer you read slides back, and the lowest layer comes forward
      const low = both(part(p, 0.57, 0.65)) * (1 - both(part(p, 0.73, 0.8)));
      const aside = both(part(p, 0.44, 0.52)) * (1 - both(part(p, 0.73, 0.8)));
      o.lid.style.transform = `translate3d(0,${-aside * g.H * 0.27}px,${up}px) rotateX(${fold * 86}deg)`;
      const lidShown = (last ? 1 - part(r, 0.14, 0.32) : gone) * (k === 0 ? 1 : part(p, -0.14, -0.06));
      o.front.style.opacity = lidShown;
      o.edges.forEach((e) => { e.style.opacity = lidShown; });
      o.front.style.pointerEvents = k === now && t > 0.9 && q < 0.05 && gone === 1 ? 'auto' : 'none';
      o.shine.style.transform = `translateX(${mix(-100, 100, part(p, 0.02, 0.32))}%)`;
      // The layers only exist while the slab is open; closed, they are inside it
      const layers = apart > 0.001 ? 'visible' : 'hidden';
      o.mid.style.visibility = layers;
      o.low.style.visibility = layers;
      o.mid.style.transform = `translate3d(0,${-low * g.H * 0.27}px,${-15 + gap * 0.1}px)`;
      o.low.style.transform = `translate3d(0,${low * g.H * 0.1}px,${-19 - gap * 0.95}px)`;
      const stand = both(part(p, 0.4, 0.54)) * (1 - both(part(p, 0.7, 0.78)));
      o.blocks.forEach((b, i) => { b.style.transform = `scale3d(1,1,${clamp(out(part(stand, i * 0.12, 0.6 + i * 0.12)), 0.02)})`; });
      if (o.futures) o.futures.style.transform = `scale3d(${clamp(stand, 0.001)},1,1)`;
      o.shade.style.transform = `translate3d(${W * (0.028 + apart * 0.04)}px,${W * (0.055 + apart * 0.03)}px,${-50 - gap * 1.25}px)`;
      o.shade.style.opacity = (STAGE[k].dark ? 0.75 : 0.36) * gone * (1 - part(q, 0, 0.3)) * (k === 0 ? 1 : part(p, -0.1, 0.05));

      // 3. The last screen becomes the laptop: the other half slides out from behind it and swings towards you
      if (last) {
        const slide = both(part(q, 0.16, 0.38));
        const angle = mix(0, LEAN, both(part(q, 0.32, 0.56)));
        o.deck.style.visibility = q > 0.16 && r < 0.4 ? 'visible' : 'hidden';
        o.deck.style.transform = `translateZ(-14px) rotateX(${angle}deg) translateY(${(slide - 1) * 100}%)`;
        o.deck.style.setProperty('--deck', 1 - part(r, 0.12, 0.38));
        o.display.style.opacity = part(q, 0.26, 0.46);
        o.tools.forEach((s, i) => {
          const a = out(part(q, 0.44 + i * 0.02, 0.62 + i * 0.02));
          s.style.opacity = a * (1 - part(r, 0.02, 0.16));
          s.style.transform = `translateZ(${mix(240, 9, a)}px)`;
        });
      }
    });

    // Words. Those of one scene are gone before the next ones come.
    words.forEach(({ el, li }, k) => {
      const p = (t - START - k * EACH) / EACH;
      const a = k === 0 ? part(t, 0.72, 1) : part(p, 0, 0.13);
      const b = part(p, 0.84, 0.93);
      show(el, a * (1 - b));
      el.style.transform = `translateY(${(1 - out(a)) * 44 - b * 44}px)`;
      const step = p < 0.32 ? 0 : p < 0.57 ? 1 : p < 0.78 ? 2 : 0;
      li.forEach((x, i) => x.classList.toggle('on', i === step));
      slabs[k].mid.classList.toggle('on', step === 1);
      slabs[k].low.classList.toggle('on', step === 2);
    });
    const tw = part(q, 0.3, 0.5) * (1 - part(r, 0, 0.12));
    show(toolWords, tw);
    toolWords.style.transform = `translateY(${(1 - out(part(q, 0.3, 0.5))) * 40}px)`;
    const yw = part(r, 0.5, 0.75);
    show(yearWords, yw);
    yearWords.style.transform = `translateY(${(1 - out(yw)) * 40}px)`;

    // 4. The keys, and then the days
    const rise = part(q, 0.52, 0.72);
    if (rise > 0 || drawn) {
      ctx.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
      drawn = rise > 0;
      if (drawn) {
        const pose = blend(g.laptop, g.year, both(part(r, 0, 0.5)));
        const calm = 1 - part(r, 0, 0.2);
        pose.rx -= py * 4 * calm;
        pose.ry += px * 6 * calm;
        spots = drawDays(ctx, { W, turn: g.turn, cam: camera(pose, g.see), onDeck: g.onDeck, rise, r, hover, phone: stack, wide: vw });
      }
    }

    // The ground of the next project rises like a floor, with a slanted edge while it moves
    const into = [part(t, 0.5, 1.02), ...[1, 2].map((k) => part((t - START - k * EACH) / EACH, -0.13, 0.03)), part(q, 0, 0.2)];
    grounds.forEach((el, i) => {
      const w = both(into[i]);
      const covered = (into[i + 1] ?? 0) === 1;
      el.style.visibility = w > 0 && !covered ? 'visible' : 'hidden';
      el.style.transform = `translateY(${(1 - w) * 118}%) skewY(${(1 - w) * -7}deg)`;
    });
    const on = into.reduce((n, w, i) => (both(w) > 0.93 ? i : n), -1);
    const dark = !!STAGE[on]?.dark;
    setGround(on < 0 ? '#F4F5F8' : STAGE[on]?.ground || '#F4F5F8', dark);
    dots.classList.toggle('dark', dark);
    show(dots, part(t, 0.8, 1.05));
    const mark = r > 0.4 ? 4 : q > 0.3 ? 3 : now;
    marks.forEach((b, k) => b.setAttribute('aria-current', k === mark ? 'true' : 'false'));
    if (y < root.offsetTop + (TOTAL + 0.5) * vh) setActiveRoom(t < 0.6 ? 'hero' : r > 0.4 ? 'github' : q > 0.3 ? 'stack' : 'work');
  }

  function tick() {
    raf = requestAnimationFrame(tick);
    if (!live) return;
    const to = window.scrollY;
    const before = y;
    y = hasLenis() ? to : y + (to - y) * 0.16; // Lenis is already smooth
    if (Math.abs(to - y) < 0.4) y = to;
    const [bx, by] = [px, py];
    px += (mx - px) * 0.06;
    py += (my - py) * 0.06;
    if (Math.abs(mx - px) + Math.abs(my - py) < 0.0008) [px, py] = [mx, my];
    if (!dirty && y === before && px === bx && py === by) return;
    dirty = false;
    draw();
  }

  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX / g.vw - 0.5;
    my = e.clientY / g.vh - 0.5;
    let next;
    if (spots.length) {
      const top = view.getBoundingClientRect().top;
      let best = 20;
      spots.forEach(([i, x, yy, , foot]) => {
        const dy = e.clientY - top;
        const d = Math.abs(e.clientX - x) + (dy < yy ? yy - dy : dy > foot ? dy - foot : 0);
        if (d < best) [best, next] = [d, i];
      });
    }
    if (next !== hover) {
      hover = next;
      dirty = true;
    }
  };
  // Nothing runs while the stage is off screen
  const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; dirty = true; });
  io.observe(root);
  const ro = new ResizeObserver(measure);
  ro.observe(view);
  words.forEach((w) => ro.observe(w.el));
  document.fonts?.ready.then(measure);
  if (mouse) window.addEventListener('pointermove', move, { passive: true });
  measure();
  draw();
  root.classList.add('ready');
  // Unpack the pictures of the later scenes while nothing is happening, so none of them has to do it mid-scroll
  const early = setTimeout(() => {
    [...slabs.map((o) => o.front.querySelector('img')), ...slabs.map((o) => o.front.querySelector('.second'))].reduce((wait, img) => wait.then(() => {
      img.loading = 'eager';
      return img.decode?.().catch(() => {});
    }), Promise.resolve()).then(() => {
      // Then let the graphics card draw every later object once, too faint to see
      root.classList.add('warm');
      setTimeout(() => root.classList.remove('warm'), 500);
    });
  }, 1500);
  raf = requestAnimationFrame(tick);

  return {
    height: () => g.vh,
    stop: () => {
      cancelAnimationFrame(raf);
      clearTimeout(early);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', move);
    },
  };
}
