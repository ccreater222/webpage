/**
 * Scene assembly + animation. Everything the renderer needs, no DOM UI here.
 */

import * as THREE from 'three';
import { makeMaterials } from './materials.js';
import { buildPalace } from './palaceModel.js';
import { buildEmperor } from './emperor.js';
import { buildKiddieRide } from './kiddieRide.js';
import { sampleMotion, sampleRider, sampleOrnament } from './motion.js';
import { sampleLights, patternAt, bulbColor, PATTERNS } from './lights.js';
import { createPost } from './post.js';
import * as TEX from './textures.js';

const PI = Math.PI;
const TAU = Math.PI * 2;

export function createWorld(container, opts = {}) {
  const materials = makeMaterials();
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05060a);
  scene.fog = new THREE.FogExp2(0x070a12, 0.028);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
  camera.position.set(4.6, 3.1, 8.8);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth || 1280, container.clientHeight || 720);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  // ---------------- environment map (procedural, for PBR reflections) --
  const envScene = new THREE.Scene();
  const envGeo = new THREE.SphereGeometry(10, 32, 24);
  const envMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { uTop: { value: new THREE.Color(0x2a3550) }, uBottom: { value: new THREE.Color(0x0a0808) } },
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vP; uniform vec3 uTop; uniform vec3 uBottom;
      void main(){
        float h = normalize(vP).y * 0.5 + 0.5;
        vec3 c = mix(uBottom, uTop, pow(h, 1.4));
        // warm lamp band
        float band = exp(-pow((h - 0.38) * 6.0, 2.0));
        c += vec3(0.55, 0.22, 0.08) * band * 0.55;
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const envMesh = new THREE.Mesh(envGeo, envMat);
  envScene.add(envMesh);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(envScene, 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.55;
  pmrem.dispose();
  envGeo.dispose();
  envMat.dispose();

  // ---------------- lights ------------------------------------------
  const ambient = new THREE.AmbientLight(0x2a3050, 0.55);
  scene.add(ambient);

  const hemi = new THREE.HemisphereLight(0x3a4a7a, 0x1a0f0a, 0.45);
  scene.add(hemi);

  const key = new THREE.SpotLight(0xffd6a0, 65, 26, 0.62, 0.55, 1.6);
  key.position.set(3.4, 9.2, 6.0);
  key.target.position.set(0, 1.2, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.02;
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 26;
  scene.add(key, key.target);

  const fill = new THREE.SpotLight(0x8fb8ff, 26, 22, 0.75, 0.7, 1.8);
  fill.position.set(-6.5, 6.0, 3.0);
  fill.target.position.set(0, 1.0, 0);
  fill.castShadow = false;
  scene.add(fill, fill.target);

  const rim = new THREE.SpotLight(0xff7a3a, 40, 20, 0.7, 0.6, 1.8);
  rim.position.set(0, 5.2, -6.5);
  rim.target.position.set(0, 1.4, 0);
  rim.castShadow = false;
  scene.add(rim, rim.target);

  // colored lights from the ride
  const rideLights = [];
  for (let i = 0; i < 4; i++) {
    const p = new THREE.PointLight(0xff4488, 0, 5.5, 2);
    scene.add(p);
    rideLights.push(p);
  }

  // ---------------- palace ------------------------------------------
  const palace = buildPalace(materials);
  scene.add(palace);

  // ---------------- ride + emperor ----------------------------------
  const ride = buildKiddieRide(materials);
  ride.position.set(0, 1.05, 0.15);
  scene.add(ride);

  const emperor = buildEmperor(materials);
  emperor.position.set(0, 1.05 + 1.30, -0.10);
  emperor.scale.setScalar(1.12);
  scene.add(emperor);

  // ---------------- dust motes --------------------------------------
  const moteCount = 420;
  const moteGeo = new THREE.BufferGeometry();
  const motePos = new Float32Array(moteCount * 3);
  const moteSeed = new Float32Array(moteCount);
  let s = 12345;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (rnd() - 0.5) * 22;
    motePos[i * 3 + 1] = rnd() * 7.5 + 0.3;
    motePos[i * 3 + 2] = (rnd() - 0.5) * 18;
    moteSeed[i] = rnd() * TAU;
  }
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  moteGeo.setAttribute('aSeed', new THREE.BufferAttribute(moteSeed, 1));
  const moteMat = new THREE.PointsMaterial({
    map: TEX.spriteTexture(), size: 0.055, transparent: true, opacity: 0.5,
    depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffd9a0,
    sizeAttenuation: true,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  motes.frustumCulled = false;
  scene.add(motes);

  // ---------------- post --------------------------------------------
  const post = createPost(renderer, scene, camera, container.clientWidth || 1280, container.clientHeight || 720);

  // ---------------- state -------------------------------------------
  const state = {
    time: 0,
    playing: false,
    muted: false,
    autoOrbit: true,
    quality: 'high',
    energy: 0,
    pattern: 'chase',
    elapsed: 0,
  };

  const clock = new THREE.Clock();
  const tmpColor = new THREE.Color();
  const bulbColors = ride.userData.bulbs.map((b, i) => {
    const c = bulbColor(i, ride.userData.bulbs.length);
    return new THREE.Color(c[0], c[1], c[2]);
  });

  const cameraTarget = new THREE.Vector3(0, 2.55, 0.10);
  const orbit = { theta: -0.62, phi: 1.22, radius: 7.0, target: cameraTarget.clone() };

  function applyCamera() {
    const t = orbit.target;
    camera.position.set(
      t.x + orbit.radius * Math.sin(orbit.phi) * Math.sin(orbit.theta),
      t.y + orbit.radius * Math.cos(orbit.phi),
      t.z + orbit.radius * Math.sin(orbit.phi) * Math.cos(orbit.theta)
    );
    camera.lookAt(t);
  }
  applyCamera();

  // pointer orbit
  let dragging = false;
  let lastX = 0, lastY = 0;
  let downX = 0, downY = 0;
  const el = renderer.domElement;
  el.addEventListener('pointerdown', e => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    downX = e.clientX; downY = e.clientY;
    el.setPointerCapture(e.pointerId);
    state.autoOrbit = false;
  });
  el.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    orbit.theta -= dx * 0.006;
    orbit.phi = THREE.MathUtils.clamp(orbit.phi - dy * 0.004, 0.35, 1.62);
  });
  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
    if (moved < 6 && e.type === 'pointerup') {
      const hit = raycastRide(e);
      if (hit) opts.onRideClick?.();
    }
  };
  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', () => { dragging = false; });
  el.addEventListener('wheel', e => {
    e.preventDefault();
    orbit.radius = THREE.MathUtils.clamp(orbit.radius + e.deltaY * 0.004, 4.2, 16);
  }, { passive: false });

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  function raycastRide(e) {
    const rect = el.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObject(ride, true);
    return hits.length > 0;
  }

  // ---------------- animation ---------------------------------------
  let lastPattern = '';
  function update(dt) {
    state.time += dt;
    state.elapsed += dt;
    const t = state.time;

    if (state.autoOrbit) {
      orbit.theta += dt * 0.045;
      orbit.phi = 1.30 + Math.sin(t * 0.11) * 0.06;
    }
    applyCamera();

    const motion = sampleMotion(t, { seed: 7 });
    const rider = sampleRider(t, motion.roll);
    const orn = sampleOrnament(motion.phase, motion.roll);
    state.energy = motion.energy;

    // ride rocks about the pivot at the floor
    const pivot = ride.userData.pivot;
    pivot.rotation.z = motion.roll;
    pivot.rotation.x = motion.pitch * 0.65;
    pivot.position.y = motion.bob;

    // emperor: body lags, head lags more
    const rig = emperor.userData;
    rig.body.rotation.z = rider.lean * 0.85;
    rig.body.rotation.x = -motion.pitch * 0.55 + 0.045;
    rig.body.position.y = Math.sin(t * 0.9) * 0.006;
    rig.headPivot.rotation.z = rider.headRoll * 0.7;
    rig.headPivot.rotation.x = rider.headPitch * 0.7;
    rig.headPivot.rotation.y = Math.sin(t * 0.31) * 0.10;

    // crown bead strings swing
    const strands = rig.crownStrands;
    for (let i = 0; i < strands.length; i++) {
      const sgn = i % 2 === 0 ? 1 : -1;
      const strand = strands[i];
      const swing = orn.swingX * sgn * 0.7 + Math.sin(t * 2.1 + i * 0.4) * 0.02;
      strand.rotation.x = THREE.MathUtils.clamp(swing, -0.5, 0.5);
      strand.rotation.z = THREE.MathUtils.clamp(orn.swingZ * 0.5 + Math.sin(t * 1.7 + i * 0.3) * 0.015, -0.4, 0.4);
    }
    // sleeves & beard
    rig.arms.forEach((a, i) => {
      const sgn = i === 0 ? -1 : 1;
      a.shoulder.rotation.z = sgn * (0.06 + Math.abs(rider.sleeveSwing) * 0.35);
      a.shoulder.rotation.x = -0.12 + rider.sleeveSwing * 0.3;
    });
    rig.beard.rotation.x = 0.06 + motion.pitch * 1.4;
    rig.beard.rotation.z = -rider.headRoll * 0.25;

    // pendant swings
    rig.pendant.rotation.z = -motion.roll * 1.6;
    rig.pendant.rotation.x = motion.pitch * 0.9;

    // lights
    state.pattern = patternAt(t, 6.5);
    const intensities = sampleLights(t, state.pattern, ride.userData.bulbs.length);
    const bulbMesh = ride.userData.bulbMesh;
    const glows = ride.userData.glows;
    for (let i = 0; i < intensities.length; i++) {
      const v = intensities[i];
      tmpColor.copy(bulbColors[i]);
      const c = tmpColor.multiplyScalar(0.25 + v * 1.75);
      bulbMesh.setColorAt(i, c);
      const g = glows[i];
      g.material.color.copy(bulbColors[i]);
      g.material.opacity = Math.pow(v, 2.0) * 0.85;
      g.scale.setScalar(0.20 + v * 0.28);
    }
    bulbMesh.instanceColor.needsUpdate = true;

    // ride point lights follow the four brightest bulbs
    const sorted = Array.from(intensities).map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
    for (let k = 0; k < rideLights.length; k++) {
      const [v, i] = sorted[k];
      const b = ride.userData.bulbs[i];
      const L = rideLights[k];
      L.color.copy(bulbColors[i]);
      L.intensity = v * 2.6;
      L.position.set(b.x * 0.9, b.y + 0.62 + 1.05, b.z * 0.9);
    }

    // lantern flicker
    palace.traverse(o => {
      if (o.isMesh && o.material === materials.lanternPaper) {
        const ph = o.userData.phase || 0;
        const f = 0.85 + 0.15 * Math.sin(t * 3.1 + ph) + 0.06 * Math.sin(t * 11.7 + ph * 2.0);
        o.material.emissiveIntensity = 0.5 * f;
      }
    });
    // brazier flames
    palace.traverse(o => {
      if (o.name === 'flame') {
        const ph = o.userData.phase || 0;
        o.scale.y = 0.8 + 0.25 * Math.sin(t * 7.3 + ph) + 0.1 * Math.sin(t * 13.1 + ph);
        o.scale.x = 0.9 + 0.12 * Math.sin(t * 9.1 + ph);
        o.rotation.y += dt * 0.8;
      }
    });

    // dust motes drift
    motes.rotation.y = t * 0.008;
    const mp = moteGeo.attributes.position;
    for (let i = 0; i < moteCount; i++) {
      const seed = moteSeed[i];
      mp.array[i * 3 + 1] += Math.sin(t * 0.25 + seed) * 0.0009;
      mp.array[i * 3] += Math.cos(t * 0.18 + seed * 1.7) * 0.0006;
    }
    mp.needsUpdate = true;

    // key light subtle flicker
    key.intensity = 65 + Math.sin(t * 2.3) * 2.0 + Math.sin(t * 17.0) * 0.6;
    // dream pass
    post.dream.uniforms.uTime.value = t;
    post.dream.uniforms.uFade.value = Math.min(1, state.elapsed / 2.2);

    if (state.playing) opts.onFrame?.(state);
  }

  function render() {
    const dt = Math.min(clock.getDelta(), 0.05);
    update(dt);
    post.render(dt);
  }

  function resize() {
    const w = container.clientWidth || 1280;
    const h = container.clientHeight || 720;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    post.setSize(w, h);
  }

  window.addEventListener('resize', resize);
  resize();

  return {
    scene, camera, renderer, post, ride, emperor, palace, materials, state, orbit,
    setPlaying(v) { state.playing = v; },
    setAutoOrbit(v) { state.autoOrbit = v; },
    setPattern(p) { state.pattern = p; },
    render, resize, applyCamera,
    dispose() {
      window.removeEventListener('resize', resize);
      renderer.dispose();
      post.composer.dispose?.();
    },
  };
}
