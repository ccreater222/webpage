/**
 * Palace geometry: floor, dais, columns, beams, dougong, walls, curved roof,
 * lanterns, braziers, throne screen. Reads layout from palace.js.
 */

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { buildPalaceLayout } from './palace.js';

const PI = Math.PI;
const TAU = Math.PI * 2;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

export function mesh(geo, mat, opts = {}) {
  const m = new THREE.Mesh(geo, mat);
  if (opts.cast !== false) m.castShadow = true;
  if (opts.receive !== false) m.receiveShadow = true;
  if (opts.pos) m.position.set(...opts.pos);
  if (opts.rot) m.rotation.set(...opts.rot);
  if (opts.scale) m.scale.set(...opts.scale);
  if (opts.name) m.name = opts.name;
  return m;
}

export function mergeGeometries(geometries) {
  const valid = geometries.filter(Boolean);
  if (!valid.length) return new THREE.BufferGeometry();
  const merged = new THREE.BufferGeometry();
  const names = ['position', 'normal', 'uv'].filter(n => valid.every(g => g.getAttribute(n)));
  for (const name of names) {
    const itemSize = valid[0].getAttribute(name).itemSize;
    let total = 0;
    for (const g of valid) total += g.getAttribute(name).count;
    const out = new Float32Array(total * itemSize);
    let off = 0;
    for (const g of valid) {
      out.set(g.getAttribute(name).array, off);
      off += g.getAttribute(name).array.length;
    }
    merged.setAttribute(name, new THREE.BufferAttribute(out, itemSize));
  }
  const indexArrays = [];
  let offset = 0;
  for (const g of valid) {
    if (!g.index) continue;
    const arr = g.index.array;
    const copy = new Uint32Array(arr.length);
    for (let i = 0; i < arr.length; i++) copy[i] = arr[i] + offset;
    indexArrays.push(copy);
    offset += g.getAttribute('position').count;
  }
  if (indexArrays.length) {
    const total = indexArrays.reduce((s, a) => s + a.length, 0);
    const out = new Uint32Array(total);
    let o = 0;
    for (const a of indexArrays) { out.set(a, o); o += a.length; }
    merged.setIndex(new THREE.BufferAttribute(out, 1));
  }
  return merged;
}

function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function buildPalace(materials, opts = {}) {
  const layout = buildPalaceLayout();
  const root = new THREE.Group();
  root.name = 'palace';
  const { width: W, depth: D, height: H } = layout.hall;
  const HW = W / 2, HD = D / 2;

  // ---------- floor ----------
  const floor = mesh(new THREE.PlaneGeometry(W * 1.9, D * 1.9), materials.floor, { cast: false });
  floor.rotation.x = -PI / 2;
  root.add(floor);

  const carpet = mesh(new THREE.PlaneGeometry(3.1, D * 0.9), materials.silkPlain, { cast: false });
  carpet.rotation.x = -PI / 2;
  carpet.position.set(0, 0.012, 0.6);
  root.add(carpet);
  for (const s of [-1, 1]) {
    const border = mesh(new THREE.PlaneGeometry(0.13, D * 0.9), materials.trim, { cast: false });
    border.rotation.x = -PI / 2;
    border.position.set(s * 1.58, 0.018, 0.6);
    root.add(border);
  }

  // ---------- dais ----------
  const dais = new THREE.Group();
  const base = mesh(new RoundedBoxGeometry(layout.dais.width, layout.dais.height, layout.dais.depth, 3, 0.04), materials.stone);
  base.position.y = layout.dais.height / 2;
  dais.add(base);
  for (const y of [layout.dais.height * 0.16, layout.dais.height * 0.84]) {
    const band = mesh(new THREE.BoxGeometry(layout.dais.width + 0.04, 0.04, layout.dais.depth + 0.04), materials.goldDim);
    band.position.y = y;
    dais.add(band);
  }
  const roundel = mesh(new THREE.CircleGeometry(1.5, 64), materials.dragon, { cast: false });
  roundel.rotation.x = -PI / 2;
  roundel.position.y = layout.dais.height + 0.006;
  dais.add(roundel);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const st = mesh(new THREE.BoxGeometry(1.8 - i * 0.08, layout.dais.height * (i + 1) / 5, 0.4), materials.stone);
      st.position.set(s * (layout.dais.width / 2 + 0.52), layout.dais.height * (i + 1) / 10, 1.35 - i * 0.42);
      dais.add(st);
    }
  }
  root.add(dais);

  // ---------- columns ----------
  const colTemplate = layout.columns[0];
  const colGeo = new THREE.CylinderGeometry(colTemplate.radius * 0.92, colTemplate.radius, colTemplate.height, 28, 6);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const cols = new THREE.InstancedMesh(colGeo, materials.lacquer, layout.columns.length);
  cols.castShadow = true; cols.receiveShadow = true;
  layout.columns.forEach((c, i) => {
    m4.compose(V3(c.x, c.height / 2, c.z), q, V3(1, 1, 1));
    cols.setMatrixAt(i, m4);
  });
  cols.instanceMatrix.needsUpdate = true;
  root.add(cols);

  const baseGeo = new THREE.CylinderGeometry(0.58, 0.66, 0.2, 20);
  const bases = new THREE.InstancedMesh(baseGeo, materials.bronze, layout.columns.length);
  bases.castShadow = true; bases.receiveShadow = true;
  layout.columns.forEach((c, i) => {
    m4.compose(V3(c.x, 0.1, c.z), q, V3(1, 1, 1));
    bases.setMatrixAt(i, m4);
  });
  bases.instanceMatrix.needsUpdate = true;
  root.add(bases);

  // ---------- beams ----------
  const beamY = colTemplate.height - 0.3;
  for (const z of [-1.5, 1.5].map(k => k * (D / 4))) {
    const b = mesh(new THREE.BoxGeometry(W - 1.1, 0.55, 0.34), materials.lacquer);
    b.position.set(0, beamY, z);
    root.add(b);
    const b2 = mesh(new THREE.BoxGeometry(W - 1.1, 0.14, 0.4), materials.trim);
    b2.position.set(0, beamY + 0.35, z);
    root.add(b2);
  }
  for (const x of [-1, 1].map(k => k * (HW - 0.65))) {
    const b = mesh(new THREE.BoxGeometry(0.34, 0.55, D - 1.1), materials.lacquer);
    b.position.set(x, beamY, 0);
    root.add(b);
  }

  // ---------- dougong bracket sets ----------
  const dgParts = [];
  for (let tier = 0; tier < 4; tier++) {
    const len = 0.9 * (0.55 + tier * 0.17);
    const y = 0.06 + tier * 0.24;
    dgParts.push(new THREE.BoxGeometry(len, 0.11, 0.15).translate(0, y, 0));
    dgParts.push(new THREE.BoxGeometry(0.15, 0.11, len).translate(0, y, 0));
    dgParts.push(new THREE.BoxGeometry(len * 0.66, 0.09, 0.1).translate(0, y + 0.1, 0));
  }
  const dgGeo = mergeGeometries(dgParts);
  const positions = layout.columns.map(c => [c.x, c.z]);
  for (const z of [-HD + 1.1, HD - 1.1]) {
    for (let x = -4; x <= 4; x++) positions.push([x * 2.3, z]);
  }
  const dg = new THREE.InstancedMesh(dgGeo, materials.dougong, positions.length);
  dg.castShadow = true;
  positions.forEach((p, i) => {
    m4.compose(V3(p[0], beamY + 0.3, p[1]), q, V3(1, 1, 1));
    dg.setMatrixAt(i, m4);
  });
  dg.instanceMatrix.needsUpdate = true;
  root.add(dg);

  // ---------- walls ----------
  const wallH = beamY + 1.5;
  const backWall = mesh(new THREE.PlaneGeometry(W - 1.1, wallH), materials.wall, { cast: false });
  backWall.position.set(0, wallH / 2, -HD + 0.7);
  root.add(backWall);
  for (const s of [-1, 1]) {
    const side = mesh(new THREE.PlaneGeometry(D - 1.4, wallH), materials.wall, { cast: false });
    side.rotation.y = s * PI / 2;
    side.position.set(s * (HW - 0.7), wallH / 2, 0);
    root.add(side);
    const wain = mesh(new THREE.BoxGeometry(0.1, 1.05, D - 1.4), materials.lacquer);
    wain.position.set(s * (HW - 0.62), 0.53, 0);
    root.add(wain);
  }

  // ---------- curved hip roof ----------
  const roofGroup = new THREE.Group();
  const segX = 48, segZ = 30;
  const roofW = W + 2.6, roofD = D + 2.2;
  const eaveY = beamY + 1.75;
  const ridgeY = eaveY + 4.4;
  const surf = (u, v) => {
    const x = (u - 0.5) * roofW;
    const z = (v - 0.5) * roofD;
    const nx = Math.abs(u - 0.5) * 2;
    const nz = Math.abs(v - 0.5) * 2;
    const hip = Math.max(nx, nz);
    const flare = Math.pow(hip, 2.4);
    const ridgeMask = smoothstep(0.66, 0.3, nx) * (1 - nz);
    const y = ridgeY - (ridgeY - eaveY) * Math.pow(hip, 0.8) + flare * 0.85 + ridgeMask * 0.5;
    return [x, y, z];
  };
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= segZ; j++) {
    for (let i = 0; i <= segX; i++) {
      const u = i / segX, v = j / segZ;
      const [x, y, z] = surf(u, v);
      pos.push(x, y, z);
      uv.push(u * 10, v * 4);
    }
  }
  for (let j = 0; j < segZ; j++) {
    for (let i = 0; i < segX; i++) {
      const a = j * (segX + 1) + i, b = a + 1, c = a + segX + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const roofGeo = new THREE.BufferGeometry();
  roofGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  roofGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  roofGeo.setIndex(idx);
  roofGeo.computeVertexNormals();
  const roof = mesh(roofGeo, materials.roof);
  roofGroup.add(roof);

  const ridge = mesh(new THREE.BoxGeometry(roofW * 0.62, 0.34, 0.44), materials.roof);
  ridge.position.set(0, ridgeY + 0.6, 0);
  roofGroup.add(ridge);
  for (const s of [-1, 1]) {
    const orn = new THREE.Group();
    const body = mesh(new THREE.CylinderGeometry(0.14, 0.28, 0.9, 10), materials.bronze);
    body.position.y = 0.45;
    orn.add(body);
    const head = mesh(new THREE.ConeGeometry(0.28, 0.5, 10), materials.bronze);
    head.position.set(0, 0.95, 0.14);
    orn.add(head);
    orn.position.set(s * roofW * 0.29, ridgeY + 0.6, 0);
    orn.rotation.z = s * 0.45;
    roofGroup.add(orn);
  }
  const rafterGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.9, 6);
  const rafterCount = 2 * 40;
  const rafters = new THREE.InstancedMesh(rafterGeo, materials.lacquer, rafterCount);
  rafters.castShadow = true;
  let ri = 0;
  const rafterQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(PI / 2, 0, 0));
  for (const side of [-1, 1]) {
    for (let i = 0; i < 40; i++) {
      const u = i / 39;
      const x = (u - 0.5) * roofW;
      const z = side * (roofD / 2 - 0.3);
      const y = eaveY - 0.08 + Math.pow(Math.abs(u - 0.5) * 2, 2.4) * 0.85;
      m4.compose(V3(x, y, z), rafterQ, V3(1, 1, 1));
      rafters.setMatrixAt(ri++, m4);
    }
  }
  rafters.instanceMatrix.needsUpdate = true;
  root.add(rafters);
  root.add(roofGroup);

  // ---------- lanterns ----------
  for (const L of layout.lanterns) {
    const lg = makeLantern(materials, 0.55);
    lg.position.set(L.x, L.y, L.z);
    lg.userData.phase = L.phase;
    lg.traverse(o => { if (o.isMesh) o.userData.phase = L.phase; });
    root.add(lg);
  }

  // ---------- throne screen (behind the ride) ----------
  const screen = new THREE.Group();
  const screenW = 5.4, screenH = 6.6;
  const panel = mesh(new RoundedBoxGeometry(screenW, screenH, 0.22, 2, 0.05), materials.lacquer);
  panel.position.y = screenH / 2;
  screen.add(panel);
  for (const [x, y, w, h] of [
    [0, screenH, screenW, 0.18], [0, 0.09, screenW, 0.18],
    [screenW / 2, screenH / 2, 0.18, screenH], [-screenW / 2, screenH / 2, 0.18, screenH],
  ]) {
    const f = mesh(new THREE.BoxGeometry(w, h, 0.32), materials.gold);
    f.position.set(x, y, 0);
    screen.add(f);
  }
  const screenRoundel = mesh(new THREE.CircleGeometry(1.3, 64), materials.dragon, { cast: false });
  screenRoundel.position.set(0, screenH * 0.64, 0.14);
  screen.add(screenRoundel);
  screen.position.set(0, layout.dais.height, -layout.dais.depth / 2 - 0.55);
  root.add(screen);

  // ---------- braziers ----------
  for (const B of layout.braziers) {
    const br = makeBrazier(materials);
    br.position.set(B.x, B.y, B.z);
    br.userData.phase = B.phase;
    br.traverse(o => { if (o.isMesh) o.userData.phase = B.phase; });
    root.add(br);
  }

  root.userData = { layout, beamY, roofGroup, screen };
  return root;
}

function makeLantern(materials, scale = 1) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.5 * scale, 24, 16), materials.lanternPaper);
  body.scale.y = 0.82;
  g.add(body);
  for (const s of [-1, 1]) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * scale, 0.25 * scale, 0.1 * scale, 16), materials.gold);
    cap.position.y = s * 0.4 * scale;
    g.add(cap);
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.012 * scale, 0.012 * scale, 1.5 * scale, 5), materials.goldDim);
    chain.position.y = s * 0.4 * scale + s * 0.75 * scale;
    g.add(chain);
  }
  const tas = new THREE.Mesh(new THREE.CylinderGeometry(0.018 * scale, 0.055 * scale, 0.5 * scale, 8), materials.lanternTassel);
  tas.position.y = -0.66 * scale;
  g.add(tas);
  for (let i = 0; i < 7; i++) {
    const strand = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.011, 0.4 * scale, 4), materials.lanternTassel);
    const a = (i / 7) * TAU;
    strand.position.set(Math.cos(a) * 0.045 * scale, -0.88 * scale, Math.sin(a) * 0.045 * scale);
    g.add(strand);
  }
  g.userData.paper = body;
  return g;
}

function makeBrazier(materials) {
  const g = new THREE.Group();
  const profile = [
    [0.0, 0.0], [0.32, 0.04], [0.48, 0.2], [0.56, 0.44],
    [0.58, 0.6], [0.54, 0.64], [0.48, 0.58], [0.44, 0.2], [0.2, 0.06], [0.0, 0.06],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(profile, 32), materials.bronze);
  bowl.castShadow = true; bowl.receiveShadow = true;
  g.add(bowl);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.4;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.065, 0.7, 8), materials.bronzeDark);
    leg.position.set(Math.cos(a) * 0.3, 0.35, Math.sin(a) * 0.3);
    leg.rotation.z = Math.cos(a) * 0.16;
    leg.rotation.x = -Math.sin(a) * 0.16;
    leg.castShadow = true;
    g.add(leg);
  }
  const coals = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 10), materials.ash);
  coals.scale.y = 0.28;
  coals.position.y = 0.52;
  g.add(coals);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.8, 10), materials.flame);
  flame.position.y = 1.0;
  flame.name = 'flame';
  g.add(flame);
  return g;
}
