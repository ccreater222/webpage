import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = t => t * t * (3 - 2 * t);

export function mulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a += 0x6D2B79F5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({
  color, roughness: 0.75, metalness: 0.0, ...opts
});

export function canvasTexture(w, h, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (opts.repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(opts.repeat[0], opts.repeat[1]);
  }
  return t;
}

export function noiseTexture(size, seed, contrast = 0.18) {
  const rnd = mulberry(seed);
  return canvasTexture(size, size, (g, w, h) => {
    const d = g.createImageData(w, h);
    for (let i = 0; i < w * h; i++) {
      const v = 128 + (rnd() - 0.5) * 255 * contrast;
      d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v;
      d.data[i * 4 + 3] = 255;
    }
    g.putImageData(d, 0, 0);
  }, { repeat: [4, 4] });
}

export function mesh(geo, material, parent, pos = [0, 0, 0], rot = [0, 0, 0]) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.castShadow = true;
  m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}

export function box(parent, w, h, d, material, pos, rot) {
  return mesh(new THREE.BoxGeometry(w, h, d), material, parent, pos, rot);
}

export function cylinder(parent, rt, rb, h, material, pos, seg = 16, rot) {
  return mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material, parent, pos, rot);
}

export function sphere(parent, r, material, pos, seg = 20, scale) {
  const m = mesh(new THREE.SphereGeometry(r, seg, Math.max(10, seg >> 1)), material, parent, pos);
  if (scale) m.scale.set(...scale);
  return m;
}

export function torus(parent, r, tube, material, pos, rot, seg = 32, arc = TAU) {
  return mesh(new THREE.TorusGeometry(r, tube, 8, seg, arc), material, parent, pos, rot);
}

export function lathe(parent, points, material, pos, seg = 24) {
  return mesh(new THREE.LatheGeometry(points.map(p => new THREE.Vector2(p[0], p[1])), seg), material, parent, pos);
}

export function tube(parent, points, radius, material, seg = 40, radial = 8, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)), closed, 'catmullrom', 0.4);
  return mesh(new THREE.TubeGeometry(curve, seg, radius, radial, closed), material, parent);
}

export function extrudeShape(parent, shape, depth, material, pos, rot, bevel = 0.01) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel,
    bevelSegments: 2, curveSegments: 12, steps: 1
  });
  return mesh(g, material, parent, pos, rot);
}
