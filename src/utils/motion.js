export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const part = (x, a, b) => clamp((x - a) / (b - a)); // how far x is between a and b, 0 to 1
export const out = (t) => 1 - (1 - t) ** 3;
export const both = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
