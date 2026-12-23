/* The one camera of the page, in numbers. CSS draws the slabs; the canvas uses the same sums to draw the keys and the
   days, so both stand in the same room. A pose is what goes into a CSS transform. */
const D = Math.PI / 180;

export const css = (p) => `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,${p.z.toFixed(1)}px) rotateX(${p.rx.toFixed(2)}deg) rotateY(${p.ry.toFixed(2)}deg) rotateZ(${p.rz.toFixed(2)}deg) scale(${p.s.toFixed(4)})`;

export const blend = (a, b, t) => Object.fromEntries(Object.keys(a).map((k) => [k, a[k] + (b[k] - a[k]) * t]));

// Returns a function from a point on the object to a place in the window
export function camera(p, { vw, vh, persp }) {
  const [sx, cx, sy, cy, sz, cz] = [Math.sin(p.rx * D), Math.cos(p.rx * D), Math.sin(p.ry * D), Math.cos(p.ry * D), Math.sin(p.rz * D), Math.cos(p.rz * D)];
  const ox = vw / 2;
  const oy = vh * 0.46;
  return (x, y, z) => {
    x *= p.s; y *= p.s; z *= p.s;
    let a = x * cz - y * sz;
    let b = x * sz + y * cz;
    let c = z;
    [a, c] = [a * cy + c * sy, -a * sy + c * cy];
    [b, c] = [b * cx - c * sx, b * sx + c * cx];
    const k = persp / (persp - (c + p.z));
    return [ox + (a + p.x) * k, oy + (b + p.y + vh / 2 - oy) * k];
  };
}

/* The keyboard half: a plane that swings out from the lower edge of the slab. u goes right, v towards you, n up. */
export function deck(angle, hinge) {
  const s = Math.sin(angle * D);
  const c = Math.cos(angle * D);
  return (u, v, n) => [u, hinge + v * c - n * s, -14 + v * s + n * c];
}

// Move and size a pose until the given points fill a rectangle of the window
export function fit(pose, points, rect, view) {
  let p = { ...pose };
  for (let i = 0; i < 16; i++) {
    const cam = camera(p, view);
    const q = points(p).map((v) => cam(...v));
    const xs = q.map((v) => v[0]);
    const ys = q.map((v) => v[1]);
    const [l, r, t, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const k = Math.min((rect.r - rect.l) / (r - l), (rect.b - rect.t) / (b - t)) ** 0.7; // in small steps: a bigger thing is also a nearer one
    p = { ...p, s: p.s * k, x: p.x + (rect.l + rect.r - l - r) / 2, y: p.y + (rect.t + rect.b - t - b) / 2 };
  }
  return p;
}
