import {
  addStickerWear,
  canvasTexture,
  createCanvas,
  drawBubbleText,
  drawCloudScroll,
  drawSeal,
  FONT_ROUND,
  FONT_SANS,
  FONT_SERIF,
  goldGradient,
  PALETTE,
  roundRect,
  softBlob,
} from './canvas.js';
import { TAU, clamp, fbm2, mulberry32, range, valueNoise2 } from './utils.js';

/* ================================================================== */
/* Cheap aged plastic                                                   */
/* ================================================================== */

export const PLASTIC_SPECS = {
  wool: {
    base: '#e9e2d2',
    accent: '#b9ac94',
    seed: 0x1001,
    size: 1024,
    grime: 0.48,
    yellowing: 0.44,
    scratches: 64,
    chips: 9,
  },
  face: {
    base: '#f1d2b6',
    accent: '#e3b39b',
    seed: 0x1002,
    size: 512,
    grime: 0.4,
    yellowing: 0.28,
    scratches: 34,
    chips: 5,
  },
  blue: {
    base: '#2c5dae',
    accent: '#e4e1d5',
    seed: 0x1003,
    size: 512,
    grime: 0.42,
    yellowing: 0.2,
    scratches: 36,
    chips: 8,
  },
  pink: {
    base: '#e65486',
    accent: '#f3e6d7',
    seed: 0x1004,
    size: 512,
    grime: 0.44,
    yellowing: 0.22,
    scratches: 42,
    chips: 8,
  },
  red: {
    base: '#c12b31',
    accent: '#efd9c0',
    seed: 0x1005,
    size: 512,
    grime: 0.4,
    yellowing: 0.18,
    scratches: 36,
    chips: 7,
  },
  yellow: {
    base: '#e6c23b',
    accent: '#406cae',
    seed: 0x1006,
    size: 512,
    grime: 0.48,
    yellowing: 0.36,
    scratches: 44,
    chips: 9,
  },
  green: {
    base: '#54a55d',
    accent: '#efe2c1',
    seed: 0x1007,
    size: 512,
    grime: 0.42,
    yellowing: 0.22,
    scratches: 30,
    chips: 6,
  },
  cream: {
    base: '#dcd3be',
    accent: '#3c6db0',
    seed: 0x1008,
    size: 1024,
    grime: 0.66,
    yellowing: 0.42,
    scratches: 100,
    chips: 18,
  },
  darkBlue: {
    base: '#20395f',
    accent: '#dfd7c3',
    seed: 0x1009,
    size: 512,
    grime: 0.5,
    yellowing: 0.18,
    scratches: 36,
    chips: 9,
  },
  rubber: {
    base: '#3d3c3b',
    accent: null,
    seed: 0x100a,
    size: 256,
    grime: 0.5,
    yellowing: 0.12,
    scratches: 26,
    chips: 0,
  },
  horn: {
    base: '#d8bd8d',
    accent: '#f1e2bc',
    seed: 0x100b,
    size: 512,
    grime: 0.48,
    yellowing: 0.35,
    scratches: 24,
    chips: 5,
  },
  goldPlastic: {
    base: '#b6933f',
    accent: '#5a4a2c',
    seed: 0x100c,
    size: 256,
    grime: 0.42,
    yellowing: 0.2,
    scratches: 20,
    chips: 6,
  },
};

function makeBumpCanvas(seed, scratches) {
  const size = 256;
  const { canvas, ctx } = createCanvas(size, size);
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Orange-peel + uneven mold flow.
      const n =
        valueNoise2(x * 0.09, y * 0.09) * 0.42 +
        valueNoise2(x * 0.3, y * 0.3) * 0.3 +
        fbm2(x * 0.015, y * 0.04, 3) * 0.28;
      const v = clamp(70 + n * 155, 0, 255);
      const i = (y * size + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const rng = mulberry32(seed);
  for (let i = 0; i < scratches; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = range(rng, 10, 74);
    const a = range(rng, -0.6, 0.6);
    ctx.strokeStyle = rng() > 0.5 ? 'rgba(245,245,245,0.65)' : 'rgba(20,20,20,0.55)';
    ctx.lineWidth = range(rng, 0.6, 2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + range(rng, -6, 6), y + Math.sin(a) * len * 0.5 + range(rng, -6, 6), x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  return canvas;
}

/**
 * Procedural "sun-faded, grimy, scratched, injection-moulded" plastic.
 * Returns albedo / roughness / bump maps.
 */
export function makePlastic(spec, aniso = 8) {
  const {
    base,
    accent,
    seed = 1,
    size = 512,
    grime = 0.45,
    yellowing = 0.3,
    scratches = 40,
    chips = 8,
    name = 'plastic',
  } = spec;
  const rng = mulberry32(seed);
  const { canvas, ctx } = createCanvas(size, size);
  const { canvas: rc, ctx: rctx } = createCanvas(Math.min(size, 512), Math.min(size, 512));
  const rs = Math.min(size, 512);

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#969696';
  rctx.fillRect(0, 0, rs, rs);

  // Uneven molding tone / faint vertical flow lines.
  for (let i = 0; i < 26; i++) {
    const x = rng() * size;
    const w = range(rng, 6, 46);
    const g = ctx.createLinearGradient(x - w, 0, x + w, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, `rgba(255,250,236,${range(rng, 0.02, 0.07)})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - w, 0, w * 2, size);
  }

  // Yellowed / sun-faded patches.
  for (let i = 0; i < 26; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = range(rng, size * 0.05, size * 0.24);
    softBlob(ctx, x, y, r, `rgba(214,182,108,${yellowing * range(rng, 0.1, 0.32)})`);
    softBlob(rctx, (x / size) * rs, (y / size) * rs, (r / size) * rs, `rgba(190,190,190,${yellowing * 0.35})`);
  }
  // Sun-bleached highlights.
  for (let i = 0; i < 12; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, size * 0.04, size * 0.15), `rgba(255,252,238,${range(rng, 0.05, 0.14)})`);
  }

  // Faded print / painted accents peeking through chipped areas.
  if (accent && chips > 0) {
    const chipRng = mulberry32(seed ^ 0x91f);
    for (let i = 0; i < chips; i++) {
      const cx = chipRng() * size;
      const cy = chipRng() * size;
      const rad = range(chipRng, size * 0.012, size * 0.05);
      ctx.save();
      ctx.fillStyle = accent;
      ctx.beginPath();
      const n = 6 + Math.floor(chipRng() * 6);
      for (let k = 0; k < n; k++) {
        const a = (k / n) * TAU;
        const rr = rad * range(chipRng, 0.4, 1.3);
        const px = cx + Math.cos(a) * rr;
        const py = cy + Math.sin(a) * rr * 0.75;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.globalAlpha = 0.88;
      ctx.fill();
      ctx.strokeStyle = 'rgba(28,22,18,0.5)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Inner raw-plastic scuff.
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = 'rgba(244,238,224,0.55)';
      ctx.beginPath();
      ctx.ellipse(cx - rad * 0.15, cy - rad * 0.15, rad * 0.45, rad * 0.28, 0.4, 0, TAU);
      ctx.fill();
      ctx.restore();
      // Chipped edges are rougher.
      softBlob(rctx, (cx / size) * rs, (cy / size) * rs, (rad / size) * rs * 2, 'rgba(230,230,230,0.7)');
    }
  }

  // Dirt washes and drips.
  const grimeRng = mulberry32(seed ^ 0x4771);
  for (let i = 0; i < 46; i++) {
    const x = grimeRng() * size;
    const y = grimeRng() * size;
    const r = range(grimeRng, size * 0.03, size * 0.2);
    softBlob(ctx, x, y, r, `rgba(58,44,30,${grime * range(grimeRng, 0.06, 0.24)})`);
  }
  for (let i = 0; i < 26; i++) {
    const x = grimeRng() * size;
    const y = grimeRng() * size * 0.55;
    const len = range(grimeRng, size * 0.08, size * 0.4);
    const w = range(grimeRng, 2, 9);
    const g = ctx.createLinearGradient(0, y, 0, y + len);
    g.addColorStop(0, `rgba(48,34,20,${grime * range(grimeRng, 0.12, 0.36)})`);
    g.addColorStop(0.6, `rgba(64,48,32,${grime * 0.16})`);
    g.addColorStop(1, 'rgba(64,48,32,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w, y + len * 0.5, x + w * 0.3, y + len);
    ctx.lineTo(x - w * 0.3, y + len);
    ctx.quadraticCurveTo(x - w * 0.5, y + len * 0.5, x, y);
    ctx.fill();
  }
  // Dark grime build-up near lower edges.
  const edgeGrad = ctx.createLinearGradient(0, size * 0.72, 0, size);
  edgeGrad.addColorStop(0, 'rgba(42,30,18,0)');
  edgeGrad.addColorStop(1, `rgba(42,30,18,${0.28 * grime})`);
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, size * 0.72, size, size * 0.28);
  // Speckles of grime.
  for (let i = 0; i < 650 * grime; i++) {
    const x = grimeRng() * size;
    const y = grimeRng() * size;
    const r = range(grimeRng, 0.5, 2.2);
    ctx.fillStyle = `rgba(38,28,18,${range(grimeRng, 0.15, 0.5)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }

  // Scratches, scuffs and a few deep gouges.
  for (let i = 0; i < scratches; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = range(rng, size * 0.015, size * 0.14);
    const a = range(rng, -0.7, 0.7) + (rng() > 0.82 ? Math.PI / 2 : 0);
    const deep = rng() > 0.8;
    ctx.lineCap = 'round';
    ctx.strokeStyle = deep
      ? `rgba(40,30,22,${range(rng, 0.4, 0.75)})`
      : rng() > 0.5
        ? `rgba(255,250,236,${range(rng, 0.15, 0.4)})`
        : `rgba(36,28,20,${range(rng, 0.15, 0.4)})`;
    ctx.lineWidth = deep ? range(rng, 1.2, 2.8) : range(rng, 0.5, 1.6);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + range(rng, -8, 8), y + Math.sin(a) * len * 0.5 + range(rng, -8, 8), x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
    if (deep) {
      ctx.strokeStyle = `rgba(255,250,240,${range(rng, 0.2, 0.5)})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(x + 1, y + 1.4);
      ctx.lineTo(x + Math.cos(a) * len + 1, y + Math.sin(a) * len + 1.4);
      ctx.stroke();
    }
    // Roughness changes along scratches.
    rctx.strokeStyle = deep ? 'rgba(235,235,235,0.75)' : 'rgba(225,225,225,0.5)';
    rctx.lineWidth = range(rng, 0.8, 2.6);
    rctx.beginPath();
    rctx.moveTo((x / size) * rs, (y / size) * rs);
    rctx.lineTo(((x + Math.cos(a) * len) / size) * rs, ((y + Math.sin(a) * len) / size) * rs);
    rctx.stroke();
  }
  // Broad scuff marks: chalky rubber transfer.
  for (let i = 0; i < Math.round(scratches * 0.35); i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = range(rng, size * 0.03, size * 0.1);
    const a = range(rng, -0.5, 0.5);
    ctx.strokeStyle = `rgba(120,116,108,${range(rng, 0.1, 0.26)})`;
    ctx.lineWidth = range(rng, 4, 14);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }

  // Dirt settled in scuffs.
  for (let i = 0; i < 16; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, size * 0.01, size * 0.05), `rgba(26,20,14,${range(rng, 0.1, 0.26)})`);
  }

  const map = canvasTexture(canvas, { srgb: true, wrap: true, anisotropy: aniso, name: `${name}Map` });
  const roughnessMap = canvasTexture(rc, { srgb: false, wrap: true, anisotropy: aniso, name: `${name}Rough` });
  const bumpMap = canvasTexture(makeBumpCanvas(seed ^ 0xbeef, Math.min(60, scratches)), {
    srgb: false,
    wrap: true,
    anisotropy: aniso,
    name: `${name}Bump`,
  });
  return { map, roughnessMap, bumpMap };
}

export function createPlasticTextures(aniso = 8) {
  const out = {};
  for (const [key, spec] of Object.entries(PLASTIC_SPECS)) {
    out[key] = makePlastic(spec, aniso);
  }
  return out;
}

/* ================================================================== */
/* Stickers, decals and toy signage                                     */
/* ================================================================== */

function weatheredSticker(canvas, seed, opts = {}) {
  const ctx = canvas.getContext('2d');
  addStickerWear(ctx, canvas.width, canvas.height, {
    seed,
    scuffs: opts.scuffs ?? 60,
    chunks: opts.chunks ?? 9,
    alpha: opts.alpha ?? 0.5,
    edgeErase: opts.edgeErase ?? 0.55,
  });
  return canvas;
}

function drawSheepFaceIcon(ctx, cx, cy, r, opts = {}) {
  const { wear = 0, seed = 5, faded = false } = opts;
  const rng = mulberry32(seed);
  ctx.save();
  // Wool cloud.
  ctx.fillStyle = faded ? '#e8e0cf' : '#fffaf0';
  ctx.strokeStyle = '#2d3b57';
  ctx.lineWidth = r * 0.07;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const rr = r * 0.95;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * rr * 0.92, cy + Math.sin(a) * rr * 0.82, r * 0.38, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.92, 0, TAU);
  ctx.fill();
  ctx.stroke();
  // Face.
  ctx.fillStyle = faded ? '#edd0b2' : '#f6d8bb';
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.12, r * 0.68, r * 0.74, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
  // Horns.
  ctx.strokeStyle = '#b78e52';
  ctx.lineWidth = r * 0.12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx - r * 0.5, cy - r * 0.55, r * 0.25, 0.4, 3.4);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + r * 0.5, cy - r * 0.55, r * 0.25, -0.3, 2.7);
  ctx.stroke();
  // Eyes.
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#fffdf8';
    ctx.beginPath();
    ctx.ellipse(cx + s * r * 0.25, cy - r * 0.02, r * 0.17, r * 0.22, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#2e2a2a';
    ctx.lineWidth = r * 0.055;
    ctx.stroke();
    ctx.fillStyle = '#2b1a12';
    ctx.beginPath();
    ctx.ellipse(cx + s * r * 0.23, cy + r * 0.0, r * 0.085, r * 0.13, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx + s * r * 0.2 - r * 0.025, cy - r * 0.05, r * 0.032, 0, TAU);
    ctx.fill();
  }
  // Smile and nose.
  ctx.strokeStyle = '#3a2a22';
  ctx.lineWidth = r * 0.06;
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.26, r * 0.24, 0.25, Math.PI - 0.25);
  ctx.stroke();
  ctx.fillStyle = '#8a4c36';
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.18, r * 0.07, r * 0.045, 0, 0, TAU);
  ctx.fill();
  // Blush.
  ctx.fillStyle = 'rgba(236,116,118,0.45)';
  ctx.beginPath();
  ctx.ellipse(cx - r * 0.45, cy + r * 0.28, r * 0.12, r * 0.075, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + r * 0.45, cy + r * 0.28, r * 0.12, r * 0.075, 0, 0, TAU);
  ctx.fill();
  // Blue collar + bell.
  ctx.strokeStyle = '#2d66b8';
  ctx.lineWidth = r * 0.13;
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.74, r * 0.4, 0.15, Math.PI - 0.15);
  ctx.stroke();
  ctx.fillStyle = '#e5b73e';
  ctx.strokeStyle = '#7a5a20';
  ctx.lineWidth = r * 0.045;
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.9, r * 0.13, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  // Small scratches on the print.
  if (wear > 0) {
    for (let i = 0; i < wear; i++) {
      const x = cx + range(rng, -r, r);
      const y = cy + range(rng, -r, r);
      ctx.strokeStyle = rng() > 0.5 ? 'rgba(255,255,245,0.35)' : 'rgba(30,24,18,0.32)';
      ctx.lineWidth = range(rng, 0.6, 1.8);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + range(rng, -r * 0.4, r * 0.4), y + range(rng, -r * 0.25, r * 0.25));
      ctx.stroke();
    }
  }
}

function makeLogoBoard(aniso) {
  const W = 1024;
  const H = 512;
  const { canvas, ctx } = createCanvas(W, H);
  // Cloud-shaped faded blue painted backdrop.
  ctx.save();
  const rng = mulberry32(0x1060);
  // Rainbow arcs behind.
  const rainbow = ['#e94a44', '#f19a3a', '#f4d44c', '#60b86b', '#4b86cf', '#8b66b3'];
  rainbow.forEach((col, i) => {
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.82;
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.arc(W * 0.76, H * 0.78, 300 - i * 22, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;
  // Clouds.
  const cloud = (x, y, s, fill = '#fff7e6') => {
    ctx.fillStyle = fill;
    ctx.strokeStyle = '#3c5d8b';
    ctx.lineWidth = s * 0.1;
    for (const [ox, oy, rr] of [
      [-0.8, 0.15, 0.55],
      [-0.2, -0.25, 0.66],
      [0.5, 0.05, 0.58],
      [0.95, 0.3, 0.4],
    ]) {
      ctx.beginPath();
      ctx.arc(x + ox * s, y + oy * s, rr * s, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillRect(x - s * 0.85, y + s * 0.25, s * 1.85, s * 0.45);
  };
  cloud(140, 140, 80);
  cloud(900, 360, 66, '#e9f4ff');
  // Stars.
  for (let i = 0; i < 9; i++) {
    const x = range(rng, 60, W - 60);
    const y = range(rng, 50, H - 60);
    const r = range(rng, 12, 28);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(range(rng, -0.4, 0.4));
    ctx.fillStyle = '#ffe45c';
    ctx.strokeStyle = '#c48a22';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const rr = k % 2 === 0 ? r : r * 0.45;
      const a = (k / 10) * TAU - Math.PI / 2;
      if (k === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  // Sheep mascot.
  ctx.save();
  ctx.translate(186, 306);
  drawSheepFaceIcon(ctx, 0, 0, 148, { wear: 34, seed: 12 });
  ctx.restore();
  // Big bubbly title.
  drawBubbleText(ctx, '喜羊羊', 610, 236, 190, {
    fill: '#e53c31',
    fill2: '#b91518',
    stroke: '#fff4d8',
    outline: '#34507e',
    strokeWidth: 34,
    outlineWidth: 48,
  });
  // Subtitle.
  ctx.save();
  ctx.font = `900 58px ${FONT_ROUND}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#31517f';
  ctx.lineWidth = 14;
  ctx.strokeText('儿童摇摇车', 610, 380);
  ctx.fillStyle = '#fff1b8';
  ctx.fillText('儿童摇摇车', 610, 380);
  // Small English-ish brand sans.
  ctx.font = `800 26px ${FONT_SANS}`;
  ctx.fillStyle = 'rgba(53,81,126,0.85)';
  ctx.fillText('HAPPY LAMB RIDE · 1元', 610, 430);
  ctx.restore();

  // Partial peeled/torn top-right corner.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.moveTo(W, 0);
  ctx.lineTo(W - 150, 0);
  ctx.quadraticCurveTo(W - 118, 26, W - 80, 20);
  ctx.quadraticCurveTo(W - 36, 64, W, 92);
  ctx.closePath();
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
  const worn = weatheredSticker(canvas, 0x1061, { scuffs: 120, chunks: 16, alpha: 0.6, edgeErase: 0.7 });
  return canvasTexture(worn, { srgb: true, wrap: false, anisotropy: aniso, name: 'logoBoard' });
}

function makeCoinHeader(aniso) {
  const W = 512;
  const H = 320;
  const { canvas, ctx } = createCanvas(W, H);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#fff6dc');
  g.addColorStop(0.55, '#ffe19c');
  g.addColorStop(1, '#e9b75d');
  ctx.fillStyle = g;
  roundRect(ctx, 12, 12, W - 24, H - 24, 54);
  ctx.fill();
  ctx.strokeStyle = '#a76824';
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 4;
  roundRect(ctx, 26, 26, W - 52, H - 52, 42);
  ctx.stroke();
  // Coin icon.
  const cx = 106;
  const cy = 160;
  const coinGrad = ctx.createRadialGradient(cx - 16, cy - 20, 4, cx, cy, 66);
  coinGrad.addColorStop(0, '#fff19a');
  coinGrad.addColorStop(0.5, '#f2c841');
  coinGrad.addColorStop(1, '#b7841e');
  ctx.fillStyle = coinGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 66, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#7a561a';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,244,190,0.8)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 51, 0, TAU);
  ctx.stroke();
  ctx.fillStyle = '#7a561a';
  ctx.font = `900 68px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('1', cx, cy + 4);
  // Text.
  drawBubbleText(ctx, '投币一元', 322, 142, 108, {
    fill: '#e4382d',
    fill2: '#b21417',
    stroke: '#fff7e2',
    outline: '#3e5a8c',
    strokeWidth: 22,
    outlineWidth: 30,
  });
  ctx.fillStyle = '#3d5e90';
  ctx.font = `800 36px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText('投币后请坐稳 · 开始摇摇', 306, 246);
  ctx.fillStyle = '#fff8e8';
  ctx.strokeStyle = '#3d5e90';
  ctx.lineWidth = 7;
  ctx.font = `900 30px ${FONT_ROUND}`;
  ctx.strokeText('喜羊羊 · 伴你快乐童年', 290, 286);
  ctx.fillText('喜羊羊 · 伴你快乐童年', 290, 286);
  const worn = weatheredSticker(canvas, 0x1062, { scuffs: 80, chunks: 12, alpha: 0.55 });
  return canvasTexture(worn, { srgb: true, wrap: false, anisotropy: aniso, name: 'coinHeader' });
}

function makeWarning(aniso) {
  const W = 512;
  const H = 256;
  const { canvas, ctx } = createCanvas(W, H);
  ctx.save();
  // Taped paper label.
  ctx.fillStyle = '#f4edd9';
  roundRect(ctx, 18, 18, W - 36, H - 36, 12);
  ctx.fill();
  ctx.strokeStyle = '#2b2a28';
  ctx.lineWidth = 6;
  ctx.stroke();
  // Caution triangle.
  ctx.fillStyle = '#f1c631';
  ctx.strokeStyle = '#25221c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(96, 84);
  ctx.lineTo(158, 190);
  ctx.lineTo(34, 190);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#25221c';
  ctx.font = `900 70px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('!', 96, 150);
  // Text.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#b6201c';
  ctx.font = `900 54px ${FONT_SANS}`;
  ctx.fillText('温馨提示', 188, 80);
  ctx.fillStyle = '#26231f';
  ctx.font = `700 34px ${FONT_SANS}`;
  ctx.fillText('请勿攀爬　投币后坐稳', 188, 136);
  ctx.font = `600 26px ${FONT_SANS}`;
  ctx.fillStyle = 'rgba(38,35,31,0.85)';
  ctx.fillText('三岁以下儿童须由成人陪同', 188, 182);
  // Tape strips at corners.
  const tape = (x, y, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = 'rgba(227,210,170,0.78)';
    ctx.fillRect(-56, -17, 112, 34);
    ctx.strokeStyle = 'rgba(168,146,104,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-52, -8);
    ctx.lineTo(52, -8);
    ctx.moveTo(-52, 8);
    ctx.lineTo(52, 8);
    ctx.stroke();
    ctx.restore();
  };
  tape(40, 30, -0.5);
  tape(W - 42, 34, 0.45);
  ctx.restore();
  const worn = weatheredSticker(canvas, 0x1063, { scuffs: 70, chunks: 6, alpha: 0.55, edgeErase: 0.4 });
  return canvasTexture(worn, { srgb: true, wrap: false, anisotropy: aniso, name: 'warningSticker' });
}

function makeStartButton(aniso) {
  const S = 256;
  const { canvas, ctx } = createCanvas(S, S);
  const c = S / 2;
  const rng = mulberry32(0x1064);
  // Outer chrome/plastic ring.
  const ring = ctx.createRadialGradient(c - 20, c - 24, 10, c, c, 118);
  ring.addColorStop(0, '#f2f1e8');
  ring.addColorStop(0.55, '#a9b0ad');
  ring.addColorStop(0.8, '#5e6664');
  ring.addColorStop(1, '#2f3434');
  ctx.fillStyle = ring;
  ctx.beginPath();
  ctx.arc(c, c, 118, 0, TAU);
  ctx.fill();
  // Red/orange start button.
  const btn = ctx.createRadialGradient(c - 26, c - 32, 6, c, c, 92);
  btn.addColorStop(0, '#ff8a6f');
  btn.addColorStop(0.35, '#e63b2f');
  btn.addColorStop(0.85, '#9d1717');
  btn.addColorStop(1, '#5d0c0c');
  ctx.fillStyle = btn;
  ctx.beginPath();
  ctx.arc(c, c, 92, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,8,8,0.85)';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = '#fff3ce';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `900 64px ${FONT_ROUND}`;
  ctx.fillText('开始', c, c - 4);
  ctx.font = `700 22px ${FONT_SANS}`;
  ctx.fillText('START', c, c + 50);
  // Scuffs.
  for (let i = 0; i < 22; i++) {
    ctx.strokeStyle = `rgba(255,240,220,${range(rng, 0.12, 0.32)})`;
    ctx.lineWidth = range(rng, 0.6, 2);
    ctx.beginPath();
    const x = c + range(rng, -90, 90);
    const y = c + range(rng, -90, 90);
    ctx.moveTo(x, y);
    ctx.lineTo(x + range(rng, -26, 30), y + range(rng, -14, 14));
    ctx.stroke();
  }
  softBlob(ctx, c + 46, c + 48, 38, 'rgba(25,18,12,0.32)');
  return canvasTexture(canvas, { srgb: true, wrap: false, anisotropy: aniso, name: 'startButton' });
}

function makeSmallDecals(aniso) {
  const out = {};
  // Rainbow sticker.
  {
    const W = 512;
    const H = 320;
    const { canvas, ctx } = createCanvas(W, H);
    const cols = ['#de3d37', '#ef8d33', '#f0cb3d', '#5aad61', '#4479c4', '#7c5aa9'];
    cols.forEach((col, i) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 24;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.arc(W / 2, H - 42, 186 - i * 24, Math.PI, TAU);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    // Clouds at both feet.
    ctx.fillStyle = '#fff8e8';
    ctx.strokeStyle = '#35527e';
    ctx.lineWidth = 7;
    for (const cx of [100, 412]) {
      for (const [ox, oy, r] of [[0, 0, 48], [42, -18, 56], [84, 8, 42], [36, 38, 48], [-30, 34, 34]]) {
        ctx.beginPath();
        ctx.arc(cx + ox, H - 70 + oy, r, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
    }
    // Stars.
    const rng = mulberry32(0x701);
    for (let i = 0; i < 5; i++) {
      const x = range(rng, 60, W - 60);
      const y = range(rng, 40, 160);
      ctx.fillStyle = '#ffe45c';
      ctx.strokeStyle = '#b88320';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x, y, range(rng, 8, 16), 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    const worn = weatheredSticker(canvas, 0x7012, { scuffs: 45, chunks: 8, alpha: 0.5 });
    out.rainbow = canvasTexture(worn, { srgb: true, wrap: false, anisotropy: aniso, name: 'rainbowDecal' });
  }
  // Star sticker.
  {
    const S = 256;
    const { canvas, ctx } = createCanvas(S, S);
    const c = S / 2;
    ctx.save();
    ctx.translate(c, c);
    ctx.rotate(0.12);
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const r = k % 2 === 0 ? 104 : 46;
      const a = (k / 10) * TAU - Math.PI / 2;
      if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    const g = ctx.createRadialGradient(-20, -26, 4, 0, 0, 110);
    g.addColorStop(0, '#fff8a8');
    g.addColorStop(0.5, '#ffd83f');
    g.addColorStop(1, '#c18a1e');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = '#8b5c16';
    ctx.lineWidth = 8;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,250,210,0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 66, 0, TAU);
    ctx.stroke();
    ctx.restore();
    const worn = weatheredSticker(canvas, 0x7022, { scuffs: 26, chunks: 5, alpha: 0.45 });
    out.star = canvasTexture(worn, { srgb: true, wrap: false, anisotropy: aniso, name: 'starDecal' });
  }
  // Cloud sticker.
  {
    const W = 384;
    const H = 224;
    const { canvas, ctx } = createCanvas(W, H);
    ctx.fillStyle = '#eef7ff';
    ctx.strokeStyle = '#42628f';
    ctx.lineWidth = 9;
    ctx.beginPath();
    const shapes = [[90, 134, 54], [144, 100, 66], [202, 108, 56], [252, 134, 46], [156, 146, 62]];
    for (const [x, y, r] of shapes) {
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, TAU);
    }
    ctx.fill();
    ctx.stroke();
    // Fill interior so no inner strokes show (repeat with fills only).
    ctx.fillStyle = '#eef7ff';
    for (const [x, y, r] of shapes) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
    }
    ctx.fillRect(80, 130, 200, 60);
    ctx.strokeStyle = '#42628f';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(42, 184);
    ctx.quadraticCurveTo(188, 204, 340, 180);
    ctx.stroke();
    const worn = weatheredSticker(canvas, 0x7032, { scuffs: 30, chunks: 5, alpha: 0.45 });
    out.cloud = canvasTexture(worn, { srgb: true, wrap: false, anisotropy: aniso, name: 'cloudDecal' });
  }
  // Round sheep badge.
  {
    const S = 384;
    const { canvas, ctx } = createCanvas(S, S);
    const c = S / 2;
    const g = ctx.createRadialGradient(c, c, 10, c, c, 180);
    g.addColorStop(0, '#fff8e4');
    g.addColorStop(0.72, '#bde3f1');
    g.addColorStop(1, '#6da9c5');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(c, c, 172, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#335b82';
    ctx.lineWidth = 12;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(c, c, 152, 0, TAU);
    ctx.stroke();
    drawSheepFaceIcon(ctx, c, c - 8, 104, { wear: 30, seed: 77 });
    ctx.fillStyle = '#e0382d';
    ctx.font = `900 42px ${FONT_ROUND}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#fff6df';
    ctx.lineWidth = 9;
    ctx.strokeText('喜羊羊', c, c + 138);
    ctx.fillText('喜羊羊', c, c + 138);
    const worn = weatheredSticker(canvas, 0x7042, { scuffs: 38, chunks: 6, alpha: 0.48 });
    out.badge = canvasTexture(worn, { srgb: true, wrap: false, anisotropy: aniso, name: 'sheepBadge' });
  }
  // Dirty packing tape.
  {
    const W = 512;
    const H = 128;
    const { canvas, ctx } = createCanvas(W, H);
    const rng = mulberry32(0x7052);
    ctx.fillStyle = 'rgba(224,206,164,0.86)';
    ctx.fillRect(16, 22, W - 32, H - 44);
    ctx.fillStyle = 'rgba(190,170,128,0.5)';
    for (let i = 0; i < 7; i++) {
      const x = range(rng, 30, W - 30);
      ctx.fillRect(x, 22, range(rng, 2, 10), H - 44);
    }
    ctx.strokeStyle = 'rgba(118,99,68,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 22, W - 32, H - 44);
    const worn = weatheredSticker(canvas, 0x7053, { scuffs: 60, chunks: 6, alpha: 0.55, edgeErase: 0.8 });
    out.tape = canvasTexture(worn, { srgb: true, wrap: false, anisotropy: aniso, name: 'tapeDecal' });
  }
  // Tiny manufacturer plate.
  {
    const W = 512;
    const H = 160;
    const { canvas, ctx } = createCanvas(W, H);
    ctx.fillStyle = '#c8c3b4';
    roundRect(ctx, 8, 8, W - 16, H - 16, 14);
    ctx.fill();
    ctx.strokeStyle = '#4b4a44';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = '#3c3a35';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 38px ${FONT_SANS}`;
    ctx.fillText('咸阳宫玩具厂', W / 2, 55);
    ctx.font = `600 28px ${FONT_SANS}`;
    ctx.fillText('喜羊羊投币摇摇车 · 检验合格 001', W / 2, 105);
    // Rivets.
    for (const x of [34, W - 34]) {
      ctx.fillStyle = '#6a665a';
      ctx.beginPath();
      ctx.arc(x, H / 2, 9, 0, TAU);
      ctx.fill();
    }
    const worn = weatheredSticker(canvas, 0x7062, { scuffs: 40, chunks: 4, alpha: 0.5, edgeErase: 0.35 });
    out.plate = canvasTexture(worn, { srgb: true, wrap: false, anisotropy: aniso, name: 'brandPlate' });
  }
  return out;
}

export function createStickerTextures(aniso = 8) {
  return {
    logoBoard: makeLogoBoard(aniso),
    coinHeader: makeCoinHeader(aniso),
    warning: makeWarning(aniso),
    startButton: makeStartButton(aniso),
    ...makeSmallDecals(aniso),
  };
}
