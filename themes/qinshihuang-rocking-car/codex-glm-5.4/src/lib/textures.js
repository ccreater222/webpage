/**
 * Procedural canvas textures. Everything is generated at runtime: no image
 * assets, no network. In Node (no `document`) these return null and the model
 * layer falls back to flat colours, so tests still run.
 */

import * as THREE from 'three';

const hasDom = typeof document !== 'undefined';

function canvas(w, h) {
  if (!hasDom) return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function tex(c, repeatX = 1, repeatY = 1, srgb = true) {
  if (!c) return null;
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ------------------------------------------------------------------ *
 *  Small helpers
 * ------------------------------------------------------------------ */

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function noiseFill(ctx, w, h, amount, alpha, seed) {
  const r = rng(seed);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() - 0.5) * amount;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    if (alpha !== undefined) d[i + 3] = d[i + 3] * alpha + 255 * (1 - alpha);
  }
  ctx.putImageData(img, 0, 0);
}

/** Radial gradient blob. */
function blob(ctx, x, y, radius, color, alpha = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, `rgba(${color},${alpha})`);
  g.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

/* ------------------------------------------------------------------ *
 *  Stone floor
 * ------------------------------------------------------------------ */
export function stoneFloorTextures(size = 1024) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const r = rng(90210);
  ctx.fillStyle = '#1b1a1f';
  ctx.fillRect(0, 0, size, size);

  const tiles = 4;
  const ts = size / tiles;
  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      const base = 26 + r() * 16;
      ctx.fillStyle = `rgb(${base},${base - 2},${base + 5})`;
      ctx.fillRect(x * ts + 3, y * ts + 3, ts - 6, ts - 6);
      // marble-ish veins
      ctx.strokeStyle = `rgba(${base + 26},${base + 22},${base + 30},0.5)`;
      ctx.lineWidth = 1.4;
      for (let v = 0; v < 7; v++) {
        ctx.beginPath();
        let px = x * ts + r() * ts;
        let py = y * ts + r() * ts;
        ctx.moveTo(px, py);
        for (let s = 0; s < 9; s++) {
          px += (r() - 0.5) * 60;
          py += (r() - 0.5) * 60;
          ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }
  }
  // grout
  ctx.strokeStyle = 'rgba(8,8,10,0.95)';
  ctx.lineWidth = 7;
  for (let i = 0; i <= tiles; i++) {
    ctx.beginPath(); ctx.moveTo(i * ts, 0); ctx.lineTo(i * ts, size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * ts); ctx.lineTo(size, i * ts); ctx.stroke();
  }
  noiseFill(ctx, size, size, 16, undefined, 77);
  return tex(c, 6, 6);
}

/** Roughness map: dark = polished, light = dusty. */
export function stoneRoughness(size = 512) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const r = rng(4242);
  ctx.fillStyle = '#3a3a3a';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 240; i++) {
    const x = r() * size, y = r() * size, rad = 6 + r() * 60;
    blob(ctx, x, y, rad, r() > 0.5 ? '20,20,20' : '92,92,92', 0.25);
  }
  noiseFill(ctx, size, size, 30, undefined, 5);
  return tex(c, 6, 6, false);
}

/* ------------------------------------------------------------------ *
 *  Red lacquer column with gold painting
 * ------------------------------------------------------------------ */
export function lacquerTextures(size = 512) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const r = rng(1234);
  const g = ctx.createLinearGradient(0, 0, size, 0);
  g.addColorStop(0, '#3d0a0a');
  g.addColorStop(0.28, '#6e1410');
  g.addColorStop(0.5, '#8a1c16');
  g.addColorStop(0.72, '#6e1410');
  g.addColorStop(1, '#3d0a0a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // vertical wood grain
  for (let i = 0; i < 160; i++) {
    const x = r() * size;
    ctx.strokeStyle = `rgba(${30 + r() * 40},${5 + r() * 12},${5 + r() * 10},${0.12 + r() * 0.25})`;
    ctx.lineWidth = 0.6 + r() * 2.2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + (r() - 0.5) * 24, size * 0.33, x + (r() - 0.5) * 24, size * 0.66, x + (r() - 0.5) * 12, size);
    ctx.stroke();
  }
  // gold cloud-scroll band near top
  ctx.save();
  ctx.translate(0, size * 0.1);
  ctx.strokeStyle = 'rgba(206,164,74,0.9)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const cx = (i + 0.5) * (size / 7);
    ctx.beginPath();
    ctx.arc(cx, 0, 18, 0.2, Math.PI * 1.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 12, 14, 10, 2.4, Math.PI * 1.9);
    ctx.stroke();
  }
  ctx.restore();
  noiseFill(ctx, size, size, 12, undefined, 99);
  return tex(c, 1, 1);
}

export function lacquerRoughness(size = 256) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2a2a2a';
  ctx.fillRect(0, 0, size, size);
  const r = rng(88);
  for (let i = 0; i < 90; i++) blob(ctx, r() * size, r() * size, 8 + r() * 30, '90,90,90', 0.18);
  return tex(c, 1, 1, false);
}

/* ------------------------------------------------------------------ *
 *  Bronze / brass with verdigris
 * ------------------------------------------------------------------ */
export function bronzeTextures(size = 512) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const r = rng(555);
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 160; i++) {
    blob(ctx, r() * size, r() * size, 4 + r() * 46, r() > 0.72 ? '66,126,104' : '188,146,64', 0.16);
  }
  // hammered facets
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = `rgba(${200 + r() * 40},${160 + r() * 40},${70 + r() * 40},${0.05 + r() * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(r() * size, r() * size, 2 + r() * 9, 2 + r() * 6, r() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  noiseFill(ctx, size, size, 20, undefined, 3);
  return tex(c, 1, 1);
}

/* ------------------------------------------------------------------ *
 *  Polychrome bracket (dougong) paint
 * ------------------------------------------------------------------ */
export function dougongTexture(size = 256) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1f4a52';
  ctx.fillRect(0, 0, size, size);
  // alternating green/blue fields with gold outlines
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#2c6b62' : '#274a6e';
    ctx.fillRect(0, (i * size) / 4, size, size / 4);
  }
  ctx.strokeStyle = 'rgba(214,176,86,0.85)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(0, (i * size) / 4); ctx.lineTo(size, (i * size) / 4); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(240,236,220,0.35)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 8; i++) {
    const x = (i + 0.5) * (size / 8);
    ctx.beginPath(); ctx.arc(x, size * 0.125, 5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, size * 0.625, 5, 0, Math.PI * 2); ctx.stroke();
  }
  noiseFill(ctx, size, size, 14, undefined, 17);
  return tex(c, 1, 1);
}

/* ------------------------------------------------------------------ *
 *  Wall: dark plaster with faint mountain mural
 * ------------------------------------------------------------------ */
export function wallTexture(size = 1024) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const r = rng(31);
  const g = ctx.createLinearGradient(0, 0, 0, size);
  g.addColorStop(0, '#241a1c');
  g.addColorStop(0.55, '#1a1416');
  g.addColorStop(1, '#100d0f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // ink-wash mountain silhouettes
  for (let layer = 0; layer < 3; layer++) {
    ctx.fillStyle = `rgba(${70 - layer * 14},${58 - layer * 10},${52 - layer * 8},${0.5 - layer * 0.12})`;
    ctx.beginPath();
    ctx.moveTo(0, size);
    let y = size * (0.72 - layer * 0.08);
    ctx.lineTo(0, y);
    for (let x = 0; x <= size; x += 16) {
      y += (r() - 0.5) * 22;
      y = Math.max(size * 0.45, Math.min(size * 0.85, y));
      ctx.lineTo(x, y);
    }
    ctx.lineTo(size, size);
    ctx.closePath();
    ctx.fill();
  }
  // water stains
  for (let i = 0; i < 40; i++) {
    const x = r() * size;
    const w = 6 + r() * 30;
    const g2 = ctx.createLinearGradient(x, 0, x, size * 0.7);
    g2.addColorStop(0, 'rgba(20,14,12,0.35)');
    g2.addColorStop(1, 'rgba(20,14,12,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(x, 0, w, size * 0.7);
  }
  noiseFill(ctx, size, size, 18, undefined, 12);
  return tex(c, 3, 1);
}

/* ------------------------------------------------------------------ *
 *  Roof tile
 * ------------------------------------------------------------------ */
export function roofTileTexture(size = 512) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const r = rng(66);
  ctx.fillStyle = '#20242a';
  ctx.fillRect(0, 0, size, size);
  const cols = 16;
  const w = size / cols;
  for (let i = 0; i < cols; i++) {
    const x = i * w;
    const g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, '#14171b');
    g.addColorStop(0.45, '#333a44');
    g.addColorStop(0.55, '#2c333c');
    g.addColorStop(1, '#101317');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, w, size);
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= cols; i++) {
    ctx.beginPath(); ctx.moveTo(i * w, 0); ctx.lineTo(i * w, size); ctx.stroke();
  }
  // horizontal tile courses
  ctx.strokeStyle = 'rgba(0,0,0,0.42)';
  for (let y = 0; y < size; y += size / 8) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(size, y); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,130,145,0.10)';
    ctx.beginPath(); ctx.moveTo(0, y + 2); ctx.lineTo(size, y + 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.42)';
  }
  noiseFill(ctx, size, size, 16, undefined, 23);
  return tex(c, 8, 2);
}

/* ------------------------------------------------------------------ *
 *  Kiddie-ride plastic: chipped paint, grime, mould seams
 * ------------------------------------------------------------------ */
export function plasticTextures(baseHex, opts = {}) {
  const { wear = 0.5, dust = 0.5, yellowing = 0.35, seed = 7 } = opts;
  const size = opts.size || 512;
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const r = rng(seed);
  const base = new THREE.Color(baseHex);
  const br = Math.round(base.r * 255), bg = Math.round(base.g * 255), bb = Math.round(base.b * 255);

  // base with subtle mottling
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 180; i++) {
    const v = (r() - 0.5) * 26;
    blob(ctx, r() * size, r() * size, 10 + r() * 70, `${br + v},${bg + v},${bb + v}`, 0.10);
  }
  // yellowing in recesses (simulate with broad warm wash)
  const warm = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.1, size * 0.5, size * 0.5, size * 0.75);
  warm.addColorStop(0, 'rgba(0,0,0,0)');
  warm.addColorStop(1, `rgba(${120},${96},${30},${yellowing * 0.5})`);
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, size, size);
  // scuffs / chips
  const chips = Math.round(90 * wear);
  for (let i = 0; i < chips; i++) {
    const x = r() * size, y = r() * size;
    const rad = 0.8 + r() * 5.5;
    ctx.fillStyle = r() > 0.35 ? 'rgba(120,118,112,0.85)' : 'rgba(70,66,58,0.9)';
    ctx.beginPath();
    ctx.ellipse(x, y, rad, rad * (0.5 + r()), r() * 3, 0, Math.PI * 2);
    ctx.fill();
    // plastic stress whitening around chip
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  // grime streaks
  for (let i = 0; i < 70 * dust; i++) {
    const x = r() * size, y = r() * size;
    const g = ctx.createLinearGradient(x, y, x + (r() - 0.5) * 30, y + 30 + r() * 60);
    g.addColorStop(0, 'rgba(28,24,20,0.30)');
    g.addColorStop(1, 'rgba(28,24,20,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 3 + r() * 8, 30 + r() * 70);
  }
  noiseFill(ctx, size, size, 14, undefined, seed + 1);
  return tex(c, 1, 1);
}

export function plasticRoughness(size = 512, seed = 7) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const r = rng(seed);
  ctx.fillStyle = '#3c3c3c';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 160; i++) blob(ctx, r() * size, r() * size, 6 + r() * 40, r() > 0.5 ? '20,20,20' : '120,120,120', 0.22);
  noiseFill(ctx, size, size, 30, undefined, seed + 9);
  return tex(c, 1, 1, false);
}

/* ------------------------------------------------------------------ *
 *  Skin
 * ------------------------------------------------------------------ */
export function skinTexture(size = 512) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const r = rng(2024);
  ctx.fillStyle = '#c99a78';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 900; i++) {
    const v = (r() - 0.5) * 22;
    blob(ctx, r() * size, r() * size, 3 + r() * 26, `${190 + v},${142 + v},${108 + v}`, 0.08);
  }
  // pores
  for (let i = 0; i < 6000; i++) {
    ctx.fillStyle = `rgba(120,84,64,${0.05 + r() * 0.1})`;
    ctx.fillRect(r() * size, r() * size, 1.2, 1.2);
  }
  noiseFill(ctx, size, size, 10, undefined, 2025);
  return tex(c, 1, 1);
}

/* ------------------------------------------------------------------ *
 *  Brocade: gold on black, with a cloud/coin repeating motif
 * ------------------------------------------------------------------ */
export function brocadeTexture(size = 512) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#12100f';
  ctx.fillRect(0, 0, size, size);
  // weave
  ctx.globalAlpha = 0.25;
  ctx.strokeStyle = '#3a2c1a';
  ctx.lineWidth = 1;
  for (let i = 0; i < size; i += 4) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(size, i); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const cell = size / 4;
  for (let gy = 0; gy < 4; gy++) {
    for (let gx = 0; gx < 4; gx++) {
      const cx = gx * cell + cell / 2;
      const cy = gy * cell + cell / 2;
      // coin / bi disc motif
      ctx.strokeStyle = 'rgba(198,158,70,0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, cell * 0.34, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, cell * 0.14, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(198,158,70,0.55)';
      ctx.lineWidth = 1.4;
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2 + Math.PI / 4;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * cell * 0.42, cy + Math.sin(a) * cell * 0.42, cell * 0.13, a - 2.4, a + 0.6);
        ctx.stroke();
      }
    }
  }
  noiseFill(ctx, size, size, 12, undefined, 41);
  return tex(c, 3, 3);
}

/** Gold embroidery for collar / cuffs (used as emissive-ish map). */
export function goldTrimTexture(size = 256) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0d0b09';
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const y = (i + 0.5) * (size / 4);
    ctx.beginPath();
    for (let x = 0; x <= size; x += 6) {
      const yy = y + Math.sin((x / size) * Math.PI * 6 + i) * 7;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  return tex(c, 4, 1);
}

/* ------------------------------------------------------------------ *
 *  Xi Yangyang decal / face
 * ------------------------------------------------------------------ */
export function sheepFaceTexture(size = 512) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  // pale cream body plastic
  const g = ctx.createRadialGradient(size * 0.5, size * 0.42, 20, size * 0.5, size * 0.5, size * 0.62);
  g.addColorStop(0, '#fffdf2');
  g.addColorStop(0.7, '#efe9d6');
  g.addColorStop(1, '#cfc7ae');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // big eyes (blue, cartoon)
  const eye = (x, y, s) => {
    ctx.fillStyle = '#0b0b0d';
    ctx.beginPath(); ctx.ellipse(x, y, s, s * 1.25, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3f8fd4';
    ctx.beginPath(); ctx.ellipse(x, y, s * 0.72, s * 0.95, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0b0b0d';
    ctx.beginPath(); ctx.ellipse(x, y + s * 0.08, s * 0.4, s * 0.58, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath(); ctx.arc(x - s * 0.28, y - s * 0.35, s * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + s * 0.3, y + s * 0.28, s * 0.11, 0, Math.PI * 2); ctx.fill();
    // eyelash
    ctx.strokeStyle = '#151515';
    ctx.lineWidth = s * 0.16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - s * 1.02, y - s * 0.5);
    ctx.quadraticCurveTo(x, y - s * 1.45, x + s * 1.02, y - s * 0.5);
    ctx.stroke();
  };
  eye(size * 0.33, size * 0.46, size * 0.085);
  eye(size * 0.67, size * 0.46, size * 0.085);
  // blush
  ctx.fillStyle = 'rgba(240,150,150,0.35)';
  ctx.beginPath(); ctx.ellipse(size * 0.2, size * 0.58, size * 0.09, size * 0.05, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(size * 0.8, size * 0.58, size * 0.09, size * 0.05, 0.2, 0, Math.PI * 2); ctx.fill();
  // mouth
  ctx.strokeStyle = '#8a4a4a';
  ctx.lineWidth = size * 0.014;
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.62, size * 0.05, 0.15, Math.PI - 0.15);
  ctx.stroke();
  // nose
  ctx.fillStyle = '#e2a7a0';
  ctx.beginPath(); ctx.ellipse(size * 0.5, size * 0.575, size * 0.032, size * 0.024, 0, 0, Math.PI * 2); ctx.fill();
  // dirt
  const r = rng(314);
  for (let i = 0; i < 160; i++) blob(ctx, r() * size, r() * size, 4 + r() * 30, '120,104,74', 0.06);
  noiseFill(ctx, size, size, 14, undefined, 6);
  return tex(c, 1, 1);
}

/* ------------------------------------------------------------------ *
 *  Front marquee sticker ("摇摇车" sign)
 * ------------------------------------------------------------------ */
export function marqueeTexture(size = 512) {
  const c = canvas(size, size * 0.5);
  if (!c) return null;
  const w = size, h = size * 0.5;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, '#c62828');
  g.addColorStop(0.5, '#e53935');
  g.addColorStop(1, '#c62828');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#ffe082';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, w - 16, h - 16);
  ctx.fillStyle = '#fff8dc';
  ctx.font = `700 ${Math.floor(h * 0.46)}px "Noto Sans SC", "PingFang SC", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('摇摇车', w / 2, h * 0.42);
  ctx.font = `700 ${Math.floor(h * 0.2)}px "Noto Sans SC", "PingFang SC", sans-serif`;
  ctx.fillStyle = '#ffe082';
  ctx.fillText('1 元 / 3 分钟', w / 2, h * 0.78);
  // wear
  const r = rng(2718);
  for (let i = 0; i < 80; i++) blob(ctx, r() * w, r() * h, 2 + r() * 16, '40,36,30', 0.18);
  noiseFill(ctx, w, h, 20, undefined, 8);
  return tex(c, 1, 1);
}

/* ------------------------------------------------------------------ *
 *  Emblem for the dais: dragon roundel
 * ------------------------------------------------------------------ */
export function dragonRoundelTexture(size = 512) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);
  ctx.translate(size / 2, size / 2);
  // outer ring
  ctx.strokeStyle = 'rgba(200,164,82,0.95)';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, 0, size * 0.46, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, size * 0.40, 0, Math.PI * 2); ctx.stroke();
  // coiled dragon body: parametric spiral with legs and claws
  ctx.strokeStyle = 'rgba(214,178,94,0.95)';
  ctx.lineCap = 'round';
  ctx.lineWidth = 9;
  ctx.beginPath();
  for (let a = 0; a <= Math.PI * 3.1; a += 0.05) {
    const rad = size * (0.10 + 0.075 * a / Math.PI);
    const x = Math.cos(a * 1.0 + 0.4) * rad;
    const y = Math.sin(a * 1.0 + 0.4) * rad * 0.82;
    if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  // dorsal spines
  ctx.lineWidth = 2.4;
  for (let a = 0.2; a < Math.PI * 3.0; a += 0.24) {
    const rad = size * (0.10 + 0.075 * a / Math.PI);
    const x = Math.cos(a + 0.4) * rad;
    const y = Math.sin(a + 0.4) * rad * 0.82;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a + 0.4) * 12, y + Math.sin(a + 0.4) * 10);
    ctx.stroke();
  }
  // head
  ctx.fillStyle = 'rgba(214,178,94,0.95)';
  ctx.beginPath(); ctx.ellipse(size * 0.16, size * 0.06, 20, 14, 0.5, 0, Math.PI * 2); ctx.fill();
  // claws
  ctx.lineWidth = 3;
  for (const a of [0.9, 2.3, 3.9, 5.3]) {
    const rad = size * (0.10 + 0.075 * a / Math.PI);
    const x = Math.cos(a + 0.4) * rad, y = Math.sin(a + 0.4) * rad * 0.82;
    for (let k = -1; k <= 1; k++) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(a + k * 0.35) * 26, y + Math.sin(a + k * 0.35) * 26, x + Math.cos(a + k * 0.5) * 38, y + Math.sin(a + k * 0.5) * 38);
      ctx.stroke();
    }
  }
  return tex(c, 1, 1);
}

/* ------------------------------------------------------------------ *
 *  Soft particle sprite
 * ------------------------------------------------------------------ */
export function spriteTexture(size = 64) {
  const c = canvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,240,210,0.55)');
  g.addColorStop(1, 'rgba(255,220,170,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
