import * as THREE from 'three';
import { group, mesh } from '../core/geometry.js';
import { mulberry32, range } from '../core/utils.js';

/* ------------------------------------------------------------------ */
/* Volumetric-looking light shafts                                     */
/* ------------------------------------------------------------------ */

const shaftVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const shaftFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uSeed;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vWorld;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    // Soft cylindrical falloff: brightest looking through the middle of the volume.
    float facing = abs(dot(normalize(vNormal), normalize(vViewDir)));
    float body = pow(clamp(facing, 0.0, 1.0), 1.45);
    // Fade at both ends, strongest near the source (uv.y = 1).
    float along = smoothstep(0.0, 0.62, vUv.y) * (1.0 - smoothstep(0.9, 1.0, vUv.y));
    // Dust noise drifting slowly through the beam.
    float n = noise(vUv * vec2(6.0, 3.0) + vec2(uSeed * 4.0, uTime * 0.045));
    float dust = 0.72 + 0.28 * n;
    float alpha = uOpacity * body * along * dust;
    gl_FragColor = vec4(uColor * alpha, alpha);
  }
`;

function addShaft(parent, {
  from,
  to,
  radiusFrom,
  radiusTo,
  color = 0xd7e7da,
  opacity = 0.14,
  seed = 0,
  time,
  renderOrder = 8,
}) {
  const start = new THREE.Vector3(...from);
  const end = new THREE.Vector3(...to);
  const dir = end.clone().sub(start);
  const len = dir.length();
  dir.normalize();
  // CylinderGeometry: radiusTop at +Y, radiusBottom at -Y.
  const geo = new THREE.CylinderGeometry(radiusFrom, radiusTo, len, 56, 24, true);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
      uTime: time,
      uSeed: { value: seed },
    },
    vertexShader: shaftVertex,
    fragmentShader: shaftFragment,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    toneMapped: true,
  });
  const m = new THREE.Mesh(geo, mat);
  // from = top of cone (uv.y=1), to = bottom (uv.y=0).
  m.position.copy(start).addScaledVector(dir, len / 2);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  m.renderOrder = renderOrder;
  m.matrixAutoUpdate = false;
  m.updateMatrix();
  m.userData.noAO = true;
  m.userData.noPT = true;
  m.frustumCulled = false;
  parent.add(m);
  return m;
}

/* ------------------------------------------------------------------ */
/* Dust / embers / smoke points                                        */
/* ------------------------------------------------------------------ */

const pointVertexDust = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aSeed;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float t = uTime;
    p.x += sin(t * 0.11 + aSeed.x * 6.283) * 0.65 + sin(t * 0.31 + aSeed.y * 7.1) * 0.16;
    p.y += sin(t * 0.15 + aSeed.z * 6.283) * 0.32 + mod(t * 0.018 + aSeed.w, 1.0) * 0.2;
    p.z += cos(t * 0.09 + aSeed.w * 6.283) * 0.5;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.55 + 0.45 * sin(t * 0.8 + aSeed.x * 29.0);
    gl_PointSize = aSize * uScale / max(0.8, -mv.z) * (0.72 + 0.4 * twinkle);
    vAlpha = 0.35 + 0.55 * twinkle;
  }
`;

const pointFragmentDust = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    vec4 t = texture2D(uMap, gl_PointCoord);
    float a = t.a * vAlpha;
    gl_FragColor = vec4(uColor * t.rgb * a, a);
  }
`;

const pointVertexEmber = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aSeed;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float t = uTime;
    p.x += sin(t * 1.7 + aSeed.x * 6.283) * 0.08 * aSeed.y;
    p.y += 0.12 + 0.22 * aSeed.z + 0.07 * sin(t * 2.3 + aSeed.y * 9.0);
    p.z += cos(t * 1.3 + aSeed.x * 5.0) * 0.06;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float flick = 0.7 + 0.3 * sin(t * 8.0 + aSeed.x * 40.0) * sin(t * 3.1 + aSeed.w * 17.0);
    gl_PointSize = aSize * uScale / max(0.8, -mv.z) * (0.8 + 0.3 * flick);
    vAlpha = 0.55 + 0.45 * flick;
  }
`;

const pointVertexSmoke = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aSeed;
  attribute float aLifetime;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    float age = fract(uTime / aLifetime + aSeed.x);
    vec3 p = position;
    p.y += age * (1.6 + aSeed.y * 1.4);
    p.x += sin(age * 4.5 + aSeed.z * 6.283) * (0.12 + age * 0.32) + aSeed.w * 0.25;
    p.z += cos(age * 3.7 + aSeed.w * 6.283) * (0.1 + age * 0.22);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float grow = 0.4 + age * 1.5;
    gl_PointSize = aSize * grow * uScale / max(0.8, -mv.z);
    float fade = sin(age * 3.14159);
    vAlpha = pow(max(fade, 0.0), 1.25) * (1.0 - age * 0.45);
  }
`;

const pointFragmentSmoke = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec4 t = texture2D(uMap, gl_PointCoord);
    float a = t.a * vAlpha * uOpacity;
    gl_FragColor = vec4(uColor * t.rgb, a);
  }
`;

function makeDust(textures, time, count = 640) {
  const rng = mulberry32(0xd057);
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = range(rng, -7.6, 7.6);
    positions[i * 3 + 1] = range(rng, 0.35, 7.8);
    positions[i * 3 + 2] = range(rng, -6.6, 7.2);
    for (let k = 0; k < 4; k++) seeds[i * 4 + k] = rng();
    sizes[i] = range(rng, 0.03, 0.085) + (rng() > 0.92 ? 0.06 : 0);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: time,
      uScale: { value: 600 },
      uMap: { value: textures.sprites.dust },
      uColor: { value: new THREE.Color(0xffe7c2) },
    },
    vertexShader: pointVertexDust,
    fragmentShader: pointFragmentDust,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: true,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.name = 'floatingDust';
  points.userData.noAO = true;
  points.userData.noPT = true;
  points.renderOrder = 9;
  return points;
}

function makeEmbers(sources, time) {
  const rng = mulberry32(0xe9be);
  const per = 7;
  const count = sources.length * per;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  const sizes = new Float32Array(count);
  let idx = 0;
  for (const src of sources) {
    for (let i = 0; i < per; i++) {
      positions[idx * 3] = src.x + range(rng, -0.2, 0.2);
      positions[idx * 3 + 1] = src.y + range(rng, -0.04, 0.1);
      positions[idx * 3 + 2] = src.z + range(rng, -0.2, 0.2);
      for (let k = 0; k < 4; k++) seeds[idx * 4 + k] = rng();
      sizes[idx] = range(rng, 0.1, 0.28) * (src.scale ?? 1);
      idx++;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: time,
      uScale: { value: 600 },
      uMap: { value: sources.texture },
    },
    vertexShader: pointVertexEmber,
    fragmentShader: pointFragmentDust,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  mat.uniforms.uColor = { value: new THREE.Color(0xffb36b) };
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.name = 'emberGlow';
  points.userData.noAO = true;
  points.userData.noPT = true;
  points.renderOrder = 10;
  return points;
}

function makeSmoke(sources, time, texture) {
  const rng = mulberry32(0x530e);
  const per = 26;
  const count = sources.length * per;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  const lifetimes = new Float32Array(count);
  const sizes = new Float32Array(count);
  let idx = 0;
  for (const src of sources) {
    const sx = src.position.x;
    const sy = src.position.y;
    const sz = src.position.z;
    for (let i = 0; i < per; i++) {
      positions[idx * 3] = sx + range(rng, -0.06, 0.06);
      positions[idx * 3 + 1] = sy + range(rng, -0.05, 0.1);
      positions[idx * 3 + 2] = sz + range(rng, -0.06, 0.06);
      seeds[idx * 4] = i / per + range(rng, -0.02, 0.02);
      seeds[idx * 4 + 1] = rng();
      seeds[idx * 4 + 2] = rng();
      seeds[idx * 4 + 3] = rng();
      lifetimes[idx] = range(rng, 5.5, 10.5);
      sizes[idx] = range(rng, 0.55, 1.05) * (src.scale ?? 1);
      idx++;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  geo.setAttribute('aLifetime', new THREE.BufferAttribute(lifetimes, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: time,
      uScale: { value: 600 },
      uMap: { value: texture },
      uColor: { value: new THREE.Color(0xb8c9c1) },
      uOpacity: { value: 0.22 },
    },
    vertexShader: pointVertexSmoke,
    fragmentShader: pointFragmentSmoke,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.name = 'incenseSmoke';
  points.userData.noAO = true;
  points.userData.noPT = true;
  points.renderOrder = 11;
  return points;
}

/* ------------------------------------------------------------------ */
/* Entry point                                                         */
/* ------------------------------------------------------------------ */

export function buildAtmosphere({ scene, textures, palace, renderer, width, height, dpr = 1 }) {
  const root = group('dreamAtmosphere');
  scene.add(root);
  const time = { value: 0 };
  const smokeSources = [
    ...(palace.smokeSources || []),
    { position: new THREE.Vector3(0, 0.88, 0.1), rate: 1.5, scale: 0.8 },
  ];

  // Soft pools of moonlight / window shafts.
  const shaftDefs = [
    { from: [0, 4.2, -7.0], to: [0, 0.5, 2.0], rFrom: 3.05, rTo: 2.15, color: 0xd9ead9, opacity: 0.135, seed: 1 },
    { from: [-0.8, 4.4, -7.0], to: [-1.9, 0.7, 3.4], rFrom: 2.0, rTo: 1.5, color: 0xc9e3d5, opacity: 0.075, seed: 2 },
    { from: [0.8, 4.1, -7.0], to: [2.2, 0.5, 2.8], rFrom: 1.9, rTo: 1.4, color: 0xd5e0c7, opacity: 0.07, seed: 3 },
    // Cool light coming through the tall lattice windows.
    { from: [-8.9, 5.2, -3.8], to: [-2.2, 0.4, -2.0], rFrom: 1.15, rTo: 1.85, color: 0x8cc9c6, opacity: 0.075, seed: 4 },
    { from: [8.9, 5.2, -0.4], to: [2.4, 0.4, 0.2], rFrom: 1.1, rTo: 1.75, color: 0x8cc9c6, opacity: 0.065, seed: 5 },
    { from: [-8.9, 5.0, 3.4], to: [-2.4, 0.5, 3.8], rFrom: 0.95, rTo: 1.5, color: 0x86c0bd, opacity: 0.045, seed: 6 },
  ];
  for (const d of shaftDefs) addShaft(root, { ...d, time });

  // Dust motes.
  const dust = makeDust(textures, time, 680);
  root.add(dust);

  // Warm rising embers from the bronze vessels.
  const emberSources = [
    ...(palace.lightCandidates || [])
      .filter((l) => l.kind === 'embers' || l.kind === 'brazier')
      .map((l) => ({ x: l.position.x, y: l.position.y - 0.2, z: l.position.z, scale: l.kind === 'brazier' ? 1.0 : 0.8 })),
  ];
  let embers = null;
  if (emberSources.length) {
    embers = makeEmbers(emberSources, time);
    embers.material.uniforms.uMap.value = textures.sprites.dust;
    root.add(embers);
  }

  // Incense smoke.
  let smoke = null;
  if (smokeSources.length) {
    smoke = makeSmoke(smokeSources, time, textures.sprites.smoke);
    root.add(smoke);
  }

  const pointMaterials = [];
  root.traverse((o) => {
    if (o.isPoints && o.material && o.material.uniforms && o.material.uniforms.uScale) {
      pointMaterials.push(o.material);
    }
  });

  let currentWidth = width;
  let currentHeight = height;
  let currentDpr = dpr;
  function resize(w, h, pr) {
    currentWidth = w;
    currentHeight = h;
    currentDpr = pr;
    for (const mat of pointMaterials) {
      mat.uniforms.uScale.value = h * pr * 0.5;
    }
  }
  resize(width, height, dpr);

  function update(t, dt) {
    time.value = t;
  }

  function setVisible(visible) {
    root.visible = visible;
  }

  return { root, update, resize, setVisible, time, dust, smoke, embers, pointMaterials };
}

/* ------------------------------------------------------------------ */
/* Moon / lantern glow billboards                                     */
/* ------------------------------------------------------------------ */

export function buildFlameCards({ scene, palace, textures }) {
  // A few additive flame "cards" on the braziers and ding (billboarded in the
  // vertex shader) to make the bronze vessels feel alive.
  const root = group('flameCards');
  scene.add(root);
  const sources = (palace.lightCandidates || []).filter((l) => l.kind === 'embers' || l.kind === 'brazier');
  if (!sources.length) return { root, update() {}, setVisible() {} };

  const count = sources.length * 3;
  const base = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const rng = mulberry32(0xf1a3);
  let idx = 0;
  for (const src of sources) {
    const scale = src.kind === 'brazier' ? 1 : 0.72;
    for (let i = 0; i < 3; i++) {
      base[idx * 3] = src.position.x + (i - 1) * 0.11 * scale;
      base[idx * 3 + 1] = src.position.y + (i === 1 ? 0.2 : 0.05) * scale;
      base[idx * 3 + 2] = src.position.z + (i - 1) * 0.07;
      seeds[idx * 3] = i / 3 + range(rng, -0.1, 0.1);
      seeds[idx * 3 + 1] = rng();
      seeds[idx * 3 + 2] = rng();
      sizes[idx] = (i === 1 ? 0.62 : 0.4) * scale;
      idx++;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(base, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScale: { value: 600 },
      uMap: { value: textures.moonGlow },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uScale;
      attribute vec3 aSeed;
      attribute float aSize;
      varying float vAlpha;
      void main() {
        float flick = 0.65 + 0.35 * sin(uTime * 9.0 + aSeed.x * 30.0) * sin(uTime * 2.7 + aSeed.y * 13.0);
        vec3 p = position;
        p.y += (0.06 + 0.1 * flick) * aSeed.y;
        p.x += sin(uTime * 3.4 + aSeed.z * 8.0) * 0.025;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * (0.85 + 0.2 * flick) * uScale / max(0.8, -mv.z);
        vAlpha = 0.55 + 0.35 * flick;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      varying float vAlpha;
      void main() {
        vec4 t = texture2D(uMap, gl_PointCoord);
        vec3 col = mix(vec3(1.0, 0.22, 0.04), vec3(1.0, 0.86, 0.42), t.a);
        gl_FragColor = vec4(col * t.a * vAlpha, t.a * vAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: true,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 12;
  points.userData.noAO = true;
  points.userData.noPT = true;
  points.name = 'flameGlow';
  root.add(points);

  const time = mat.uniforms.uTime;
  return {
    root,
    update(t) {
      time.value = t;
    },
    resize(w, h, pr) {
      mat.uniforms.uScale.value = h * pr * 0.5;
    },
    setVisible(v) {
      root.visible = v;
    },
  };
}
