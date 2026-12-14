import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import {
  FONT_SERIF,
  canvasTexture,
  createCanvas,
  drawCloudScroll,
  drawFret,
  goldGradient,
  roundRect,
} from '../core/canvas.js';
import { addClothSway } from '../core/cloth.js';
import {
  group,
  mergeGeos,
  mesh,
  parametricSurface,
  roundedBox,
  sphere,
  sweepGeometry,
  torus,
  xform,
} from '../core/geometry.js';
import { TAU, clamp, mulberry32, range } from '../core/utils.js';
import { addWarriors } from './warriors.js';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

export const RIDE_HOME = new THREE.Vector3(0, 0.9, -0.15);
export const DAIS_TOP = 0.9;
export const MOON_GATE = { x: 0, y: 4.25, z: -7.45, r: 3.25 };
export const STAIR = { width: 3.25, steps: 6, rise: 0.15, run: 0.37, frontZ: 4.62, topZ: 2.4 };

const CEILING_Y = 9.25;
const COLUMN_Z = [-5.6, -2.3, 1.0, 4.3];
const COLUMN_X = 4.9;

function cloneTexture(tex, repeat = [1, 1], offset = [0, 0], rotation = 0) {
  const t = tex.clone();
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.offset.set(offset[0], offset[1]);
  t.rotation = rotation;
  t.needsUpdate = true;
  return t;
}

/* ------------------------------------------------------------------ */
/* Mirror shader (linear output so the composer can tone map it)       */
/* ------------------------------------------------------------------ */

const MirrorShader = {
  name: 'DreamMirrorShader',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec2 vLocalUv;
    void main() {
      vLocalUv = uv;
      vUv = textureMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    varying vec4 vUv;
    varying vec2 vLocalUv;
    void main() {
      vec2 p = vUv.xy / max(vUv.w, 0.0001);
      // Very subtle stone-floor ripple.
      p += vec2(
        sin(vLocalUv.y * 130.0 + vLocalUv.x * 17.0),
        sin(vLocalUv.x * 110.0 + vLocalUv.y * 13.0)
      ) * 0.00045;
      vec4 base = texture2D(tDiffuse, p);
      gl_FragColor = vec4(base.rgb * color, 1.0);
    }
  `,
};

/* ------------------------------------------------------------------ */
/* Lantern paper texture                                               */
/* ------------------------------------------------------------------ */

function makeLanternPaper(aniso) {
  const S = 512;
  const { canvas, ctx } = createCanvas(S, S);
  const g = ctx.createLinearGradient(0, 0, 0, S);
  g.addColorStop(0, '#5d1d0b');
  g.addColorStop(0.18, '#c04a1c');
  g.addColorStop(0.5, '#ffb359');
  g.addColorStop(0.82, '#c54519');
  g.addColorStop(1, '#52180a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  // Glowing heart.
  const rg = ctx.createRadialGradient(S * 0.5, S * 0.48, 0, S * 0.5, S * 0.48, S * 0.45);
  rg.addColorStop(0, 'rgba(255,244,200,0.95)');
  rg.addColorStop(0.35, 'rgba(255,208,120,0.5)');
  rg.addColorStop(1, 'rgba(255,160,70,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, S, S);
  // Silk ribs.
  for (let i = 0; i < 12; i++) {
    const x = (i / 12) * S;
    const sg = ctx.createLinearGradient(x - 10, 0, x + 10, 0);
    sg.addColorStop(0, 'rgba(45,14,6,0)');
    sg.addColorStop(0.5, 'rgba(45,14,6,0.55)');
    sg.addColorStop(1, 'rgba(45,14,6,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(x - 10, 0, 20, S);
  }
  for (let i = 0; i < 4; i++) {
    const y = (i + 0.5) * (S / 4);
    ctx.strokeStyle = 'rgba(70,24,8,0.38)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(S, y);
    ctx.stroke();
  }
  // Faint gold cloud bands.
  for (let i = 0; i < 4; i++) {
    drawCloudScroll(ctx, (i + 0.5) * (S / 4), S * 0.36, 58, {
      color: 'rgba(255,224,150,0.5)',
      lineWidth: 3,
    });
    drawCloudScroll(ctx, (i + 0.5) * (S / 4), S * 0.68, 58, {
      color: 'rgba(255,224,150,0.4)',
      lineWidth: 3,
      rotation: Math.PI,
    });
  }
  // Ink stains.
  const rng = mulberry32(0x1a07);
  for (let i = 0; i < 24; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const r = range(rng, 10, 60);
    const bg = ctx.createRadialGradient(x, y, 0, x, y, r);
    bg.addColorStop(0, `rgba(40,12,5,${range(rng, 0.06, 0.18)})`);
    bg.addColorStop(1, 'rgba(40,12,5,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return canvasTexture(canvas, { srgb: true, wrap: true, anisotropy: aniso, name: 'lanternPaper' });
}

/* ------------------------------------------------------------------ */
/* Floor                                                               */
/* ------------------------------------------------------------------ */

function buildFloor(ctx) {
  const { textures, materials, scene, rendererSize } = ctx;
  const T = textures;
  const root = group('floor');

  // Real planar reflection underneath a translucent polished-stone surface.
  const reflector = new Reflector(new THREE.PlaneGeometry(23, 27), {
    clipBias: 0.003,
    textureWidth: Math.max(512, Math.round(rendererSize().width * 0.7)),
    textureHeight: Math.max(512, Math.round(rendererSize().height * 0.7)),
    color: 0x8f9c98,
    shader: MirrorShader,
    multisample: 0,
  });
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.set(0, -0.012, 1.2);
  reflector.name = 'floorMirror';
  reflector.userData.noAO = true;
  reflector.userData.noPT = true;
  reflector.renderOrder = -2;
  root.add(reflector);

  const floorMaterial = new THREE.MeshPhysicalMaterial({
    map: cloneTexture(T.floor.map, [2.6, 2.8]),
    roughnessMap: cloneTexture(T.floor.roughnessMap, [2.6, 2.8]),
    alphaMap: cloneTexture(T.floor.alphaMap, [1.8, 1.8]),
    color: 0xffffff,
    roughness: 1.0,
    metalness: 0.22,
    clearcoat: 0.75,
    clearcoatRoughness: 0.18,
    transparent: true,
    opacity: 1.0,
    alphaTest: 0.01,
    envMapIntensity: 0.8,
    depthWrite: true,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(23, 27), floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.004, 1.2);
  floor.receiveShadow = true;
  floor.name = 'polishedPalaceFloor';
  floor.renderOrder = 1;
  root.add(floor);

  ctx.scene.add(root);
  return { root, reflector, floor, floorMaterial };
}

/* ------------------------------------------------------------------ */
/* Dais, stairs, carpets, medallion                                    */
/* ------------------------------------------------------------------ */

function buildDais(ctx) {
  const { materials, textures } = ctx;
  const T = textures;
  const M = materials;
  const root = group('dais');
  const stoneGeos = [];
  const trimGeos = [];
  const panelGeos = [];
  const carpetGeos = [];
  const reliefMat = new THREE.MeshStandardMaterial({
    map: cloneTexture(T.reliefPanel.map, [1, 1]),
    metalness: 0.15,
    roughness: 0.44,
    envMapIntensity: 0.85,
  });
  const carpetMat = new THREE.MeshStandardMaterial({
    map: cloneTexture(T.carpet.map, [1, 2]),
    roughness: 0.86,
    metalness: 0.0,
    bumpMap: T.weaveBump,
    bumpScale: 0.008,
    envMapIntensity: 0.5,
  });

  const tiers = [
    { w: 8.4, d: 8.4, zc: -0.7, y0: 0.0, y1: 0.3 },
    { w: 7.2, d: 7.4, zc: -0.75, y0: 0.3, y1: 0.6 },
    { w: 6.0, d: 6.4, zc: -0.8, y0: 0.6, y1: 0.9 },
  ];

  for (let ti = 0; ti < tiers.length; ti++) {
    const t = tiers[ti];
    const h = t.y1 - t.y0;
    stoneGeos.push(
      xform(roundedBox(t.w, h, t.d, 0.045, 3), { pos: [0, t.y0 + h / 2, t.zc] }),
    );
    // Red lacquer fascia band under the gold lip.
    const frontZ = t.zc + t.d / 2;
    trimGeos.push(
      xform(new THREE.BoxGeometry(t.w + 0.02, 0.065, 0.06), {
        pos: [0, t.y1 - 0.035, frontZ + 0.005],
      }),
      xform(new THREE.BoxGeometry(t.w + 0.02, 0.04, 0.05), {
        pos: [0, t.y0 + 0.055, frontZ + 0.005],
      }),
      xform(new THREE.BoxGeometry(0.06, 0.07, t.d + 0.02), {
        pos: [t.w / 2 + 0.005, t.y1 - 0.04, t.zc],
      }),
      xform(new THREE.BoxGeometry(0.06, 0.07, t.d + 0.02), {
        pos: [-t.w / 2 - 0.005, t.y1 - 0.04, t.zc],
      }),
    );

    // Relief panels on the visible side faces and front wings.
    const wing = t.w / 2 - 1.8;
    if (wing > 0.35) {
      for (const s of [-1, 1]) {
        panelGeos.push(
          xform(new THREE.PlaneGeometry(Math.min(1.6, wing - 0.15), h * 0.7), {
            pos: [s * (1.85 + Math.min(1.6, wing - 0.15) / 2 + 0.1), t.y0 + h * 0.5, frontZ + 0.038 + ti * 0.002],
          }),
        );
        panelGeos.push(
          xform(new THREE.PlaneGeometry(t.d * 0.36, h * 0.62), {
            pos: [s * (t.w / 2 + 0.039), t.y0 + h * 0.5, t.zc + s * t.d * 0.22],
            rot: [0, s * Math.PI * 0.5, 0],
          }),
        );
      }
    }
  }

  // --- Grand stairs -----------------------------------------------------------
  const stairStone = [];
  const stairTrim = [];
  const stairCarpet = [];
  for (let i = 0; i < STAIR.steps; i++) {
    const topY = STAIR.rise * (i + 1);
    const zFront = STAIR.topZ + (STAIR.steps - i) * STAIR.run;
    const zc = zFront - STAIR.run / 2;
    const h = topY;
    stairStone.push(
      xform(roundedBox(STAIR.width, h, STAIR.run, 0.035, 2), {
        pos: [0, h / 2, zc],
      }),
    );
    // Gold nosing.
    stairTrim.push(
      xform(new THREE.BoxGeometry(STAIR.width + 0.02, 0.028, 0.06), {
        pos: [0, topY - 0.012, zFront - 0.028],
      }),
    );
    // Carpet on top and riser.
    stairCarpet.push(
      xform(new THREE.PlaneGeometry(1.78, STAIR.run), {
        pos: [0, topY + 0.008, zc],
        rot: [-Math.PI / 2, 0, 0],
      }),
      xform(new THREE.PlaneGeometry(1.78, h), {
        pos: [0, h / 2 + 0.006, zFront + 0.006],
      }),
    );
  }
  stoneGeos.push(...stairStone);
  trimGeos.push(...stairTrim);
  carpetGeos.push(...stairCarpet);
  // Landing strip in front of the top tier.
  carpetGeos.push(
    xform(new THREE.PlaneGeometry(1.78, 0.12), {
      pos: [0, 0.912, 2.35],
      rot: [-Math.PI / 2, 0, 0],
    }),
  );
  // Long runner from camera to the stairs.
  carpetGeos.push(
    xform(new THREE.PlaneGeometry(1.95, 5.6), {
      pos: [0, 0.012, 7.4],
      rot: [-Math.PI / 2, 0, 0],
    }),
  );
  // Dark gold end rod of the runner.
  root.add(
    mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.2, 16), M.gold, {
      pos: [0, 0.045, 4.63],
      rot: [0, 0, Math.PI / 2],
      receive: false,
    }),
  );

  // --- Stair posts and finials ------------------------------------------------
  const postGeo = [];
  const postGold = [];
  const postDefs = [
    { x: 1.86, z: 2.72, y: 0.6, h: 0.9 },
    { x: -1.86, z: 2.72, y: 0.6, h: 0.9 },
  ];
  for (const p of postDefs) {
    postGeo.push(
      xform(roundedBox(0.36, 0.16, 0.36, 0.04, 2), { pos: [p.x, p.y + 0.08, p.z] }),
      xform(roundedBox(0.26, p.h, 0.26, 0.035, 2), { pos: [p.x, p.y + 0.16 + p.h / 2, p.z] }),
      xform(roundedBox(0.38, 0.12, 0.38, 0.035, 2), { pos: [p.x, p.y + 0.16 + p.h, p.z] }),
    );
    postGold.push(
      xform(torus(0.11, 0.035, 10, 26), {
        pos: [p.x, p.y + 0.16 + p.h + 0.1, p.z],
        rot: [Math.PI / 2, 0, 0],
      }),
      xform(new THREE.CylinderGeometry(0.11, 0.15, 0.06, 20), {
        pos: [p.x, p.y + 0.16 + p.h + 0.03, p.z],
      }),
      xform(sphere(0.105, 18, 12), {
        pos: [p.x, p.y + 0.16 + p.h + 0.17, p.z],
        scale: [1, 0.9, 1],
      }),
    );
  }
  stoneGeos.push(...postGeo);
  trimGeos.push(...postGold);

  // --- Assemble ---------------------------------------------------------------
  root.add(mesh(mergeGeos(stoneGeos), M.stoneWarm, { name: 'daisStone' }));
  root.add(mesh(mergeGeos(trimGeos), M.gold, { name: 'daisGilded' }));
  root.add(mesh(mergeGeos(panelGeos), reliefMat, { name: 'daisReliefPanels', cast: false }));
  root.add(mesh(mergeGeos(carpetGeos), carpetMat, { name: 'crimsonRunner', cast: false }));

  // Floor medallion around the ride: a circled seal beneath the throne.
  const medallionMat = new THREE.MeshStandardMaterial({
    map: T.roundels.medallion,
    transparent: true,
    depthWrite: false,
    roughness: 0.32,
    metalness: 0.65,
    envMapIntensity: 1.2,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    emissive: 0x3a2a12,
    emissiveIntensity: 0.45,
  });
  const medallion = mesh(new THREE.CircleGeometry(2.35, 96), medallionMat, {
    pos: [0, 0.917, -0.2],
    rot: [-Math.PI / 2, 0, 0],
    cast: false,
    name: 'sealMedallionFloor',
  });
  medallion.renderOrder = 2;
  root.add(medallion);

  return root;
}

/* ------------------------------------------------------------------ */
/* Columns, beams, ceiling                                             */
/* ------------------------------------------------------------------ */

function buildColumns(ctx) {
  const { materials } = ctx;
  const M = materials;
  const root = group('columnsAndBeams');
  const shafts = [];
  const bases = [];
  const caps = [];
  const gilding = [];
  const bronzeGeos = [];

  for (const z of COLUMN_Z) {
    for (const sx of [-1, 1]) {
      const x = sx * COLUMN_X;
      // Stepped stone plinth.
      bases.push(
        xform(roundedBox(1.42, 0.2, 1.42, 0.05, 3), { pos: [x, 0.1, z] }),
        xform(roundedBox(1.14, 0.2, 1.14, 0.045, 3), { pos: [x, 0.3, z] }),
        xform(roundedBox(0.88, 0.16, 0.88, 0.04, 3), { pos: [x, 0.48, z] }),
      );
      // Lacquered shaft.
      shafts.push(
        xform(new THREE.CylinderGeometry(0.3, 0.35, 7.62, 36, 8), { pos: [x, 4.4, z] }),
      );
      // Black base ring.
      caps.push(
        xform(new THREE.CylinderGeometry(0.375, 0.385, 0.2, 36), { pos: [x, 0.64, z] }),
      );
      // Gilded rings & studs.
      for (const gy of [1.55, 4.25, 7.45]) {
        gilding.push(
          xform(new THREE.CylinderGeometry(0.355 - (gy - 1.55) * 0.008, 0.36 - (gy - 1.55) * 0.008, 0.1, 36, 1, true), {
            pos: [x, gy, z],
          }),
          xform(torus(0.36 - (gy - 1.55) * 0.008, 0.028, 10, 36), {
            pos: [x, gy - 0.075, z],
            rot: [Math.PI / 2, 0, 0],
          }),
        );
      }
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        gilding.push(
          xform(sphere(0.038, 10, 8), {
            pos: [x + Math.cos(a) * 0.35, 4.25, z + Math.sin(a) * 0.35],
          }),
        );
      }
      // Bronze foot ring.
      bronzeGeos.push(
        xform(torus(0.37, 0.035, 10, 36), {
          pos: [x, 0.76, z],
          rot: [Math.PI / 2, 0, 0],
        }),
      );
      // Capital — layered Qin-style bracket blocks.
      caps.push(
        xform(roundedBox(0.92, 0.18, 0.92, 0.035, 2), { pos: [x, 8.3, z] }),
        xform(roundedBox(0.66, 0.16, 0.66, 0.03, 2), { pos: [x, 8.73, z] }),
      );
      caps.push(
        xform(roundedBox(1.9, 0.13, 0.26, 0.03, 2), { pos: [x, 8.48, z] }),
        xform(roundedBox(0.26, 0.13, 1.9, 0.03, 2), { pos: [x, 8.48, z] }),
      );
      gilding.push(
        xform(roundedBox(0.94, 0.045, 0.94, 0.02, 2), { pos: [x, 8.4, z] }),
        xform(roundedBox(0.42, 0.1, 0.42, 0.025, 2), { pos: [x, 8.6, z] }),
        xform(sphere(0.08, 12, 8), { pos: [x + 0.82, 8.54, z] }),
        xform(sphere(0.08, 12, 8), { pos: [x - 0.82, 8.54, z] }),
        xform(sphere(0.08, 12, 8), { pos: [x, 8.54, z + 0.82] }),
        xform(sphere(0.08, 12, 8), { pos: [x, 8.54, z - 0.82] }),
      );
    }
  }
  root.add(mesh(mergeGeos(shafts), M.redLacquer, { name: 'lacquerColumns' }));
  root.add(mesh(mergeGeos(bases), M.stoneWarm, { name: 'columnPlinths' }));
  root.add(mesh(mergeGeos(caps), M.blackLacquer, { name: 'columnCapitals' }));
  root.add(mesh(mergeGeos(gilding), M.gold, { name: 'columnGilding' }));
  root.add(mesh(mergeGeos(bronzeGeos), M.bronze, { name: 'columnBronzeRings' }));

  // --- Beams ------------------------------------------------------------------
  const beamMat = new THREE.MeshPhysicalMaterial({
    map: cloneTexture(ctx.textures.beamPaint.map, [5, 1]),
    roughness: 0.45,
    metalness: 0.2,
    clearcoat: 0.35,
    clearcoatRoughness: 0.4,
    envMapIntensity: 0.8,
    color: 0xd8c8b8,
  });
  const beamGeos = [];
  for (const z of COLUMN_Z) {
    beamGeos.push(
      xform(roundedBox(18.7, 0.48, 0.46, 0.025, 2), { pos: [0, 8.82, z] }),
    );
  }
  // Longitudinal tie beams.
  for (const x of [-4.9, -2.35, 2.35, 4.9]) {
    beamGeos.push(
      xform(roundedBox(0.38, 0.28, 15.2, 0.025, 2), { pos: [x, 9.04, 0.6] }),
    );
  }
  root.add(mesh(mergeGeos(beamGeos), beamMat, { name: 'paintedBeams' }));

  // Dark coffered ceiling.
  const ceiling = mesh(new THREE.BoxGeometry(19.6, 0.16, 22), M.blackLacquer, {
    pos: [0, CEILING_Y, 1.3],
    receive: false,
    name: 'ceiling',
  });
  root.add(ceiling);
  // Gold trim along beams' lower edge.
  const beamTrim = [];
  for (const z of COLUMN_Z) {
    beamTrim.push(
      xform(new THREE.BoxGeometry(18.2, 0.04, 0.035), { pos: [0, 8.565, z + 0.24] }),
      xform(new THREE.BoxGeometry(18.2, 0.04, 0.035), { pos: [0, 8.565, z - 0.24] }),
    );
  }
  root.add(mesh(mergeGeos(beamTrim), M.antiqueGold, { name: 'beamTrim' }));
  return root;
}

/* ------------------------------------------------------------------ */
/* Walls, moon gate, windows                                           */
/* ------------------------------------------------------------------ */

function buildWalls(ctx) {
  const { materials, textures } = ctx;
  const M = materials;
  const T = textures;
  const root = group('walls');
  const aniso = ctx.anisotropy;

  // --- Rear wall with circular moon gate --------------------------------------
  const wallW = 19.6;
  const wallH = 9.7;
  const shape = new THREE.Shape();
  shape.moveTo(-wallW / 2, 0);
  shape.lineTo(wallW / 2, 0);
  shape.lineTo(wallW / 2, wallH);
  shape.lineTo(-wallW / 2, wallH);
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, MOON_GATE.y, MOON_GATE.r, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const wallGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.55,
    bevelEnabled: false,
    curveSegments: 72,
  });
  const wallMat = new THREE.MeshPhysicalMaterial({
    map: cloneTexture(T.wallPattern.map, [0.215, 0.215], [0.5, 0.04]),
    roughness: 0.48,
    metalness: 0.18,
    clearcoat: 0.4,
    clearcoatRoughness: 0.35,
    envMapIntensity: 0.8,
  });
  const gateWall = mesh(wallGeo, wallMat, {
    pos: [0, 0, MOON_GATE.z - 0.55],
    name: 'moonGateWall',
  });
  root.add(gateWall);

  // Massive circular frame: dark lacquer backing ring + gold mouldings.
  const frameBlack = [];
  const frameGold = [];
  frameBlack.push(
    xform(torus(MOON_GATE.r + 0.12, 0.34, 18, 128), {
      pos: [0, MOON_GATE.y, MOON_GATE.z - 0.1],
      scale: [1, 1, 0.7],
    }),
    xform(new THREE.CylinderGeometry(MOON_GATE.r + 0.34, MOON_GATE.r + 0.5, 0.2, 128, 1, true), {
      pos: [0, MOON_GATE.y, MOON_GATE.z - 0.32],
      rot: [Math.PI / 2, 0, 0],
    }),
  );
  frameGold.push(
    xform(torus(MOON_GATE.r + 0.02, 0.095, 14, 128), {
      pos: [0, MOON_GATE.y, MOON_GATE.z + 0.1],
    }),
    xform(torus(MOON_GATE.r + 0.38, 0.06, 12, 128), {
      pos: [0, MOON_GATE.y, MOON_GATE.z + 0.04],
    }),
  );
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU;
    frameGold.push(
      xform(sphere(0.085, 12, 10), {
        pos: [Math.cos(a) * (MOON_GATE.r + 0.25), MOON_GATE.y + Math.sin(a) * (MOON_GATE.r + 0.25), MOON_GATE.z + 0.1],
      }),
      xform(sphere(0.13, 12, 10), {
        pos: [Math.cos(a + 0.13) * (MOON_GATE.r + 0.63), MOON_GATE.y + Math.sin(a + 0.13) * (MOON_GATE.r + 0.63), MOON_GATE.z - 0.02],
      }),
    );
  }
  root.add(mesh(mergeGeos(frameBlack), M.blackLacquer, { name: 'moonGateFrame' }));
  root.add(mesh(mergeGeos(frameGold), M.gold, { name: 'moonGateGilding' }));

  // Gold dragon roundels flanking the gate on the wall.
  const roundelMat = new THREE.MeshStandardMaterial({
    map: T.roundels.dragon,
    transparent: true,
    alphaTest: 0.04,
    roughness: 0.34,
    metalness: 0.8,
    envMapIntensity: 1.15,
    color: 0xf3d18c,
    emissive: 0x3a2810,
    emissiveIntensity: 0.35,
    side: THREE.DoubleSide,
  });
  for (const s of [-1, 1]) {
    const roundel = mesh(new THREE.PlaneGeometry(2.2, 2.2), roundelMat, {
      pos: [s * 5.55, 5.55, MOON_GATE.z - 0.01],
      cast: false,
      name: 'wallDragonRoundel',
    });
    root.add(roundel);
    // Gold name plaques under each roundel.
    const plaqueMat = new THREE.MeshStandardMaterial({
      map: (() => {
        const { canvas, ctx: pctx } = createCanvas(512, 192);
        pctx.fillStyle = '#1a0c09';
        roundRect(pctx, 6, 6, 500, 180, 12);
        pctx.fill();
        pctx.strokeStyle = '#cba557';
        pctx.lineWidth = 6;
        pctx.stroke();
        pctx.fillStyle = '#e6c47e';
        pctx.font = `700 72px ${FONT_SERIF}`;
        pctx.textAlign = 'center';
        pctx.textBaseline = 'middle';
        pctx.fillText(s < 0 ? '受命于天' : '既寿永昌', 256, 100);
        return canvasTexture(canvas, { srgb: true, wrap: false, anisotropy: aniso, name: 'plaque' });
      })(),
      roughness: 0.5,
      metalness: 0.2,
      envMapIntensity: 0.8,
    });
    root.add(
      mesh(new THREE.PlaneGeometry(1.55, 0.58), plaqueMat, {
        pos: [s * 5.55, 4.25, MOON_GATE.z - 0.02],
        cast: false,
      }),
    );
  }

  // --- Side walls -------------------------------------------------------------
  const sideWallMat = new THREE.MeshPhysicalMaterial({
    map: cloneTexture(T.wallPattern.map, [4.6, 2.4]),
    roughness: 0.5,
    metalness: 0.18,
    clearcoat: 0.35,
    clearcoatRoughness: 0.4,
    envMapIntensity: 0.75,
  });
  const sideWalls = [];
  for (const s of [-1, 1]) {
    sideWalls.push(
      xform(new THREE.BoxGeometry(0.6, 9.7, 19.6), { pos: [s * 9.65, 4.85, 1.2] }),
    );
  }
  root.add(mesh(mergeGeos(sideWalls), sideWallMat, { name: 'sideWalls' }));

  // Wall pilasters + dado rails.
  const pilasters = [];
  const pilasterGold = [];
  const pilasterZ = [-6.5, -2.9, 0.7, 4.3, 7.9];
  for (const s of [-1, 1]) {
    for (const z of pilasterZ) {
      pilasters.push(
        xform(new THREE.CylinderGeometry(0.27, 0.31, 8.0, 24, 4), { pos: [s * 9.15, 4.75, z] }),
        xform(roundedBox(0.72, 0.3, 0.72, 0.04, 2), { pos: [s * 9.05, 0.35, z] }),
      );
      pilasterGold.push(
        xform(torus(0.3, 0.035, 10, 28), {
          pos: [s * 9.15, 1.4, z],
          rot: [0, 0, Math.PI / 2],
        }),
        xform(torus(0.28, 0.032, 10, 28), {
          pos: [s * 9.15, 7.4, z],
          rot: [0, 0, Math.PI / 2],
        }),
      );
    }
    // Gold dado rail along the wall.
    pilasterGold.push(
      xform(new THREE.BoxGeometry(0.06, 0.1, 18.4), { pos: [s * 9.31, 1.2, 1.2] }),
      xform(new THREE.BoxGeometry(0.06, 0.07, 18.4), { pos: [s * 9.31, 8.2, 1.2] }),
    );
  }
  root.add(mesh(mergeGeos(pilasters), M.redLacquer, { name: 'sidePilasters' }));
  root.add(mesh(mergeGeos(pilasterGold), M.gold, { name: 'sidePilasterGilding' }));

  // --- Luminous lattice windows on the side walls -----------------------------
  const paneTex = cloneTexture(T.sky.map, [0.32, 0.55], [0.08, 0.28]);
  const paneMat = new THREE.MeshBasicMaterial({
    map: paneTex,
    color: 0xbde6df,
    toneMapped: false,
    fog: true,
  });
  const latticeMat = M.blackLacquer;
  const windowZ = [-4.6, -1.2, 2.2, 5.6];
  const windowW = 2.15;
  const windowH = 4.6;
  const windowY = 4.95;
  const windowInfo = [];
  const allLattice = [];
  for (const s of [-1, 1]) {
    for (const z of windowZ) {
      const g = group('latticeWindow');
      const pane = mesh(new THREE.PlaneGeometry(windowW, windowH), paneMat, {
        pos: [s * 9.295, windowY, z],
        rot: [0, s < 0 ? Math.PI / 2 : -Math.PI / 2, 0],
        cast: false,
        receive: false,
      });
      pane.userData.noAO = true;
      g.add(pane);
      // Lattice bars in wall plane.
      const bars = [];
      const barT = 0.045;
      for (const x of [-0.53, 0, 0.53]) {
        bars.push(xform(new THREE.BoxGeometry(0.065, windowH, 0.06), { pos: [s * 9.24, windowY, z + x] }));
      }
      for (const y of [-1.05, -0.35, 0.35, 1.05]) {
        bars.push(xform(new THREE.BoxGeometry(0.07, 0.075, windowW), { pos: [s * 9.22, windowY + y, z] }));
      }
      // Frame.
      bars.push(
        xform(new THREE.BoxGeometry(0.12, 0.16, windowW + 0.32), { pos: [s * 9.17, windowY + windowH / 2 + 0.08, z] }),
        xform(new THREE.BoxGeometry(0.12, 0.16, windowW + 0.32), { pos: [s * 9.17, windowY - windowH / 2 - 0.08, z] }),
        xform(new THREE.BoxGeometry(0.12, windowH + 0.32, 0.16), { pos: [s * 9.17, windowY, z - windowW / 2 - 0.08] }),
        xform(new THREE.BoxGeometry(0.12, windowH + 0.32, 0.16), { pos: [s * 9.17, windowY, z + windowW / 2 + 0.08] }),
      );
      const lattice = mesh(mergeGeos(bars), latticeMat, { name: 'windowLattice' });
      lattice.userData.noAO = true;
      allLattice.push(lattice);
      g.add(lattice);
      root.add(g);
      windowInfo.push({ x: s * 9.2, y: windowY, z, side: s });
    }
  }

  return { root, windowInfo, gateWall };
}

/* ------------------------------------------------------------------ */
/* Backdrop: sky, moon, distant pavilion, mist                         */
/* ------------------------------------------------------------------ */

function buildBackdrop(ctx) {
  const { textures, materials } = ctx;
  const T = textures;
  const root = group('dreamBackdrop');
  const far = new THREE.Group();
  far.name = 'distantDreamscape';

  // Sky.
  const skyMat = new THREE.MeshBasicMaterial({
    map: T.sky.map,
    fog: false,
    toneMapped: true,
    depthWrite: false,
  });
  const sky = mesh(new THREE.PlaneGeometry(66, 33), skyMat, {
    pos: [0, 9.5, -28],
    cast: false,
    receive: false,
    name: 'dreamSky',
  });
  sky.userData.noAO = true;
  sky.userData.noPT = true;
  sky.renderOrder = -20;
  far.add(sky);

  // Huge moon — deliberately too large for the gate.
  const moonMat = new THREE.MeshStandardMaterial({
    map: T.moon,
    emissiveMap: T.moon,
    emissive: 0xd9f0e2,
    emissiveIntensity: 1.25,
    color: 0x2a2214,
    roughness: 1,
    metalness: 0,
    transparent: true,
    opacity: 1,
    depthWrite: false,
    fog: false,
    side: THREE.DoubleSide,
  });
  const moon = mesh(new THREE.PlaneGeometry(9.6, 9.6), moonMat, {
    pos: [0.15, 4.55, -17.5],
    cast: false,
    receive: false,
    name: 'oversizedMoon',
  });
  moon.renderOrder = -15;
  far.add(moon);

  // Halo around the moon (additive; excluded from AO & path tracing).
  const haloMat = new THREE.MeshBasicMaterial({
    map: T.moonGlow,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
    color: 0xa9dfd3,
    toneMapped: false,
  });
  const halo = mesh(new THREE.PlaneGeometry(25, 25), haloMat, {
    pos: [0.2, 4.75, -17.7],
    cast: false,
    receive: false,
    name: 'moonHalo',
  });
  halo.userData.noAO = true;
  halo.userData.noPT = true;
  halo.renderOrder = -16;
  far.add(halo);

  // Mid-distance mountain ridges / silhouettes.
  const silhouetteMat = new THREE.MeshBasicMaterial({ color: 0x0b2226, fog: true });
  const ridge = (z, baseY, height, seed, colorMat) => {
    const shape = new THREE.Shape();
    const W = 40;
    shape.moveTo(-W / 2, -2);
    const rng = mulberry32(seed);
    let x = -W / 2;
    let y = baseY;
    shape.lineTo(-W / 2, baseY);
    while (x < W / 2) {
      const step = range(rng, 1.8, 4.5);
      const peak = baseY + height * range(rng, 0.35, 1.0);
      shape.quadraticCurveTo(x + step * 0.5, peak, x + step, baseY + height * range(rng, 0.05, 0.4));
      x += step;
    }
    shape.lineTo(W / 2, -2);
    shape.closePath();
    const m = mesh(new THREE.ShapeGeometry(shape, 12), colorMat, {
      pos: [0, 0, z],
      cast: false,
      receive: false,
    });
    m.userData.noAO = true;
    m.userData.noPT = true;
    return m;
  };
  const distant = group('silhouettes');
  distant.add(ridge(-23, 1.2, 3.2, 0xaa1, silhouetteMat));
  const silhouetteMat2 = new THREE.MeshBasicMaterial({ color: 0x08191c, fog: true });
  distant.add(ridge(-19.5, 0.7, 2.2, 0xaa2, silhouetteMat2));

  // A tiny distant pavilion and pines, silhouetted against the moon.
  const pav = group('distantPavilion');
  const pavMat = new THREE.MeshBasicMaterial({
    color: 0x0d262a,
    fog: true,
    transparent: true,
    opacity: 0.94,
  });
  const prism = (rTop, rBottom, h, y, sides = 4, rot = Math.PI / 4) =>
    xform(new THREE.CylinderGeometry(rTop, rBottom, h, sides, 1, false), { pos: [-1.75, y, -16.7], rot: [0, rot, 0] });
  const pavGeos = [
    xform(roundedBox(2.2, 0.28, 1.2, 0.04, 2), { pos: [-1.75, 2.2, -16.7] }),
    xform(roundedBox(1.0, 0.9, 0.8, 0.02, 2), { pos: [-1.75, 2.8, -16.7] }),
    prism(1.7, 0.28, 0.55, 3.45),
    xform(roundedBox(0.7, 0.7, 0.55, 0.02, 2), { pos: [-1.75, 4.0, -16.7] }),
    prism(1.16, 0.2, 0.42, 4.55),
    xform(new THREE.ConeGeometry(0.12, 0.55, 6), { pos: [-1.75, 5.02, -16.7] }),
    xform(new THREE.CylinderGeometry(0.05, 0.06, 1.6, 6), { pos: [-2.15, 3.05, -16.6] }),
    xform(new THREE.CylinderGeometry(0.05, 0.06, 1.6, 6), { pos: [-1.35, 3.05, -16.6] }),
  ];
  const pavMesh = mesh(mergeGeos(pavGeos), pavMat, { cast: false, receive: false });
  pavMesh.userData.noAO = true;
  pavMesh.userData.noPT = true;
  distant.add(pavMesh);

  // Pine silhouettes on the right.
  const pineGeos = [];
  const pineDefs = [
    [2.7, -16.1, 3.9, 0.9],
    [3.4, -15.6, 3.2, 0.7],
    [2.15, -15.2, 2.7, 0.6],
    [-3.2, -15.8, 3.4, 0.8],
  ];
  for (const [x, z, h, r] of pineDefs) {
    pineGeos.push(
      xform(new THREE.CylinderGeometry(0.06, 0.11, h * 0.5, 6), { pos: [x, 1.2 + h * 0.22, z] }),
      xform(new THREE.ConeGeometry(r, h * 0.44, 9), { pos: [x, 1.2 + h * 0.42, z] }),
      xform(new THREE.ConeGeometry(r * 0.76, h * 0.4, 9), { pos: [x, 1.2 + h * 0.66, z] }),
      xform(new THREE.ConeGeometry(r * 0.48, h * 0.34, 9), { pos: [x, 1.2 + h * 0.88, z] }),
    );
  }
  const pines = mesh(mergeGeos(pineGeos), pavMat, { cast: false, receive: false });
  pines.userData.noAO = true;
  pines.userData.noPT = true;
  distant.add(pines);
  far.add(distant);
  root.add(far);

  // Drifting mist veils inside and beyond the gate.
  const mists = [];
  const mistDefs = [
    { pos: [0, 1.5, -9.2], scale: [18, 6.5], opacity: 0.2, tint: 0x9cc4bd, z: -9.2 },
    { pos: [0, 2.4, -13.2], scale: [22, 8.5], opacity: 0.24, tint: 0xb6d8cf, z: -13.2 },
    { pos: [0, 2.9, -15.3], scale: [16, 7.2], opacity: 0.2, tint: 0xc1dfd6, z: -15.3 },
    { pos: [0, 0.55, 6.5], scale: [16, 3.2], opacity: 0.13, tint: 0x9eb7b0, z: 6.5 },
    { pos: [0, 0.4, 1.2], scale: [11, 2.6], opacity: 0.1, tint: 0xa7c0b8, z: 1.2 },
  ];
  for (let i = 0; i < mistDefs.length; i++) {
    const d = mistDefs[i];
    const mat = new THREE.MeshBasicMaterial({
      map: cloneTexture(T.mist, [1.8, 1], [i * 0.23, 0.1]),
      transparent: true,
      opacity: d.opacity,
      depthWrite: false,
      blending: THREE.NormalBlending,
      color: d.tint,
      fog: false,
      side: THREE.DoubleSide,
    });
    const m = mesh(new THREE.PlaneGeometry(1, 1), mat, {
      pos: d.pos,
      scale: [d.scale[0], d.scale[1], 1],
      cast: false,
      receive: false,
      name: 'mistVeil',
    });
    m.userData.noAO = true;
    m.userData.noPT = true;
    m.renderOrder = 6;
    root.add(m);
    mists.push({ mesh: m, material: mat, baseX: d.pos[0], baseOpacity: d.opacity, phase: i * 1.7 });
  }

  return { root, moon, halo, sky, mists, moonMat };
}

/* ------------------------------------------------------------------ */
/* Bronze vessels, lanterns, braziers                                  */
/* ------------------------------------------------------------------ */

function buildDing(ctx) {
  const { materials } = ctx;
  const M = materials;
  const root = group('bronzeDingPair');
  const smokeSources = [];
  const lightCandidates = [];

  for (const s of [-1, 1]) {
    const g = group('bronzeDing');
    const x = s * 2.44;
    const z = 1.55;
    g.position.set(x, DAIS_TOP, z);

    const bronze = [];
    const glossy = [];
    const plinth = [];
    // Stone plinth.
    plinth.push(
      xform(roundedBox(1.05, 0.12, 1.05, 0.035, 2), { pos: [0, 0.06, 0] }),
      xform(roundedBox(0.84, 0.08, 0.84, 0.03, 2), { pos: [0, 0.16, 0] }),
    );
    // Tripod legs.
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU + Math.PI / 2;
      const dx = Math.cos(a);
      const dz = Math.sin(a);
      bronze.push(
        sweepGeometry(
          [
            [dx * 0.23, 0.5, dz * 0.23],
            [dx * 0.34, 0.34, dz * 0.34],
            [dx * 0.37, 0.2, dz * 0.37],
            [dx * 0.42, 0.2, dz * 0.42],
          ],
          { radiusFn: (t) => 0.105 - t * 0.04, radialSegments: 12, tubularSegments: 14 },
        ),
        xform(sphere(0.09, 14, 10), { pos: [dx * 0.24, 0.48, dz * 0.24], scale: [1, 0.8, 1] }),
      );
    }
    // Bowl.
    const profile = [
      [0.18, 0.28],
      [0.34, 0.31],
      [0.45, 0.4],
      [0.5, 0.54],
      [0.49, 0.68],
      [0.455, 0.78],
      [0.5, 0.82],
      [0.47, 0.86],
      [0.41, 0.8],
      [0.42, 0.72],
    ].map(([r, y]) => new THREE.Vector2(r, y));
    bronze.push(new THREE.LatheGeometry(profile, 44));
    // Rim ring and decorated band.
    glossy.push(
      xform(torus(0.475, 0.035, 12, 44), { pos: [0, 0.84, 0], rot: [Math.PI / 2, 0, 0] }),
      xform(torus(0.49, 0.028, 10, 44), { pos: [0, 0.63, 0], rot: [Math.PI / 2, 0, 0] }),
    );
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * TAU;
      glossy.push(
        xform(sphere(0.034, 10, 8), { pos: [Math.cos(a) * 0.485, 0.63, Math.sin(a) * 0.485] }),
      );
    }
    // Ears (upright handles).
    for (const sx of [-1, 1]) {
      glossy.push(
        xform(torus(0.15, 0.036, 12, 24, Math.PI), {
          pos: [sx * 0.34, 0.88, 0],
          rot: [0, 0, 0],
        }),
        xform(roundedBox(0.08, 0.12, 0.1, 0.028, 2), { pos: [sx * 0.34, 0.86, 0] }),
      );
    }
    // Charcoal bed with only a few live embers glowing between the lumps.
    const coalGeos = [];
    const emberGeos = [];
    coalGeos.push(
      xform(new THREE.CylinderGeometry(0.42, 0.39, 0.04, 32), { pos: [0, 0.755, 0] }),
    );
    const rng = mulberry32(0x900 + s);
    for (let i = 0; i < 26; i++) {
      const a = rng() * TAU;
      const r = Math.sqrt(rng()) * 0.34;
      const geo = xform(sphere(range(rng, 0.02, 0.045), 10, 8), {
        pos: [Math.cos(a) * r, 0.775 + range(rng, 0, 0.016), Math.sin(a) * r],
        scale: [1, 0.55 + rng() * 0.2, 1],
      });
      if (i % 4 === 0) emberGeos.push(geo);
      else coalGeos.push(geo);
    }
    const coalMat = new THREE.MeshStandardMaterial({
      color: 0x17110d,
      roughness: 0.95,
      emissive: 0x4a1206,
      emissiveIntensity: 0.55,
      metalness: 0.0,
    });
    const emberMat = new THREE.MeshStandardMaterial({
      color: 0x2a0d06,
      roughness: 0.85,
      emissive: 0xff5a1e,
      emissiveIntensity: 1.1,
      metalness: 0.0,
    });
    g.add(mesh(mergeGeos(plinth), M.stoneDark, { name: 'dingPlinth' }));
    g.add(mesh(mergeGeos(bronze), M.bronze, { name: 'dingBronze' }));
    g.add(mesh(mergeGeos(glossy), M.antiqueGold, { name: 'dingOrnaments' }));
    g.add(mesh(mergeGeos(coalGeos), coalMat, { name: 'dingCharcoal', cast: false }));
    g.add(mesh(mergeGeos(emberGeos), emberMat, { name: 'dingEmbers', cast: false }));
    root.add(g);
    smokeSources.push({
      position: new THREE.Vector3(x, DAIS_TOP + 1.0, z),
      rate: 3.2,
      scale: 1.0,
    });
    lightCandidates.push({
      position: new THREE.Vector3(x, DAIS_TOP + 1.1, z),
      color: 0xff7a33,
      intensity: 2.2,
      distance: 5.5,
      kind: 'embers',
    });
  }
  return { root, smokeSources, lightCandidates };
}

function buildBraziers(ctx) {
  const { materials } = ctx;
  const M = materials;
  const root = group('floorBraziers');
  const lightCandidates = [];
  const smokeSources = [];
  for (const s of [-1, 1]) {
    const g = group('brazier');
    const x = s * 2.78;
    const z = 4.5;
    g.position.set(x, 0, z);
    const bronze = [];
    const goldGeos = [];
    // Round stepped base.
    bronze.push(
      xform(new THREE.CylinderGeometry(0.34, 0.4, 0.12, 28), { pos: [0, 0.06, 0] }),
      xform(new THREE.CylinderGeometry(0.26, 0.3, 0.1, 24), { pos: [0, 0.16, 0] }),
      xform(new THREE.CylinderGeometry(0.1, 0.13, 0.85, 20, 3), { pos: [0, 0.62, 0] }),
      // Bulbous knop.
      xform(sphere(0.16, 20, 16), { pos: [0, 0.58, 0], scale: [1, 1.25, 1] }),
      // Flared bowl.
      xform(new THREE.LatheGeometry(
        [
          [0.1, 1.04],
          [0.18, 1.08],
          [0.32, 1.18],
          [0.4, 1.34],
          [0.42, 1.44],
          [0.47, 1.46],
          [0.45, 1.5],
          [0.38, 1.44],
          [0.35, 1.36],
        ].map(([r, y]) => new THREE.Vector2(r, y)),
        32,
      )),
    );
    goldGeos.push(
      xform(torus(0.13, 0.03, 10, 24), { pos: [0, 0.86, 0], rot: [Math.PI / 2, 0, 0] }),
      xform(torus(0.3, 0.028, 10, 28), { pos: [0, 0.2, 0], rot: [Math.PI / 2, 0, 0] }),
      xform(torus(0.43, 0.03, 10, 32), { pos: [0, 1.49, 0], rot: [Math.PI / 2, 0, 0] }),
    );
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU + 0.5;
      goldGeos.push(
        sweepGeometry(
          [
            [Math.cos(a) * 0.15, 0.32, Math.sin(a) * 0.15],
            [Math.cos(a) * 0.33, 0.26, Math.sin(a) * 0.33],
            [Math.cos(a) * 0.45, 0.08, Math.sin(a) * 0.45],
            [Math.cos(a) * 0.48, 0.02, Math.sin(a) * 0.48],
          ],
          { radius: 0.045, radialSegments: 8, tubularSegments: 12 },
        ),
      );
    }
    g.add(mesh(mergeGeos(bronze), M.bronze, { name: 'brazierBronze' }));
    g.add(mesh(mergeGeos(goldGeos), M.antiqueGold, { name: 'brazierGold' }));
    // Embers + flames are added by atmosphere (flames) and simple coals here.
    const coalMat = new THREE.MeshStandardMaterial({
      color: 0x17110d,
      emissive: 0x451106,
      emissiveIntensity: 0.5,
      roughness: 0.95,
    });
    const emberMat = new THREE.MeshStandardMaterial({
      color: 0x2a0d06,
      emissive: 0xff5a18,
      emissiveIntensity: 1.15,
      roughness: 0.85,
    });
    const coalGeos = [];
    const emberGeos = [];
    const rng = mulberry32(0x550 + s);
    for (let i = 0; i < 20; i++) {
      const a = rng() * TAU;
      const r = Math.sqrt(rng()) * 0.28;
      const geo = xform(sphere(range(rng, 0.018, 0.036), 10, 8), {
        pos: [Math.cos(a) * r, 1.45 + range(rng, 0, 0.014), Math.sin(a) * r],
        scale: [1, 0.55, 1],
      });
      if (i % 4 === 0) emberGeos.push(geo);
      else coalGeos.push(geo);
    }
    g.add(mesh(mergeGeos(coalGeos), coalMat, { name: 'brazierCharcoal', cast: false }));
    g.add(mesh(mergeGeos(emberGeos), emberMat, { name: 'brazierEmbers', cast: false }));
    root.add(g);
    lightCandidates.push({
      position: new THREE.Vector3(x, 1.75, z),
      color: 0xff8a3a,
      intensity: 7.0,
      distance: 7.5,
      kind: 'brazier',
    });
    smokeSources.push({ position: new THREE.Vector3(x, 1.7, z), rate: 2.0, scale: 0.8 });
  }
  return { root, lightCandidates, smokeSources };
}

function buildLanterns(ctx) {
  const { materials, textures, clothTime } = ctx;
  const M = materials;
  const T = textures;
  const root = group('palaceLanterns');
  const lightCandidates = [];
  const paper = makeLanternPaper(ctx.anisotropy);
  const paperMat = new THREE.MeshStandardMaterial({
    map: paper,
    emissiveMap: paper,
    emissive: 0xffb15e,
    emissiveIntensity: 1.75,
    color: 0x8e4a23,
    roughness: 0.62,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const glowMat = new THREE.MeshBasicMaterial({
    map: T.moonGlow,
    color: 0xffa65d,
    transparent: true,
    opacity: 0.36,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  });

  const defs = [
    { x: -3.35, y: 4.72, z: -2.25, anchorY: 8.6, size: 1.0, light: 26 },
    { x: 3.35, y: 4.72, z: -2.25, anchorY: 8.6, size: 1.0, light: 26 },
    { x: -3.55, y: 6.35, z: 1.05, anchorY: 8.6, size: 0.92, light: 20 },
    { x: 3.55, y: 6.35, z: 1.05, anchorY: 8.6, size: 0.92, light: 20 },
    { x: -7.1, y: 4.9, z: 4.0, anchorY: 8.6, size: 0.85, light: 0 },
    { x: 7.1, y: 4.9, z: 4.0, anchorY: 8.6, size: 0.85, light: 0 },
  ];

  const capMat = M.blackLacquer;
  const brassMat = M.gold;
  const cordMat = M.darkGold;
  const tasselMat = M.threadRed;

  for (let i = 0; i < defs.length; i++) {
    const d = defs[i];
    const s = d.size;
    const g = group('hangingLantern');
    g.position.set(d.x, d.y, d.z);
    // Paper body (lathe silhouette).
    const bodyProfile = [];
    for (let k = 0; k <= 14; k++) {
      const t = k / 14;
      const y = (t - 0.5) * 0.84 * s;
      const r = Math.sin(t * Math.PI) * 0.27 * s + 0.085 * s;
      bodyProfile.push(new THREE.Vector2(r, y));
    }
    const body = mesh(new THREE.LatheGeometry(bodyProfile, 36), paperMat, {
      cast: false,
      receive: false,
      name: 'lanternPaperBody',
    });
    g.add(body);

    // Gold ribs.
    const metal = [];
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU;
      const pts = [];
      for (let q = 0; q <= 8; q++) {
        const t = q / 8;
        const y = (t - 0.5) * 0.84 * s;
        const r = Math.sin(t * Math.PI) * 0.27 * s + 0.085 * s;
        pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
      }
      metal.push(sweepGeometry(pts, { radius: 0.012 * s, radialSegments: 5, tubularSegments: 18, caps: false }));
    }
    // Caps.
    metal.push(
      xform(new THREE.CylinderGeometry(0.2 * s, 0.27 * s, 0.09 * s, 28), { pos: [0, 0.43 * s, 0] }),
      xform(new THREE.CylinderGeometry(0.27 * s, 0.19 * s, 0.08 * s, 28), { pos: [0, -0.43 * s, 0] }),
      xform(torus(0.23 * s, 0.025 * s, 8, 28), { pos: [0, 0.48 * s, 0], rot: [Math.PI / 2, 0, 0] }),
      xform(torus(0.22 * s, 0.025 * s, 8, 28), { pos: [0, -0.47 * s, 0], rot: [Math.PI / 2, 0, 0] }),
      xform(sphere(0.055 * s, 12, 8), { pos: [0, 0.56 * s, 0] }),
    );
    // Tassel bead + fringe.
    const tasselGeos = [];
    tasselGeos.push(
      xform(new THREE.CylinderGeometry(0.03 * s, 0.02 * s, 0.14 * s, 10), { pos: [0, -0.6 * s, 0] }),
      xform(sphere(0.055 * s, 12, 8), { pos: [0, -0.52 * s, 0] }),
      xform(new THREE.CylinderGeometry(0.075 * s, 0.09 * s, 0.06 * s, 14), { pos: [0, -0.7 * s, 0] }),
    );
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * TAU;
      tasselGeos.push(
        sweepGeometry(
          [
            [Math.cos(a) * 0.04 * s, -0.73 * s, Math.sin(a) * 0.04 * s],
            [Math.cos(a) * 0.07 * s, -0.9 * s, Math.sin(a) * 0.07 * s],
            [Math.cos(a) * 0.085 * s, -1.1 * s, Math.sin(a) * 0.085 * s],
          ],
          { radiusFn: (t) => 0.018 * s * (1 - t * 0.65), radialSegments: 5, tubularSegments: 8 },
        ),
      );
    }
    g.add(mesh(mergeGeos(metal), brassMat, { name: 'lanternFittings' }));
    g.add(mesh(mergeGeos(tasselGeos), tasselMat, { name: 'lanternTassel' }));
    // Hanging cord.
    const cordLen = Math.max(0.2, d.anchorY - d.y - 0.56 * s);
    const cord = mesh(new THREE.CylinderGeometry(0.012, 0.014, cordLen, 6), cordMat, {
      pos: [0, 0.56 * s + cordLen / 2, 0],
      cast: false,
      receive: false,
    });
    g.add(cord);
    // Soft glow card (offset towards the camera).
    const glow = mesh(new THREE.PlaneGeometry(2.6 * s, 2.6 * s), glowMat, {
      pos: [0, 0, 0.05],
      cast: false,
      receive: false,
      name: 'lanternGlow',
    });
    glow.userData.noAO = true;
    glow.userData.noPT = true;
    glow.renderOrder = 7;
    g.add(glow);

    root.add(g);
    if (d.light > 0) {
      lightCandidates.push({
        position: new THREE.Vector3(d.x, d.y, d.z),
        color: 0xffb066,
        intensity: d.light,
        distance: 13,
        kind: 'lantern',
      });
    }
  }
  return { root, lightCandidates };
}

/* ------------------------------------------------------------------ */
/* Banners and silk curtains                                           */
/* ------------------------------------------------------------------ */

function buildFabrics(ctx) {
  const { textures, materials, clothTime } = ctx;
  const T = textures;
  const M = materials;
  const root = group('bannersAndDrapes');

  // --- Vertical calligraphy banners --------------------------------------------
  const bannerDefs = [
    { tex: T.banners.edict, x: -3.88, z: -6.55, rotY: 0.08, width: 1.0, height: 4.5, phase: 0.0 },
    { tex: T.banners.longevity, x: 3.88, z: -6.55, rotY: -0.08, width: 1.0, height: 4.5, phase: 1.3 },
  ];
  for (const d of bannerDefs) {
    const topYLocal = d.height / 2;
    const bottomYLocal = -d.height / 2;
    const mat = new THREE.MeshStandardMaterial({
      map: d.tex,
      roughness: 0.63,
      metalness: 0.05,
      side: THREE.DoubleSide,
      envMapIntensity: 0.6,
    });
    addClothSway(mat, {
      time: clothTime,
      topY: topYLocal,
      bottomY: bottomYLocal,
      ampX: 0.02,
      ampZ: 0.065,
      frequency: 1.9,
      speed: 1.05,
      phase: d.phase,
      key: `banner-${d.phase}`,
    });
    const geo = parametricSurface(10, 36, (u, v) => {
      const x = (u - 0.5) * d.width;
      const y = (0.5 - v) * d.height;
      const fold = Math.sin(u * Math.PI * 4 + v * 1.3) * 0.035 + Math.sin(v * 8 + u * 2) * 0.015;
      return [x, y, fold];
    });
    const banner = mesh(geo, mat, { name: 'edictBanner', cast: true, receive: true });
    banner.position.set(d.x, 5.45, d.z);
    banner.rotation.y = d.rotY;
    root.add(banner);
    // Rod, finials, bottom weight and tassels.
    const rodGeos = [
      xform(new THREE.CylinderGeometry(0.035, 0.035, d.width + 0.34, 12), {
        pos: [d.x, 5.45 + d.height / 2 + 0.035, d.z],
        rot: [0, 0, Math.PI / 2],
      }),
      xform(sphere(0.065, 14, 10), { pos: [d.x - d.width / 2 - 0.19, 5.45 + d.height / 2 + 0.035, d.z] }),
      xform(sphere(0.065, 14, 10), { pos: [d.x + d.width / 2 + 0.19, 5.45 + d.height / 2 + 0.035, d.z] }),
    ];
    root.add(mesh(mergeGeos(rodGeos), M.antiqueGold, { name: 'bannerRod' }));
    // Red hanging tassels at both lower corners.
    const tassels = [];
    for (const s of [-1, 1]) {
      const tx = d.x + s * (d.width / 2 - 0.06) + d.rotY * 0.3;
      tassels.push(
        sweepGeometry(
          [
            [tx, 5.45 - d.height / 2 + 0.02, d.z + 0.02],
            [tx + s * 0.015, 5.45 - d.height / 2 - 0.16, d.z + 0.03],
            [tx + s * 0.025, 5.45 - d.height / 2 - 0.4, d.z + 0.04],
          ],
          { radiusFn: (t) => 0.03 * (1 - t * 0.55), radialSegments: 7, tubularSegments: 10 },
        ),
      );
    }
    root.add(mesh(mergeGeos(tassels), M.threadRed, { name: 'bannerTassels' }));
  }

  // --- Tall gathered silk curtains flanking the moon gate ----------------------
  const curtainMap = cloneTexture(T.redBrocade.map, [2.2, 3.4]);
  for (const s of [-1, 1]) {
    const mat = new THREE.MeshPhysicalMaterial({
      map: curtainMap,
      color: 0xc9b5a8,
      roughness: 0.62,
      metalness: 0.0,
      sheen: 0.65,
      sheenColor: new THREE.Color(0xe8a986),
      sheenRoughness: 0.5,
      side: THREE.DoubleSide,
      envMapIntensity: 0.65,
      clearcoat: 0.05,
    });
    addClothSway(mat, {
      time: clothTime,
      topY: 3.15,
      bottomY: -2.95,
      ampX: 0.055,
      ampZ: 0.075,
      frequency: 1.4,
      speed: 0.75,
      phase: s * 1.1,
      key: `curtain-${s}`,
    });
    const cx = s * 5.95;
    const cz = -6.8;
    const height = 6.1;
    const geo = parametricSurface(36, 44, (u, v) => {
      const y = (0.5 - v) * height;
      // Gathered at tie height (v ≈ 0.58), flaring above and below.
      const tie = Math.exp(-((v - 0.58) ** 2) / 0.015);
      const width = 2.05 * (1 - 0.52 * tie) * (0.86 + 0.14 * Math.sin(v * Math.PI));
      const x = (u - 0.5) * width;
      const pleat = Math.sin(u * Math.PI * 11 + Math.sin(v * 3.2) * 0.8) * (0.075 + 0.06 * tie);
      const swayZ = Math.sin(u * Math.PI * 2.2 + v * 4.5) * 0.08;
      return [x, y, pleat + swayZ];
    });
    const curtain = mesh(geo, mat, { name: 'gateCurtain', cast: true, receive: true });
    curtain.position.set(cx, 5.35, cz);
    root.add(curtain);
    // Gold tie-back cord.
    const tieY = 5.35 - 6.1 * 0.58 + 3.05 * 0.58 * 0; // 5.35 + (0.5 - 0.58) * 6.1
    const ty = 5.35 + (0.5 - 0.58) * 6.1;
    const tie = sweepGeometry(
      [
        [cx - 0.72, ty, cz + 0.08],
        [cx - 0.3, ty - 0.08, cz + 0.22],
        [cx + 0.22, ty - 0.06, cz + 0.2],
        [cx + 0.7, ty + 0.02, cz + 0.06],
      ],
      { radius: 0.04, radialSegments: 8, tubularSegments: 24 },
    );
    root.add(mesh(tie, M.gold, { name: 'curtainTieback' }));
    // A heavy gold hem weight at the bottom.
    const hem = sweepGeometry(
      [
        [cx - 0.9, 5.35 - height / 2 + 0.04, cz + 0.06],
        [cx, 5.35 - height / 2 + 0.01, cz + 0.14],
        [cx + 0.9, 5.35 - height / 2 + 0.04, cz + 0.06],
      ],
      { radius: 0.035, radialSegments: 8, tubularSegments: 20 },
    );
    root.add(mesh(hem, M.antiqueGold, { name: 'curtainHem' }));
    // Tassels dangling from tie-back.
    const tas = [];
    for (const off of [-0.45, 0.4]) {
      tas.push(
        sweepGeometry(
          [
            [cx + off, ty - 0.06, cz + 0.2],
            [cx + off + 0.03, ty - 0.34, cz + 0.22],
            [cx + off + 0.02, ty - 0.7, cz + 0.22],
          ],
          { radiusFn: (t) => 0.028 * (1 - t * 0.5), radialSegments: 6, tubularSegments: 10 },
        ),
      );
    }
    root.add(mesh(mergeGeos(tas), M.threadRed, { name: 'curtainTassels' }));
  }

  // Smaller navy banners on the side walls.
  const sideBannerMat = new THREE.MeshStandardMaterial({
    map: T.banners.qin,
    roughness: 0.64,
    side: THREE.DoubleSide,
    envMapIntensity: 0.55,
  });
  addClothSway(sideBannerMat, {
    time: clothTime,
    topY: 1.75,
    bottomY: -1.75,
    ampX: 0.015,
    ampZ: 0.045,
    frequency: 2.1,
    speed: 0.9,
    phase: 0.7,
    key: 'sideBanner',
  });
  for (const s of [-1, 1]) {
    for (const z of [-3.7, 3.4]) {
      const geo = parametricSurface(8, 26, (u, v) => {
        const x = (u - 0.5) * 0.82;
        const y = (0.5 - v) * 3.5;
        return [x, y, Math.sin(u * Math.PI * 3 + v * 1.5) * 0.03];
      });
      const b = mesh(geo, sideBannerMat, { name: 'qinSideBanner' });
      b.position.set(s * 8.98, 6.0, z);
      b.rotation.y = s < 0 ? Math.PI / 2 : -Math.PI / 2;
      root.add(b);
    }
  }

  return root;
}

/* ------------------------------------------------------------------ */
/* Entry point                                                         */
/* ------------------------------------------------------------------ */

export function buildPalace({
  scene,
  materials,
  textures,
  clothTime,
  anisotropy = 8,
  rendererSize,
}) {
  const ctx = {
    scene,
    materials,
    textures,
    clothTime,
    anisotropy,
    rendererSize,
  };

  const root = group('qinPalace');
  scene.add(root);

  const floor = buildFloor(ctx);
  root.add(floor.root);
  const dais = buildDais(ctx);
  root.add(dais);
  const columns = buildColumns(ctx);
  root.add(columns);
  const walls = buildWalls(ctx);
  root.add(walls.root);
  const backdrop = buildBackdrop(ctx);
  root.add(backdrop.root);
  const ding = buildDing(ctx);
  root.add(ding.root);
  const braziers = buildBraziers(ctx);
  root.add(braziers.root);
  const lanterns = buildLanterns(ctx);
  root.add(lanterns.root);
  const fabrics = buildFabrics(ctx);
  root.add(fabrics);

  // Terracotta guardians flanking the dais and the outer aisle.
  const warriors = addWarriors(root, materials, [
    { pos: [-2.64, 0.9, -3.42], rotY: 0.34, scale: 1.0 },
    { pos: [2.64, 0.9, -3.42], rotY: -0.34, scale: 1.0 },
    { pos: [-6.7, 0, -4.5], rotY: 0.65, scale: 1.04 },
    { pos: [6.7, 0, -4.5], rotY: -0.65, scale: 1.04 },
  ]);

  const lightCandidates = [
    ...ding.lightCandidates,
    ...braziers.lightCandidates,
    ...lanterns.lightCandidates,
  ];
  const smokeSources = [...ding.smokeSources, ...braziers.smokeSources];

  return {
    root,
    floor,
    dais,
    columns,
    walls,
    backdrop,
    ding,
    braziers,
    lanterns,
    fabrics,
    warriors,
    lightCandidates,
    smokeSources,
    windowInfo: walls.windowInfo,
    stars: {},
  };
}

/** Resize the planar reflection target when the canvas size changes. */
export function resizePalace(palace, width, height) {
  const rt = palace.floor.reflector.getRenderTarget();
  rt.setSize(Math.max(512, Math.round(width * 0.7)), Math.max(512, Math.round(height * 0.7)));
}

/** Toggle path-tracer-safe floor state. */
export function setPalacePathTracing(palace, enabled) {
  palace.floor.reflector.visible = !enabled;
  const mat = palace.floor.floorMaterial;
  if (!palace._floorAlphaMap) palace._floorAlphaMap = mat.alphaMap;
  mat.transparent = !enabled;
  mat.alphaMap = enabled ? null : palace._floorAlphaMap;
  mat.alphaTest = enabled ? 0 : 0.01;
  mat.depthWrite = true;
  mat.needsUpdate = true;
  palace.root.traverse((obj) => {
    if (obj.userData && obj.userData.noPT) obj.visible = !enabled;
  });
  palace.visibleInFilm = !enabled;
}
