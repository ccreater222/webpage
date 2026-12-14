import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _m4 = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();

/** Normalise attributes so arbitrary primitives can be merged safely. */
export function normalizeGeo(geo, keep = ['position', 'normal', 'uv']) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (!g.getAttribute('normal')) g.computeVertexNormals();
  if (keep.includes('uv') && !g.getAttribute('uv')) {
    const count = g.getAttribute('position').count;
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  for (const key of Object.keys(g.attributes)) {
    if (!keep.includes(key)) g.deleteAttribute(key);
  }
  g.morphAttributes = {};
  return g;
}

/** Merge any mix of indexed/non-indexed primitives into one draw call. */
export function mergeGeos(geos, keep) {
  const list = geos.filter(Boolean).map((g) => normalizeGeo(g, keep));
  if (!list.length) return null;
  const merged = mergeGeometries(list, false);
  if (!merged) throw new Error('mergeGeos: incompatible geometries');
  return merged;
}

/** Build a transform matrix from friendly arguments. */
export function makeMatrix({ pos = [0, 0, 0], rot = [0, 0, 0], quat = null, scale = [1, 1, 1] } = {}) {
  _e.set(rot[0] || 0, rot[1] || 0, rot[2] || 0, 'XYZ');
  if (quat) _q.copy(quat);
  else _q.setFromEuler(_e);
  _v.set(pos[0], pos[1], pos[2]);
  if (typeof scale === 'number') _s.set(scale, scale, scale);
  else _s.set(scale[0], scale[1], scale[2]);
  return new THREE.Matrix4().compose(_v, _q, _s);
}

/** Return a transformed clone; never mutates the input. */
export function xform(geo, opts = {}) {
  const g = geo.clone();
  g.applyMatrix4(makeMatrix(opts));
  return g;
}

export function translate(geo, x, y, z) {
  return xform(geo, { pos: [x, y, z] });
}

export function rotate(geo, x, y, z) {
  return xform(geo, { rot: [x, y, z] });
}

export function scale(geo, x, y = x, z = x) {
  return xform(geo, { scale: [x, y, z] });
}

/** Rounded box helper; clamps radius so small boxes never break the geometry. */
export function roundedBox(w, h, d, r = 0.04, segments = 4) {
  const rr = Math.min(r, Math.min(w, h, d) * 0.49);
  return new RoundedBoxGeometry(w, h, d, segments, rr);
}

export function sphere(r = 1, widthSegments = 24, heightSegments = 16, opts = {}) {
  const g = new THREE.SphereGeometry(r, widthSegments, heightSegments, opts.phiStart ?? 0, opts.phiLength ?? Math.PI * 2, opts.thetaStart ?? 0, opts.thetaLength ?? Math.PI);
  return g;
}

export function cylinder(rTop, rBottom, h, radial = 24, open = false) {
  return new THREE.CylinderGeometry(rTop, rBottom, h, radial, 1, open);
}

export function torus(r, tube, radial = 12, tubular = 48, arc = Math.PI * 2) {
  return new THREE.TorusGeometry(r, tube, radial, tubular, arc);
}

export function plane(w, h, ws = 1, hs = 1) {
  return new THREE.PlaneGeometry(w, h, ws, hs);
}

/**
 * Free-form parametric surface for cloth, skirt panels, sleeves and drapes.
 * `fn(u, v)` returns [x, y, z] or a Vector3 for u,v in [0,1].
 */
export function parametricSurface(nu, nv, fn, { doubleSided = true } = {}) {
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= nu; i++) {
    const u = i / nu;
    for (let j = 0; j <= nv; j++) {
      const v = j / nv;
      const p = fn(u, v);
      if (Array.isArray(p)) positions.push(p[0], p[1], p[2]);
      else positions.push(p.x, p.y, p.z);
      uvs.push(u, 1 - v);
    }
  }
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      const a = i * (nv + 1) + j;
      const b = a + (nv + 1);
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
  if (!doubleSided) {
    // Caller can use FrontSide material; geometry itself is one-sided.
  }
  return geo;
}

/**
 * Sweep a tapered elliptical tube along a spline.
 * Used for hair, moustache, cords, tassels, and flattened ribbons/trims.
 */
export function sweepGeometry(points, opts = {}) {
  const {
    radius = 0.01,
    radiusFn = null,
    radialSegments = 6,
    tubularSegments = 24,
    binormalScale = 1,
    normalScale = 1,
    closed = false,
    caps = true,
    curveType = 'centripetal',
  } = opts;

  const curve =
    points instanceof THREE.Curve
      ? points
      : new THREE.CatmullRomCurve3(
          points.map((p) => (p.isVector3 ? p : new THREE.Vector3(p[0], p[1], p[2]))),
          closed,
          curveType,
        );
  const frames = curve.computeFrenetFrames(tubularSegments, closed);
  const positions = [];
  const uvs = [];
  const indices = [];
  const ringCount = tubularSegments + 1;
  const ringStride = radialSegments + 1;

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const p = curve.getPointAt(Math.min(1, Math.max(0, t)));
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const r = Math.max(1e-5, radiusFn ? radiusFn(t) : radius);
    for (let j = 0; j <= radialSegments; j++) {
      const a = (j / radialSegments) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const offN = sa * r * normalScale;
      const offB = ca * r * binormalScale;
      positions.push(p.x + B.x * offB + N.x * offN, p.y + B.y * offB + N.y * offN, p.z + B.z * offB + N.z * offN);
      uvs.push(j / radialSegments, t);
    }
  }

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * ringStride + j;
      const b = (i + 1) * ringStride + j;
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

  if (caps && !closed) {
    // Triangle-fan end caps so tassels, strands and cords stay watertight.
    const pos = geo.getAttribute('position');
    const extra = [];
    const addCap = (ringIndex, atStart) => {
      const p0 = curve.getPointAt(atStart ? 0 : 1);
      const centerIdx = pos.count + extra.length / 3;
      extra.push(p0.x, p0.y, p0.z);
      for (let j = 0; j < radialSegments; j++) {
        const a = ringIndex * ringStride + j;
        const b = a + 1;
        const tri = atStart ? [centerIdx, b, a] : [centerIdx, a, b];
        indices.push(...tri);
      }
    };
    // Because indices reference merged positions, append cap vertices to the
    // same buffers and rebuild attributes.
    const startCenter = curve.getPointAt(0);
    const endCenter = curve.getPointAt(1);
    const startIdx = pos.count;
    extra.push(startCenter.x, startCenter.y, startCenter.z);
    const endIdx = startIdx + 1;
    extra.push(endCenter.x, endCenter.y, endCenter.z);
    const oldPositions = Array.from(pos.array);
    const oldUvs = Array.from(geo.getAttribute('uv').array);
    geo.setAttribute('position', new THREE.Float32BufferAttribute([...oldPositions, ...extra], 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([...oldUvs, 0.5, 0, 0.5, 1], 2));
    for (let j = 0; j < radialSegments; j++) {
      const a = j;
      const b = j + 1;
      indices.push(startIdx, b, a);
      const ea = tubularSegments * ringStride + j;
      const eb = ea + 1;
      indices.push(endIdx, ea, eb);
    }
  }

  // Rebuild geometry with caps included.
  if (caps && !closed) {
    geo.setIndex(indices);
    geo.computeVertexNormals();
  }
  return geo;
}

/** A flattened, rounded ribbon following a spline (for trims and sashes). */
export function ribbonGeometry(points, width = 0.03, thickness = 0.008, opts = {}) {
  return sweepGeometry(points, {
    radius: 0.5,
    binormalScale: width,
    normalScale: thickness,
    radialSegments: opts.radialSegments ?? 8,
    tubularSegments: opts.tubularSegments ?? 32,
    closed: opts.closed ?? false,
    caps: opts.caps ?? true,
  });
}

/**
 * A flat band with an explicit surface normal hint. Unlike sweepGeometry's
 * Frenet frames this keeps width and thickness aligned predictably: width runs
 * along (tangent × normalHint), thickness along the projected normalHint.
 * Ideal for collars, belts, eyebrow bases, sashes and hem trims.
 */
export function ribbonStrip(points, opts = {}) {
  const {
    width = 0.04,
    thickness = 0.008,
    normalHint = [0, 0, 1],
    tubularSegments = 36,
    widthSegments = 2,
    closed = false,
  } = opts;
  const curve =
    points instanceof THREE.Curve
      ? points
      : new THREE.CatmullRomCurve3(
          points.map((p) => (p.isVector3 ? p : new THREE.Vector3(p[0], p[1], p[2]))),
          closed,
          'centripetal',
        );
  const ringCount = closed ? tubularSegments : tubularSegments + 1;
  const cols = widthSegments + 1;
  const ringStride = cols * 2;
  const positions = [];
  const uvs = [];
  const indices = [];
  const p = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const hint = new THREE.Vector3();
  const n = new THREE.Vector3();
  const side = new THREE.Vector3();

  for (let i = 0; i < ringCount; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(Math.min(1, Math.max(0, t)), p);
    curve.getTangentAt(Math.min(1, Math.max(0, t)), tangent).normalize();
    if (typeof normalHint === 'function') {
      const v = normalHint(p, t);
      hint.set(v[0], v[1], v[2]);
    } else {
      hint.set(normalHint[0], normalHint[1], normalHint[2]);
    }
    n.copy(hint).addScaledVector(tangent, -hint.dot(tangent));
    if (n.lengthSq() < 1e-8) {
      n.set(tangent.y, -tangent.x, 0.1);
      n.addScaledVector(tangent, -n.dot(tangent));
    }
    n.normalize();
    side.crossVectors(tangent, n).normalize();

    for (let k = 0; k < cols; k++) {
      const a = (k / widthSegments - 0.5) * width;
      for (let s = 0; s < 2; s++) {
        const b = (s === 0 ? 0.5 : -0.5) * thickness;
        positions.push(
          p.x + side.x * a + n.x * b,
          p.y + side.y * a + n.y * b,
          p.z + side.z * a + n.z * b,
        );
        uvs.push(k / widthSegments, t);
      }
    }
  }

  const top = (i, k) => (i % ringCount) * ringStride + k * 2;
  const bottom = (i, k) => top(i, k) + 1;
  const addQuad = (a, b, c, d) => indices.push(a, b, d, b, c, d);
  const rings = closed ? ringCount : ringCount - 1;
  for (let i = 0; i < rings; i++) {
    for (let k = 0; k < widthSegments; k++) {
      addQuad(top(i, k), top(i + 1, k), top(i + 1, k + 1), top(i, k + 1));
      addQuad(bottom(i, k), bottom(i, k + 1), bottom(i + 1, k + 1), bottom(i + 1, k));
    }
    // Long edges.
    addQuad(top(i, 0), bottom(i, 0), bottom(i + 1, 0), top(i + 1, 0));
    addQuad(top(i, widthSegments), top(i + 1, widthSegments), bottom(i + 1, widthSegments), bottom(i, widthSegments));
  }
  if (!closed) {
    // End caps.
    for (let k = 0; k < widthSegments; k++) {
      addQuad(top(0, k), top(0, k + 1), bottom(0, k + 1), bottom(0, k));
      addQuad(top(rings, k), bottom(rings, k), bottom(rings, k + 1), top(rings, k + 1));
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Attach an instanced mesh that shares a merged geometry / material. */
export function addShadowFlags(obj, { cast = true, receive = true } = {}) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
  return obj;
}

export function setLayer(obj, layer) {
  obj.traverse((child) => child.layers.set(layer));
  return obj;
}

export function mesh(geometry, material, { pos, rot, scale: sc, cast = true, receive = true, name = '' } = {}) {
  const m = new THREE.Mesh(geometry, material);
  if (pos) m.position.set(pos[0], pos[1], pos[2]);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  if (sc) {
    if (typeof sc === 'number') m.scale.setScalar(sc);
    else m.scale.set(sc[0], sc[1], sc[2]);
  }
  m.castShadow = cast;
  m.receiveShadow = receive;
  if (name) m.name = name;
  return m;
}

export function group(name = '', children = []) {
  const g = new THREE.Group();
  g.name = name;
  children.forEach((c) => g.add(c));
  return g;
}

/** Displace all vertices by a callback (used by sculpted forms). */
export function displaceGeometry(geo, fn) {
  const pos = geo.getAttribute('position');
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    fn(v, i);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}
