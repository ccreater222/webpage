/**
 * Small deterministic maths / random helpers shared by the whole diorama.
 * No Three.js imports, so these can also be used from Node tests or tooling.
 */

export const TAU = Math.PI * 2;

/** Fast seeded PRNG. Same seed → same scene, dirt and scratches every reload. */
export function mulberry32(seed) {
  let a = (seed >>> 0) || 0x9e3779b9;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function range(rng, min, max) {
  return min + (max - min) * rng();
}

export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

export function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function smoothstep(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

export function fract(x) {
  return x - Math.floor(x);
}

/* ------------------------------------------------------------------ */
/* Deterministic value noise                                           */
/* ------------------------------------------------------------------ */

function ihash(x, y, z = 0) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 1440662683);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);

export function valueNoise2(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = fade(xf);
  const v = fade(yf);
  const a = ihash(xi, yi, 0);
  const b = ihash(xi + 1, yi, 0);
  const c = ihash(xi, yi + 1, 0);
  const d = ihash(xi + 1, yi + 1, 0);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}

export function valueNoise3(x, y, z) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const xf = x - xi;
  const yf = y - yi;
  const zf = z - zi;
  const u = fade(xf);
  const v = fade(yf);
  const w = fade(zf);

  const n000 = ihash(xi, yi, zi);
  const n100 = ihash(xi + 1, yi, zi);
  const n010 = ihash(xi, yi + 1, zi);
  const n110 = ihash(xi + 1, yi + 1, zi);
  const n001 = ihash(xi, yi, zi + 1);
  const n101 = ihash(xi + 1, yi, zi + 1);
  const n011 = ihash(xi, yi + 1, zi + 1);
  const n111 = ihash(xi + 1, yi + 1, zi + 1);

  const x00 = lerp(n000, n100, u);
  const x10 = lerp(n010, n110, u);
  const x01 = lerp(n001, n101, u);
  const x11 = lerp(n011, n111, u);
  return lerp(lerp(x00, x10, v), lerp(x01, x11, v), w);
}

/** Signed, roughly -1..1 fractal Brownian motion. */
export function fbm3(x, y, z, octaves = 3, lacunarity = 2.03, gain = 0.5) {
  let amp = 1;
  let sum = 0;
  let norm = 0;
  let fx = x;
  let fy = y;
  let fz = z;
  for (let i = 0; i < octaves; i++) {
    sum += amp * (valueNoise3(fx, fy, fz) * 2 - 1);
    norm += amp;
    amp *= gain;
    fx *= lacunarity;
    fy *= lacunarity;
    fz *= lacunarity;
  }
  return sum / norm;
}

export function fbm2(x, y, octaves = 3, lacunarity = 2.03, gain = 0.5) {
  let amp = 1;
  let sum = 0;
  let norm = 0;
  let fx = x;
  let fy = y;
  for (let i = 0; i < octaves; i++) {
    sum += amp * (valueNoise2(fx, fy) * 2 - 1);
    norm += amp;
    amp *= gain;
    fx *= lacunarity;
    fy *= lacunarity;
  }
  return sum / norm;
}

export function smoothPulse(t, center, width) {
  const d = Math.abs(t - center) / width;
  if (d >= 1) return 0;
  const k = 1 - d * d;
  return k * k;
}

export function rgb(r, g, b) {
  return `rgb(${Math.round(clamp(r, 0, 255))},${Math.round(clamp(g, 0, 255))},${Math.round(
    clamp(b, 0, 255),
  )})`;
}

export function rgba(r, g, b, a) {
  return `rgba(${Math.round(clamp(r, 0, 255))},${Math.round(clamp(g, 0, 255))},${Math.round(
    clamp(b, 0, 255),
  )},${clamp(a, 0, 1)})`;
}

/** hex '#rrggbb' → [r,g,b] 0..255 */
export function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function mixHex(a, b, t) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgb(lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t));
}
