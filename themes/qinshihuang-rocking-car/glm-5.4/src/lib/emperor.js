/**
 * Qin Shi Huang. Origin at the seat contact point; faces +Z.
 * Rig groups are exposed in userData so world.js can animate them:
 *   body (torso+arms), headPivot, crown strands, sleeves, beard.
 */

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mesh, mergeGeometries } from './palaceModel.js';

const PI = Math.PI;
const TAU = Math.PI * 2;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
const gauss = (x, mu, s) => { const d = (x - mu) / s; return Math.exp(-0.5 * d * d); };

function lathe(profile, segments = 48) {
  return new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), segments);
}

/* ------------------------------------------------------------------ *
 *  Head: analytic landmark field over a sphere
 * ------------------------------------------------------------------ */
export function makeHeadGeometry(radius = 0.26, detail = 128) {
  const geo = new THREE.SphereGeometry(radius, detail, detail);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const x = v.x / radius, y = v.y / radius, z = v.z / radius;
    let dx = 0, dy = 0, dz = 0;

    // cranium proportions: longer than wide, flat back, tall forehead
    dx += x * 0.045;
    dy += y * 0.085;
    if (z < 0) dz += z * 0.12;
    const jaw = smoothstep(0.12, -0.95, y);
    dx -= x * jaw * 0.30;
    dy += 0.028 * smoothstep(0.15, 0.95, y) * smoothstep(-0.4, 0.8, z);

    // brow ridge (glabella + superciliary arches)
    dz += 0.055 * gauss(x, 0, 0.34) * gauss(y, 0.30, 0.13) * smoothstep(0.05, 0.8, z);
    dz += 0.040 * gauss(x, 0.17, 0.10) * gauss(y, 0.30, 0.10) * smoothstep(0.2, 0.9, z);
    dz += 0.040 * gauss(x, -0.17, 0.10) * gauss(y, 0.30, 0.10) * smoothstep(0.2, 0.9, z);

    // nose: bridge, tip, alae
    dz += 0.085 * gauss(x, 0, 0.085) * gauss(y, 0.05, 0.26) * smoothstep(0.15, 0.9, z);
    dz += 0.235 * gauss(x, 0, 0.105) * gauss(y, -0.15, 0.095) * smoothstep(0.5, 0.98, z);
    dz += 0.052 * gauss(x, 0.105, 0.055) * gauss(y, -0.18, 0.05) * smoothstep(0.55, 0.98, z);
    dz += 0.052 * gauss(x, -0.105, 0.055) * gauss(y, -0.18, 0.05) * smoothstep(0.55, 0.98, z);
    // nostril recess
    dz -= 0.018 * gauss(x, 0.065, 0.028) * gauss(y, -0.215, 0.022) * smoothstep(0.8, 0.99, z);
    dz -= 0.018 * gauss(x, -0.065, 0.028) * gauss(y, -0.215, 0.022) * smoothstep(0.8, 0.99, z);

    // philtrum
    dz -= 0.020 * gauss(x, 0, 0.028) * gauss(y, -0.315, 0.045) * smoothstep(0.7, 0.98, z);

    // lips: upper thinner, lower fuller
    dz += 0.062 * gauss(x, 0, 0.125) * gauss(y, -0.355, 0.030) * smoothstep(0.7, 0.98, z);
    dz += 0.078 * gauss(x, 0, 0.115) * gauss(y, -0.418, 0.040) * smoothstep(0.7, 0.98, z);
    // mouth line
    dz -= 0.014 * gauss(x, 0, 0.11) * gauss(y, -0.386, 0.012) * smoothstep(0.85, 0.99, z);

    // chin + jaw
    dz += 0.070 * gauss(x, 0, 0.115) * gauss(y, -0.62, 0.11) * smoothstep(0.3, 0.9, z);
    dz += 0.030 * gauss(x, 0.22, 0.09) * gauss(y, -0.62, 0.14) * smoothstep(0.1, 0.8, z);
    dz += 0.030 * gauss(x, -0.22, 0.09) * gauss(y, -0.62, 0.14) * smoothstep(0.1, 0.8, z);

    // cheekbones
    dz += 0.042 * gauss(x, 0.30, 0.12) * gauss(y, -0.08, 0.10) * smoothstep(0.1, 0.8, z);
    dz += 0.042 * gauss(x, -0.30, 0.12) * gauss(y, -0.08, 0.10) * smoothstep(0.1, 0.8, z);
    // cheek hollows
    dz -= 0.018 * gauss(x, 0.36, 0.12) * gauss(y, -0.34, 0.16) * smoothstep(0.0, 0.7, z);
    dz -= 0.018 * gauss(x, -0.36, 0.12) * gauss(y, -0.34, 0.16) * smoothstep(0.0, 0.7, z);

    // eye sockets
    dz -= 0.042 * gauss(x, 0.115, 0.095) * gauss(y, 0.14, 0.070) * smoothstep(0.3, 0.95, z);
    dz -= 0.042 * gauss(x, -0.115, 0.095) * gauss(y, 0.14, 0.070) * smoothstep(0.3, 0.95, z);
    // temples
    dz -= 0.014 * gauss(x, 0.44, 0.10) * gauss(y, 0.20, 0.20) * smoothstep(0.0, 0.6, z);
    dz -= 0.014 * gauss(x, -0.44, 0.10) * gauss(y, 0.20, 0.20) * smoothstep(0.0, 0.6, z);

    // ear attachment recess
    dz -= 0.012 * gauss(x, 0.92, 0.08) * gauss(y, 0.02, 0.12);
    dz -= 0.012 * gauss(x, -0.92, 0.08) * gauss(y, 0.02, 0.12);

    const nx = x + dx, ny = y + dy, nz = z + dz;
    const len = Math.hypot(nx, ny, nz) || 1;
    const k = radius / len;
    pos.setXYZ(i, nx * k, ny * k, nz * k);
  }
  geo.computeVertexNormals();
  return geo;
}

/* ------------------------------------------------------------------ *
 *  Ears
 * ------------------------------------------------------------------ */
function makeEar(materials) {
  const g = new THREE.Group();
  const helix = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.013, 8, 28, PI * 1.5), materials.skin);
  helix.rotation.set(0, PI / 2, 0.25);
  helix.castShadow = true;
  g.add(helix);
  const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), materials.skin);
  lobe.position.y = -0.042;
  lobe.scale.set(0.75, 1.0, 0.8);
  g.add(lobe);
  const concha = new THREE.Mesh(new THREE.SphereGeometry(0.024, 14, 10), materials.skinDark);
  concha.position.set(-0.006, 0.005, 0.012);
  concha.scale.set(0.55, 0.9, 0.6);
  g.add(concha);
  return g;
}

/* ------------------------------------------------------------------ *
 *  Emperor
 * ------------------------------------------------------------------ */
export function buildEmperor(materials) {
  const root = new THREE.Group();
  root.name = 'emperor';

  const body = new THREE.Group();          // pivots at hips
  root.add(body);
  const headPivot = new THREE.Group();     // neck pivot
  headPivot.position.y = 0.98;
  body.add(headPivot);

  // ---------------- torso (broad shoulders, tapered waist) ---------
  const torsoProfile = [
    [0.02, 0.00], [0.19, 0.02], [0.225, 0.10], [0.232, 0.28],
    [0.226, 0.44], [0.242, 0.60], [0.268, 0.76], [0.288, 0.87],
    [0.278, 0.94], [0.205, 1.00], [0.10, 1.04], [0.0, 1.05],
  ];
  const torsoGeo = lathe(torsoProfile, 56);
  const tp = torsoGeo.attributes.position;
  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i), y = tp.getY(i), z = tp.getZ(i);
    const shoulder = smoothstep(0.60, 0.95, y);
    tp.setXYZ(i, x * (1 + shoulder * 0.18), y, z * (0.78 - shoulder * 0.06));
  }
  torsoGeo.computeVertexNormals();
  const torso = mesh(torsoGeo, materials.silk);
  body.add(torso);

  // crossed collar (jiaoling youren — right lapel under)
  const collarL = mesh(new THREE.TorusGeometry(0.195, 0.032, 8, 40, PI * 0.8), materials.silkRed);
  collarL.position.set(0, 0.985, 0.035);
  collarL.rotation.set(PI / 2 + 0.3, 0, -0.55);
  body.add(collarL);
  const collarR = mesh(new THREE.TorusGeometry(0.205, 0.030, 8, 40, PI * 0.8), materials.silkRed);
  collarR.position.set(0, 0.975, 0.03);
  collarR.rotation.set(PI / 2 + 0.3, 0, 0.5);
  body.add(collarR);
  // white inner collar
  const innerCollar = mesh(new THREE.TorusGeometry(0.15, 0.026, 8, 36, PI * 1.3), materials.sheep);
  innerCollar.position.set(0, 1.0, 0.055);
  innerCollar.rotation.set(PI / 2 + 0.2, 0, 0);
  body.add(innerCollar);

  // gold trim along the collar edges
  const trimGeo = new THREE.TorusGeometry(0.215, 0.012, 6, 40, PI * 0.8);
  const trimA = mesh(trimGeo, materials.trim);
  trimA.position.set(0, 0.972, 0.032);
  trimA.rotation.set(PI / 2 + 0.3, 0, 0.5);
  body.add(trimA);
  const trimB = mesh(trimGeo, materials.trim);
  trimB.position.set(0, 0.982, 0.037);
  trimB.rotation.set(PI / 2 + 0.3, 0, -0.55);
  body.add(trimB);

  // ---------------- belt + plaques ----------------------------------
  const belt = mesh(new THREE.CylinderGeometry(0.243, 0.25, 0.10, 36, 1, true), materials.gold);
  belt.position.y = 0.44;
  body.add(belt);
  const belt2 = mesh(new THREE.CylinderGeometry(0.252, 0.252, 0.026, 36, 1, true), materials.goldDim);
  belt2.position.y = 0.44;
  body.add(belt2);
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * TAU;
    const plaque = mesh(new THREE.BoxGeometry(0.05, 0.072, 0.018), materials.gold);
    plaque.position.set(Math.sin(a) * 0.248, 0.44, Math.cos(a) * 0.248);
    plaque.rotation.y = a;
    body.add(plaque);
    const inlay = mesh(new THREE.BoxGeometry(0.026, 0.04, 0.006), materials.jadeDark);
    inlay.position.set(Math.sin(a) * 0.259, 0.44, Math.cos(a) * 0.259);
    inlay.rotation.y = a;
    body.add(inlay);
  }
  // jade pendant group (珮)
  const pendant = new THREE.Group();
  pendant.position.set(0, 0.37, 0.235);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.24, 4), materials.lanternSilk);
  cord.position.y = -0.12;
  pendant.add(cord);
  const jadeDisc = mesh(new THREE.TorusGeometry(0.055, 0.014, 8, 28), materials.jade);
  jadeDisc.position.y = -0.27;
  jadeDisc.rotation.x = PI / 2;
  pendant.add(jadeDisc);
  const jadeDrop = mesh(new THREE.SphereGeometry(0.028, 16, 12), materials.jade);
  jadeDrop.position.y = -0.35;
  jadeDrop.scale.set(0.8, 1.4, 0.5);
  pendant.add(jadeDrop);
  body.add(pendant);

  // ---------------- arms --------------------------------------------
  const arms = [];
  for (const s of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(s * 0.30, 0.86, 0);
    shoulder.rotation.x = -0.34;
    shoulder.rotation.z = s * -0.10;
    body.add(shoulder);

    // hanging sleeve (wide bell)
    const sleeveGeo = lathe([
      [0.012, 0.0], [0.09, 0.02], [0.145, 0.10], [0.17, 0.30],
      [0.185, 0.55], [0.18, 0.74], [0.14, 0.85], [0.08, 0.89], [0.0, 0.90],
    ], 36);
    const sleeve = mesh(sleeveGeo, materials.silk);
    sleeve.rotation.x = PI;
    sleeve.scale.z = 0.9;
    shoulder.add(sleeve);
    const sleeveTrim = mesh(new THREE.TorusGeometry(0.172, 0.016, 8, 36), materials.trim);
    sleeveTrim.rotation.x = PI / 2;
    sleeveTrim.position.y = -0.72;
    shoulder.add(sleeveTrim);

    // forearm
    const fore = mesh(new THREE.CylinderGeometry(0.072, 0.06, 0.50, 16), materials.silkRed);
    fore.position.set(0, -0.44, 0.10);
    fore.rotation.x = -0.5;
    shoulder.add(fore);
    const cuff = mesh(new THREE.CylinderGeometry(0.076, 0.076, 0.07, 16), materials.trim);
    cuff.position.set(0, -0.68, 0.23);
    cuff.rotation.x = -0.5;
    shoulder.add(cuff);

    // hand
    const hand = new THREE.Group();
    hand.position.set(0, -0.76, 0.30);
    shoulder.add(hand);
    const palm = mesh(new THREE.SphereGeometry(0.06, 20, 14), materials.skin);
    palm.scale.set(0.85, 1.2, 0.55);
    hand.add(palm);
    for (let f = 0; f < 4; f++) {
      const len = 0.085 - Math.abs(f - 1.5) * 0.008;
      const finger = mesh(new THREE.CapsuleGeometry(0.0115, len, 4, 8), materials.skin);
      finger.position.set((f - 1.5) * 0.021, -0.078, 0.014);
      finger.rotation.x = -0.16;
      hand.add(finger);
    }
    const thumb = mesh(new THREE.CapsuleGeometry(0.013, 0.05, 4, 8), materials.skin);
    thumb.position.set(s * 0.048, -0.015, 0.038);
    thumb.rotation.z = s * 0.9;
    hand.add(thumb);
    arms.push({ shoulder, hand, sleeve });
  }

  // ---------------- legs (seated) -----------------------------------
  for (const s of [-1, 1]) {
    const thigh = mesh(new THREE.CapsuleGeometry(0.10, 0.36, 6, 14), materials.silk);
    thigh.position.set(s * 0.13, -0.03, 0.26);
    thigh.rotation.x = PI / 2 - 0.10;
    body.add(thigh);
    const shin = mesh(new THREE.CapsuleGeometry(0.085, 0.34, 6, 14), materials.silk);
    shin.position.set(s * 0.15, -0.33, 0.52);
    shin.rotation.x = -0.30;
    body.add(shin);
    const boot = mesh(new THREE.SphereGeometry(0.10, 18, 12), materials.hair);
    boot.position.set(s * 0.15, -0.54, 0.62);
    boot.scale.set(0.95, 0.55, 1.55);
    body.add(boot);
    // boot sole
    const sole = mesh(new THREE.BoxGeometry(0.16, 0.035, 0.30), materials.hair);
    sole.position.set(s * 0.15, -0.585, 0.63);
    body.add(sole);
  }

  // ---------------- neck --------------------------------------------
  const neck = mesh(new THREE.CylinderGeometry(0.088, 0.112, 0.24, 28), materials.skin);
  neck.position.y = -0.19;
  headPivot.add(neck);

  // ---------------- head --------------------------------------------
  const head = mesh(makeHeadGeometry(0.26, 128), materials.skin);
  headPivot.add(head);

  // ears
  for (const s of [-1, 1]) {
    const ear = makeEar(materials);
    ear.position.set(s * 0.243, 0.02, 0.015);
    ear.rotation.y = s * 0.12;
    ear.rotation.z = s * -0.08;
    headPivot.add(ear);
  }

  // eyes with lids, iris, catchlight
  for (const s of [-1, 1]) {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(s * 0.098, 0.055, 0.222);
    eyeGroup.rotation.y = s * -0.26;
    const sclera = mesh(new THREE.SphereGeometry(0.040, 28, 18), materials.eyeWhite, { cast: false });
    sclera.scale.set(1, 0.90, 0.82);
    eyeGroup.add(sclera);
    const iris = mesh(new THREE.SphereGeometry(0.019, 22, 16), materials.iris, { cast: false });
    iris.position.z = 0.026;
    iris.scale.z = 0.55;
    eyeGroup.add(iris);
    const pupil = mesh(new THREE.SphereGeometry(0.0092, 18, 12), materials.pupil, { cast: false });
    pupil.position.z = 0.038;
    pupil.scale.z = 0.4;
    eyeGroup.add(pupil);
    const catchlight = new THREE.Mesh(
      new THREE.SphereGeometry(0.0042, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    catchlight.position.set(-0.007, 0.008, 0.041);
    eyeGroup.add(catchlight);

    // upper lid (hemisphere shell)
    const lid = mesh(new THREE.SphereGeometry(0.0445, 28, 14, 0, TAU, 0, PI * 0.40), materials.skin);
    lid.scale.set(1.02, 0.98, 0.88);
    lid.rotation.x = -0.16;
    eyeGroup.add(lid);
    // lower lid
    const lower = mesh(new THREE.SphereGeometry(0.0438, 28, 14, 0, TAU, PI * 0.66, PI * 0.26), materials.skin);
    lower.scale.set(1.0, 1.0, 0.9);
    eyeGroup.add(lower);
    // lash line
    const lash = mesh(new THREE.TorusGeometry(0.0375, 0.0035, 6, 24, PI * 0.95), materials.hair, { cast: false });
    lash.rotation.set(0, 0, PI * 0.02);
    lash.position.z = 0.014;
    eyeGroup.add(lash);
    // brow
    const brow = mesh(tube([
      [s * -0.045, 0.046, 0.012], [s * -0.012, 0.064, 0.030],
      [s * 0.026, 0.062, 0.030], [s * 0.058, 0.040, 0.018],
    ], 0.0085, 7, 24), materials.brow, { cast: false });
    eyeGroup.add(brow);
    headPivot.add(eyeGroup);
  }

  // nostril hints
  for (const s of [-1, 1]) {
    const nostril = mesh(new THREE.SphereGeometry(0.015, 12, 8), materials.skinDark, { cast: false });
    nostril.position.set(s * 0.034, -0.208, 0.245);
    nostril.scale.set(0.75, 0.55, 0.35);
    headPivot.add(nostril);
  }

  // lips: subtle separate geometry for a sculpted mouth
  const upperLip = mesh(new THREE.SphereGeometry(0.045, 24, 14), materials.lip, { cast: false });
  upperLip.position.set(0, -0.092, 0.238);
  upperLip.scale.set(1.55, 0.34, 0.42);
  headPivot.add(upperLip);
  const lowerLip = mesh(new THREE.SphereGeometry(0.042, 24, 14), materials.lip, { cast: false });
  lowerLip.position.set(0, -0.113, 0.240);
  lowerLip.scale.set(1.4, 0.40, 0.45);
  headPivot.add(lowerLip);
  const mouthLine = mesh(new THREE.BoxGeometry(0.13, 0.006, 0.02), materials.hair, { cast: false });
  mouthLine.position.set(0, -0.102, 0.247);
  headPivot.add(mouthLine);

  // ---------------- beard -------------------------------------------
  const beard = new THREE.Group();
  const strandGeo = new THREE.CylinderGeometry(0.010, 0.003, 0.36, 6);
  const strands = [];
  for (let i = 0; i < 40; i++) {
    const u = i / 39;
    const a = (u - 0.5) * 1.7;
    const len = 0.24 + 0.20 * Math.cos(a * 0.9);
    const strand = mesh(strandGeo.clone(), materials.beard, { cast: false });
    strand.position.set(Math.sin(a) * 0.105, -0.145 - len * 0.42, 0.198 - Math.abs(a) * 0.045);
    strand.rotation.z = Math.sin(a) * 0.26;
    strand.rotation.x = 0.20;
    strand.scale.y = len / 0.36;
    beard.add(strand);
    strands.push(strand);
  }
  // moustache
  for (const s of [-1, 1]) {
    const m = mesh(tube([
      [s * 0.012, -0.050, 0.258], [s * 0.052, -0.058, 0.252],
      [s * 0.092, -0.082, 0.228], [s * 0.115, -0.115, 0.198],
    ], 0.010, 6, 20), materials.beard, { cast: false });
    headPivot.add(m);
  }
  headPivot.add(beard);

  // hair cap
  const hairCap = mesh(
    new THREE.SphereGeometry(0.262, 48, 32, 0, TAU, 0, PI * 0.48),
    materials.hair, { cast: false }
  );
  hairCap.position.y = 0.012;
  headPivot.add(hairCap);

  // ---------------- crown: mian (冕) with twelve bead strings --------
  const crown = new THREE.Group();
  crown.position.y = 0.235;
  crown.rotation.x = -0.07;
  const cap = mesh(new THREE.CylinderGeometry(0.15, 0.195, 0.17, 40, 1, true), materials.hair);
  cap.position.y = 0.03;
  crown.add(cap);
  const capTop = mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.02, 40), materials.hair);
  capTop.position.y = 0.115;
  crown.add(capTop);
  // yan board
  const board = mesh(new RoundedBoxGeometry(0.64, 0.045, 0.30, 2, 0.02), materials.hair);
  board.position.y = 0.15;
  crown.add(board);
  for (const s of [-1, 1]) {
    const t = mesh(new THREE.BoxGeometry(0.64, 0.012, 0.016), materials.gold);
    t.position.set(0, 0.176, s * 0.15);
    crown.add(t);
  }
  const pin = mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.44, 10), materials.gold);
  pin.rotation.z = PI / 2;
  pin.position.y = 0.09;
  crown.add(pin);
  for (const s of [-1, 1]) {
    const pinHead = mesh(new THREE.SphereGeometry(0.022, 12, 10), materials.jade);
    pinHead.position.set(s * 0.22, 0.09, 0);
    crown.add(pinHead);
  }

  const beadGeo = new THREE.SphereGeometry(0.016, 12, 10);
  const strandGroup = new THREE.Group();
  strandGroup.position.y = 0.13;
  crown.add(strandGroup);
  const crownStrands = [];
  for (let i = 0; i < 12; i++) {
    const u = i / 11;
    const sx = (u - 0.5) * 0.68;
    const front = i % 2 === 0;
    const sz = front ? 0.150 : -0.150;
    const strand = new THREE.Group();
    strand.position.set(sx, 0, sz);
    const cordMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.26, 4), materials.lanternSilk);
    cordMesh.position.y = -0.13;
    strand.add(cordMesh);
    for (let b = 0; b < 7; b++) {
      const bead = new THREE.Mesh(beadGeo, b % 2 === 0 ? materials.jade : materials.jadeDark);
      bead.position.y = -0.020 - b * 0.026;
      bead.castShadow = true;
      strand.add(bead);
    }
    strandGroup.add(strand);
    crownStrands.push(strand);
  }
  headPivot.add(crown);

  // ---------------- expose rig --------------------------------------
  root.userData = {
    body, headPivot, crown, crownStrands, arms, beard, strands,
    pendant, torso,
  };
  headPivot.userData.baseY = headPivot.position.y;
  return root;
}

/* tube helper */
function tube(points, radius, radialSegments = 8, tubularSegments = 24) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => V3(...p)), false, 'catmullrom', 0.5);
  return new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false);
}
