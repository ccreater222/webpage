import {
  canvasTexture,
  createCanvas,
  drawCloudBorder,
  drawCloudScroll,
  drawDragonRoundel,
  drawFret,
  drawMist,
  drawSeal,
  FONT_DISPLAY,
  FONT_SANS,
  FONT_SERIF,
  goldGradient,
  PALETTE,
  roundRect,
  softBlob,
} from './canvas.js';
import { TAU, clamp, fbm2, mixHex, mulberry32, range, valueNoise2 } from './utils.js';

/* ================================================================== */
/* Helpers                                                             */
/* ================================================================== */

function gridLines(ctx, w, h, step, color, lw = 1) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  for (let x = 0; x <= w; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y <= h; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
  ctx.restore();
}

function weavePattern(ctx, w, h, seed, strength = 0.06, step = 4) {
  const rng = mulberry32(seed);
  ctx.save();
  for (let y = 0; y < h; y += step) {
    ctx.fillStyle = `rgba(255,245,225,${strength * range(rng, 0.3, 0.9)})`;
    ctx.fillRect(0, y, w, 1);
    ctx.fillStyle = `rgba(0,0,0,${strength * range(rng, 0.4, 1.3)})`;
    ctx.fillRect(0, y + step / 2, w, 1);
  }
  for (let x = 0; x < w; x += step * 2) {
    ctx.fillStyle = `rgba(0,0,0,${strength * range(rng, 0.1, 0.45)})`;
    ctx.fillRect(x, 0, 1, h);
  }
  ctx.restore();
}

function makeStoneVeins(ctx, w, h, rng, count, light, dark) {
  for (let i = 0; i < count; i++) {
    const x0 = rng() * w;
    const y0 = rng() * h;
    const len = range(rng, 40, w * 0.55);
    const ang = range(rng, -0.9, 0.9) + (rng() > 0.8 ? Math.PI / 2 : 0);
    ctx.strokeStyle = rng() > 0.5 ? light : dark;
    ctx.lineWidth = range(rng, 0.5, 2.2);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(
      x0 + Math.cos(ang) * len * 0.33 + range(rng, -18, 18),
      y0 + Math.sin(ang) * len * 0.33 + range(rng, -18, 18),
      x0 + Math.cos(ang) * len * 0.66 + range(rng, -24, 24),
      y0 + Math.sin(ang) * len * 0.66 + range(rng, -24, 24),
      x0 + Math.cos(ang) * len,
      y0 + Math.sin(ang) * len,
    );
    ctx.stroke();
  }
}

/* ================================================================== */
/* Floor, carpet, lacquer, stone                                       */
/* ================================================================== */

function makeFloor(aniso) {
  const size = 2048;
  const { canvas, ctx } = createCanvas(size, size);
  const rng = mulberry32(0xf100a);
  ctx.fillStyle = '#07090a';
  ctx.fillRect(0, 0, size, size);
  const tiles = 4;
  const ts = size / tiles;

  for (let ty = 0; ty < tiles; ty++) {
    for (let tx = 0; tx < tiles; tx++) {
      const x = tx * ts;
      const y = ty * ts;
      const tone = range(rng, -12, 10);
      const g = ctx.createLinearGradient(x, y, x + ts, y + ts);
      g.addColorStop(0, `rgb(${15 + tone + range(rng, -4, 4)},${17 + tone},${19 + tone})`);
      g.addColorStop(0.48, `rgb(${9 + tone},${11 + tone},${13 + tone})`);
      g.addColorStop(1, `rgb(${5 + tone},${7 + tone},${9 + tone})`);
      ctx.fillStyle = g;
      ctx.fillRect(x + 5, y + 5, ts - 10, ts - 10);

      // Cold mineral clouds.
      for (let i = 0; i < 12; i++) {
        const bx = x + rng() * ts;
        const by = y + rng() * ts;
        const r = range(rng, ts * 0.06, ts * 0.28);
        const tint = rng() > 0.5 ? [60, 72, 74] : [22, 26, 30];
        const bg = ctx.createRadialGradient(bx, by, 0, bx, by, r);
        bg.addColorStop(0, `rgba(${tint[0]},${tint[1]},${tint[2]},${range(rng, 0.06, 0.17)})`);
        bg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = bg;
        ctx.fillRect(bx - r, by - r, r * 2, r * 2);
      }
      // Quartz veining.
      makeStoneVeins(
        ctx,
        ts,
        ts,
        rng,
        6,
        `rgba(180,190,184,${range(rng, 0.05, 0.14)})`,
        'rgba(0,0,0,0.22)',
      );

      // Gold inlay on alternate tiles + corner frets.
      if ((tx + ty) % 2 === 0) {
        ctx.save();
        ctx.translate(x, y);
        ctx.strokeStyle = goldGradient(ctx, 0, 0, ts, ts, 0.55);
        ctx.lineWidth = 2.2;
        const m = ts * 0.075;
        ctx.strokeRect(m, m, ts - m * 2, ts - m * 2);
        ctx.strokeStyle = goldGradient(ctx, 0, 0, ts, ts, 0.26);
        ctx.lineWidth = 1.2;
        ctx.strokeRect(m * 1.55, m * 1.55, ts - m * 3.1, ts - m * 3.1);
        // Corner fret brackets.
        ctx.strokeStyle = goldGradient(ctx, 0, 0, ts, ts, 0.5);
        ctx.lineWidth = 4;
        const cs = ts * 0.12;
        for (const [cx, cy, sx, sy] of [
          [m, m, 1, 1],
          [ts - m, m, -1, 1],
          [m, ts - m, 1, -1],
          [ts - m, ts - m, -1, -1],
        ]) {
          ctx.beginPath();
          ctx.moveTo(cx + sx * cs, cy);
          ctx.lineTo(cx, cy);
          ctx.lineTo(cx, cy + sy * cs);
          ctx.moveTo(cx + sx * cs * 0.6, cy + sy * cs * 0.18);
          ctx.lineTo(cx + sx * cs * 0.18, cy + sy * cs * 0.18);
          ctx.lineTo(cx + sx * cs * 0.18, cy + sy * cs * 0.6);
          ctx.stroke();
        }
        drawCloudScroll(ctx, ts * 0.5, ts * 0.5, ts * 0.3, {
          color: goldGradient(ctx, x, y, x + ts, y + ts, 0.24),
          lineWidth: 2,
        });
        ctx.restore();
      }
    }
  }

  // Grout: dark, slightly irregular.
  ctx.save();
  for (let i = 0; i <= tiles; i++) {
    const p = i * ts;
    ctx.strokeStyle = 'rgba(0,0,0,0.95)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(95,105,104,0.18)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(p + 6, 0);
    ctx.lineTo(p + 6, size);
    ctx.moveTo(0, p + 6);
    ctx.lineTo(size, p + 6);
    ctx.stroke();
  }
  ctx.restore();

  // Long cracks.
  ctx.save();
  for (let i = 0; i < 6; i++) {
    let x = rng() * size;
    let y = rng() * size;
    ctx.strokeStyle = 'rgba(0,0,0,0.55)';
    ctx.lineWidth = range(rng, 1, 2.5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 0; k < 8; k++) {
      x += range(rng, -50, 50);
      y += range(rng, 20, 70);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Floor dust / old sheen variation.
  for (let i = 0; i < 28; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, 80, 300), `rgba(86,74,54,${range(rng, 0.03, 0.09)})`);
  }

  const map = canvasTexture(canvas, { srgb: true, wrap: true, repeat: [2.6, 2.8], anisotropy: aniso, name: 'floorMap' });

  // Roughness: polished in some areas, dusty others.
  const { canvas: rc, ctx: rctx } = createCanvas(512, 512);
  rctx.fillStyle = '#787878';
  rctx.fillRect(0, 0, 512, 512);
  const rrng = mulberry32(0x510e);
  for (let i = 0; i < 34; i++) {
    const x = rrng() * 512;
    const y = rrng() * 512;
    const r = range(rrng, 40, 170);
    const v = Math.round(range(rrng, 40, 190));
    softBlob(rctx, x, y, r, `rgba(${v},${v},${v},0.55)`, 'rgba(120,120,120,0)');
  }
  const roughnessMap = canvasTexture(rc, { srgb: false, wrap: true, anisotropy: aniso, name: 'floorRoughness' });

  // Alpha: wet/polished patches let the planar reflection show through.
  const { canvas: ac, ctx: actx } = createCanvas(512, 512);
  actx.fillStyle = '#bdbdbd';
  actx.fillRect(0, 0, 512, 512);
  const arng = mulberry32(0xa1fa);
  for (let i = 0; i < 26; i++) {
    const x = arng() * 512;
    const y = arng() * 512;
    const r = range(arng, 30, 150);
    const g = actx.createRadialGradient(x, y, 0, x, y, r);
    const v = Math.round(range(arng, 62, 160));
    g.addColorStop(0, `rgba(${v},${v},${v},0.85)`);
    g.addColorStop(1, 'rgba(210,210,210,0)');
    actx.fillStyle = g;
    actx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const alphaMap = canvasTexture(ac, { srgb: false, wrap: true, anisotropy: aniso, name: 'floorAlpha' });

  return { map, roughnessMap, alphaMap };
}

function makeCarpet(aniso) {
  const W = 768;
  const H = 2048;
  const { canvas, ctx } = createCanvas(W, H);
  const rng = mulberry32(0xca4e7);
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, '#5b0b0a');
  g.addColorStop(0.25, '#7e1712');
  g.addColorStop(0.5, '#8c1c15');
  g.addColorStop(0.75, '#7c1511');
  g.addColorStop(1, '#560a09');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  weavePattern(ctx, W, H, 0xca4e, 0.055, 5);

  // Deep pile tonal streaks.
  for (let i = 0; i < 70; i++) {
    const x = rng() * W;
    const y = rng() * H;
    const r = range(rng, 20, 120);
    softBlob(ctx, x, y, r, rng() > 0.5 ? `rgba(38,4,4,${range(rng, 0.08, 0.2)})` : `rgba(186,62,36,${range(rng, 0.04, 0.09)})`);
  }

  // Borders — two vertical gilded bands with clouds and frets.
  const borderW = 108;
  for (const side of [0, 1]) {
    const x = side === 0 ? 16 : W - borderW - 16;
    ctx.fillStyle = '#160b08';
    ctx.fillRect(x, 0, borderW, H);
    ctx.strokeStyle = goldGradient(ctx, x, 0, x + borderW, H, 0.9);
    ctx.lineWidth = 4;
    ctx.strokeRect(x + 8, 12, borderW - 16, H - 24);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 20, 28, borderW - 30, H - 56);
    // Repeating ruyi clouds down the border.
    for (let y = 90; y < H - 60; y += 138) {
      drawCloudScroll(ctx, x + borderW / 2, y, 44, {
        color: goldGradient(ctx, x, y - 40, x + borderW, y + 40, 0.9),
        lineWidth: 2.1,
        rotation: Math.PI / 2,
      });
      ctx.fillStyle = 'rgba(216,176,91,0.8)';
      ctx.beginPath();
      ctx.arc(x + borderW / 2, y + 69, 3.4, 0, TAU);
      ctx.fill();
    }
  }

  // Central field: lozenge lattice.
  const fieldX = 140;
  const fieldW = W - 280;
  ctx.save();
  ctx.strokeStyle = 'rgba(214,168,82,0.17)';
  ctx.lineWidth = 1.4;
  const cell = 164;
  for (let y = -cell; y < H + cell; y += cell * 1.35) {
    for (let x = fieldX - 60; x < fieldX + fieldW + 60; x += cell) {
      const offset = Math.round(y / (cell * 1.35)) % 2 ? cell / 2 : 0;
      ctx.beginPath();
      ctx.moveTo(x + offset, y);
      ctx.lineTo(x + offset + cell * 0.5, y + cell * 0.56);
      ctx.lineTo(x + offset, y + cell * 1.12);
      ctx.lineTo(x + offset - cell * 0.5, y + cell * 0.56);
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.restore();

  // Repeated imperial medallions down the centre.
  for (let y = 256; y < H - 160; y += 512) {
    ctx.save();
    ctx.translate(W / 2, y);
    ctx.strokeStyle = goldGradient(ctx, -120, -120, 120, 120, 0.62);
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 122, 0, TAU);
    ctx.stroke();
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, 106, 0, TAU);
    ctx.stroke();
    drawCloudScroll(ctx, 0, 0, 84, {
      color: goldGradient(ctx, -90, -90, 90, 90, 0.55),
      lineWidth: 2.4,
      rotation: (y / 512) % 2 ? Math.PI : 0,
    });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 114, Math.sin(a) * 114, 3, 0, TAU);
      ctx.fillStyle = 'rgba(224,184,102,0.55)';
      ctx.fill();
    }
    ctx.restore();
  }

  // Foot-traffic wear: faint path down the middle.
  const wear = ctx.createLinearGradient(0, 0, W, 0);
  wear.addColorStop(0, 'rgba(0,0,0,0)');
  wear.addColorStop(0.5, 'rgba(34,14,8,0.18)');
  wear.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = wear;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) {
    const x = rng() * W;
    const y = rng() * H;
    softBlob(ctx, x, y, range(rng, 12, 70), `rgba(30,10,6,${range(rng, 0.04, 0.16)})`);
  }

  // End tassel shadow bands.
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(0, 0, W, 24);
  ctx.fillRect(0, H - 24, W, 24);

  const map = canvasTexture(canvas, { srgb: true, wrap: true, repeat: [1, 2], anisotropy: aniso, name: 'carpetMap' });

  const { canvas: rc, ctx: rctx } = createCanvas(256, 512);
  rctx.fillStyle = '#d0d0d0';
  rctx.fillRect(0, 0, 256, 512);
  weavePattern(rctx, 256, 512, 0x77, 0.2, 4);
  const roughnessMap = canvasTexture(rc, { srgb: false, wrap: true, anisotropy: aniso, name: 'carpetRough' });
  return { map, roughnessMap };
}

function makeLacquer(kind, aniso) {
  const size = 512;
  const { canvas, ctx } = createCanvas(size, size);
  const rng = mulberry32(kind === 'red' ? 0x1ac1 : 0x1ac2);
  const base = kind === 'red' ? ['#64100d', '#3b0706', '#4b0a08'] : ['#17100c', '#080605', '#0e0907'];
  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, base[0]);
  g.addColorStop(0.45, base[1]);
  g.addColorStop(1, base[2]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // Flowing grain.
  for (let i = 0; i < 90; i++) {
    const y = (i / 90) * size;
    ctx.strokeStyle =
      kind === 'red'
        ? `rgba(${range(rng, 20, 70)},4,3,${range(rng, 0.12, 0.4)})`
        : `rgba(${range(rng, 40, 80)},${range(rng, 20, 35)},10,${range(rng, 0.12, 0.36)})`;
    ctx.lineWidth = range(rng, 0.6, 2.2);
    ctx.beginPath();
    for (let x = 0; x <= size; x += 24) {
      const yy = y + Math.sin(x * 0.018 + i * 0.7) * 8 + Math.sin(x * 0.05 + i) * 2.2;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  // Lacquer crackle (aged urushi).
  ctx.save();
  ctx.strokeStyle = kind === 'red' ? 'rgba(16,3,2,0.45)' : 'rgba(110,72,36,0.25)';
  for (let i = 0; i < 80; i++) {
    let x = rng() * size;
    let y = rng() * size;
    ctx.lineWidth = range(rng, 0.4, 1.1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 0; k < 3; k++) {
      x += range(rng, -22, 22);
      y += range(rng, -22, 22);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Worn sheen streaks and dust in the grain.
  for (let i = 0; i < 14; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, 30, 130), kind === 'red' ? `rgba(196,84,46,${range(rng, 0.03, 0.09)})` : `rgba(150,104,55,${range(rng, 0.03, 0.08)})`);
  }
  // Edge darkening so repeated textures feel like panels.
  const vg = ctx.createRadialGradient(size / 2, size / 2, size * 0.15, size / 2, size / 2, size * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.25)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, size, size);

  const map = canvasTexture(canvas, { srgb: true, wrap: true, repeat: [2, 2], anisotropy: aniso, name: `${kind}Lacquer` });
  return { map };
}

function makeStone(aniso) {
  const size = 512;
  const { canvas, ctx } = createCanvas(size, size);
  const rng = mulberry32(0x570e);
  ctx.fillStyle = '#2b2b29';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 70; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, 20, 120), `rgba(${range(rng, 20, 90)},${range(rng, 20, 90)},${range(rng, 20, 86)},${range(rng, 0.05, 0.18)})`);
  }
  // Granite speckles.
  for (let i = 0; i < 2400; i++) {
    const v = Math.round(range(rng, 40, 150));
    ctx.fillStyle = `rgba(${v},${v},${v - 4},${range(rng, 0.15, 0.5)})`;
    ctx.fillRect(rng() * size, rng() * size, range(rng, 0.6, 2.2), range(rng, 0.6, 2.2));
  }
  makeStoneVeins(ctx, size, size, rng, 10, 'rgba(180,176,160,0.12)', 'rgba(0,0,0,0.3)');
  // Chisel marks.
  ctx.strokeStyle = 'rgba(12,12,10,0.35)';
  for (let i = 0; i < 50; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.lineWidth = range(rng, 0.6, 1.5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + range(rng, 8, 30), y + range(rng, -3, 3));
    ctx.stroke();
  }
  return { map: canvasTexture(canvas, { srgb: true, wrap: true, repeat: [2, 2], anisotropy: aniso, name: 'stoneMap' }) };
}

/* ================================================================== */
/* Fabrics and painted beams                                           */
/* ================================================================== */

function makeWeaveBump(aniso) {
  const size = 256;
  const { canvas, ctx } = createCanvas(size, size);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.38)';
    ctx.fillRect(0, y, size, 2);
  }
  for (let x = 0; x < size; x += 8) {
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(x, 0, 1.5, size);
  }
  return canvasTexture(canvas, { srgb: false, wrap: true, anisotropy: aniso, name: 'weaveBump' });
}

function makeBrocade(kind, aniso) {
  const size = 1024;
  const { canvas, ctx } = createCanvas(size, size);
  const rng = mulberry32(kind === 'black' ? 0xb1ac : 0x7ed);
  const isBlack = kind === 'black';
  const bg = isBlack ? '#0c0b0c' : '#741410';
  const bg2 = isBlack ? '#141011' : '#8f1c14';
  const gold = isBlack ? '#c49c54' : '#e6ba6c';
  const accent = isBlack ? '#7f1b16' : '#270a08';

  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, bg2);
  bgGrad.addColorStop(0.4, bg);
  bgGrad.addColorStop(0.7, bg2);
  bgGrad.addColorStop(1, bg);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);
  weavePattern(ctx, size, size, 0x77ab, isBlack ? 0.1 : 0.07, 4);

  // Damask cloud-and-lozenge repeat.
  const cells = 4;
  const cs = size / cells;
  for (let cy = 0; cy < cells; cy++) {
    for (let cx = 0; cx < cells; cx++) {
      const x = (cx + (cy % 2) * 0.5) * cs;
      const y = cy * cs;
      const rot = (cx + cy) % 2 ? Math.PI : 0;
      // Lattice diamonds.
      ctx.save();
      ctx.strokeStyle = `${gold}44`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y - cs * 0.45);
      ctx.lineTo(x + cs * 0.42, y);
      ctx.lineTo(x, y + cs * 0.45);
      ctx.lineTo(x - cs * 0.42, y);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
      // Cloud motif.
      drawCloudScroll(ctx, x, y, cs * 0.34, {
        color: gold,
        lineWidth: 3,
        rotation: rot + 0.12,
        alpha: 0.58,
      });
      drawCloudScroll(ctx, x + cs * 0.5, y + cs * 0.25, cs * 0.19, {
        color: accent,
        lineWidth: 2.4,
        rotation: rot + Math.PI * 0.7,
        alpha: 0.8,
      });
      drawCloudScroll(ctx, x - cs * 0.45, y - cs * 0.24, cs * 0.16, {
        color: gold,
        lineWidth: 2,
        rotation: rot + Math.PI * 1.2,
        alpha: 0.36,
      });
      // Small gold studs at diamond corners.
      for (const [ox, oy] of [
        [cs * 0.5, 0],
        [-cs * 0.5, 0],
        [0, cs * 0.5],
        [0, -cs * 0.5],
      ]) {
        ctx.beginPath();
        ctx.arc(x + ox, y + oy, 3.2, 0, TAU);
        ctx.fillStyle = `${gold}88`;
        ctx.fill();
      }
    }
  }

  // Subtle folds / color variation.
  for (let i = 0; i < 18; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, 50, 220), isBlack ? `rgba(120,84,40,${range(rng, 0.02, 0.06)})` : `rgba(250,160,76,${range(rng, 0.02, 0.06)})`);
  }
  const map = canvasTexture(canvas, {
    srgb: true,
    wrap: true,
    repeat: [1, 1],
    anisotropy: aniso,
    name: `${kind}Brocade`,
  });
  return { map };
}

function makeBeamPaint(aniso) {
  const W = 1024;
  const H = 256;
  const { canvas, ctx } = createCanvas(W, H);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1d0d0a');
  g.addColorStop(0.5, '#0c0706');
  g.addColorStop(1, '#1b0b08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Gold edge rules.
  ctx.fillStyle = goldGradient(ctx, 0, 0, W, 0, 0.85);
  ctx.fillRect(0, 10, W, 5);
  ctx.fillRect(0, H - 15, W, 5);
  ctx.fillStyle = 'rgba(165,38,26,0.85)';
  ctx.fillRect(0, 22, W, 8);
  ctx.fillRect(0, H - 30, W, 8);

  // Deep red central field.
  ctx.fillStyle = 'rgba(78,13,10,0.9)';
  ctx.fillRect(0, 38, W, H - 76);

  // Alternating fret blocks and clouds.
  for (let x = 0; x < W; x += 256) {
    ctx.fillStyle = 'rgba(17,8,6,0.92)';
    ctx.fillRect(x + 8, 50, 240, H - 100);
    drawFret(ctx, x + 22, 62, 212, 34, { color: 'rgba(220,178,92,0.88)', lineWidth: 2.4, unit: 42 });
    drawCloudBorder(ctx, x + 20, H - 98, 216, 36, { color: 'rgba(220,178,92,0.88)', lineWidth: 1.8 });
    drawCloudScroll(ctx, x + 128, H * 0.5 - 2, 54, {
      color: goldGradient(ctx, x, 70, x + 250, 190, 0.9),
      lineWidth: 2.6,
      rotation: 0,
      flip: (x / 256) % 2 ? -1 : 1,
    });
    // Jade bead.
    ctx.beginPath();
    ctx.arc(x + 128, H * 0.5 - 2, 7, 0, TAU);
    ctx.fillStyle = '#3a8a73';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 128, H * 0.5 - 2, 3, 0, TAU);
    ctx.fillStyle = '#9bd5c0';
    ctx.fill();
  }
  return { map: canvasTexture(canvas, { srgb: true, wrap: true, repeat: [1, 1], anisotropy: aniso, name: 'beamPaint' }) };
}

function makeWallPattern(aniso) {
  const size = 1024;
  const { canvas, ctx } = createCanvas(size, size);
  const rng = mulberry32(0x3a11);
  ctx.fillStyle = '#150e0b';
  ctx.fillRect(0, 0, size, size);

  // Four big panels: black lacquer / oxblood lacquer alternating.
  for (let py = 0; py < 2; py++) {
    for (let px = 0; px < 2; px++) {
      const x = px * 512;
      const y = py * 512;
      const red = (px + py) % 2 === 0;
      const g = ctx.createLinearGradient(x, y, x + 512, y + 512);
      if (red) {
        g.addColorStop(0, '#3a0b09');
        g.addColorStop(0.5, '#220706');
        g.addColorStop(1, '#140605');
      } else {
        g.addColorStop(0, '#13100e');
        g.addColorStop(0.5, '#0a0807');
        g.addColorStop(1, '#15100d');
      }
      ctx.fillStyle = g;
      ctx.fillRect(x, y, 512, 512);
      // Panel frame.
      ctx.strokeStyle = 'rgba(196,152,76,0.58)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 28, y + 28, 456, 456);
      ctx.strokeStyle = 'rgba(196,152,76,0.28)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 42, y + 42, 428, 428);
      // Corner frets.
      ctx.save();
      ctx.strokeStyle = 'rgba(210,166,84,0.65)';
      ctx.lineWidth = 3;
      for (const [sx, sy] of [
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ]) {
        ctx.beginPath();
        const cx = x + 256 + sx * 205;
        const cy = y + 256 + sy * 205;
        ctx.moveTo(cx - sx * 36, cy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx, cy - sy * 36);
        ctx.moveTo(cx - sx * 22, cy - sy * 14);
        ctx.lineTo(cx - sx * 14, cy - sy * 14);
        ctx.lineTo(cx - sx * 14, cy - sy * 22);
        ctx.stroke();
      }
      ctx.restore();
      // Large roundel or cloud.
      if ((px + py) % 2 === 0) {
        drawDragonRoundel(ctx, x + 256, y + 256, 160, {
          color: 'rgba(208,170,92,0.72)',
          lineWidth: 2.1,
          alpha: 0.72,
          flip: red ? 1 : -1,
        });
      } else {
        const g2 = goldGradient(ctx, x + 80, y + 80, x + 430, y + 430, 0.72);
        ctx.save();
        ctx.strokeStyle = g2;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x + 256, y + 256, 148, 0, TAU);
        ctx.stroke();
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(x + 256, y + 256, 134, 0, TAU);
        ctx.stroke();
        ctx.restore();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * TAU + 0.3;
          drawCloudScroll(ctx, x + 256 + Math.cos(a) * 90, y + 256 + Math.sin(a) * 90, 56, {
            color: 'rgba(206,164,84,0.68)',
            lineWidth: 2.2,
            rotation: a + Math.PI / 2,
          });
        }
        drawCloudScroll(ctx, x + 256, y + 256, 80, {
          color: goldGradient(ctx, x + 170, y + 170, x + 340, y + 340, 0.8),
          lineWidth: 3,
        });
      }
      // Weathered darkening.
      for (let i = 0; i < 6; i++) {
        softBlob(ctx, x + rng() * 512, y + rng() * 512, range(rng, 50, 170), `rgba(0,0,0,${range(rng, 0.08, 0.22)})`);
      }
    }
  }
  // Vertical seams and big framing bands.
  ctx.fillStyle = 'rgba(8,5,4,0.95)';
  ctx.fillRect(0, 0, 18, size);
  ctx.fillRect(size - 18, 0, 18, size);
  ctx.fillRect(0, 0, size, 18);
  ctx.fillRect(0, size - 18, size, 18);
  for (const p of [512]) {
    ctx.fillStyle = 'rgba(8,5,4,0.9)';
    ctx.fillRect(p - 9, 0, 18, size);
    ctx.fillRect(0, p - 9, size, 18);
    ctx.fillStyle = goldGradient(ctx, 0, 0, size, 0, 0.7);
    ctx.fillRect(p - 14, 0, 4, size);
    ctx.fillRect(p + 10, 0, 4, size);
  }
  return { map: canvasTexture(canvas, { srgb: true, wrap: true, repeat: [1, 1], anisotropy: aniso, name: 'wallPattern' }) };
}

function makeReliefPanel(aniso) {
  const size = 512;
  const { canvas, ctx } = createCanvas(size, size);
  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, '#4b0c0a');
  g.addColorStop(0.5, '#2b0706');
  g.addColorStop(1, '#3d0a08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // Recessed dark frame.
  ctx.strokeStyle = 'rgba(0,0,0,0.6)';
  ctx.lineWidth = 18;
  ctx.strokeRect(34, 34, size - 68, size - 68);
  ctx.strokeStyle = goldGradient(ctx, 0, 0, size, size, 0.9);
  ctx.lineWidth = 5;
  ctx.strokeRect(26, 26, size - 52, size - 52);
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, size - 104, size - 104);
  drawFret(ctx, 72, 72, size - 144, 28, { color: 'rgba(226,186,105,0.8)', lineWidth: 2, unit: 31 });
  drawFret(ctx, 72, size - 100, size - 144, 28, { color: 'rgba(226,186,105,0.8)', lineWidth: 2, unit: 31 });
  drawDragonRoundel(ctx, size / 2, size / 2, 162, {
    color: goldGradient(ctx, 80, 80, 430, 430, 0.95),
    lineWidth: 2.5,
  });
  return { map: canvasTexture(canvas, { srgb: true, wrap: true, anisotropy: aniso, name: 'reliefPanel' }) };
}

/* ================================================================== */
/* Metals and clay                                                     */
/* ================================================================== */

function makeBronze(aniso) {
  const size = 512;
  const rng = mulberry32(0xb40e);
  const { canvas, ctx } = createCanvas(size, size);
  const { canvas: rc, ctx: rctx } = createCanvas(size, size);
  const { canvas: mc, ctx: mctx } = createCanvas(size, size);

  ctx.fillStyle = '#4d3b26';
  ctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#8c8c8c';
  rctx.fillRect(0, 0, size, size);
  mctx.fillStyle = '#e6e6e6';
  mctx.fillRect(0, 0, size, size);

  // Brushed metal streaks.
  for (let i = 0; i < 260; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = range(rng, 20, 160);
    const a = range(rng, -0.25, 0.25);
    ctx.strokeStyle = rng() > 0.5 ? `rgba(210,172,96,${range(rng, 0.08, 0.26)})` : `rgba(18,12,6,${range(rng, 0.12, 0.36)})`;
    ctx.lineWidth = range(rng, 0.5, 1.6);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }

  // Verdigris patches (green/teal, mostly rough and non-metallic).
  for (let i = 0; i < 46; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = range(rng, 18, 88);
    const cols = ['52,110,92', '70,134,112', '40,86,80', '104,130,96'];
    const col = cols[Math.floor(rng() * cols.length)];
    const alpha = range(rng, 0.18, 0.52);
    for (const [c, rr, a] of [
      [ctx, r, alpha],
      [rctx, r, 0.65],
      [mctx, r, 0.72],
    ]) {
      const gr = c.createRadialGradient(x, y, 0, x, y, rr);
      if (c === ctx) {
        gr.addColorStop(0, `rgba(${col},${a})`);
        gr.addColorStop(0.65, `rgba(${col},${a * 0.55})`);
        gr.addColorStop(1, `rgba(${col},0)`);
      } else if (c === rctx) {
        gr.addColorStop(0, `rgba(214,214,214,${a})`);
        gr.addColorStop(1, 'rgba(140,140,140,0)');
      } else {
        gr.addColorStop(0, `rgba(40,40,40,${a})`);
        gr.addColorStop(1, 'rgba(230,230,230,0)');
      }
      c.fillStyle = gr;
      c.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    }
  }

  // Pits and dark encrustations.
  for (let i = 0; i < 380; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = range(rng, 0.6, 3.4);
    ctx.fillStyle = `rgba(14,10,5,${range(rng, 0.25, 0.7)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    rctx.fillStyle = 'rgba(240,240,240,0.5)';
    rctx.beginPath();
    rctx.arc(x, y, r, 0, TAU);
    rctx.fill();
  }

  // Goldish worn high points.
  for (let i = 0; i < 20; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, 12, 60), `rgba(232,190,102,${range(rng, 0.1, 0.28)})`);
  }

  return {
    map: canvasTexture(canvas, { srgb: true, wrap: true, repeat: [1, 1], anisotropy: aniso, name: 'bronzeMap' }),
    roughnessMap: canvasTexture(rc, { srgb: false, wrap: true, anisotropy: aniso, name: 'bronzeRough' }),
    metalnessMap: canvasTexture(mc, { srgb: false, wrap: true, anisotropy: aniso, name: 'bronzeMetal' }),
  };
}

function makeTerracotta(aniso) {
  const size = 512;
  const rng = mulberry32(0x7e44a);
  const { canvas, ctx } = createCanvas(size, size);
  const { canvas: bc, ctx: bctx } = createCanvas(256, 256);
  ctx.fillStyle = '#8c6044';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 60; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, 20, 110), rng() > 0.5 ? `rgba(192,150,112,${range(rng, 0.08, 0.22)})` : `rgba(70,42,26,${range(rng, 0.08, 0.24)})`);
  }
  // Dust and mineral bloom.
  for (let i = 0; i < 40; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, 8, 50), `rgba(214,196,164,${range(rng, 0.08, 0.2)})`);
  }
  // Hairline cracks.
  for (let i = 0; i < 24; i++) {
    let x = rng() * size;
    let y = rng() * size;
    ctx.strokeStyle = 'rgba(44,26,14,0.45)';
    ctx.lineWidth = range(rng, 0.5, 1.4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) {
      x += range(rng, -26, 26);
      y += range(rng, -26, 26);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // Speckle.
  for (let i = 0; i < 900; i++) {
    const v = Math.round(range(rng, 50, 170));
    ctx.fillStyle = `rgba(${v},${Math.round(v * 0.75)},${Math.round(v * 0.55)},${range(rng, 0.15, 0.4)})`;
    ctx.fillRect(rng() * size, rng() * size, range(rng, 0.6, 1.8), range(rng, 0.6, 1.8));
  }
  // Bump noise.
  const img = bctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const n = fbm2(x * 0.045, y * 0.045, 3);
      const v = clamp(128 + n * 80 + (valueNoise2(x * 0.4, y * 0.4) - 0.5) * 40, 0, 255);
      const i = (y * 256 + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
  }
  bctx.putImageData(img, 0, 0);
  return {
    map: canvasTexture(canvas, { srgb: true, wrap: true, repeat: [2, 2], anisotropy: aniso, name: 'terracottaMap' }),
    bumpMap: canvasTexture(bc, { srgb: false, wrap: true, anisotropy: aniso, name: 'terracottaBump' }),
  };
}

/* ================================================================== */
/* Skin, hair, eyes                                                    */
/* ================================================================== */

function makeSkin(aniso) {
  const size = 512;
  const rng = mulberry32(0x5c1a);
  const { canvas, ctx } = createCanvas(size, size);
  const { canvas: bc, ctx: bctx } = createCanvas(512, 512);
  // Neutral light base (the material colour supplies the actual skin tone).
  ctx.fillStyle = '#f1ece8';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 50; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, 18, 80), rng() > 0.5 ? `rgba(214,174,154,${range(rng, 0.08, 0.16)})` : `rgba(252,246,238,${range(rng, 0.1, 0.22)})`);
  }
  // Pore stipple.
  for (let i = 0; i < 7000; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.fillStyle = `rgba(140,108,88,${range(rng, 0.04, 0.14)})`;
    ctx.fillRect(x, y, range(rng, 0.6, 1.6), range(rng, 0.6, 1.6));
  }
  // Fine wrinkles.
  for (let i = 0; i < 50; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = range(rng, 10, 46);
    ctx.strokeStyle = `rgba(146,104,82,${range(rng, 0.08, 0.2)})`;
    ctx.lineWidth = range(rng, 0.4, 1.1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y + range(rng, -4, 4), x + len, y + range(rng, -2, 2));
    ctx.stroke();
  }
  // Bump: pores + subtle undulation.
  const img = bctx.createImageData(512, 512);
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      const n = valueNoise2(x * 0.12, y * 0.12) * 0.55 + valueNoise2(x * 0.45, y * 0.45) * 0.3 + valueNoise2(x * 1.4, y * 1.4) * 0.15;
      const v = clamp(90 + n * 140, 0, 255);
      const i = (y * 512 + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
  }
  bctx.putImageData(img, 0, 0);
  return {
    map: canvasTexture(canvas, { srgb: true, wrap: true, repeat: [2, 2], anisotropy: aniso, name: 'skinMap' }),
    bumpMap: canvasTexture(bc, { srgb: false, wrap: true, anisotropy: aniso, name: 'skinBump' }),
  };
}

function makeHair(aniso) {
  const size = 512;
  const rng = mulberry32(0x4a12);
  const { canvas, ctx } = createCanvas(size, size);
  ctx.fillStyle = '#121010';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 420; i++) {
    const x = rng() * size;
    const light = rng() > 0.55;
    ctx.strokeStyle = light ? `rgba(98,76,62,${range(rng, 0.1, 0.35)})` : `rgba(0,0,0,${range(rng, 0.18, 0.5)})`;
    ctx.lineWidth = range(rng, 0.5, 2.4);
    ctx.beginPath();
    const bend = range(rng, -10, 10);
    ctx.moveTo(x, -10);
    ctx.bezierCurveTo(x + bend, size * 0.3, x - bend, size * 0.65, x + bend * 0.4, size + 10);
    ctx.stroke();
  }
  // Cool blue-black sheen bands.
  for (let i = 0; i < 8; i++) {
    softBlob(ctx, rng() * size, rng() * size, range(rng, 30, 100), `rgba(104,112,126,${range(rng, 0.04, 0.1)})`);
  }
  return { map: canvasTexture(canvas, { srgb: true, wrap: true, repeat: [2, 2], anisotropy: aniso, name: 'hairMap' }) };
}

function makeEyes(aniso) {
  // Iris (including black pupil) on a circular UV.
  const s = 512;
  const { canvas: ic, ctx: ictx } = createCanvas(s, s);
  ictx.fillStyle = '#1b0f08';
  ictx.fillRect(0, 0, s, s);
  const c = s / 2;
  // Outer limbal ring.
  let g = ictx.createRadialGradient(c, c, s * 0.28, c, c, s * 0.5);
  g.addColorStop(0, 'rgba(30,15,8,0)');
  g.addColorStop(0.72, 'rgba(56,27,10,0.35)');
  g.addColorStop(1, 'rgba(10,5,3,1)');
  ictx.fillStyle = g;
  ictx.beginPath();
  ictx.arc(c, c, s * 0.5, 0, TAU);
  ictx.fill();
  // Iris body — amber-brown.
  g = ictx.createRadialGradient(c, c, s * 0.18, c, c, s * 0.48);
  g.addColorStop(0, '#7a441c');
  g.addColorStop(0.45, '#b17a3c');
  g.addColorStop(0.75, '#8f5a26');
  g.addColorStop(0.93, '#3a1d0d');
  g.addColorStop(1, '#150a05');
  ictx.fillStyle = g;
  ictx.beginPath();
  ictx.arc(c, c, s * 0.47, 0, TAU);
  ictx.fill();
  // Radial fibres.
  const rng = mulberry32(0x1a15);
  for (let i = 0; i < 380; i++) {
    const a = rng() * TAU;
    const r0 = s * range(rng, 0.19, 0.25);
    const r1 = s * range(rng, 0.3, 0.46);
    ictx.strokeStyle = rng() > 0.5 ? `rgba(244,198,112,${range(rng, 0.12, 0.45)})` : `rgba(52,24,8,${range(rng, 0.15, 0.5)})`;
    ictx.lineWidth = range(rng, 0.6, 2.2);
    ictx.beginPath();
    ictx.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0);
    ictx.quadraticCurveTo(
      c + Math.cos(a + 0.08) * ((r0 + r1) / 2),
      c + Math.sin(a + 0.08) * ((r0 + r1) / 2),
      c + Math.cos(a) * r1,
      c + Math.sin(a) * r1,
    );
    ictx.stroke();
  }
  // Pupil.
  g = ictx.createRadialGradient(c - s * 0.02, c - s * 0.03, s * 0.02, c, c, s * 0.25);
  g.addColorStop(0, '#050302');
  g.addColorStop(0.82, '#050302');
  g.addColorStop(0.94, 'rgba(8,4,2,0.92)');
  g.addColorStop(1, 'rgba(20,8,2,0)');
  ictx.fillStyle = g;
  ictx.beginPath();
  ictx.arc(c, c, s * 0.26, 0, TAU);
  ictx.fill();
  // Corneal light crescent.
  ictx.fillStyle = 'rgba(255,250,236,0.78)';
  ictx.beginPath();
  ictx.ellipse(c - s * 0.12, c - s * 0.14, s * 0.075, s * 0.045, -0.6, 0, TAU);
  ictx.fill();
  ictx.fillStyle = 'rgba(255,236,200,0.35)';
  ictx.beginPath();
  ictx.ellipse(c + s * 0.13, c + s * 0.16, s * 0.035, s * 0.02, -0.5, 0, TAU);
  ictx.fill();
  const iris = canvasTexture(ic, { srgb: true, wrap: false, anisotropy: aniso, name: 'iris' });

  // Sclera with faint veins.
  const { canvas: sc, ctx: sctx } = createCanvas(512, 512);
  sctx.fillStyle = '#efe9dc';
  sctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) {
    const a = rng() * TAU;
    const r0 = 190 + rng() * 60;
    sctx.strokeStyle = `rgba(182,72,60,${range(rng, 0.08, 0.28)})`;
    sctx.lineWidth = range(rng, 0.5, 1.5);
    sctx.beginPath();
    let x = 256 + Math.cos(a) * r0;
    let y = 256 + Math.sin(a) * r0;
    sctx.moveTo(x, y);
    for (let k = 0; k < 4; k++) {
      x += Math.cos(a + range(rng, -0.6, 0.6)) * range(rng, 8, 24);
      y += Math.sin(a + range(rng, -0.6, 0.6)) * range(rng, 8, 24);
      sctx.lineTo(x, y);
    }
    sctx.stroke();
  }
  const sclera = canvasTexture(sc, { srgb: true, wrap: true, anisotropy: aniso, name: 'sclera' });

  return { iris, sclera };
}

/* ================================================================== */
/* Background / atmosphere / environment                               */
/* ================================================================== */

function makeMoon(aniso) {
  const s = 1024;
  const { canvas, ctx } = createCanvas(s, s);
  const c = s / 2;
  const rng = mulberry32(0x3000);
  ctx.clearRect(0, 0, s, s);
  // Halo behind disk is a separate texture; here just the moon.
  ctx.save();
  ctx.beginPath();
  ctx.arc(c, c, s * 0.47, 0, TAU);
  ctx.clip();
  const g = ctx.createRadialGradient(c * 0.84, c * 0.8, s * 0.04, c, c, s * 0.48);
  g.addColorStop(0, '#fffdf0');
  g.addColorStop(0.35, '#f9edc8');
  g.addColorStop(0.7, '#e9d3a0');
  g.addColorStop(0.92, '#cda871');
  g.addColorStop(1, '#a47c4d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  // Maria (seas) — soft, painterly patches.
  const seas = [
    [0.38, 0.36, 0.16, 0.1, 0.28],
    [0.56, 0.28, 0.11, 0.08, 0.22],
    [0.35, 0.57, 0.12, 0.13, 0.22],
    [0.62, 0.56, 0.15, 0.1, 0.25],
    [0.47, 0.68, 0.09, 0.06, 0.18],
    [0.67, 0.4, 0.07, 0.1, 0.18],
    [0.26, 0.46, 0.06, 0.04, 0.16],
  ];
  for (const [x, y, rx, ry, a] of seas) {
    const px = x * s;
    const py = y * s;
    const rg = ctx.createRadialGradient(px, py, 0, px, py, Math.max(rx, ry) * s);
    rg.addColorStop(0, `rgba(108,112,112,${a})`);
    rg.addColorStop(0.55, `rgba(144,138,122,${a * 0.55})`);
    rg.addColorStop(1, 'rgba(180,160,120,0)');
    ctx.fillStyle = rg;
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(rx, ry);
    ctx.beginPath();
    ctx.arc(0, 0, s, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  // Craters and mottling.
  for (let i = 0; i < 180; i++) {
    const a = rng() * TAU;
    const r = Math.pow(rng(), 0.65) * s * 0.45;
    const x = c + Math.cos(a) * r;
    const y = c + Math.sin(a) * r;
    const rr = range(rng, 3, 22);
    const gg = ctx.createRadialGradient(x - rr * 0.2, y - rr * 0.2, 0, x, y, rr);
    gg.addColorStop(0, `rgba(255,250,228,${range(rng, 0.06, 0.2)})`);
    gg.addColorStop(0.6, `rgba(128,110,84,${range(rng, 0.04, 0.16)})`);
    gg.addColorStop(1, 'rgba(160,130,90,0)');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.arc(x, y, rr, 0, TAU);
    ctx.fill();
  }
  // Craters with rims.
  for (let i = 0; i < 26; i++) {
    const a = rng() * TAU;
    const r = Math.sqrt(rng()) * s * 0.43;
    const x = c + Math.cos(a) * r;
    const y = c + Math.sin(a) * r;
    const rr = range(rng, 6, 20);
    ctx.strokeStyle = `rgba(255,246,218,${range(rng, 0.15, 0.35)})`;
    ctx.lineWidth = range(rng, 1, 2.5);
    ctx.beginPath();
    ctx.arc(x, y, rr, range(rng, 0, TAU), range(rng, 0.8, 2.6) + Math.PI);
    ctx.stroke();
    ctx.fillStyle = `rgba(120,100,72,${range(rng, 0.08, 0.2)})`;
    ctx.beginPath();
    ctx.arc(x + rr * 0.15, y + rr * 0.15, rr * 0.75, 0, TAU);
    ctx.fill();
  }
  // Warm ochre rim, like a lantern seen through dust.
  const rim = ctx.createRadialGradient(c, c, s * 0.36, c, c, s * 0.47);
  rim.addColorStop(0, 'rgba(255,235,180,0)');
  rim.addColorStop(0.78, 'rgba(255,224,150,0.22)');
  rim.addColorStop(1, 'rgba(255,198,112,0.55)');
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, s, s);
  ctx.restore();
  return canvasTexture(canvas, { srgb: true, wrap: false, anisotropy: aniso, name: 'moonMap' });
}

function makeMoonGlow(aniso) {
  const s = 512;
  const { canvas, ctx } = createCanvas(s, s);
  const c = s / 2;
  const g = ctx.createRadialGradient(c, c, s * 0.1, c, c, s * 0.5);
  g.addColorStop(0, 'rgba(255,242,200,0.85)');
  g.addColorStop(0.22, 'rgba(255,228,170,0.45)');
  g.addColorStop(0.5, 'rgba(226,222,190,0.18)');
  g.addColorStop(0.78, 'rgba(130,196,190,0.07)');
  g.addColorStop(1, 'rgba(60,120,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return canvasTexture(canvas, { srgb: true, wrap: false, anisotropy: aniso, name: 'moonGlow' });
}

function makeSky(aniso) {
  const W = 2048;
  const H = 1024;
  const { canvas, ctx } = createCanvas(W, H);
  const rng = mulberry32(0x5c1);
  // Deep teal night with a dusty plum horizon.
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#050c10');
  g.addColorStop(0.35, '#0b2025');
  g.addColorStop(0.6, '#16383a');
  g.addColorStop(0.78, '#2e3f3a');
  g.addColorStop(0.9, '#3b3530');
  g.addColorStop(1, '#0d0e0e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // Faint stars.
  for (let i = 0; i < 500; i++) {
    const x = rng() * W;
    const y = rng() * H * 0.55;
    const a = range(rng, 0.1, 0.7) * (1 - y / (H * 0.65));
    ctx.fillStyle = `rgba(226,236,220,${a})`;
    ctx.fillRect(x, y, range(rng, 0.8, 2), range(rng, 0.8, 2));
  }
  // Cloud strata.
  for (let i = 0; i < 34; i++) {
    const x = rng() * W;
    const y = range(rng, H * 0.38, H * 0.8);
    const w = range(rng, 200, 760);
    const h = range(rng, 24, 110);
    const gg = ctx.createRadialGradient(x, y, 0, x, y, w * 0.5);
    gg.addColorStop(0, `rgba(84,126,124,${range(rng, 0.05, 0.16)})`);
    gg.addColorStop(1, 'rgba(40,70,72,0)');
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, h / w);
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.arc(0, 0, w * 0.5, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  // Very distant mountain silhouettes.
  ctx.fillStyle = 'rgba(7,18,20,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, H);
  let x = 0;
  let y = H * 0.72;
  while (x < W) {
    const step = range(rng, 60, 220);
    const peak = H * range(rng, 0.54, 0.76);
    ctx.quadraticCurveTo(x + step * 0.5, peak, x + step, y + range(rng, -30, 30));
    x += step;
    y = clamp(y + range(rng, -42, 42), H * 0.64, H * 0.84);
  }
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
  // Lower fog band.
  const fog = ctx.createLinearGradient(0, H * 0.68, 0, H);
  fog.addColorStop(0, 'rgba(146,174,162,0)');
  fog.addColorStop(0.45, 'rgba(146,174,162,0.22)');
  fog.addColorStop(1, 'rgba(30,50,52,0.7)');
  ctx.fillStyle = fog;
  ctx.fillRect(0, H * 0.68, W, H * 0.32);
  return {
    map: canvasTexture(canvas, { srgb: true, wrap: false, anisotropy: aniso, name: 'skyMap' }),
  };
}

function makeMist(aniso) {
  const s = 512;
  const { canvas, ctx } = createCanvas(s, s);
  drawMist(ctx, s, s, { seed: 9, density: 0.7, alpha: 0.9 });
  return canvasTexture(canvas, { srgb: true, wrap: true, anisotropy: aniso, name: 'mistTile' });
}

function makeSprites(aniso) {
  const { canvas: dc, ctx: dctx } = createCanvas(128, 128);
  const dg = dctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  dg.addColorStop(0, 'rgba(255,244,214,1)');
  dg.addColorStop(0.25, 'rgba(255,232,186,0.75)');
  dg.addColorStop(0.6, 'rgba(255,216,160,0.22)');
  dg.addColorStop(1, 'rgba(255,210,150,0)');
  dctx.fillStyle = dg;
  dctx.fillRect(0, 0, 128, 128);
  const dust = canvasTexture(dc, { srgb: true, wrap: false, anisotropy: aniso, name: 'dustSprite' });

  const { canvas: sc, ctx: sctx } = createCanvas(256, 256);
  const rng = mulberry32(0x530e);
  for (let i = 0; i < 24; i++) {
    const x = 128 + range(rng, -34, 34);
    const y = 128 + range(rng, -34, 34);
    const r = range(rng, 20, 64);
    const g = sctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(216,222,208,${range(rng, 0.1, 0.26)})`);
    g.addColorStop(1, 'rgba(216,222,208,0)');
    sctx.fillStyle = g;
    sctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const smoke = canvasTexture(sc, { srgb: true, wrap: false, anisotropy: aniso, name: 'smokeSprite' });
  return { dust, smoke };
}

function makeEnv(aniso) {
  const W = 1024;
  const H = 512;
  const { canvas, ctx } = createCanvas(W, H);
  const rng = mulberry32(0xe17);
  // Equirect backdrop: dark hazy interior.
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0b1114');
  g.addColorStop(0.42, '#1a100c');
  g.addColorStop(0.65, '#28120d');
  g.addColorStop(0.82, '#120a08');
  g.addColorStop(1, '#060505');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Moon gate glow (roughly behind the viewer's default view, front -Z).
  const moonX = W * 0.5;
  const moonY = H * 0.4;
  let mg = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, 240);
  mg.addColorStop(0, 'rgba(255,244,208,0.95)');
  mg.addColorStop(0.16, 'rgba(250,224,164,0.72)');
  mg.addColorStop(0.46, 'rgba(150,196,186,0.28)');
  mg.addColorStop(1, 'rgba(36,72,78,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(moonX - 260, moonY - 260, 520, 520);

  // Warm lanterns around the hall.
  for (const [x, y, r, a] of [
    [0.16, 0.44, 100, 0.8],
    [0.3, 0.5, 65, 0.55],
    [0.72, 0.42, 110, 0.8],
    [0.86, 0.52, 70, 0.55],
    [0.06, 0.56, 80, 0.45],
    [0.95, 0.6, 90, 0.45],
    [0.4, 0.36, 45, 0.4],
    [0.62, 0.34, 45, 0.4],
  ]) {
    const px = x * W;
    const py = y * H;
    const lg = ctx.createRadialGradient(px, py, 0, px, py, r);
    lg.addColorStop(0, `rgba(255,196,112,${a})`);
    lg.addColorStop(0.25, `rgba(236,120,52,${a * 0.55})`);
    lg.addColorStop(1, 'rgba(120,36,16,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(px - r, py - r, r * 2, r * 2);
  }
  // Cool window slits.
  for (const [x, y, w, h, a] of [
    [0.12, 0.32, 26, 130, 0.4],
    [0.88, 0.3, 24, 140, 0.4],
    [0.38, 0.3, 15, 100, 0.25],
    [0.64, 0.3, 15, 100, 0.25],
  ]) {
    const wx = x * W;
    const wy = y * H;
    const wg = ctx.createLinearGradient(wx, wy, wx, wy + h);
    wg.addColorStop(0, 'rgba(130,200,196,0)');
    wg.addColorStop(0.4, `rgba(130,200,196,${a})`);
    wg.addColorStop(1, 'rgba(130,200,196,0)');
    ctx.fillStyle = wg;
    ctx.fillRect(wx - w / 2, wy, w, h);
  }
  // Glossy floor bounce and small bokeh lights.
  for (let i = 0; i < 40; i++) {
    const x = rng() * W;
    const y = H * range(rng, 0.55, 0.92);
    const r = range(rng, 2, 10);
    ctx.fillStyle = rng() > 0.5 ? `rgba(255,214,150,${range(rng, 0.2, 0.6)})` : `rgba(130,220,214,${range(rng, 0.12, 0.45)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }
  // Add a couple of HDR-like hot spots.
  for (const [x, y, r] of [
    [0.5, 0.4, 180],
    [0.16, 0.44, 90],
    [0.72, 0.42, 90],
  ]) {
    const hot = ctx.createRadialGradient(x * W, y * H, 0, x * W, y * H, r);
    hot.addColorStop(0, 'rgba(255,255,244,0.75)');
    hot.addColorStop(1, 'rgba(255,255,244,0)');
    ctx.fillStyle = hot;
    ctx.fillRect(x * W - r, y * H - r, r * 2, r * 2);
  }
  return canvasTexture(canvas, { srgb: true, wrap: true, repeat: [1, 1], anisotropy: aniso, name: 'envEquirect' });
}

/* ================================================================== */
/* Calligraphy banners + roundel decals                                */
/* ================================================================== */

function makeBanners(aniso) {
  const makeBanner = (text, subtitle, seed, bg1, bg2, accent = '#d8b05b') => {
    const W = 384;
    const H = 1280;
    const { canvas, ctx } = createCanvas(W, H);
    const rng = mulberry32(seed);
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, bg1);
    g.addColorStop(0.5, bg2);
    g.addColorStop(1, bg1);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    weavePattern(ctx, W, H, seed ^ 0x77, 0.08, 4);
    // Vertical fabric folds.
    for (let i = 0; i < 7; i++) {
      const x = (i + 0.5) * (W / 7);
      const fg = ctx.createLinearGradient(x - 28, 0, x + 28, 0);
      fg.addColorStop(0, 'rgba(0,0,0,0)');
      fg.addColorStop(0.5, i % 2 ? 'rgba(0,0,0,0.22)' : 'rgba(255,235,200,0.07)');
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(x - 28, 0, 56, H);
    }
    // Border.
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.lineWidth = 1.8;
    ctx.strokeRect(40, 40, W - 80, H - 80);
    drawFret(ctx, 60, 48, W - 120, 24, { color: accent, lineWidth: 1.8, unit: 30 });
    drawFret(ctx, 60, H - 72, W - 120, 24, { color: accent, lineWidth: 1.8, unit: 30 });
    // Top cloud.
    drawCloudScroll(ctx, W / 2, 150, 86, { color: accent, lineWidth: 3, alpha: 0.9 });
    // Vertical calligraphy.
    const chars = Array.from(text);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const usable = H - 440;
    const step = Math.min(240, usable / Math.max(chars.length, 1));
    const startY = 250 + step / 2;
    chars.forEach((ch, i) => {
      const y = startY + i * step;
      // Inky shadow.
      ctx.font = `900 ${step * 0.82}px ${FONT_DISPLAY}`;
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillText(ch, W / 2 + 4, y + 5);
      const tg = ctx.createLinearGradient(0, y - step * 0.45, 0, y + step * 0.45);
      tg.addColorStop(0, '#fff3c4');
      tg.addColorStop(0.4, accent);
      tg.addColorStop(1, '#8e6726');
      ctx.fillStyle = tg;
      ctx.fillText(ch, W / 2, y);
    });
    // Bottom seal + subtitle column.
    drawSeal(ctx, W / 2 - 44, H - 196, 88, subtitle, {
      bg: '#8e1a14',
      fg: '#f6e8ce',
      font: FONT_SERIF,
      seed: seed + 3,
    });
    for (let i = 0; i < 8; i++) {
      softBlob(ctx, rng() * W, rng() * H, range(rng, 20, 90), `rgba(0,0,0,${range(rng, 0.06, 0.2)})`);
    }
    return canvasTexture(canvas, { srgb: true, wrap: false, anisotropy: aniso, name: `banner-${subtitle}` });
  };

  return {
    edict: makeBanner('受命于天', '秦', 0xed1, '#2a0706', '#130505', '#d9b25e'),
    longevity: makeBanner('既寿永昌', '始皇', 0xed2, '#240808', '#100404', '#d9b25e'),
    qin: makeBanner('大秦', '秦', 0xed3, '#1c0d0a', '#0c0706', '#cfaa5c'),
  };
}

function makeRoundels(aniso) {
  const size = 1024;
  const { canvas, ctx } = createCanvas(size, size);
  drawDragonRoundel(ctx, size / 2, size / 2, 472, {
    color: '#f2d795',
    lineWidth: 7,
    alpha: 1,
  });
  const dragon = canvasTexture(canvas, { srgb: true, wrap: false, anisotropy: aniso, name: 'dragonRoundel' });

  // Seal medallion for the floor / screen: circular text around a dragon.
  const { canvas: mc, ctx: mctx } = createCanvas(1024, 1024);
  const c = 512;
  const gold = '#e5bf78';
  mctx.save();
  mctx.strokeStyle = gold;
  mctx.lineWidth = 7;
  mctx.beginPath();
  mctx.arc(c, c, 486, 0, TAU);
  mctx.stroke();
  mctx.lineWidth = 2.5;
  mctx.beginPath();
  mctx.arc(c, c, 454, 0, TAU);
  mctx.stroke();
  mctx.beginPath();
  mctx.arc(c, c, 368, 0, TAU);
  mctx.stroke();
  mctx.beginPath();
  mctx.arc(c, c, 352, 0, TAU);
  mctx.stroke();
  // Ring text: 受命于天 既寿永昌 · 始皇御座 · 大秦梦核 ·.
  const ringText = '受命于天·既寿永昌·始皇御座·大秦梦核·';
  mctx.translate(c, c);
  mctx.textAlign = 'center';
  mctx.textBaseline = 'middle';
  const chars = Array.from(ringText);
  const stepAngle = TAU / chars.length;
  for (let i = 0; i < chars.length; i++) {
    const a = -Math.PI / 2 + i * stepAngle;
    mctx.save();
    mctx.rotate(a + Math.PI / 2);
    mctx.translate(0, -410);
    mctx.rotate(Math.PI);
    mctx.font = `700 44px ${FONT_SERIF}`;
    mctx.fillStyle = i % 8 === 0 ? '#b93a2a' : '#e2bd75';
    mctx.fillText(chars[i], 0, 0);
    mctx.restore();
  }
  // Repeated cloud ring.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + 0.2;
    mctx.save();
    mctx.translate(Math.cos(a) * 310, Math.sin(a) * 310);
    mctx.rotate(a + Math.PI / 2);
    drawCloudScroll(mctx, 0, 0, 56, { color: gold, lineWidth: 2.8, alpha: 0.8 });
    mctx.restore();
  }
  mctx.restore();
  drawDragonRoundel(mctx, c, c, 246, { color: '#e5bf78', lineWidth: 4, alpha: 0.95 });
  // small seal at center bottom? Keep roundel clean.
  const medallion = canvasTexture(mc, { srgb: true, wrap: false, anisotropy: aniso, name: 'sealMedallion' });
  return { dragon, medallion };
}

/* ================================================================== */
/* Entry point                                                         */
/* ================================================================== */

export function createTextures(renderer, meta = {}) {
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy?.() ?? 4);
  const t0 = performance.now();

  const floor = makeFloor(aniso);
  const carpet = makeCarpet(aniso);
  const redLacquer = makeLacquer('red', aniso);
  const blackLacquer = makeLacquer('black', aniso);
  const stone = makeStone(aniso);
  const weaveBump = makeWeaveBump(aniso);
  const blackBrocade = makeBrocade('black', aniso);
  const redBrocade = makeBrocade('red', aniso);
  const beamPaint = makeBeamPaint(aniso);
  const wallPattern = makeWallPattern(aniso);
  const reliefPanel = makeReliefPanel(aniso);
  const bronze = makeBronze(aniso);
  const terracotta = makeTerracotta(aniso);
  const skin = makeSkin(aniso);
  const hair = makeHair(aniso);
  const eyes = makeEyes(aniso);
  const moon = makeMoon(aniso);
  const moonGlow = makeMoonGlow(aniso);
  const sky = makeSky(aniso);
  const mist = makeMist(aniso);
  const sprites = makeSprites(aniso);
  const env = makeEnv(aniso);
  const banners = makeBanners(aniso);
  const roundels = makeRoundels(aniso);

  meta.elapsed = performance.now() - t0;
  return {
    floor,
    carpet,
    redLacquer,
    blackLacquer,
    stone,
    weaveBump,
    blackBrocade,
    redBrocade,
    beamPaint,
    wallPattern,
    reliefPanel,
    bronze,
    terracotta,
    skin,
    hair,
    eyes,
    moon,
    moonGlow,
    sky,
    mist,
    sprites,
    env,
    banners,
    roundels,
  };
}
