import * as THREE from 'three';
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
import { canvasTexture, createCanvas } from '../core/canvas.js';
import { ledBankCount, ledColors } from '../anim/motion.js';
import { TAU, clamp, fbm3, lerp, mulberry32, range } from '../core/utils.js';

/* ================================================================== */
/* Layout constants (ride-local, y=0 is the floor under the rockers)    */
/* ================================================================== */

export const RIDE_PIVOT = new THREE.Vector3(0, 0.14, -0.05);
export const RIDE_QIN_MOUNT = new THREE.Vector3(0, 1.79, -0.22);
export const HANDLEBAR = { y: 2.21, z: 0.365, gripX: 0.267 };
export const SHEEP_HEAD = new THREE.Vector3(0, 1.46, 0.95);
const BODY_CENTER = new THREE.Vector3(0, 1.28, -0.2);
const DECK_TOP = 0.7175;

/* ================================================================== */
/* Tiny textures unique to the toy                                     */
/* ================================================================== */

function makeBlushTexture(aniso) {
  const { canvas, ctx } = createCanvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(238,104,108,0.95)');
  g.addColorStop(0.55, 'rgba(238,104,108,0.5)');
  g.addColorStop(1, 'rgba(238,104,108,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  ctx.globalCompositeOperation = 'destination-out';
  const rng = mulberry32(0x61a5);
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.arc(range(rng, 20, 108), range(rng, 24, 104), range(rng, 1.5, 7), 0, TAU);
    ctx.fill();
  }
  return canvasTexture(canvas, { srgb: true, wrap: false, anisotropy: aniso, name: 'blush' });
}

function makeCoinDisplay() {
  const { canvas, ctx } = createCanvas(192, 96);
  ctx.fillStyle = '#100604';
  ctx.fillRect(0, 0, 192, 96);
  ctx.fillStyle = '#ff3a20';
  ctx.font = '900 72px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = '#ff2a14';
  ctx.shadowBlur = 16;
  ctx.fillText('1元', 96, 52);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  for (let y = 0; y < 96; y += 6) ctx.fillRect(0, y, 192, 2);
  return canvasTexture(canvas, { srgb: true, wrap: false, anisotropy: 4, name: 'coinDisplay' });
}

function decalMaterial(texture, opts = {}) {
  return new THREE.MeshStandardMaterial({
    map: texture,
    transparent: true,
    alphaTest: opts.alphaTest ?? 0.04,
    roughness: 0.56,
    metalness: 0.0,
    envMapIntensity: 0.55,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    ...opts,
  });
}

function createContactShadow() {
  const { canvas, ctx } = createCanvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
  g.addColorStop(0, 'rgba(0,0,0,0.72)');
  g.addColorStop(0.5, 'rgba(0,0,0,0.36)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = canvasTexture(canvas, { srgb: true, wrap: false });
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    color: 0x050403,
    opacity: 0.68,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4.1), mat);
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.014;
  m.renderOrder = 1;
  m.userData.noAO = true;
  m.userData.noPT = true;
  m.name = 'rideContactShadow';
  return m;
}

/* ================================================================== */
/* Molded wool puffs                                                   */
/* ================================================================== */

function makePuffVariants() {
  const variants = [];
  for (let v = 0; v < 5; v++) {
    const g = new THREE.SphereGeometry(1, 18, 13);
    const pos = g.getAttribute('position');
    const seed = 11.3 + v * 7.1;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const n = fbm3(x * 1.25 + seed, y * 1.25 + seed * 0.7, z * 1.25 - seed, 3, 2.1, 0.55);
      const swirl = 1 + 0.16 * n + 0.055 * Math.sin(x * 3.1 + y * 2.3 + z * 2.7 + seed);
      pos.setXYZ(i, x * swirl, y * swirl, z * swirl);
    }
    g.computeVertexNormals();
    variants.push(g);
  }
  return variants;
}

/* ================================================================== */
/* Sheep                                                               */
/* ================================================================== */

function buildSheep(ride, M, mats, puffs, blushMat) {
  const sheep = group('pleasantGoat');
  const rng = mulberry32(0x5ee9);
  const C = BODY_CENTER;
  const BODY_R = [0.41, 0.46, 0.7];
  const H = SHEEP_HEAD;
  const HEAD_R = [0.35, 0.32, 0.32];
  const wool = [];
  const faceGeos = [];
  const eyeWhites = [];
  const eyeDarks = [];
  const eyeShine = [];
  const mouthDark = [];
  const disc = [];
  const golden = Math.PI * (3 - Math.sqrt(5));

  // Smooth inner body so no gaps show between the puffs.
  wool.push(
    xform(sphere(1, 40, 30), {
      pos: C.toArray(),
      scale: [BODY_R[0] * 0.92, BODY_R[1] * 0.92, BODY_R[2] * 0.92],
    }),
  );

  // Wool puffs over the body, avoiding the saddle and neck root.
  const N = 88;
  for (let i = 0; i < N; i++) {
    const dy = 1 - (i / (N - 1)) * 2;
    const rad = Math.sqrt(1 - dy * dy);
    const th = i * golden + 0.6;
    const dx = Math.cos(th) * rad;
    const dz = Math.sin(th) * rad;
    const x = dx * BODY_R[0];
    const y = dy * BODY_R[1];
    const z = dz * BODY_R[2];
    if (Math.abs(x) < 0.35 && z > -0.62 && z < 0.14 && y > 0.28) continue;
    if (z > 0.4 && Math.abs(x) < 0.3 && y > -0.05) continue;
    if (dy < -0.58) continue;
    const jitter = 0.94 + rng() * 0.09;
    const size = range(rng, 0.1, 0.15) * (dy > 0.3 ? 1.04 : 0.96);
    wool.push(
      xform(puffs[Math.floor(rng() * puffs.length)], {
        pos: [C.x + x * jitter, C.y + y * jitter, C.z + z * jitter],
        rot: [rng() * TAU, rng() * TAU, rng() * TAU],
        scale: [size * range(rng, 0.85, 1.12), size * range(rng, 0.8, 1.06), size * range(rng, 0.85, 1.12)],
      }),
    );
  }
  for (const [x, y, z, s] of [
    [-0.22, 1.38, 0.42, 0.14],
    [0.22, 1.38, 0.42, 0.15],
    [0.0, 1.44, 0.5, 0.14],
    [-0.3, 1.62, 0.02, 0.14],
    [0.3, 1.62, 0.02, 0.14],
    [-0.28, 1.1, 0.34, 0.13],
    [0.28, 1.1, 0.34, 0.13],
    [-0.3, 1.68, -0.56, 0.14],
    [0.3, 1.68, -0.56, 0.14],
    [0.0, 1.72, -0.76, 0.15],
  ]) {
    wool.push(
      xform(puffs[Math.floor(rng() * puffs.length)], {
        pos: [x, y, z],
        rot: [rng() * TAU, rng() * TAU, rng() * TAU],
        scale: [s, s * 0.9, s],
      }),
    );
  }

  // Stubby legs + hooves.
  const hoofGeos = [];
  const legWool = [];
  for (const [lx, lz] of [
    [-0.29, 0.19],
    [0.29, 0.19],
    [-0.29, -0.68],
    [0.29, -0.68],
  ]) {
    legWool.push(
      xform(puffs[Math.floor(rng() * puffs.length)], {
        pos: [lx, 0.87, lz],
        scale: [0.15, 0.15, 0.15],
        rot: [rng() * 2, rng() * 2, rng() * 2],
      }),
      xform(sphere(1, 16, 12), { pos: [lx, 0.84, lz], scale: [0.115, 0.14, 0.12], rot: [0.1, 0.2, 0] }),
    );
    hoofGeos.push(
      xform(roundedBox(0.17, 0.13, 0.2, 0.055, 4), { pos: [lx, 0.765, lz + 0.01] }),
      xform(roundedBox(0.07, 0.11, 0.03, 0.02, 2), { pos: [lx, 0.78, lz + 0.115] }),
    );
  }

  // Central coil spring under the belly.
  const springPts = [];
  for (let i = 0; i <= 80; i++) {
    const t = i / 80;
    const a = t * TAU * 5;
    springPts.push([Math.cos(a) * 0.115, 0.71 + t * 0.16, -0.2 + Math.sin(a) * 0.115]);
  }
  const spring = sweepGeometry(springPts, { radius: 0.014, radialSegments: 6, tubularSegments: 140 });
  const mount = [
    xform(new THREE.CylinderGeometry(0.17, 0.2, 0.03, 28), { pos: [0, 0.705, -0.2] }),
    xform(new THREE.CylinderGeometry(0.16, 0.17, 0.025, 28), { pos: [0, 0.887, -0.2] }),
  ];
  sheep.add(mesh(mergeGeos([...wool, ...legWool]), mats.wool, { name: 'woolBody' }));
  sheep.add(mesh(mergeGeos(hoofGeos), mats.darkBlue, { name: 'sheepHooves' }));
  sheep.add(mesh(spring, mats.chromeWorn, { name: 'bellySpring', cast: false }));
  sheep.add(mesh(mergeGeos(mount), mats.chromeWorn, { name: 'springMounts' }));

  // --- Saddle -----------------------------------------------------------------
  const saddlePink = [];
  saddlePink.push(
    xform(roundedBox(0.66, 0.11, 0.62, 0.06, 4), { pos: [0, 1.72, -0.22] }),
    xform(roundedBox(0.48, 0.25, 0.12, 0.055, 4), { pos: [0, 1.84, -0.565], rot: [-0.1, 0, 0] }),
    xform(roundedBox(0.5, 0.09, 0.16, 0.045, 3), { pos: [0, 1.75, 0.085] }),
  );
  for (const s of [-1, 1]) {
    saddlePink.push(
      sweepGeometry(
        [
          [s * 0.3, 1.76, -0.49],
          [s * 0.33, 1.75, -0.22],
          [s * 0.31, 1.75, 0.06],
        ],
        { radius: 0.028, radialSegments: 7, tubularSegments: 16 },
      ),
    );
    for (const [z, y] of [
      [-0.36, 1.72],
      [-0.13, 1.7],
    ]) {
      saddlePink.push(
        xform(sphere(0.045, 14, 10), { pos: [s * 0.345, y, z], scale: [0.4, 1, 1] }),
      );
    }
  }
  // Imperial saddle cloth — a collision of red/gold brocade and cheap plastic.
  const clothTop = xform(roundedBox(0.61, 0.035, 0.57, 0.03, 3), { pos: [0, 1.792, -0.22] });
  const blanketMat = mats.redBrocadeDouble;
  sheep.add(mesh(mergeGeos(saddlePink), mats.pink, { name: 'plasticSaddle' }));
  sheep.add(mesh(clothTop, blanketMat, { name: 'saddleBlanket' }));
  for (const s of [-1, 1]) {
    const geo = parametricSurface(10, 10, (u, v) => {
      const z = lerp(-0.5, 0.06, u);
      const x = s * (0.3 + 0.07 * Math.sin(v * Math.PI * 0.8));
      const y = 1.79 - v * 0.24;
      return [x, y, z];
    });
    sheep.add(mesh(geo, blanketMat, { name: 'saddleBlanketSide' }));
  }
  const fringe = [];
  for (const s of [-1, 1]) {
    fringe.push(
      sweepGeometry(
        [
          [s * 0.31, 1.55, -0.5],
          [s * 0.34, 1.54, -0.22],
          [s * 0.31, 1.55, 0.06],
        ],
        { radius: 0.013, radialSegments: 6, tubularSegments: 20 },
      ),
    );
    for (const z of [-0.47, -0.22, 0.03]) {
      fringe.push(
        sweepGeometry(
          [
            [s * 0.325, 1.54, z],
            [s * 0.36, 1.48, z + 0.02],
            [s * 0.365, 1.41, z + 0.01],
          ],
          { radiusFn: (t) => 0.013 * (1 - t * 0.55), radialSegments: 6, tubularSegments: 10 },
        ),
      );
    }
  }
  sheep.add(mesh(mergeGeos(fringe), mats.gold, { name: 'saddleFringe' }));

  // --- Tail -------------------------------------------------------------------
  const tailPivot = new THREE.Group();
  tailPivot.name = 'tailPivot';
  tailPivot.position.set(0, 1.36, -0.86);
  const tailRig = new THREE.Group();
  tailRig.position.set(0, -1.36, 0.86);
  tailPivot.add(tailRig);
  sheep.add(tailPivot);
  tailRig.add(
    mesh(
      mergeGeos([
        xform(puffs[0], { pos: [0, 1.36, -1.0], scale: [0.15, 0.14, 0.16], rot: [0.7, 0.2, 0] }),
        xform(puffs[2], { pos: [0.07, 1.3, -1.06], scale: [0.1, 0.1, 0.11], rot: [1.2, 0.5, 0.1] }),
        xform(puffs[4], { pos: [-0.06, 1.32, -1.05], scale: [0.09, 0.1, 0.1], rot: [0.2, 0.9, 0.4] }),
      ]),
      mats.wool,
      { name: 'woolTail' },
    ),
  );

  // --- Neck, blue collar, bell ------------------------------------------------
  const neckWool = [
    xform(sphere(1, 28, 20), { pos: [0, 1.43, 0.6], scale: [0.26, 0.25, 0.3], rot: [0.25, 0, 0] }),
    xform(puffs[1], { pos: [0, 1.42, 0.5], scale: [0.22, 0.21, 0.22], rot: [0.2, 0.7, 0] }),
    xform(puffs[3], { pos: [0.07, 1.48, 0.66], scale: [0.16, 0.155, 0.18], rot: [0.9, 0.2, 0.3] }),
    xform(puffs[4], { pos: [-0.07, 1.45, 0.67], scale: [0.155, 0.165, 0.18], rot: [0.3, 1.2, 0.5] }),
  ];
  sheep.add(mesh(mergeGeos(neckWool), mats.wool, { name: 'woolNeck' }));
  sheep.add(
    mesh(
      mergeGeos([
        xform(new THREE.TorusGeometry(0.31, 0.052, 14, 44), {
          pos: [0, 1.19, 0.86],
          rot: [-0.32, 0, 0],
          scale: [1, 1, 0.96],
        }),
        xform(roundedBox(0.11, 0.11, 0.08, 0.035, 3), { pos: [0, 1.22, 0.54], rot: [0.5, 0, 0] }),
      ]),
      mats.blue,
      { name: 'blueCollar' },
    ),
  );

  const bellPivot = new THREE.Group();
  bellPivot.name = 'bellPivot';
  bellPivot.position.set(0, 1.08, 1.03);
  const bellRig = new THREE.Group();
  bellRig.position.set(0, -1.08, -1.03);
  bellPivot.add(bellRig);
  sheep.add(bellPivot);
  bellRig.add(
    mesh(
      mergeGeos([
        xform(sphere(0.082, 24, 18), { pos: [0, 1.0, 1.03], scale: [1, 1.03, 1] }),
        xform(new THREE.CylinderGeometry(0.045, 0.06, 0.03, 20), { pos: [0, 1.08, 1.03] }),
        xform(torus(0.05, 0.012, 8, 24), { pos: [0, 1.088, 1.03], rot: [Math.PI / 2, 0, 0] }),
        xform(sphere(0.028, 12, 8), { pos: [0, 0.925, 1.03] }),
        xform(roundedBox(0.155, 0.022, 0.05, 0.011, 2), { pos: [0, 0.98, 1.06] }),
      ]),
      mats.goldPlastic,
      { name: 'goldBell' },
    ),
  );
  bellRig.add(
    mesh(
      xform(roundedBox(0.014, 0.05, 0.012, 0.006, 2), { pos: [0, 0.947, 1.105], rot: [0.2, 0, 0] }),
      mats.darkPlastic,
      { name: 'bellSlit', cast: false },
    ),
  );
  sheep.add(
    mesh(
      sweepGeometry(
        [
          [0.11, 1.22, 0.64],
          [0.16, 1.13, 0.69],
          [0.18, 1.04, 0.77],
          [0.12, 0.94, 0.87],
        ],
        { radiusFn: (t) => 0.03 * (1 - t * 0.35), radialSegments: 8, tubularSegments: 16 },
      ),
      mats.blue,
      { name: 'collarRibbon' },
    ),
  );

  // --- Head group (pivots at the neck) ----------------------------------------
  const headPivot = new THREE.Group();
  headPivot.name = 'sheepHeadPivot';
  headPivot.position.set(0, 1.32, 0.42);
  const headRig = new THREE.Group();
  headRig.position.set(0, -1.32, -0.42);
  headPivot.add(headRig);
  sheep.add(headPivot);
  const headLocal = (dx, dy, dz) => [H.x + dx, H.y + dy, H.z + dz];

  faceGeos.push(
    xform(sphere(1, 40, 30), { pos: [H.x, H.y, H.z], scale: [0.315, 0.295, 0.3] }),
  );

  // Wool hood around an open face oval.
  const headPuffs = [];
  const NH = 72;
  for (let i = 0; i < NH; i++) {
    const dy = 1 - (i / (NH - 1)) * 2;
    const rad = Math.sqrt(1 - dy * dy);
    const th = i * golden * 1.37 + 1.3;
    const dx = Math.cos(th) * rad;
    const dz = Math.sin(th) * rad;
    const faceQ = (dx / 0.76) ** 2 + ((dy + 0.015) / 0.68) ** 2;
    if (dz > -0.02 && faceQ < 1) continue;
    if (dy < -0.68 && dz < 0.35) continue;
    const size = range(rng, 0.088, 0.125) * (dz > 0.35 ? 1.04 : 0.95);
    headPuffs.push(
      xform(puffs[Math.floor(rng() * puffs.length)], {
        pos: [H.x + dx * HEAD_R[0] * 0.92, H.y + dy * HEAD_R[1] * 0.92, H.z + dz * HEAD_R[2] * 0.92],
        rot: [rng() * TAU, rng() * TAU, rng() * TAU],
        scale: [size, size * 0.92, size],
      }),
    );
  }
  // Signature forelock / bangs.
  for (const [dx, dy, dz, s] of [
    [-0.17, 0.285, 0.13, 0.105],
    [0.0, 0.345, 0.12, 0.12],
    [0.17, 0.285, 0.11, 0.098],
    [-0.075, 0.255, 0.20, 0.078],
    [0.075, 0.26, 0.19, 0.074],
    [-0.26, 0.16, 0.11, 0.085],
    [0.26, 0.16, 0.1, 0.08],
    [0.0, -0.26, 0.17, 0.085],
  ]) {
    const [x, y, z] = headLocal(dx, dy, dz);
    headPuffs.push(
      xform(puffs[Math.floor(rng() * puffs.length)], {
        pos: [x, y, z],
        rot: [rng() * TAU, rng() * TAU, rng() * TAU],
        scale: [s, s * 0.92, s],
      }),
    );
  }
  headRig.add(mesh(mergeGeos(headPuffs), mats.wool, { name: 'woolHead' }));
  const headPuffsMergedCount = headPuffs.length;
  headRig.add(mesh(mergeGeos(faceGeos), mats.face, { name: 'sheepFace' }));

  // Ears with pivots.
  const ears = {};
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(H.x + s * 0.29, H.y + 0.05, H.z + 0.02);
    const rig = new THREE.Group();
    rig.position.set(-pivot.position.x, -pivot.position.y, -pivot.position.z);
    pivot.add(rig);
    headRig.add(pivot);
    rig.add(
      mesh(
        xform(sphere(1, 24, 16), {
          pos: [H.x + s * 0.455, H.y + 0.115, H.z + 0.025],
          scale: [0.185, 0.09, 0.1],
          rot: [0, s * 0.25, s * 0.42],
        }),
        mats.wool,
        { name: 'sheepEar' },
      ),
    );
    rig.add(
      mesh(
        xform(sphere(1, 20, 14), {
          pos: [H.x + s * 0.46, H.y + 0.125, H.z + 0.063],
          scale: [0.125, 0.05, 0.058],
          rot: [0.1, s * 0.25, s * 0.42],
        }),
        mats.pink,
        { name: 'sheepInnerEar' },
      ),
    );
    ears[s < 0 ? 'left' : 'right'] = { pivot, rig };
  }

  // Ribbed horns.
  const hornGeos = [];
  for (const s of [-1, 1]) {
    const pts = [
      headLocal(s * 0.17, 0.23, 0.02),
      headLocal(s * 0.23, 0.34, -0.03),
      headLocal(s * 0.28, 0.39, -0.13),
      headLocal(s * 0.23, 0.43, -0.23),
      headLocal(s * 0.13, 0.41, -0.29),
    ];
    hornGeos.push(
      sweepGeometry(pts, {
        radiusFn: (t) => 0.058 * (1 - t * 0.55) * (1 + 0.13 * Math.sin(t * Math.PI * 11)),
        radialSegments: 10,
        tubularSegments: 34,
      }),
    );
  }
  headRig.add(mesh(mergeGeos(hornGeos), mats.horn, { name: 'sheepHorns' }));

  // --- Face: giant glossy eyes, brows, nose, smile, blush ----------------------
  const eyeY = 0.055;
  for (const s of [-1, 1]) {
    const ex = H.x + s * 0.125;
    const ey = H.y + eyeY;
    disc.push(
      xform(sphere(1, 28, 18), {
        pos: [ex, ey, H.z + 0.248],
        scale: [0.082, 0.114, 0.016],
        rot: [0, s * 0.16, 0],
      }),
    );
    eyeWhites.push(
      xform(sphere(1, 30, 22), {
        pos: [ex, ey, H.z + 0.263],
        scale: [0.071, 0.101, 0.03],
        rot: [0, s * 0.16, s * 0.06],
      }),
    );
    eyeDarks.push(
      xform(sphere(1, 26, 20), {
        pos: [ex - s * 0.012, ey - 0.008, H.z + 0.284],
        scale: [0.044, 0.066, 0.019],
        rot: [0, s * 0.13, 0],
      }),
    );
    mouthDark.push(
      xform(sphere(1, 20, 14), {
        pos: [ex - s * 0.011, ey - 0.006, H.z + 0.297],
        scale: [0.026, 0.044, 0.012],
      }),
    );
    eyeShine.push(
      xform(sphere(0.019, 14, 10), {
        pos: [ex - s * 0.012 - 0.017, ey + 0.032, H.z + 0.302],
        scale: [1, 1.2, 0.55],
      }),
      xform(sphere(0.009, 12, 8), {
        pos: [ex - s * 0.012 + 0.02, ey - 0.02, H.z + 0.306],
        scale: [1, 1, 0.6],
      }),
    );
    disc.push(
      sweepGeometry(
        [
          headLocal(s * 0.05, 0.175, 0.245),
          headLocal(s * 0.115, 0.198, 0.225),
          headLocal(s * 0.18, 0.185, 0.185),
        ],
        {
          radiusFn: (t) => 0.0115 * (0.45 + 0.55 * Math.sin(Math.PI * clamp(t, 0.02, 0.98))),
          radialSegments: 7,
          tubularSegments: 16,
        },
      ),
    );
    disc.push(
      sweepGeometry(
        [
          headLocal(s * 0.165, 0.108, 0.218),
          headLocal(s * 0.19, 0.116, 0.195),
          headLocal(s * 0.205, 0.135, 0.178),
        ],
        { radius: 0.006, radialSegments: 6, tubularSegments: 10 },
      ),
    );
    const blush = mesh(new THREE.PlaneGeometry(0.12, 0.075), blushMat, {
      pos: [H.x + s * 0.202, H.y - 0.06, H.z + 0.222],
      rot: [0, s * 0.62, 0],
      cast: false,
      receive: false,
      name: 'cheekBlush',
    });
    blush.renderOrder = 2;
    headRig.add(blush);
    headPuffs.push(
      xform(puffs[1], {
        pos: headLocal(s * 0.31, -0.14, 0.08),
        scale: [0.105, 0.09, 0.1],
        rot: [0.4, rng() * 2, 0.2],
      }),
    );
  }

  // Nose and smile.
  const noseGeos = [
    xform(sphere(1, 24, 16), { pos: [H.x, H.y - 0.032, H.z + 0.292], scale: [0.044, 0.03, 0.025] }),
  ];
  const mouthPts = [];
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    mouthPts.push([
      H.x + lerp(-0.092, 0.092, t),
      H.y - 0.108 - 0.032 * Math.sin(Math.PI * t),
      H.z + 0.278 + 0.016 * Math.sin(Math.PI * t),
    ]);
  }
  mouthDark.push(
    xform(sphere(1, 26, 18), { pos: [H.x, H.y - 0.123, H.z + 0.268], scale: [0.075, 0.048, 0.022] }),
  );
  const smileGeos = [
    sweepGeometry(mouthPts, {
      radiusFn: (t) => 0.0105 * (0.4 + 0.6 * Math.sin(Math.PI * clamp(t, 0.02, 0.98))),
      radialSegments: 7,
      tubularSegments: 30,
    }),
  ];
  const tongueMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0788a,
    roughness: 0.38,
    clearcoat: 0.5,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.8,
  });
  headRig.add(
    mesh(sphere(1, 20, 14), tongueMat, {
      pos: [H.x, H.y - 0.138, H.z + 0.277],
      scale: [0.045, 0.026, 0.014],
      name: 'tongue',
      cast: false,
    }),
  );
  const smileEnds = [];
  for (const s of [-1, 1]) {
    smileEnds.push(
      sweepGeometry(
        [
          headLocal(s * 0.092, -0.105, 0.276),
          headLocal(s * 0.103, -0.1, 0.258),
          headLocal(s * 0.108, -0.086, 0.24),
        ],
        { radius: 0.007, radialSegments: 6, tubularSegments: 10 },
      ),
    );
  }
  headRig.add(mesh(mergeGeos(noseGeos), mats.nose, { name: 'sheepNose' }));
  headRig.add(mesh(mergeGeos(disc), mats.brow, { name: 'eyeRimsAndBrows' }));
  headRig.add(mesh(mergeGeos(eyeWhites), mats.eyeWhite, { name: 'sheepEyeWhites', cast: false }));
  headRig.add(mesh(mergeGeos(eyeDarks), mats.eyeIris, { name: 'sheepIris', cast: false }));
  headRig.add(mesh(mergeGeos(mouthDark), mats.pupil, { name: 'sheepPupilsAndMouth', cast: false }));
  headRig.add(mesh(mergeGeos(eyeShine), mats.eyeShine, { name: 'eyeCatchlights', cast: false }));
  headRig.add(
    mesh(mergeGeos([...smileGeos, ...smileEnds]), mats.mouthLine, { name: 'smileLine', cast: false }),
  );

  // A thin mould crack across the forehead.
  headRig.add(
    mesh(
      sweepGeometry(
        [
          headLocal(-0.09, 0.235, 0.24),
          headLocal(-0.06, 0.21, 0.262),
          headLocal(-0.065, 0.18, 0.27),
          headLocal(-0.035, 0.16, 0.275),
        ],
        { radius: 0.0032, radialSegments: 5, tubularSegments: 14 },
      ),
      mats.crack,
      { name: 'foreheadCrack', cast: false },
    ),
  );

  // The extra cheek-fluff puffs gathered during the face pass.
  const extraHeadPuffs = headPuffs.slice(headPuffsMergedCount);
  if (extraHeadPuffs.length) {
    headRig.add(mesh(mergeGeos(extraHeadPuffs), mats.wool, { name: 'woolHeadExtra' }));
  }

  return { sheep, headPivot, headRig, ears, tailPivot, tailRig, bellPivot, bellRig, headCenter: H.clone() };
}

/* ================================================================== */
/* Base, rockers, coin tower, handlebar                                */
/* ================================================================== */

function buildBase(ride, mats, stickers, stickerMats) {
  const cream = [];
  const blue = [];
  const yellow = [];
  const rubber = [];
  const chrome = [];
  const rust = [];

  cream.push(xform(roundedBox(1.74, 0.42, 3.04, 0.1, 5), { pos: [0, 0.43, -0.05] }));
  // Molded seam line.
  rubber.push(xform(roundedBox(1.748, 0.016, 3.048, 0.008, 2), { pos: [0, 0.36, -0.05] }));
  // Top deck.
  blue.push(xform(roundedBox(1.63, 0.065, 2.9, 0.045, 4), { pos: [0, 0.655, -0.05] }));
  yellow.push(xform(roundedBox(1.53, 0.055, 2.79, 0.04, 4), { pos: [0, 0.692, -0.05] }));
  // Corner protectors.
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      blue.push(
        xform(roundedBox(0.18, 0.46, 0.22, 0.08, 4), {
          pos: [sx * 0.82, 0.43, sz * 1.43 - 0.05],
        }),
      );
    }
  }
  // Curved rocker rails.
  for (const sx of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const z = lerp(-1.48, 1.48, i / 20);
      pts.push([sx * 0.62, 0.11 + 0.19 * (z / 1.48) ** 2, z]);
    }
    blue.push(
      sweepGeometry(pts, {
        radius: 0.5,
        binormalScale: 0.16,
        normalScale: 0.2,
        radialSegments: 12,
        tubularSegments: 56,
      }),
    );
    chrome.push(
      sweepGeometry(
        pts.map(([x, y, z]) => [x, y - 0.098, z]),
        { radius: 0.026, radialSegments: 8, tubularSegments: 48 },
      ),
    );
  }
  // Screws.
  const rng = mulberry32(0x5c4e);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const z = -1.35 + i * 0.45;
      const bolt = xform(new THREE.CylinderGeometry(0.022, 0.024, 0.012, 10), {
        pos: [sx * 0.77, 0.602, z],
      });
      if (rng() < 0.26) rust.push(bolt);
      else chrome.push(bolt);
    }
  }
  // Cracks and a chipped hole on the front face.
  const crack = [];
  crack.push(
    sweepGeometry(
      [
        [0.61, 0.255, 1.477],
        [0.585, 0.3, 1.477],
        [0.62, 0.335, 1.478],
        [0.6, 0.37, 1.478],
        [0.63, 0.4, 1.478],
      ],
      { radius: 0.004, radialSegments: 5, tubularSegments: 16 },
    ),
    xform(sphere(1, 14, 10), { pos: [-0.74, 0.3, 1.474], scale: [0.045, 0.06, 0.006] }),
  );

  ride.add(mesh(mergeGeos(cream), mats.cream, { name: 'plasticBase' }));
  ride.add(mesh(mergeGeos(blue), mats.blue, { name: 'bluePlasticParts' }));
  ride.add(mesh(mergeGeos(yellow), mats.yellow, { name: 'yellowDeck' }));
  ride.add(mesh(mergeGeos(rubber), mats.rubber, { name: 'moldedSeam' }));
  ride.add(mesh(mergeGeos(chrome), mats.chromeWorn, { name: 'rockerMetal' }));
  ride.add(mesh(mergeGeos(crack), mats.crack, { name: 'baseCrack' }));
  if (rust.length) ride.add(mesh(mergeGeos(rust), mats.rust, { name: 'rustedBolts', cast: false }));

  // Logo board sticker, trimmed to fit the slab face (old print, partly peeled).
  const logo = mesh(new THREE.PlaneGeometry(1.34, 0.415), stickerMats.logoBoard, {
    pos: [0, 0.43, 1.477],
    cast: false,
    receive: false,
    name: 'logoBoardDecal',
  });
  logo.renderOrder = 2;
  ride.add(logo);
  const tape1 = mesh(new THREE.PlaneGeometry(0.34, 0.075), stickerMats.tape, {
    pos: [0.5, 0.59, 1.48],
    rot: [0, 0, -0.34],
    cast: false,
    receive: false,
    name: 'logoTape',
  });
  tape1.renderOrder = 3;
  ride.add(tape1);
  for (const [x, y, r, rot] of [
    [-0.8, 0.28, 0.14, -0.2],
    [0.81, 0.27, 0.12, 0.3],
  ]) {
    const star = mesh(new THREE.PlaneGeometry(r, r), stickerMats.star, {
      pos: [x, y, 1.48],
      rot: [0, 0, rot],
      cast: false,
      receive: false,
      name: 'starDecal',
    });
    star.renderOrder = 3;
    ride.add(star);
  }
  // Rainbow sticker on the front deck.
  const rainbow = mesh(new THREE.PlaneGeometry(0.4, 0.25), stickerMats.rainbow, {
    pos: [-0.5, DECK_TOP + 0.004, 1.06],
    rot: [-Math.PI / 2, 0, 0],
    cast: false,
    receive: false,
    name: 'rainbowSticker',
  });
  rainbow.renderOrder = 2;
  ride.add(rainbow);
  // Warning label and brand plate on the base sides.
  const warnSide = mesh(new THREE.PlaneGeometry(0.38, 0.19), stickerMats.warning, {
    pos: [-0.876, 0.43, 0.62],
    rot: [0, -Math.PI / 2, 0.03],
    cast: false,
    receive: false,
    name: 'warningSide',
  });
  warnSide.renderOrder = 2;
  ride.add(warnSide);
  const plateSide = mesh(new THREE.PlaneGeometry(0.3, 0.095), stickerMats.plate, {
    pos: [0.876, 0.35, 0.5],
    rot: [0, Math.PI / 2, 0],
    cast: false,
    receive: false,
    name: 'brandPlateSide',
  });
  plateSide.renderOrder = 2;
  ride.add(plateSide);
  const tapeRear = mesh(new THREE.PlaneGeometry(0.32, 0.075), stickerMats.tape, {
    pos: [-0.42, 0.6, -1.575],
    rot: [0, Math.PI, 0.22],
    cast: false,
    receive: false,
    name: 'rearTape',
  });
  tapeRear.renderOrder = 2;
  ride.add(tapeRear);
}

function buildCoinTower(ride, mats, stickers, stickerMats) {
  const cream = [];
  const blue = [];
  const dark = [];
  const chrome = [];
  const rust = [];
  const tower = group('coinTower');
  tower.position.set(0.47, 0.71, 1.12);

  cream.push(xform(roundedBox(0.43, 0.5, 0.34, 0.06, 4), { pos: [0, 0.25, 0] }));
  blue.push(
    xform(roundedBox(0.47, 0.055, 0.38, 0.035, 3), { pos: [0, 0.505, 0] }),
    xform(roundedBox(0.46, 0.04, 0.37, 0.03, 3), { pos: [0, 0.02, 0] }),
    xform(roundedBox(0.19, 0.17, 0.035, 0.035, 3), { pos: [0, 0.2, 0.175] }),
  );
  dark.push(
    xform(roundedBox(0.1, 0.022, 0.014, 0.006, 2), { pos: [0, 0.2, 0.196] }),
    ...[-0.08, -0.045, -0.01, 0.025, 0.06].map((y) =>
      xform(roundedBox(0.2, 0.012, 0.012, 0.005, 2), { pos: [0, 0.09 + y, 0.176] }),
    ),
  );
  chrome.push(
    xform(new THREE.TorusGeometry(0.052, 0.011, 8, 24), { pos: [0, 0.2, 0.199] }),
    xform(new THREE.TorusGeometry(0.066, 0.012, 8, 26), { pos: [0, 0.0, 0.197] }),
  );
  // Start button.
  const btnMat = new THREE.MeshPhysicalMaterial({
    color: 0xc22a26,
    roughness: 0.35,
    clearcoat: 0.55,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.8,
  });
  const btn = mesh(new THREE.CylinderGeometry(0.064, 0.07, 0.038, 26), btnMat, {
    pos: [0, 0, 0.178],
    rot: [Math.PI / 2, 0, 0],
    name: 'startButton',
  });
  tower.add(btn);
  tower.add(
    mesh(new THREE.CircleGeometry(0.058, 32), stickerMats.startButton, {
      pos: [0, 0, 0.199],
      cast: false,
      receive: false,
      name: 'startButtonFace',
    }),
  );
  const header = mesh(new THREE.PlaneGeometry(0.36, 0.225), stickerMats.coinHeader, {
    pos: [0, 0.33, 0.172],
    cast: false,
    receive: false,
    name: 'coinHeader',
  });
  header.renderOrder = 2;
  tower.add(header);
  // Coin display.
  const displayTex = makeCoinDisplay();
  const displayMat = new THREE.MeshStandardMaterial({
    map: displayTex,
    emissiveMap: displayTex,
    emissive: 0xff3b22,
    emissiveIntensity: 2.1,
    color: 0x240604,
    roughness: 0.4,
    metalness: 0.0,
  });
  const display = mesh(new THREE.PlaneGeometry(0.115, 0.057), displayMat, {
    pos: [0.045, 0.265, 0.176],
    cast: false,
    receive: false,
    name: 'coinDisplay',
  });
  tower.add(display);
  // Tower stickers.
  const badge = mesh(new THREE.PlaneGeometry(0.2, 0.2), stickerMats.badge, {
    pos: [0.218, 0.26, 0.01],
    rot: [0, Math.PI / 2, 0],
    cast: false,
    receive: false,
    name: 'towerBadge',
  });
  badge.renderOrder = 2;
  tower.add(badge);
  const warning = mesh(new THREE.PlaneGeometry(0.24, 0.12), stickerMats.warning, {
    pos: [-0.218, 0.23, 0.0],
    rot: [0, -Math.PI / 2, 0],
    cast: false,
    receive: false,
    name: 'towerWarning',
  });
  warning.renderOrder = 2;
  tower.add(warning);
  for (const [x, y] of [
    [-0.16, 0.48],
    [0.16, 0.48],
    [-0.17, 0.03],
    [0.17, 0.03],
  ]) {
    const bolt = xform(new THREE.CylinderGeometry(0.016, 0.017, 0.012, 8), {
      pos: [x, y, 0.172],
      rot: [Math.PI / 2, 0, 0],
    });
    if (x < 0) rust.push(bolt);
    else chrome.push(bolt);
  }
  tower.add(mesh(mergeGeos(cream), mats.cream, { name: 'towerBody' }));
  tower.add(mesh(mergeGeos(blue), mats.blue, { name: 'towerTrim' }));
  tower.add(mesh(mergeGeos(dark), mats.rubber, { name: 'towerSlots' }));
  tower.add(mesh(mergeGeos(chrome), mats.chromeWorn, { name: 'towerChrome' }));
  if (rust.length) tower.add(mesh(mergeGeos(rust), mats.rust, { name: 'towerRust' }));
  ride.add(tower);
  return tower;
}

function buildHandlebarAndPegs(ride, mats) {
  const chrome = [];
  const rust = [];
  const pink = [];
  const rubber = [];
  const goldPlastic = [];
  const y = HANDLEBAR.y;
  const z = HANDLEBAR.z;

  chrome.push(
    sweepGeometry(
      [
        [-0.35, y, z],
        [-0.27, y + 0.01, z],
        [-0.12, y - 0.005, z + 0.01],
        [0, y + 0.02, z + 0.015],
        [0.12, y - 0.005, z + 0.01],
        [0.27, y + 0.01, z],
        [0.35, y, z],
      ],
      {
        radiusFn: (t) => 0.026 * (0.9 + 0.16 * Math.sin(Math.PI * t)),
        radialSegments: 10,
        tubularSegments: 44,
      },
    ),
    sweepGeometry(
      [
        [0, y + 0.012, z + 0.012],
        [0, y - 0.1, z - 0.015],
        [0, y - 0.25, z - 0.09],
        [0, y - 0.38, z - 0.16],
      ],
      { radiusFn: (t) => 0.03 - t * 0.006, radialSegments: 10, tubularSegments: 22 },
    ),
    xform(roundedBox(0.3, 0.045, 0.24, 0.03, 3), { pos: [0, y - 0.405, z - 0.17] }),
    ...[-1, 1].map((s) =>
      sweepGeometry(
        [
          [s * 0.4, 1.19, 0.16],
          [s * 0.5, 1.17, 0.18],
          [s * 0.57, 1.17, 0.18],
        ],
        { radius: 0.022, radialSegments: 8, tubularSegments: 10 },
      ),
    ),
  );
  rust.push(
    xform(new THREE.CylinderGeometry(0.03, 0.031, 0.055, 12), {
      pos: [-0.38, y, z],
      rot: [0, 0, Math.PI / 2],
    }),
    xform(new THREE.CylinderGeometry(0.026, 0.03, 0.035, 12), { pos: [0, y - 0.19, z - 0.055] }),
  );
  for (const s of [-1, 1]) {
    pink.push(
      xform(new THREE.CylinderGeometry(0.037, 0.04, 0.17, 22, 2), {
        pos: [s * 0.27, y, z],
        rot: [0, 0, Math.PI / 2],
      }),
      xform(sphere(0.041, 18, 12), { pos: [s * 0.355, y, z], scale: [0.7, 1.05, 1.05] }),
    );
    for (let i = 0; i < 4; i++) {
      rubber.push(
        xform(torus(0.039, 0.0045, 6, 22), {
          pos: [s * (0.21 + i * 0.037), y, z],
          rot: [0, 0, Math.PI / 2],
        }),
      );
    }
    if (s < 0) {
      rubber.push(
        xform(torus(0.041, 0.008, 6, 22), {
          pos: [s * 0.3, y, z],
          rot: [0, 0, Math.PI / 2],
        }),
      );
    }
    rubber.push(
      xform(roundedBox(0.15, 0.045, 0.22, 0.03, 3), { pos: [s * 0.555, 1.19, 0.18] }),
    );
  }
  goldPlastic.push(
    xform(sphere(0.056, 22, 16), { pos: [0, y + 0.085, z + 0.01] }),
    xform(new THREE.CylinderGeometry(0.03, 0.045, 0.05, 16), { pos: [0, y + 0.135, z + 0.01] }),
    xform(torus(0.034, 0.009, 7, 18), { pos: [0, y + 0.16, z + 0.01], rot: [Math.PI / 2, 0, 0] }),
  );
  ride.add(mesh(mergeGeos(chrome), mats.chromeWorn, { name: 'handlebar' }));
  ride.add(mesh(mergeGeos(rust), mats.rust, { name: 'handlebarRust', cast: false }));
  ride.add(mesh(mergeGeos(pink), mats.pink, { name: 'handlebarGrips' }));
  ride.add(mesh(mergeGeos(rubber), mats.rubber, { name: 'gripRibsAndPegs' }));
  ride.add(mesh(mergeGeos(goldPlastic), mats.goldPlastic, { name: 'handlebarOrnament' }));
}

/* ================================================================== */
/* LED marquee lights                                                  */
/* ================================================================== */

function buildLeds(ride, mats, rng) {
  const bulbs = Array.from({ length: ledBankCount }, () => []);
  const dead = [];
  let colorCursor = 0;
  let deadCount = 0;
  const colorObjects = ledColors.map((c) => new THREE.Color(c[0], c[1], c[2]));
  const bankMaterials = [];
  for (let bank = 0; bank < ledBankCount; bank++) {
    const c = colorObjects[Math.floor(bank / 4)];
    bankMaterials.push(
      new THREE.MeshStandardMaterial({
        color: c.clone().multiplyScalar(0.28),
        emissive: c.clone(),
        emissiveIntensity: 0.4,
        roughness: 0.28,
        metalness: 0.0,
        envMapIntensity: 0.5,
        name: `ledBank${bank}`,
      }),
    );
  }

  const addBulb = (x, y, z, size = 0.032, forceDead = false) => {
    const angle = Math.atan2(x, z + 0.05);
    const groupIndex = ((Math.floor(((angle + Math.PI) / TAU) * 4) % 4) + 4) % 4;
    const color = colorCursor % 5;
    colorCursor++;
    const geo = xform(sphere(1, 12, 9), {
      pos: [x, y, z],
      scale: [size, size, size * 0.86],
    });
    if (forceDead || (deadCount < 4 && rng() < 0.055)) {
      dead.push(geo);
      deadCount++;
      return;
    }
    bulbs[color * 4 + groupIndex].push(geo);
  };

  // Front edge, sides, rear edge.
  for (let i = 0; i < 9; i++) {
    addBulb(lerp(-0.72, 0.72, i / 8), 0.595, 1.482, 0.032, i === 7);
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      addBulb(s * 0.878, 0.595, lerp(-1.3, 1.3, i / 6), 0.03, s > 0 && i === 5);
    }
    for (let i = 0; i < 4; i++) {
      addBulb(s * 0.878, 0.26, lerp(-0.9, 0.9, i / 3), 0.025);
    }
  }
  for (let i = 0; i < 6; i++) {
    addBulb(lerp(-0.6, 0.6, i / 5), 0.595, -1.572, 0.03);
  }
  // Coin tower frame.
  const tx = 0.47;
  const tz = 1.12 + 0.176;
  for (const [dx, yy] of [
    [-0.18, 0.47],
    [-0.09, 0.525],
    [0, 0.54],
    [0.09, 0.525],
    [0.18, 0.47],
    [-0.18, 0.19],
    [0.18, 0.19],
  ]) {
    addBulb(tx + dx, 0.71 + yy, tz, 0.026);
  }
  // Handlebar crown.
  for (let i = 0; i < 5; i++) {
    addBulb(lerp(-0.17, 0.17, i / 4), HANDLEBAR.y + 0.075, HANDLEBAR.z - 0.008, 0.024);
  }
  // Rocker mounts.
  for (const s of [-1, 1]) {
    for (const z of [-1.15, 1.15]) {
      addBulb(s * 0.8, 0.3, z, 0.026);
    }
  }

  const ledMeshes = [];
  bulbs.forEach((list, bank) => {
    if (!list.length) return;
    const m = mesh(mergeGeos(list), bankMaterials[bank], {
      name: `ledBankMesh${bank}`,
      cast: false,
      receive: false,
    });
    m.userData.noAO = true;
    ride.add(m);
    ledMeshes.push(m);
  });
  if (dead.length) {
    const deadMat = new THREE.MeshStandardMaterial({
      color: 0x3a3833,
      roughness: 0.35,
      metalness: 0.0,
      envMapIntensity: 0.4,
    });
    ride.add(mesh(mergeGeos(dead), deadMat, { name: 'deadBulbs', cast: false }));
  }

  // Three coloured practical lights attached to the rocking assembly.
  const ledLights = [];
  for (const [idx, d] of [
    { pos: [0, 1.45, 1.15], intensity: 1.75 },
    { pos: [-1.05, 1.15, 0.25], intensity: 1.5 },
    { pos: [1.02, 1.4, -0.25], intensity: 1.3 },
  ].entries()) {
    const light = new THREE.PointLight(0xff0000, d.intensity, 4.6, 2);
    light.position.set(d.pos[0], d.pos[1], d.pos[2]);
    light.castShadow = false;
    light.name = `toyPractical${idx}`;
    light.userData.baseIntensity = d.intensity;
    ride.add(light);
    ledLights.push(light);
  }
  return { bankMaterials, ledMeshes, ledLights, bulbs, colorObjects };
}

/* ================================================================== */
/* Entry point                                                         */
/* ================================================================== */

export function buildSheepRide({ materials: M, clothTime, anisotropy = 8 }) {
  const stickers = M._stickers;
  const rng = mulberry32(0x51ee9);
  const puffs = makePuffVariants();
  const blushMat = new THREE.MeshBasicMaterial({
    map: makeBlushTexture(anisotropy),
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const mats = {
    wool: M.plastic.wool,
    face: M.plastic.face,
    blue: M.plastic.blue,
    pink: M.plastic.pink,
    red: M.plastic.red,
    yellow: M.plastic.yellow,
    green: M.plastic.green,
    cream: M.plastic.cream,
    darkBlue: M.plastic.darkBlue,
    rubber: M.plastic.rubber,
    horn: M.plastic.horn,
    goldPlastic: M.plastic.goldPlastic,
    chromeWorn: M.chromeWorn,
    rust: M.rust,
    gold: M.gold,
    darkPlastic: new THREE.MeshPhysicalMaterial({
      color: 0x1b1a18,
      roughness: 0.42,
      clearcoat: 0.45,
      clearcoatRoughness: 0.35,
    }),
    crack: new THREE.MeshStandardMaterial({ color: 0x15120e, roughness: 0.9, metalness: 0.0 }),
    eyeWhite: new THREE.MeshPhysicalMaterial({
      color: 0xfffdf6,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 0.9,
    }),
    eyeIris: new THREE.MeshPhysicalMaterial({
      color: 0x4a2c19,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 0.9,
    }),
    pupil: new THREE.MeshPhysicalMaterial({
      color: 0x120b08,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
    }),
    eyeShine: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.05,
      emissive: 0xfff9ec,
      emissiveIntensity: 0.9,
    }),
    nose: new THREE.MeshPhysicalMaterial({
      color: 0x3f241d,
      roughness: 0.28,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
      envMapIntensity: 0.8,
    }),
    mouthLine: new THREE.MeshPhysicalMaterial({
      color: 0x3a1d18,
      roughness: 0.36,
      clearcoat: 0.35,
      clearcoatRoughness: 0.3,
    }),
    brow: new THREE.MeshPhysicalMaterial({
      color: 0x3f2d24,
      roughness: 0.45,
      clearcoat: 0.25,
      clearcoatRoughness: 0.35,
    }),
    stickers: {
      logoBoard: decalMaterial(stickers.logoBoard, {}),
      coinHeader: decalMaterial(stickers.coinHeader, {}),
      warning: decalMaterial(stickers.warning, {}),
      startButton: decalMaterial(stickers.startButton, { alphaTest: 0 }),
      rainbow: decalMaterial(stickers.rainbow, {}),
      star: decalMaterial(stickers.star, {}),
      cloud: decalMaterial(stickers.cloud, {}),
      badge: decalMaterial(stickers.badge, {}),
      plate: decalMaterial(stickers.plate, {}),
      tape: decalMaterial(stickers.tape, {}),
    },
    redBrocadeDouble: (() => {
      const m = M.redBrocade.clone();
      m.side = THREE.DoubleSide;
      return m;
    })(),
  };

  const root = group('sheepRockingRide');
  const tiltPivot = new THREE.Group();
  tiltPivot.name = 'tiltPivot';
  tiltPivot.position.copy(RIDE_PIVOT);
  root.add(tiltPivot);
  const tiltRig = new THREE.Group();
  tiltRig.name = 'tiltRig';
  tiltRig.position.copy(RIDE_PIVOT.clone().negate());
  tiltPivot.add(tiltRig);

  buildBase(tiltRig, mats, stickers, mats.stickers);
  const coinTower = buildCoinTower(tiltRig, mats, stickers, mats.stickers);
  buildHandlebarAndPegs(tiltRig, mats);
  const sheep = buildSheep(tiltRig, M, mats, puffs, blushMat);
  tiltRig.add(sheep.sheep);
  const leds = buildLeds(tiltRig, mats, rng);

  const blob = createContactShadow();
  blob.position.set(0, 0.014, -0.05);
  root.add(blob);

  return {
    root,
    tiltPivot,
    tiltRig,
    sheep,
    coinTower,
    bankMaterials: leds.bankMaterials,
    ledLights: leds.ledLights,
    ledMeshes: leds.ledMeshes,
    ledCount: leds.bulbs.reduce((s, b) => s + b.length, 0),
    qinMount: RIDE_QIN_MOUNT.clone(),
    handlebar: { ...HANDLEBAR },
    headPivot: sheep.headPivot,
    headRig: sheep.headRig,
    ears: sheep.ears,
    tailPivot: sheep.tailPivot,
    bellPivot: sheep.bellPivot,
    puffVariants: puffs,
    mats,
  };
}
