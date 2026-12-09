/**
 * Xi Yangyang kiddie ride. Origin at floor, faces +Z.
 * A deliberately cheap plastic build: seam lines, screws, chipped paint,
 * mismatched coloured panels, a drooping marquee sticker, and a bulb marquee.
 */

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mesh } from './palaceModel.js';
import { buildBulbLayout } from './lights.js';
import * as TEX from './textures.js';

const PI = Math.PI;
const TAU = Math.PI * 2;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tube(points, radius, radial = 8, tubular = 28) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => V3(...p)), false, 'catmullrom', 0.5);
  return new THREE.TubeGeometry(curve, tubular, radius, radial, false);
}

function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function buildKiddieRide(materials) {
  const root = new THREE.Group();
  root.name = 'kiddieRide';
  const pivot = new THREE.Group();     // rocks around this
  root.add(pivot);
  const body = new THREE.Group();     // the carriage
  pivot.add(body);

  // ---------------- base & spring housing ---------------------------
  const base = mesh(new THREE.CylinderGeometry(0.98, 1.10, 0.30, 56), materials.sheepDark);
  base.position.y = 0.15;
  pivot.add(base);
  const baseTop = mesh(new THREE.CylinderGeometry(0.86, 0.98, 0.06, 56), materials.metalDark);
  baseTop.position.y = 0.33;
  pivot.add(baseTop);
  const ring = mesh(new THREE.TorusGeometry(0.995, 0.032, 10, 64), materials.metalChrome);
  ring.rotation.x = PI / 2;
  ring.position.y = 0.305;
  pivot.add(ring);
  const bumper = mesh(new THREE.TorusGeometry(1.075, 0.075, 12, 56), materials.rubber);
  bumper.rotation.x = PI / 2;
  bumper.position.y = 0.17;
  pivot.add(bumper);

  // moulding seam around the base
  const seam = mesh(new THREE.TorusGeometry(1.10, 0.006, 6, 64), materials.metalDark);
  seam.rotation.x = PI / 2;
  seam.position.y = 0.11;
  pivot.add(seam);

  // screws
  const screwGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.02, 12);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    const s = mesh(screwGeo, materials.metalChrome);
    s.position.set(Math.cos(a) * 0.88, 0.315, Math.sin(a) * 0.88);
    pivot.add(s);
    const slot = mesh(new THREE.BoxGeometry(0.03, 0.004, 0.006), materials.metalDark, { cast: false });
    slot.position.set(Math.cos(a) * 0.88, 0.326, Math.sin(a) * 0.88);
    slot.rotation.y = -a;
    pivot.add(slot);
  }

  // ---------------- main body shell ---------------------------------
  const shellGeo = new THREE.SphereGeometry(0.80, 64, 48);
  const sp = shellGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) {
    const x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i);
    const nx = x / 0.80, ny = y / 0.80, nz = z / 0.80;
    // plump bottom, flattened top, slightly lopsided (cheap moulding)
    const y2 = y * 0.92 - Math.max(0, ny) * 0.075 + 0.018 * Math.sin(nx * 3.0) * Math.cos(nz * 2.0);
    const x2 = x * (1.06 + 0.03 * Math.sin(ny * 2.4));
    const z2 = z * (1.14 + 0.02 * Math.cos(nx * 2.0));
    sp.setXYZ(i, x2, y2, z2);
  }
  shellGeo.computeVertexNormals();
  const shell = mesh(shellGeo, materials.sheep);
  shell.position.y = 0.92;
  shell.rotation.x = 0.06;
  body.add(shell);

  // mould seam down the body
  const bodySeam = mesh(new THREE.TorusGeometry(0.79, 0.0055, 6, 64), materials.sheepDark);
  bodySeam.rotation.y = PI / 2;
  bodySeam.position.set(0, 0.92, 0);
  bodySeam.scale.set(1.0, 1.14, 1.0);
  body.add(bodySeam);

  // ---------------- seat --------------------------------------------
  const seat = mesh(new RoundedBoxGeometry(0.66, 0.17, 0.56, 3, 0.07), materials.sheepRed);
  seat.position.set(0, 1.30, 0.02);
  body.add(seat);
  const seatBack = mesh(new RoundedBoxGeometry(0.66, 0.50, 0.15, 3, 0.07), materials.sheepRed);
  seatBack.position.set(0, 1.52, -0.26);
  seatBack.rotation.x = -0.20;
  body.add(seatBack);
  // seat piping
  for (const s of [-1, 1]) {
    const pipe = mesh(new THREE.TorusGeometry(0.16, 0.012, 6, 24, PI), materials.sheepYellow);
    pipe.position.set(s * 0.28, 1.33, 0.10);
    pipe.rotation.set(0, PI / 2, 0);
    body.add(pipe);
  }

  // ---------------- head (Xi Yangyang) ------------------------------
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.48, 0.84);
  headGroup.rotation.x = -0.10;
  headGroup.scale.setScalar(0.74);
  body.add(headGroup);

  const skullGeo = new THREE.SphereGeometry(0.44, 56, 44);
  const kp = skullGeo.attributes.position;
  for (let i = 0; i < kp.count; i++) {
    const x = kp.getX(i), y = kp.getY(i), z = kp.getZ(i);
    kp.setXYZ(i, x * 1.02, y * 0.96, z * 1.0);
  }
  skullGeo.computeVertexNormals();
  const skull = mesh(skullGeo, materials.sheep);
  headGroup.add(skull);

  // painted face: a bulged spherical cap with the face texture
  const faceGeo = new THREE.SphereGeometry(0.435, 48, 36, PI * -0.62, PI * 1.24, PI * 0.20, PI * 0.44);
  const face = mesh(faceGeo, materials.sheepFace, { cast: false });
  face.rotation.y = PI / 2;
  face.rotation.z = PI;
  face.position.set(0, -0.02, 0);
  headGroup.add(face);

  // wool cloud
  const wool = new THREE.Group();
  const rnd = seeded(9);
  for (let i = 0; i < 30; i++) {
    const theta = rnd() * TAU;
    const phi = rnd() * PI * 0.55;
    const rad = 0.34 + rnd() * 0.10;
    const puff = mesh(new THREE.SphereGeometry(0.16 + rnd() * 0.10, 18, 14), materials.sheep);
    puff.position.set(
      Math.cos(theta) * Math.sin(phi) * rad,
      Math.cos(phi) * rad * 0.8 + 0.24,
      Math.sin(theta) * Math.sin(phi) * rad * 0.9 - 0.12
    );
    wool.add(puff);
  }
  headGroup.add(wool);

  // horns
  for (const s of [-1, 1]) {
    const horn = mesh(tube([
      [s * 0.18, 0.24, -0.08], [s * 0.34, 0.42, -0.10],
      [s * 0.40, 0.58, 0.00], [s * 0.30, 0.62, 0.12],
    ], 0.072, 10, 32), materials.sheepBrown);
    headGroup.add(horn);
    for (let k = 0; k < 4; k++) {
      const ridge = mesh(new THREE.TorusGeometry(0.074 - k * 0.009, 0.010, 6, 18), materials.sheepDark);
      ridge.position.set(s * (0.23 + k * 0.05), 0.30 + k * 0.09, -0.085 + k * 0.04);
      ridge.rotation.set(0.5, 0, s * 0.45);
      headGroup.add(ridge);
    }
  }

  // ears (flat, pink inside)
  for (const s of [-1, 1]) {
    const ear = mesh(new THREE.SphereGeometry(0.16, 22, 14), materials.sheep);
    ear.position.set(s * 0.44, 0.04, -0.03);
    ear.scale.set(1.05, 0.52, 0.26);
    ear.rotation.z = s * -0.30;
    ear.rotation.y = s * -0.20;
    headGroup.add(ear);
    const inner = mesh(new THREE.SphereGeometry(0.13, 18, 12), materials.lip);
    inner.position.set(s * 0.455, 0.04, 0.005);
    inner.scale.set(0.95, 0.46, 0.22);
    inner.rotation.z = s * -0.30;
    inner.rotation.y = s * -0.20;
    headGroup.add(inner);
  }

  // muzzle + nose
  const muzzle = mesh(new THREE.SphereGeometry(0.18, 28, 20), materials.sheep);
  muzzle.position.set(0, -0.16, 0.33);
  muzzle.scale.set(1.25, 0.85, 0.85);
  headGroup.add(muzzle);
  const nose = mesh(new THREE.SphereGeometry(0.058, 18, 14), materials.lip);
  nose.position.set(0, -0.12, 0.475);
  nose.scale.set(1.15, 0.78, 0.65);
  headGroup.add(nose);

  // eyes are painted on the face texture, but add glossy domes for catchlights
  for (const s of [-1, 1]) {
    const dome = mesh(new THREE.SphereGeometry(0.072, 18, 14), new THREE.MeshPhysicalMaterial({
      color: 0xffffff, roughness: 0.06, metalness: 0, transmission: 0.9, thickness: 0.2,
      transparent: true, opacity: 0.35, depthWrite: false,
    }), { cast: false });
    dome.position.set(s * 0.145, 0.02, 0.385);
    dome.scale.set(1.0, 1.15, 0.35);
    headGroup.add(dome);
  }

  // ---------------- front marquee sticker ---------------------------
  const marquee = mesh(new THREE.PlaneGeometry(1.42, 0.62), materials.sticker, { cast: false });
  marquee.position.set(0, 0.98, 0.94);
  marquee.rotation.x = -0.22;
  body.add(marquee);
  // sticker curl: a slightly lifted corner
  const curl = mesh(new THREE.PlaneGeometry(0.18, 0.10), materials.sticker, { cast: false });
  curl.position.set(0.60, 0.86, 0.955);
  curl.rotation.set(-0.22, 0.1, 0.5);
  body.add(curl);

  // ---------------- handlebar ---------------------------------------
  const handle = new THREE.Group();
  const bar = mesh(new THREE.CylinderGeometry(0.030, 0.030, 1.04, 14), materials.metalChrome);
  bar.rotation.z = PI / 2;
  handle.add(bar);
  for (const s of [-1, 1]) {
    const grip = mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.20, 16), materials.sheepRed);
    grip.rotation.z = PI / 2;
    grip.position.x = s * 0.45;
    handle.add(grip);
    const stem = mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.30, 8), materials.metalChrome);
    stem.position.set(s * 0.30, 0.14, 0);
    stem.rotation.z = s * 0.3;
    handle.add(stem);
    const mir = mesh(new THREE.SphereGeometry(0.095, 18, 12), materials.metalChrome);
    mir.position.set(s * 0.375, 0.285, 0);
    mir.scale.set(1, 0.75, 0.2);
    handle.add(mir);
  }
  handle.position.set(0, 1.40, 0.32);
  handle.rotation.x = -0.28;
  body.add(handle);

  // ---------------- footrests ---------------------------------------
  for (const s of [-1, 1]) {
    const peg = mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.26, 12), materials.metalChrome);
    peg.rotation.z = PI / 2;
    peg.position.set(s * 0.52, 0.66, 0.60);
    body.add(peg);
    const pad = mesh(new RoundedBoxGeometry(0.17, 0.05, 0.27, 2, 0.02), materials.rubber);
    pad.position.set(s * 0.60, 0.66, 0.64);
    body.add(pad);
  }

  // ---------------- side fairings (mismatched colours) ---------------
  for (const s of [-1, 1]) {
    const fair = mesh(new THREE.SphereGeometry(0.44, 32, 24), s < 0 ? materials.sheepBlue : materials.sheepGreen);
    fair.position.set(s * 0.62, 0.90, -0.02);
    fair.scale.set(0.42, 0.78, 1.02);
    fair.rotation.z = s * 0.10;
    body.add(fair);
    const trim = mesh(new THREE.TorusGeometry(0.34, 0.020, 8, 40), materials.sheepYellow);
    trim.position.set(s * 0.805, 0.90, -0.02);
    trim.rotation.y = PI / 2;
    body.add(trim);
    // star decal
    const star = makeStar(materials.sheepYellow);
    star.position.set(s * 0.812, 0.94, 0.06);
    star.rotation.y = s * PI / 2;
    star.scale.setScalar(0.16);
    body.add(star);
  }

  // ---------------- tail --------------------------------------------
  const tail = mesh(new THREE.SphereGeometry(0.15, 18, 14), materials.sheep);
  tail.position.set(0, 1.08, -0.88);
  tail.scale.set(1, 0.8, 0.7);
  body.add(tail);

  // ---------------- coin box, speaker, coin slot ---------------------
  const coinBox = mesh(new RoundedBoxGeometry(0.30, 0.38, 0.14, 2, 0.03), materials.metalDark);
  coinBox.position.set(0.30, 0.96, 0.93);
  coinBox.rotation.x = -0.18;
  body.add(coinBox);
  const slot = mesh(new THREE.BoxGeometry(0.11, 0.014, 0.02), materials.coinSlot);
  slot.position.set(0.30, 1.02, 1.00);
  slot.rotation.x = -0.18;
  body.add(slot);
  const grille = mesh(new THREE.CircleGeometry(0.105, 24), materials.metalDark, { cast: false });
  grille.position.set(-0.31, 0.96, 0.99);
  grille.rotation.x = -0.18;
  body.add(grille);
  for (let i = 0; i < 12; i++) {
    const hole = mesh(new THREE.CircleGeometry(0.008, 8), materials.ash, { cast: false });
    const a = (i / 12) * TAU;
    hole.position.set(-0.31 + Math.cos(a) * 0.07, 0.96 + Math.sin(a) * 0.07, 0.993);
    hole.rotation.x = -0.18;
    body.add(hole);
  }
  // price sticker
  const priceTag = mesh(new THREE.PlaneGeometry(0.20, 0.12), materials.sticker, { cast: false });
  priceTag.position.set(-0.62, 1.16, 0.72);
  priceTag.rotation.set(-0.2, -0.5, 0.1);
  body.add(priceTag);

  // ---------------- bulb marquee ------------------------------------
  const bulbs = buildBulbLayout(52);
  const bulbGeo = new THREE.SphereGeometry(0.043, 12, 10);
  const bulbMesh = new THREE.InstancedMesh(bulbGeo, materials.bulb, bulbs.length);
  bulbMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(bulbs.length * 3), 3);
  bulbMesh.castShadow = false;
  const bulbStates = [];
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  bulbs.forEach((p, i) => {
    m4.compose(V3(p.x, p.y + 0.62, p.z), q, V3(1, 1, 1));
    bulbMesh.setMatrixAt(i, m4);
    bulbStates.push({ ...p });
  });
  bulbMesh.instanceMatrix.needsUpdate = true;
  bulbMesh.frustumCulled = false;
  body.add(bulbMesh);

  // glow sprites (one shared material per colour group is cheaper; use cloned)
  const glowTex = TEX.spriteTexture();
  const glows = [];
  for (let i = 0; i < bulbs.length; i++) {
    const mat = new THREE.SpriteMaterial({
      map: glowTex, color: 0xffffff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(bulbs[i].x, bulbs[i].y + 0.62, bulbs[i].z);
    sprite.scale.setScalar(0.34);
    body.add(sprite);
    glows.push(sprite);
  }

  // ---------------- rockers / spring --------------------------------
  const spring = mesh(new THREE.TorusGeometry(0.26, 0.042, 8, 36, PI * 1.7), materials.metalChrome);
  spring.rotation.x = PI / 2;
  spring.rotation.z = 0.3;
  spring.position.y = 0.42;
  pivot.add(spring);
  const spring2 = mesh(new THREE.TorusGeometry(0.26, 0.042, 8, 36, PI * 1.7), materials.metalChrome);
  spring2.rotation.x = PI / 2;
  spring2.rotation.z = PI + 0.3;
  spring2.position.y = 0.42;
  pivot.add(spring2);

  // wheels
  const wheelGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.10, 18);
  for (const [x, z] of [[-0.72, 0.26], [0.72, 0.26], [-0.72, -0.26], [0.72, -0.26]]) {
    const w = mesh(wheelGeo, materials.rubber);
    w.rotation.z = PI / 2;
    w.position.set(x, 0.13, z);
    pivot.add(w);
    const hub = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.11, 12), materials.metalChrome);
    hub.rotation.z = PI / 2;
    hub.position.set(x, 0.13, z);
    pivot.add(hub);
  }

  // ---------------- exposed handles ---------------------------------
  root.userData = {
    pivot, body, headGroup, bulbs: bulbStates, bulbMesh, glows,
    spring, spring2, handle, wool, tail,
  };
  return root;
}

function makeStar(material) {
  const shape = new THREE.Shape();
  const R = 0.5, r = 0.21;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU - PI / 2;
    const rad = i % 2 === 0 ? R : r;
    const x = Math.cos(a) * rad, y = Math.sin(a) * rad;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  shape.closePath();
  return new THREE.Mesh(new THREE.ShapeGeometry(shape), material);
}
