import * as THREE from 'three';
import { canvasTexture, mulberry, TAU, noiseTexture } from './util.js';

const C = {
  ink: '#0d0a09', black: '#100d12', darkRed: '#3a0b12', red: '#7d1822',
  gold: '#c9a24a', paleGold: '#e8cd82', jade: '#4a6c5b', lacquer: '#2b0a0c',
  vermilion: '#a5262a', cream: '#e9dfc4', bone: '#cfc4a5'
};

export function makeBump() { return noiseTexture(256, 991, 0.5); }

// 云雷纹 / 回纹 — Qin bronze & lacquer geometric fret
export function bronzeFretTexture() {
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#3b3326'; g.fillRect(0, 0, w, h);
    const rnd = mulberry(71);
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = `rgba(${20 + rnd() * 40 | 0},${25 + rnd() * 30 | 0},${18 + rnd() * 20 | 0},${rnd() * 0.4})`;
      g.fillRect(rnd() * w, rnd() * h, 2, 2);
    }
    g.strokeStyle = '#8c7640'; g.lineWidth = 5; g.lineJoin = 'miter';
    const step = 64;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        g.beginPath();
        g.moveTo(x + 8, y + 8); g.lineTo(x + 56, y + 8); g.lineTo(x + 56, y + 56);
        g.lineTo(x + 20, y + 56); g.lineTo(x + 20, y + 24); g.lineTo(x + 44, y + 24);
        g.lineTo(x + 44, y + 42); g.lineTo(x + 32, y + 42); g.lineTo(x + 32, y + 34);
        g.stroke();
        g.strokeStyle = '#5d4f2c'; g.lineWidth = 2;
        g.strokeRect(x + 4, y + 4, 56, 56);
        g.strokeStyle = '#8c7640'; g.lineWidth = 5;
      }
    }
    g.globalAlpha = 0.25; g.fillStyle = '#1d2a22';
    for (let i = 0; i < 60; i++) g.fillRect(rnd() * w, rnd() * h, 8 + rnd() * 30, 4 + rnd() * 20);
    g.globalAlpha = 1;
  }, { repeat: [3, 3] });
}

// 秦砖 / 地砖 with weathering
export function floorTileTexture() {
  return canvasTexture(1024, 1024, (g, w, h) => {
    g.fillStyle = '#4a443a'; g.fillRect(0, 0, w, h);
    const rnd = mulberry(420);
    const s = 256;
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) {
      const x = tx * s, y = ty * s;
      const v = 58 + rnd() * 22 | 0;
      g.fillStyle = `rgb(${v},${v - 4},${v - 10})`;
      g.fillRect(x + 5, y + 5, s - 10, s - 10);
      g.strokeStyle = 'rgba(20,16,12,0.55)'; g.lineWidth = 4;
      g.strokeRect(x + 5, y + 5, s - 10, s - 10);
      g.strokeStyle = 'rgba(160,145,110,0.10)'; g.lineWidth = 2;
      g.strokeRect(x + 10, y + 10, s - 20, s - 20);
      // incised 回纹 border
      g.strokeStyle = 'rgba(35,30,22,0.30)'; g.lineWidth = 3;
      for (let k = 0; k < 4; k++) {
        const ox = x + 24 + k * 54, oy = y + 24;
        g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + 36, oy); g.lineTo(ox + 36, oy + 36);
        g.lineTo(ox + 12, oy + 36); g.lineTo(ox + 12, oy + 14); g.lineTo(ox + 26, oy + 14); g.stroke();
      }
      for (let i = 0; i < 260; i++) {
        const a = rnd() * 0.10;
        g.fillStyle = rnd() > 0.5 ? `rgba(20,16,12,${a})` : `rgba(190,175,140,${a})`;
        g.fillRect(x + rnd() * s, y + rnd() * s, rnd() * 26 + 2, rnd() * 8 + 1);
      }
      // cracks
      if (rnd() > 0.45) {
        g.strokeStyle = 'rgba(22,18,14,0.45)'; g.lineWidth = 1.5;
        g.beginPath(); let cx = x + rnd() * s, cy = y + rnd() * s; g.moveTo(cx, cy);
        for (let i = 0; i < 5; i++) { cx += (rnd() - 0.5) * 50; cy += (rnd() - 0.5) * 50; g.lineTo(cx, cy); }
        g.stroke();
      }
    }
  }, { repeat: [7, 7] });
}

// 龙袍 — black silk with 十二章纹-inspired roundels and gold cloud dragons
export function dragonRobeTexture() {
  const t = canvasTexture(1024, 1024, (g, w, h) => {
    g.fillStyle = '#0a0a10'; g.fillRect(0, 0, w, h);
    const rnd = mulberry(2024);
    // woven silk diagonal twill
    for (let i = -h; i < w; i += 5) {
      g.strokeStyle = i % 10 === 0 ? 'rgba(90,90,115,0.055)' : 'rgba(35,35,55,0.075)';
      g.lineWidth = 1.4; g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke();
    }
    // 海水江崖 waves at bottom
    g.save(); g.beginPath(); g.rect(0, h - 250, w, 250); g.clip();
    for (let row = 0; row < 7; row++) {
      const y = h - 250 + row * 38;
      g.strokeStyle = `rgba(${70 + row * 10},${110 + row * 8},${130 + row * 5},0.55)`;
      g.lineWidth = 3;
      for (let x = -20; x < w + 20; x += 42) {
        g.beginPath(); g.moveTo(x, y + 30);
        g.bezierCurveTo(x + 10, y - 6, x + 32, y - 6, x + 42, y + 30); g.stroke();
      }
    }
    g.fillStyle = 'rgba(200,165,80,0.30)';
    for (let x = 30; x < w; x += 190) {
      g.beginPath(); g.moveTo(x, h); g.lineTo(x + 48, h - 120 - rnd() * 60);
      g.lineTo(x + 96, h); g.closePath(); g.fill();
    }
    g.restore();
    // 团龙 roundels (十二章纹 arrangement)
    const roundel = (cx, cy, r, flip) => {
      g.save(); g.translate(cx, cy); if (flip) g.scale(-1, 1);
      g.strokeStyle = '#b8913e'; g.lineWidth = 3.5;
      g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke();
      g.strokeStyle = 'rgba(190,150,70,0.55)'; g.lineWidth = 1.5;
      g.beginPath(); g.arc(0, 0, r - 7, 0, TAU); g.stroke();
      // coiled dragon: S body
      g.strokeStyle = '#d9b45c'; g.lineWidth = 9; g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-r * 0.62, r * 0.45);
      g.bezierCurveTo(-r * 0.1, r * 0.72, r * 0.72, r * 0.1, r * 0.28, -r * 0.5);
      g.bezierCurveTo(-r * 0.05, -r * 0.85, -r * 0.62, -r * 0.55, -r * 0.35, -r * 0.12);
      g.stroke();
      g.strokeStyle = '#8f6c2a'; g.lineWidth = 2; g.stroke();
      // scales
      g.strokeStyle = 'rgba(240,210,130,0.55)'; g.lineWidth = 1.2;
      for (let k = 0; k < 16; k++) {
        const a = k / 16 * TAU;
        const px = Math.cos(a) * r * 0.42, py = Math.sin(a) * r * 0.42;
        g.beginPath(); g.arc(px, py, 5, a, a + 2.2); g.stroke();
      }
      // head + horns + whiskers
      g.fillStyle = '#e4c477';
      g.beginPath(); g.ellipse(r * 0.28, -r * 0.5, r * 0.15, r * 0.11, -0.5, 0, TAU); g.fill();
      g.strokeStyle = '#e4c477'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(r * 0.34, -r * 0.58); g.lineTo(r * 0.5, -r * 0.82);
      g.moveTo(r * 0.24, -r * 0.6); g.lineTo(r * 0.3, -r * 0.88); g.stroke();
      g.beginPath(); g.moveTo(r * 0.38, -r * 0.48);
      g.quadraticCurveTo(r * 0.78, -r * 0.6, r * 0.82, -r * 0.28); g.stroke();
      // flaming pearl
      g.fillStyle = '#f0d27f'; g.beginPath(); g.arc(-r * 0.62, -r * 0.5, 7, 0, TAU); g.fill();
      g.restore();
    };
    const spots = [[170, 180], [512, 180], [854, 180], [170, 470], [512, 470], [854, 470]];
    spots.forEach(([x, y], i) => roundel(x, y, 105, i % 2 === 1));
    // 云纹 between roundels
    g.strokeStyle = 'rgba(150,120,60,0.42)'; g.lineWidth = 3;
    for (let i = 0; i < 26; i++) {
      const x = rnd() * w, y = rnd() * (h - 260);
      g.beginPath(); g.moveTo(x - 22, y); g.bezierCurveTo(x - 6, y - 18, x + 10, y + 16, x + 26, y - 2);
      g.bezierCurveTo(x + 34, y - 12, x + 18, y - 22, x + 8, y - 14); g.stroke();
    }
    // 篆书-like small seal glyphs scattered
    g.fillStyle = 'rgba(190,150,70,0.22)';
    for (let i = 0; i < 40; i++) {
      const x = rnd() * w, y = rnd() * (h - 260);
      g.fillRect(x, y, 9, 2); g.fillRect(x, y + 5, 9, 2); g.fillRect(x + 4, y, 2, 12);
    }
  }, { repeat: [1, 1] });
  return t;
}

// embroidered gold trim band: 缠枝纹
export function goldTrimTexture() {
  return canvasTexture(512, 64, (g, w, h) => {
    g.fillStyle = '#8c1f22'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d9b45c'; g.lineWidth = 3;
    g.strokeRect(2, 6, w - 4, h - 12);
    for (let x = 0; x < w; x += 64) {
      g.strokeStyle = '#e6c877'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(x, h / 2);
      g.bezierCurveTo(x + 16, 8, x + 48, 8, x + 64, h / 2);
      g.bezierCurveTo(x + 48, h - 8, x + 16, h - 8, x, h / 2); g.stroke();
      g.fillStyle = '#f0d68c';
      g.beginPath(); g.ellipse(x + 32, h / 2, 6, 4, 0, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(x + 32, 10); g.lineTo(x + 26, 20); g.lineTo(x + 38, 20); g.fill();
    }
  }, { repeat: [4, 1] });
}

// 冕旒 / 珠帘 & bronze patina detail for columns
export function vermilionLacquerTexture() {
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#6d1519'; g.fillRect(0, 0, w, h);
    const rnd = mulberry(882);
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = `rgba(${rnd() > .5 ? '180,60,50' : '30,6,10'},${rnd() * .14})`;
      g.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 20, 1 + rnd() * 4);
    }
    g.strokeStyle = 'rgba(210,160,70,0.55)'; g.lineWidth = 2.5;
    for (let y = 0; y < h; y += 128) {
      g.beginPath(); g.moveTo(0, y + 16); g.lineTo(w, y + 16); g.stroke();
      for (let x = 0; x < w; x += 32) {
        g.beginPath(); g.arc(x + 16, y + 16, 8, Math.PI, TAU); g.stroke();
      }
    }
    // fine craquelure
    g.strokeStyle = 'rgba(20,4,6,0.30)'; g.lineWidth = 1;
    for (let i = 0; i < 140; i++) {
      let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 4; k++) { x += (rnd() - .5) * 24; y += (rnd() - .5) * 24; g.lineTo(x, y); }
      g.stroke();
    }
  }, { repeat: [2, 2] });
}

// 彩绘斗拱 / 旋子彩画 ceiling
export function ceilingPaintingTexture() {
  return canvasTexture(1024, 256, (g, w, h) => {
    g.fillStyle = '#1e3a3a'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#263f3a'; g.fillRect(0, 0, w, 18); g.fillRect(0, h - 18, w, 18);
    g.strokeStyle = '#b8934c'; g.lineWidth = 4; g.strokeRect(6, 20, w - 12, h - 40);
    for (let x = 0; x < w; x += 256) {
      const cx = x + 128, cy = h / 2;
      // 旋花
      for (let k = 0; k < 8; k++) {
        g.save(); g.translate(cx, cy); g.rotate(k * TAU / 8);
        g.fillStyle = k % 2 ? '#3f7a70' : '#4f8c7c';
        g.beginPath(); g.moveTo(0, 0);
        g.bezierCurveTo(24, -30, 62, -22, 74, 0);
        g.bezierCurveTo(62, 22, 24, 30, 0, 0); g.fill();
        g.strokeStyle = '#c8a35a'; g.lineWidth = 2; g.stroke();
        g.restore();
      }
      g.fillStyle = '#d4b061'; g.beginPath(); g.arc(cx, cy, 24, 0, TAU); g.fill();
      g.fillStyle = '#8c2b26'; g.beginPath(); g.arc(cx, cy, 13, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(200,165,90,0.6)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, cy); g.lineTo(x + 40, cy); g.moveTo(x + 216, cy); g.lineTo(x + 256, cy); g.stroke();
    }
  }, { repeat: [6, 1] });
}

// 劣质塑料: glossy but scratched, faded, scuffed, dirt in crevices
export function cheapPlasticTexture(base, seed, opts = {}) {
  const rnd = mulberry(seed);
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    // sun-fade blotches
    for (let i = 0; i < 220; i++) {
      const x = rnd() * w, y = rnd() * h, r = 18 + rnd() * 90;
      const grd = g.createRadialGradient(x, y, 0, x, y, r);
      const light = rnd() > 0.45;
      grd.addColorStop(0, light ? 'rgba(255,250,220,0.09)' : 'rgba(30,20,10,0.10)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // scratches
    for (let i = 0; i < 200; i++) {
      const x = rnd() * w, y = rnd() * h, len = 4 + rnd() * 55;
      g.strokeStyle = rnd() > .5 ? `rgba(255,255,240,${.05 + rnd() * .18})` : `rgba(40,30,20,${.06 + rnd() * .18})`;
      g.lineWidth = .5 + rnd() * 1.6;
      g.beginPath(); g.moveTo(x, y);
      g.lineTo(x + (rnd() - .5) * len, y + (rnd() - .5) * len * .4); g.stroke();
    }
    // grime specks
    for (let i = 0; i < 900; i++) {
      g.fillStyle = `rgba(35,28,18,${rnd() * .28})`;
      g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3);
    }
    // mold seams / injection marks
    if (opts.seams !== false) {
      g.strokeStyle = 'rgba(20,15,10,0.20)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, h * .5); g.lineTo(w, h * .5); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,0.06)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(0, h * .5 + 3); g.lineTo(w, h * .5 + 3); g.stroke();
      for (let i = 0; i < 8; i++) {
        g.fillStyle = 'rgba(20,15,10,0.13)';
        g.beginPath(); g.arc(rnd() * w, rnd() * h, 4 + rnd() * 6, 0, TAU); g.fill();
      }
    }
  });
}

// 喜羊羊 face / plastic decal with printed look
export function sheepFaceTexture() {
  return canvasTexture(512, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const rnd = mulberry(31);
    // stylized printed eyes (big, with highlight)
    const eye = (cx, cy, r) => {
      g.fillStyle = '#f8f4e8'; g.beginPath(); g.ellipse(cx, cy, r, r * 1.12, 0, 0, TAU); g.fill();
      g.strokeStyle = '#4a2a22'; g.lineWidth = 4; g.stroke();
      g.fillStyle = '#3b231c'; g.beginPath(); g.ellipse(cx + 2, cy + 4, r * .58, r * .68, 0, 0, TAU); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(cx - r * .22, cy - r * .3, r * .25, r * .28, -.4, 0, TAU); g.fill();
      g.beginPath(); g.arc(cx + r * .22, cy + r * .3, r * .10, 0, TAU); g.fill();
    };
    eye(178, 218, 52); eye(334, 218, 52);
    // eyebrows
    g.strokeStyle = '#6a4630'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(140, 150); g.quadraticCurveTo(178, 132, 214, 148); g.stroke();
    g.beginPath(); g.moveTo(298, 148); g.quadraticCurveTo(334, 132, 372, 150); g.stroke();
    // blush
    for (const x of [116, 396]) {
      const gr = g.createRadialGradient(x, 300, 2, x, 300, 42);
      gr.addColorStop(0, 'rgba(240,110,120,0.55)'); gr.addColorStop(1, 'rgba(240,110,120,0)');
      g.fillStyle = gr; g.fillRect(x - 45, 255, 90, 90);
    }
    // nose + smiling mouth
    g.fillStyle = '#a05b4a'; g.beginPath(); g.ellipse(256, 300, 17, 12, 0, 0, TAU); g.fill();
    g.strokeStyle = '#7a3b32'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(256, 310); g.lineTo(256, 330); g.stroke();
    g.beginPath(); g.moveTo(256, 330); g.quadraticCurveTo(210, 372, 176, 328); g.stroke();
    g.beginPath(); g.moveTo(256, 330); g.quadraticCurveTo(302, 372, 336, 328); g.stroke();
    g.fillStyle = '#c8525c'; g.beginPath(); g.moveTo(212, 344); g.quadraticCurveTo(256, 392, 300, 344);
    g.quadraticCurveTo(256, 360, 212, 344); g.fill();
    // print wear / halftone-ish speckles
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 260; i++) {
      g.globalAlpha = .15 + rnd() * .4;
      g.fillStyle = '#000';
      g.beginPath(); g.arc(rnd() * w, rnd() * h, .5 + rnd() * 2.4, 0, TAU); g.fill();
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  });
}

// 篆书 seal for plaque / 秦 seal script inspired glyphs
export function sealPlaqueTexture() {
  return canvasTexture(512, 256, (g, w, h) => {
    g.fillStyle = '#1a1210'; g.fillRect(0, 0, w, h);
    const rnd = mulberry(9);
    for (let i = 0; i < 1400; i++) {
      g.fillStyle = `rgba(190,150,80,${rnd() * .08})`;
      g.fillRect(rnd() * w, rnd() * h, 2, 2);
    }
    g.strokeStyle = '#c9a24a'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28);
    g.strokeStyle = 'rgba(201,162,74,.5)'; g.lineWidth = 2; g.strokeRect(24, 24, w - 48, h - 48);
    // four seal characters rendered as stylized strokes
    g.strokeStyle = '#d8b35e'; g.lineWidth = 9; g.lineCap = 'square';
    for (let k = 0; k < 4; k++) {
      const cx = 92 + k * 110, cy = 128;
      g.save(); g.translate(cx, cy);
      g.strokeRect(-34, -58, 68, 116);
      g.beginPath(); g.moveTo(-34, -18); g.lineTo(34, -18); g.moveTo(-34, 22); g.lineTo(34, 22); g.stroke();
      g.beginPath(); g.moveTo(0, -58); g.lineTo(0, 58);
      g.moveTo(-18, 22); g.lineTo(-18, 58); g.moveTo(18, 22); g.lineTo(18, 58); g.stroke();
      g.restore();
    }
  });
}

export { C };
