import SNAPSHOT from '../../data/githubSnapshot.json';
import { both, clamp, mix, out, part } from '../../utils/motion';

/* The keys of the laptop and the days of the year are the same blocks. Every key splits into the days that were typed
   on it, and each day then grows as tall as its commits. */
const DAYS = SNAPSHOT.days;
const TOP = Math.max(...DAYS.map((d) => d.count));
const PEAK = DAYS.findIndex((d) => d.count === TOP);
const COLS = 15;
const KEYS = COLS * 5;
const WEEKS = Math.ceil(DAYS.length / 7);
const D = Math.PI / 180;
const KEY = [44, 53, 78];
const LOW = [158, 180, 238];
const HIGH = [30, 62, 190];
const NONE = [208, 214, 226];

export const dayName = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const label = (d) => `${dayName(d.date)}: ${d.count || 'no'} commit${d.count === 1 ? '' : 's'}`;
export const busiest = DAYS[PEAK];

const cell = (W) => W * 0.024;
const middle = (W) => W * 0.29;

// The outer points of the finished year, to size it to the window
export function yearPoints(W, turn, onDeck) {
  const c = cell(W);
  const vc = middle(W);
  const [s, k] = [Math.sin(turn * D), Math.cos(turn * D)];
  const at = (w, r, n) => {
    const u = (w - WEEKS / 2) * c;
    const v = (r - 3.5) * c;
    return onDeck(u * k - v * s, vc + u * s + v * k, n);
  };
  return [at(0, 0, 0), at(WEEKS, 0, 0), at(WEEKS, 7, 0), at(0, 7, 0), at(PEAK / 7, 3, c * 9.5), at(1, 3, c * 6), at(WEEKS, 0, c * 5)];
}

/* rise: the keys come up out of the deck. r: from keyboard to year, both 0 to 1. */
export function drawDays(ctx, { W, turn, cam, onDeck, rise, r, hover, phone, wide }) {
  const c = cell(W);
  const vc = middle(W);
  const spin = turn * both(part(r, 0, 0.5));
  const [s, k] = [Math.sin(spin * D), Math.cos(spin * D)];
  const put = (u, v, n) => cam(...onDeck(u * k - (v - vc) * s, vc + u * s + (v - vc) * k, n));
  const kw = (W * 0.84) / COLS;
  const kd = (W * 0.25) / 5;
  const list = [];
  for (let i = 0; i < DAYS.length; i++) {
    const week = Math.floor(i / 7);
    const w = week / WEEKS;
    const key = i % KEYS;
    const go = both(part(r, 0.04 + w * 0.2, 0.36 + w * 0.2));
    if (go === 0 && i >= KEYS) continue; // still inside its key
    const grow = out(part(r, 0.3 + w * 0.42, 0.52 + w * 0.42));
    const share = Math.sqrt(DAYS[i].count / TOP);
    const u = mix((key % COLS - COLS / 2 + 0.5) * kw, (week - WEEKS / 2 + 0.5) * c, go);
    const v = mix(W * 0.075 + (Math.floor(key / COLS) + 0.5) * kd, vc + ((i % 7) - 3) * c, go);
    const n = mix(W * 0.011 * rise, c * 0.12, go) + share * c * 9 * grow + Math.sin(go * Math.PI) * c * (2 + (key % 5));
    list.push({ i, u, v, n, a: mix(kw * 0.88, c * 0.86, go) / 2, b: mix(kd * 0.84, c * 0.86, go) / 2, go, share: share * grow, near: u * s + v * k, lift: Math.sin(go * Math.PI) * c * (2 + (key % 5)) });
  }
  list.sort((x, y) => x.near - y.near);

  const face = (pts, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.fill();
  };
  // Shadows first: light comes from the upper left, so they fall to the right
  ctx.globalAlpha = part(r, 0.4, 0.7) * 0.13;
  if (ctx.globalAlpha > 0) list.forEach((d) => {
    const far = (d.n - d.lift) * 0.55;
    if (far > c * 0.4) face([put(d.u + d.a, d.v - d.b, 0), put(d.u + d.a + far, d.v - d.b, 0), put(d.u + d.a + far, d.v + d.b, 0), put(d.u + d.a, d.v + d.b, 0)], '#10182B');
  });
  ctx.globalAlpha = clamp(rise * 3);

  const spots = [];
  list.forEach((d) => {
    const day = DAYS[d.i].count ? LOW.map((x, j) => mix(x, HIGH[j], d.share)) : NONE;
    const base = d.i === hover ? [16, 24, 43] : KEY.map((x, j) => mix(x, day[j], d.go));
    const tint = (m) => `rgb(${base.map((x) => Math.min(255, x * m) | 0)})`;
    const { u, v, a, b, n, lift } = d;
    const [A, B, C, E] = [put(u - a, v - b, n), put(u + a, v - b, n), put(u + a, v + b, n), put(u - a, v + b, n)];
    if (n > c * 0.14 || d.go < 1) {
      const low = lift > 0.01 ? n - W * 0.011 : 0;
      const [G, H, I] = [put(u + a, v - b, low), put(u + a, v + b, low), put(u - a, v + b, low)];
      if (spin > 1) face([B, C, H, G], tint(0.66));
      face([E, C, H, I], tint(0.84));
    }
    face([A, B, C, E], tint(1.05));
    if (r > 0.9) spots.push([d.i, (A[0] + C[0]) / 2, (A[1] + C[1]) / 2, C[1], put(u, v, 0)[1]]);
  });

  const write = part(r, 0.88, 0.98);
  ctx.globalAlpha = write;
  if (write > 0) {
    ctx.font = `400 ${phone ? 13 : 15}px "Instrument Sans", system-ui, sans-serif`;
    ctx.fillStyle = '#4C566B';
    ctx.textAlign = 'right';
    let last = '';
    let count = 0;
    for (let w = 1; w < WEEKS; w++) {
      const month = DAYS[w * 7]?.date.slice(0, 7);
      if (!month || month === last) continue;
      last = month;
      if (count++ % 2) continue;
      const [x, y] = put((w - WEEKS / 2 + 0.5) * c, vc + 4.4 * c, 0);
      if (x < 28) continue;
      ctx.fillText(new Date(`${month}-01T00:00:00Z`).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }), x, y + 8);
    }
    const spot = spots.find((x) => x[0] === (hover ?? PEAK));
    if (spot) {
      ctx.font = `600 ${phone ? 14 : 16}px "Instrument Sans", system-ui, sans-serif`;
      ctx.fillStyle = '#10182B';
      ctx.textAlign = 'center';
      const text = label(DAYS[spot[0]]);
      const half = ctx.measureText(text).width / 2 + 12;
      const x = clamp(phone ? spot[1] + half * 0.85 : spot[1], half, wide - half);
      // Above every tower it would otherwise run into
      const roof = Math.min(...spots.filter((q) => Math.abs(q[1] - x) < half + 8 && q[2] > spot[2] - 90).map((q) => q[2]));
      ctx.fillText(text, x, roof - 16);
      ctx.fillRect(spot[1] - 0.75, roof - 10, 1.5, spot[2] - roof + 4);
    }
  }
  ctx.globalAlpha = 1;
  return spots;
}
