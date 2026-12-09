/**
 * Bulb layout and light choreography for the kiddie ride.
 * Pure functions; the renderer turns intensities into instanceColor + PointLights.
 */

export const PATTERNS = Object.freeze({
  chase: 'chase',
  sparkle: 'sparkle',
  rainbow: 'rainbow',
  strobe: 'strobe',
});

/** Points along a rounded-rectangle path in the XZ plane, normalised to [-0.5, 0.5]. */
export function roundedRectPath(n, width = 1, depth = 1, radius = 0.28) {
  const pts = [];
  const hw = width / 2 - radius;
  const hd = depth / 2 - radius;
  const segs = [
    { type: 'line', from: [hw, -hd], to: [hw, hd] },
    { type: 'arc', c: [hw, hd], a0: 0, a1: Math.PI / 2 },
    { type: 'line', from: [hw, hd], to: [-hw, hd] },
    { type: 'arc', c: [-hw, hd], a0: Math.PI / 2, a1: Math.PI },
    { type: 'line', from: [-hw, hd], to: [-hw, -hd] },
    { type: 'arc', c: [-hw, -hd], a0: Math.PI, a1: Math.PI * 1.5 },
    { type: 'line', from: [-hw, -hd], to: [hw, -hd] },
    { type: 'arc', c: [hw, -hd], a0: Math.PI * 1.5, a1: Math.PI * 2 },
  ];
  const lens = segs.map(s => (s.type === 'line' ? Math.hypot(s.to[0] - s.from[0], s.to[1] - s.from[1]) : (Math.PI / 2) * radius));
  const total = lens.reduce((a, b) => a + b, 0);
  for (let i = 0; i < n; i++) {
    let d = (i / n) * total;
    let k = 0;
    while (k < segs.length && d > lens[k]) { d -= lens[k]; k++; }
    const s = segs[Math.min(k, segs.length - 1)];
    const u = lens[k] > 0 ? d / lens[k] : 0;
    if (s.type === 'line') {
      pts.push({ x: s.from[0] + (s.to[0] - s.from[0]) * u, z: s.from[1] + (s.to[1] - s.from[1]) * u });
    } else {
      const a = s.a0 + (s.a1 - s.a0) * u;
      pts.push({ x: s.c[0] + Math.cos(a) * radius, z: s.c[1] + Math.sin(a) * radius });
    }
  }
  return pts;
}

/**
 * Bulb positions on the ride. `y` is height above the carriage floor.
 * A marquee ring on the roof, a brow line, and a sill line.
 */
export function buildBulbLayout(count = 40) {
  const bulbs = [];
  const ring = Math.max(8, Math.round(count * 0.55));
  const path = roundedRectPath(ring, 1, 0.8, 0.3);
  for (let i = 0; i < ring; i++) {
    const p = path[i];
    bulbs.push({ x: p.x * 2.0, y: 1.02, z: p.z * 2.0, group: 'roof', index: i, count: ring });
  }
  const brow = Math.max(6, Math.round(count * 0.25));
  for (let i = 0; i < brow; i++) {
    const u = i / (brow - 1);
    bulbs.push({ x: (u - 0.5) * 1.55, y: 0.66, z: 0.86, group: 'brow', index: i, count: brow });
  }
  const sill = Math.max(4, count - ring - brow);
  for (let i = 0; i < sill; i++) {
    const u = i / (sill - 1);
    bulbs.push({ x: (u - 0.5) * 1.5, y: 0.1, z: 0.92, group: 'sill', index: i, count: sill });
  }
  return bulbs;
}

const TAU = Math.PI * 2;
const fract = x => x - Math.floor(x);
const hash = (i, seed) => fract(Math.sin(i * 127.1 + seed * 311.7) * 43758.5453);

/** Light colour per bulb for the rainbow pattern (and as a tint for others). */
export function bulbColor(i, count) {
  const hue = (i / count) * 360;
  return hslToRgb(hue, 0.92, 0.55);
}

export function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [r + m, g + m, b + m];
}

/**
 * Intensity (0..1) for every bulb.
 * `pattern` is one of PATTERNS; returns Float32Array.
 */
export function sampleLights(t, pattern = 'chase', count = 40) {
  const out = new Float32Array(count);
  switch (pattern) {
    case 'chase': {
      const head = (t * 0.42) % 1;
      for (let i = 0; i < count; i++) {
        const u = i / count;
        const d = Math.abs(((u - head + 1.5) % 1) - 0.5);
        out[i] = Math.pow(clamp01(1 - d * 3.2), 2.2) * 0.9 + 0.08;
      }
      break;
    }
    case 'sparkle': {
      for (let i = 0; i < count; i++) {
        const h = hash(i, 13);
        const period = 0.21 + h * 0.5;
        const p = fract(t / period + h * 7);
        out[i] = Math.pow(clamp01(1 - Math.abs(p * 2 - 1) * 1.6), 6) * (0.45 + 0.55 * hash(i, 29));
      }
      break;
    }
    case 'rainbow': {
      for (let i = 0; i < count; i++) {
        const hueWave = 0.5 + 0.5 * Math.sin((i / count) * TAU - t * 2.2);
        out[i] = 0.35 + 0.65 * hueWave;
      }
      break;
    }
    case 'strobe': {
      const beat = fract(t * 2.6);
      const flash = beat < 0.18 ? 1 : beat < 0.3 ? 0.3 : 0.07;
      for (let i = 0; i < count; i++) out[i] = flash * (0.8 + 0.2 * hash(i, 3));
      break;
    }
    default: {
      out.fill(0.5);
    }
  }
  return out;
}

const clamp01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);

/** Cycle pattern every `period` seconds, deterministically. */
export function patternAt(t, period = 6.5) {
  const names = Object.keys(PATTERNS);
  return names[Math.floor(t / period) % names.length];
}
