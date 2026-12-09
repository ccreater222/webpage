import * as THREE from 'three';

export interface SceneTextureLibrary {
  emperorSkinMap: THREE.CanvasTexture;
  emperorSkinRoughness: THREE.CanvasTexture;
  emperorIrisMap: THREE.CanvasTexture;
  imperialBrocadeMap: THREE.CanvasTexture;
  imperialBrocadeBump: THREE.CanvasTexture;
  imperialBrocadeRoughness: THREE.CanvasTexture;
  imperialTrimMap: THREE.CanvasTexture;
  weatheredPlasticMap: THREE.CanvasTexture;
  weatheredPlasticRoughness: THREE.CanvasTexture;
  weatheredPlasticBump: THREE.CanvasTexture;
  goatDecalSideMap: THREE.CanvasTexture;
  goatDashboardMap: THREE.CanvasTexture;
  coinPlateMap: THREE.CanvasTexture;
  palaceStoneMap: THREE.CanvasTexture;
  palaceStoneBump: THREE.CanvasTexture;
  palaceStoneRoughness: THREE.CanvasTexture;
  dragonRampMap: THREE.CanvasTexture;
  dragonRampBump: THREE.CanvasTexture;
  vermilionWoodMap: THREE.CanvasTexture;
  vermilionWoodBump: THREE.CanvasTexture;
  bronzePatinaMap: THREE.CanvasTexture;
  bronzePatinaBump: THREE.CanvasTexture;
  imperialScreenMap: THREE.CanvasTexture;
  carpetMap: THREE.CanvasTexture;
  bannerMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  smokeWispMap: THREE.CanvasTexture;
  dispose: () => void;
}

// Deterministic PRNG so procedural weathering and stone textures never flicker or change randomly
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finishTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates high-detail organic East Asian imperial skin texture mapped to our custom head UV.
 * Head UV: u=0.5 is front face center (nose), v=0.5 is eye/nose mid-level.
 */
function createEmperorSkinTextures(maxAniso: number) {
  const [cCol, ctx] = makeCanvas(512, 512);
  const [cRough, rCtx] = makeCanvas(512, 512);
  const rng = mulberry32(22101);

  // Base warm-bronze imperial skin tone with natural subsurface gradation
  const baseGrad = ctx.createLinearGradient(0, 0, 0, 512);
  baseGrad.addColorStop(0, '#b5845d');
  baseGrad.addColorStop(0.35, '#c8976e');
  baseGrad.addColorStop(0.65, '#be8b62');
  baseGrad.addColorStop(1, '#9c6c4a');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Roughness base (skin oiliness varies: T-zone shinier, cheeks/jaw softer)
  rCtx.fillStyle = '#9a9a9a';
  rCtx.fillRect(0, 0, 512, 512);

  // Subtle forehead warmth and slight age shading
  const addSoftPatch = (
    target: CanvasRenderingContext2D,
    x: number,
    y: number,
    rx: number,
    ry: number,
    color: string,
  ) => {
    target.save();
    target.translate(x, y);
    target.scale(1, ry / rx);
    const g = target.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    target.fillStyle = g;
    target.beginPath();
    target.arc(0, 0, rx, 0, Math.PI * 2);
    target.fill();
    target.restore();
  };

  // Cheek warmth (left & right around u=0.5 ± 0.085)
  addSoftPatch(ctx, 212, 290, 42, 32, 'rgba(182, 95, 72, 0.24)');
  addSoftPatch(ctx, 300, 290, 42, 32, 'rgba(182, 95, 72, 0.24)');
  // Nose bridge & tip warmth
  addSoftPatch(ctx, 256, 275, 22, 36, 'rgba(188, 108, 82, 0.22)');
  // Orbital socket subtle shadow (gives deep-set dignified eyes)
  addSoftPatch(ctx, 224, 248, 28, 18, 'rgba(92, 58, 42, 0.28)');
  addSoftPatch(ctx, 288, 248, 28, 18, 'rgba(92, 58, 42, 0.28)');
  // Subtle forehead brow tension lines
  ctx.strokeStyle = 'rgba(115, 74, 50, 0.22)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(212, 198 + i * 9);
    ctx.quadraticCurveTo(256, 193 + i * 9, 300, 198 + i * 9);
    ctx.stroke();
  }
  // Glabella stern frown lines between brows
  ctx.strokeStyle = 'rgba(98, 60, 40, 0.30)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(250, 224);
  ctx.lineTo(251, 242);
  ctx.moveTo(262, 224);
  ctx.lineTo(261, 242);
  ctx.stroke();

  // Nasolabial folds (authentic dignified middle-aged Emperor)
  ctx.strokeStyle = 'rgba(105, 65, 44, 0.25)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(234, 284);
  ctx.quadraticCurveTo(222, 308, 226, 336);
  ctx.moveTo(278, 284);
  ctx.quadraticCurveTo(290, 308, 286, 336);
  ctx.stroke();

  // Natural lips tint around u=0.5, v~0.635 (y~325)
  addSoftPatch(ctx, 256, 326, 26, 11, 'rgba(154, 72, 62, 0.52)');
  ctx.strokeStyle = 'rgba(84, 34, 28, 0.55)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(234, 327);
  ctx.quadraticCurveTo(256, 322, 278, 327);
  ctx.stroke();

  // Subtle beard shadow on upper lip & jaw
  addSoftPatch(ctx, 256, 314, 30, 10, 'rgba(55, 44, 38, 0.22)');
  addSoftPatch(ctx, 256, 360, 44, 22, 'rgba(55, 44, 38, 0.18)');

  // Dark hairline along back/top of skull
  const hairGrad = ctx.createLinearGradient(0, 0, 0, 185);
  hairGrad.addColorStop(0, '#161414');
  hairGrad.addColorStop(0.75, '#1d1917');
  hairGrad.addColorStop(1, 'rgba(29,25,23,0)');
  ctx.fillStyle = hairGrad;
  ctx.fillRect(0, 0, 512, 185);

  // Fine organic skin pores & micro-variation
  for (let i = 0; i < 4200; i++) {
    const x = rng() * 512;
    const y = 140 + rng() * 340;
    const v = rng() > 0.5 ? 'rgba(255,235,210,0.06)' : 'rgba(92,58,36,0.07)';
    ctx.fillStyle = v;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  // Roughness: nose & forehead slightly oilier (darker = smoother)
  addSoftPatch(rCtx, 256, 268, 22, 38, 'rgba(85,85,85,0.65)');
  addSoftPatch(rCtx, 256, 205, 50, 26, 'rgba(95,95,95,0.5)');
  addSoftPatch(rCtx, 256, 326, 24, 10, 'rgba(72,72,72,0.7)');

  const map = finishTexture(cCol, true, maxAniso);
  map.wrapS = THREE.ClampToEdgeWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  const rough = finishTexture(cRough, false, maxAniso);
  rough.wrapS = THREE.ClampToEdgeWrapping;
  rough.wrapT = THREE.ClampToEdgeWrapping;
  return { map, rough };
}

function createEmperorIrisTexture(maxAniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  // Warm realistic sclera
  const sclera = ctx.createRadialGradient(128, 128, 28, 128, 128, 128);
  sclera.addColorStop(0, '#f3ece4');
  sclera.addColorStop(0.6, '#e8ddd2');
  sclera.addColorStop(1, '#c8afa4');
  ctx.fillStyle = sclera;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle capillaries near outer edge
  ctx.strokeStyle = 'rgba(180, 90, 82, 0.16)';
  ctx.lineWidth = 1;
  for (let a = 0; a < 18; a++) {
    const ang = (a / 18) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(ang) * 124, 128 + Math.sin(ang) * 124);
    ctx.lineTo(128 + Math.cos(ang + 0.12) * 76, 128 + Math.sin(ang + 0.12) * 76);
    ctx.stroke();
  }

  // Deep East Asian obsidian-amber iris
  const irisR = 46;
  const irisGrad = ctx.createRadialGradient(128, 128, 12, 128, 128, irisR);
  irisGrad.addColorStop(0, '#140c08');
  irisGrad.addColorStop(0.45, '#3b2113');
  irisGrad.addColorStop(0.82, '#24140b');
  irisGrad.addColorStop(1, '#0e0805');
  ctx.fillStyle = irisGrad;
  ctx.beginPath();
  ctx.arc(128, 128, irisR, 0, Math.PI * 2);
  ctx.fill();

  // Radial iris fibers
  for (let i = 0; i < 64; i++) {
    const ang = (i / 64) * Math.PI * 2;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(130, 82, 42, 0.35)' : 'rgba(65, 36, 18, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(ang) * 17, 128 + Math.sin(ang) * 17);
    ctx.lineTo(128 + Math.cos(ang) * 42, 128 + Math.sin(ang) * 42);
    ctx.stroke();
  }

  // Pupil
  ctx.fillStyle = '#050404';
  ctx.beginPath();
  ctx.arc(128, 128, 18, 0, Math.PI * 2);
  ctx.fill();

  // Subtle moist corneal catchlight
  ctx.fillStyle = 'rgba(255, 250, 235, 0.72)';
  ctx.beginPath();
  ctx.arc(116, 114, 5.5, 0, Math.PI * 2);
  ctx.fill();

  const tex = finishTexture(c, true, maxAniso);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Qin Imperial Obsidian-Black Silk Brocade (玄衣) woven with bronze-gold cloud/Kui-dragon scrolls.
 */
function createImperialBrocadeTextures(maxAniso: number) {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBump, bCtx] = makeCanvas(size, size);
  const [cRough, rCtx] = makeCanvas(size, size);

  // Obsidian black woven silk base
  ctx.fillStyle = '#141317';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#505050';
  bCtx.fillRect(0, 0, size, size);
  // Matte silk roughness (~0.74 -> 188)
  rCtx.fillStyle = '#bcbcbc';
  rCtx.fillRect(0, 0, size, size);

  // Fine diagonal silk twill weave
  for (let y = 0; y < size; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(34,32,40,0.45)' : 'rgba(10,9,12,0.45)';
    ctx.fillRect(0, y, size, 2);
    bCtx.fillStyle = y % 8 === 0 ? '#5c5c5c' : '#464646';
    bCtx.fillRect(0, y, size, 2);
  }

  // Subtle woven vermilion-crimson & antique gold Qin geometric cloud-scroll (云雷纹 + 夔龙纹)
  const drawQinScroll = (
    tCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    scale: number,
    stroke: string,
    lw: number,
  ) => {
    tCtx.save();
    tCtx.translate(cx, cy);
    tCtx.scale(scale, scale);
    tCtx.strokeStyle = stroke;
    tCtx.lineWidth = lw;
    tCtx.lineCap = 'round';
    tCtx.lineJoin = 'round';

    // S-curve Kui dragon body
    tCtx.beginPath();
    tCtx.moveTo(-42, 0);
    tCtx.bezierCurveTo(-42, -30, -8, -32, 0, 0);
    tCtx.bezierCurveTo(8, 32, 42, 30, 42, 0);
    tCtx.stroke();

    // Archaic squared cloud spiral hooks (云雷纹)
    const spiral = (sx: number, sy: number, dir: number) => {
      tCtx.beginPath();
      tCtx.moveTo(sx, sy);
      tCtx.lineTo(sx + 16 * dir, sy);
      tCtx.lineTo(sx + 16 * dir, sy - 14 * dir);
      tCtx.lineTo(sx + 4 * dir, sy - 14 * dir);
      tCtx.lineTo(sx + 4 * dir, sy - 6 * dir);
      tCtx.lineTo(sx + 10 * dir, sy - 6 * dir);
      tCtx.stroke();
    };
    spiral(-30, -10, 1);
    spiral(30, 10, -1);

    // Central imperial medallion diamond
    tCtx.beginPath();
    tCtx.moveTo(0, -16);
    tCtx.lineTo(14, 0);
    tCtx.lineTo(0, 16);
    tCtx.lineTo(-14, 0);
    tCtx.closePath();
    tCtx.stroke();
    tCtx.restore();
  };

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const cx = col * 128 + (row % 2 === 0 ? 64 : 0);
      const cy = row * 128 + 64;
      // Crimson under-thread
      drawQinScroll(ctx, cx, cy, 1.0, 'rgba(138, 32, 24, 0.72)', 5.2);
      // Metallic bronze-gold embroidery thread
      drawQinScroll(ctx, cx, cy, 1.0, '#c79b44', 2.4);
      // Raised bump & shinier metallic thread roughness
      drawQinScroll(bCtx, cx, cy, 1.0, '#d8d8d8', 3.4);
      drawQinScroll(rCtx, cx, cy, 1.0, '#4a4a4a', 3.4);
    }
  }

  // Horizontal Qin fretwork border stripes
  const drawBorder = (y: number) => {
    ctx.fillStyle = '#6a1814';
    ctx.fillRect(0, y, size, 18);
    ctx.strokeStyle = '#d4aa52';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, y + 2, size, 14);
    bCtx.fillStyle = '#b4b4b4';
    bCtx.fillRect(0, y, size, 18);
    rCtx.fillStyle = '#5c5c5c';
    rCtx.fillRect(0, y, size, 18);
  };
  drawBorder(0);
  drawBorder(248);

  return {
    map: finishTexture(cCol, true, maxAniso, 2, 2),
    bump: finishTexture(cBump, false, maxAniso, 2, 2),
    rough: finishTexture(cRough, false, maxAniso, 2, 2),
  };
}

/**
 * Vermilion-Crimson & Gold Qin collar / sleeve / Bixi trim brocade (纁边)
 */
function createImperialTrimTexture(maxAniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 128);
  ctx.fillStyle = '#6d1712';
  ctx.fillRect(0, 0, 512, 128);

  // Obsidian edge piping
  ctx.fillStyle = '#151215';
  ctx.fillRect(0, 0, 512, 14);
  ctx.fillRect(0, 114, 512, 14);

  // Gold filigree borders
  ctx.fillStyle = '#d3a64b';
  ctx.fillRect(0, 15, 512, 4);
  ctx.fillRect(0, 109, 512, 4);

  // Repeating Qin geometric Hui-wen (回纹) & lozenge embroidery
  ctx.strokeStyle = '#dbb159';
  ctx.lineWidth = 3.2;
  for (let x = 0; x < 512; x += 64) {
    ctx.strokeRect(x + 8, 28, 48, 72);
    ctx.strokeRect(x + 18, 38, 28, 52);
    ctx.beginPath();
    ctx.moveTo(x + 32, 44);
    ctx.lineTo(x + 42, 64);
    ctx.lineTo(x + 32, 84);
    ctx.lineTo(x + 22, 64);
    ctx.closePath();
    ctx.stroke();
  }
  return finishTexture(c, true, maxAniso, 3, 1);
}

/**
 * Cheap weathered blow-molded white/cream HDPE plastic for the Pleasant Goat kiddie ride:
 * sun-yellowed patches, fine scuff scratches, dirt smudges near crevices, uneven patchy gloss!
 */
function createWeatheredPlasticTextures(maxAniso: number) {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cRough, rCtx] = makeCanvas(size, size);
  const [cBump, bCtx] = makeCanvas(size, size);
  const rng = mulberry32(99088);

  // Slightly aged off-white / cheap ivory plastic base
  ctx.fillStyle = '#e7e1cf';
  ctx.fillRect(0, 0, size, size);

  // Base semi-gloss cheap plastic roughness (~0.34 -> 86)
  rCtx.fillStyle = '#5c5c5c';
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Uneven UV sun-yellowing & age grime blotches
  for (let i = 0; i < 54; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 36 + rng() * 96;
    const g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r);
    const isGrime = rng() > 0.58;
    g.addColorStop(
      0,
      isGrime ? 'rgba(116, 105, 86, 0.24)' : 'rgba(216, 188, 122, 0.34)',
    );
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Matte worn cloudy patches in roughness
    const rg = rCtx.createRadialGradient(x, y, r * 0.1, x, y, r);
    rg.addColorStop(0, isGrime ? 'rgba(210,210,210,0.45)' : 'rgba(160,160,160,0.35)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    rCtx.fillStyle = rg;
    rCtx.beginPath();
    rCtx.arc(x, y, r, 0, Math.PI * 2);
    rCtx.fill();
  }

  // Street-side scuff marks, shoe-sole black rubs, and scratched plastic grooves
  for (let i = 0; i < 240; i++) {
    const x1 = rng() * size;
    const y1 = rng() * size;
    const len = 8 + rng() * 52;
    const ang = rng() * Math.PI * 2;
    const x2 = x1 + Math.cos(ang) * len;
    const y2 = y1 + Math.sin(ang) * len;
    const dark = rng() > 0.35;

    ctx.strokeStyle = dark
      ? `rgba(82, 76, 68, ${0.06 + rng() * 0.14})`
      : `rgba(255, 255, 250, ${0.15 + rng() * 0.15})`;
    ctx.lineWidth = 0.8 + rng() * 2.1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Scratches are rougher and indented in bump map
    rCtx.strokeStyle = 'rgba(220,220,220,0.55)';
    rCtx.lineWidth = 1.5;
    rCtx.beginPath();
    rCtx.moveTo(x1, y1);
    rCtx.lineTo(x2, y2);
    rCtx.stroke();

    bCtx.strokeStyle = dark ? 'rgba(40,40,40,0.42)' : 'rgba(205,205,205,0.32)';
    bCtx.lineWidth = 1.2;
    bCtx.beginPath();
    bCtx.moveTo(x1, y1);
    bCtx.lineTo(x2, y2);
    bCtx.stroke();
  }

  // Subtle blow-mold orange-peel grain
  for (let i = 0; i < 3500; i++) {
    const x = rng() * size;
    const y = rng() * size;
    bCtx.fillStyle = rng() > 0.5 ? 'rgba(150,150,150,0.22)' : 'rgba(105,105,105,0.22)';
    bCtx.fillRect(x, y, 2, 2);
  }

  return {
    map: finishTexture(cCol, true, maxAniso, 2, 2),
    rough: finishTexture(cRough, false, maxAniso, 2, 2),
    bump: finishTexture(cBump, false, maxAniso, 2, 2),
  };
}

/**
 * Nostalgic 2000s Chinese kiddie-ride side decal sticker (faded, sun-bleached, scuffed edges)
 */
function createGoatDecalSideTexture(maxAniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 256);
  const rng = mulberry32(4411);

  // Slightly yellowed glossy vinyl sticker background
  const bg = ctx.createLinearGradient(0, 0, 512, 256);
  bg.addColorStop(0, '#58b4e6');
  bg.addColorStop(0.55, '#86d2ee');
  bg.addColorStop(1, '#f4d562');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // White puffy clouds + rainbow stripe
  ctx.strokeStyle = '#ff6b81';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.arc(256, 280, 210, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.strokeStyle = '#ffd952';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(256, 280, 194, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.strokeStyle = '#5ee08a';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(256, 280, 180, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  // Cheerful stars
  const drawStar = (sx: number, sy: number, r: number, col: string) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 === 0 ? r : r * 0.45;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) ctx.moveTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr);
      else ctx.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
  };
  drawStar(72, 66, 24, '#ffe95c');
  drawStar(436, 72, 22, '#ff6d9a');
  drawStar(410, 195, 16, '#ffe95c');

  // Classic Chinese kiddie-ride bold bubble typography
  ctx.font = 'bold 54px "Microsoft YaHei", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#ffffff';
  ctx.strokeText('快乐喜羊羊', 256, 128);
  ctx.fillStyle = '#e83845';
  ctx.fillText('快乐喜羊羊', 256, 128);

  ctx.font = 'bold 28px "Microsoft YaHei", "PingFang SC", sans-serif';
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#ffffff';
  ctx.strokeText('爸爸妈妈我真棒 · 摇摇乐', 256, 186);
  ctx.fillStyle = '#1f5fb8';
  ctx.fillText('爸爸妈妈我真棒 · 摇摇乐', 256, 186);

  // Peeling & sun-bleached scratches over sticker
  ctx.fillStyle = 'rgba(240, 232, 205, 0.22)';
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 90; i++) {
    ctx.strokeStyle = `rgba(235, 228, 212, ${0.22 + rng() * 0.35})`;
    ctx.lineWidth = 1 + rng() * 2.5;
    const x = rng() * 512;
    const y = rng() * 256;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rng() - 0.5) * 42, y + (rng() - 0.5) * 28);
    ctx.stroke();
  }

  const tex = finishTexture(c, true, maxAniso);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Cheap kiddie ride dashboard graphic (fake cartoon gauges + weathered green LCD screen)
 */
function createGoatDashboardTexture(maxAniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 256);
  ctx.fillStyle = '#244f8c';
  ctx.fillRect(0, 0, 512, 256);

  // Faux retro cartoon CRT/LCD monitor window in center
  ctx.fillStyle = '#1a2c3a';
  ctx.fillRect(146, 26, 220, 140);
  const scrGrad = ctx.createLinearGradient(156, 36, 156, 156);
  scrGrad.addColorStop(0, '#58c9b9');
  scrGrad.addColorStop(0.6, '#90e38c');
  scrGrad.addColorStop(1, '#5ca856');
  ctx.fillStyle = scrGrad;
  ctx.fillRect(156, 36, 200, 120);

  // Little cartoon meadow hills & road on the fake screen
  ctx.fillStyle = '#f2da6b';
  ctx.beginPath();
  ctx.moveTo(230, 156);
  ctx.lineTo(250, 96);
  ctx.lineTo(266, 96);
  ctx.lineTo(292, 156);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('青青草原', 256, 72);

  // Left & Right toy sticker speedometers
  const drawGauge = (cx: number, cy: number, label: string) => {
    ctx.fillStyle = '#f5f0dc';
    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ff4b5c';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 24, cy - 22);
    ctx.stroke();
    ctx.fillStyle = '#333';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(label, cx, cy + 28);
  };
  drawGauge(76, 102, 'KM/H');
  drawGauge(436, 102, 'MUSIC');

  // Bottom instruction strip
  ctx.fillStyle = '#ffd54a';
  ctx.fillRect(28, 186, 456, 44);
  ctx.fillStyle = '#c4242b';
  ctx.font = 'bold 24px "Microsoft YaHei", sans-serif';
  ctx.fillText('请坐稳扶好 · 投币一元玩一次', 256, 217);

  const tex = finishTexture(c, true, maxAniso);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Coin box metal plate & weathered "投币 1元" sign
 */
function createCoinPlateTexture(maxAniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#c84b36';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#f6dc66';
  ctx.fillRect(14, 14, 228, 96);
  ctx.fillStyle = '#b81d18';
  ctx.font = 'bold 42px "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('投币 1元', 128, 76);

  // Scratched stainless steel coin acceptor face
  const metal = ctx.createLinearGradient(44, 126, 212, 236);
  metal.addColorStop(0, '#9ba0a6');
  metal.addColorStop(0.5, '#c6cbd0');
  metal.addColorStop(1, '#7c828a');
  ctx.fillStyle = metal;
  ctx.fillRect(48, 126, 160, 112);

  // Dark coin slot
  ctx.fillStyle = '#141518';
  ctx.fillRect(120, 146, 14, 52);
  // Red return button
  ctx.fillStyle = '#d92e2e';
  ctx.fillRect(68, 152, 34, 34);

  const tex = finishTexture(c, true, maxAniso);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Grand Qin Palace dark blue-black carved floor stone tiles (青黑宫砖)
 * Subtle damp reflective sheen & worn joints for Chinese dreamcore mood.
 */
function createPalaceStoneTextures(maxAniso: number) {
  const size = 512;
  const [cCol, ctx] = makeCanvas(size, size);
  const [cBump, bCtx] = makeCanvas(size, size);
  const [cRough, rCtx] = makeCanvas(size, size);
  const rng = mulberry32(22199);

  ctx.fillStyle = '#1b1d22';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#909090';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#7c7c7c';
  rCtx.fillRect(0, 0, size, size);

  const grid = 4;
  const cell = size / grid;
  for (let gx = 0; gx < grid; gx++) {
    for (let gy = 0; gy < grid; gy++) {
      const shade = 25 + Math.floor(rng() * 14);
      const blueTint = 4 + Math.floor(rng() * 6);
      ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + blueTint})`;
      ctx.fillRect(gx * cell + 3, gy * cell + 3, cell - 6, cell - 6);

      // Subtle glossy worn center vs dusty rougher tile edge
      const roughVal = 95 + Math.floor(rng() * 48);
      rCtx.fillStyle = `rgb(${roughVal},${roughVal},${roughVal})`;
      rCtx.fillRect(gx * cell + 4, gy * cell + 4, cell - 8, cell - 8);

      // Recessed mortar bevel
      bCtx.strokeStyle = '#242424';
      bCtx.lineWidth = 5;
      bCtx.strokeRect(gx * cell + 1, gy * cell + 1, cell - 2, cell - 2);
    }
  }

  // Stone mineral mottling & subtle ancient dust/dampness
  for (let i = 0; i < 65; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 18 + rng() * 70;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, rng() > 0.5 ? 'rgba(66,72,82,0.12)' : 'rgba(10,11,14,0.18)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return {
    map: finishTexture(cCol, true, maxAniso, 10, 10),
    bump: finishTexture(cBump, false, maxAniso, 10, 10),
    rough: finishTexture(cRough, false, maxAniso, 10, 10),
  };
}

/**
 * Carved Qin Stone Dragon-Cloud Imperial Ramp (丹陛御路石浮雕)
 */
function createDragonRampTextures(maxAniso: number) {
  const [cCol, ctx] = makeCanvas(512, 512);
  const [cBump, bCtx] = makeCanvas(512, 512);

  ctx.fillStyle = '#2b2e33';
  ctx.fillRect(0, 0, 512, 512);
  bCtx.fillStyle = '#404040';
  bCtx.fillRect(0, 0, 512, 512);

  // Carved frame border with Qin fretwork
  const drawRelief = (tCtx: CanvasRenderingContext2D, stroke: string, fill: string) => {
    tCtx.strokeStyle = stroke;
    tCtx.lineWidth = 10;
    tCtx.strokeRect(20, 20, 472, 472);
    tCtx.lineWidth = 4;
    tCtx.strokeRect(42, 42, 428, 428);

    // Coiled archaic Qin dragon & rolling cloud reliefs
    tCtx.lineWidth = 14;
    tCtx.lineCap = 'round';
    tCtx.beginPath();
    tCtx.moveTo(150, 420);
    tCtx.bezierCurveTo(90, 320, 410, 310, 360, 220);
    tCtx.bezierCurveTo(320, 140, 140, 160, 256, 92);
    tCtx.stroke();

    // Archaic sun/pearl medallion & symmetrical cloud volutes
    tCtx.fillStyle = fill;
    tCtx.beginPath();
    tCtx.arc(256, 96, 26, 0, Math.PI * 2);
    tCtx.fill();

    for (let i = 0; i < 6; i++) {
      const y = 110 + i * 62;
      const side = i % 2 === 0 ? 110 : 402;
      tCtx.lineWidth = 8;
      tCtx.beginPath();
      tCtx.arc(side, y, 28, 0, Math.PI * 1.45);
      tCtx.stroke();
    }
  };

  drawRelief(ctx, '#4d525a', '#595f68');
  drawRelief(bCtx, '#dcdcdc', '#f0f0f0');

  return {
    map: finishTexture(cCol, true, maxAniso, 1, 2),
    bump: finishTexture(cBump, false, maxAniso, 1, 2),
  };
}

/**
 * Aged Qin Vermilion-Cinnabar Lacquered Timber (朱漆大柱)
 */
function createVermilionWoodTextures(maxAniso: number) {
  const [cCol, ctx] = makeCanvas(256, 512);
  const [cBump, bCtx] = makeCanvas(256, 512);
  const rng = mulberry32(7731);

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#4f1210');
  grad.addColorStop(0.5, '#681915');
  grad.addColorStop(1, '#360c0a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 256, 512);

  // Vertical woodgrain & aged lacquer craquelure
  for (let x = 0; x < 256; x += 2) {
    const alpha = 0.04 + rng() * 0.09;
    ctx.fillStyle = rng() > 0.5 ? `rgba(18,4,4,${alpha})` : `rgba(145,42,30,${alpha * 0.7})`;
    ctx.fillRect(x, 0, 2, 512);
    const bVal = 112 + Math.floor(rng() * 32);
    bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    bCtx.fillRect(x, 0, 2, 512);
  }

  return {
    map: finishTexture(cCol, true, maxAniso, 2, 2),
    bump: finishTexture(cBump, false, maxAniso, 2, 2),
  };
}

/**
 * Patinated Qin Antique Bronze with Taotie / Cloud-Thunder grooves (青铜饕餮纹)
 */
function createBronzePatinaTextures(maxAniso: number) {
  const [cCol, ctx] = makeCanvas(512, 512);
  const [cBump, bCtx] = makeCanvas(512, 512);
  const rng = mulberry32(31415);

  ctx.fillStyle = '#473c2a';
  ctx.fillRect(0, 0, 512, 512);
  bCtx.fillStyle = '#707070';
  bCtx.fillRect(0, 0, 512, 512);

  // Verdigris oxidation blotches
  for (let i = 0; i < 48; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 20 + rng() * 68;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, rng() > 0.45 ? 'rgba(62, 114, 96, 0.34)' : 'rgba(138, 108, 62, 0.28)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Geometric Taotie & cloud-thunder engraved bands
  for (let y = 32; y < 512; y += 96) {
    ctx.strokeStyle = '#8b6f40';
    ctx.lineWidth = 4;
    ctx.strokeRect(0, y, 512, 56);
    bCtx.strokeStyle = '#d4d4d4';
    bCtx.lineWidth = 4;
    bCtx.strokeRect(0, y, 512, 56);
    for (let x = 16; x < 512; x += 64) {
      ctx.strokeStyle = '#33594a';
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y + 10, 38, 36);
      ctx.strokeStyle = '#a3834c';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 8, y + 18, 22, 20);
      bCtx.strokeStyle = '#e6e6e6';
      bCtx.strokeRect(x + 8, y + 18, 22, 20);
    }
  }

  return {
    map: finishTexture(cCol, true, maxAniso, 2, 2),
    bump: finishTexture(cBump, false, maxAniso, 2, 2),
  };
}

/**
 * Monumental Qin Black-Lacquer & Gold-Leaf Imperial Folding Screen (玄漆金绘山云屏风)
 */
function createImperialScreenTexture(maxAniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(1024, 512);
  // Deep obsidian black lacquer background with subtle warm aging
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#121014');
  bg.addColorStop(0.5, '#1b1719');
  bg.addColorStop(1, '#0e0c0f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 512);

  // Gold filigree inner border frame
  ctx.strokeStyle = '#b98f42';
  ctx.lineWidth = 6;
  ctx.strokeRect(22, 22, 980, 468);
  ctx.strokeStyle = '#752218';
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, 952, 440);

  // Stylized Qin golden mountain peaks (博山纹 / 昆仑山脉)
  const drawMountainRange = (baseY: number, amp: number, stroke: string, fill: string) => {
    ctx.beginPath();
    ctx.moveTo(40, 474);
    for (let x = 40; x <= 984; x += 12) {
      const t = (x - 40) / 944;
      const h =
        Math.sin(t * Math.PI * 5) * amp * 0.5 +
        Math.sin(t * Math.PI * 11 + 1.2) * amp * 0.25 +
        Math.exp(-Math.pow((t - 0.5) * 4.5, 2)) * amp * 0.85;
      ctx.lineTo(x, baseY - Math.max(0, h));
    }
    ctx.lineTo(984, 474);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 3.5;
    ctx.stroke();
  };

  drawMountainRange(350, 145, '#b6893c', 'rgba(48, 34, 18, 0.65)');
  drawMountainRange(415, 110, '#d8ac55', 'rgba(30, 22, 16, 0.85)');

  // Golden sun disc & radiant clouds at top center
  const sun = ctx.createRadialGradient(512, 124, 8, 512, 124, 90);
  sun.addColorStop(0, 'rgba(226, 178, 86, 0.85)');
  sun.addColorStop(0.5, 'rgba(182, 118, 42, 0.25)');
  sun.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(512, 124, 90, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#d7ac56';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(512, 124, 44, 0, Math.PI * 2);
  ctx.stroke();

  // Flowing Qin golden cloud-scroll ribbons (云气纹)
  ctx.strokeStyle = 'rgba(218, 174, 88, 0.78)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const y = 90 + (i % 4) * 58;
    const xStart = i < 4 ? 75 + i * 45 : 640 + (i - 4) * 40;
    ctx.beginPath();
    ctx.moveTo(xStart, y);
    ctx.bezierCurveTo(xStart + 45, y - 28, xStart + 95, y + 28, xStart + 150, y - 6);
    ctx.stroke();
  }

  // Stylized Qin seal script medallion "大秦"
  ctx.fillStyle = '#c89b44';
  ctx.font = 'bold 34px "Noto Serif SC", "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.fillText('受命于天 · 既寿永昌', 512, 206);

  const tex = finishTexture(c, true, maxAniso);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Imperial Black & Crimson Qin Dais Carpet (黑红织锦御毯)
 */
function createCarpetTexture(maxAniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#5a1311';
  ctx.fillRect(0, 0, 512, 512);

  // Obsidian black outer borders on left/right edges
  ctx.fillStyle = '#151317';
  ctx.fillRect(0, 0, 74, 512);
  ctx.fillRect(438, 0, 74, 512);

  // Gold Qin fretwork stripes
  ctx.strokeStyle = '#c99c46';
  ctx.lineWidth = 5;
  ctx.strokeRect(82, 0, 348, 512);
  ctx.lineWidth = 3;
  for (let y = 0; y < 512; y += 64) {
    ctx.strokeRect(18, y + 8, 38, 48);
    ctx.strokeRect(456, y + 8, 38, 48);
  }

  // Central woven diamond & cloud carpet weave
  ctx.strokeStyle = 'rgba(209, 165, 76, 0.42)';
  ctx.lineWidth = 2.5;
  for (let y = 32; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(256, y - 24);
    ctx.lineTo(310, y);
    ctx.lineTo(256, y + 24);
    ctx.lineTo(202, y);
    ctx.closePath();
    ctx.stroke();
  }

  return finishTexture(c, true, maxAniso, 1, 3);
}

/**
 * Hanging Qin Obsidian Banner with golden "秦" seal calligraphy
 */
function createBannerTexture(maxAniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 512);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#131217');
  g.addColorStop(0.8, '#1b181f');
  g.addColorStop(1, '#301414');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);

  ctx.strokeStyle = '#c39744';
  ctx.lineWidth = 8;
  ctx.strokeRect(16, 16, 224, 480);

  // Vermilion accent band
  ctx.fillStyle = '#6c1713';
  ctx.fillRect(24, 24, 208, 46);
  ctx.fillRect(24, 442, 208, 46);

  // Golden circle + solemn "秦" character
  ctx.strokeStyle = '#d3a852';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(128, 220, 74, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#d8ae58';
  ctx.font = 'bold 104px "Noto Serif SC", "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('秦', 128, 226);

  const tex = finishTexture(c, true, maxAniso);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 14, 128, 128, 124);
  g.addColorStop(0, 'rgba(0, 0, 0, 0.78)');
  g.addColorStop(0.55, 'rgba(0, 0, 0, 0.36)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createSmokeWispTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
  g.addColorStop(0, 'rgba(235, 228, 212, 0.52)');
  g.addColorStop(0.45, 'rgba(200, 210, 204, 0.22)');
  g.addColorStop(1, 'rgba(180, 195, 192, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createSceneTextures(maxAnisotropy: number): SceneTextureLibrary {
  const skin = createEmperorSkinTextures(maxAnisotropy);
  const brocade = createImperialBrocadeTextures(maxAnisotropy);
  const plastic = createWeatheredPlasticTextures(maxAnisotropy);
  const stone = createPalaceStoneTextures(maxAnisotropy);
  const ramp = createDragonRampTextures(maxAnisotropy);
  const wood = createVermilionWoodTextures(maxAnisotropy);
  const bronze = createBronzePatinaTextures(maxAnisotropy);

  const lib: SceneTextureLibrary = {
    emperorSkinMap: skin.map,
    emperorSkinRoughness: skin.rough,
    emperorIrisMap: createEmperorIrisTexture(maxAnisotropy),
    imperialBrocadeMap: brocade.map,
    imperialBrocadeBump: brocade.bump,
    imperialBrocadeRoughness: brocade.rough,
    imperialTrimMap: createImperialTrimTexture(maxAnisotropy),
    weatheredPlasticMap: plastic.map,
    weatheredPlasticRoughness: plastic.rough,
    weatheredPlasticBump: plastic.bump,
    goatDecalSideMap: createGoatDecalSideTexture(maxAnisotropy),
    goatDashboardMap: createGoatDashboardTexture(maxAnisotropy),
    coinPlateMap: createCoinPlateTexture(maxAnisotropy),
    palaceStoneMap: stone.map,
    palaceStoneBump: stone.bump,
    palaceStoneRoughness: stone.rough,
    dragonRampMap: ramp.map,
    dragonRampBump: ramp.bump,
    vermilionWoodMap: wood.map,
    vermilionWoodBump: wood.bump,
    bronzePatinaMap: bronze.map,
    bronzePatinaBump: bronze.bump,
    imperialScreenMap: createImperialScreenTexture(maxAnisotropy),
    carpetMap: createCarpetTexture(maxAnisotropy),
    bannerMap: createBannerTexture(maxAnisotropy),
    contactShadowMap: createContactShadowTexture(),
    smokeWispMap: createSmokeWispTexture(),
    dispose: () => {
      Object.values(lib).forEach((val) => {
        if (val instanceof THREE.Texture) val.dispose();
      });
    },
  };

  return lib;
}
