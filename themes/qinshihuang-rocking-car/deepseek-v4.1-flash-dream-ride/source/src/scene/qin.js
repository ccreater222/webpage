import * as THREE from 'three';
import {
  group,
  mergeGeos,
  mesh,
  parametricSurface,
  ribbonStrip,
  roundedBox,
  sphere,
  sweepGeometry,
  torus,
  xform,
} from '../core/geometry.js';
import { TAU, clamp, lerp, mulberry32, range, smoothstep } from '../core/utils.js';

/* ================================================================== */
/* Proportions                                                         */
/* ================================================================== */

const HEAD_RX = 0.105;
const HEAD_RY = 0.142;
const HEAD_RZ = 0.118;
const HEAD_CENTER = new THREE.Vector3(0, 0.82, 0.006);
const NECK_PIVOT = new THREE.Vector3(0, 0.7, 0);
const HIP_PIVOT = new THREE.Vector3(0, 0.1, 0);
const WAIST_PIVOT = new THREE.Vector3(0, 0.34, 0);
const HAND_Y = 0.42; // grip bar centre in root-local coordinates
const HAND_Z = 0.585;

// Torso profile ring keys [y, halfWidth, halfDepth].
const TORSO_KEYS = [
  [0.03, 0.19, 0.165],
  [0.1, 0.187, 0.158],
  [0.18, 0.19, 0.152],
  [0.26, 0.2, 0.15],
  [0.34, 0.22, 0.158],
  [0.42, 0.245, 0.172],
  [0.5, 0.268, 0.18],
  [0.57, 0.255, 0.16],
  [0.63, 0.15, 0.1],
];

function torsoAt(y) {
  const yy = clamp(y, TORSO_KEYS[0][0], TORSO_KEYS[TORSO_KEYS.length - 1][0]);
  for (let i = 0; i < TORSO_KEYS.length - 1; i++) {
    const a = TORSO_KEYS[i];
    const b = TORSO_KEYS[i + 1];
    if (yy >= a[0] && yy <= b[0]) {
      const t = smoothstep(a[0], b[0], yy);
      return { w: lerp(a[1], b[1], t), d: lerp(a[2], b[2], t) };
    }
  }
  const last = TORSO_KEYS[TORSO_KEYS.length - 1];
  return { w: last[1], d: last[2] };
}

const chestZ = (x, y) => {
  const { w, d } = torsoAt(y);
  return d * Math.sqrt(Math.max(0, 1 - (x / w) ** 2)) + 0.006;
};

/* ================================================================== */
/* Small geometry helpers                                              */
/* ================================================================== */

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function doubleSided(mat) {
  const m = mat.clone();
  m.side = THREE.DoubleSide;
  return m;
}

function gauss(x, y, cx, cy, sx, sy) {
  return Math.exp(-0.5 * (((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
}

function addStrand(list, points, r0, r1, radial = 5, tubular = 10) {
  list.push(
    sweepGeometry(points, {
      radiusFn: (t) => lerp(r0, r1, Math.pow(t, 0.85)),
      radialSegments: radial,
      tubularSegments: tubular,
    }),
  );
}

/* ================================================================== */
/* Sculpted head                                                       */
/* ================================================================== */

const FACE_FEATURES = [
  // name, cx, cy, sx, sy, gaussian amplitude (metres along +Z)
  ['browL', -0.045, 0.038, 0.033, 0.0125, 0.0105],
  ['browR', 0.045, 0.038, 0.033, 0.0125, 0.0105],
  ['glabella', 0, 0.034, 0.011, 0.018, 0.004],
  ['socketL', -0.041, 0.014, 0.025, 0.0135, -0.0105],
  ['socketR', 0.041, 0.014, 0.025, 0.0135, -0.0105],
  ['templeL', -0.086, 0.036, 0.02, 0.034, -0.003],
  ['templeR', 0.086, 0.036, 0.02, 0.034, -0.003],
  ['cheekL', -0.06, -0.012, 0.025, 0.022, 0.006],
  ['cheekR', 0.06, -0.012, 0.025, 0.022, 0.006],
  ['cheekHollowL', -0.063, -0.055, 0.02, 0.025, -0.0025],
  ['cheekHollowR', 0.063, -0.055, 0.02, 0.025, -0.0025],
  ['noseBridge', 0, 0.004, 0.0125, 0.038, 0.011],
  ['noseRadix', 0, 0.028, 0.011, 0.01, 0.003],
  ['noseTip', 0, -0.039, 0.017, 0.015, 0.015],
  ['noseWingL', -0.019, -0.046, 0.0092, 0.009, 0.0075],
  ['noseWingR', 0.019, -0.046, 0.0092, 0.009, 0.0075],
  ['nostrilL', -0.011, -0.0505, 0.005, 0.0038, -0.006],
  ['nostrilR', 0.011, -0.0505, 0.005, 0.0038, -0.006],
  ['philtrum', 0, -0.062, 0.006, 0.01, -0.002],
  ['upperLip', 0, -0.076, 0.029, 0.0075, 0.0055],
  ['mouthLine', 0, -0.083, 0.032, 0.003, -0.0045],
  ['lowerLip', 0, -0.092, 0.024, 0.0075, 0.006],
  ['chinCrease', 0, -0.104, 0.023, 0.006, -0.002],
  ['chin', 0, -0.122, 0.03, 0.022, 0.008],
  ['jawL', -0.072, -0.078, 0.024, 0.025, 0.003],
  ['jawR', 0.072, -0.078, 0.024, 0.025, 0.003],
];

function buildHeadGeometry() {
  const geo = new THREE.SphereGeometry(1, 208, 176);
  const pos = geo.getAttribute('position');
  const normals = geo.getAttribute('normal');
  const z0s = new Float32Array(pos.count);
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    const x0 = pos.getX(i);
    const y0 = pos.getY(i);
    const z0 = pos.getZ(i);
    z0s[i] = z0;
    let bx = x0 * HEAD_RX;
    let by = y0 * HEAD_RY;
    let bz = z0 * HEAD_RZ;

    // Narrow, human jaw; slightly broad forehead.
    const t = clamp(-by / HEAD_RY, 0, 1);
    const jaw = 1 - 0.17 * Math.pow(t, 1.6) - 0.024 * t;
    bx *= jaw;
    bx *= 1 + 0.035 * smoothstep(0.2, 0.8, y0);
    // A flatter face plane and a subtly protruding jaw.
    if (bz > 0) bz *= 0.985;
    const frontW = smoothstep(0.05, 0.55, z0);

    let dz = 0;
    for (let k = 0; k < FACE_FEATURES.length; k++) {
      const f = FACE_FEATURES[k];
      dz += f[5] * gauss(bx, by, f[1], f[2], f[3], f[4]);
    }
    // Subtle organic asymmetry (no face is perfectly symmetrical).
    dz += 0.0014 * Math.sin(by * 42 + bx * 17);
    bz += dz * frontW;
    // Bring the lower jaw / chin slightly forward.
    bz += 0.009 * smoothstep(0.35, 1, t) * smoothstep(0.0, 0.45, z0);
    // Slight fullness at the back of the skull.
    if (bz < 0) bz *= 1.02;

    pos.setXYZ(i, bx, by, bz);
    n.set(bx / (HEAD_RX * HEAD_RX), by / (HEAD_RY * HEAD_RY), bz / (HEAD_RZ * HEAD_RZ)).normalize();
    normals.setXYZ(i, n.x, n.y, n.z);
  }
  pos.needsUpdate = true;
  normals.needsUpdate = true;

  // Cut almond eye openings into the face so real eyeballs can sit inside.
  const index = geo.index.array;
  const kept = [];
  for (let i = 0; i < index.length; i += 3) {
    let inside = false;
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (let j = 0; j < 3; j++) {
      const vi = index[i + j];
      cx += pos.getX(vi);
      cy += pos.getY(vi);
      cz += pos.getZ(vi);
    }
    cx /= 3;
    cy /= 3;
    cz /= 3;
    if (cz > 0.03) {
      for (const s of [-1, 1]) {
        const dx = cx - s * 0.0415;
        const dy = cy - 0.014 - s * 0.115 * dx;
        const q = (dx / 0.0172) ** 2 + (dy / 0.0072) ** 2;
        if (q < 1) {
          inside = true;
          break;
        }
      }
    }
    if (!inside) kept.push(index[i], index[i + 1], index[i + 2]);
  }
  geo.setIndex(kept);
  geo.computeVertexNormals();

  // Vertex-painted complexion details (lips, sockets, nostril shadow, flush).
  const base = new THREE.Color(0xffffff);
  const targets = {
    socket: new THREE.Color(0xd0ad99),
    browShadow: new THREE.Color(0xcba491),
    lips: new THREE.Color(0xc98c7c),
    lowerLip: new THREE.Color(0xd19987),
    mouthLine: new THREE.Color(0x744a3d),
    nostril: new THREE.Color(0x5f3c30),
    cheek: new THREE.Color(0xe1a891),
    forehead: new THREE.Color(0xfff0e2),
    jawShade: new THREE.Color(0xb38a76),
    ear: new THREE.Color(0xd6a68e),
  };
  const colors = new Float32Array(pos.count * 3);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const front = smoothstep(0.02, 0.085, z);
    tmp.copy(base);

    const socket = Math.max(
      gauss(x, y, -0.041, 0.014, 0.031, 0.017),
      gauss(x, y, 0.041, 0.014, 0.031, 0.017),
    );
    tmp.lerp(targets.socket, clamp(socket * 0.42 * front, 0, 0.6));
    const browShadow = Math.max(
      gauss(x, y, -0.046, 0.031, 0.04, 0.009),
      gauss(x, y, 0.046, 0.031, 0.04, 0.009),
    );
    tmp.lerp(targets.browShadow, clamp(browShadow * 0.36 * front, 0, 0.45));
    const lipW = Math.max(
      gauss(x, y, 0, -0.076, 0.029, 0.007),
      0.9 * gauss(x, y, 0, -0.093, 0.026, 0.0075),
    );
    tmp.lerp(targets.lips, clamp(lipW * 0.9 * front, 0, 0.88));
    const lower = gauss(x, y, 0, -0.094, 0.023, 0.0065);
    tmp.lerp(targets.lowerLip, clamp(lower * 0.45 * front, 0, 0.5));
    const mouthLine = gauss(x, y, 0, -0.083, 0.035, 0.0028);
    tmp.lerp(targets.mouthLine, clamp(mouthLine * 1.1 * front, 0, 0.92));
    const nostril = Math.max(
      gauss(x, y, -0.011, -0.0505, 0.0068, 0.0046),
      gauss(x, y, 0.011, -0.0505, 0.0068, 0.0046),
    );
    tmp.lerp(targets.nostril, clamp(nostril * 1.25 * front, 0, 0.9));
    const cheek = Math.max(
      gauss(x, y, -0.06, -0.02, 0.03, 0.025),
      gauss(x, y, 0.06, -0.02, 0.03, 0.025),
    );
    tmp.lerp(targets.cheek, clamp(cheek * 0.24 * front, 0, 0.3));
    const forehead = gauss(x, y, 0, 0.07, 0.055, 0.04);
    tmp.lerp(targets.forehead, clamp(forehead * 0.22 * front, 0, 0.3));
    const jawShade = Math.max(
      gauss(x, y, -0.07, -0.085, 0.03, 0.03),
      gauss(x, y, 0.07, -0.085, 0.03, 0.03),
    );
    tmp.lerp(targets.jawShade, clamp(jawShade * 0.4 * front, 0, 0.45));
    // Slight cool stubble shadow on the lower face.
    const beardShadow = smoothstep(-0.055, -0.13, y) * front;
    tmp.lerp(targets.jawShade, clamp(beardShadow * 0.18, 0, 0.2));

    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

/** Approximate skin surface Z (forehead/brow) for placing hair/brows. */
function foreheadZ(x, y) {
  let z = HEAD_RZ * Math.sqrt(Math.max(0.02, 1 - (x / HEAD_RX) ** 2 - (y / HEAD_RY) ** 2));
  z += 0.0105 * Math.exp(-0.5 * (((Math.abs(x) - 0.045) / 0.033) ** 2 + ((y - 0.038) / 0.0125) ** 2));
  z += 0.006 * Math.exp(-0.5 * (((Math.abs(x) - 0.06) / 0.025) ** 2 + ((y + 0.012) / 0.022) ** 2));
  return z;
}

const EYE_R = 0.018;
const EYE_CENTER = { x: 0.0415, y: 0.014, z: 0.0905 };

function eyelidPoints(s, w, h, tilt, from, to, steps = 12) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const phi = lerp(from, to, i / steps);
    const dx = Math.cos(phi) * w;
    const dy = Math.sin(phi) * h + s * tilt * dx;
    const z = EYE_CENTER.z + Math.sqrt(Math.max(0.000004, EYE_R * EYE_R - dx * dx - dy * dy)) + 0.0012;
    pts.push([s * EYE_CENTER.x + dx, EYE_CENTER.y + dy, z]);
  }
  return pts;
}

/* ================================================================== */
/* Head rig: eyeballs, lids, brows, ears, hair, crown, beard           */
/* ================================================================== */

function buildEyes(faceRoot, M) {
  for (const s of [-1, 1]) {
    const cx = s * EYE_CENTER.x;
    const cy = EYE_CENTER.y;
    const cz = EYE_CENTER.z;
    // Sclera.
    const sclera = mesh(sphere(EYE_R, 36, 26), M.eyeWhite, {
      pos: [cx, cy, cz],
      cast: false,
      receive: false,
      name: 'sclera',
    });
    faceRoot.add(sclera);
    // Gaze: both eyes look very slightly inward and down — regal, weary.
    const gaze = V(-s * 0.055, -0.03, 1).normalize();
    const irisPos = V(cx, cy, cz).addScaledVector(gaze, EYE_R * 0.975);
    const iris = mesh(new THREE.CircleGeometry(0.0087, 36), M.eyeIris, {
      pos: [irisPos.x, irisPos.y, irisPos.z],
      cast: false,
      receive: false,
      name: 'iris',
    });
    iris.lookAt(irisPos.clone().add(gaze));
    faceRoot.add(iris);
    // Corneal catchlights (key light from upper-left).
    const hl = irisPos.clone().addScaledVector(gaze, 0.0011);
    hl.x -= 0.0027;
    hl.y += 0.0031;
    faceRoot.add(
      mesh(sphere(0.0019, 10, 8), M.eyeHighlight, {
        pos: [hl.x, hl.y, hl.z],
        cast: false,
        receive: false,
      }),
    );
    const hl2 = irisPos.clone().addScaledVector(gaze, 0.001);
    hl2.x += 0.0028;
    hl2.y -= 0.0027;
    faceRoot.add(
      mesh(sphere(0.0009, 8, 6), M.eyeHighlight, {
        pos: [hl2.x, hl2.y, hl2.z],
        cast: false,
        receive: false,
      }),
    );

    // Eyelid rims: full almond rim + thicker upper lid + thinner lower lid.
    const rimPts = eyelidPoints(s, 0.0178, 0.0078, 0.11, 0, TAU, 26);
    const upperPts = eyelidPoints(s, 0.0172, 0.0073, 0.11, 0, Math.PI, 14);
    const lowerPts = eyelidPoints(s, 0.0172, 0.0073, 0.11, Math.PI, TAU, 12);
    const lashPts = eyelidPoints(s, 0.0178, 0.0083, 0.11, 0.04, Math.PI - 0.04, 16).map(
      ([x, y, z]) => [x, y + 0.0006, z + 0.0018],
    );
    const creasePts = eyelidPoints(s, 0.0198, 0.0127, 0.11, 0.22, Math.PI - 0.22, 14).map(
      ([x, y, z]) => [x, y + 0.001, z - 0.0008],
    );
    faceRoot.add(
      mesh(
        mergeGeos([
          sweepGeometry(rimPts, { radius: 0.0017, radialSegments: 7, tubularSegments: 44 }),
          sweepGeometry(upperPts, {
            radiusFn: (t) => 0.0032 * (0.45 + 0.55 * Math.sin(Math.PI * clamp(t * 1.02, 0, 1))),
            radialSegments: 8,
            tubularSegments: 20,
          }),
          sweepGeometry(lowerPts, {
            radiusFn: (t) => 0.002 * (0.5 + 0.5 * Math.sin(Math.PI * clamp(t, 0, 1))),
            radialSegments: 7,
            tubularSegments: 18,
          }),
        ]),
        M.skin,
        { name: 'eyelids' },
      ),
    );
    faceRoot.add(
      mesh(
        sweepGeometry(lashPts, { radius: 0.00115, radialSegments: 5, tubularSegments: 22 }),
        M.eyeDark,
        { cast: false, name: 'lashLine' },
      ),
    );
    // Upper lid crease — a fine shadow line.
    faceRoot.add(
      mesh(
        sweepGeometry(creasePts, { radius: 0.00095, radialSegments: 5, tubularSegments: 18 }),
        M.eyeShadow,
        { cast: false, name: 'eyelidCrease' },
      ),
    );
  }
}

function buildBrows(faceRoot, M) {
  const rng = mulberry32(0xb20);
  for (const s of [-1, 1]) {
    const ctrl = [
      [s * 0.012, 0.034, 0.97],
      [s * 0.028, 0.038, 1.04],
      [s * 0.046, 0.044, 1.0],
      [s * 0.063, 0.051, 0.92],
      [s * 0.08, 0.058, 0.78],
    ].map(([x, y, w]) => V(x, y, foreheadZ(x, y) + 0.0042));
    const curve = new THREE.CatmullRomCurve3(ctrl, false, 'centripetal');
    const ribbon = ribbonStrip(curve, {
      width: 0.0115,
      thickness: 0.0046,
      normalHint: (p) => [p.x / (HEAD_RX * HEAD_RX), p.y / (HEAD_RY * HEAD_RY), p.z / (HEAD_RZ * HEAD_RZ)],
      tubularSegments: 22,
      widthSegments: 2,
    });
    faceRoot.add(mesh(ribbon, M.browHair, { name: 'browBase' }));

    // Individual brow hairs, swept upward and outwards.
    const hairs = [];
    const greyHairs = [];
    for (let i = 0; i < 78; i++) {
      const t = Math.pow(rng(), 0.82) * 0.96 + 0.02;
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      const side = V(-tan.y, tan.x, 0).normalize();
      const off = range(rng, -0.0062, 0.0062);
      const root = p.clone().addScaledVector(side, off);
      root.z += 0.0028;
      const len = range(rng, 0.01, 0.021) * (0.55 + 0.55 * Math.sin(Math.PI * t));
      const dir = tan
        .clone()
        .multiplyScalar(0.7)
        .add(V(s * range(rng, 0.05, 0.28), range(rng, 0.3, 0.85), 0.02))
        .normalize();
      const mid = root.clone().addScaledVector(dir, len * 0.55);
      mid.z += 0.0025;
      const tip = root.clone().addScaledVector(dir, len);
      tip.z += 0.0012;
      const target = rng() < 0.14 ? greyHairs : hairs;
      addStrand(target, [root, mid, tip], 0.0015, 0.00035, 4, 5);
    }
    faceRoot.add(mesh(mergeGeos(hairs), M.browHair, { name: 'browHairs', cast: false }));
    if (greyHairs.length) {
      faceRoot.add(mesh(mergeGeos(greyHairs), M.hairGrey, { name: 'browGreyHairs', cast: false }));
    }
  }
}

function buildEars(faceRoot, M) {
  const skin = [];
  const inner = [];
  for (const s of [-1, 1]) {
    // Main ear shell.
    skin.push(
      xform(sphere(1, 22, 16), {
        pos: [s * 0.107, 0.002, -0.006],
        scale: [0.019, 0.038, 0.027],
        rot: [0.03, s * 0.32, s * 0.14],
      }),
    );
    skin.push(
      xform(sphere(1, 16, 12), {
        pos: [s * 0.109, -0.029, -0.001],
        scale: [0.014, 0.017, 0.016],
        rot: [0, s * 0.3, s * 0.2],
      }),
    );
    // Helix rim as a tapered tube.
    const helixPts = [
      [s * 0.112, 0.034, 0.001],
      [s * 0.121, 0.024, 0.008],
      [s * 0.125, 0.004, 0.01],
      [s * 0.12, -0.014, 0.004],
      [s * 0.111, -0.03, -0.004],
    ].map((p) => V(p[0], p[1], p[2]));
    skin.push(
      sweepGeometry(helixPts, {
        radiusFn: (t) => 0.0052 - 0.0022 * t,
        radialSegments: 7,
        tubularSegments: 16,
      }),
    );
    // Concha shadow shape (darker skin).
    inner.push(
      xform(sphere(1, 16, 12), {
        pos: [s * 0.1115, 0.006, 0.005],
        scale: [0.008, 0.023, 0.014],
        rot: [0.02, s * 0.3, s * 0.12],
      }),
    );
  }
  faceRoot.add(mesh(mergeGeos(skin), M.skin, { name: 'ears' }));
  faceRoot.add(mesh(mergeGeos(inner), M.earInner, { name: 'earConcha', cast: false }));
}

function buildHairCap(faceRoot, M) {
  const RX = HEAD_RX + 0.0045;
  const RY = HEAD_RY + 0.005;
  const RZ = HEAD_RZ + 0.0045;
  const yHair = (f) => 0.52 + 0.415 * f - 0.255 * f * f;
  const capMat = doubleSided(M.hair);
  const geo = parametricSurface(92, 22, (u, v) => {
    const phi = (u - 0.5) * TAU;
    const f = Math.cos(phi);
    // Slight irregular hairline.
    const irregular = 0.025 * Math.sin(phi * 7 + 0.6) + 0.015 * Math.sin(phi * 13 + 1.9);
    const hy = clamp(yHair(f) + irregular * (1 - f) * 0.5, -0.7, 0.9);
    const thetaMax = Math.acos(hy);
    const theta = v * thetaMax;
    const st = Math.sin(theta);
    const ct = Math.cos(theta);
    const wave = 1 + 0.012 * Math.sin(phi * 9 + theta * 4) * (1 - v * 0.5);
    return [st * Math.sin(phi) * RX * wave, ct * RY, st * Math.cos(phi) * RZ * wave];
  });
  faceRoot.add(mesh(geo, capMat, { name: 'hairCap' }));

  // Topknot behind the crown.
  faceRoot.add(
    mesh(
      mergeGeos([
        xform(sphere(1, 24, 16), { pos: [0, 0.143, -0.045], scale: [0.056, 0.045, 0.056] }),
        xform(torus(0.046, 0.012, 8, 24), {
          pos: [0, 0.172, -0.045],
          rot: [Math.PI / 2, 0, 0],
        }),
      ]),
      M.hair,
      { name: 'topknot' },
    ),
  );

  // Sideburn locks in front of each ear.
  const rng = mulberry32(0x51de);
  for (const s of [-1, 1]) {
    const locks = [];
    for (let i = 0; i < 6; i++) {
      const zOff = -0.016 + i * 0.007;
      const pts = [
        [s * (0.099 - i * 0.001), 0.07, 0.03 + zOff],
        [s * (0.106 - i * 0.001), 0.045, 0.034 + zOff],
        [s * (0.108 - i * 0.002), 0.012, 0.03 + zOff],
        [s * (0.102 - i * 0.003), -0.022 - i * 0.003, 0.012 + zOff * 0.6],
      ];
      addStrand(locks, pts, 0.0062 - i * 0.0004, 0.0016, 6, 10);
    }
    faceRoot.add(mesh(mergeGeos(locks), M.hair, { name: 'sideburn', cast: false }));
  }
  // A few forehead wisps along the hairline.
  const wisps = [];
  for (let i = 0; i < 14; i++) {
    const x = range(rng, -0.068, 0.068);
    const y0 = 0.092 - Math.abs(x) * 0.15 + range(rng, -0.004, 0.004);
    const z = Math.sqrt(Math.max(0.0004, 1 - (x / HEAD_RX) ** 2 - (y0 / HEAD_RY) ** 2)) * HEAD_RZ + 0.006;
    const p0 = V(x, y0, z);
    const p1 = V(x + range(rng, -0.007, 0.007), y0 - range(rng, 0.006, 0.014), z + 0.004);
    const p2 = V(p1.x + range(rng, -0.004, 0.004), p1.y - range(rng, 0.007, 0.015), z + 0.001);
    addStrand(wisps, [p0, p1, p2], 0.0013, 0.0003, 4, 6);
  }
  faceRoot.add(mesh(mergeGeos(wisps), M.hair, { name: 'hairlineWisps', cast: false }));
}

function buildMoustache(faceRoot, M) {
  const rng = mulberry32(0x3a3a);
  for (const s of [-1, 1]) {
    // Base tapered locks, one flowing over each corner of the mouth.
    const base = [];
    const baseCurve = [
      V(s * 0.004, -0.062, foreheadZ(0.004, -0.062) + 0.009),
      V(s * 0.02, -0.067, 0.113),
      V(s * 0.043, -0.079, 0.1),
      V(s * 0.06, -0.1, 0.084),
      V(s * 0.066, -0.135, 0.066),
      V(s * 0.062, -0.165, 0.052),
    ];
    const curve = new THREE.CatmullRomCurve3(baseCurve, false, 'centripetal');
    base.push(
      ribbonStrip(curve, {
        width: 0.016,
        thickness: 0.0085,
        normalHint: [0, 0.25, 1],
        tubularSegments: 26,
        widthSegments: 2,
      }),
    );
    // Long drooping moustache strands.
    const strands = [];
    const greys = [];
    for (let i = 0; i < 30; i++) {
      const t = Math.pow(rng(), 0.8) * 0.95;
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      const side = V(-tan.y, tan.x, 0.1).normalize();
      const root = p.clone().addScaledVector(side, range(rng, -0.008, 0.008));
      root.z += range(rng, 0.002, 0.006);
      const drop = range(rng, 0.018, 0.07) * (0.4 + t * 0.8);
      const p1 = root.clone().add(V(s * range(rng, 0.004, 0.018), -drop * 0.45, range(rng, 0.012, 0.024)));
      const p2 = p1.clone().add(V(s * range(rng, 0.002, 0.012), -drop * 0.55, range(rng, 0.006, 0.02)));
      const p3 = p2.clone().add(V(s * range(rng, -0.004, 0.004), -drop * 0.35, range(rng, -0.006, 0.004)));
      const target = rng() < 0.16 ? greys : strands;
      addStrand(target, [root, p1, p2, p3], 0.0032, 0.0005, 5, 10);
    }
    faceRoot.add(mesh(mergeGeos(base), M.hair, { name: 'moustacheBase' }));
    faceRoot.add(mesh(mergeGeos(strands), M.hair, { name: 'moustacheStrands', cast: false }));
    if (greys.length) {
      faceRoot.add(mesh(mergeGeos(greys), M.hairGrey, { name: 'moustacheGrey', cast: false }));
    }
  }
}

function buildBeard(faceRoot, M) {
  const rng = mulberry32(0xbea2d);
  const pivot = new THREE.Group();
  pivot.name = 'beardPivot';
  pivot.position.set(0, -0.112, 0.072);
  faceRoot.add(pivot);
  const dark = [];
  const grey = [];
  const darkLong = [];
  const greyLong = [];

  // Roots spread along the chin and jawline (relative to the pivot).
  const count = 84;
  for (let i = 0; i < count; i++) {
    const u = rng();
    const side = i % 2 === 0 ? 1 : -1;
    const xr = (u - 0.5) * 2; // -1..1
    const rootX = xr * 0.062 + range(rng, -0.004, 0.004);
    const center = Math.exp(-(rootX * rootX) / (2 * 0.038 * 0.038));
    const rootY = range(rng, -0.008, 0.012) - (1 - center) * 0.028;
    const rootZ = 0.032 * center - 0.02 * Math.abs(xr) + range(rng, -0.006, 0.008);
    const len = lerp(0.19, 0.36, center) * range(rng, 0.82, 1.16);
    const spread = xr * 0.09 + range(rng, -0.014, 0.014);
    const wave = range(rng, -0.016, 0.016);
    const p0 = V(rootX, rootY, rootZ);
    const p1 = V(rootX + spread * 0.3 + wave * 0.3, rootY - len * 0.26, rootZ + len * 0.11 + 0.022);
    const p2 = V(rootX + spread * 0.7 + wave, rootY - len * 0.62, rootZ + len * 0.26 + 0.035);
    const p3 = V(rootX * 0.6 + spread + wave * 0.6, rootY - len, rootZ + len * 0.33 + 0.045);
    const r0 = range(rng, 0.0038, 0.006);
    const isGrey = rng() < 0.17;
    const isLong = len > 0.29;
    if (isGrey) addStrand(isLong ? greyLong : grey, [p0, p1, p2, p3], r0, 0.0005, 5, 12);
    else addStrand(isLong ? darkLong : dark, [p0, p1, p2, p3], r0, 0.0005, 5, 12);
  }

  // A central under-layer so the beard has mass, not just strands.
  const massCurve = [
    V(0, 0.004, 0.012),
    V(0, -0.08, 0.07),
    V(0.004, -0.17, 0.12),
    V(0, -0.255, 0.15),
  ];
  dark.push(
    ribbonStrip(massCurve, {
      width: 0.07,
      thickness: 0.02,
      normalHint: [0, 0.2, 1],
      tubularSegments: 22,
      widthSegments: 3,
    }),
  );
  // Two side masses.
  for (const s of [-1, 1]) {
    const sideCurve = [
      V(s * 0.045, -0.008, -0.004),
      V(s * 0.058, -0.085, 0.03),
      V(s * 0.052, -0.16, 0.065),
    ];
    dark.push(
      ribbonStrip(sideCurve, {
        width: 0.042,
        thickness: 0.016,
        normalHint: [s * 0.2, 0.2, 1],
        tubularSegments: 16,
        widthSegments: 2,
      }),
    );
  }

  pivot.add(mesh(mergeGeos(dark), M.hair, { name: 'beardMass' }));
  pivot.add(mesh(mergeGeos(darkLong), M.hair, { name: 'beardStrands' }));
  if (grey.length) pivot.add(mesh(mergeGeos(grey), M.hairGrey, { name: 'beardGrey', cast: false }));
  if (greyLong.length) pivot.add(mesh(mergeGeos(greyLong), M.hairGrey, { name: 'beardGreyLong', cast: false }));
  return pivot;
}

/** Refined moustache: layered sweeping locks with combed-along hairs. */
function buildMoustacheV2(faceRoot, M) {
  const rng = mulberry32(0x3a3c);
  for (const s of [-1, 1]) {
    const masses = [];
    const strands = [];
    const greys = [];
    const curves = [];
    for (let i = 0; i < 3; i++) {
      const off = (i - 1) * 0.006;
      const extra = i === 1 ? 0.012 : 0;
      const pts = [
        V(s * (0.003 + off * 0.4), -0.06, 0.111),
        V(s * (0.021 + off), -0.065, 0.108),
        V(s * (0.042 + off * 1.2), -0.077, 0.098),
        V(s * (0.058 + off * 1.4), -0.099, 0.085),
        V(s * (0.064 + off * 1.7), -0.128 - extra, 0.071),
        V(s * (0.06 + off * 2.0), -0.158 - extra, 0.058),
      ];
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      curves.push(curve);
      masses.push(
        ribbonStrip(curve, {
          width: i === 1 ? 0.015 : 0.011,
          thickness: 0.007,
          normalHint: [0, 0.22, 1],
          tubularSegments: 24,
          widthSegments: 2,
        }),
      );
    }
    for (let i = 0; i < 34; i++) {
      const curve = curves[Math.floor(rng() * curves.length) % curves.length];
      const t = Math.pow(rng(), 0.82) * 0.93 + 0.03;
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const side = V(-tan.y, tan.x, 0.03).normalize();
      const root = p.clone().addScaledVector(side, range(rng, -0.0075, 0.0075));
      root.z += range(rng, 0.002, 0.0045);
      const len = range(rng, 0.014, 0.038) * (0.55 + t * 0.6);
      const tip = root
        .clone()
        .addScaledVector(tan, len * 0.75)
        .add(V(s * range(rng, 0.001, 0.007), -len * 0.35, range(rng, 0.003, 0.008)));
      const mid = root
        .clone()
        .lerp(tip, 0.5)
        .add(V(s * 0.002, -0.001, 0.004));
      const target = rng() < 0.12 ? greys : strands;
      addStrand(target, [root, mid, tip], 0.0026, 0.0005, 4, 6);
    }
    faceRoot.add(mesh(mergeGeos(masses), M.hair, { name: 'moustacheLocks' }));
    faceRoot.add(mesh(mergeGeos(strands), M.hair, { name: 'moustacheHairs', cast: false }));
    if (greys.length) {
      faceRoot.add(mesh(mergeGeos(greys), M.hairGrey, { name: 'moustacheGrey', cast: false }));
    }
  }
}

/** Long imperial beard built from broad wavy locks, medium locks and wisps. */
function buildBeardV2(faceRoot, M) {
  const rng = mulberry32(0xbea3d);
  const pivot = new THREE.Group();
  pivot.name = 'beardPivot';
  pivot.position.set(0, -0.112, 0.072);
  faceRoot.add(pivot);

  const darkLocks = [];
  const greyLocks = [];
  const darkMedium = [];
  const greyMedium = [];
  const darkFine = [];
  const greyFine = [];

  // Broad locks that give the beard its silhouette.
  const lockCount = 9;
  for (let i = 0; i < lockCount; i++) {
    const u = lockCount === 1 ? 0.5 : i / (lockCount - 1);
    const x0 = (u - 0.5) * 0.105 + range(rng, -0.004, 0.004);
    const center = Math.exp(-(x0 * x0) / (2 * 0.036 * 0.036));
    const len = lerp(0.17, 0.34, center) * range(rng, 0.9, 1.08);
    const wave = range(rng, -0.018, 0.018);
    const curl = (x0 >= 0 ? 1 : -1) * range(rng, 0.004, 0.016);
    const pts = [
      V(x0 * 0.72, 0.006, -0.002),
      V(x0 * 0.95 + wave * 0.35, -0.055, 0.036),
      V(x0 * 1.05 + wave * 0.7, -0.13, 0.076 + 0.02 * center),
      V(x0 * 0.9 + wave + curl * 0.4, -len * 0.72, 0.106 + 0.03 * center),
      V(x0 * 0.6 + wave * 0.8 + curl, -len, 0.126 + 0.035 * center),
    ];
    const geo = ribbonStrip(pts, {
      width: lerp(0.022, 0.032, center),
      thickness: 0.013,
      normalHint: [0, 0.18, 1],
      tubularSegments: 24,
      widthSegments: 2,
    });
    if (rng() < 0.14) greyLocks.push(geo);
    else darkLocks.push(geo);
  }

  // Medium locks with a gentle S-wave and curling tips.
  for (let i = 0; i < 28; i++) {
    const x0 = range(rng, -0.062, 0.062);
    const center = Math.exp(-(x0 * x0) / (2 * 0.04 * 0.04));
    const len = lerp(0.16, 0.32, center) * range(rng, 0.8, 1.12);
    const wave = range(rng, -0.022, 0.022);
    const curl = (x0 >= 0 ? 1 : -1) * range(rng, 0.002, 0.02);
    const pts = [
      V(x0 * 0.75, range(rng, 0.002, 0.012), range(rng, -0.004, 0.006)),
      V(x0 + wave * 0.3, -len * 0.22, 0.025 + range(rng, 0, 0.012)),
      V(x0 * 1.08 + wave * 0.7, -len * 0.48, 0.06 + 0.015 * center),
      V(x0 * 0.96 + wave + curl * 0.4, -len * 0.75, 0.089 + 0.02 * center),
      V(x0 * 0.7 + wave * 0.8 + curl, -len, 0.112 + 0.025 * center),
    ];
    const target = rng() < 0.17 ? greyMedium : darkMedium;
    addStrand(target, pts, range(rng, 0.0048, 0.007), 0.0014, 6, 14);
  }

  // Fine wisps catch the light and keep the edge from looking sculpted.
  for (let i = 0; i < 26; i++) {
    const x0 = range(rng, -0.07, 0.07);
    const center = Math.exp(-(x0 * x0) / (2 * 0.04 * 0.04));
    const len = lerp(0.14, 0.3, center) * range(rng, 0.75, 1.15);
    const wave = range(rng, -0.03, 0.03);
    const curl = (x0 >= 0 ? 1 : -1) * range(rng, 0.005, 0.025);
    const pts = [
      V(x0, range(rng, 0.0, 0.014), range(rng, -0.008, 0.004)),
      V(x0 + wave * 0.4, -len * 0.3, 0.02 + range(rng, 0, 0.018)),
      V(x0 * 1.15 + wave, -len * 0.65, 0.068 + 0.02 * center),
      V(x0 * 0.85 + wave + curl, -len, 0.106 + 0.02 * center),
    ];
    const target = rng() < 0.22 ? greyFine : darkFine;
    addStrand(target, pts, range(rng, 0.0022, 0.0038), 0.0004, 4, 12);
  }

  pivot.add(mesh(mergeGeos([...darkLocks, ...darkMedium]), M.hair, { name: 'beardDark' }));
  pivot.add(mesh(mergeGeos(darkFine), M.hair, { name: 'beardFine', cast: false }));
  if (greyLocks.length || greyMedium.length) {
    pivot.add(
      mesh(mergeGeos([...greyLocks, ...greyMedium]), M.hairGrey, { name: 'beardGrey' }),
    );
  }
  if (greyFine.length) {
    pivot.add(mesh(mergeGeos(greyFine), M.hairGrey, { name: 'beardGreyFine', cast: false }));
  }
  return pivot;
}

function buildCrown(faceRoot, M) {
  const black = [];
  const gold = [];
  const jade = [];
  const red = [];

  // Cap (worn over the hair).
  black.push(
    xform(new THREE.CylinderGeometry(0.081, 0.103, 0.078, 40, 2, false), {
      pos: [0, 0.113, -0.004],
      scale: [1, 1, 0.94],
    }),
  );
  // Red silk band around the crown base.
  red.push(
    xform(new THREE.CylinderGeometry(0.1035, 0.106, 0.03, 40, 1, true), {
      pos: [0, 0.083, -0.004],
      scale: [1, 1, 0.94],
    }),
  );
  gold.push(
    xform(torus(0.104, 0.012, 10, 48), {
      pos: [0, 0.072, -0.004],
      rot: [Math.PI / 2, 0, 0],
      scale: [1, 0.94, 1],
    }),
    xform(torus(0.086, 0.011, 10, 48), {
      pos: [0, 0.151, -0.004],
      rot: [Math.PI / 2, 0, 0],
      scale: [1, 0.94, 1],
    }),
  );

  // Mian board (綖板) — long, slightly wider at the front.
  black.push(
    xform(roundedBox(0.365, 0.019, 0.262, 0.012, 3), { pos: [0, 0.164, 0.006] }),
  );
  // Gold rim around the board.
  gold.push(
    xform(roundedBox(0.373, 0.007, 0.031, 0.008, 2), { pos: [0, 0.175, 0.145] }),
    xform(roundedBox(0.373, 0.007, 0.031, 0.008, 2), { pos: [0, 0.175, -0.133] }),
    xform(roundedBox(0.03, 0.007, 0.262, 0.008, 2), { pos: [0.179, 0.175, 0.006] }),
    xform(roundedBox(0.03, 0.007, 0.262, 0.008, 2), { pos: [-0.179, 0.175, 0.006] }),
    // Central ridge, sun disc and corner finials.
    xform(roundedBox(0.019, 0.01, 0.18, 0.008, 2), { pos: [0, 0.177, 0.005] }),
    xform(new THREE.CylinderGeometry(0.036, 0.036, 0.011, 24), { pos: [0, 0.18, 0.09] }),
    xform(sphere(0.022, 16, 10), { pos: [0, 0.18, -0.07], scale: [1, 0.6, 1] }),
    xform(sphere(0.017, 14, 10), { pos: [0.178, 0.177, 0.14] }),
    xform(sphere(0.017, 14, 10), { pos: [-0.178, 0.177, 0.14] }),
    xform(sphere(0.017, 14, 10), { pos: [0.178, 0.177, -0.13] }),
    xform(sphere(0.017, 14, 10), { pos: [-0.178, 0.177, -0.13] }),
  );
  // A tiny sun-bird relief on the top disc.
  gold.push(
    xform(torus(0.021, 0.0045, 6, 18), { pos: [0, 0.1865, 0.09], rot: [Math.PI / 2, 0, 0] }),
  );

  // Hairpin (玉笄) through the crown.
  gold.push(
    xform(new THREE.CylinderGeometry(0.0085, 0.0085, 0.34, 14), {
      pos: [0, 0.12, -0.003],
      rot: [0, 0, Math.PI / 2],
    }),
    xform(torus(0.025, 0.008, 8, 20), {
      pos: [0.06, 0.12, 0.013],
      rot: [0, 0, Math.PI / 2],
    }),
  );
  for (const s of [-1, 1]) {
    jade.push(
      xform(new THREE.CylinderGeometry(0.018, 0.018, 0.034, 16), {
        pos: [s * 0.179, 0.12, -0.003],
        rot: [0, 0, Math.PI / 2],
      }),
      xform(sphere(0.021, 14, 10), { pos: [s * 0.2, 0.12, -0.003] }),
    );
  }
  // Red ribbons (缨) from the board down to the cap.
  for (const s of [-1, 1]) {
    const pts = [
      V(s * 0.165, 0.158, 0.075),
      V(s * 0.15, 0.135, 0.068),
      V(s * 0.14, 0.105, 0.045),
      V(s * 0.137, 0.085, 0.02),
    ];
    red.push(
      ribbonStrip(pts, { width: 0.017, thickness: 0.006, normalHint: [s * 0.6, 0.1, 0.8], tubularSegments: 16 }),
    );
  }
  // Front forehead ornament hanging from the cap: a small jade/cloud plaque.
  gold.push(
    xform(roundedBox(0.055, 0.035, 0.018, 0.008, 2), { pos: [0, 0.075, 0.102] }),
    xform(sphere(0.012, 12, 8), { pos: [0, 0.075, 0.114] }),
  );
  jade.push(xform(sphere(0.007, 10, 8), { pos: [0, 0.075, 0.122] }));

  faceRoot.add(mesh(mergeGeos(black), M.blackLacquer, { name: 'crownCap' }));
  faceRoot.add(mesh(mergeGeos(gold), M.gold, { name: 'crownGold' }));
  faceRoot.add(mesh(mergeGeos(jade), M.jadeWhite, { name: 'crownJade' }));
  faceRoot.add(mesh(mergeGeos(red), M.redBrocade, { name: 'crownRibbons', cast: false }));

  // --- Bead curtains: 12 strings front, 12 strings back -------------------------
  const beadDefs = [
    { mat: M.pearl, radius: 0.0062 },
    { mat: M.jade, radius: 0.0065 },
    { mat: M.agate, radius: 0.0062 },
    { mat: M.gold, radius: 0.0069 },
  ];
  const frontPivot = new THREE.Group();
  frontPivot.name = 'tasselFrontPivot';
  frontPivot.position.set(0, 0.15, 0.133);
  faceRoot.add(frontPivot);
  const backPivot = new THREE.Group();
  backPivot.name = 'tasselBackPivot';
  backPivot.position.set(0, 0.15, -0.133);
  faceRoot.add(backPivot);

  const makeCurtain = (pivot, rows, beads, seedOffset, zSign) => {
    const rng = mulberry32(0x7a55 + seedOffset);
    const cords = [];
    const goldBeads = [];
    const collectors = beadDefs.map(() => []);
    const n = 12;
    for (let r = 0; r < n; r++) {
      const x = lerp(-0.154, 0.154, r / (n - 1));
      const len = beads * 0.0115 + 0.012;
      // Slightly varying lengths make the curtain feel hand-strung.
      const total = len + range(rng, -0.002, 0.003);
      cords.push(
        sweepGeometry(
          [
            [x, 0, 0],
            [x, -total * 0.5, -zSign * 0.002],
            [x, -total, 0],
          ],
          { radius: 0.00115, radialSegments: 4, tubularSegments: 6, caps: false },
        ),
      );
      // Top cap + front rosette.
      goldBeads.push(
        xform(sphere(0.0042, 10, 8), { pos: [x, -0.004, 0] }),
      );
      for (let b = 0; b < beads; b++) {
        const y = -(0.013 + b * 0.0115);
        // Colour sequence steps across rows to form diagonal bands.
        const idx = (b + r + seedOffset) % beadDefs.length;
        const def = beadDefs[idx];
        const radius = def.radius * range(rng, 0.9, 1.08);
        collectors[idx].push(
          xform(sphere(1, 12, 9), {
            pos: [x + range(rng, -0.0006, 0.0006), y, range(rng, -0.0008, 0.0008)],
            scale: [radius, radius, radius * 0.95],
          }),
        );
      }
      // Bottom gold tip.
      goldBeads.push(xform(sphere(0.0038, 8, 6), { pos: [x, -(0.019 + beads * 0.0115), 0] }));
      // Small gold ring on the board edge at each string.
      goldBeads.push(
        xform(torus(0.0085, 0.003, 6, 14), {
          pos: [x, 0.004, 0],
          rot: [Math.PI / 2, 0, 0],
        }),
      );
    }
    pivot.add(mesh(mergeGeos(cords), M.threadGold, { name: 'tasselCords', cast: false }));
    pivot.add(mesh(mergeGeos(goldBeads), M.gold, { name: 'tasselGold', cast: false }));
    collectors.forEach((list, i) => {
      if (list.length) {
        pivot.add(
          mesh(mergeGeos(list), beadDefs[i].mat, {
            name: `tasselBeads-${i}`,
            cast: false,
            receive: false,
          }),
        );
      }
    });
  };
  makeCurtain(frontPivot, 12, 7, 0, 1);
  makeCurtain(backPivot, 12, 10, 2, -1);
  return { frontPivot, backPivot };
}

/* ================================================================== */
/* Torso, collar, belt, chest roundel                                  */
/* ================================================================== */

function buildTorso(rig, M) {
  const clothBlack = doubleSided(M.blackBrocade);
  const clothRed = doubleSided(M.redBrocade);
  const torso = parametricSurface(72, 34, (u, v) => {
    const y = lerp(0.03, 0.63, v);
    const { w, d } = torsoAt(y);
    const theta = Math.PI + u * TAU;
    const folds = 1 + 0.011 * Math.sin(theta * 5 + y * 13) * Math.sin(Math.PI * v);
    return [Math.sin(theta) * w * folds, y, Math.cos(theta) * d * folds];
  });
  const shoulderL = xform(sphere(1, 28, 18), {
    pos: [0.235, 0.57, -0.002],
    scale: [0.105, 0.068, 0.098],
  });
  const shoulderR = xform(sphere(1, 28, 18), {
    pos: [-0.235, 0.57, -0.002],
    scale: [0.105, 0.068, 0.098],
  });
  rig.add(mesh(mergeGeos([torso, shoulderL, shoulderR]), clothBlack, { name: 'robeTorso' }));

  // Neck.
  rig.add(
    mesh(new THREE.CylinderGeometry(0.056, 0.068, 0.16, 26, 2), M.skin, {
      pos: [0, 0.675, 0.0],
      name: 'neck',
    }),
  );

  // --- Crossed collar (交领右衽) -------------------------------------------------
  const stripZ = (x, y) => chestZ(x, y) + 0.004;
  const collarWhite = [
    [-0.074, 0.625],
    [-0.05, 0.598],
    [-0.015, 0.572],
    [0.022, 0.594],
    [0.05, 0.612],
    [0.078, 0.63],
  ].map(([x, y]) => V(x, y, stripZ(x, y)));
  rig.add(
    mesh(
      ribbonStrip(collarWhite, {
        width: 0.042,
        thickness: 0.012,
        normalHint: (p) => [p.x * 0.4, 0.15, 1],
        tubularSegments: 30,
      }),
      M.silkWhite,
      { name: 'innerWhiteCollar' },
    ),
  );
  const makeLapel = (pts, name) => {
    const goldPts = pts.map(([x, y, extra = 0]) => V(x, y, chestZ(x, y) + 0.007 + extra));
    rig.add(
      mesh(
        ribbonStrip(goldPts, {
          width: 0.062,
          thickness: 0.012,
          normalHint: (p) => [p.x * 0.35, 0.12, 1],
          tubularSegments: 34,
        }),
        M.antiqueGold,
        { name: `${name}Gold` },
      ),
    );
    const redPts = pts.map(([x, y, extra = 0]) => V(x, y, chestZ(x, y) + 0.011 + extra));
    rig.add(
      mesh(
        ribbonStrip(redPts, {
          width: 0.044,
          thickness: 0.014,
          normalHint: (p) => [p.x * 0.35, 0.12, 1],
          tubularSegments: 34,
        }),
        clothRed,
        { name: `${name}Red` },
      ),
    );
  };
  // Under lapel (wearer's right → centre).
  makeLapel(
    [
      [-0.085, 0.628, 0.0],
      [-0.062, 0.603, 0.0],
      [-0.028, 0.558, 0.0],
      [0.004, 0.512, 0.0],
      [0.032, 0.478, 0.0],
    ],
    'underLapel',
  );
  // Over lapel (wearer's left → right waist).
  makeLapel(
    [
      [0.086, 0.628, 0.004],
      [0.07, 0.6, 0.004],
      [0.032, 0.545, 0.004],
      [-0.018, 0.475, 0.004],
      [-0.074, 0.398, 0.004],
      [-0.118, 0.34, 0.0],
    ],
    'overLapel',
  );
  // Collar jade clasp at the crossing.
  rig.add(
    mesh(
      mergeGeos([
        xform(torus(0.027, 0.008, 10, 24), {
          pos: [0.006, 0.492, chestZ(0.006, 0.492) + 0.03],
        }),
      ]),
      M.gold,
      { name: 'collarClaspGold' },
    ),
  );
  rig.add(
    mesh(sphere(0.018, 18, 14), M.jade, {
      pos: [0.006, 0.492, chestZ(0.006, 0.492) + 0.035],
      name: 'collarClaspJade',
    }),
  );

  // --- Chest dragon roundel ------------------------------------------------------
  const roundelMat = new THREE.MeshStandardMaterial({
    map: M._textures.roundels.dragon,
    transparent: true,
    alphaTest: 0.03,
    roughness: 0.36,
    metalness: 0.72,
    envMapIntensity: 1.15,
    color: 0xf2d08c,
    emissive: 0x3a2810,
    emissiveIntensity: 0.35,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const chestRoundel = mesh(new THREE.PlaneGeometry(0.235, 0.235), roundelMat, {
    pos: [0, 0.425, chestZ(0, 0.425) + 0.012],
    rot: [-0.1, 0, 0],
    cast: false,
    receive: false,
    name: 'chestDragonRoundel',
  });
  chestRoundel.renderOrder = 3;
  rig.add(chestRoundel);

  // --- Waist sash (大带) ---------------------------------------------------------
  const beltPts = [];
  const edgeTop = [];
  const edgeBottom = [];
  const beltN = 48;
  for (let i = 0; i < beltN; i++) {
    const a = (i / beltN) * TAU;
    const { w, d } = torsoAt(0.31);
    const x = Math.sin(a) * (w + 0.004);
    const z = Math.cos(a) * (d + 0.004);
    beltPts.push(V(x, 0.31, z));
    edgeTop.push(V(x * 1.004, 0.356, z * 1.004));
    edgeBottom.push(V(x * 1.004, 0.264, z * 1.004));
  }
  const radialHint = (p) => [p.x, 0, p.z];
  rig.add(
    mesh(
      ribbonStrip(beltPts, {
        width: 0.097,
        thickness: 0.016,
        normalHint: radialHint,
        closed: true,
        tubularSegments: 64,
      }),
      clothRed,
      { name: 'imperialSash' },
    ),
  );
  for (const edge of [edgeTop, edgeBottom]) {
    rig.add(
      mesh(
        ribbonStrip(edge, {
          width: 0.018,
          thickness: 0.019,
          normalHint: radialHint,
          closed: true,
          tubularSegments: 64,
        }),
        M.gold,
        { name: 'sashGoldEdge' },
      ),
    );
  }
  // Jade belt plaque with gold frame.
  rig.add(
    mesh(
      roundedBox(0.155, 0.112, 0.024, 0.03, 3),
      M.gold,
      { pos: [0, 0.31, torsoAt(0.31).d + 0.016] },
    ),
  );
  rig.add(
    mesh(
      xform(sphere(1, 24, 16), { scale: [0.065, 0.047, 0.018] }),
      M.jade,
      { pos: [0, 0.31, torsoAt(0.31).d + 0.031] },
    ),
  );
  rig.add(
    mesh(
      mergeGeos([
        xform(roundedBox(0.024, 0.024, 0.008, 0.006, 2), { pos: [0, 0.31, torsoAt(0.31).d + 0.05] }),
        xform(sphere(0.018, 14, 10), { pos: [0, 0.31, torsoAt(0.31).d + 0.052], scale: [1, 1, 0.45] }),
      ]),
      M.antiqueGold,
      { name: 'beltPlaqueDetail' },
    ),
  );
}

/* ================================================================== */
/* Sleeves and hands                                                   */
/* ================================================================== */

function sleeveCenter(s) {
  const curve = new THREE.CatmullRomCurve3(
    [V(s * 0.215, 0.56, -0.01), V(s * 0.272, 0.46, 0.21), V(s * 0.27, 0.43, 0.545)],
    false,
    'centripetal',
  );
  return curve;
}

function sleeveFrame(curve, t) {
  const p = curve.getPointAt(t);
  const T = curve.getTangentAt(t).normalize();
  const side = new THREE.Vector3().crossVectors(T, V(0, 1, 0)).normalize();
  const down = new THREE.Vector3().crossVectors(T, side).normalize();
  const up = down.clone().negate();
  return { p, T, side, down, up };
}

function sleeveGeometry(sideSign, { inner = false } = {}) {
  const curve = sleeveCenter(sideSign);
  const nu = 32;
  const nv = inner ? 8 : 26;
  const t0 = inner ? 0.8 : 0;
  const t1 = 1;
  const positions = [];
  const uvs = [];
  const indices = [];
  const radScale = inner ? 0.86 : 1;

  for (let i = 0; i <= nv; i++) {
    const t = lerp(t0, t1, i / nv);
    const { p, side, down, up } = sleeveFrame(curve, t);
    const rSide = (0.078 + 0.03 * t) * radScale;
    const rUp = (0.082 + 0.04 * t) * radScale;
    const rDown = rUp * (1 + 0.75 * t * t) * (inner ? 1.02 : 1);
    const drop = (0.012 + 0.048 * t * t) * (inner ? 0.9 : 1);
    const center = p.clone().addScaledVector(down, drop);
    for (let j = 0; j <= nu; j++) {
      const phi = (j / nu) * TAU;
      const cs = Math.cos(phi);
      const sn = Math.sin(phi);
      const folds = 1 + 0.06 * Math.sin(phi * 5 + t * 4 + sideSign) * smoothstep(0.15, 1, t);
      const rv = sn >= 0 ? rUp * sn : rDown * sn;
      const pos = center
        .clone()
        .addScaledVector(side, cs * rSide * folds)
        .addScaledVector(up, rv * folds);
      positions.push(pos.x, pos.y, pos.z);
      uvs.push(j / nu, 1 - i / nv);
    }
  }
  const stride = nu + 1;
  for (let i = 0; i < nv; i++) {
    for (let j = 0; j < nu; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function sleeveRingPoints(sideSign, t, scale = 1) {
  const curve = sleeveCenter(sideSign);
  const { p, side, down, up } = sleeveFrame(curve, t);
  const rSide = (0.078 + 0.03 * t) * scale;
  const rUp = (0.082 + 0.04 * t) * scale;
  const rDown = rUp * (1 + 0.75 * t * t);
  const drop = 0.012 + 0.048 * t * t;
  const center = p.clone().addScaledVector(down, drop);
  const pts = [];
  for (let j = 0; j < 36; j++) {
    const phi = (j / 36) * TAU;
    const cs = Math.cos(phi);
    const sn = Math.sin(phi);
    const rv = sn >= 0 ? rUp * sn : rDown * sn;
    pts.push(
      center
        .clone()
        .addScaledVector(side, cs * rSide)
        .addScaledVector(up, rv)
        .toArray(),
    );
  }
  return pts;
}

function buildHand(sideSign, M) {
  const s = sideSign;
  const cx = s * 0.267;
  const skin = [];
  const nails = [];
  // Palm + back of hand.
  skin.push(
    xform(sphere(1, 28, 18), {
      pos: [cx, 0.454, 0.56],
      scale: [0.037, 0.0225, 0.052],
      rot: [0.2, 0, s * 0.05],
    }),
    xform(new THREE.CylinderGeometry(0.03, 0.035, 0.085, 20, 2), {
      pos: [cx, 0.45, 0.512],
      rot: [Math.PI / 2, 0, 0],
    }),
  );
  // Four fingers curling over the bar.
  const dxs = [-0.0265, -0.009, 0.009, 0.0265];
  dxs.forEach((dx, idx) => {
    const x = cx + dx;
    const lenAdj = idx === 1 || idx === 2 ? 0.004 : 0;
    const pts = [
      [x, 0.449, 0.588],
      [x + s * dx * 0.07, 0.456, 0.611 + lenAdj],
      [x, 0.44, 0.635 + lenAdj],
      [x, 0.413, 0.634 + lenAdj],
      [x, 0.396, 0.613 + lenAdj],
    ];
    addStrand(skin, pts, 0.0104, 0.0046, 9, 16);
    // Knuckle dimples / creases omitted for cleanliness.
    nails.push(
      xform(sphere(1, 12, 8), {
        pos: [x, 0.397, 0.619 + lenAdj],
        scale: [0.0062, 0.0026, 0.0082],
        rot: [-0.55, 0, 0],
      }),
    );
  });
  // Thumb wrapping the inner side.
  const thumbPts = [
    [cx - s * 0.028, 0.462, 0.553],
    [cx - s * 0.043, 0.452, 0.573],
    [cx - s * 0.047, 0.43, 0.595],
    [cx - s * 0.034, 0.408, 0.607],
    [cx - s * 0.02, 0.403, 0.6],
  ];
  addStrand(skin, thumbPts, 0.0122, 0.0065, 9, 16);
  nails.push(
    xform(sphere(1, 12, 8), {
      pos: [cx - s * 0.022, 0.403, 0.605],
      scale: [0.0075, 0.0027, 0.0085],
      rot: [-0.3, s * 0.5, 0],
    }),
  );
  const hand = group('emperorHand');
  hand.add(mesh(mergeGeos(skin), M.skin, { name: 'handSkin' }));
  hand.add(mesh(mergeGeos(nails), M.nail, { name: 'fingernails', cast: false }));
  return hand;
}

function buildSleeves(rig, M) {
  const clothBlack = doubleSided(M.blackBrocade);
  const clothRed = doubleSided(M.redBrocadeDark);
  // Sleeves are seen from the inside when the arms reach forward; keep the
  // fabric dark and matte so grazing-angle sheen does not bleach them.
  clothBlack.sheen = 0.14;
  clothBlack.sheenRoughness = 0.7;
  clothBlack.sheenColor.set(0x5a452c);
  clothBlack.roughness = 0.68;
  clothBlack.envMapIntensity = 0.5;
  clothRed.sheen = 0.18;
  clothRed.sheenColor.set(0x6e4c3a);
  clothRed.roughness = 0.72;
  clothRed.envMapIntensity = 0.4;
  const result = {};
  for (const s of [-1, 1]) {
    const shoulder = V(s * 0.215, 0.56, -0.01);
    const pivot = new THREE.Group();
    pivot.name = s < 0 ? 'sleeveLeft' : 'sleeveRight';
    pivot.position.copy(shoulder);
    const innerRig = new THREE.Group();
    innerRig.position.copy(shoulder.clone().negate());
    pivot.add(innerRig);
    rig.add(pivot);

    innerRig.add(mesh(sleeveGeometry(s), clothBlack, { name: 'wideSleeve' }));
    innerRig.add(mesh(sleeveGeometry(s, { inner: true }), clothRed, { name: 'sleeveLining', cast: false }));
    // One slim gilt cuff ring at the opening.
    const ringOuter = sleeveRingPoints(s, 1.0);
    const cuff = sweepGeometry(ringOuter, {
      radius: 0.0095,
      radialSegments: 7,
      tubularSegments: 48,
      closed: true,
    });
    innerRig.add(mesh(cuff, M.gold, { name: 'sleeveCuff' }));
    // Upper sleeve cloud embroidery: a small gold dragon roundel on the outside.
    innerRig.add(buildHand(s, M));
    result[s < 0 ? 'left' : 'right'] = { pivot, rig: innerRig, shoulder };
  }
  return result;
}

/* ================================================================== */
/* Lower robe, apron, sash ends                                        */
/* ================================================================== */

function skirtSurface({
  start = 0.62,
  length = 0.55,
  yTop = 0.34,
  w0 = 0.205,
  w1 = 0.45,
  d0 = 0.165,
  d1 = 0.4,
  phase = 0,
  folds = 0.055,
}) {
  return parametricSurface(68, 26, (u, v) => {
    const theta = start + u * (TAU - 2 * start);
    const round = Math.pow(v, 0.9);
    const w = lerp(w0, w1, round);
    const d = lerp(d0, d1, round);
    const fold = 1 + folds * Math.pow(v, 1.35) * Math.sin(theta * 12 + phase) + 0.02 * Math.sin(theta * 5 - v * 3);
    const y = yTop - v * length - 0.018 * Math.sin(theta * 9 + phase) * v * v;
    return [Math.sin(theta) * w * fold, y, Math.cos(theta) * d * fold];
  });
}

function buildSkirt(rig, M) {
  const clothBlack = doubleSided(M.blackBrocade);
  const clothRed = doubleSided(M.redBrocade);
  const pivot = new THREE.Group();
  pivot.name = 'skirtPivot';
  pivot.position.copy(WAIST_PIVOT);
  const innerRig = new THREE.Group();
  innerRig.position.copy(WAIST_PIVOT.clone().negate());
  pivot.add(innerRig);
  rig.add(pivot);

  // Outer black skirt and crimson under-skirt.
  innerRig.add(
    mesh(skirtSurface({ start: 0.64, length: 0.56, w1: 0.61, d1: 0.5, phase: 0.0 }), clothBlack, {
      name: 'robeSkirt',
    }),
  );
  innerRig.add(
    mesh(
      skirtSurface({ start: 0.66, length: 0.63, w1: 0.64, d1: 0.52, phase: 0.9, folds: 0.045 }),
      clothRed,
      { name: 'robeUnderSkirt' },
    ),
  );

  // Gold hems and front edge trims.
  const trimGeos = [];
  const outerPts = [];
  const underPts = [];
  const start = 0.64;
  for (let i = 0; i <= 48; i++) {
    const theta = start + (i / 48) * (TAU - 2 * start);
    const fold = 1 + 0.055 * Math.sin(theta * 12) + 0.02 * Math.sin(theta * 5 - 3);
    outerPts.push([Math.sin(theta) * 0.61 * fold, 0.34 - 0.56 - 0.018 * Math.sin(theta * 9), Math.cos(theta) * 0.5 * fold]);
    const fold2 = 1 + 0.045 * 0.9 * Math.sin(theta * 12 + 0.9) + 0.02 * Math.sin(theta * 5 - 3);
    underPts.push([Math.sin(theta) * 0.64 * fold2, 0.34 - 0.63 - 0.018 * Math.sin(theta * 9 + 0.9), Math.cos(theta) * 0.52 * fold2]);
  }
  trimGeos.push(
    sweepGeometry(outerPts, { radius: 0.014, radialSegments: 8, tubularSegments: 80 }),
    sweepGeometry(underPts, { radius: 0.01, radialSegments: 7, tubularSegments: 80 }),
  );
  for (const theta of [start + 0.004, TAU - start - 0.004]) {
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const v = i / 12;
      const w = lerp(0.205, 0.61, Math.pow(v, 0.9));
      const d = lerp(0.165, 0.5, Math.pow(v, 0.9));
      const fold = 1 + 0.055 * Math.pow(v, 1.35) * Math.sin(theta * 12);
      pts.push([Math.sin(theta) * w * fold, 0.34 - v * 0.56 - 0.015 * v * v, Math.cos(theta) * d * fold]);
    }
    trimGeos.push(sweepGeometry(pts, { radius: 0.012, radialSegments: 7, tubularSegments: 26 }));
  }
  innerRig.add(mesh(mergeGeos(trimGeos), M.antiqueGold, { name: 'skirtGildedHem' }));

  // --- Front apron (蔽膝) -------------------------------------------------------
  const apronPoint = (u, v) => {
    const taper = 1 - 0.32 * Math.pow(smoothstep(0.86, 1, v), 2);
    const width = (0.148 + 0.12 * v) * taper;
    const x = (u - 0.5) * width;
    const y = 0.325 - v * 0.74;
    const z = 0.168 + v * 0.3 + 0.034 * Math.cos((u - 0.5) * Math.PI) - 0.018 * Math.sin(v * Math.PI);
    return [x, y, z];
  };
  const apronGeo = parametricSurface(12, 28, apronPoint);
  const apronRed = doubleSided(M.redBrocade);
  innerRig.add(mesh(apronGeo, apronRed, { name: 'apronBixi' }));
  // Apron gold borders (sides + bottom).
  const apronTrim = [];
  for (const u of [0.01, 0.99]) {
    const pts = [];
    for (let i = 0; i <= 14; i++) pts.push(apronPoint(u, i / 14));
    apronTrim.push(sweepGeometry(pts, { radius: 0.012, radialSegments: 7, tubularSegments: 28 }));
  }
  const bottomPts = [];
  for (let i = 0; i <= 14; i++) bottomPts.push(apronPoint(i / 14, 1));
  apronTrim.push(sweepGeometry(bottomPts, { radius: 0.013, radialSegments: 7, tubularSegments: 28 }));
  // Center gold stripe running down.
  const midPts = [];
  for (let i = 2; i <= 14; i++) midPts.push(apronPoint(0.5, i / 14));
  innerRig.add(mesh(mergeGeos(apronTrim), M.gold, { name: 'apronGildedEdge' }));

  // Embroidered gold dragon on the apron.
  const roundelMat = new THREE.MeshStandardMaterial({
    map: M._textures.roundels.dragon,
    transparent: true,
    alphaTest: 0.03,
    roughness: 0.36,
    metalness: 0.72,
    envMapIntensity: 1.1,
    color: 0xf0cf8c,
    emissive: 0x3a2810,
    emissiveIntensity: 0.3,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const apronRoundel = mesh(new THREE.PlaneGeometry(0.2, 0.2), roundelMat, {
    pos: [0, 0.325 - 0.74 * 0.62, 0.168 + 0.3 * 0.62 + 0.034 + 0.014],
    rot: [-0.38, 0, 0],
    cast: false,
    receive: false,
    name: 'apronDragonRoundel',
  });
  apronRoundel.renderOrder = 3;
  innerRig.add(apronRoundel);

  // Apron tassel and a small jade pendant at the tip.
  const tipY = 0.325 - 0.74 - 0.02;
  const tipZ = 0.168 + 0.3 + 0.02;
  const tassel = [];
  const tasselRng = mulberry32(0x7a55e1);
  tassel.push(
    xform(sphere(0.03, 16, 12), { pos: [0, tipY + 0.015, tipZ + 0.012], scale: [1, 0.7, 0.85] }),
    xform(new THREE.CylinderGeometry(0.02, 0.028, 0.05, 16), { pos: [0, tipY - 0.025, tipZ + 0.012] }),
  );
  const threads = [];
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * TAU;
    const rr = 0.024;
    addStrand(
      threads,
      [
        [Math.cos(a) * rr, tipY - 0.045, tipZ + 0.012 + Math.sin(a) * rr * 0.4],
        [Math.cos(a) * rr * 1.3, tipY - 0.095, tipZ + 0.015 + Math.sin(a) * rr * 0.5],
        [Math.cos(a) * rr * 1.5, tipY - 0.15 - range(tasselRng, 0, 0.03), tipZ + 0.018 + Math.sin(a) * rr * 0.5],
      ],
      0.0055,
      0.002,
      5,
      8,
    );
  }
  innerRig.add(mesh(mergeGeos(tassel), M.gold, { name: 'apronTasselCap' }));
  innerRig.add(mesh(mergeGeos(threads), M.threadRed, { name: 'apronTassel', cast: false }));

  // --- Sash ends hanging at the front of the skirt ------------------------------
  for (const s of [-1, 1]) {
    const y = 0.315;
    const x0 = s * 0.078;
    const pts = [
      V(x0, y, chestZ(x0, y) + 0.018),
      V(x0 + s * 0.006, 0.16, 0.205),
      V(x0 + s * 0.016, 0.01, 0.245),
      V(x0 + s * 0.02, -0.09, 0.263),
    ];
    innerRig.add(
      mesh(
        ribbonStrip(pts, { width: 0.066, thickness: 0.01, normalHint: [0, 0.15, 1], tubularSegments: 26 }),
        M.gold,
        { name: 'sashEndGold' },
      ),
    );
    innerRig.add(
      mesh(
        ribbonStrip(
          pts.map((p) => V(p.x, p.y, p.z + 0.006)),
          { width: 0.048, thickness: 0.01, normalHint: [0, 0.15, 1], tubularSegments: 26 },
        ),
        clothRed,
        { name: 'sashEnd' },
      ),
    );
    // Tassel at each end.
    const endP = pts[pts.length - 1];
    const tas = [];
    tas.push(
      xform(new THREE.CylinderGeometry(0.012, 0.016, 0.04, 12), { pos: [endP.x, endP.y - 0.02, endP.z + 0.008] }),
      xform(sphere(0.016, 12, 8), { pos: [endP.x, endP.y - 0.002, endP.z + 0.008] }),
    );
    const threads = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      addStrand(
        threads,
        [
          [endP.x + Math.cos(a) * 0.007, endP.y - 0.035, endP.z + 0.008],
          [endP.x + Math.cos(a) * 0.012, endP.y - 0.09, endP.z + 0.012],
          [endP.x + Math.cos(a) * 0.014, endP.y - 0.15, endP.z + 0.014],
        ],
        0.0045,
        0.0016,
        5,
        8,
      );
    }
    innerRig.add(mesh(mergeGeos(tas), M.gold, { name: 'sashEndCap' }));
    innerRig.add(mesh(mergeGeos(threads), M.threadRed, { name: 'sashEndTassel', cast: false }));
  }

  return pivot;
}

/* ================================================================== */
/* Jade pendant set and imperial sword                                 */
/* ================================================================== */

function buildPendant(rig, M) {
  const pivot = new THREE.Group();
  pivot.name = 'jadePendantPivot';
  pivot.position.set(0.205, 0.29, 0.075);
  pivot.rotation.z = -0.08;
  rig.add(pivot);
  const gold = [];
  const red = [];
  const jade = [];
  const agate = [];
  const pearl = [];
  const rng = mulberry32(0x3ade);

  // Top ring and silk cords.
  gold.push(xform(torus(0.025, 0.007, 8, 20), { pos: [0, 0.0, 0], rot: [0, 0, 0.2] }));
  const hangs = [
    { x: -0.045, len: 0.26, phase: 0.3, big: false },
    { x: 0.0, len: 0.34, phase: 0.0, big: true },
    { x: 0.04, len: 0.23, phase: 0.6, big: false },
  ];
  for (const h of hangs) {
    const pts = [
      [0, -0.02, 0],
      [h.x * 0.7, -0.07, 0.018],
      [h.x, -0.12, 0.028],
      [h.x, -h.len * 0.75, 0.032],
    ];
    red.push(
      sweepGeometry(pts, { radius: 0.0042, radialSegments: 5, tubularSegments: 16, caps: false }),
    );
    // Jade bi disc (flat ring) hanging at mid-length.
    const by = -0.15 - h.phase * 0.03;
    jade.push(
      xform(new THREE.TorusGeometry(h.big ? 0.04 : 0.03, h.big ? 0.013 : 0.01, 10, 32), {
        pos: [h.x, by, 0.04],
        rot: [0.05, -0.35, 0],
      }),
    );
    gold.push(
      xform(torus((h.big ? 0.04 : 0.03) + 0.012, 0.0038, 6, 24), {
        pos: [h.x, by, 0.043],
        rot: [0.05, -0.35, 0],
      }),
      xform(new THREE.CylinderGeometry(0.012, 0.012, 0.024, 12), { pos: [h.x, by + 0.058, 0.037] }),
      xform(new THREE.CylinderGeometry(0.011, 0.013, 0.02, 12), { pos: [h.x, by - 0.058, 0.037] }),
    );
    // Lower jade tube and beads.
    jade.push(
      xform(new THREE.CylinderGeometry(0.012, 0.013, 0.065, 14), { pos: [h.x, -h.len * 0.73, 0.038] }),
      xform(sphere(0.016, 14, 10), { pos: [h.x, -h.len * 0.88, 0.04], scale: [1, 1.2, 0.85] }),
    );
    gold.push(
      xform(torus(0.018, 0.0045, 6, 20), { pos: [h.x, -h.len * 0.79, 0.04], rot: [Math.PI / 2, 0, 0] }),
    );
    agate.push(xform(sphere(0.013, 12, 8), { pos: [h.x * 0.8, -0.075, 0.03] }));
    pearl.push(
      xform(sphere(0.011, 12, 8), { pos: [h.x * 0.5, -0.1, 0.024] }),
      xform(sphere(0.009, 12, 8), { pos: [h.x, -0.21, 0.036] }),
    );
    // Tassel.
    const ty = -h.len;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      addStrand(
        red,
        [
          [h.x + Math.cos(a) * 0.008, ty, 0.038],
          [h.x + Math.cos(a) * 0.014, ty - 0.055, 0.04],
          [h.x + Math.cos(a) * 0.017, ty - 0.13 - range(rng, 0, 0.03), 0.041],
        ],
        0.0044,
        0.0016,
        5,
        8,
      );
    }
    gold.push(xform(new THREE.CylinderGeometry(0.013, 0.016, 0.04, 12), { pos: [h.x, ty + 0.022, 0.038] }));
  }
  // Carved jade pendant hilt-like centre piece.
  jade.push(
    xform(new THREE.TorusGeometry(0.026, 0.01, 8, 24), { pos: [0, -0.04, 0.028], rot: [0.1, 0, Math.PI / 2] }),
  );
  pivot.add(mesh(mergeGeos(gold), M.gold, { name: 'pendantGold' }));
  pivot.add(mesh(mergeGeos(red), M.threadRed, { name: 'pendantCords', cast: false }));
  pivot.add(mesh(mergeGeos(jade), M.jade, { name: 'pendantJade' }));
  if (agate.length) pivot.add(mesh(mergeGeos(agate), M.agate, { name: 'pendantAgate' }));
  if (pearl.length) pivot.add(mesh(mergeGeos(pearl), M.pearl, { name: 'pendantPearl' }));
  return pivot;
}

function buildSword(rig, M) {
  const pivot = new THREE.Group();
  pivot.name = 'swordPivot';
  pivot.position.set(-0.21, 0.3, -0.01);
  pivot.rotation.set(0.42, 0.12, -0.28);
  rig.add(pivot);
  const black = [];
  const gold = [];
  const jade = [];
  const red = [];
  // Scabbard.
  black.push(
    xform(roundedBox(0.055, 0.84, 0.026, 0.022, 3), { pos: [0, -0.44, 0] }),
    xform(sphere(1, 16, 10), { pos: [0, -0.86, 0], scale: [0.03, 0.06, 0.016] }),
  );
  // Gold bands and chape.
  for (const y of [-0.1, -0.3, -0.5, -0.7, -0.82]) {
    gold.push(
      xform(roundedBox(0.066, 0.026, 0.036, 0.012, 2), { pos: [0, y, 0] }),
      xform(roundedBox(0.072, 0.012, 0.04, 0.006, 2), { pos: [0, y + 0.014, 0] }),
    );
  }
  gold.push(xform(roundedBox(0.074, 0.05, 0.036, 0.015, 2), { pos: [0, -0.01, 0] }));
  // Guard.
  gold.push(
    xform(roundedBox(0.16, 0.028, 0.04, 0.012, 3), { pos: [0, 0.02, 0] }),
    xform(sphere(0.026, 14, 10), { pos: [0.082, 0.02, 0], scale: [1, 0.8, 0.8] }),
    xform(sphere(0.026, 14, 10), { pos: [-0.082, 0.02, 0], scale: [1, 0.8, 0.8] }),
  );
  // Grip with red cord wrapping.
  jade.push(
    xform(new THREE.CylinderGeometry(0.019, 0.022, 0.13, 16, 2), { pos: [0, 0.1, 0] }),
  );
  for (let i = 0; i < 7; i++) {
    red.push(
      xform(torus(0.024, 0.0065, 6, 20), {
        pos: [0, 0.045 + i * 0.019, 0],
        rot: [Math.PI / 2, 0, 0],
      }),
    );
  }
  // Pommel.
  gold.push(
    xform(roundedBox(0.06, 0.03, 0.035, 0.012, 2), { pos: [0, 0.175, 0] }),
  );
  jade.push(
    xform(sphere(0.032, 20, 14), { pos: [0, 0.205, 0], scale: [1, 1.08, 0.82] }),
  );
  // Sword tassel.
  const tas = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    addStrand(
      red,
      [
        [Math.cos(a) * 0.012, 0.185, 0.035 + Math.sin(a) * 0.008],
        [Math.cos(a) * 0.022, 0.12, 0.05 + Math.sin(a) * 0.012],
        [Math.cos(a) * 0.028, 0.04, 0.06 + Math.sin(a) * 0.012],
      ],
      0.0055,
      0.0018,
      5,
      8,
    );
  }
  gold.push(xform(sphere(0.022, 14, 10), { pos: [0, 0.19, 0.032] }));
  pivot.add(mesh(mergeGeos(black), M.blackLacquer, { name: 'scabbard' }));
  pivot.add(mesh(mergeGeos(gold), M.gold, { name: 'swordGold' }));
  pivot.add(mesh(mergeGeos(jade), M.jade, { name: 'swordJade' }));
  pivot.add(mesh(mergeGeos(red), M.threadRed, { name: 'swordTassel', cast: false }));
  return pivot;
}

/* ================================================================== */
/* Boots and legs                                                      */
/* ================================================================== */

function buildLegs(root, M) {
  const legs = group('legs');
  const cloth = doubleSided(M.redBrocadeDark);
  for (const s of [-1, 1]) {
    // Thigh, knee and shin (mostly hidden by the robe).
    const legPts = [
      [s * 0.12, 0.08, 0.0],
      [s * 0.26, 0.055, 0.13],
      [s * 0.36, 0.03, 0.21],
      [s * 0.45, -0.16, 0.2],
      [s * 0.5, -0.32, 0.19],
    ];
    const trouser = sweepGeometry(legPts, {
      radiusFn: (t) => lerp(0.115, 0.07, Math.pow(t, 0.9)),
      radialSegments: 14,
      tubularSegments: 26,
    });
    legs.add(mesh(trouser, cloth, { name: 'trouserLeg' }));
    // Knee guard/brocade fold.
    legs.add(
      mesh(
        xform(sphere(0.085, 18, 12), { pos: [s * 0.37, 0.03, 0.215], scale: [0.95, 0.85, 0.75] }),
        cloth,
        { name: 'kneeFold' },
      ),
    );

    // Boot group aligned with the lower leg.
    const boot = group('imperialBoot');
    boot.position.set(s * 0.53, -0.33, 0.19);
    boot.rotation.set(-0.12, s * 0.28, s * 0.03);
    const leather = [];
    const gold = [];
    const red = [];
    // Shaft.
    leather.push(
      xform(new THREE.CylinderGeometry(0.066, 0.058, 0.22, 22, 2), { pos: [0, -0.11, 0] }),
      xform(sphere(1, 22, 16), { pos: [0, -0.24, 0.07], scale: [0.064, 0.056, 0.12] }),
      xform(sphere(1, 18, 12), { pos: [0, -0.25, 0.15], scale: [0.052, 0.042, 0.075] }),
      xform(sphere(1, 16, 10), { pos: [0, -0.208, 0.205], scale: [0.036, 0.033, 0.05] }),
    );
    // Upturned toe cap + sole.
    gold.push(
      xform(sphere(1, 18, 12), { pos: [0, -0.2, 0.22], scale: [0.036, 0.034, 0.05], rot: [-0.4, 0, 0] }),
      xform(roundedBox(0.115, 0.022, 0.27, 0.012, 2), { pos: [0, -0.289, 0.075] }),
    );
    // Boot top trim, ankle strap and cloud toe scroll.
    gold.push(
      xform(torus(0.068, 0.011, 8, 26), { pos: [0, 0.0, 0], rot: [Math.PI / 2, 0, 0] }),
      xform(torus(0.063, 0.009, 8, 24), { pos: [0, -0.13, 0], rot: [Math.PI / 2, 0, 0] }),
    );
    red.push(xform(new THREE.CylinderGeometry(0.069, 0.067, 0.03, 22, 1, true), { pos: [0, -0.014, 0] }));
    boot.add(mesh(mergeGeos(leather), M.leather, { name: 'bootLeather' }));
    boot.add(mesh(mergeGeos(gold), M.gold, { name: 'bootGilding' }));
    boot.add(mesh(mergeGeos(red), cloth, { name: 'bootCuff', cast: false }));
    legs.add(boot);
  }
  root.add(legs);
  return legs;
}

/* ================================================================== */
/* Entry point                                                         */
/* ================================================================== */

export function buildQinEmperor(materials) {
  const M = materials;
  // A few one-off materials used only by the emperor.
  const nail = new THREE.MeshPhysicalMaterial({
    color: 0xdcb7a1,
    roughness: 0.32,
    clearcoat: 0.55,
    clearcoatRoughness: 0.15,
    envMapIntensity: 0.8,
  });
  const earInner = M.skin.clone();
  earInner.color.set(0xa6755f);
  earInner.roughness = 0.62;
  const eyeShadow = M.skin.clone();
  eyeShadow.color.set(0x7c5849);
  eyeShadow.roughness = 0.6;
  M.nail = nail;
  M.earInner = earInner;
  M.eyeShadow = eyeShadow;

  const root = group('qinShiHuang');
  const upperPivot = new THREE.Group();
  upperPivot.name = 'upperBodyPivot';
  upperPivot.position.copy(HIP_PIVOT);
  root.add(upperPivot);
  const upperRig = new THREE.Group();
  upperRig.name = 'upperBodyRig';
  upperRig.position.copy(HIP_PIVOT.clone().negate());
  upperPivot.add(upperRig);

  // Torso, collar, belt, chest embroidery.
  buildTorso(upperRig, M);

  // Head rig.
  const headPivot = new THREE.Group();
  headPivot.name = 'headPivot';
  headPivot.position.copy(NECK_PIVOT);
  upperRig.add(headPivot);
  const faceRoot = new THREE.Group();
  faceRoot.name = 'faceRoot';
  faceRoot.position.copy(HEAD_CENTER.clone().sub(NECK_PIVOT));
  headPivot.add(faceRoot);

  // Sculpted face.
  const headGeo = buildHeadGeometry();
  const headMesh = new THREE.Mesh(headGeo, M.skinHead);
  headMesh.name = 'sculptedFace';
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  faceRoot.add(headMesh);

  buildEyes(faceRoot, M);
  buildBrows(faceRoot, M);
  buildEars(faceRoot, M);
  buildHairCap(faceRoot, M);
  buildMoustacheV2(faceRoot, M);
  const beardPivot = buildBeardV2(faceRoot, M);
  const tassels = buildCrown(faceRoot, M);

  // Sleeves and hands.
  const sleeves = buildSleeves(upperRig, M);
  // Lower robe.
  const skirtPivot = buildSkirt(upperRig, M);
  // Accessories.
  const pendantPivot = buildPendant(upperRig, M);
  const swordPivot = buildSword(upperRig, M);
  // Legs + boots follow the seat, not the torso lean.
  buildLegs(root, M);

  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = obj.castShadow !== false;
      obj.receiveShadow = obj.receiveShadow !== false;
    }
  });

  return {
    root,
    upperPivot,
    upperRig,
    headPivot,
    faceRoot,
    beardPivot,
    tassels,
    sleeves,
    skirtPivot,
    pendantPivot,
    swordPivot,
    // Handy anchors for camera frames / secondary motion.
    anchors: {
      head: HEAD_CENTER.clone(),
      chest: new THREE.Vector3(0, 0.43, 0.19),
      handLeft: new THREE.Vector3(0.267, HAND_Y, HAND_Z),
      handRight: new THREE.Vector3(-0.267, HAND_Y, HAND_Z),
    },
  };
}
