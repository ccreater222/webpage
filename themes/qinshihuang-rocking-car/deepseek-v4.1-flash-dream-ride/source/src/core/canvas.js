import * as THREE from 'three';
import { TAU, clamp, mulberry32, range, pick } from './utils.js';

export const FONT_SERIF =
  '"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", serif';
export const FONT_DISPLAY =
  '"Kaiti SC", "STKaiti", "Songti SC", "STSong", "KaiTi", "SimSun", serif';
export const FONT_ROUND =
  '"Yuanti SC", "Hiragino Maru Gothic ProN", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
export const FONT_SANS =
  '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';

export function createCanvas(width, height = width) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  return { canvas, ctx };
}

export function canvasTexture(canvas, opts = {}) {
  const {
    srgb = true,
    wrap = true,
    repeat = [1, 1],
    anisotropy = 8,
    name = '',
    offset = [0, 0],
    center = [0.5, 0.5],
    rotation = 0,
  } = opts;
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.wrapT = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.offset.set(offset[0], offset[1]);
  t.center.set(center[0], center[1]);
  t.rotation = rotation;
  t.anisotropy = anisotropy;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  if (name) t.name = name;
  return t;
}

/* ------------------------------------------------------------------ */
/* Shared palette + gradients                                          */
/* ------------------------------------------------------------------ */

export const PALETTE = {
  ink: '#0a0807',
  lacquer: '#5c0d0b',
  lacquerDeep: '#240706',
  cinnabar: '#b5261e',
  vermilion: '#d3402a',
  gold: '#d8b05b',
  goldBright: '#f5e3a6',
  goldDark: '#7c5a22',
  jade: '#4f9c82',
  jadeDark: '#1e5348',
  bronze: '#6d5a33',
  patina: '#3f7a68',
  paper: '#e8dbc0',
  cyan: '#42d7e8',
  rose: '#ff4f86',
  lemon: '#ffe55a',
  leaf: '#77e56b',
};

export function goldGradient(ctx, x0, y0, x1, y1, alpha = 1) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, `rgba(255,243,200,${alpha})`);
  g.addColorStop(0.22, `rgba(222,181,92,${alpha})`);
  g.addColorStop(0.48, `rgba(142,102,38,${alpha})`);
  g.addColorStop(0.66, `rgba(246,219,148,${alpha})`);
  g.addColorStop(0.84, `rgba(190,143,57,${alpha})`);
  g.addColorStop(1, `rgba(255,239,190,${alpha})`);
  return g;
}

export function softBlob(ctx, x, y, r, colorInner, colorOuter = 'rgba(0,0,0,0)') {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colorInner);
  g.addColorStop(0.55, colorInner.replace(/[\d.]+\)$/, '0.5)'));
  g.addColorStop(1, colorOuter);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

/* ------------------------------------------------------------------ */
/* Chinese ornament language                                           */
/* ------------------------------------------------------------------ */

/**
 * A ruyi / cloud-scroll motif drawn as flowing ink strokes.
 * Coordinates are relative to a unit box (-0.5..0.5) scaled by `s`.
 */
export function drawCloudScroll(ctx, cx, cy, s, opts = {}) {
  const { color = PALETTE.gold, lineWidth = 2.2, rotation = 0, flip = 1, alpha = 1 } = opts;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.scale(flip * s, s);
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  // Coordinates below are expressed in a unit box; keep the requested stroke
  // width in screen pixels so large motifs do not turn into fat blobs.
  ctx.lineWidth = lineWidth / Math.max(0.001, s);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Main ruyi head (three lobes).
  ctx.beginPath();
  ctx.moveTo(-0.46, 0.14);
  ctx.bezierCurveTo(-0.86, -0.05, -0.7, -0.5, -0.32, -0.36);
  ctx.bezierCurveTo(-0.2, -0.72, 0.25, -0.7, 0.28, -0.32);
  ctx.bezierCurveTo(0.62, -0.52, 0.92, -0.1, 0.58, 0.12);
  ctx.bezierCurveTo(0.36, 0.24, 0.12, 0.05, 0.0, -0.08);
  ctx.bezierCurveTo(-0.12, 0.08, -0.3, 0.25, -0.46, 0.14);
  ctx.stroke();

  // Inner curl details.
  ctx.beginPath();
  ctx.moveTo(-0.56, -0.1);
  ctx.bezierCurveTo(-0.72, -0.28, -0.46, -0.44, -0.32, -0.3);
  ctx.bezierCurveTo(-0.24, -0.22, -0.3, -0.08, -0.4, -0.1);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0.04, -0.4);
  ctx.bezierCurveTo(0.28, -0.56, 0.42, -0.32, 0.3, -0.22);
  ctx.bezierCurveTo(0.2, -0.14, 0.1, -0.22, 0.16, -0.32);
  ctx.bezierCurveTo(0.2, -0.4, 0.38, -0.36, 0.36, -0.28);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0.42, 0.0);
  ctx.bezierCurveTo(0.68, -0.2, 0.8, 0.04, 0.58, 0.08);
  ctx.bezierCurveTo(0.48, 0.1, 0.42, 0.0, 0.5, -0.04);
  ctx.stroke();

  // Trailing tail — a long S-curl ending in a spiral.
  ctx.beginPath();
  ctx.moveTo(-0.46, 0.14);
  ctx.bezierCurveTo(-0.66, 0.34, -0.98, 0.3, -0.9, 0.56);
  ctx.bezierCurveTo(-0.86, 0.72, -0.62, 0.68, -0.6, 0.52);
  ctx.bezierCurveTo(-0.58, 0.4, -0.72, 0.4, -0.74, 0.48);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0.58, 0.12);
  ctx.bezierCurveTo(0.78, 0.3, 0.98, 0.2, 0.96, 0.44);
  ctx.bezierCurveTo(0.94, 0.62, 0.72, 0.56, 0.74, 0.42);
  ctx.stroke();

  ctx.restore();
}

/** Qin-style squared fret / thunder pattern (回纹 / 云雷纹). */
export function drawFret(ctx, x, y, w, h, opts = {}) {
  const { color = PALETTE.gold, lineWidth = Math.max(1, h * 0.06), unit = h * 0.9, alpha = 1 } = opts;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'miter';
  ctx.lineCap = 'square';
  ctx.beginPath();
  const count = Math.max(1, Math.round(w / unit));
  const uw = w / count;
  const uh = h;
  const pad = lineWidth * 0.5;
  for (let i = 0; i < count; i++) {
    const x0 = x + i * uw + pad + uw * 0.1;
    const y0 = y + pad + uh * 0.08;
    const ww = uw * 0.8;
    const hh = uh - pad * 2 - uh * 0.16;
    // Outer square spiral.
    ctx.moveTo(x0, y0 + hh);
    ctx.lineTo(x0, y0);
    ctx.lineTo(x0 + ww, y0);
    ctx.lineTo(x0 + ww, y0 + hh);
    ctx.lineTo(x0 + ww * 0.24, y0 + hh);
    ctx.lineTo(x0 + ww * 0.24, y0 + hh * 0.26);
    ctx.lineTo(x0 + ww * 0.76, y0 + hh * 0.26);
    ctx.lineTo(x0 + ww * 0.76, y0 + hh * 0.72);
    ctx.lineTo(x0 + ww * 0.5, y0 + hh * 0.72);
    // Inner hook.
    ctx.lineTo(x0 + ww * 0.5, y0 + hh * 0.48);
    ctx.lineTo(x0 + ww * 0.62, y0 + hh * 0.48);
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * A continuous border strip: double rule + fret band + ruyi cloud heads.
 */
export function drawCloudBorder(ctx, x, y, w, h, opts = {}) {
  const {
    color = PALETTE.gold,
    bg = null,
    orientation = 'horizontal',
    lineWidth = Math.max(1.2, h * 0.035),
    alpha = 1,
  } = opts;
  ctx.save();
  if (bg) {
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);
  }
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';

  if (orientation === 'horizontal') {
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.moveTo(x, y + lineWidth);
    ctx.lineTo(x + w, y + lineWidth);
    ctx.moveTo(x, y + h - lineWidth);
    ctx.lineTo(x + w, y + h - lineWidth);
    ctx.stroke();

    const midY = y + h * 0.5;
    const step = h * 1.35;
    const count = Math.max(1, Math.round(w / step));
    const sw = w / count;
    for (let i = 0; i < count; i++) {
      drawCloudScroll(ctx, x + (i + 0.5) * sw, midY, sw * 0.42, {
        color,
        lineWidth: lineWidth * 0.85,
        rotation: 0,
        alpha: 0.9,
      });
    }
    // Small dot between motifs.
    for (let i = 0; i <= count; i++) {
      ctx.beginPath();
      ctx.arc(x + i * sw, midY, lineWidth * 0.9, 0, TAU);
      ctx.fill();
    }
  } else {
    ctx.save();
    ctx.translate(x + w, y);
    ctx.rotate(Math.PI / 2);
    drawCloudBorder(ctx, 0, 0, h, w, { ...opts, orientation: 'horizontal', bg: null });
    ctx.restore();
  }
  ctx.restore();
}

/** Filled triangle / scale pattern helper. */
export function drawScales(ctx, x, y, w, h, opts = {}) {
  const { color = PALETTE.gold, fill = false, lineWidth = 1.5, size = 16, alpha = 1 } = opts;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  const rows = Math.ceil(h / (size * 0.55)) + 1;
  for (let r = -1; r < rows; r++) {
    const yy = y + r * size * 0.55;
    for (let xx = x - size + (r % 2 ? size / 2 : 0); xx < x + w + size; xx += size) {
      ctx.beginPath();
      ctx.arc(xx, yy, size * 0.5, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Stylised coiling dragon roundel, drawn as gilded line work.
 * Used on the emperor's chest, the great screen and the seal medallion.
 */
export function drawDragonRoundel(ctx, cx, cy, radius, opts = {}) {
  const {
    color = PALETTE.goldBright,
    lineWidth = radius * 0.022,
    fillBody = true,
    background = null,
    alpha = 1,
    flip = 1,
  } = opts;
  const R = radius;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(flip, 1);
  ctx.globalAlpha *= alpha;

  if (background) {
    const g = ctx.createRadialGradient(0, 0, R * 0.05, 0, 0, R * 1.05);
    g.addColorStop(0, background[0]);
    g.addColorStop(0.7, background[1]);
    g.addColorStop(1, background[2] || background[1]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, TAU);
    ctx.fill();
  }

  const gold = goldGradient(ctx, -R, -R, R, R, alpha);
  ctx.strokeStyle = gold;
  ctx.fillStyle = gold;

  // Outer ring and bead border.
  ctx.lineWidth = lineWidth * 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.955, 0, TAU);
  ctx.stroke();
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.89, 0, TAU);
  ctx.stroke();
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * TAU;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * R * 0.922, Math.sin(a) * R * 0.922, R * 0.011, 0, TAU);
    ctx.fill();
  }

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Cloud sea behind the dragon.
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.3;
    drawCloudScroll(ctx, Math.cos(a) * R * 0.68, Math.sin(a) * R * 0.68, R * 0.26, {
      color: gold,
      lineWidth: lineWidth * 0.7,
      rotation: a + Math.PI * 0.5,
      alpha: 0.55,
    });
  }

  // Coiling body: spiral S-curve from lower-left tail to upper-right head.
  const spine = [];
  for (let i = 0; i <= 80; i++) {
    const t = i / 80;
    const angle = -Math.PI * 1.35 + t * Math.PI * 2.55;
    const rad = R * (0.16 + 0.42 * Math.sin(t * Math.PI) + 0.05 * Math.sin(t * 9));
    spine.push([Math.cos(angle) * rad, Math.sin(angle) * rad * 0.86 + R * 0.03 * Math.sin(t * 7)]);
  }
  // Body mass: strokes of varying thickness.
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < spine.length - 1; i++) {
      const t = i / (spine.length - 1);
      const thickness = R * (0.03 + 0.065 * Math.sin(Math.PI * clamp(t * 1.05, 0, 1)));
      const [x0, y0] = spine[i];
      const [x1, y1] = spine[i + 1];
      // Cross-hatch ribs give the body volume.
      if (pass === 0) {
        ctx.strokeStyle = 'rgba(28,14,5,0.75)';
        ctx.lineWidth = thickness + lineWidth * 2;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
        ctx.strokeStyle = gold;
        ctx.lineWidth = thickness;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      } else if (pass === 1) {
        ctx.strokeStyle = 'rgba(70,40,12,0.55)';
        ctx.lineWidth = Math.max(1.2, lineWidth * 0.6);
        const nx = -(y1 - y0);
        const ny = x1 - x0;
        const len = Math.hypot(nx, ny) || 1;
        for (let k = 0; k < 2; k++) {
          const px = x0 + (nx / len) * thickness * (k ? 0.35 : -0.35);
          const py = y0 + (ny / len) * thickness * (k ? 0.35 : -0.35);
          ctx.beginPath();
          ctx.arc(px, py, thickness * 0.46, 0, Math.PI);
          ctx.stroke();
        }
      } else {
        // Highlight ridge along the back.
        ctx.strokeStyle = 'rgba(255,247,214,0.55)';
        ctx.lineWidth = Math.max(1, lineWidth * 0.5);
        const nx = -(y1 - y0);
        const ny = x1 - x0;
        const len = Math.hypot(nx, ny) || 1;
        ctx.beginPath();
        ctx.moveTo(x0 - (nx / len) * thickness * 0.32, y0 - (ny / len) * thickness * 0.32);
        ctx.lineTo(x1 - (nx / len) * thickness * 0.32, y1 - (ny / len) * thickness * 0.32);
        ctx.stroke();
      }
    }
  }

  // Dorsal spikes along the spine.
  ctx.strokeStyle = gold;
  for (let i = 4; i < spine.length - 8; i += 5) {
    const t = i / (spine.length - 1);
    const [x, y] = spine[i];
    const nx = x / (Math.hypot(x, y) || 1);
    const ny = y / (Math.hypot(x, y) || 1);
    const sp = R * (0.055 + 0.02 * Math.sin(t * 13));
    ctx.lineWidth = lineWidth * 0.8;
    ctx.beginPath();
    ctx.moveTo(x + nx * R * 0.03, y + ny * R * 0.03);
    ctx.lineTo(x + nx * sp, y + ny * sp);
    ctx.lineTo(x + nx * R * 0.03 - ny * R * 0.035, y + ny * R * 0.03 + nx * R * 0.035);
    ctx.stroke();
  }

  // Dragon head at the end of the coil (upper right).
  const [hx, hy] = spine[spine.length - 1];
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(-0.35);
  const hs = R * 0.25;
  // Head blob.
  ctx.beginPath();
  ctx.moveTo(-hs * 0.85, -hs * 0.25);
  ctx.bezierCurveTo(-hs * 0.5, -hs * 0.85, hs * 0.45, -hs * 0.8, hs * 0.9, -hs * 0.25);
  ctx.bezierCurveTo(hs * 1.2, hs * 0.08, hs * 1.1, hs * 0.35, hs * 0.72, hs * 0.4);
  ctx.bezierCurveTo(hs * 0.25, hs * 0.5, -hs * 0.25, hs * 0.75, -hs * 0.88, hs * 0.42);
  ctx.bezierCurveTo(-hs * 1.25, hs * 0.1, -hs * 1.05, -hs * 0.05, -hs * 0.85, -hs * 0.25);
  ctx.closePath();
  ctx.fillStyle = gold;
  ctx.fill();
  // Open mouth, teeth and tongue.
  ctx.strokeStyle = 'rgba(34,17,6,0.9)';
  ctx.lineWidth = lineWidth * 0.9;
  ctx.beginPath();
  ctx.moveTo(hs * 0.62, hs * 0.05);
  ctx.bezierCurveTo(hs * 0.95, hs * 0.02, hs * 1.12, hs * 0.2, hs * 1.35, hs * 0.08);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(hs * 0.52, hs * 0.28);
  ctx.bezierCurveTo(hs * 0.82, hs * 0.36, hs * 1.05, hs * 0.36, hs * 1.25, hs * 0.26);
  ctx.stroke();
  // Eye.
  ctx.fillStyle = 'rgba(20,10,4,0.95)';
  ctx.beginPath();
  ctx.ellipse(hs * 0.32, -hs * 0.24, hs * 0.2, hs * 0.12, -0.2, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,247,220,0.9)';
  ctx.beginPath();
  ctx.arc(hs * 0.37, -hs * 0.28, hs * 0.045, 0, TAU);
  ctx.fill();
  // Horns sweeping back.
  ctx.strokeStyle = gold;
  ctx.lineWidth = lineWidth * 1.1;
  ctx.beginPath();
  ctx.moveTo(-hs * 0.15, -hs * 0.66);
  ctx.bezierCurveTo(-hs * 0.55, -hs * 1.4, -hs * 1.25, -hs * 1.2, -hs * 1.42, -hs * 0.72);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-hs * 0.48, -hs * 0.52);
  ctx.bezierCurveTo(-hs * 0.9, -hs * 1.12, -hs * 1.45, -hs * 0.98, -hs * 1.62, -hs * 0.6);
  ctx.stroke();
  // Whiskers.
  ctx.lineWidth = lineWidth * 0.7;
  ctx.beginPath();
  ctx.moveTo(hs * 1.05, hs * 0.0);
  ctx.bezierCurveTo(hs * 1.55, -hs * 0.35, hs * 1.65, hs * 0.5, hs * 2.0, hs * 0.18);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(hs * 0.9, hs * 0.42);
  ctx.bezierCurveTo(hs * 1.3, hs * 0.75, hs * 1.65, hs * 0.55, hs * 1.82, hs * 0.85);
  ctx.stroke();
  // Mane.
  ctx.lineWidth = lineWidth * 0.8;
  for (let i = 0; i < 5; i++) {
    const t = i / 5;
    ctx.beginPath();
    ctx.moveTo(-hs * (0.65 + t * 0.2), -hs * (0.5 - t * 0.2));
    ctx.bezierCurveTo(-hs * (1.3 + t * 0.2), -hs * (0.3 - t * 0.12), -hs * 1.5, hs * (0.1 + t * 0.15), -hs * (1.05 + t * 0.15), hs * (0.3 + t * 0.1));
    ctx.stroke();
  }
  ctx.restore();

  // Four clawed limbs emerging from the coil.
  const limbs = [
    [R * 0.42, R * 0.12, 0.9],
    [-R * 0.2, R * 0.45, 2.4],
    [-R * 0.5, -R * 0.18, 3.7],
    [R * 0.05, -R * 0.46, 5.1],
  ];
  for (const [lx, ly, ang] of limbs) {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(ang);
    ctx.strokeStyle = gold;
    ctx.lineWidth = R * 0.045;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(R * 0.08, -R * 0.1, R * 0.18, -R * 0.04, R * 0.24, -R * 0.12);
    ctx.stroke();
    ctx.lineWidth = R * 0.025;
    for (let c = -1; c <= 1; c++) {
      ctx.beginPath();
      ctx.moveTo(R * 0.22, -R * 0.1);
      ctx.bezierCurveTo(R * 0.3, -R * 0.14 + c * R * 0.04, R * 0.34, -R * 0.12 + c * R * 0.08, R * 0.4, -R * 0.1 + c * R * 0.1);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Flaming pearl in the lower right.
  ctx.save();
  ctx.translate(R * 0.5, R * 0.52);
  ctx.fillStyle = 'rgba(255,233,165,0.95)';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * R * 0.07, Math.sin(a) * R * 0.07, R * 0.035, R * 0.06, a, 0, TAU);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.075, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,240,0.9)';
  ctx.beginPath();
  ctx.arc(-R * 0.02, -R * 0.025, R * 0.025, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

/** Draws a traditional red seal; used in banners and signage. */
export function drawSeal(ctx, x, y, size, text, opts = {}) {
  const {
    bg = '#a51f18',
    fg = '#f5e8cf',
    font = FONT_SERIF,
    rotation = 0,
    alpha = 1,
    wear = true,
    seed = 7,
  } = opts;
  const rng = mulberry32(seed);
  ctx.save();
  ctx.translate(x + size / 2, y + size / 2);
  ctx.rotate(rotation);
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = bg;
  roundRect(ctx, -size / 2, -size / 2, size, size, size * 0.055);
  ctx.fill();
  // Rough, stamped edges.
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 70; i++) {
    const edge = Math.floor(rng() * 4);
    const p = range(rng, -size / 2, size / 2);
    const off = (edge % 2 === 0 ? -1 : 1) * size * range(rng, 0.47, 0.51);
    const ex = edge < 2 ? p : off;
    const ey = edge < 2 ? off : p;
    ctx.beginPath();
    ctx.arc(ex, ey, range(rng, size * 0.005, size * 0.022), 0, TAU);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const chars = Array.from(text);
  if (chars.length === 1) {
    ctx.font = `900 ${size * 0.7}px ${font}`;
    ctx.fillText(chars[0], 0, size * 0.015);
  } else if (chars.length === 2) {
    ctx.font = `900 ${size * 0.47}px ${font}`;
    ctx.fillText(chars[0], 0, -size * 0.22);
    ctx.fillText(chars[1], 0, size * 0.23);
  } else {
    const cols = 2;
    const rows = Math.ceil(chars.length / cols);
    ctx.font = `900 ${size * (0.78 / rows)}px ${font}`;
    chars.forEach((ch, i) => {
      const col = i < rows ? 0 : 1;
      const row = i < rows ? i : i - rows;
      ctx.fillText(ch, (col - 0.5) * size * 0.38, (row - (rows - 1) / 2) * size * 0.4);
    });
  }
  ctx.restore();
}

/** A soft, tileable cloud/smoke alpha texture. */
export function drawMist(ctx, w, h, opts = {}) {
  const { seed = 3, density = 0.5, scale = 2.2, alpha = 0.75, tint = [210, 228, 226] } = opts;
  const rng = mulberry32(seed);
  ctx.clearRect(0, 0, w, h);
  // Soft radial blobs first.
  for (let i = 0; i < 26 * density; i++) {
    const x = rng() * w;
    const y = h * range(rng, 0.25, 0.8);
    const r = range(rng, w * 0.08, w * 0.3);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${tint[0]},${tint[1]},${tint[2]},${alpha * range(rng, 0.16, 0.4)})`);
    g.addColorStop(0.55, `rgba(${tint[0]},${tint[1]},${tint[2]},${alpha * 0.1})`);
    g.addColorStop(1, `rgba(${tint[0]},${tint[1]},${tint[2]},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

/** Scratch, scuff and dirt overlay for stickers and labels. */
export function addStickerWear(ctx, w, h, opts = {}) {
  const { seed = 1, scuffs = 80, chunks = 10, alpha = 0.5, edgeErase = 0.45 } = opts;
  const rng = mulberry32(seed);
  ctx.save();
  // Grime blotches.
  for (let i = 0; i < scuffs; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = range(rng, 4, Math.max(10, w * 0.07));
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const tone = pick(rng, [42, 64, 82, 28]);
    g.addColorStop(0, `rgba(${tone},${tone - 8},${tone - 12},${alpha * range(rng, 0.1, 0.35)})`);
    g.addColorStop(1, `rgba(${tone},${tone},${tone},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Scratches.
  ctx.lineCap = 'round';
  for (let i = 0; i < scuffs * 0.7; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const len = range(rng, w * 0.02, w * 0.16);
    const a = range(rng, -0.5, 0.5) + (rng() > 0.7 ? Math.PI / 2 : 0);
    ctx.strokeStyle = rng() > 0.5 ? `rgba(255,255,245,${range(rng, 0.12, 0.34)})` : `rgba(25,20,16,${range(rng, 0.15, 0.4)})`;
    ctx.lineWidth = range(rng, 0.6, 2.2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + range(rng, -4, 4), y + Math.sin(a) * len * 0.5 + range(rng, -4, 4), x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  // Chipped / peeled areas: erase chunks, mostly near edges.
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < chunks; i++) {
    let x = rng() * w;
    let y = rng() * h;
    if (rng() < 0.75) {
      const edge = Math.floor(rng() * 4);
      if (edge === 0) { x = rng() * w; y = range(rng, 0, h * 0.08); }
      else if (edge === 1) { x = rng() * w; y = h - range(rng, 0, h * 0.08); }
      else if (edge === 2) { x = range(rng, 0, w * 0.06); y = rng() * h; }
      else { x = w - range(rng, 0, w * 0.06); y = rng() * h; }
    }
    ctx.beginPath();
    const n = 7 + Math.floor(rng() * 6);
    const r = range(rng, w * 0.012, w * 0.05) * edgeErase;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * TAU;
      const rr = r * range(rng, 0.35, 1.35);
      const px = x + Math.cos(a) * rr;
      const py = y + Math.sin(a) * rr;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(0,0,0,1)';
    ctx.fill();
  }
  ctx.restore();
}

/** Bubbly, outlined display lettering for the kiddie-ride signage. */
export function drawBubbleText(ctx, text, x, y, size, opts = {}) {
  const {
    fill = '#e23d30',
    fill2 = '#b8181a',
    stroke = '#fff6df',
    outline = '#2f2f46',
    font = FONT_ROUND,
    weight = 900,
    shadow = true,
    strokeWidth = size * 0.22,
    outlineWidth = size * 0.3,
    align = 'center',
    rotate = 0,
  } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotate);
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.lineJoin = 'round';
  if (shadow) {
    ctx.fillStyle = 'rgba(10,8,18,0.35)';
    ctx.fillText(text, size * 0.06, size * 0.1);
  }
  ctx.strokeStyle = outline;
  ctx.lineWidth = outlineWidth;
  ctx.strokeText(text, 0, 0);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = strokeWidth;
  ctx.strokeText(text, 0, 0);
  const g = ctx.createLinearGradient(0, -size * 0.55, 0, size * 0.55);
  g.addColorStop(0, '#fff06a');
  g.addColorStop(0.35, fill);
  g.addColorStop(1, fill2);
  ctx.fillStyle = g;
  ctx.fillText(text, 0, 0);
  // Glossy highlight stroke near the top.
  ctx.globalAlpha *= 0.4;
  ctx.strokeStyle = '#fffdf2';
  ctx.lineWidth = size * 0.045;
  ctx.beginPath();
  ctx.ellipse(0, -size * 0.26, ctx.measureText(text).width * 0.32, size * 0.1, 0, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.restore();
}
