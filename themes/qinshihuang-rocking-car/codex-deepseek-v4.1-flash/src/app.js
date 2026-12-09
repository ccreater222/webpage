import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { SSAOPass } from "three/addons/postprocessing/SSAOPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const TAU = Math.PI * 2;
const TOY_COLORS = [0xff3b2f, 0x49ff72, 0x3b8dff, 0xffcf34, 0xff3ec8];
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};
const damp = (current, target, lambda, dt) => lerp(current, target, 1 - Math.exp(-lambda * dt));
const fract = (x) => x - Math.floor(x);

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvasTexture(width, height, paint, options = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  paint(context, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = options.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(...(options.repeat || [1, 1]));
  texture.anisotropy = Math.min(8, options.anisotropy || 8);
  texture.needsUpdate = true;
  return texture;
}

function fillNoise(context, width, height, palette, count, random) {
  for (let i = 0; i < count; i += 1) {
    const color = palette[Math.floor(random() * palette.length)];
    const size = 0.25 + random() * random() * 4.5;
    context.globalAlpha = 0.025 + random() * 0.09;
    context.fillStyle = color;
    context.fillRect(random() * width, random() * height, size, size);
  }
  context.globalAlpha = 1;
}

function drawCloud(context, x, y, scale, color, lineWidth = 2, rotation = 0) {
  context.save();
  context.translate(x, y);
  context.rotate(rotation);
  context.scale(scale, scale);
  context.strokeStyle = color;
  context.lineWidth = lineWidth / scale;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.beginPath();
  context.moveTo(-1.1, 0.15);
  context.bezierCurveTo(-0.8, 0.75, -0.18, 0.7, -0.06, 0.28);
  context.bezierCurveTo(-0.02, 0.65, 0.52, 0.78, 0.74, 0.3);
  context.bezierCurveTo(1.02, 0.42, 1.23, 0.06, 1.03, -0.23);
  context.bezierCurveTo(0.84, -0.53, 0.5, -0.42, 0.43, -0.12);
  context.bezierCurveTo(0.3, -0.5, -0.22, -0.54, -0.35, -0.18);
  context.bezierCurveTo(-0.52, -0.48, -1.0, -0.3, -1.1, 0.15);
  context.stroke();
  context.beginPath();
  context.arc(0.23, 0.06, 0.25, 0.2, 4.8);
  context.stroke();
  context.beginPath();
  context.moveTo(-0.75, 0.21);
  context.bezierCurveTo(-0.93, 0.04, -0.78, -0.3, -0.52, -0.2);
  context.stroke();
  context.restore();
}

function drawDragon(context, width, height, color, accent, random) {
  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";
  const baseY = height * 0.58;
  const body = new Path2D();
  body.moveTo(width * 0.08, baseY + height * 0.15);
  body.bezierCurveTo(width * 0.23, baseY - height * 0.23, width * 0.34, baseY + height * 0.26, width * 0.49, baseY);
  body.bezierCurveTo(width * 0.62, baseY - height * 0.27, width * 0.73, baseY + height * 0.22, width * 0.91, baseY - height * 0.12);
  context.strokeStyle = color;
  context.globalAlpha = 0.62;
  context.lineWidth = 16;
  context.stroke(body);
  context.globalAlpha = 1;
  context.strokeStyle = accent;
  context.lineWidth = 4;
  context.stroke(body);

  for (let i = 0; i < 26; i += 1) {
    const t = i / 25;
    const x = width * (0.1 + t * 0.8);
    const y = baseY + Math.sin(t * Math.PI * 3.2) * height * 0.17;
    context.fillStyle = i % 3 === 0 ? color : accent;
    context.globalAlpha = 0.5 + random() * 0.35;
    context.beginPath();
    context.arc(x, y, 4.4 + Math.sin(t * 9) * 1.6, 0, TAU);
    context.fill();
  }

  context.globalAlpha = 0.75;
  context.strokeStyle = color;
  context.lineWidth = 3;
  for (let i = 0; i < 9; i += 1) {
    const x = width * (0.12 + i * 0.095);
    const y = baseY + Math.sin(i * 0.9) * height * 0.12;
    context.beginPath();
    context.moveTo(x, y);
    context.bezierCurveTo(x - 20, y - 28, x + 20, y - 44, x + 9, y - 58);
    context.stroke();
  }

  const headX = width * 0.085;
  const headY = baseY + height * 0.15;
  context.globalAlpha = 0.85;
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(headX, headY, 38, 24, -0.4, 0, TAU);
  context.fill();
  context.fillStyle = accent;
  context.beginPath();
  context.ellipse(headX + 10, headY - 6, 5, 8, -0.3, 0, TAU);
  context.fill();
  context.strokeStyle = accent;
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(headX - 20, headY - 18);
  context.bezierCurveTo(headX - 58, headY - 52, headX - 32, headY - 72, headX - 8, headY - 50);
  context.stroke();
  context.beginPath();
  context.moveTo(headX + 15, headY - 22);
  context.bezierCurveTo(headX + 16, headY - 72, headX + 58, headY - 70, headX + 41, headY - 36);
  context.stroke();
  context.restore();
}

function drawLattice(context, width, height, color) {
  context.strokeStyle = color;
  context.lineWidth = 3;
  const cols = 6;
  const rows = 12;
  for (let i = 1; i < cols; i += 1) {
    const x = (i / cols) * width;
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let i = 1; i < rows; i += 1) {
    const y = (i / rows) * height;
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }
  for (let row = 0; row < rows - 1; row += 1) {
    for (let col = 0; col < cols - 1; col += 1) {
      const x = ((col + 0.5) / cols) * width;
      const y = ((row + 0.5) / rows) * height;
      context.beginPath();
      context.moveTo(x - 9, y);
      context.lineTo(x, y - 9);
      context.lineTo(x + 9, y);
      context.lineTo(x, y + 9);
      context.closePath();
      context.stroke();
    }
  }
}

function makeTextTexture(lines, options = {}) {
  const width = options.width || 1024;
  const height = options.height || 512;
  const vertical = Boolean(options.vertical);
  const color = options.color || "#d8b768";
  return makeCanvasTexture(
    width,
    height,
    (context) => {
      context.clearRect(0, 0, width, height);
      if (options.background) {
        context.fillStyle = options.background;
        context.fillRect(0, 0, width, height);
      }
      context.shadowColor = options.glow || "rgba(0,0,0,0)";
      context.shadowBlur = options.glow ? 24 : 0;
      context.fillStyle = color;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = options.font || `400 ${vertical ? Math.min(width * 0.58, Math.floor(height / (lines.length + 1.1))) : Math.floor(height * 0.46)}px "Kaiti SC", "STKaiti", "Songti SC", serif`;
      if (vertical) {
        const chars = [...lines];
        const step = height / (chars.length + 0.8);
        chars.forEach((char, index) => {
          context.fillText(char, width * 0.5, step * (index + 0.8));
        });
      } else {
        const step = height / (lines.length + 1);
        lines.forEach((line, index) => {
          context.fillText(line, width * 0.5, step * (index + 1));
        });
      }
      context.shadowBlur = 0;
      if (options.seal) {
        const size = Math.min(width, height) * 0.13;
        context.fillStyle = "rgba(166, 44, 35, 0.84)";
        context.fillRect(width - size * 2.5, height - size * 1.5, size, size);
        context.fillStyle = "#e1cfa7";
        context.font = `400 ${size * 0.58}px "Kaiti SC", serif`;
        context.fillText(options.seal, width - size * 2, height - size);
      }
    },
    {
      ...options.textureOptions,
      repeat: [1, 1],
    },
  );
}

function makeGlowTexture(inner = "#fff2bc", outer = "rgba(255,110,30,0)", power = 2.2) {
  return makeCanvasTexture(128, 128, (context) => {
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, inner);
    gradient.addColorStop(0.18, inner);
    gradient.addColorStop(0.48, "rgba(255,220,154,0.34)");
    gradient.addColorStop(1, outer);
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
    context.globalCompositeOperation = "screen";
    for (let i = 0; i < 5; i += 1) {
      context.globalAlpha = 0.08 / (i + 1);
      context.beginPath();
      context.arc(64, 64, 32 + i * 12, 0, TAU);
      context.fillStyle = inner;
      context.fill();
    }
    context.globalAlpha = 1;
  });
}

class Atelier {
  constructor(renderer) {
    this.renderer = renderer;
    this.random = mulberry32(43917);
    this.buildTextures();
    this.buildMaterials();
  }

  buildTextures() {
    const random = this.random;
    this.tex = {};
    this.tex.stone = makeCanvasTexture(
      1024,
      1024,
      (context, width, height) => {
        const gradient = context.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, "#121817");
        gradient.addColorStop(0.52, "#0b100f");
        gradient.addColorStop(1, "#161b19");
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
        fillNoise(context, width, height, ["#8e958a", "#35413d", "#020404", "#5c6159"], 15000, random);
        for (let i = 0; i < 38; i += 1) {
          context.beginPath();
          const x = random() * width;
          const y = random() * height;
          context.moveTo(x, y);
          context.bezierCurveTo(
            x + random() * 230 - 115,
            y + random() * 90 - 45,
            x + random() * 280 - 140,
            y + random() * 120 - 60,
            x + random() * 360 - 180,
            y + random() * 90 - 45,
          );
          context.strokeStyle = random() > 0.5 ? "rgba(190,205,192,0.08)" : "rgba(0,0,0,0.22)";
          context.lineWidth = 0.5 + random() * 2.5;
          context.stroke();
        }
        context.strokeStyle = "rgba(194,163,98,0.14)";
        context.lineWidth = 2;
        for (let x = 0; x <= width; x += width / 2) {
          context.beginPath();
          context.moveTo(x + 2, 0);
          context.lineTo(x + 2, height);
          context.stroke();
        }
        for (let y = 0; y <= height; y += height / 2) {
          context.beginPath();
          context.moveTo(0, y + 2);
          context.lineTo(width, y + 2);
          context.stroke();
        }
        context.strokeStyle = "rgba(1,3,3,0.55)";
        context.lineWidth = 8;
        context.strokeRect(0, 0, width, height);
      },
      { repeat: [4, 3] },
    );
    this.tex.stoneBump = makeCanvasTexture(
      512,
      512,
      (context, width, height) => {
        context.fillStyle = "#777";
        context.fillRect(0, 0, width, height);
        for (let i = 0; i < 9000; i += 1) {
          const shade = Math.floor(80 + random() * 100);
          context.fillStyle = `rgb(${shade},${shade},${shade})`;
          context.globalAlpha = 0.2 + random() * 0.45;
          const size = 0.4 + random() * 2.3;
          context.fillRect(random() * width, random() * height, size, size);
        }
        context.globalAlpha = 1;
      },
      { linear: true, repeat: [4, 3] },
    );
    this.tex.redLacquer = makeCanvasTexture(
      512,
      1024,
      (context, width, height) => {
        const gradient = context.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, "#3e0b0b");
        gradient.addColorStop(0.22, "#76201b");
        gradient.addColorStop(0.52, "#8a261e");
        gradient.addColorStop(0.76, "#691b18");
        gradient.addColorStop(1, "#2d0909");
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
        for (let i = 0; i < 280; i += 1) {
          context.globalAlpha = 0.03 + random() * 0.12;
          context.strokeStyle = random() > 0.7 ? "#e8ae69" : "#260504";
          context.lineWidth = 0.5 + random() * 2;
          context.beginPath();
          const x = random() * width;
          context.moveTo(x, random() * height);
          context.lineTo(x + random() * 8 - 4, random() * height);
          context.stroke();
        }
        context.globalAlpha = 1;
        context.strokeStyle = "rgba(245,180,108,0.18)";
        context.lineWidth = 2;
        for (let y = 80; y < height; y += 150) {
          drawCloud(context, width * 0.5, y, 26 + (y % 3) * 3, "rgba(242,182,112,0.12)", 2.2);
        }
      },
      { repeat: [2, 2] },
    );
    this.tex.blackLacquer = makeCanvasTexture(
      512,
      512,
      (context, width, height) => {
        const gradient = context.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, "#0a0c0b");
        gradient.addColorStop(0.46, "#141512");
        gradient.addColorStop(1, "#040606");
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
        fillNoise(context, width, height, ["#d3b36b", "#59312c", "#93a398"], 2400, random);
        context.lineWidth = 1;
        for (let i = 0; i < 55; i += 1) {
          context.strokeStyle = "rgba(193,209,197,0.045)";
          context.beginPath();
          const x = random() * width;
          const y = random() * height;
          context.moveTo(x, y);
          context.bezierCurveTo(x + 12, y + 25, x - 17, y + 52, x + 6, y + 88);
          context.stroke();
        }
      },
      { repeat: [2, 3] },
    );
    this.tex.goldNoise = makeCanvasTexture(
      512,
      512,
      (context, width, height) => {
        context.fillStyle = "#808080";
        context.fillRect(0, 0, width, height);
        for (let i = 0; i < 15000; i += 1) {
          const shade = Math.floor(80 + random() * 95);
          context.fillStyle = `rgb(${shade},${shade},${shade})`;
          context.globalAlpha = 0.15 + random() * 0.4;
          context.fillRect(random() * width, random() * height, 1 + random() * 2, 1 + random() * 2);
        }
        context.globalAlpha = 1;
      },
      { linear: true, repeat: [5, 5] },
    );
    this.tex.plasticBump = makeCanvasTexture(
      512,
      512,
      (context, width, height) => {
        context.fillStyle = "#808080";
        context.fillRect(0, 0, width, height);
        for (let i = 0; i < 12000; i += 1) {
          const shade = Math.floor(108 + random() * 38);
          context.fillStyle = `rgb(${shade},${shade},${shade})`;
          context.globalAlpha = 0.12 + random() * 0.26;
          context.beginPath();
          context.arc(random() * width, random() * height, 0.4 + random() * 1.8, 0, TAU);
          context.fill();
        }
        for (let i = 0; i < 95; i += 1) {
          context.strokeStyle = random() > 0.5 ? "rgba(220,220,220,0.42)" : "rgba(25,25,25,0.42)";
          context.lineWidth = 0.5 + random();
          const x = random() * width;
          const y = random() * height;
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(x + random() * 36 - 18, y + random() * 18 - 9);
          context.stroke();
        }
        context.globalAlpha = 1;
      },
      { linear: true, repeat: [4, 4] },
    );
    this.tex.skin = makeCanvasTexture(
      512,
      512,
      (context, width, height) => {
        const gradient = context.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, "#c08a6d");
        gradient.addColorStop(0.48, "#bd8468");
        gradient.addColorStop(1, "#a96f5a");
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
        fillNoise(context, width, height, ["#e1b28e", "#8c5548", "#d59d79", "#6b3f36"], 12000, random);
        for (let i = 0; i < 300; i += 1) {
          context.globalAlpha = 0.025 + random() * 0.03;
          context.fillStyle = random() > 0.5 ? "#5f2f2b" : "#f0c3a0";
          context.beginPath();
          context.arc(random() * width, random() * height, 1 + random() * 5, 0, TAU);
          context.fill();
        }
        context.globalAlpha = 1;
      },
      { repeat: [2, 2] },
    );
    this.tex.skinBump = makeCanvasTexture(
      512,
      512,
      (context, width, height) => {
        context.fillStyle = "#808080";
        context.fillRect(0, 0, width, height);
        for (let i = 0; i < 9500; i += 1) {
          const shade = Math.floor(110 + random() * 36);
          context.fillStyle = `rgb(${shade},${shade},${shade})`;
          context.globalAlpha = 0.1 + random() * 0.3;
          context.fillRect(random() * width, random() * height, 1 + random() * 2, 1 + random() * 2);
        }
        context.globalAlpha = 1;
      },
      { linear: true, repeat: [3, 3] },
    );
    this.tex.brocade = makeCanvasTexture(
      1024,
      1024,
      (context, width, height) => {
        context.fillStyle = "#080b0b";
        context.fillRect(0, 0, width, height);
        context.strokeStyle = "rgba(204,166,86,0.25)";
        context.lineWidth = 1;
        for (let y = 0; y < height; y += 64) {
          for (let x = 0; x < width; x += 64) {
            context.save();
            context.translate(x + 32, y + 32);
            context.rotate(((x / 64 + y / 64) % 2) * Math.PI);
            context.beginPath();
            context.moveTo(-19, 17);
            context.lineTo(0, -21);
            context.lineTo(19, 17);
            context.lineTo(0, 9);
            context.closePath();
            context.stroke();
            context.beginPath();
            context.arc(0, -3, 8, 0.2, 5.5);
            context.stroke();
            context.restore();
          }
        }
        for (let y = 110; y < height; y += 270) {
          drawCloud(context, width * 0.5, y, 31, "rgba(224,185,100,0.46)", 3, Math.sin(y) * 0.06);
          drawDragon(context, width, height, "rgba(205,165,84,0.46)", "rgba(112,42,32,0.5)", random);
        }
        context.globalAlpha = 0.85;
        context.strokeStyle = "rgba(185,56,44,0.28)";
        context.lineWidth = 3;
        for (let x = 88; x < width; x += 168) {
          context.beginPath();
          context.moveTo(x, 0);
          context.lineTo(x, height);
          context.stroke();
        }
        context.globalAlpha = 1;
      },
      { repeat: [2, 2] },
    );
    this.tex.silk = makeCanvasTexture(
      512,
      1600,
      (context, width, height) => {
        const gradient = context.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, "#4b0d0b");
        gradient.addColorStop(0.36, "#871e16");
        gradient.addColorStop(0.64, "#6e1512");
        gradient.addColorStop(1, "#3c0908");
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
        for (let i = 0; i < 220; i += 1) {
          context.globalAlpha = 0.03 + random() * 0.06;
          context.strokeStyle = "#e3ad6b";
          context.lineWidth = 0.5 + random();
          context.beginPath();
          const x = random() * width;
          context.moveTo(x, 0);
          context.lineTo(x + random() * 12 - 6, height);
          context.stroke();
        }
        context.globalAlpha = 1;
        for (let y = 170; y < height; y += 310) {
          drawCloud(context, width * 0.5, y, 23, "rgba(226,188,115,0.44)", 2.2);
        }
        context.save();
        context.translate(width * 0.5, height * 0.48);
        context.fillStyle = "rgba(229,195,122,0.84)";
        context.shadowColor = "rgba(225,179,98,0.35)";
        context.shadowBlur = 13;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font = '400 120px "Kaiti SC", "STKaiti", serif';
        ["大", "秦", "永", "夜"].forEach((char, index) => {
          context.fillText(char, 0, (index - 1.5) * 138);
        });
        context.restore();
        context.strokeStyle = "rgba(226,190,114,0.35)";
        context.lineWidth = 2;
        context.strokeRect(24, 24, width - 48, height - 48);
        context.strokeRect(36, 36, width - 72, height - 72);
      },
      { repeat: [1, 1] },
    );
    this.tex.coffer = makeCanvasTexture(
      1024,
      1024,
      (context, width, height) => {
        context.fillStyle = "#090c0b";
        context.fillRect(0, 0, width, height);
        const gradient = context.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, width * 0.56);
        gradient.addColorStop(0, "rgba(90,20,17,0.5)");
        gradient.addColorStop(0.62, "rgba(12,27,25,0.2)");
        gradient.addColorStop(1, "rgba(0,0,0,0.75)");
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
        drawDragon(context, width, height, "rgba(180,136,72,0.43)", "rgba(116,44,35,0.42)", random);
        context.strokeStyle = "rgba(203,165,90,0.58)";
        context.lineWidth = 10;
        context.strokeRect(20, 20, width - 40, height - 40);
        context.strokeStyle = "rgba(108,39,31,0.8)";
        context.lineWidth = 18;
        context.strokeRect(46, 46, width - 92, height - 92);
        context.strokeStyle = "rgba(216,180,105,0.2)";
        context.lineWidth = 2;
        context.strokeRect(62, 62, width - 124, height - 124);
      },
      { repeat: [1, 1] },
    );
    this.tex.dragonScreen = makeCanvasTexture(
      1600,
      1200,
      (context, width, height) => {
        context.fillStyle = "#070a09";
        context.fillRect(0, 0, width, height);
        fillNoise(context, width, height, ["#d2b05e", "#18322b", "#6a1d18"], 3100, random);
        drawDragon(context, width, height, "rgba(193,151,72,0.72)", "rgba(116,40,33,0.76)", random);
        drawCloud(context, width * 0.24, height * 0.24, 46, "rgba(213,176,96,0.26)", 2);
        drawCloud(context, width * 0.78, height * 0.3, 36, "rgba(213,176,96,0.2)", 2, 1.2);
        context.fillStyle = "rgba(216,184,103,0.61)";
        context.font = '400 76px "Kaiti SC", "STKaiti", serif';
        context.textAlign = "center";
        context.fillText("受命于天", width * 0.52, height * 0.16);
        context.fillStyle = "rgba(160,47,37,0.8)";
        context.fillRect(width * 0.78, height * 0.8, 110, 110);
        context.fillStyle = "rgba(226,206,165,0.78)";
        context.font = '400 46px "Kaiti SC", serif';
        context.fillText("永", width * 0.78 + 55, height * 0.8 + 58);
        context.fillText("昌", width * 0.78 + 55, height * 0.8 + 95);
        context.strokeStyle = "rgba(201,163,89,0.52)";
        context.lineWidth = 13;
        context.strokeRect(28, 28, width - 56, height - 56);
      },
      { repeat: [1, 1] },
    );
    this.tex.wallPanel = makeCanvasTexture(
      512,
      1024,
      (context, width, height) => {
        context.fillStyle = "#080a09";
        context.fillRect(0, 0, width, height);
        context.strokeStyle = "rgba(208,168,93,0.28)";
        context.lineWidth = 2;
        for (let y = 120; y < height; y += 180) {
          drawCloud(context, width / 2, y, 18, "rgba(211,172,95,0.24)", 2);
        }
        context.strokeStyle = "rgba(135,40,32,0.35)";
        context.lineWidth = 10;
        context.strokeRect(22, 22, width - 44, height - 44);
        context.strokeStyle = "rgba(210,172,92,0.23)";
        context.lineWidth = 2;
        context.strokeRect(37, 37, width - 74, height - 74);
      },
      { repeat: [1, 1] },
    );
    this.tex.portal = makeCanvasTexture(
      1024,
      1024,
      (context, width, height) => {
        const gradient = context.createLinearGradient(0, height, 0, 0);
        gradient.addColorStop(0, "#3b5450");
        gradient.addColorStop(0.24, "#223c3a");
        gradient.addColorStop(0.55, "#0b1d20");
        gradient.addColorStop(1, "#03070a");
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);

        const glow = context.createRadialGradient(width * 0.54, height * 0.31, 10, width * 0.54, height * 0.31, width * 0.44);
        glow.addColorStop(0, "rgba(221,231,194,0.55)");
        glow.addColorStop(0.18, "rgba(163,196,180,0.16)");
        glow.addColorStop(1, "rgba(9,26,26,0)");
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);

        context.fillStyle = "#d9e0c4";
        context.beginPath();
        context.arc(width * 0.56, height * 0.28, width * 0.12, 0, TAU);
        context.fill();
        context.globalAlpha = 0.35;
        context.fillStyle = "#f4efd5";
        for (let i = 0; i < 28; i += 1) {
          context.beginPath();
          context.arc(width * 0.56 + random() * width * 0.17 - 40, height * 0.28 + random() * height * 0.12 - 20, 2 + random() * 8, 0, TAU);
          context.fill();
        }
        context.globalAlpha = 1;

        for (let layer = 0; layer < 4; layer += 1) {
          context.beginPath();
          context.moveTo(0, height * (0.68 + layer * 0.075));
          for (let x = 0; x <= width; x += 64) {
            const y =
              height * (0.63 + layer * 0.08) -
              Math.sin(x * 0.008 + layer * 1.8) * (33 + layer * 12) -
              random() * 20;
            context.lineTo(x, y);
          }
          context.lineTo(width, height);
          context.lineTo(0, height);
          context.closePath();
          context.fillStyle = `rgba(${5 + layer * 3}, ${18 - layer}, ${18 - layer}, ${0.72 - layer * 0.1})`;
          context.fill();
        }

        context.fillStyle = "rgba(5,9,9,0.93)";
        const pagodaX = width * 0.22;
        const pagodaY = height * 0.67;
        context.fillRect(pagodaX - 8, pagodaY - 120, 16, 150);
        for (let i = 0; i < 5; i += 1) {
          const y = pagodaY - 125 - i * 28;
          context.beginPath();
          context.moveTo(pagodaX - 52 + i * 8, y);
          context.quadraticCurveTo(pagodaX, y - 28, pagodaX + 52 - i * 8, y);
          context.lineTo(pagodaX + 35 - i * 5, y + 7);
          context.lineTo(pagodaX - 42 + i * 6, y + 7);
          context.closePath();
          context.fill();
        }

        const fog = context.createLinearGradient(0, height * 0.48, 0, height);
        fog.addColorStop(0, "rgba(156,187,174,0)");
        fog.addColorStop(0.65, "rgba(147,179,165,0.14)");
        fog.addColorStop(1, "rgba(209,192,155,0.19)");
        context.fillStyle = fog;
        context.fillRect(0, height * 0.44, width, height * 0.56);

        context.globalCompositeOperation = "screen";
        context.globalAlpha = 0.26;
        context.fillStyle = "#cde7d8";
        for (let i = 0; i < 260; i += 1) {
          context.beginPath();
          context.arc(random() * width, random() * height, 0.5 + random() * 1.8, 0, TAU);
          context.fill();
        }
        context.globalAlpha = 1;
        context.globalCompositeOperation = "source-over";
      },
      { repeat: [1, 1] },
    );
    this.tex.cofferBump = makeCanvasTexture(
      512,
      512,
      (context, width, height) => {
        context.fillStyle = "#8c8c8c";
        context.fillRect(0, 0, width, height);
        for (let i = 0; i < 5000; i += 1) {
          const v = 95 + Math.floor(random() * 70);
          context.fillStyle = `rgb(${v},${v},${v})`;
          context.globalAlpha = 0.2;
          context.fillRect(random() * width, random() * height, 1 + random() * 3, 1 + random() * 3);
        }
        context.globalAlpha = 1;
      },
      { linear: true, repeat: [1, 1] },
    );
    this.tex.grime = makeCanvasTexture(
      512,
      512,
      (context, width, height) => {
        context.clearRect(0, 0, width, height);
        for (let i = 0; i < 1600; i += 1) {
          const x = random() * width;
          const y = random() * height;
          const radius = 0.7 + random() * 11;
          const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
          gradient.addColorStop(0, `rgba(31,25,19,${0.12 + random() * 0.38})`);
          gradient.addColorStop(1, "rgba(31,25,19,0)");
          context.fillStyle = gradient;
          context.beginPath();
          context.arc(x, y, radius, 0, TAU);
          context.fill();
        }
        for (let i = 0; i < 90; i += 1) {
          const x = random() * width;
          const y = random() * height;
          context.strokeStyle = `rgba(242,235,211,${0.08 + random() * 0.35})`;
          context.lineWidth = 0.65 + random() * 1.25;
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(x + random() * 56 - 28, y + random() * 16 - 8);
          context.stroke();
        }
        for (let i = 0; i < 18; i += 1) {
          const x = random() * width;
          const y = height * (0.55 + random() * 0.4);
          const gradient = context.createLinearGradient(x, y, x, y + 140);
          gradient.addColorStop(0, `rgba(28,22,16,${0.12 + random() * 0.22})`);
          gradient.addColorStop(1, "rgba(28,22,16,0)");
          context.fillStyle = gradient;
          context.fillRect(x, y, 2 + random() * 11, 110 + random() * 70);
        }
      },
      { repeat: [1, 1], anisotropy: 4 },
    );
    this.tex.rug = makeCanvasTexture(
      1024,
      1024,
      (context, width, height) => {
        context.fillStyle = "#330b0a";
        context.fillRect(0, 0, width, height);
        context.fillStyle = "#51120f";
        context.fillRect(74, 74, width - 148, height - 148);
        context.strokeStyle = "rgba(201,163,91,0.68)";
        context.lineWidth = 10;
        context.strokeRect(33, 33, width - 66, height - 66);
        context.strokeStyle = "rgba(217,183,110,0.34)";
        context.lineWidth = 2;
        context.strokeRect(58, 58, width - 116, height - 116);
        context.strokeStyle = "rgba(201,163,91,0.2)";
        for (let x = 90; x < width - 90; x += 85) {
          context.strokeRect(x, 95, 50, 50);
          context.strokeRect(x, height - 145, 50, 50);
        }
        for (let y = 220; y < height - 210; y += 165) {
          drawCloud(context, width / 2, y, 24, "rgba(207,169,92,0.31)", 2.6);
        }
        context.strokeStyle = "rgba(212,175,103,0.4)";
        context.lineWidth = 5;
        context.beginPath();
        context.arc(width / 2, height / 2, 215, 0, TAU);
        context.stroke();
        context.beginPath();
        context.arc(width / 2, height / 2, 180, 0, TAU);
        context.stroke();
        fillNoise(context, width, height, ["#130403", "#b98555", "#d9b064"], 18000, random);
      },
      { repeat: [1, 1] },
    );
    this.tex.speaker = makeCanvasTexture(
      256,
      256,
      (context, width, height) => {
        context.fillStyle = "#d5b9a7";
        context.fillRect(0, 0, width, height);
        context.fillStyle = "rgba(41,33,29,0.76)";
        for (let y = 30; y < height - 20; y += 18) {
          for (let x = 26; x < width - 20; x += 18) {
            context.beginPath();
            context.arc(x + (y % 36 ? 6 : 0), y, 4.5, 0, TAU);
            context.fill();
          }
        }
        context.strokeStyle = "rgba(255,255,255,0.38)";
        context.lineWidth = 5;
        context.strokeRect(8, 8, width - 16, height - 16);
      },
      { repeat: [1, 1] },
    );
    this.tex.sticker = makeCanvasTexture(
      512,
      512,
      (context, width, height) => {
        context.clearRect(0, 0, width, height);
        context.save();
        context.translate(width / 2, height / 2);
        context.rotate(-0.14);
        context.fillStyle = "rgba(255,224,48,0.9)";
        context.beginPath();
        for (let i = 0; i < 16; i += 1) {
          const radius = i % 2 === 0 ? 205 : 144;
          const angle = (i / 16) * TAU;
          context.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
        }
        context.closePath();
        context.fill();
        context.fillStyle = "#e7472d";
        context.beginPath();
        context.arc(0, 0, 125, 0, TAU);
        context.fill();
        context.fillStyle = "#fff4cf";
        context.font = '700 72px "PingFang SC", "Microsoft YaHei", sans-serif';
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText("喜羊羊", 0, 3);
        context.font = '700 24px "PingFang SC", sans-serif';
        context.fillText("宫廷摇摇车", 0, 58);
        context.restore();
      },
      { repeat: [1, 1] },
    );
    this.tex.stickerWorn = makeCanvasTexture(
      512,
      512,
      (context, width, height) => {
        context.clearRect(0, 0, width, height);
        context.strokeStyle = "rgba(233,215,175,0.85)";
        context.lineWidth = 16;
        context.beginPath();
        context.arc(width / 2, height / 2, 178, 0, TAU);
        context.stroke();
        context.fillStyle = "rgba(250,236,202,0.9)";
        context.font = '700 112px "PingFang SC", sans-serif';
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText("1", width * 0.4, height * 0.5);
        context.fillStyle = "rgba(231,72,40,0.9)";
        context.font = '700 42px "PingFang SC", sans-serif';
        context.fillText("元", width * 0.6, height * 0.56);
        context.strokeStyle = "rgba(255,255,255,0.85)";
        context.lineWidth = 7;
        context.beginPath();
        context.moveTo(width * 0.28, height * 0.72);
        context.lineTo(width * 0.72, height * 0.26);
        context.stroke();
      },
      { repeat: [1, 1] },
    );
    this.tex.glowWarm = makeGlowTexture("#fff4cd", "rgba(255,105,24,0)", 2);
    this.tex.glowCold = makeGlowTexture("#d8fff1", "rgba(62,163,164,0)", 2);
    this.tex.glowRed = makeGlowTexture("#ffdfbe", "rgba(255,50,38,0)", 2);
  }

  buildMaterials() {
    const tex = this.tex;
    const physical = (options) =>
      new THREE.MeshPhysicalMaterial({
        envMapIntensity: 0.8,
        ...options,
      });
    this.materials = {
      stone: physical({
        map: tex.stone,
        bumpMap: tex.stoneBump,
        bumpScale: 0.045,
        roughness: 0.34,
        metalness: 0.06,
        clearcoat: 0.24,
        clearcoatRoughness: 0.22,
        envMapIntensity: 1.1,
      }),
      blackLacquer: physical({
        map: tex.blackLacquer,
        roughness: 0.29,
        metalness: 0.18,
        clearcoat: 0.7,
        clearcoatRoughness: 0.2,
        envMapIntensity: 1,
      }),
      redLacquer: physical({
        map: tex.redLacquer,
        roughness: 0.3,
        metalness: 0.08,
        clearcoat: 0.62,
        clearcoatRoughness: 0.28,
        envMapIntensity: 1,
      }),
      gold: physical({
        color: 0xcaa157,
        map: tex.goldNoise,
        bumpMap: tex.goldNoise,
        bumpScale: 0.012,
        metalness: 1,
        roughness: 0.29,
        clearcoat: 0.5,
        clearcoatRoughness: 0.2,
        envMapIntensity: 1.7,
      }),
      agedGold: physical({
        color: 0x9b7839,
        bumpMap: tex.goldNoise,
        bumpScale: 0.03,
        metalness: 0.94,
        roughness: 0.48,
        envMapIntensity: 1.3,
      }),
      bronze: physical({
        color: 0x52604c,
        bumpMap: tex.goldNoise,
        bumpScale: 0.035,
        metalness: 0.88,
        roughness: 0.52,
        envMapIntensity: 1.1,
      }),
      copper: physical({
        color: 0x7b4c32,
        metalness: 0.88,
        roughness: 0.42,
        envMapIntensity: 1.2,
      }),
      jade: physical({
        color: 0x6da58c,
        roughness: 0.2,
        metalness: 0.03,
        clearcoat: 1,
        clearcoatRoughness: 0.11,
        emissive: 0x10271d,
        emissiveIntensity: 0.35,
        envMapIntensity: 1.4,
      }),
      jadePale: physical({
        color: 0xcbded0,
        roughness: 0.22,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1.3,
      }),
      brocade: physical({
        map: tex.brocade,
        roughness: 0.64,
        metalness: 0.16,
        sheen: 0.45,
        sheenColor: new THREE.Color(0x9e7c45),
        clearcoat: 0.08,
        side: THREE.DoubleSide,
      }),
      silk: physical({
        map: tex.silk,
        roughness: 0.7,
        side: THREE.DoubleSide,
        sheen: 0.55,
        sheenColor: new THREE.Color(0xc78454),
      }),
      wallPanel: physical({
        map: tex.wallPanel,
        roughness: 0.42,
        clearcoat: 0.42,
        clearcoatRoughness: 0.32,
      }),
      coffer: physical({
        map: tex.coffer,
        bumpMap: tex.cofferBump,
        bumpScale: 0.02,
        roughness: 0.5,
        metalness: 0.12,
        clearcoat: 0.22,
      }),
      dragonScreen: physical({
        map: tex.dragonScreen,
        roughness: 0.35,
        metalness: 0.18,
        clearcoat: 0.5,
        clearcoatRoughness: 0.21,
      }),
      rug: physical({
        map: tex.rug,
        bumpMap: tex.stoneBump,
        bumpScale: 0.02,
        roughness: 0.82,
        sheen: 0.25,
        sheenColor: new THREE.Color(0x8e3c2f),
      }),
      skin: physical({
        color: 0xffffff,
        map: tex.skin,
        bumpMap: tex.skinBump,
        bumpScale: 0.006,
        roughness: 0.48,
        sheen: 0.18,
        sheenColor: new THREE.Color(0xffcfb1),
        clearcoat: 0.09,
        clearcoatRoughness: 0.42,
        envMapIntensity: 0.52,
      }),
      skinDark: physical({
        color: 0x9a6e5b,
        roughness: 0.55,
        sheen: 0.1,
        sheenColor: new THREE.Color(0xe6aa8a),
      }),
      lips: physical({
        color: 0xa45f55,
        roughness: 0.44,
        clearcoat: 0.2,
        clearcoatRoughness: 0.35,
      }),
      hair: physical({
        color: 0x0b0b0a,
        roughness: 0.42,
        clearcoat: 0.24,
        clearcoatRoughness: 0.4,
        sheen: 0.1,
        sheenColor: new THREE.Color(0x5c5a50),
      }),
      eyeWhite: physical({
        color: 0xe6e1d3,
        roughness: 0.24,
        clearcoat: 0.35,
        clearcoatRoughness: 0.14,
      }),
      iris: physical({
        color: 0x4b2c18,
        roughness: 0.2,
        clearcoat: 0.6,
        clearcoatRoughness: 0.1,
        emissive: 0x1a0b04,
        emissiveIntensity: 0.3,
      }),
      pupil: new THREE.MeshBasicMaterial({ color: 0x020202 }),
      catchlight: new THREE.MeshBasicMaterial({ color: 0xfff8e5 }),
      terracotta: physical({
        color: 0x95715a,
        bumpMap: tex.stoneBump,
        bumpScale: 0.02,
        roughness: 0.77,
        metalness: 0.02,
      }),
      terracottaDark: physical({
        color: 0x644b3d,
        roughness: 0.83,
      }),
      lacquerSmall: physical({
        color: 0x2f0e0c,
        roughness: 0.4,
        clearcoat: 0.55,
        clearcoatRoughness: 0.24,
      }),
      ivory: physical({
        color: 0xd8ceb0,
        roughness: 0.46,
        clearcoat: 0.18,
      }),
      paper: new THREE.MeshStandardMaterial({
        color: 0xcf7c40,
        emissive: 0xff6e22,
        emissiveIntensity: 1.4,
        roughness: 0.76,
        side: THREE.DoubleSide,
      }),
      night: new THREE.MeshBasicMaterial({
        color: 0x081010,
        fog: false,
      }),
      portal: new THREE.MeshBasicMaterial({
        map: tex.portal,
        color: 0xffffff,
        toneMapped: false,
        fog: false,
      }),
      whitePlastic: physical({
        color: 0xe5d8bc,
        roughness: 0.39,
        metalness: 0,
        clearcoat: 0.84,
        clearcoatRoughness: 0.31,
        bumpMap: tex.plasticBump,
        bumpScale: 0.032,
        envMapIntensity: 1.3,
      }),
      creamPlastic: physical({
        color: 0xeacaa1,
        roughness: 0.4,
        clearcoat: 0.82,
        clearcoatRoughness: 0.32,
        bumpMap: tex.plasticBump,
        bumpScale: 0.03,
        envMapIntensity: 1.2,
      }),
      bluePlastic: physical({
        color: 0x4a89b8,
        roughness: 0.32,
        clearcoat: 1,
        clearcoatRoughness: 0.22,
        bumpMap: tex.plasticBump,
        bumpScale: 0.018,
        envMapIntensity: 1.3,
      }),
      redPlastic: physical({
        color: 0xc63d2c,
        roughness: 0.3,
        clearcoat: 1,
        clearcoatRoughness: 0.18,
        bumpMap: tex.plasticBump,
        bumpScale: 0.018,
        envMapIntensity: 1.25,
      }),
      yellowPlastic: physical({
        color: 0xe4ad27,
        roughness: 0.35,
        clearcoat: 1,
        clearcoatRoughness: 0.24,
        bumpMap: tex.plasticBump,
        bumpScale: 0.02,
        envMapIntensity: 1.2,
      }),
      pinkPlastic: physical({
        color: 0xd98a92,
        roughness: 0.32,
        clearcoat: 1,
        clearcoatRoughness: 0.2,
        bumpMap: tex.plasticBump,
        bumpScale: 0.018,
        envMapIntensity: 1.2,
      }),
      blackPlastic: physical({
        color: 0x232625,
        roughness: 0.42,
        clearcoat: 0.7,
        clearcoatRoughness: 0.35,
        bumpMap: tex.plasticBump,
        bumpScale: 0.02,
      }),
      rubber: physical({
        color: 0x141414,
        roughness: 0.72,
        metalness: 0.02,
        bumpMap: tex.plasticBump,
        bumpScale: 0.05,
      }),
      chrome: physical({
        color: 0xbfc6c3,
        metalness: 1,
        roughness: 0.13,
        envMapIntensity: 1.9,
      }),
      coin: physical({
        color: 0xb78a3b,
        metalness: 1,
        roughness: 0.27,
        envMapIntensity: 1.5,
      }),
      grime: new THREE.MeshBasicMaterial({
        map: tex.grime,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        side: THREE.DoubleSide,
      }),
      sticker: new THREE.MeshBasicMaterial({
        map: tex.sticker,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      }),
      stickerWorn: new THREE.MeshBasicMaterial({
        map: tex.stickerWorn,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      speaker: new THREE.MeshStandardMaterial({
        map: tex.speaker,
        roughness: 0.55,
      }),
    };
  }
}

function addObject(parent, geometry, material, options = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(options.x ?? 0, options.y ?? 0, options.z ?? 0);
  if (options.rotation) {
    mesh.rotation.set(options.rotation[0] ?? 0, options.rotation[1] ?? 0, options.rotation[2] ?? 0);
  }
  mesh.castShadow = Boolean(options.castShadow);
  mesh.receiveShadow = Boolean(options.receiveShadow);
  if (options.name) mesh.name = options.name;
  if (options.renderOrder !== undefined) mesh.renderOrder = options.renderOrder;
  parent.add(mesh);
  return mesh;
}

function addBox(parent, width, height, depth, material, options = {}) {
  return addObject(parent, new THREE.BoxGeometry(width, height, depth), material, options);
}

function addRoundedBox(parent, width, height, depth, radius, material, options = {}) {
  return addObject(
    parent,
    new RoundedBoxGeometry(width, height, depth, 3, Math.min(radius, Math.min(width, height, depth) * 0.45)),
    material,
    options,
  );
}

function addSphere(parent, radius, material, options = {}) {
  const geometry = new THREE.SphereGeometry(radius, options.segments || 24, options.rings || 16);
  const mesh = addObject(parent, geometry, material, options);
  if (options.scale) mesh.scale.set(...options.scale);
  return mesh;
}

function addCylinder(parent, radiusTop, radiusBottom, height, material, options = {}) {
  return addObject(
    parent,
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, options.segments || 32, options.heightSegments || 1, options.openEnded || false),
    material,
    options,
  );
}

function taperedTubeGeometry(points, radiusStart, radiusEnd, tubularSegments = 36, radialSegments = 8, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points, closed, "catmullrom", 0.35);
  const frames = curve.computeFrenetFrames(tubularSegments, closed);
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const vertex = new THREE.Vector3();
  const normal = new THREE.Vector3();
  for (let i = 0; i <= tubularSegments; i += 1) {
    const t = i / tubularSegments;
    const point = curve.getPointAt(t);
    const radius = lerp(radiusStart, radiusEnd, Math.pow(t, 0.86));
    for (let j = 0; j <= radialSegments; j += 1) {
      const angle = (j / radialSegments) * TAU;
      normal
        .copy(frames.normals[i])
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(frames.binormals[i], Math.sin(angle))
        .normalize();
      vertex.copy(point).addScaledVector(normal, radius);
      positions.push(vertex.x, vertex.y, vertex.z);
      normals.push(normal.x, normal.y, normal.z);
      uvs.push(t, j / radialSegments);
    }
  }
  for (let i = 0; i < tubularSegments; i += 1) {
    for (let j = 0; j < radialSegments; j += 1) {
      const a = (radialSegments + 1) * i + j;
      const b = a + radialSegments + 1;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

function addTaperedTube(parent, points, radiusStart, radiusEnd, material, options = {}) {
  const geometry = taperedTubeGeometry(
    points,
    radiusStart,
    radiusEnd,
    options.tubularSegments || 36,
    options.radialSegments || 8,
  );
  return addObject(parent, geometry, material, options);
}

function addCylinderBetween(parent, start, end, radius, material, options = {}) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const direction = b.clone().sub(a);
  const length = direction.length();
  const mesh = addCylinder(parent, radius, radius * (options.taper ?? 1), length, material, {
    ...options,
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    z: (a.z + b.z) / 2,
    segments: options.segments || 16,
  });
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return mesh;
}

function addGoldCloud(parent, x, y, z, scale, material, rotationY = 0) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = rotationY;
  group.scale.setScalar(scale);
  const curves = [
    [
      [-1.1, 0.15],
      [-0.92, 0.62],
      [-0.35, 0.66],
      [-0.12, 0.25],
    ],
    [
      [-0.13, 0.24],
      [0.1, 0.63],
      [0.73, 0.57],
      [0.86, 0.12],
    ],
    [
      [0.82, 0.09],
      [1.07, -0.18],
      [0.76, -0.42],
      [0.43, -0.2],
    ],
    [
      [0.4, -0.18],
      [0.2, -0.47],
      [-0.26, -0.46],
      [-0.42, -0.16],
    ],
    [
      [-0.45, -0.12],
      [-0.63, -0.48],
      [-1.07, -0.3],
      [-1.08, 0.14],
    ],
  ];
  curves.forEach((raw, index) => {
    const points = raw.map(([px, py]) => new THREE.Vector3(px, py, 0));
    const curve = new THREE.QuadraticBezierCurve3(...points);
    addObject(
      group,
      new THREE.TubeGeometry(curve, 20, index === 0 ? 0.035 : 0.026, 6, false),
      material,
      { castShadow: false },
    );
  });
  const spiral = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.18, -0.02, 0),
    new THREE.Vector3(0.3, 0.15, 0),
    new THREE.Vector3(0.07, 0.25, 0),
    new THREE.Vector3(-0.11, 0.11, 0),
    new THREE.Vector3(0.03, -0.03, 0),
  ]);
  addObject(group, new THREE.TubeGeometry(spiral, 24, 0.022, 6, false), material);
  parent.add(group);
  return group;
}

function createFlameTexture() {
  return makeCanvasTexture(128, 256, (context, width, height) => {
    context.clearRect(0, 0, width, height);
    const gradient = context.createRadialGradient(width * 0.5, height * 0.69, 2, width * 0.5, height * 0.68, width * 0.48);
    gradient.addColorStop(0, "rgba(255,247,195,0.98)");
    gradient.addColorStop(0.22, "rgba(255,196,76,0.9)");
    gradient.addColorStop(0.55, "rgba(239,76,24,0.54)");
    gradient.addColorStop(1, "rgba(174,31,6,0)");
    context.fillStyle = gradient;
    context.beginPath();
    context.moveTo(width * 0.5, 4);
    context.bezierCurveTo(width * 0.86, height * 0.34, width * 0.8, height * 0.77, width * 0.5, height * 0.97);
    context.bezierCurveTo(width * 0.2, height * 0.77, width * 0.14, height * 0.34, width * 0.5, 4);
    context.fill();
  });
}

function createContactShadowTexture() {
  return makeCanvasTexture(256, 256, (context, width, height) => {
    context.clearRect(0, 0, width, height);
    const gradient = context.createRadialGradient(width / 2, height / 2, 5, width / 2, height / 2, width / 2);
    gradient.addColorStop(0, "rgba(0,0,0,0.72)");
    gradient.addColorStop(0.46, "rgba(0,0,0,0.36)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
  });
}

function createPalace(atlas) {
  const group = new THREE.Group();
  group.name = "palace";
  const animated = {
    banners: [],
    lanterns: [],
    braziers: [],
    flames: [],
    dust: [],
  };
  const mats = atlas.materials;
  const tex = atlas.tex;
  const random = mulberry32(92811);

  const floor = addObject(
    group,
    new THREE.PlaneGeometry(38, 32, 2, 2),
    mats.stone,
    { x: 0, y: 0, z: 0, rotation: [-Math.PI / 2, 0, 0], receiveShadow: true, name: "black-stone-floor" },
  );
  floor.material.envMapIntensity = 1.2;

  const floorInset = new THREE.Group();
  group.add(floorInset);
  const borderMaterial = mats.gold;
  const floorBorderPoints = [
    [-14.2, 8.6],
    [14.2, 8.6],
    [14.2, -9.1],
    [-14.2, -9.1],
  ];
  for (let i = 0; i < 4; i += 1) {
    const a = floorBorderPoints[i];
    const b = floorBorderPoints[(i + 1) % 4];
    addBox(floorInset, Math.abs(b[0] - a[0]) || 0.035, 0.018, Math.abs(b[1] - a[1]) || 0.035, borderMaterial, {
      x: (a[0] + b[0]) / 2,
      y: 0.012,
      z: (a[1] + b[1]) / 2,
      castShadow: false,
      receiveShadow: false,
    });
  }
  for (let i = 0; i < 4; i += 1) {
    const inset = 0.36 + i * 0.11;
    const lengthX = 28.4 - inset * 2;
    const widthZ = 17.7 - inset * 2;
    addBox(floorInset, lengthX, 0.008, 0.015, mats.agedGold, {
      x: 0,
      y: 0.009,
      z: 8.6 - inset,
    });
    addBox(floorInset, lengthX, 0.008, 0.015, mats.agedGold, {
      x: 0,
      y: 0.009,
      z: -9.1 + inset,
    });
    addBox(floorInset, 0.015, 0.008, widthZ, mats.agedGold, {
      x: 14.2 - inset,
      y: 0.009,
      z: -0.25,
    });
    addBox(floorInset, 0.015, 0.008, widthZ, mats.agedGold, {
      x: -14.2 + inset,
      y: 0.009,
      z: -0.25,
    });
  }
  for (let i = -2; i <= 2; i += 1) {
    addGoldCloud(floorInset, i * 5.2, 0.019, 7.7, 0.8, mats.agedGold, 0);
  }

  const dais = new THREE.Group();
  dais.name = "imperial-dais";
  group.add(dais);
  const layerCount = 6;
  const layerHeight = 0.225;
  for (let layer = 0; layer < layerCount; layer += 1) {
    const width = 13.6 - layer * 0.58;
    const depth = 10.3 - layer * 0.48;
    const y = layerHeight * (layer + 0.5);
    addBox(dais, width, layerHeight, depth, mats.stone, {
      x: 0,
      y,
      z: -0.25,
      castShadow: layer === layerCount - 1,
      receiveShadow: true,
    });
    addBox(dais, width - 0.2, 0.026, 0.04, mats.agedGold, {
      x: 0,
      y: y + layerHeight * 0.42,
      z: -0.25 + depth * 0.5 + 0.01,
    });
    if (layer % 2 === 0) {
      addBox(dais, 0.04, 0.026, depth - 0.25, mats.agedGold, {
        x: width * 0.5 + 0.01,
        y: y + layerHeight * 0.42,
        z: -0.25,
      });
      addBox(dais, 0.04, 0.026, depth - 0.25, mats.agedGold, {
        x: -width * 0.5 - 0.01,
        y: y + layerHeight * 0.42,
        z: -0.25,
      });
    }
  }
  const daisTop = layerCount * layerHeight;
  addBox(dais, 8.1, 0.035, 4.9, mats.rug, {
    x: 0,
    y: daisTop + 0.02,
    z: 0.6,
    receiveShadow: true,
  });
  const rugTrim = 0.06;
  addBox(dais, 8.1, 0.025, rugTrim, mats.gold, { x: 0, y: daisTop + 0.045, z: 0.6 + 2.45 });
  addBox(dais, 8.1, 0.025, rugTrim, mats.gold, { x: 0, y: daisTop + 0.045, z: 0.6 - 2.45 });
  addBox(dais, rugTrim, 0.025, 4.9, mats.gold, { x: 4.05, y: daisTop + 0.045, z: 0.6 });
  addBox(dais, rugTrim, 0.025, 4.9, mats.gold, { x: -4.05, y: daisTop + 0.045, z: 0.6 });

  for (let i = -2; i <= 2; i += 1) {
    addGoldCloud(dais, i * 2.2, 0.64, 5.18, 0.38, mats.gold, 0);
  }
  addBox(dais, 15.8, 0.05, 1.8, mats.blackLacquer, {
    x: 0,
    y: 0.085,
    z: 5.3,
    receiveShadow: true,
  });

  const columns = [];
  const columnPositions = [];
  for (const z of [-6.4, 1.0, 8.4]) {
    for (const x of [-13.4, -7.0, 7.0, 13.4]) {
      columnPositions.push([x, z]);
    }
  }
  for (const [x, z] of columnPositions) {
    const column = new THREE.Group();
    column.position.set(x, 0, z);
    group.add(column);
    addBox(column, 1.45, 0.18, 1.45, mats.blackLacquer, {
      y: 0.09,
      castShadow: false,
      receiveShadow: true,
    });
    addCylinder(column, 0.74, 0.84, 0.72, mats.stone, {
      y: 0.52,
      castShadow: true,
      receiveShadow: true,
      segments: 32,
    });
    addCylinder(column, 0.52, 0.62, 9.55, mats.redLacquer, {
      y: 5.58,
      castShadow: true,
      receiveShadow: true,
      segments: 48,
      heightSegments: 8,
      name: "red-lacquer-column",
    });
    for (const bandY of [0.88, 2.3, 5.3, 8.5, 10.25]) {
      const ring = addObject(
        column,
        new THREE.TorusGeometry(0.575, 0.035, 7, 48),
        bandY === 5.3 ? mats.agedGold : mats.gold,
        { y: bandY, rotation: [Math.PI / 2, 0, 0] },
      );
      ring.receiveShadow = false;
    }
    for (let k = 0; k < 4; k += 1) {
      addGoldCloud(column, Math.sin((k / 4) * TAU) * 0.57, 6.65 + (k % 2) * 0.8, Math.cos((k / 4) * TAU) * 0.57, 0.18, mats.gold, (k / 4) * TAU);
    }
    addRoundedBox(column, 1.18, 0.24, 1.18, 0.05, mats.gold, {
      y: 10.43,
      castShadow: false,
    });
    addRoundedBox(column, 1.56, 0.3, 1.56, 0.04, mats.blackLacquer, {
      y: 10.67,
      castShadow: false,
    });
    addRoundedBox(column, 2.05, 0.16, 0.22, 0.025, mats.agedGold, {
      y: 10.9,
      castShadow: false,
    });
    addRoundedBox(column, 2.55, 0.13, 0.2, 0.025, mats.agedGold, {
      y: 11.09,
      castShadow: false,
    });
    addRoundedBox(column, 0.22, 0.16, 2.05, 0.025, mats.agedGold, {
      y: 10.9,
      castShadow: false,
    });
    addRoundedBox(column, 0.2, 0.13, 2.55, 0.025, mats.agedGold, {
      y: 11.09,
      castShadow: false,
    });
    columns.push(column);
  }

  const beamY = 11.45;
  for (const z of [-6.4, 1.0, 8.4]) {
    addBox(group, 30.6, 0.48, 0.48, mats.blackLacquer, {
      x: 0,
      y: beamY,
      z,
      castShadow: false,
    });
    addBox(group, 30.7, 0.055, 0.52, mats.gold, { x: 0, y: beamY + 0.22, z });
    for (let x = -13.4; x <= 13.4; x += 3.35) {
      addBox(group, 0.16, 0.055, 0.54, mats.agedGold, { x, y: beamY - 0.18, z });
    }
  }
  for (const x of [-13.4, -7.0, 7.0, 13.4]) {
    addBox(group, 0.48, 0.5, 28.6, mats.blackLacquer, {
      x,
      y: 11.83,
      z: 0.15,
      castShadow: false,
    });
  }
  for (const z of [-12.4, 11.5]) {
    addBox(group, 35, 0.66, 0.6, mats.blackLacquer, {
      x: 0,
      y: 12.25,
      z,
      castShadow: false,
    });
  }

  addBox(group, 38, 0.35, 32, mats.blackLacquer, {
    x: 0,
    y: 13.5,
    z: 0,
    castShadow: false,
  });
  const cofferGroup = new THREE.Group();
  group.add(cofferGroup);
  const cofferWidth = 3.6;
  const cofferDepth = 3.7;
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const panel = addObject(
        cofferGroup,
        new THREE.PlaneGeometry(cofferWidth * 0.86, cofferDepth * 0.86),
        mats.coffer,
        {
          x: (col - 3.5) * cofferWidth,
          y: 13.25,
          z: (row - 2) * cofferDepth + 0.15,
          rotation: [Math.PI / 2, 0, 0],
        },
      );
      panel.receiveShadow = true;
    }
  }
  for (let col = 0; col <= 8; col += 1) {
    addBox(cofferGroup, 0.16, 0.28, 21.4, mats.blackLacquer, {
      x: (col - 4) * cofferWidth + 1.8,
      y: 13.06,
      z: 0.15,
    });
  }
  for (let row = 0; row <= 5; row += 1) {
    addBox(cofferGroup, 31.1, 0.28, 0.16, mats.blackLacquer, {
      x: 0,
      y: 13.06,
      z: (row - 2.5) * cofferDepth + 0.15,
    });
  }
  const studGeometry = new THREE.TorusGeometry(0.11, 0.028, 6, 18);
  const studs = new THREE.InstancedMesh(studGeometry, mats.gold, 40);
  const studMatrix = new THREE.Matrix4();
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      studMatrix.makeRotationX(Math.PI / 2);
      studMatrix.setPosition((col - 3.5) * cofferWidth, 13.08, (row - 2) * cofferDepth + 0.15);
      studs.setMatrixAt(row * 8 + col, studMatrix);
    }
  }
  studs.instanceMatrix.needsUpdate = true;
  studs.castShadow = false;
  cofferGroup.add(studs);

  const backWall = new THREE.Group();
  group.add(backWall);
  addBox(backWall, 36, 13.4, 0.6, mats.blackLacquer, {
    x: 0,
    y: 6.7,
    z: -13.25,
    receiveShadow: true,
  });
  for (let i = 0; i < 5; i += 1) {
    addBox(backWall, 6.2, 11.4, 0.16, mats.wallPanel, {
      x: -13 + i * 6.5,
      y: 6.25,
      z: -12.9,
      receiveShadow: true,
    });
  }

  const portal = new THREE.Group();
  portal.position.set(0, 6.85, -12.82);
  backWall.add(portal);
  addObject(portal, new THREE.CircleGeometry(4.18, 96), mats.portal, { z: 0.09 });
  addObject(
    portal,
    new THREE.CircleGeometry(5.8, 64),
    new THREE.MeshBasicMaterial({
      map: tex.glowCold,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    }),
    { z: 0.03, renderOrder: 2 },
  );
  addObject(portal, new THREE.TorusGeometry(4.23, 0.14, 12, 96), mats.gold, { z: 0.14 });
  addObject(portal, new THREE.TorusGeometry(4.47, 0.045, 8, 96), mats.agedGold, { z: 0.1 });
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * TAU;
    const x = Math.cos(angle) * 4.35;
    const y = Math.sin(angle) * 4.35;
    addSphere(portal, 0.055, mats.jade, {
      x,
      y,
      z: 0.24,
      segments: 14,
      rings: 10,
    });
  }
  for (let i = 0; i < 5; i += 1) {
    addGoldCloud(portal, (i - 2) * 1.3, 4.55 + Math.abs(i - 2) * 0.11, 0.28, 0.32, mats.gold, 0);
  }

  const plaqueMaterial = mats.blackLacquer;
  addRoundedBox(backWall, 5.2, 1.42, 0.18, 0.03, plaqueMaterial, {
    x: 0,
    y: 11.35,
    z: -12.6,
  });
  const plaqueText = new THREE.MeshBasicMaterial({
    map: makeTextTexture(["咸陽宮"], {
      width: 1024,
      height: 256,
      color: "#dfbe72",
      glow: "rgba(225,177,91,0.28)",
      text: { font: '400 145px "Kaiti SC", "STKaiti", serif' },
    }),
    transparent: true,
    toneMapped: false,
  });
  addObject(backWall, new THREE.PlaneGeometry(4.85, 1.18), plaqueText, {
    x: 0,
    y: 11.35,
    z: -12.49,
  });
  for (const x of [-2.55, 2.55]) {
    for (const y of [10.72, 11.98]) {
      addSphere(backWall, 0.075, mats.gold, { x, y, z: -12.49, segments: 12, rings: 8 });
    }
  }

  for (const side of [-1, 1]) {
    const screenX = side * 8.4;
    addRoundedBox(backWall, 7.0, 8.4, 0.18, 0.03, mats.blackLacquer, {
      x: screenX,
      y: 5.9,
      z: -12.79,
    });
    addObject(backWall, new THREE.PlaneGeometry(6.64, 8.0), mats.dragonScreen, {
      x: screenX,
      y: 5.9,
      z: -12.68,
    });
    addBox(backWall, 7.25, 0.1, 0.23, mats.gold, { x: screenX, y: 10.13, z: -12.67 });
    addBox(backWall, 7.25, 0.1, 0.23, mats.gold, { x: screenX, y: 1.67, z: -12.67 });
  }

  for (const x of [-5.65, 5.65]) {
    const banner = new THREE.Group();
    banner.position.set(x, 9.8, -12.3);
    backWall.add(banner);
    addCylinder(banner, 0.045, 0.045, 2.3, mats.gold, {
      rotation: [0, 0, Math.PI / 2],
      segments: 16,
    });
    for (const end of [-1.18, 1.18]) {
      addSphere(banner, 0.095, mats.jade, { x: end, segments: 14, rings: 10 });
    }
    const geometry = new THREE.PlaneGeometry(1.62, 6.6, 12, 28);
    const cloth = addObject(banner, geometry, mats.silk, {
      y: -3.36,
      z: 0.02,
      castShadow: false,
    });
    cloth.userData.basePositions = Float32Array.from(geometry.attributes.position.array);
    animated.banners.push(cloth);
    for (let i = 0; i < 3; i += 1) {
      addTaperedTube(
        banner,
        [
          new THREE.Vector3((i - 1) * 0.26, -6.68, 0.08),
          new THREE.Vector3((i - 1) * 0.3, -7.05, 0.07),
          new THREE.Vector3((i - 1) * 0.24, -7.46, 0.03),
        ],
        0.014,
        0.004,
        i === 1 ? mats.gold : mats.agedGold,
        { tubularSegments: 16, radialSegments: 5 },
      );
    }
  }

  const sideWindowTexture = makeCanvasTexture(
    512,
    1024,
    (context, width, height) => {
      const gradient = context.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "rgba(118,180,165,0.7)");
      gradient.addColorStop(0.5, "rgba(45,92,87,0.52)");
      gradient.addColorStop(1, "rgba(15,40,38,0.8)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
      context.globalAlpha = 0.2;
      context.fillStyle = "#d6eadd";
      context.beginPath();
      context.arc(width * 0.66, height * 0.23, width * 0.12, 0, TAU);
      context.fill();
      context.globalAlpha = 1;
      context.strokeStyle = "rgba(10,14,13,0.94)";
      context.lineWidth = 16;
      drawLattice(context, width, height, "rgba(8,13,12,0.94)");
      context.strokeStyle = "rgba(214,181,105,0.25)";
      context.lineWidth = 4;
      context.strokeRect(12, 12, width - 24, height - 24);
    },
    { repeat: [1, 1] },
  );
  const windowMaterial = new THREE.MeshBasicMaterial({
    map: sideWindowTexture,
    toneMapped: false,
  });
  for (const side of [-1, 1]) {
    for (const z of [-7.6, -0.2, 7.2]) {
      const windowGroup = new THREE.Group();
      windowGroup.position.set(side * 16.75, 5.15, z);
      windowGroup.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      group.add(windowGroup);
      addBox(windowGroup, 4.2, 8.3, 0.34, mats.blackLacquer, {
        z: 0,
        receiveShadow: true,
      });
      addObject(windowGroup, new THREE.PlaneGeometry(3.65, 7.72), windowMaterial, {
        z: side < 0 ? 0.18 : -0.18,
      });
      addBox(windowGroup, 4.6, 0.24, 0.45, mats.gold, { y: 4.17, z: 0.03 });
      addBox(windowGroup, 4.6, 0.24, 0.45, mats.gold, { y: -4.17, z: 0.03 });
      addBox(windowGroup, 0.23, 8.5, 0.44, mats.gold, { x: 2.22, z: 0.03 });
      addBox(windowGroup, 0.23, 8.5, 0.44, mats.gold, { x: -2.22, z: 0.03 });
    }
    addBox(group, 0.5, 13.2, 30, mats.blackLacquer, {
      x: side * 17.3,
      y: 6.6,
      z: 0,
      receiveShadow: true,
    });
    for (let i = 0; i < 5; i += 1) {
      addBox(group, 0.18, 11.8, 0.22, mats.redLacquer, {
        x: side * 17.02,
        y: 6.2,
        z: -11 + i * 5.6,
      });
    }
  }

  function makeLantern(x, y, z, scale = 1) {
    const lantern = new THREE.Group();
    lantern.position.set(x, y, z);
    lantern.scale.setScalar(scale);
    group.add(lantern);
    addCylinder(lantern, 0.018, 0.018, 1.5, mats.agedGold, { y: 1.05, segments: 8 });
    addSphere(lantern, 0.29, mats.gold, { y: 0.48, scale: [1.4, 0.35, 1.4], segments: 24, rings: 12 });
    const lanternMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xd75f2c,
      emissive: 0xff4e16,
      emissiveIntensity: 1.65,
      roughness: 0.52,
      clearcoat: 0.16,
      transparent: true,
      opacity: 0.94,
    });
    const shade = addSphere(lantern, 0.52, lanternMaterial, {
      y: 0,
      scale: [1, 1.38, 1],
      segments: 32,
      rings: 20,
    });
    for (let i = 0; i < 4; i += 1) {
      addObject(
        lantern,
        new THREE.TorusGeometry(0.44 + i * 0.045, 0.009, 5, 32),
        mats.gold,
        { y: -0.45 + i * 0.3, rotation: [Math.PI / 2, 0, 0] },
      );
    }
    addSphere(lantern, 0.29, mats.gold, { y: -0.48, scale: [1.25, 0.28, 1.25], segments: 20, rings: 10 });
    for (let i = 0; i < 5; i += 1) {
      addTaperedTube(
        lantern,
        [
          new THREE.Vector3((i - 2) * 0.06, -0.7, 0),
          new THREE.Vector3((i - 2) * 0.085, -1.02, 0.01),
          new THREE.Vector3((i - 2) * 0.06, -1.34, 0),
        ],
        0.012,
        0.003,
        i === 2 ? mats.gold : mats.redPlastic,
        { tubularSegments: 16, radialSegments: 5 },
      );
    }
    const light = new THREE.PointLight(0xff5a2d, 6.5, 8, 2);
    light.position.y = -0.05;
    lantern.add(light);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: tex.glowRed,
        color: 0xff7b4a,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    glow.scale.set(3.1, 3.1, 1);
    lantern.add(glow);
    animated.lanterns.push({ group: lantern, shade, material: lanternMaterial, light, glow, phase: random() * TAU });
    return lantern;
  }
  makeLantern(-8.4, 8.2, 6.5, 0.92);
  makeLantern(8.4, 8.2, 6.5, 0.92);
  makeLantern(-8.4, 8.6, -3.8, 0.82);
  makeLantern(8.4, 8.6, -3.8, 0.82);

  function makeBrazier(x, z) {
    const brazier = new THREE.Group();
    brazier.position.set(x, daisTop, z);
    group.add(brazier);
    addCylinder(brazier, 0.8, 0.95, 0.18, mats.stone, { y: 0.09, segments: 32 });
    const legPoints = [
      [
        [-0.58, 0.1, 0.2],
        [-0.73, 0.54, 0.28],
        [-0.48, 0.98, 0.1],
      ],
      [
        [0.58, 0.1, 0.2],
        [0.73, 0.54, 0.28],
        [0.48, 0.98, 0.1],
      ],
      [
        [0, 0.1, -0.58],
        [0, 0.57, -0.72],
        [0, 0.98, -0.46],
      ],
    ];
    legPoints.forEach((raw) => {
      addTaperedTube(
        brazier,
        raw.map((point) => new THREE.Vector3(...point)),
        0.07,
        0.11,
        mats.bronze,
        { tubularSegments: 18, radialSegments: 8 },
      );
    });
    const bowlProfile = [];
    for (let i = 0; i <= 18; i += 1) {
      const t = i / 18;
      bowlProfile.push(new THREE.Vector2(0.3 + t * 0.66 + Math.sin(t * Math.PI) * 0.08, 1.0 + t * 0.15 + Math.sin(t * Math.PI) * 0.46));
    }
    const bowl = new THREE.LatheGeometry(bowlProfile, 40);
    addObject(brazier, bowl, mats.bronze, { y: 0.07, castShadow: true });
    addObject(brazier, new THREE.TorusGeometry(1.02, 0.075, 10, 48), mats.agedGold, {
      y: 1.26,
      rotation: [Math.PI / 2, 0, 0],
    });
    for (const side of [-1, 1]) {
      addObject(
        brazier,
        new THREE.TorusGeometry(0.22, 0.035, 7, 24, Math.PI),
        mats.bronze,
        { x: side * 1.13, y: 1.08, rotation: [0, Math.PI / 2, side < 0 ? 0.1 : -0.1] },
      );
    }
    const flameMaterial = new THREE.SpriteMaterial({
      map: createFlameTexture(),
      color: 0xffb250,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const flameGroup = new THREE.Group();
    flameGroup.position.y = 1.28;
    brazier.add(flameGroup);
    for (let i = 0; i < 6; i += 1) {
      const flame = new THREE.Sprite(flameMaterial.clone());
      flame.position.set((random() - 0.5) * 0.35, 0.2 + random() * 0.11, (random() - 0.5) * 0.25);
      flame.scale.set(0.42 + random() * 0.22, 0.8 + random() * 0.5, 1);
      flame.userData = {
        phase: random() * TAU,
        speed: 0.7 + random() * 0.8,
        baseScale: flame.scale.clone(),
      };
      flameGroup.add(flame);
      animated.flames.push(flame);
    }
    const fireLight = new THREE.PointLight(0xff6c2e, 16, 10, 2);
    fireLight.position.y = 1.85;
    fireLight.castShadow = false;
    brazier.add(fireLight);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: tex.glowWarm,
        color: 0xffb15a,
        transparent: true,
        opacity: 0.27,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    glow.position.y = 1.8;
    glow.scale.set(4.4, 4.4, 1);
    brazier.add(glow);
    animated.braziers.push({ group: brazier, light: fireLight, glow, phase: random() * TAU });
    return brazier;
  }
  makeBrazier(-4.35, 3.0);
  makeBrazier(4.35, 3.0);

  function createGuardModel(type = 0) {
    const guard = new THREE.Group();
    addBox(guard, 1.5, 0.28, 1.15, mats.stone, { y: 0.14, receiveShadow: true });
    addBox(guard, 1.22, 0.12, 0.92, mats.blackLacquer, { y: 0.34 });
    for (const side of [-1, 1]) {
      addCylinderBetween(guard, [side * 0.22, 0.4, 0], [side * 0.24, 1.25, 0.03], 0.12, mats.terracottaDark, {
        segments: 12,
        taper: 1.15,
      });
      addRoundedBox(guard, 0.32, 0.18, 0.52, 0.07, mats.terracottaDark, {
        x: side * 0.24,
        y: 0.46,
        z: 0.11,
      });
    }
    addCylinder(guard, 0.53, 0.64, 0.9, mats.terracotta, {
      y: 1.5,
      openEnded: true,
      segments: 20,
      heightSegments: 2,
    });
    for (let i = 0; i < 6; i += 1) {
      addBox(guard, 0.78 - i * 0.045, 0.13, 0.44 + i * 0.02, mats.terracotta, {
        y: 1.2 + i * 0.17,
        z: 0.02,
      });
      addBox(guard, 0.83 - i * 0.045, 0.026, 0.48 + i * 0.02, mats.terracottaDark, {
        y: 1.25 + i * 0.17,
        z: 0.025,
      });
    }
    addRoundedBox(guard, 0.96, 0.62, 0.55, 0.13, mats.terracotta, { y: 2.25, z: 0 });
    addRoundedBox(guard, 1.2, 0.18, 0.62, 0.07, mats.terracottaDark, { y: 2.5, z: 0 });
    for (const side of [-1, 1]) {
      addRoundedBox(guard, 0.52, 0.18, 0.62, 0.08, mats.terracotta, {
        x: side * 0.57,
        y: 2.51,
        z: 0,
        rotation: [0, 0, side * -0.15],
      });
      addRoundedBox(guard, 0.33, 0.18, 0.5, 0.06, mats.terracottaDark, {
        x: side * 0.74,
        y: 2.43,
        z: 0,
        rotation: [0, 0, side * -0.1],
      });
    }
    addCylinder(guard, 0.13, 0.15, 0.24, mats.terracotta, { y: 2.66, segments: 16 });
    addSphere(guard, 0.24, mats.terracotta, {
      y: 2.95,
      z: 0.02,
      scale: [0.84, 1.08, 0.86],
      segments: 24,
      rings: 18,
    });
    addSphere(guard, 0.245, mats.terracottaDark, {
      y: 3.15,
      z: -0.02,
      scale: [0.9, 0.65, 0.9],
      segments: 20,
      rings: 14,
    });
    addCylinder(guard, 0.14, 0.2, 0.22, mats.terracotta, { y: 3.36, segments: 16 });
    addSphere(guard, 0.105, mats.terracotta, { y: 3.54, scale: [0.86, 1.32, 0.86], segments: 16, rings: 12 });
    addBox(guard, 0.16, 0.035, 0.02, mats.lacquerSmall, { y: 3.0, z: 0.222 });
    for (const side of [-1, 1]) {
      addSphere(guard, 0.018, mats.lacquerSmall, {
        x: side * 0.07,
        y: 3.02,
        z: 0.226,
        segments: 8,
        rings: 6,
      });
      addBox(guard, 0.07, 0.012, 0.014, mats.lacquerSmall, {
        x: side * 0.08,
        y: 3.06,
        z: 0.225,
        rotation: [0, 0, side * 0.22],
      });
    }
    addBox(guard, 0.12, 0.03, 0.02, mats.lacquerSmall, { y: 2.88, z: 0.223 });
    const armLeft = new THREE.Group();
    armLeft.position.set(-0.53, 2.3, 0);
    guard.add(armLeft);
    addCylinderBetween(armLeft, [0, 0, 0], [-0.18, -0.55, 0.22], 0.105, mats.terracotta, { segments: 12 });
    addCylinderBetween(armLeft, [-0.18, -0.55, 0.22], [-0.05, -0.95, 0.55], 0.085, mats.terracotta, { segments: 12 });
    addSphere(armLeft, 0.09, mats.terracotta, { x: -0.05, y: -0.98, z: 0.59, segments: 12, rings: 8 });
    addCylinderBetween(armLeft, [-0.06, -0.99, 0.58], [-0.09, -1.72, 0.65], 0.025, mats.agedGold, { segments: 8 });
    addRoundedBox(armLeft, 0.07, 0.06, 0.36, 0.012, mats.agedGold, { x: -0.08, y: -2.4, z: 0.65 });
    const armRight = new THREE.Group();
    armRight.position.set(0.53, 2.3, 0);
    guard.add(armRight);
    addCylinderBetween(armRight, [0, 0, 0], [0.18, -0.48, 0.08], 0.105, mats.terracotta, { segments: 12 });
    addCylinderBetween(armRight, [0.18, -0.48, 0.08], [0.2, -0.86, 0.22], 0.085, mats.terracotta, { segments: 12 });
    addSphere(armRight, 0.09, mats.terracotta, { x: 0.2, y: -0.89, z: 0.24, segments: 12, rings: 8 });
    if (type === 0) {
      addRoundedBox(guard, 0.1, 0.08, 1.7, 0.02, mats.agedGold, {
        x: 0.44,
        y: 1.96,
        z: 0.97,
        rotation: [0.35, 0, 0],
      });
    } else {
      addCylinderBetween(guard, [0, 0.4, -0.8], [0, 3.7, -0.8], 0.025, mats.agedGold, { segments: 8 });
      addCylinder(guard, 0.01, 0.075, 0.34, mats.agedGold, {
        y: 3.85,
        z: -0.8,
        segments: 8,
      });
    }
    guard.scale.setScalar(0.95);
    return guard;
  }
  const guardTemplateA = createGuardModel(0);
  const guardTemplateB = createGuardModel(1);
  const guardPlacements = [
    [-10.8, 4.4, 0.38, 1],
    [10.8, 4.4, -0.38, 1],
    [-12.2, -3.2, 0.32, 1],
    [12.2, -3.2, -0.32, 1],
  ];
  guardPlacements.forEach(([x, z, rotation, scale], index) => {
    const template = index % 2 === 0 ? guardTemplateA : guardTemplateB;
    const guard = template.clone(true);
    guard.position.set(x, 0.45, z);
    guard.rotation.y = Math.PI / 2 + rotation;
    guard.scale.multiplyScalar(scale);
    group.add(guard);
  });

  function createCrane(x, z, mirror = 1) {
    const crane = new THREE.Group();
    crane.position.set(x, daisTop + 0.08, z);
    crane.rotation.y = mirror < 0 ? -0.3 : 0.3;
    group.add(crane);
    addCylinder(crane, 0.56, 0.66, 0.14, mats.stone, { y: 0.07, segments: 32 });
    addSphere(crane, 0.46, mats.bronze, { y: 1.2, scale: [1, 0.72, 1.6], segments: 32, rings: 20 });
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.bezierCurveTo(0.1, 0.42, 0.75, 0.65, 1.06, 0.18);
    wingShape.bezierCurveTo(1.25, -0.06, 0.78, -0.45, 0.24, -0.26);
    wingShape.bezierCurveTo(0.08, -0.18, 0.02, -0.06, 0, 0);
    const wingGeometry = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.018,
      bevelThickness: 0.012,
    });
    for (const side of [-1, 1]) {
      addObject(crane, wingGeometry, mats.bronze, {
        x: side * 0.28,
        y: 1.42,
        z: -0.05,
        rotation: [0.05, side * Math.PI * 0.32, side * 0.38],
      });
    }
    addTaperedTube(
      crane,
      [
        new THREE.Vector3(0.12, 1.34, 0.35),
        new THREE.Vector3(0.28, 2.05, 0.55),
        new THREE.Vector3(0.19, 2.65, 0.5),
        new THREE.Vector3(0.06, 2.98, 0.62),
      ],
      0.11,
      0.07,
      mats.bronze,
      { tubularSegments: 32, radialSegments: 10 },
    );
    addSphere(crane, 0.14, mats.bronze, { x: 0.06, y: 3.02, z: 0.66, scale: [0.8, 0.8, 1.2], segments: 16, rings: 12 });
    addObject(crane, new THREE.ConeGeometry(0.055, 0.3, 10), mats.agedGold, {
      x: 0.04,
      y: 3.0,
      z: 0.91,
      rotation: [Math.PI / 2, 0, 0],
    });
    addSphere(crane, 0.014, mats.lacquerSmall, { x: 0.04, y: 3.07, z: 0.73, segments: 8, rings: 6 });
    for (const side of [-1, 1]) {
      addCylinderBetween(crane, [side * 0.18, 0.9, 0.15], [side * 0.22, 0.14, 0.58], 0.025, mats.agedGold, { segments: 8 });
      addCylinderBetween(crane, [side * 0.22, 0.14, 0.58], [side * 0.28, 0.03, 0.82], 0.02, mats.agedGold, { segments: 8 });
    }
    addTaperedTube(
      crane,
      [
        new THREE.Vector3(-0.36, 1.22, -0.4),
        new THREE.Vector3(-0.65, 1.02, -0.85),
        new THREE.Vector3(-0.48, 1.37, -1.22),
      ],
      0.07,
      0.015,
      mats.bronze,
      { tubularSegments: 20, radialSegments: 8 },
    );
    return crane;
  }
  createCrane(-3.0, -5.1, 1);
  createCrane(3.0, -5.1, -1);

  const dustCount = 900;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    dustPositions[i * 3] = (random() - 0.5) * 31;
    dustPositions[i * 3 + 1] = 0.4 + random() * 12.2;
    dustPositions[i * 3 + 2] = -12 + random() * 23;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = new THREE.PointsMaterial({
    map: tex.glowWarm,
    color: 0xf5d9a7,
    size: 0.052,
    transparent: true,
    opacity: 0.38,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
    alphaTest: 0.01,
  });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  dust.renderOrder = 3;
  group.add(dust);
  animated.dust.push({ object: dust, phase: 0 });

  const hazeMaterial = new THREE.SpriteMaterial({
    map: tex.glowCold,
    color: 0x9cbeb0,
    transparent: true,
    opacity: 0.11,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true,
  });
  for (let i = 0; i < 6; i += 1) {
    const haze = new THREE.Sprite(hazeMaterial.clone());
    haze.scale.set(7 + random() * 5, 2.4 + random() * 2.6, 1);
    haze.position.set((random() - 0.5) * 20, 0.7 + random() * 2.3, -9 + random() * 16);
    haze.material.opacity = 0.045 + random() * 0.05;
    haze.userData = { baseX: haze.position.x, phase: random() * TAU, speed: 0.02 + random() * 0.04 };
    group.add(haze);
    animated.dust.push({ object: haze, phase: random() * TAU });
  }

  const shaftMaterial = new THREE.MeshBasicMaterial({
    color: 0x9dc6ba,
    transparent: true,
    opacity: 0.022,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  for (const side of [-1, 1]) {
    const shaft = addObject(group, new THREE.ConeGeometry(3.8, 20, 32, 1, true), shaftMaterial.clone(), {
      x: side * 13.8,
      y: 5.2,
      z: -0.6,
      rotation: [0, 0, side * 0.42],
      renderOrder: 1,
    });
    shaft.rotation.z = side * 0.48;
    shaft.rotation.x = -0.08;
  }

  const coinGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.018, 18);
  const coins = new THREE.InstancedMesh(coinGeometry, mats.coin, 86);
  const coinMatrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const euler = new THREE.Euler();
  for (let i = 0; i < 86; i += 1) {
    const radius = 1.6 + random() * 5.2;
    const angle = random() * TAU;
    const x = Math.cos(angle) * radius * 0.9;
    const z = -0.1 + Math.sin(angle) * radius;
    euler.set(Math.PI / 2 + (random() - 0.5) * 0.15, 0, random() * TAU);
    quaternion.setFromEuler(euler);
    coinMatrix.compose(
      new THREE.Vector3(x, 0.014, z),
      quaternion,
      new THREE.Vector3(0.72 + random() * 0.35, 1, 0.72 + random() * 0.35),
    );
    coins.setMatrixAt(i, coinMatrix);
  }
  coins.instanceMatrix.needsUpdate = true;
  coins.receiveShadow = true;
  group.add(coins);

  return { group, animated, daisTop };
}

function createSheepRide(atlas, daisTop) {
  const mats = atlas.materials;
  const tex = atlas.tex;
  const random = mulberry32(74821);
  const tilt = new THREE.Group();
  tilt.name = "sheep-ride-tilt-root";
  tilt.position.set(0, daisTop + 0.015, 0.45);
  const root = new THREE.Group();
  root.name = "xiyangyang-plastic-ride";
  root.position.y = 1.16;
  tilt.add(root);
  const animated = {
    wheelGroups: [],
    bulbs: [],
    lightHeads: [],
    head: null,
    body: null,
    ears: [],
    ribbon: null,
    sign: null,
  };

  addBox(root, 1.22, 0.17, 2.55, mats.blackPlastic, {
    y: -0.52,
    z: -0.1,
    castShadow: true,
  });
  addBox(root, 1.85, 0.12, 0.18, mats.bluePlastic, {
    y: -0.7,
    z: 1.15,
  });
  addBox(root, 1.85, 0.12, 0.18, mats.bluePlastic, {
    y: -0.7,
    z: -1.26,
  });
  for (const x of [-0.55, 0.55]) {
    addCylinder(root, 0.055, 0.055, 2.4, mats.chrome, {
      x,
      y: -0.53,
      z: -0.18,
      rotation: [Math.PI / 2, 0, 0],
      segments: 12,
    });
  }

  const wheelPositions = [
    [-0.94, -0.72, 1.02],
    [0.94, -0.72, 1.02],
    [-0.94, -0.72, -1.15],
    [0.94, -0.72, -1.15],
  ];
  wheelPositions.forEach(([x, y, z], index) => {
    const wheel = new THREE.Group();
    wheel.position.set(x, y, z);
    root.add(wheel);
    addObject(wheel, new THREE.TorusGeometry(0.39, 0.145, 18, 40), mats.rubber, {
      rotation: [0, Math.PI / 2, 0],
      castShadow: true,
    });
    addCylinder(wheel, 0.18, 0.18, 0.22, mats.chrome, {
      rotation: [0, 0, Math.PI / 2],
      segments: 24,
    });
    addCylinder(wheel, 0.09, 0.09, 0.26, mats.redPlastic, {
      rotation: [0, 0, Math.PI / 2],
      segments: 16,
    });
    for (let spoke = 0; spoke < 5; spoke += 1) {
      const angle = (spoke / 5) * TAU;
      addRoundedBox(wheel, 0.075, 0.26, 0.035, 0.015, mats.chrome, {
        x: 0.12,
        y: Math.sin(angle) * 0.19,
        z: Math.cos(angle) * 0.19,
        rotation: [angle, 0, 0],
      });
    }
    for (let tread = 0; tread < 10; tread += 1) {
      const angle = (tread / 10) * TAU;
      addRoundedBox(wheel, 0.28, 0.06, 0.09, 0.02, mats.blackPlastic, {
        x: 0,
        y: Math.sin(angle) * 0.47,
        z: Math.cos(angle) * 0.47,
        rotation: [angle, 0, 0],
      });
    }
    const fender = addObject(
      root,
      new THREE.TorusGeometry(0.5, 0.055, 8, 28, Math.PI * 1.05),
      index < 2 ? mats.bluePlastic : mats.yellowPlastic,
      {
        x,
        y: y + 0.05,
        z,
        rotation: [0, Math.PI / 2, Math.PI * 0.97],
      },
    );
    fender.castShadow = true;
    animated.wheelGroups.push(wheel);
  });

  const body = new THREE.Group();
  body.name = "molded-sheep-body";
  root.add(body);
  animated.body = body;
  addSphere(body, 1.0, mats.whitePlastic, {
    y: 0.46,
    z: -0.12,
    scale: [1.18, 0.9, 1.38],
    segments: 48,
    rings: 32,
    castShadow: true,
    receiveShadow: true,
  });
  const woolPuffs = [
    [-0.88, 0.8, -1.1, 0.43],
    [0.82, 0.78, -1.13, 0.4],
    [-0.98, 0.76, -0.55, 0.38],
    [0.97, 0.82, -0.53, 0.39],
    [-1.02, 0.7, 0.1, 0.35],
    [1.03, 0.73, 0.14, 0.36],
    [-0.86, 0.84, 0.8, 0.32],
    [0.86, 0.86, 0.76, 0.33],
    [-0.42, 1.08, -1.28, 0.4],
    [0.32, 1.1, -1.3, 0.37],
    [0, 1.03, 1.14, 0.33],
    [-0.52, 0.98, 0.98, 0.29],
    [0.52, 0.98, 0.99, 0.3],
    [-0.72, 0.65, -1.34, 0.36],
    [0.75, 0.64, -1.34, 0.35],
    [0, 0.85, -1.47, 0.39],
  ];
  woolPuffs.forEach(([x, y, z, size], index) => {
    const puff = addSphere(body, size, mats.whitePlastic, {
      x,
      y,
      z,
      segments: 28,
      rings: 20,
      castShadow: true,
    });
    puff.userData.baseScale = puff.scale.clone();
    puff.userData.woolPhase = index * 0.7 + random();
  });
  addTaperedTube(
    body,
    [
      new THREE.Vector3(-0.98, 0.5, -1.23),
      new THREE.Vector3(-0.87, 0.26, -1.34),
      new THREE.Vector3(-0.6, 0.15, -1.42),
    ],
    0.22,
    0.06,
    mats.creamPlastic,
    { tubularSegments: 18, radialSegments: 10 },
  );
  addTaperedTube(
    body,
    [
      new THREE.Vector3(0.98, 0.5, -1.23),
      new THREE.Vector3(0.87, 0.26, -1.34),
      new THREE.Vector3(0.6, 0.15, -1.42),
    ],
    0.22,
    0.06,
    mats.creamPlastic,
    { tubularSegments: 18, radialSegments: 10 },
  );

  addRoundedBox(body, 1.22, 0.21, 1.2, 0.12, mats.yellowPlastic, {
    y: 0.99,
    z: -0.35,
    castShadow: true,
  });
  addRoundedBox(body, 1.18, 0.08, 1.14, 0.035, mats.bluePlastic, {
    y: 1.11,
    z: -0.35,
  });
  addRoundedBox(body, 1.22, 0.36, 0.22, 0.1, mats.bluePlastic, {
    y: 1.22,
    z: -0.99,
    rotation: [-0.19, 0, 0],
    castShadow: true,
  });
  for (let i = 0; i < 5; i += 1) {
    addSphere(body, 0.14, mats.whitePlastic, {
      x: (i - 2) * 0.23,
      y: 1.43 + Math.abs(i - 2) * -0.025,
      z: -1.03,
      scale: [1, 0.9, 0.75],
      segments: 16,
      rings: 12,
    });
  }

  for (const side of [-1, 1]) {
    const footrest = new THREE.Group();
    footrest.position.set(side * 0.78, 0.52, 0.5);
    root.add(footrest);
    addCylinder(footrest, 0.04, 0.04, 0.68, mats.chrome, {
      rotation: [0.35, 0, side * 0.35],
      segments: 10,
    });
    addRoundedBox(footrest, 0.42, 0.08, 0.18, 0.035, mats.redPlastic, {
      x: side * 0.09,
      y: -0.29,
      z: 0.08,
      rotation: [0, 0, side * 0.08],
    });
  }

  const head = new THREE.Group();
  head.name = "sheep-head";
  head.position.set(0, 1.46, 1.28);
  body.add(head);
  animated.head = head;
  addSphere(head, 0.5, mats.creamPlastic, {
    scale: [1, 1.02, 0.86],
    segments: 48,
    rings: 34,
    castShadow: true,
    receiveShadow: true,
  });
  const headWool = [
    [-0.38, 0.38, -0.03, 0.27],
    [0.36, 0.4, -0.04, 0.26],
    [-0.16, 0.51, -0.08, 0.25],
    [0.15, 0.52, -0.08, 0.24],
    [-0.42, 0.19, -0.16, 0.21],
    [0.42, 0.18, -0.16, 0.22],
    [0, 0.46, 0.06, 0.27],
  ];
  headWool.forEach(([x, y, z, size]) => {
    addSphere(head, size, mats.whitePlastic, {
      x,
      y,
      z,
      segments: 24,
      rings: 16,
      castShadow: true,
    });
  });
  addSphere(head, 0.34, mats.creamPlastic, {
    y: -0.11,
    z: 0.29,
    scale: [1.06, 0.8, 0.53],
    segments: 36,
    rings: 24,
  });
  for (const side of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(side * 0.5, 0.1, -0.01);
    ear.rotation.z = side * 0.44;
    head.add(ear);
    addSphere(ear, 0.23, mats.pinkPlastic, {
      x: side * 0.14,
      scale: [1.42, 0.46, 0.3],
      rotation: [0, 0, side * -0.15],
      segments: 24,
      rings: 14,
    });
    addSphere(ear, 0.15, mats.creamPlastic, {
      x: side * 0.16,
      y: 0.005,
      z: 0.045,
      scale: [1.44, 0.28, 0.18],
      segments: 20,
      rings: 12,
    });
    animated.ears.push(ear);
  }
  const eyeMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x171c20,
    roughness: 0.17,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
  });
  for (const side of [-1, 1]) {
    addSphere(head, 0.135, mats.whitePlastic, {
      x: side * 0.17,
      y: 0.13,
      z: 0.37,
      scale: [1.1, 1.34, 0.42],
      segments: 28,
      rings: 18,
    });
    addSphere(head, 0.083, eyeMaterial, {
      x: side * 0.166,
      y: 0.13,
      z: 0.422,
      scale: [0.86, 1.08, 0.36],
      segments: 24,
      rings: 16,
    });
    addSphere(head, 0.018, mats.catchlight, {
      x: side * 0.14,
      y: 0.18,
      z: 0.452,
      segments: 10,
      rings: 8,
    });
    addTaperedTube(
      head,
      [
        new THREE.Vector3(side * 0.08, 0.27, 0.402),
        new THREE.Vector3(side * 0.17, 0.3, 0.411),
        new THREE.Vector3(side * 0.26, 0.27, 0.392),
      ],
      0.012,
      0.004,
      mats.hair,
      { tubularSegments: 12, radialSegments: 5 },
    );
    addSphere(head, 0.075, mats.pinkPlastic, {
      x: side * 0.28,
      y: -0.08,
      z: 0.388,
      scale: [1, 0.55, 0.12],
      segments: 18,
      rings: 10,
    });
  }
  addSphere(head, 0.12, mats.pinkPlastic, {
    y: -0.13,
    z: 0.44,
    scale: [1.4, 0.75, 0.3],
    segments: 24,
    rings: 14,
  });
  for (const side of [-1, 1]) {
    addSphere(head, 0.022, mats.hair, {
      x: side * 0.04,
      y: -0.14,
      z: 0.474,
      scale: [1, 0.6, 0.35],
      segments: 10,
      rings: 6,
    });
  }
  addTaperedTube(
    head,
    [
      new THREE.Vector3(-0.16, -0.28, 0.41),
      new THREE.Vector3(-0.07, -0.34, 0.44),
      new THREE.Vector3(0.07, -0.34, 0.44),
      new THREE.Vector3(0.17, -0.28, 0.41),
    ],
    0.014,
    0.014,
    mats.hair,
    { tubularSegments: 24, radialSegments: 6 },
  );
  addSphere(head, 0.085, mats.pinkPlastic, {
    y: -0.335,
    z: 0.38,
    scale: [1.2, 0.45, 0.22],
    segments: 18,
    rings: 12,
  });
  for (const side of [-1, 1]) {
    const spiral = [];
    for (let i = 0; i < 18; i += 1) {
      const t = i / 17;
      const angle = t * Math.PI * 2.25;
      spiral.push(
        new THREE.Vector3(
          side * (0.4 + Math.cos(angle) * 0.23 * (1 - t * 0.38)),
          0.42 + Math.sin(angle) * 0.23 * (1 - t * 0.38) + t * 0.06,
          -0.09 + t * 0.16,
        ),
      );
    }
    addTaperedTube(head, spiral, 0.085, 0.024, mats.yellowPlastic, {
      tubularSegments: 48,
      radialSegments: 9,
    });
  }
  addObject(head, new THREE.TorusGeometry(0.32, 0.065, 10, 36, Math.PI * 0.8), mats.bluePlastic, {
    y: -0.49,
    z: 0.18,
    rotation: [0.22, 0, Math.PI * 1.1],
  });
  addSphere(head, 0.1, mats.gold, {
    y: -0.72,
    z: 0.26,
    scale: [0.8, 1, 0.45],
    segments: 18,
    rings: 12,
  });

  const signMaterial = new THREE.MeshBasicMaterial({
    map: tex.sticker,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const frontSign = addObject(body, new THREE.PlaneGeometry(0.92, 0.92), signMaterial, {
    x: 0,
    y: 0.48,
    z: 1.28,
    rotation: [0.08, 0, 0],
  });
  animated.sign = frontSign;
  addObject(body, new THREE.PlaneGeometry(0.99, 0.99), mats.grime, {
    x: 0.03,
    y: 0.46,
    z: 1.292,
    rotation: [0.08, 0, -0.04],
    renderOrder: 6,
  });
  for (const side of [-1, 1]) {
    addObject(body, new THREE.PlaneGeometry(0.8, 0.8), signMaterial, {
      x: side * 1.16,
      y: 0.52,
      z: -0.15,
      rotation: [0, side * Math.PI / 2, side * 0.02],
    });
    addObject(body, new THREE.PlaneGeometry(1.1, 1.1), mats.grime, {
      x: side * 1.185,
      y: 0.39,
      z: 0.42,
      rotation: [0, side * Math.PI / 2, side * 0.1],
      renderOrder: 4,
    });
    addObject(head, new THREE.PlaneGeometry(0.56, 0.56), mats.grime, {
      x: side * 0.37,
      y: 0.17,
      z: 0.28,
      rotation: [0, side * 0.85, side * 0.35],
      renderOrder: 5,
    });
  }
  addObject(body, new THREE.PlaneGeometry(0.9, 0.9), mats.grime, {
    x: 0,
    y: 0.25,
    z: 1.33,
    rotation: [0.08, 0, 0.2],
    renderOrder: 4,
  });
  for (const [x, y, z, rotation] of [
    [-0.68, 0.95, -0.1, 0.12],
    [0.53, 1.07, 0.35, -0.22],
    [-0.35, 0.7, 1.08, 0.4],
    [0.76, 0.34, 0.72, -0.5],
  ]) {
    addObject(body, new THREE.PlaneGeometry(0.7, 0.22), mats.stickerWorn, {
      x,
      y,
      z,
      rotation: [0.2, sideForRidePlane(x), rotation],
      renderOrder: 6,
    });
  }
  const chips = [
    [-0.94, 1.3, -0.85, 0.18],
    [0.91, 0.64, 0.88, -0.14],
    [1.05, 0.28, -0.65, 0.22],
    [-1.02, 1.21, 0.18, 0.08],
  ];
  chips.forEach(([x, y, z, rotation], index) => {
    addRoundedBox(body, 0.18 + index * 0.016, 0.045, 0.11, 0.015, mats.terracottaDark, {
      x,
      y,
      z,
      rotation: [0.4, sideForRidePlane(x), rotation],
    });
  });
  const chipGeometry = new THREE.CircleGeometry(0.075, 5);
  for (const side of [-1, 1]) {
    addObject(body, chipGeometry, mats.terracottaDark, {
      x: side * 1.155,
      y: 0.78,
      z: 0.42,
      rotation: [0.14, side * Math.PI / 2, side * 0.34],
    });
    addObject(body, chipGeometry, mats.lacquerSmall, {
      x: side * 1.07,
      y: 0.3,
      z: -0.88,
      rotation: [0.2, side * Math.PI / 2, -side * 0.22],
    });
    addTaperedTube(
      body,
      [
        new THREE.Vector3(side * 1.165, 0.77, -0.05),
        new THREE.Vector3(side * 1.18, 0.52, 0.02),
        new THREE.Vector3(side * 1.145, 0.22, 0.08),
      ],
      0.006,
      0.004,
      mats.blackPlastic,
      { tubularSegments: 18, radialSegments: 5 },
    );
  }
  for (const side of [-1, 1]) {
    addTaperedTube(
      head,
      [
        new THREE.Vector3(side * 0.375, 0.32, -0.08),
        new THREE.Vector3(side * 0.48, 0.16, -0.04),
        new THREE.Vector3(side * 0.46, -0.12, 0.03),
      ],
      0.004,
      0.003,
      mats.blackPlastic,
      { tubularSegments: 16, radialSegments: 5 },
    );
  }
  const scratchMaterial = new THREE.MeshBasicMaterial({
    color: 0xe0d6c0,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    toneMapped: false,
  });
  addTaperedTube(
    head,
    [
      new THREE.Vector3(-0.27, -0.015, 0.352),
      new THREE.Vector3(-0.19, 0.018, 0.397),
      new THREE.Vector3(-0.09, -0.005, 0.427),
    ],
    0.0026,
    0.0008,
    scratchMaterial,
    { tubularSegments: 10, radialSegments: 4 },
  );
  addTaperedTube(
    head,
    [
      new THREE.Vector3(0.2, -0.19, 0.36),
      new THREE.Vector3(0.12, -0.16, 0.404),
      new THREE.Vector3(0.04, -0.18, 0.425),
    ],
    0.002,
    0.0006,
    scratchMaterial,
    { tubularSegments: 9, radialSegments: 4 },
  );

  const handlePoints = [
    new THREE.Vector3(-0.76, 0.98, 0.58),
    new THREE.Vector3(-0.52, 1.19, 0.8),
    new THREE.Vector3(0, 1.26, 0.9),
    new THREE.Vector3(0.52, 1.19, 0.8),
    new THREE.Vector3(0.76, 0.98, 0.58),
  ];
  const handle = addTaperedTube(root, handlePoints, 0.042, 0.042, mats.chrome, {
    tubularSegments: 48,
    radialSegments: 10,
    castShadow: true,
  });
  handle.name = "chrome-handlebar";
  for (const side of [-1, 1]) {
    addCylinderBetween(root, [side * 0.64, 1.04, 0.66], [side * 0.8, 0.93, 0.54], 0.055, mats.redPlastic, {
      segments: 16,
      taper: 0.9,
    });
    addTaperedTube(
      root,
      [
        new THREE.Vector3(side * 0.77, 0.94, 0.56),
        new THREE.Vector3(side * 0.83, 0.52, 0.62),
        new THREE.Vector3(side * 0.9, 0.18, 0.7),
      ],
      0.035,
      0.025,
      mats.chrome,
      { tubularSegments: 16, radialSegments: 8 },
    );
    addTaperedTube(
      root,
      [
        new THREE.Vector3(side * 0.92, 0.7, 0.22),
        new THREE.Vector3(side * 1.0, 1.04, 0.62),
        new THREE.Vector3(side * 0.87, 1.26, 1.18),
        new THREE.Vector3(side * 0.76, 1.17, 1.34),
      ],
      0.033,
      0.027,
      mats.chrome,
      { tubularSegments: 28, radialSegments: 9, castShadow: true },
    );
    addSphere(root, 0.062, mats.redPlastic, {
      x: side * 0.76,
      y: 1.17,
      z: 1.35,
      scale: [1, 1, 1.15],
      segments: 18,
      rings: 12,
    });
  }

  const archCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.02, 0.7, -0.92),
    new THREE.Vector3(-1.08, 1.7, -1.04),
    new THREE.Vector3(-0.62, 2.36, -1.12),
    new THREE.Vector3(0, 2.55, -1.16),
    new THREE.Vector3(0.62, 2.36, -1.12),
    new THREE.Vector3(1.08, 1.7, -1.04),
    new THREE.Vector3(1.02, 0.7, -0.92),
  ]);
  addObject(root, new THREE.TubeGeometry(archCurve, 56, 0.045, 10, false), mats.chrome, {
    castShadow: true,
  });
  const flagPole = addCylinder(root, 0.018, 0.018, 0.7, mats.chrome, {
    y: 2.75,
    z: -1.16,
    segments: 8,
  });
  flagPole.castShadow = false;
  addObject(root, new THREE.PlaneGeometry(0.62, 0.32), new THREE.MeshBasicMaterial({
    map: tex.sticker,
    transparent: true,
    side: THREE.DoubleSide,
    toneMapped: false,
  }), {
    x: 0.32,
    y: 2.95,
    z: -1.16,
    rotation: [0, 0.1, 0.12],
  });

  const coinBox = new THREE.Group();
  coinBox.position.set(1.08, 0.25, 0.46);
  coinBox.rotation.y = -0.22;
  root.add(coinBox);
  addRoundedBox(coinBox, 0.42, 0.62, 0.52, 0.07, mats.redPlastic, {
    castShadow: true,
  });
  addRoundedBox(coinBox, 0.34, 0.2, 0.035, 0.02, mats.speaker, {
    x: -0.18,
    y: 0.02,
    z: 0.26,
    rotation: [0, Math.PI / 2, 0],
  });
  addBox(coinBox, 0.025, 0.16, 0.02, mats.blackPlastic, {
    x: 0,
    y: 0.12,
    z: 0.27,
  });
  addBox(coinBox, 0.16, 0.045, 0.04, mats.chrome, {
    x: 0,
    y: 0.22,
    z: 0.27,
  });
  addObject(coinBox, new THREE.PlaneGeometry(0.28, 0.28), new THREE.MeshBasicMaterial({
    map: tex.stickerWorn,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  }), {
    x: 0,
    y: -0.16,
    z: 0.268,
  });
  for (let i = 0; i < 3; i += 1) {
    addSphere(coinBox, 0.028, mats.coin, {
      x: 0.12 + (i % 2) * 0.035,
      y: 0.2 + i * 0.025,
      z: 0.294,
      scale: [1, 0.35, 1],
      segments: 10,
      rings: 6,
    });
  }

  const bulbGeometry = new THREE.SphereGeometry(0.082, 16, 12);
  const glowTexture = tex.glowWarm;
  const bulbPositions = [];
  for (let i = 0; i < 9; i += 1) {
    const t = i / 8;
    const point = archCurve.getPointAt(t);
    bulbPositions.push([point.x, point.y, point.z + 0.1, i]);
  }
  for (let i = 0; i < 5; i += 1) {
    const angle = (i / 5) * Math.PI * 2;
    bulbPositions.push([Math.cos(angle) * 0.93, 0.55 + Math.sin(angle) * 0.1, Math.sin(angle) * 0.4 + 0.15, 9 + i]);
  }
  for (let i = 0; i < 5; i += 1) {
    const x = (i - 2) * 0.38;
    bulbPositions.push([x, 1.45 + Math.abs(i - 2) * -0.03, 0.33, 14 + i]);
  }
  for (let i = 0; i < 4; i += 1) {
    const side = i < 2 ? -1 : 1;
    bulbPositions.push([side * 0.97, -0.33, i % 2 === 0 ? 0.9 : -0.9, 19 + i]);
  }
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * TAU;
    bulbPositions.push([
      Math.cos(angle) * 0.78,
      0.74 + Math.sin(angle) * 0.23,
      -1.13,
      23 + i,
    ]);
  }
  for (let i = 0; i < 7; i += 1) {
    bulbPositions.push([
      (i - 3) * 0.33,
      0.79 + Math.abs(i - 3) * 0.018,
      1.205,
      29 + i,
    ]);
  }
  for (let i = 0; i < 5; i += 1) {
    bulbPositions.push([
      (i - 2) * 0.33,
      1.14,
      0.31,
      36 + i,
    ]);
  }
  for (let i = 0; i < 5; i += 1) {
    const angle = -0.9 + (i / 4) * 1.8;
    bulbPositions.push([
      Math.sin(angle) * 0.48,
      1.04 - Math.cos(angle) * 0.04,
      1.08 + Math.cos(angle) * 0.08,
      41 + i,
    ]);
  }
  bulbPositions.forEach(([x, y, z, index]) => {
    const color = TOY_COLORS[index % TOY_COLORS.length];
    const material = new THREE.MeshBasicMaterial({
      color,
      toneMapped: false,
    });
    const bulb = addObject(root, bulbGeometry, material, {
      x,
      y,
      z,
      castShadow: false,
      rotation: [index * 0.13, index * 0.19, 0],
    });
    if (index >= 19 && index <= 22) bulb.scale.setScalar(1.45);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    glow.scale.setScalar(0.65);
    glow.position.set(x, y, z);
    root.add(glow);
    animated.bulbs.push({
      mesh: bulb,
      glow,
      color,
      baseColor: new THREE.Color(color),
      phase: index * 0.63 + random() * 0.8,
      speed: 3.2 + (index % 5) * 0.48,
      index,
      fault: index % 11 === 0 ? 0.18 : 0,
    });
  });
  for (let i = 0; i < 3; i += 1) {
    const light = new THREE.PointLight(TOY_COLORS[i * 2], 4.2, 6.5, 2);
    light.position.set(i === 0 ? -1.2 : i === 1 ? 1.2 : 0, 0.6 + i * 0.35, i === 2 ? 1.4 : 0.15);
    root.add(light);
    animated.lightHeads.push({ light, color: new THREE.Color(TOY_COLORS[i * 2]), phase: i * 1.7 });
  }

  for (let i = 0; i < 10; i += 1) {
    const x = (random() - 0.5) * 2.1;
    const y = 0.5 + random() * 1.2;
    const z = (random() - 0.5) * 2.2;
    if (Math.abs(x) < 0.85 && z > 0.4) continue;
    addTaperedTube(
      body,
      [
        new THREE.Vector3(x, y, z),
        new THREE.Vector3(x + 0.07, y + 0.03, z + 0.05),
        new THREE.Vector3(x + 0.16, y - 0.015, z + 0.08),
      ],
      0.004,
      0.0015,
      mats.agedGold,
      { tubularSegments: 8, radialSegments: 4 },
    );
  }

  return { tilt, root, animated };
}

function sideForRidePlane(x) {
  return x >= 0 ? Math.PI / 2 : -Math.PI / 2;
}

function createSculptedHeadGeometry() {
  const geometry = new THREE.SphereGeometry(1, 96, 64);
  const positions = geometry.attributes.position;
  const temp = new THREE.Vector3();
  const gauss = (x, y, cx, cy, sx, sy) =>
    Math.exp(-((x - cx) * (x - cx)) / (2 * sx * sx) - ((y - cy) * (y - cy)) / (2 * sy * sy));
  for (let i = 0; i < positions.count; i += 1) {
    temp.fromBufferAttribute(positions, i);
    const nx = temp.x;
    const ny = temp.y;
    const nz = temp.z;
    const front = smoothstep(-0.22, 0.62, nz);
    const lower = Math.max(0, -ny);
    let x = nx * 0.305;
    let y = ny * 0.385;
    let z = nz * 0.305;

    x *= 1 - smoothstep(0.08, 0.9, lower) * 0.19;
    x *= 1 - smoothstep(0.22, 1.0, ny) * 0.065;
    z *= 1 - smoothstep(0.4, 1.0, lower) * 0.05;
    if (nz < 0) z *= 1.07;

    const brow = gauss(nx, ny, 0, 0.264, 0.46, 0.075) * front;
    z += brow * 0.014;
    y += brow * 0.003;

    const eyeSocketLeft = gauss(nx, ny, -0.35, 0.085, 0.19, 0.11) * front;
    const eyeSocketRight = gauss(nx, ny, 0.35, 0.085, 0.19, 0.11) * front;
    z -= (eyeSocketLeft + eyeSocketRight) * 0.019;

    const cheekLeft = gauss(nx, ny, -0.47, -0.06, 0.24, 0.2) * front;
    const cheekRight = gauss(nx, ny, 0.47, -0.06, 0.24, 0.2) * front;
    x += (cheekLeft * Math.sign(nx) + cheekRight * Math.sign(nx)) * 0.0055;
    z += (cheekLeft + cheekRight) * 0.009;

    const bridge = gauss(nx, 0, 0, 0.02, 0.11, 0.3) * front;
    z += bridge * 0.014;
    const philtrum = gauss(nx, ny, 0, -0.26, 0.055, 0.12) * front;
    z += philtrum * 0.005;
    const chin = gauss(nx, ny, 0, -0.64, 0.18, 0.15) * front;
    z += chin * 0.012;
    const jaw = gauss(nx, ny, 0, -0.52, 0.52, 0.13) * front;
    z += jaw * 0.006;
    const templeLeft = gauss(nx, ny, -0.68, 0.18, 0.11, 0.26);
    const templeRight = gauss(nx, ny, 0.68, 0.18, 0.11, 0.26);
    x -= (templeLeft + templeRight) * 0.005;

    const micro = Math.sin(nx * 37 + ny * 57 + nz * 23) * 0.00055 + Math.sin(nx * 93 - ny * 41) * 0.0003;
    const direction = new THREE.Vector3(nx, ny, nz).normalize();
    x += direction.x * micro;
    y += direction.y * micro;
    z += direction.z * micro;

    positions.setXYZ(i, x, y, z);
  }
  positions.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

function createEmperor(atlas) {
  const mats = atlas.materials;
  const group = new THREE.Group();
  group.name = "qin-shi-huang";
  const rig = {
    group,
    torso: null,
    head: null,
    leftArm: null,
    rightArm: null,
    crownCurtain: null,
    ribbons: [],
    eyelids: [],
    mouth: null,
    featureCount: 0,
  };
  const random = mulberry32(271828);

  const legGroup = new THREE.Group();
  group.add(legGroup);
  for (const side of [-1, 1]) {
    const upper = addTaperedTube(
      legGroup,
      [
        new THREE.Vector3(side * 0.22, -0.02, 0.02),
        new THREE.Vector3(side * 0.38, -0.13, 0.26),
        new THREE.Vector3(side * 0.48, -0.23, 0.4),
      ],
      0.16,
      0.12,
      mats.brocade,
      { tubularSegments: 24, radialSegments: 12 },
    );
    upper.castShadow = true;
    addSphere(legGroup, 0.13, mats.lacquerSmall, {
      x: side * 0.48,
      y: -0.24,
      z: 0.41,
      scale: [1, 0.85, 1.12],
      segments: 20,
      rings: 14,
      castShadow: true,
    });
    addTaperedTube(
      legGroup,
      [
        new THREE.Vector3(side * 0.48, -0.27, 0.41),
        new THREE.Vector3(side * 0.49, -0.43, 0.49),
        new THREE.Vector3(side * 0.5, -0.61, 0.52),
      ],
      0.115,
      0.085,
      mats.blackLacquer,
      { tubularSegments: 18, radialSegments: 10 },
    );
    addRoundedBox(legGroup, 0.22, 0.14, 0.45, 0.055, mats.blackLacquer, {
      x: side * 0.5,
      y: -0.7,
      z: 0.65,
      rotation: [side * -0.02, side * -0.06, 0],
      castShadow: true,
    });
    addRoundedBox(legGroup, 0.19, 0.045, 0.12, 0.018, mats.gold, {
      x: side * 0.5,
      y: -0.72,
      z: 0.86,
      rotation: [side * -0.02, side * -0.06, 0],
    });
    addBox(legGroup, 0.055, 0.08, 0.28, mats.redPlastic, {
      x: side * 0.5,
      y: -0.67,
      z: 0.6,
    });
    rig.featureCount += 1;
  }

  const torso = new THREE.Group();
  torso.name = "imperial-torso";
  torso.position.y = 0.11;
  group.add(torso);
  rig.torso = torso;

  const robeProfile = [
    [0.31, -0.05],
    [0.37, 0.03],
    [0.41, 0.17],
    [0.39, 0.35],
    [0.43, 0.55],
    [0.38, 0.71],
    [0.26, 0.83],
    [0.16, 0.88],
    [0, 0.9],
  ].map(([radius, y]) => new THREE.Vector2(radius, y));
  const torsoGeometry = new THREE.LatheGeometry(robeProfile, 48);
  const torsoMesh = addObject(torso, torsoGeometry, mats.brocade, {
    y: 0,
    castShadow: true,
    receiveShadow: true,
  });
  torsoMesh.scale.z = 0.72;
  rig.featureCount += 1;

  const skirtProfile = [
    [0.38, -0.38],
    [0.48, -0.25],
    [0.56, -0.1],
    [0.5, 0.06],
    [0.36, 0.12],
  ].map(([radius, y]) => new THREE.Vector2(radius, y));
  const skirt = addObject(torso, new THREE.LatheGeometry(skirtProfile, 48), mats.brocade, {
    y: -0.02,
    castShadow: true,
  });
  skirt.scale.z = 0.78;
  addObject(torso, new THREE.TorusGeometry(0.505, 0.018, 6, 48), mats.gold, {
    y: -0.33,
    scale: [1, 1, 0.78],
    rotation: [Math.PI / 2, 0, 0],
  });
  for (let i = 0; i < 7; i += 1) {
    const angle = -0.6 + i * 0.2;
    addTaperedTube(
      torso,
      [
        new THREE.Vector3(Math.sin(angle) * 0.53, 0.03, Math.cos(angle) * 0.4),
        new THREE.Vector3(Math.sin(angle) * 0.6, -0.16, Math.cos(angle) * 0.45),
        new THREE.Vector3(Math.sin(angle) * 0.58, -0.34, Math.cos(angle) * 0.44),
      ],
      0.008,
      0.003,
      i % 2 ? mats.gold : mats.agedGold,
      { tubularSegments: 12, radialSegments: 4 },
    );
  }

  for (const side of [-1, 1]) {
    const lapel = addRoundedBox(torso, 0.1, 0.67, 0.032, 0.012, mats.gold, {
      x: side * 0.11,
      y: 0.5,
      z: 0.273,
      rotation: [0.06, 0, side * 0.22],
    });
    lapel.castShadow = false;
    addRoundedBox(torso, 0.073, 0.65, 0.037, 0.01, mats.ivory, {
      x: side * 0.124,
      y: 0.5,
      z: 0.286,
      rotation: [0.06, 0, side * 0.22],
    });
    addRoundedBox(torso, 0.03, 0.67, 0.04, 0.008, mats.redPlastic, {
      x: side * 0.156,
      y: 0.5,
      z: 0.292,
      rotation: [0.06, 0, side * 0.22],
    });
  }
  addTaperedTube(
    torso,
    [
      new THREE.Vector3(-0.27, 0.78, 0.06),
      new THREE.Vector3(-0.13, 0.67, 0.23),
      new THREE.Vector3(0.02, 0.45, 0.292),
    ],
    0.025,
    0.018,
    mats.gold,
    { tubularSegments: 20, radialSegments: 7 },
  );
  addTaperedTube(
    torso,
    [
      new THREE.Vector3(0.27, 0.78, 0.06),
      new THREE.Vector3(0.13, 0.67, 0.23),
      new THREE.Vector3(0.03, 0.40, 0.292),
    ],
    0.022,
    0.016,
    mats.agedGold,
    { tubularSegments: 20, radialSegments: 7 },
  );

  addCylinder(torso, 0.2, 0.225, 0.13, mats.redPlastic, {
    y: 0.83,
    scale: [1, 1, 0.8],
    segments: 24,
  });
  addObject(torso, new THREE.TorusGeometry(0.205, 0.018, 7, 32), mats.gold, {
    y: 0.89,
    rotation: [Math.PI / 2, 0, 0],
    scale: [1, 1, 0.8],
  });
  addObject(torso, new THREE.TorusGeometry(0.16, 0.02, 7, 32), mats.ivory, {
    y: 0.8,
    rotation: [Math.PI / 2, 0, 0],
    scale: [1, 1, 0.8],
  });

  const belt = addCylinder(torso, 0.435, 0.435, 0.13, mats.lacquerSmall, {
    y: 0.23,
    segments: 40,
    openEnded: true,
  });
  belt.scale.z = 0.78;
  addObject(torso, new THREE.TorusGeometry(0.44, 0.014, 5, 48), mats.gold, {
    y: 0.29,
    rotation: [Math.PI / 2, 0, 0],
    scale: [1, 1, 0.78],
  });
  addObject(torso, new THREE.TorusGeometry(0.44, 0.014, 5, 48), mats.gold, {
    y: 0.17,
    rotation: [Math.PI / 2, 0, 0],
    scale: [1, 1, 0.78],
  });
  addRoundedBox(torso, 0.23, 0.16, 0.08, 0.03, mats.gold, {
    y: 0.22,
    z: 0.33,
  });
  addObject(torso, new THREE.CylinderGeometry(0.064, 0.064, 0.018, 24), mats.jade, {
    y: 0.22,
    z: 0.377,
    rotation: [Math.PI / 2, 0, 0],
  });
  for (const side of [-1, 1]) {
    addRoundedBox(torso, 0.13, 0.11, 0.06, 0.022, mats.jade, {
      x: side * 0.24,
      y: 0.19,
      z: 0.26,
      rotation: [0, side * 0.38, side * 0.1],
    });
  }
  addObject(torso, new THREE.TorusGeometry(0.1, 0.013, 6, 32), mats.gold, {
    y: 0.56,
    z: 0.292,
    rotation: [0, 0, 0],
  });
  addObject(torso, new THREE.CircleGeometry(0.067, 24), mats.jade, {
    y: 0.56,
    z: 0.299,
  });
  addGoldCloud(torso, 0, 0.56, 0.306, 0.055, mats.gold, 0);
  rig.featureCount += 1;

  for (const side of [-1, 1]) {
    for (let strand = 0; strand < 3; strand += 1) {
      const offset = side * (0.08 + strand * 0.04);
      addTaperedTube(
        torso,
        [
          new THREE.Vector3(offset, 0.16, 0.29),
          new THREE.Vector3(offset + side * 0.015, -0.02, 0.3),
          new THREE.Vector3(offset + side * 0.03, -0.2, 0.28),
        ],
        strand === 0 ? 0.012 : 0.005,
        0.003,
        strand === 0 ? mats.gold : mats.agedGold,
        { tubularSegments: 16, radialSegments: 5 },
      );
      addSphere(torso, 0.022, mats.jade, {
        x: offset + side * 0.015,
        y: -0.09 - strand * 0.045,
        z: 0.299,
        segments: 12,
        rings: 8,
      });
    }
  }

  const armRefs = [];
  for (const side of [-1, 1]) {
    const armGroup = new THREE.Group();
    armGroup.name = side < 0 ? "left-sleeve-arm" : "right-sleeve-arm";
    torso.add(armGroup);
    const points = [
      new THREE.Vector3(side * 0.32, 0.68, -0.01),
      new THREE.Vector3(side * 0.58, 0.44, 0.31),
      new THREE.Vector3(side * 0.5, 0.25, 0.77),
      new THREE.Vector3(side * 0.43, 0.19, 1.03),
    ];
    const sleeve = addTaperedTube(armGroup, points, 0.165, 0.09, mats.brocade, {
      tubularSegments: 36,
      radialSegments: 14,
    });
    sleeve.castShadow = true;
    addTaperedTube(armGroup, points.slice(0, 3), 0.115, 0.07, mats.blackLacquer, {
      tubularSegments: 28,
      radialSegments: 10,
    });
    const cuff = addSphere(armGroup, 0.13, mats.gold, {
      x: side * 0.435,
      y: 0.19,
      z: 1.02,
      scale: [1, 0.65, 0.75],
      segments: 20,
      rings: 12,
    });
    cuff.rotation.x = 0.35;
    const hand = new THREE.Group();
    hand.position.set(side * 0.43, 0.17, 1.09);
    hand.rotation.x = -0.34;
    armGroup.add(hand);
    addRoundedBox(hand, 0.12, 0.065, 0.16, 0.036, mats.skin, {
      y: -0.01,
      z: 0.02,
      castShadow: true,
    });
    for (let finger = 0; finger < 4; finger += 1) {
      addTaperedTube(
        hand,
        [
          new THREE.Vector3((finger - 1.5) * 0.025, -0.025, 0.06),
          new THREE.Vector3((finger - 1.5) * 0.026, -0.055, 0.11),
          new THREE.Vector3((finger - 1.5) * 0.024, -0.085, 0.09),
        ],
        0.012,
        0.007,
        mats.skin,
        { tubularSegments: 10, radialSegments: 6 },
      );
    }
    addTaperedTube(
      hand,
      [
        new THREE.Vector3(side * 0.06, -0.005, 0.01),
        new THREE.Vector3(side * 0.075, -0.05, 0.07),
        new THREE.Vector3(side * 0.06, -0.08, 0.11),
      ],
      0.015,
      0.007,
      mats.skin,
      { tubularSegments: 10, radialSegments: 6 },
    );
    addRoundedBox(hand, 0.11, 0.022, 0.09, 0.009, mats.gold, {
      y: 0.034,
      z: 0.045,
    });
    armRefs.push(armGroup);
    rig.featureCount += 1;
  }
  rig.leftArm = armRefs[0];
  rig.rightArm = armRefs[1];

  for (const side of [-1, 1]) {
    const ribbon = addObject(
      torso,
      new THREE.PlaneGeometry(0.19, 1.35, 5, 18),
      mats.silk,
      {
        x: side * 0.36,
        y: -0.35,
        z: -0.12,
        rotation: [0.15, side * 0.2, side * 0.08],
      },
    );
    ribbon.userData.base = ribbon.rotation.clone();
    rig.ribbons.push(ribbon);
  }

  const neck = addCylinder(torso, 0.14, 0.17, 0.22, mats.skin, {
    y: 0.92,
    z: 0.02,
    segments: 24,
    castShadow: true,
  });
  neck.rotation.y = 0.1;

  const head = new THREE.Group();
  head.name = "sculpted-qin-face";
  head.position.set(0, 1.16, 0.02);
  torso.add(head);
  rig.head = head;

  const headMesh = addObject(head, createSculptedHeadGeometry(), mats.skin, {
    castShadow: true,
    receiveShadow: true,
  });
  headMesh.name = "sculpted-head-not-a-polyhedron";
  rig.featureCount += 1;

  addObject(
    head,
    new THREE.SphereGeometry(0.322, 64, 24, 0, TAU, 0, Math.PI * 0.34),
    mats.hair,
    {
      y: 0.04,
      z: -0.04,
      scale: [1.0, 1.03, 0.96],
    },
  );
  addSphere(head, 0.25, mats.hair, {
    y: 0.04,
    z: -0.24,
    scale: [1.02, 1.25, 0.68],
    segments: 32,
    rings: 24,
  });
  for (const side of [-1, 1]) {
    addSphere(head, 0.085, mats.skin, {
      x: side * 0.318,
      y: -0.004,
      z: 0.012,
      scale: [0.52, 1.08, 0.68],
      rotation: [0, 0, side * 0.13],
      segments: 24,
      rings: 18,
      castShadow: true,
    });
    addSphere(head, 0.043, mats.skinDark, {
      x: side * 0.338,
      y: -0.004,
      z: 0.021,
      scale: [0.25, 0.86, 0.42],
      segments: 16,
      rings: 12,
    });
    addObject(head, new THREE.TorusGeometry(0.052, 0.008, 5, 24), mats.gold, {
      x: side * 0.344,
      y: -0.118,
      z: 0.012,
      rotation: [0, Math.PI / 2, 0],
    });
    addSphere(head, 0.03, mats.jade, {
      x: side * 0.358,
      y: -0.183,
      z: 0.012,
      scale: [0.45, 1.15, 0.8],
      segments: 14,
      rings: 10,
    });
  }
  rig.featureCount += 3;

  addSphere(head, 0.135, mats.hair, {
    y: 0.315,
    z: -0.136,
    scale: [0.9, 0.8, 1.1],
    segments: 24,
    rings: 16,
  });
  addCylinder(head, 0.035, 0.035, 0.36, mats.gold, {
    y: 0.34,
    z: -0.02,
    rotation: [0, 0, Math.PI / 2],
    segments: 12,
  });
  addTaperedTube(
    head,
    [
      new THREE.Vector3(-0.17, 0.3, 0.06),
      new THREE.Vector3(0, 0.4, 0.18),
      new THREE.Vector3(0.17, 0.3, 0.06),
    ],
    0.018,
    0.018,
    mats.gold,
    { tubularSegments: 18, radialSegments: 6 },
  );

  const crown = new THREE.Group();
  crown.name = "mian-crown-with-twelve-jade-strings";
  crown.position.y = 0.3;
  head.add(crown);
  addCylinder(crown, 0.15, 0.19, 0.15, mats.blackLacquer, {
    y: 0.07,
    segments: 24,
  });
  addCylinder(crown, 0.24, 0.2, 0.06, mats.gold, {
    y: 0.16,
    segments: 24,
  });
  const board = addRoundedBox(crown, 1.18, 0.045, 0.52, 0.015, mats.blackLacquer, {
    y: 0.22,
    z: 0.01,
    castShadow: true,
  });
  board.name = "flat-imperial-crown-board";
  addRoundedBox(crown, 1.2, 0.016, 0.545, 0.005, mats.redPlastic, {
    y: 0.242,
    z: 0.01,
  });
  addBox(crown, 1.23, 0.032, 0.035, mats.gold, { y: 0.23, z: 0.275 });
  addBox(crown, 1.23, 0.032, 0.035, mats.gold, { y: 0.23, z: -0.255 });
  addBox(crown, 0.032, 0.032, 0.54, mats.gold, { x: -0.595, y: 0.23 });
  addBox(crown, 0.032, 0.032, 0.54, mats.gold, { x: 0.595, y: 0.23 });
  for (const x of [-0.34, 0, 0.34]) {
    addObject(crown, new THREE.CircleGeometry(0.052, 24), mats.gold, {
      x,
      y: 0.246,
      z: 0.12,
      rotation: [-Math.PI / 2, 0, 0],
    });
  }
  const curtain = new THREE.Group();
  crown.add(curtain);
  rig.crownCurtain = curtain;
  const beadMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.2,
    metalness: 0.04,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.2,
  });
  const beadGeometry = new THREE.SphereGeometry(0.0185, 10, 8);
  const beadRows = 5;
  const beadCount = 24 * beadRows;
  const beads = new THREE.InstancedMesh(beadGeometry, beadMaterial, beadCount);
  const beadMatrix = new THREE.Matrix4();
  const beadColor = new THREE.Color();
  let instance = 0;
  for (const front of [true, false]) {
    const z = front ? 0.292 : -0.268;
    for (let strand = 0; strand < 12; strand += 1) {
      const x = (strand - 5.5) * 0.091;
      addBox(curtain, 0.0045, 0.17, 0.0045, mats.agedGold, {
        x,
        y: 0.14,
        z,
      });
      for (let row = 0; row < beadRows; row += 1) {
        const y = 0.2 - row * 0.034;
        beadMatrix.setPosition(x, y, z + (row % 2 ? 0.002 : -0.002));
        beads.setMatrixAt(instance, beadMatrix);
        const pick = (strand + row + (front ? 0 : 1)) % 4;
        beadColor.setHex(pick === 0 ? 0x1f5d4c : pick === 1 ? 0xcdd8bf : pick === 2 ? 0x8b3c2b : 0x7ba58f);
        beads.setColorAt(instance, beadColor);
        instance += 1;
      }
      addSphere(curtain, 0.025, mats.gold, {
        x,
        y: 0.052,
        z,
        segments: 10,
        rings: 8,
      });
    }
  }
  beads.instanceMatrix.needsUpdate = true;
  beads.instanceColor.needsUpdate = true;
  beads.castShadow = false;
  curtain.add(beads);
  rig.featureCount += 2;

  for (const side of [-1, 1]) {
    for (let hair = 0; hair < 7; hair += 1) {
      addTaperedTube(
        head,
        [
          new THREE.Vector3(side * (0.048 + hair * 0.004), 0.115 + hair * 0.0045, 0.29),
          new THREE.Vector3(side * (0.105 + hair * 0.006), 0.158 + hair * 0.002, 0.288),
          new THREE.Vector3(side * (0.185 + hair * 0.004), 0.126 - hair * 0.0045, 0.264),
        ],
        0.0065,
        0.0015,
        mats.hair,
        { tubularSegments: 16, radialSegments: 4 },
      );
    }
  }
  rig.featureCount += 1;

  for (const side of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(side * 0.108, 0.055, 0.272);
    head.add(eye);
    addSphere(eye, 0.062, mats.eyeWhite, {
      scale: [1.06, 0.45, 0.33],
      segments: 28,
      rings: 18,
    });
    addSphere(eye, 0.031, mats.iris, {
      x: side * 0.002,
      y: 0.0,
      z: 0.017,
      scale: [0.92, 0.86, 0.28],
      segments: 20,
      rings: 14,
    });
    addSphere(eye, 0.013, mats.pupil, {
      x: side * 0.002,
      y: 0.0,
      z: 0.023,
      scale: [0.8, 0.92, 0.24],
      segments: 16,
      rings: 10,
    });
    addSphere(eye, 0.0065, mats.catchlight, {
      x: side * -0.008,
      y: 0.008,
      z: 0.029,
      segments: 8,
      rings: 6,
    });
    addSphere(eye, 0.062, mats.skin, {
      y: -0.025,
      z: -0.007,
      scale: [1.18, 0.33, 0.33],
      rotation: [0.1, 0, 0],
      segments: 24,
      rings: 14,
    });
    const lid = addObject(
      eye,
      new THREE.SphereGeometry(0.063, 24, 14, 0, TAU, 0, Math.PI * 0.48),
      mats.skin,
      {
        y: 0.014,
        z: -0.005,
        scale: [1.17, 0.93, 0.46],
        rotation: [-0.44, 0, 0],
      },
    );
    lid.name = "sculpted-upper-eyelid";
    rig.eyelids.push({ mesh: lid, side, phase: random() * 2 });
    addTaperedTube(
      eye,
      [
        new THREE.Vector3(-0.058, 0.014, 0.019),
        new THREE.Vector3(0, 0.024, 0.022),
        new THREE.Vector3(0.06, 0.012, 0.019),
      ],
      0.003,
      0.002,
      mats.lips,
      { tubularSegments: 12, radialSegments: 4 },
    );
    addTaperedTube(
      eye,
      [
        new THREE.Vector3(-0.052, -0.017, 0.016),
        new THREE.Vector3(0, -0.025, 0.02),
        new THREE.Vector3(0.054, -0.017, 0.016),
      ],
      0.0017,
      0.0012,
      mats.skinDark,
      { tubularSegments: 10, radialSegments: 4 },
    );
    addTaperedTube(
      eye,
      [
        new THREE.Vector3(-0.06, 0.043, 0.01),
        new THREE.Vector3(0, 0.055, 0.014),
        new THREE.Vector3(0.06, 0.04, 0.01),
      ],
      0.0022,
      0.001,
      mats.skinDark,
      { tubularSegments: 12, radialSegments: 4 },
    );
    rig.featureCount += 1;
  }
  for (const side of [-1, 1]) {
    for (let wrinkle = 0; wrinkle < 2; wrinkle += 1) {
      addTaperedTube(
        head,
        [
          new THREE.Vector3(side * 0.19, 0.048 + wrinkle * 0.018, 0.259),
          new THREE.Vector3(side * 0.225, 0.055 + wrinkle * 0.018, 0.237),
          new THREE.Vector3(side * 0.242, 0.072 + wrinkle * 0.016, 0.219),
        ],
        0.0022,
        0.001,
        mats.skinDark,
        { tubularSegments: 8, radialSegments: 4 },
      );
    }
  }
  rig.featureCount += 1;

  const noseProfile = [
    new THREE.Vector2(0.009, 0.17),
    new THREE.Vector2(0.013, 0.13),
    new THREE.Vector2(0.019, 0.075),
    new THREE.Vector2(0.029, 0.018),
    new THREE.Vector2(0.04, -0.028),
    new THREE.Vector2(0.031, -0.055),
    new THREE.Vector2(0.012, -0.067),
  ];
  const noseGeometry = new THREE.LatheGeometry(noseProfile, 44);
  const nosePositions = noseGeometry.attributes.position;
  for (let i = 0; i < nosePositions.count; i += 1) {
    const y = nosePositions.getY(i);
    nosePositions.setX(i, nosePositions.getX(i) * 0.73);
    nosePositions.setZ(i, nosePositions.getZ(i) + 0.315 - 0.25 * y);
  }
  nosePositions.needsUpdate = true;
  noseGeometry.computeVertexNormals();
  const nose = addObject(head, noseGeometry, mats.skin, {
    castShadow: true,
  });
  nose.name = "smooth-sculpted-nose";
  addSphere(head, 0.034, mats.skin, {
    y: -0.04,
    z: 0.342,
    scale: [1.08, 0.7, 1],
    segments: 28,
    rings: 18,
    castShadow: true,
  });
  for (const side of [-1, 1]) {
    addSphere(head, 0.021, mats.skin, {
      x: side * 0.036,
      y: -0.048,
      z: 0.348,
      scale: [1.2, 0.72, 0.8],
      segments: 18,
      rings: 12,
    });
    addSphere(head, 0.008, mats.skinDark, {
      x: side * 0.028,
      y: -0.06,
      z: 0.358,
      scale: [1.25, 0.55, 0.32],
      segments: 12,
      rings: 8,
    });
  }
  rig.featureCount += 3;

  const mouthGroup = new THREE.Group();
  mouthGroup.position.set(0, -0.151, 0.282);
  head.add(mouthGroup);
  rig.mouth = mouthGroup;
  addTaperedTube(
    mouthGroup,
    [
      new THREE.Vector3(-0.064, 0.004, 0.002),
      new THREE.Vector3(-0.022, 0.011, 0.012),
      new THREE.Vector3(0.022, 0.011, 0.012),
      new THREE.Vector3(0.064, 0.002, 0.002),
    ],
    0.009,
    0.009,
    mats.lips,
    { tubularSegments: 20, radialSegments: 6 },
  );
  addTaperedTube(
    mouthGroup,
    [
      new THREE.Vector3(-0.058, -0.012, 0.002),
      new THREE.Vector3(-0.018, -0.023, 0.012),
      new THREE.Vector3(0.018, -0.023, 0.012),
      new THREE.Vector3(0.058, -0.012, 0.002),
    ],
    0.011,
    0.011,
    mats.lips,
    { tubularSegments: 20, radialSegments: 6 },
  );
  addTaperedTube(
    mouthGroup,
    [
      new THREE.Vector3(-0.055, -0.002, 0.006),
      new THREE.Vector3(0, -0.005, 0.013),
      new THREE.Vector3(0.055, -0.002, 0.006),
    ],
    0.0032,
    0.0032,
    mats.hair,
    { tubularSegments: 16, radialSegments: 4 },
  );
  addTaperedTube(
    head,
    [
      new THREE.Vector3(0, -0.098, 0.315),
      new THREE.Vector3(0, -0.128, 0.3),
    ],
    0.0025,
    0.001,
    mats.skinDark,
    { tubularSegments: 6, radialSegments: 4 },
  );
  rig.featureCount += 2;

  for (const side of [-1, 1]) {
    for (let strand = 0; strand < 7; strand += 1) {
      const offset = strand * 0.0055;
      addTaperedTube(
        head,
        [
          new THREE.Vector3(side * (0.009 + offset), -0.096 - strand * 0.0015, 0.303),
          new THREE.Vector3(side * (0.046 + offset), -0.113 - strand * 0.002, 0.297),
          new THREE.Vector3(side * (0.088 + offset), -0.158 - strand * 0.005, 0.275),
          new THREE.Vector3(side * (0.12 + offset * 0.65), -0.214 - strand * 0.009, 0.253),
        ],
        0.0072 - strand * 0.00065,
        0.0012,
        mats.hair,
        { tubularSegments: 20, radialSegments: 4 },
      );
    }
  }
  rig.featureCount += 1;
  for (let i = 0; i < 9; i += 1) {
    const x = (i - 4) * 0.018;
    addTaperedTube(
      head,
      [
        new THREE.Vector3(x, -0.28, 0.257),
        new THREE.Vector3(x * 1.25, -0.36, 0.246),
        new THREE.Vector3(x * 1.42, -0.49, 0.231),
        new THREE.Vector3(x * 1.2, -0.61, 0.211),
      ],
      0.0072,
      0.0015,
      mats.hair,
      { tubularSegments: 18, radialSegments: 5 },
    );
  }
  addSphere(head, 0.045, mats.hair, {
    y: -0.29,
    z: 0.242,
    scale: [1.15, 0.7, 0.28],
    segments: 20,
    rings: 12,
  });
  rig.featureCount += 1;

  for (let row = 0; row < 3; row += 1) {
    addTaperedTube(
      head,
      [
        new THREE.Vector3(-0.12 + row * 0.02, 0.255 + row * 0.03, 0.25),
        new THREE.Vector3(0, 0.275 + row * 0.03, 0.267),
        new THREE.Vector3(0.12 - row * 0.02, 0.255 + row * 0.03, 0.25),
      ],
      0.0018,
      0.001,
      mats.skinDark,
      { tubularSegments: 12, radialSegments: 3 },
    );
  }
  rig.featureCount += 1;

  const templeHair = new THREE.Group();
  head.add(templeHair);
  for (const side of [-1, 1]) {
    addSphere(templeHair, 0.075, mats.hair, {
      x: side * 0.304,
      y: 0.07,
      z: -0.062,
      scale: [0.35, 0.98, 0.42],
      rotation: [0, side * -0.2, side * 0.08],
      segments: 18,
      rings: 12,
    });
    addSphere(templeHair, 0.045, mats.hair, {
      x: side * 0.288,
      y: -0.056,
      z: -0.035,
      scale: [0.3, 0.75, 0.3],
      segments: 14,
      rings: 10,
    });
  }
  rig.featureCount += 4;

  return rig;
}

function createToyAudio() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return {
      started: false,
      muted: true,
      start() {
        return false;
      },
      toggleMute() {
        return true;
      },
      stop() {},
    };
  }

  class ToyAudio {
    constructor() {
      this.context = null;
      this.master = null;
      this.musicBus = null;
      this.sfxBus = null;
      this.motorGain = null;
      this.started = false;
      this.muted = false;
      this.nextStepTime = 0;
      this.step = 0;
      this.timer = null;
      this.noteIndex = 0;
      this.stepDuration = 60 / 116 / 2;
      this.melody = [
        72, 76, 79, 81, 79, 76, 74, 72,
        74, 76, 79, 84, 81, 79, 76, 72,
        79, 81, 84, 86, 84, 81, 79, 76,
        74, 76, 79, 81, 79, 76, 72, 67,
        72, 76, 79, 81, 84, 81, 79, 76,
        74, 76, 79, 81, 79, 76, 74, 71,
        69, 72, 76, 79, 81, 79, 76, 72,
        74, 71, 67, 69, 72, 74, 76, 72,
      ];
      this.sparkle = [84, 88, 91, 88, 86, 84, 88, 91, 93, 91, 88, 84, 86, 88, 91, 95];
    }

    async start() {
      if (!this.started) {
        this.context = new AudioContextClass();
        this.master = this.context.createGain();
        const compressor = this.context.createDynamicsCompressor();
        compressor.threshold.value = -18;
        compressor.knee.value = 16;
        compressor.ratio.value = 5;
        compressor.attack.value = 0.008;
        compressor.release.value = 0.22;
        this.master.gain.value = this.muted ? 0 : 0.55;
        this.master.connect(compressor).connect(this.context.destination);
        this.analyser = this.context.createAnalyser();
        this.analyser.fftSize = 512;
        this.analyser.smoothingTimeConstant = 0.72;
        compressor.connect(this.analyser);
        this.audioData = new Uint8Array(this.analyser.fftSize);
        this.musicBus = this.context.createGain();
        this.musicBus.gain.value = 0.34;
        this.musicBus.connect(this.master);
        this.sfxBus = this.context.createGain();
        this.sfxBus.gain.value = 0.54;
        this.sfxBus.connect(this.master);
        this.createMotor();
        this.started = true;
        this.nextStepTime = this.context.currentTime + 0.12;
        this.step = 0;
        this.coinSound();
        this.mechanicalStart();
        this.timer = window.setInterval(() => this.schedule(), 24);
      }
      if (this.context.state === "suspended") {
        await this.context.resume();
      }
      return true;
    }

    createMotor() {
      const context = this.context;
      this.motorGain = context.createGain();
      this.motorGain.gain.value = 0.0001;
      this.motorGain.connect(this.master);
      const low = context.createOscillator();
      low.type = "sawtooth";
      low.frequency.value = 51.7;
      const lowFilter = context.createBiquadFilter();
      lowFilter.type = "lowpass";
      lowFilter.frequency.value = 170;
      lowFilter.Q.value = 2.5;
      const lowGain = context.createGain();
      lowGain.gain.value = 0.11;
      low.connect(lowFilter).connect(lowGain).connect(this.motorGain);
      low.start();
      const whir = context.createOscillator();
      whir.type = "square";
      whir.frequency.value = 94;
      const whirFilter = context.createBiquadFilter();
      whirFilter.type = "bandpass";
      whirFilter.frequency.value = 420;
      whirFilter.Q.value = 1.8;
      const whirGain = context.createGain();
      whirGain.gain.value = 0.022;
      whir.connect(whirFilter).connect(whirGain).connect(this.motorGain);
      whir.start();
      const lfo = context.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = 0.62;
      const lfoDepth = context.createGain();
      lfoDepth.gain.value = 0.018;
      lfo.connect(lfoDepth);
      lfoDepth.connect(whirGain.gain);
      lfo.start();
      const lfo2 = context.createOscillator();
      lfo2.type = "sine";
      lfo2.frequency.value = 2.7;
      const lfo2Depth = context.createGain();
      lfo2Depth.gain.value = 5.5;
      lfo2.connect(lfo2Depth);
      lfo2Depth.connect(whir.frequency);
      lfo2.start();
      this.motorGain.gain.setTargetAtTime(0.32, context.currentTime + 0.04, 0.7);
    }

    midiToFrequency(note) {
      return 440 * Math.pow(2, (note - 69) / 12);
    }

    tone(note, when, duration, gainValue, type = "triangle", bus = this.musicBus) {
      const context = this.context;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const filter = context.createBiquadFilter();
      oscillator.type = type;
      oscillator.frequency.value = this.midiToFrequency(note);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(4200, when);
      filter.frequency.exponentialRampToValueAtTime(1100, when + duration);
      filter.Q.value = 0.8;
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(gainValue, when + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
      oscillator.connect(filter).connect(gain).connect(bus);
      oscillator.start(when);
      oscillator.stop(when + duration + 0.04);
    }

    bell(note, when, gainValue, pan = 0) {
      const context = this.context;
      const oscillator = context.createOscillator();
      const second = context.createOscillator();
      const gain = context.createGain();
      const panner = context.createStereoPanner ? context.createStereoPanner() : null;
      oscillator.type = "sine";
      second.type = "sine";
      oscillator.frequency.value = this.midiToFrequency(note);
      second.frequency.value = this.midiToFrequency(note + 12) * 1.003;
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(gainValue, when + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.7);
      oscillator.connect(gain);
      second.connect(gain);
      if (panner) {
        panner.pan.value = pan;
        gain.connect(panner).connect(this.musicBus);
      } else {
        gain.connect(this.musicBus);
      }
      oscillator.start(when);
      second.start(when);
      oscillator.stop(when + 0.72);
      second.stop(when + 0.72);
    }

    noiseBurst(when, duration, gainValue, filterFrequency, pan = 0) {
      const context = this.context;
      const length = Math.max(1, Math.ceil(context.sampleRate * duration));
      const buffer = context.createBuffer(1, length, context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      const source = context.createBufferSource();
      source.buffer = buffer;
      const filter = context.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = filterFrequency;
      filter.Q.value = 0.9;
      const gain = context.createGain();
      gain.gain.setValueAtTime(gainValue, when);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
      source.connect(filter).connect(gain);
      if (context.createStereoPanner) {
        const panner = context.createStereoPanner();
        panner.pan.value = pan;
        gain.connect(panner).connect(this.sfxBus);
      } else {
        gain.connect(this.sfxBus);
      }
      source.start(when);
      source.stop(when + duration);
    }

    coinSound() {
      if (!this.context) return;
      const t = this.context.currentTime + 0.04;
      this.tone(96, t, 0.44, 0.13, "sine", this.sfxBus);
      this.tone(100, t + 0.12, 0.5, 0.1, "sine", this.sfxBus);
      this.noiseBurst(t, 0.12, 0.1, 3400, -0.18);
      this.noiseBurst(t + 0.2, 0.16, 0.09, 2600, 0.1);
    }

    mechanicalStart() {
      if (!this.context) return;
      const t = this.context.currentTime;
      for (let i = 0; i < 7; i += 1) {
        this.noiseBurst(t + i * 0.073, 0.05, 0.045, 900 + i * 210, (i % 2 ? 0.2 : -0.2));
      }
    }

    schedule() {
      if (!this.context) return;
      const horizon = this.context.currentTime + 0.18;
      while (this.nextStepTime < horizon) {
        this.playStep(this.step, this.nextStepTime);
        this.step = (this.step + 1) % this.melody.length;
        this.nextStepTime += this.stepDuration;
      }
    }

    playStep(step, when) {
      const local = step % 16;
      const bar = Math.floor(step / 16);
      const melodyNote = this.melody[step];
      if (local % 2 === 0) {
        this.tone(melodyNote, when, 0.34, 0.072, "triangle");
      }
      if (local % 4 === 0) {
        const bassNotes = [48, 45, 41, 43, 48, 45, 43, 41];
        this.tone(bassNotes[bar % bassNotes.length], when, 0.6, 0.055, "sine");
      }
      if (local % 4 === 2) {
        this.noiseBurst(when, 0.055, 0.015, 5600, 0.35);
      }
      if (local === 0 || local === 8) {
        this.noiseBurst(when, 0.11, 0.024, 240, -0.05);
      }
      if (local === 4 || local === 12) {
        this.tone(this.melody[(step + 5) % this.melody.length] + 12, when + 0.04, 0.22, 0.031, "sine");
      }
      if (local === 0 && bar % 2 === 1) {
        this.bell(this.sparkle[Math.floor(step / 16) % this.sparkle.length], when + 0.12, 0.028, -0.28);
      }
      if (step % 32 === 27) {
        this.noiseBurst(when, 0.15, 0.018, 1500, 0.12);
      }
    }

    async toggleMute() {
      if (!this.started) {
        await this.start();
      }
      this.muted = !this.muted;
      if (this.master && this.context) {
        this.master.gain.cancelScheduledValues(this.context.currentTime);
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.55, this.context.currentTime, 0.025);
      }
      return this.muted;
    }

    level() {
      if (!this.analyser) return 0;
      this.analyser.getByteTimeDomainData(this.audioData);
      let sum = 0;
      for (let i = 0; i < this.audioData.length; i += 1) {
        const value = (this.audioData[i] - 128) / 128;
        sum += value * value;
      }
      return Math.sqrt(sum / this.audioData.length);
    }

    stop() {
      if (this.timer) window.clearInterval(this.timer);
      this.timer = null;
      if (this.context && this.context.state !== "closed") {
        this.context.close();
      }
      this.started = false;
    }
  }

  return new ToyAudio();
}

function createEnvironmentMap(renderer) {
  const random = mulberry32(53491);
  const source = makeCanvasTexture(
    2048,
    1024,
    (context, width, height) => {
      const sky = context.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#020405");
      sky.addColorStop(0.34, "#071311");
      sky.addColorStop(0.52, "#162a26");
      sky.addColorStop(0.64, "#301a12");
      sky.addColorStop(1, "#090806");
      context.fillStyle = sky;
      context.fillRect(0, 0, width, height);
      const moon = context.createRadialGradient(width * 0.72, height * 0.28, 2, width * 0.72, height * 0.28, width * 0.19);
      moon.addColorStop(0, "rgba(225,240,215,0.9)");
      moon.addColorStop(0.06, "rgba(174,214,201,0.28)");
      moon.addColorStop(1, "rgba(36,70,66,0)");
      context.fillStyle = moon;
      context.fillRect(0, 0, width, height);
      context.fillStyle = "#dbe9d1";
      context.beginPath();
      context.arc(width * 0.72, height * 0.28, 24, 0, TAU);
      context.fill();
      for (let i = 0; i < 8; i += 1) {
        const x = width * (0.06 + i * 0.12);
        const warmth = i % 2 ? "rgba(255,153,77,0.34)" : "rgba(90,159,144,0.2)";
        const glow = context.createRadialGradient(x, height * 0.48, 2, x, height * 0.48, 150);
        glow.addColorStop(0, warmth);
        glow.addColorStop(1, "rgba(0,0,0,0)");
        context.fillStyle = glow;
        context.fillRect(x - 180, height * 0.28, 360, 400);
      }
      context.fillStyle = "rgba(168,40,30,0.14)";
      context.fillRect(0, height * 0.56, width, height * 0.2);
      for (let i = 0; i < 320; i += 1) {
        context.globalAlpha = 0.05 + random() * 0.18;
        context.fillStyle = random() > 0.55 ? "#e8c481" : "#78a99b";
        context.fillRect(random() * width, random() * height * 0.56, 1 + random() * 3, 1 + random() * 3);
      }
      context.globalAlpha = 1;
    },
    { repeat: [1, 1], anisotropy: 4 },
  );
  source.mapping = THREE.EquirectangularReflectionMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const target = pmrem.fromEquirectangular(source);
  pmrem.dispose();
  source.dispose();
  return target.texture;
}

function createLighting(scene, ride) {
  const ambient = new THREE.AmbientLight(0x50665d, 0.5);
  scene.add(ambient);
  const hemisphere = new THREE.HemisphereLight(0x8eb1a5, 0x3b130b, 0.68);
  scene.add(hemisphere);
  const moon = new THREE.DirectionalLight(0xbad4c8, 2.65);
  moon.position.set(-8.4, 13.2, -7.8);
  moon.target.position.set(0, 3.2, 1.4);
  moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048);
  moon.shadow.camera.left = -17;
  moon.shadow.camera.right = 17;
  moon.shadow.camera.top = 17;
  moon.shadow.camera.bottom = -8;
  moon.shadow.camera.near = 1;
  moon.shadow.camera.far = 40;
  moon.shadow.bias = -0.00045;
  moon.shadow.normalBias = 0.035;
  scene.add(moon, moon.target);

  const warmSpot = new THREE.SpotLight(0xffc184, 540, 34, Math.PI * 0.24, 0.9, 2);
  warmSpot.position.set(7.6, 10.5, 11.5);
  warmSpot.target.position.set(0, 3.5, 0.4);
  warmSpot.castShadow = true;
  warmSpot.shadow.mapSize.set(1536, 1536);
  warmSpot.shadow.bias = -0.00055;
  warmSpot.shadow.normalBias = 0.03;
  scene.add(warmSpot, warmSpot.target);

  const rimSpot = new THREE.SpotLight(0x87b8aa, 330, 30, Math.PI * 0.3, 1, 2);
  rimSpot.position.set(-9.4, 8.5, -9);
  rimSpot.target.position.set(0, 2.7, 0);
  scene.add(rimSpot, rimSpot.target);

  const wash = new THREE.PointLight(0xc06a3d, 70, 18, 2);
  wash.position.set(0, 9.6, 2.5);
  scene.add(wash);

  const rideKey = new THREE.PointLight(0xff9a6e, 18, 8, 2);
  rideKey.position.set(-2.4, 4.4, 3.4);
  scene.add(rideKey);
  const faceFill = new THREE.PointLight(0xffe0c6, 11, 6.5, 2);
  faceFill.position.set(1.5, 5.35, 4.8);
  scene.add(faceFill);
  return { ambient, hemisphere, moon, warmSpot, rimSpot, wash, rideKey, faceFill };
}

const DreamGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uResolution;
    varying vec2 vUv;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float radial = length(centered * vec2(1.0, 1.12));
      vec2 dir = normalize(centered + vec2(0.00001));
      float chromatic = 0.00075 * (0.2 + radial * 1.5);
      float red = texture2D(tDiffuse, vUv + dir * chromatic).r;
      float green = texture2D(tDiffuse, vUv).g;
      float blue = texture2D(tDiffuse, vUv - dir * chromatic).b;
      vec3 color = vec3(red, green, blue);

      float luma = dot(color, vec3(0.299, 0.587, 0.114));
      color += vec3(0.014, 0.005, -0.004) * (1.0 - luma);
      color *= vec3(1.012, 1.0, 0.973);

      float vignette = 1.0 - smoothstep(0.26, 0.88, radial);
      color *= mix(0.61, 1.0, vignette);

      float scan = sin(vUv.y * uResolution.y * 0.82 + uTime * 3.1) * 0.0036;
      float grain = hash21(vUv * uResolution + floor(uTime * 24.0) * 17.13) - 0.5;
      color += scan + grain * 0.018;

      float vignetteWarm = smoothstep(0.9, 0.2, radial) * 0.012;
      color += vec3(vignetteWarm, vignetteWarm * 0.35, 0.0);
      gl_FragColor = vec4(color, 1.0);
    }
  `,
};

function nonlinearRock(t, offset = 0) {
  const local = t + offset;
  const cycle = (local * 0.128 + 0.37) % 1;
  const joltPhase = fract(local / 8.7 + 0.13);
  const jolt =
    joltPhase < 0.11
      ? Math.exp(-joltPhase * 34) * Math.sin(joltPhase * 92 + 0.4) * 0.14
      : Math.sin(joltPhase * 1.2) * 0.0007;
  const hitch = Math.sin(local * 1.34 + 0.6) > 0.91 ? Math.sin(local * 26) * 0.018 : 0;
  const roll =
    Math.sin(local * 0.88 + 0.3) * 0.071 +
    Math.sin(local * 1.77 + 1.3) * 0.025 +
    Math.sin(local * 3.31 + 0.4) * 0.008 +
    jolt +
    hitch +
    cycle * 0.0001;
  const pitch =
    Math.sin(local * 0.57 + 2.15) * 0.038 +
    Math.sin(local * 1.36 + 0.2) * 0.014 +
    Math.sin(local * 2.51 + 1.7) * 0.005 +
    jolt * 0.42;
  const yaw =
    Math.sin(local * 0.43 + 1.25) * 0.035 +
    Math.sin(local * 1.14 + 2.2) * 0.012 +
    jolt * 0.18;
  const bob =
    Math.sin(local * 1.86 + 0.4) * 0.014 +
    Math.sin(local * 0.51) * 0.01 +
    Math.abs(jolt) * 0.18;
  return { roll, pitch, yaw, bob, jolt };
}

class QinRideExperience {
  constructor(canvas) {
    this.canvas = canvas;
    this.ready = false;
    this.started = false;
    this.frameCount = 0;
    this.time = 0;
    this.lastFrameTime = performance.now();
    this.lastInteraction = 0;
    this.fpsAccumulator = 0;
    this.fpsFrames = 0;
    this.bulbSignature = 0;
    this.stats = { meshCount: 0, triangleCount: 0, faceFeatureCount: 0 };
    this.quality = "high";
    this.init();
  }

  init() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: "high-performance",
      stencil: false,
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const gl = this.renderer.getContext();
    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    this.rendererName = debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : "";
    this.softwareRenderer = /swiftshader|llvmpipe|software/i.test(this.rendererName);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x040707);
    this.scene.fog = new THREE.FogExp2(0x07100f, 0.0165);

    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 120);
    this.camera.position.set(4.0, 6.35, 10.6);
    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.target.set(0, 3.55, 0.25);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.enablePan = false;
    this.controls.minDistance = 7.2;
    this.controls.maxDistance = 26;
    this.controls.minPolarAngle = 0.28;
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.rotateSpeed = 0.5;
    this.controls.zoomSpeed = 0.65;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.24;
    this.controls.addEventListener("start", () => {
      this.lastInteraction = this.time;
      this.controls.autoRotate = false;
    });
    this.controls.addEventListener("end", () => {
      this.lastInteraction = this.time;
    });

    this.atlas = new Atelier(this.renderer);
    this.scene.environment = createEnvironmentMap(this.renderer);
    this.scene.environmentIntensity = 0.65;
    this.palace = createPalace(this.atlas);
    this.scene.add(this.palace.group);
    this.ride = createSheepRide(this.atlas, this.palace.daisTop);
    this.scene.add(this.ride.tilt);
    this.emperor = createEmperor(this.atlas);
    this.emperor.group.position.set(0, 1.02, -0.33);
    this.emperor.group.scale.setScalar(1.1);
    this.emperor.group.rotation.y = 0.02;
    this.ride.root.add(this.emperor.group);
    this.emperorState = {
      torsoX: 0,
      torsoZ: 0,
      headX: 0,
      headZ: 0,
      lastRoll: 0,
    };

    const contactShadowMaterial = new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      color: 0x000000,
    });
    const contactShadow = addObject(
      this.scene,
      new THREE.PlaneGeometry(5.3, 4.5),
      contactShadowMaterial,
      {
        x: 0,
        y: this.palace.daisTop + 0.04,
        z: 0.25,
        rotation: [-Math.PI / 2, 0, 0],
        renderOrder: 2,
      },
    );
    contactShadow.name = "ride-contact-shadow";

    this.lighting = createLighting(this.scene, this.ride);
    this.audio = createToyAudio();
    this.setupComposer();
    this.collectStats();
    if (this.softwareRenderer) {
      this.setQuality("balanced", false);
    }
    this.bindUI();
    this.bindResize();
    this.clock = new THREE.Clock();
    this.animate = this.animate.bind(this);
    this.renderer.setAnimationLoop(this.animate);
    this.exposeDiagnostics();
  }

  setupComposer() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);
    this.ssaoPass = new SSAOPass(this.scene, this.camera, width, height);
    this.ssaoPass.kernelRadius = 11;
    this.ssaoPass.minDistance = 0.003;
    this.ssaoPass.maxDistance = 0.19;
    this.ssaoPass.output = SSAOPass.OUTPUT.Default;
    this.composer.addPass(this.ssaoPass);
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.38, 0.55, 0.88);
    this.composer.addPass(this.bloomPass);
    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);
    this.gradePass = new ShaderPass(DreamGradeShader);
    this.gradePass.uniforms.uResolution.value.set(width, height);
    this.gradePass.renderToScreen = true;
    this.composer.addPass(this.gradePass);
  }

  collectStats() {
    let meshCount = 0;
    let triangleCount = 0;
    const seenGeometries = new Map();
    this.scene.traverse((object) => {
      if (!object.isMesh && !object.isSprite && !object.isPoints) return;
      if (object.isMesh) {
        meshCount += 1;
        const geometry = object.geometry;
        let triangles = seenGeometries.get(geometry);
        if (triangles === undefined) {
          triangles = geometry.index ? geometry.index.count / 3 : geometry.attributes.position.count / 3;
          seenGeometries.set(geometry, triangles);
        }
        triangleCount += triangles * (object.isInstancedMesh ? object.count : 1);
      }
    });
    this.stats.meshCount = meshCount;
    this.stats.triangleCount = Math.round(triangleCount);
    this.stats.faceFeatureCount = this.emperor.featureCount;
  }

  setQuality(mode, notify = true) {
    this.quality = mode;
    if (mode === "high") {
      this.ssaoPass.enabled = true;
      this.bloomPass.enabled = true;
      this.composer.setPixelRatio?.(Math.min(window.devicePixelRatio || 1, 1.5));
    } else if (mode === "balanced") {
      this.ssaoPass.enabled = false;
      this.bloomPass.enabled = true;
      this.composer.setPixelRatio?.(Math.min(window.devicePixelRatio || 1, 1.22));
    } else {
      this.ssaoPass.enabled = false;
      this.bloomPass.enabled = false;
      this.composer.setPixelRatio?.(1);
    }
    this.resize();
    if (notify) this.toast(mode === "high" ? "画质 · 宫灯全开" : mode === "balanced" ? "画质 · 夜色均衡" : "画质 · 省电小灯");
  }

  cycleQuality() {
    const order = ["high", "balanced", "low"];
    const next = order[(order.indexOf(this.quality) + 1) % order.length];
    this.setQuality(next);
  }

  bindUI() {
    const startButton = document.querySelector("#startButton");
    const soundButton = document.querySelector("#soundButton");
    const resetButton = document.querySelector("#resetButton");
    const qualityButton = document.querySelector("#qualityButton");
    const fullButton = document.querySelector("#fullButton");
    const boot = document.querySelector("#boot");
    const bootStatus = document.querySelector("#bootStatus");
    const bootBar = document.querySelector("#bootBar");
    startButton.disabled = false;
    bootStatus.textContent = "宫门已开，等待投币";
    bootBar.style.width = "100%";
    window.setTimeout(() => boot.classList.add("hidden"), 650);

    const start = async () => {
      if (!this.started) {
        this.started = true;
        document.body.classList.add("started");
        document.querySelector("#startOverlay").classList.add("dismissed");
        await this.audio.start();
        this.controls.autoRotate = true;
        this.controls.autoRotateSpeed = 0.13;
        this.toast("投币成功 · 小朋友请勿将头手伸出");
        this.ready = true;
      }
    };
    startButton.addEventListener("click", start);
    this.canvas.addEventListener("pointerdown", () => {
      if (!this.started) return;
    });
    soundButton.addEventListener("click", async () => {
      const muted = await this.audio.toggleMute();
      soundButton.classList.toggle("muted", muted);
      soundButton.setAttribute("aria-label", muted ? "打开声音" : "关闭声音");
      this.toast(muted ? "声音已关闭" : "儿童音乐已开启");
    });
    resetButton.addEventListener("click", () => this.resetCamera());
    qualityButton.addEventListener("click", () => this.cycleQuality());
    fullButton.addEventListener("click", async () => {
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        } else {
          await document.exitFullscreen();
        }
      } catch {
        this.toast("此浏览器未允许全屏");
      }
    });
    window.addEventListener("keydown", (event) => {
      if (event.code === "Space") {
        event.preventDefault();
        if (!this.started) {
          start();
        } else {
          soundButton.click();
        }
      }
      if (event.code === "KeyR") this.resetCamera();
    });
  }

  resetCamera() {
    this.camera.position.set(4.0, 6.35, 10.6);
    this.controls.target.set(0, 3.55, 0.25);
    this.controls.autoRotate = false;
    this.lastInteraction = this.time;
    this.toast("镜头归位");
  }

  resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.composer.setSize(width, height);
    this.gradePass.uniforms.uResolution.value.set(width, height);
  }

  bindResize() {
    let timeout = 0;
    window.addEventListener("resize", () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => this.resize(), 120);
    });
  }

  toast(message) {
    const toast = document.querySelector("#toast");
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2200);
  }

  update(time, dt) {
    const motion = nonlinearRock(time, 0.35);
    this.ride.tilt.rotation.z = motion.roll;
    this.ride.tilt.rotation.x = motion.pitch;
    this.ride.tilt.rotation.y = motion.yaw;
    this.ride.tilt.position.y = this.palace.daisTop + 0.015 + Math.abs(motion.bob) * 0.22;
    this.ride.root.position.y = 1.16 + motion.bob * 0.12;

    this.ride.animated.wheelGroups.forEach((wheel, index) => {
      wheel.rotation.x =
        Math.sin(time * 1.15 + index * 0.8) * 0.54 +
        Math.sin(time * 0.36 + index * 1.7) * 0.18 +
        motion.roll * (index % 2 ? -1.2 : 1.2);
    });
    this.ride.animated.head.rotation.z = -motion.roll * 0.34 + Math.sin(time * 1.3) * 0.018;
    this.ride.animated.head.rotation.x = Math.sin(time * 0.9 + 1.4) * 0.025 + motion.pitch * 0.4;
    this.ride.animated.head.rotation.y = Math.sin(time * 0.41) * 0.035;
    this.ride.animated.ears.forEach((ear, index) => {
      ear.rotation.x = Math.sin(time * 2.2 + index * 1.8) * 0.065 + motion.jolt * 0.2;
    });
    this.ride.animated.body.scale.y = 1 + Math.sin(time * 2.04 + 0.7) * 0.006 + Math.abs(motion.jolt) * 0.025;
    this.ride.animated.ears.forEach((ear, index) => {
      ear.rotation.z = (index === 0 ? -1 : 1) * (0.44 + Math.sin(time * 1.7 + index) * 0.035);
    });
    this.ride.animated.sign.rotation.z = Math.sin(time * 1.7) * 0.018 + motion.roll * 0.1;

    this.bulbSignature = 0;
    this.ride.animated.bulbs.forEach((bulb) => {
      const wave = fract((time * 0.55 - bulb.index * 0.095) % 1);
      const chase = smoothstep(0.06, 0.22, wave) * (1 - smoothstep(0.34, 0.7, wave));
      const pulse = 0.45 + 0.55 * Math.sin(time * bulb.speed + bulb.phase);
      const flicker =
        bulb.fault > 0 && Math.sin(time * 17.3 + bulb.phase * 3.1) > 0.92 ? 0.18 : 1;
      const intensity = (0.32 + chase * 7.2 + Math.max(0, pulse) * 1.8) * flicker;
      bulb.mesh.material.color
        .copy(bulb.baseColor)
        .multiplyScalar(0.35 + chase * 0.5 + Math.max(0, pulse) * 0.15);
      bulb.glow.material.opacity = 0.06 + Math.min(0.5, intensity * 0.04);
      const glowScale = 0.34 + Math.min(0.7, intensity * 0.062);
      bulb.glow.scale.setScalar(glowScale);
      this.bulbSignature += intensity * (1 + Math.sin(bulb.index * 0.9));
    });
    this.ride.animated.lightHeads.forEach((item, index) => {
      const phase = 0.5 + 0.5 * Math.sin(time * (1.4 + index * 0.17) + item.phase);
      item.light.intensity = 1.4 + phase * 5.4;
      item.light.color.copy(item.color).offsetHSL(Math.sin(time * 0.22 + index) * 0.03, 0, 0);
    });

    const state = this.emperorState;
    const targetTorsoX = motion.pitch * 0.82 + Math.sin(time * 0.8 + 0.3) * 0.01 + 0.012;
    const targetTorsoZ = -motion.roll * 0.58 + Math.sin(time * 1.06 + 0.8) * 0.007;
    state.torsoX = damp(state.torsoX, targetTorsoX, 5.5, dt);
    state.torsoZ = damp(state.torsoZ, targetTorsoZ, 4.2, dt);
    state.headX = damp(state.headX, -motion.pitch * 0.48 + Math.sin(time * 0.95 + 1.2) * 0.013, 3.2, dt);
    state.headZ = damp(state.headZ, -motion.roll * 0.33 + Math.sin(time * 1.1 + 0.3) * 0.008, 2.8, dt);
    this.emperor.torso.rotation.x = state.torsoX;
    this.emperor.torso.rotation.z = state.torsoZ;
    this.emperor.head.rotation.x = state.headX;
    this.emperor.head.rotation.z = state.headZ;
    this.emperor.head.rotation.y = Math.sin(time * 0.36 + 0.2) * 0.035;
    this.emperor.leftArm.rotation.x = -motion.pitch * 0.25 + Math.sin(time * 0.7) * 0.008;
    this.emperor.rightArm.rotation.x = -motion.pitch * 0.25 - Math.sin(time * 0.7) * 0.008;
    this.emperor.leftArm.rotation.z = motion.roll * 0.15;
    this.emperor.rightArm.rotation.z = motion.roll * 0.15;
    const sway = motion.roll * 0.1 + Math.sin(time * 0.63 + 2.1) * 0.025;
    this.emperor.crownCurtain.rotation.z = damp(this.emperor.crownCurtain.rotation.z, sway, 3.1, dt);
    this.emperor.crownCurtain.rotation.x = damp(
      this.emperor.crownCurtain.rotation.x,
      -motion.pitch * 0.18 + Math.sin(time * 0.9 + 0.4) * 0.02,
      2.7,
      dt,
    );
    this.emperor.eyelids.forEach((lid) => {
      const blinkCycle = fract((time + lid.phase) / 4.9);
      const blink = blinkCycle < 0.035 ? Math.sin((blinkCycle / 0.035) * Math.PI) : 0;
      lid.mesh.rotation.x = -0.44 + blink * 0.63;
      lid.mesh.position.y = 0.014 + blink * 0.012;
    });
    this.emperor.mouth.rotation.x = motion.jolt * 0.8 + Math.sin(time * 0.7) * 0.015;
    this.emperor.ribbons.forEach((ribbon, index) => {
      ribbon.rotation.x = 0.15 + Math.sin(time * 0.8 + index) * 0.055 + motion.jolt * 0.16;
      ribbon.rotation.z = (index ? -1 : 1) * 0.08 + Math.sin(time * 1.1 + index) * 0.045;
    });

    this.palace.animated.banners.forEach((banner, index) => {
      const position = banner.geometry.attributes.position;
      const base = banner.userData.basePositions;
      for (let i = 0; i < position.count; i += 1) {
        const x = base[i * 3];
        const y = base[i * 3 + 1];
        const weight = clamp((3.3 - y) / 6.6, 0, 1);
        const wave = Math.sin(time * 0.72 + y * 0.58 + x * 1.6 + index * 1.7) * 0.13 * weight;
        const twist = Math.sin(time * 1.25 + x * 3.1 + y * 0.18) * 0.028 * weight;
        position.setZ(i, base[i * 3 + 2] + wave + twist);
        position.setX(i, x + Math.sin(time * 0.43 + y * 0.3 + index) * 0.025 * weight);
      }
      position.needsUpdate = true;
      banner.geometry.computeVertexNormals();
    });
    this.palace.animated.flames.forEach((flame, index) => {
      const phase = flame.userData.phase;
      const speed = flame.userData.speed;
      const pulse = 0.72 + Math.sin(time * speed * 3.2 + phase) * 0.18 + Math.sin(time * speed * 7.7 + phase * 2) * 0.07;
      flame.scale.set(
        flame.userData.baseScale.x * pulse,
        flame.userData.baseScale.y * (0.85 + pulse * 0.3),
        1,
      );
      flame.material.opacity = 0.62 + pulse * 0.27;
      flame.position.x += Math.sin(time * 2.1 + index) * 0.0004;
    });
    this.palace.animated.braziers.forEach((brazier) => {
      brazier.light.intensity = 13 + Math.sin(time * 7.2 + brazier.phase) * 2.8 + Math.sin(time * 13.1 + brazier.phase) * 1.3;
      brazier.glow.material.opacity = 0.2 + Math.sin(time * 5.3 + brazier.phase) * 0.035;
    });
    this.palace.animated.lanterns.forEach((lantern) => {
      const flicker = 0.96 + Math.sin(time * 5.1 + lantern.phase) * 0.035 + Math.sin(time * 13.4 + lantern.phase) * 0.012;
      lantern.material.emissiveIntensity = 1.5 * flicker;
      lantern.light.intensity = 5.8 * flicker;
      lantern.glow.material.opacity = 0.2 * flicker;
      lantern.group.rotation.z = Math.sin(time * 0.52 + lantern.phase) * 0.015;
    });
    this.palace.animated.dust.forEach((item, index) => {
      if (item.object.isPoints) {
        item.object.rotation.y = time * 0.005;
        item.object.position.y = Math.sin(time * 0.18) * 0.12;
        item.object.material.opacity = 0.31 + Math.sin(time * 0.35) * 0.04;
      } else if (item.object.isSprite) {
        item.object.position.x = item.object.userData.baseX + Math.sin(time * item.object.userData.speed + item.object.userData.phase) * 1.3;
        item.object.material.opacity = 0.055 + (0.5 + 0.5 * Math.sin(time * 0.2 + index)) * 0.045;
      }
    });

    if (this.started && time - this.lastInteraction > 7) {
      this.controls.autoRotate = true;
      this.controls.autoRotateSpeed = 0.13;
    }
    if (!this.started && time > 2.3) {
      this.controls.autoRotate = true;
      this.controls.autoRotateSpeed = 0.1;
    }
    this.controls.update();
    this.lighting.rideKey.intensity = 14 + Math.sin(time * 1.7) * 2 + this.bulbSignature * 0.008;
  }

  animate() {
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;
    this.time += dt;
    this.update(this.time, dt);
    this.gradePass.uniforms.uTime.value = this.time;
    this.composer.render(dt);
    this.frameCount += 1;
    this.renderer.setAnimationLoop(this.animate);
    if (this.frameCount === 1) {
      this.ready = true;
      document.body.classList.add("scene-ready");
    }
    this.fpsAccumulator += dt;
    this.fpsFrames += 1;
    if (this.fpsAccumulator > 0.6) {
      const fps = Math.round(this.fpsFrames / this.fpsAccumulator);
      const fpsEl = document.querySelector("#fps");
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;
      this.fpsAccumulator = 0;
      this.fpsFrames = 0;
      const timecode = document.querySelector("#timecode");
      if (timecode) {
        const total = 3 * 3600 + 17 * 60 + 42 + Math.floor(this.time);
        const hours = String(Math.floor(total / 3600) % 24).padStart(2, "0");
        const minutes = String(Math.floor(total / 60) % 60).padStart(2, "0");
        const seconds = String(total % 60).padStart(2, "0");
        timecode.textContent = `1997-08-17  ${hours}:${minutes}:${seconds}`;
      }
    }
  }

  exposeDiagnostics() {
    window.__QIN_RIDE__ = {
      get ready() {
        return window.qinRideExperience?.ready ?? false;
      },
      get camera() {
        return window.qinRideExperience.camera;
      },
      diagnostics: () => {
        const experience = window.qinRideExperience;
        return {
          ready: experience.ready,
          started: experience.started,
          quality: experience.quality,
          renderer: experience.rendererName,
          meshCount: experience.stats.meshCount,
          triangleCount: experience.stats.triangleCount,
          faceFeatureCount: experience.stats.faceFeatureCount,
          frameCount: experience.frameCount,
          rideRock: experience.ride.tilt.rotation.z,
          ridePitch: experience.ride.tilt.rotation.x,
          bulbSignature: experience.bulbSignature,
          audioStarted: experience.audio.started,
          muted: experience.audio.muted,
          audioState: experience.audio.context?.state || "none",
          audioLevel: experience.audio.level?.() || 0,
          cameraDistance: experience.camera.position.distanceTo(experience.controls.target),
        };
      },
      resetCamera: () => window.qinRideExperience.resetCamera(),
    };
    window.qinRideExperience = this;
  }
}

function showFatalError(error) {
  console.error(error);
  const fallback = document.querySelector("#fallback");
  const boot = document.querySelector("#boot");
  const overlay = document.querySelector("#startOverlay");
  if (fallback) fallback.hidden = false;
  if (boot) boot.classList.add("hidden");
  if (overlay) overlay.classList.add("dismissed");
  const message = fallback?.querySelector("p");
  if (message) message.textContent = `场景初始化失败：${error?.message || error}`;
}

try {
  if (!document.createElement("canvas").getContext("webgl2")) {
    throw new Error("当前浏览器没有可用的 WebGL 2 上下文");
  }
  const experience = new QinRideExperience(document.querySelector("#scene"));
  window.qinRideExperience = experience;
} catch (error) {
  showFatalError(error);
}
