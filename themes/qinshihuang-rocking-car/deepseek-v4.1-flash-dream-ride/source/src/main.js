import * as THREE from 'three';
import './style.css';
import { createTextures } from './core/textures.js';
import { createPlasticTextures, createStickerTextures } from './core/plastic.js';
import { createMaterials, setupEnvironment } from './core/materials.js';
import { createRenderPipeline } from './core/postprocessing.js';
import {
  RIDE_HOME,
  buildPalace,
  resizePalace,
  setPalacePathTracing,
} from './scene/palace.js';
import { RIDE_PIVOT, buildSheepRide } from './scene/sheepRide.js';
import { buildQinEmperor } from './scene/qin.js';
import { buildAtmosphere, buildFlameCards } from './scene/atmosphere.js';
import { CameraRig, CAMERA_PRESETS } from './ui/camera.js';
import { DreamMusic } from './audio/music.js';
import { createHud } from './ui/hud.js';
import {
  RIDE_BPM,
  Spring,
  ledIntensity,
  ledPointColor,
  rideMotion,
  smoothstep,
} from './anim/motion.js';

const params = new URLSearchParams(window.location.search);
const queryQuality = params.get('quality') === 'low' ? 'low' : 'high';
const queryPreset = params.get('preset');
const initialPreset = queryPreset && CAMERA_PRESETS[queryPreset] ? queryPreset : 'wide';
const freezeFromQuery = params.has('freeze');
const initialTime = Number.isFinite(parseFloat(params.get('t')))
  ? parseFloat(params.get('t'))
  : 2.35;

const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));

const state = {
  ready: false,
  time: initialTime,
  freeze: freezeFromQuery,
  freezeTime: initialTime,
  quality: queryQuality,
  wall: 0,
  dpr: 1,
  width: window.innerWidth,
  height: window.innerHeight,
  musicTouched: false,
  audioStarting: false,
  fps: 60,
  frameCount: 0,
  fpsAccum: 0,
  fpsTimer: 0,
  dprScale: 1,
  lowFpsTimer: 0,
};

let renderer = null;
let scene = null;
let camera = null;
let pipeline = null;
let cameraRig = null;
let hud = null;
let music = null;
let textures = null;
let materials = null;
let palace = null;
let ride = null;
let qin = null;
let atmosphere = null;
let flameCards = null;
let clothTime = { value: 0 };
let lighting = null;
let springs = null;
let reducedMotion = false;
let lastFrameTime = 0;

const film = {
  active: false,
  loading: false,
  pt: null,
  saved: null,
  wasPlaying: false,
  error: null,
};

/* ================================================================== */
/* Light rig                                                          */
/* ================================================================== */

function createLighting({ scene, palace, quality }) {
  const rig = new THREE.Group();
  rig.name = 'lightingRig';
  scene.add(rig);
  const castShadow = true;
  const shadowSize = quality === 'low' ? 1024 : 2048;

  // Warm imperial key light from the upper left, like a high palace window.
  const key = new THREE.SpotLight(0xffead8, 245, 34, 0.55, 0.84, 2);
  key.position.set(-4.3, 7.7, 5.5);
  key.target.position.set(0.1, 2.25, 0.3);
  key.castShadow = castShadow;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.camera.near = 1.6;
  key.shadow.camera.far = 27;
  key.shadow.bias = -0.00032;
  key.shadow.normalBias = 0.022;
  key.shadow.radius = 4;
  rig.add(key, key.target);

  // Cool fill from the right so the shadows have a moonlit teal cast.
  const fill = new THREE.SpotLight(0x8ec8f2, 160, 32, 0.68, 0.95, 2);
  fill.position.set(5.1, 4.2, 6.2);
  fill.target.position.set(0.0, 2.45, 0.2);
  rig.add(fill, fill.target);

  // Golden rim from the moon gate behind the ride.
  const rim = new THREE.SpotLight(0xd2eadc, 360, 36, 0.46, 0.88, 2);
  rim.position.set(-1.4, 6.8, -6.2);
  rim.target.position.set(0.0, 2.65, 0.0);
  rig.add(rim, rim.target);

  // Soft cool wash down the moon gate wall.
  const gateWash = new THREE.SpotLight(0x79c1ce, 130, 30, 0.7, 1.0, 2);
  gateWash.position.set(0.2, 5.8, -4.6);
  gateWash.target.position.set(0.0, 3.3, -7.3);
  rig.add(gateWash, gateWash.target);

  // A low warm wash picks out the crimson runner and the carved stair fronts.
  const stepWash = new THREE.SpotLight(0xffc48f, 100, 26, 0.5, 1.0, 2);
  stepWash.position.set(0, 4.3, 5.8);
  stepWash.target.position.set(0, 0.45, 2.7);
  rig.add(stepWash, stepWash.target);

  // Practical lights: the two lanterns closest to the ride, plus the braziers.
  const warmPoints = [];
  const chosen = (palace.lightCandidates || []).filter((c) => {
    if (c.kind === 'lantern') return Math.abs(c.position.z + 2.25) < 0.2 && Math.abs(c.position.x) > 3;
    if (c.kind === 'brazier') return true;
    return false;
  });
  for (const cand of chosen) {
    const isLantern = cand.kind === 'lantern';
    const light = new THREE.PointLight(
      cand.color,
      cand.intensity * (isLantern ? 0.45 : 0.7),
      cand.distance ?? 12,
      2,
    );
    light.position.copy(cand.position);
    light.castShadow = false;
    light.name = `practical-${cand.kind}`;
    rig.add(light);
    warmPoints.push({
      light,
      base: cand.intensity * (isLantern ? 0.45 : 0.7),
      phase: warmPoints.length * 1.73 + (isLantern ? 0.4 : 2.1),
      amount: isLantern ? 0.055 : 0.16,
      speed: isLantern ? 1.9 : 6.4,
    });
  }

  return {
    rig,
    key,
    fill,
    rim,
    gateWash,
    stepWash,
    warmPoints,
    update(t) {
      for (const p of warmPoints) {
        const flicker = 1 + p.amount * Math.sin(t * p.speed + p.phase) * (0.55 + 0.45 * Math.sin(t * p.speed * 2.17 + p.phase * 2.0));
        p.light.intensity = p.base * flicker;
      }
    },
  };
}

/* ================================================================== */
/* Springs and animation                                              */
/* ================================================================== */

function createSprings() {
  const S = (v, stiffness, damping) => new Spring(v, { stiffness, damping });
  return {
    upper: S(0, 46, 8.2),
    upperRoll: S(0, 34, 7.0),
    head: S(0, 62, 8.0),
    headRoll: S(0, 46, 7.2),
    headYaw: S(0, 34, 6.5),
    tasselF: S(0, 27, 3.1),
    tasselB: S(0, 24, 3.0),
    tasselFZ: S(0, 25, 3.2),
    tasselBZ: S(0, 23, 3.0),
    beard: S(0, 31, 4.0),
    beardZ: S(0, 26, 3.8),
    sleeveL: S(0, 32, 5.4),
    sleeveR: S(0, 32, 5.4),
    sleeveLZ: S(0, 28, 5.2),
    sleeveRZ: S(0, 28, 5.2),
    skirt: S(0, 28, 5.2),
    skirtZ: S(0, 25, 5.0),
    pendant: S(0, 19, 2.5),
    pendantZ: S(0, 17, 2.5),
    sword: S(0, 28, 4.5),
    sheepHead: S(0, 40, 5.6),
    sheepHeadZ: S(0, 32, 5.0),
    sheepYaw: S(0, 28, 4.8),
    earL: S(0, 42, 3.1),
    earR: S(0, 42, 3.1),
    tail: S(0, 24, 3.0),
    tailX: S(0, 22, 3.2),
    bell: S(0, 26, 2.6),
    bellZ: S(0, 22, 2.6),
  };
}

const TAU = Math.PI * 2;

function updateRideAndSprings(dt, t) {
  const m = rideMotion(t);
  const th = m.phase;

  // The whole toy rocks around the contact points of its curved runners.
  ride.tiltPivot.rotation.set(m.pitch, m.yaw * 0.75, m.roll);
  ride.tiltPivot.position.set(
    RIDE_PIVOT.x,
    RIDE_PIVOT.y + m.lift + 0.0035 * Math.sin(th * 2 + 0.7),
    RIDE_PIVOT.z,
  );

  const s = springs;
  // --- Emperor: body and head lag the toy, then overshoot --------------------
  const upperT = -m.pitch * 0.4 + 0.08 * Math.sin(th - 0.86) + 0.03 * m.kick;
  const upperRollT = m.roll * 0.5 + 0.032 * Math.sin(th * 0.5 + 1.4);
  const headT =
    -m.pitch * 0.64 +
    0.092 * Math.sin(th - 1.58) +
    0.03 * Math.sin(th * 2 + 0.35) +
    0.045 * m.kick;
  const headRollT = -m.roll * 0.8 + 0.055 * Math.sin(th * 0.5 + 2.25) + 0.02 * Math.sin(th * 1.7);
  const headYawT = 0.075 * Math.sin(th * 0.5 + 0.4) + 0.038 * Math.sin(th * 1.31 + 1.1);
  s.upper.step(upperT, dt);
  s.upperRoll.step(upperRollT, dt);
  s.head.step(headT, dt);
  s.headRoll.step(headRollT, dt);
  s.headYaw.step(headYawT, dt);

  const totalPitch = m.pitch + s.upper.value + s.head.value;
  const totalRoll = m.roll + s.upperRoll.value + s.headRoll.value;

  // --- Bead curtain, beard and sleeves act like pendulums --------------------
  s.tasselF.step(-totalPitch * 0.93 + 0.045 * Math.sin(th * 2 - 0.7) + 0.02 * m.kick, dt);
  s.tasselB.step(-totalPitch * 0.8 + 0.035 * Math.sin(th * 2 - 1.1), dt);
  s.tasselFZ.step(-totalRoll * 0.82 + 0.022 * Math.sin(th * 0.5 + 1.0), dt);
  s.tasselBZ.step(-totalRoll * 0.7 + 0.018 * Math.sin(th * 0.5 + 2.2), dt);
  s.beard.step(-totalPitch * 0.52 + 0.05 * Math.sin(th * 2 - 1.3) + 0.02 * m.kick, dt);
  s.beardZ.step(-totalRoll * 0.45 + 0.035 * Math.sin(th * 0.6 + 0.5), dt);
  s.sleeveL.step(-s.upper.value * 0.45 + 0.022 * Math.sin(th - 0.4), dt);
  s.sleeveR.step(-s.upper.value * 0.45 + 0.022 * Math.sin(th - 0.4 + 0.2), dt);
  s.sleeveLZ.step(s.upperRoll.value * 0.35 + 0.02 * Math.sin(th * 0.5 + 0.3), dt);
  s.sleeveRZ.step(-s.upperRoll.value * 0.35 + 0.02 * Math.sin(th * 0.5 + 0.5), dt);
  s.skirt.step(-s.upper.value * 0.58 + 0.036 * Math.sin(th * 2 - 0.6), dt);
  s.skirtZ.step(-s.upperRoll.value * 0.65 + 0.022 * Math.sin(th * 0.5 + 1.0), dt);
  s.pendant.step(-totalPitch * 0.9 + 0.095 * Math.sin(th * 1.35 + 0.6) + 0.03 * m.kick, dt);
  s.pendantZ.step(-totalRoll * 0.55 - 0.08 + 0.06 * Math.sin(th * 0.8 + 1.6), dt);
  s.sword.step(0.032 * Math.sin(th * 1.1 + 0.5), dt);

  // --- The sheep itself: head bobs, ears flop, tail wags, bell rings ----------
  s.sheepHead.step(-m.pitch * 0.55 + 0.125 * Math.sin(th - 2.0) + 0.035 * Math.sin(th * 2 + 0.2) + 0.06 * m.kick, dt);
  s.sheepHeadZ.step(m.roll * 0.38 + 0.052 * Math.sin(th * 1.4 + 0.8), dt);
  s.sheepYaw.step(0.2 * Math.sin(th * 0.5 + 0.6) + 0.085 * Math.sin(th * 1.3 + 1.0), dt);
  s.earL.step(-0.34 * Math.sin(th * 2 - 0.3) - 0.16 * Math.sin(th) + 0.07, dt);
  s.earR.step(-0.34 * Math.sin(th * 2 - 0.3) + 0.16 * Math.sin(th) - 0.07, dt);
  s.tail.step(0.56 * Math.sin(th * 2.1 + 0.5) + 0.2 * Math.sin(th * 0.7), dt);
  s.tailX.step(0.28 * Math.sin(th * 1.4 + 0.2) - m.pitch * 0.25, dt);
  s.bell.step(-m.pitch * 1.1 + 0.2 * Math.sin(th * 2 - 0.2) + 0.015 * m.kick, dt);
  s.bellZ.step(-m.roll * 0.7 + 0.09 * Math.sin(th * 0.8 + 1.1), dt);

  // --- Apply to the emperor --------------------------------------------------
  qin.upperPivot.rotation.set(s.upper.value, 0, s.upperRoll.value);
  qin.headPivot.rotation.set(s.head.value, s.headYaw.value, s.headRoll.value);
  qin.tassels.frontPivot.rotation.set(s.tasselF.value, 0, s.tasselFZ.value);
  qin.tassels.backPivot.rotation.set(s.tasselB.value, 0, s.tasselBZ.value);
  qin.beardPivot.rotation.set(s.beard.value, 0, s.beardZ.value);
  qin.sleeves.left.pivot.rotation.set(s.sleeveL.value, 0, s.sleeveLZ.value);
  qin.sleeves.right.pivot.rotation.set(s.sleeveR.value, 0, s.sleeveRZ.value);
  qin.skirtPivot.rotation.set(s.skirt.value, 0, s.skirtZ.value);
  qin.pendantPivot.rotation.set(s.pendant.value, 0, s.pendantZ.value);
  qin.swordPivot.rotation.x = 0.42 + s.sword.value * 0.5;
  qin.swordPivot.rotation.z = -0.28 + s.sword.value * 0.25;

  // --- Apply to the sheep -----------------------------------------------------
  ride.headPivot.rotation.set(s.sheepHead.value, s.sheepYaw.value, s.sheepHeadZ.value);
  ride.ears.left.pivot.rotation.set(0.06 * Math.sin(th * 1.5 + 1), 0.06 + s.earL.value * 0.28, s.earL.value);
  ride.ears.right.pivot.rotation.set(0.06 * Math.sin(th * 1.5 + 1.2), -0.06 + s.earR.value * 0.28, s.earR.value);
  ride.tailPivot.rotation.set(s.tailX.value, s.tail.value, 0);
  ride.bellPivot.rotation.set(s.bell.value, 0, s.bellZ.value);
}

function updateLeds(t) {
  const beat = (t * RIDE_BPM) / 60;
  const pulse = Math.pow(0.5 + 0.5 * Math.cos(TAU * beat), 2.2);
  for (let i = 0; i < ride.bankMaterials.length; i++) {
    const v = ledIntensity(t, i);
    ride.bankMaterials[i].emissiveIntensity = 0.2 + v * 1.28;
  }
  for (let i = 0; i < ride.ledLights.length; i++) {
    const c = ledPointColor(t + i * 0.85);
    const light = ride.ledLights[i];
    light.color.setRGB(c[0], c[1], c[2]);
    light.intensity =
      light.userData.baseIntensity * (0.9 + 0.6 * pulse) * (0.86 + 0.18 * Math.sin(t * 7.3 + i * 1.7));
  }
}

function updateEnvironmentLife(dt, t) {
  clothTime.value = t;
  if (lighting) lighting.update(t);
  if (atmosphere) atmosphere.update(t, dt);
  if (flameCards) flameCards.update(t);
  if (palace?.backdrop) {
    const { moonMat, halo, mists } = palace.backdrop;
    moonMat.emissiveIntensity = 1.25 + 0.075 * Math.sin(t * 0.37) + 0.025 * Math.sin(t * 1.1);
    halo.material.opacity = 0.34 + 0.035 * Math.sin(t * 0.49 + 1.0);
    for (let i = 0; i < mists.length; i++) {
      const m = mists[i];
      m.mesh.position.x = m.baseX + Math.sin(t * 0.055 + m.phase) * 1.25;
      m.mesh.position.y += 0;
      m.material.opacity = m.baseOpacity * (0.82 + 0.18 * Math.sin(t * 0.12 + m.phase * 1.7));
    }
  }
  if (ride?.coinTower) {
    // Keep the coin display subtly breathing.
    ride.coinTower.traverse((o) => {
      if (o.isMesh && o.name === 'coinDisplay' && o.material) {
        o.material.emissiveIntensity = 1.8 + 0.45 * Math.sin(t * 2.1);
      }
    });
  }
}

function updateAll(dt, t) {
  updateRideAndSprings(dt, t);
  updateLeds(t);
  updateEnvironmentLife(dt, t);
  if (cameraRig) cameraRig.update(dt, t);
}

/* ================================================================== */
/* Interaction: music, camera, film                                   */
/* ================================================================== */

async function startMusic() {
  if (!music || state.audioStarting) return;
  state.audioStarting = true;
  hud.setMusicState('starting');
  try {
    await music.start(state.time);
    hud.setMusicState('on');
    state.musicTouched = true;
  } catch (err) {
    console.warn('[御乐]', err);
    hud.setMusicState('error');
  } finally {
    state.audioStarting = false;
  }
}

function handleMusic() {
  if (!music) return;
  state.musicTouched = true;
  if (music.isPlaying) {
    music.stop();
    hud.setMusicState('off');
  } else {
    startMusic();
  }
}

function handlePreset(name) {
  if (!cameraRig || film.active || film.loading) return;
  cameraRig.setPreset(name, false);
}

function handleFilm() {
  if (film.loading) return;
  if (film.active) exitFilm();
  else enterFilm();
}

function hideWithMemory(saved, obj) {
  if (!obj) return;
  if (!saved.visibility.has(obj)) saved.visibility.set(obj, obj.visible);
  obj.visible = false;
}

/**
 * The WebGL path tracer in three-gpu-pathtracer 0.0.24 shades our
 * MeshPhysicalMaterial surfaces black in this three.js revision, while
 * MeshStandardMaterial works. For the film frame we transparently swap in
 * Standard equivalents (same maps, colour, roughness, metalness, alpha) and
 * put the originals back on exit.
 */
function physicalToStandard(src, StandardCtor) {
  const m = new StandardCtor();
  const scalarKeys = [
    'roughness',
    'metalness',
    'emissiveIntensity',
    'bumpScale',
    'transparent',
    'opacity',
    'alphaTest',
    'side',
    'vertexColors',
    'depthWrite',
    'depthTest',
    'polygonOffset',
    'polygonOffsetFactor',
    'polygonOffsetUnits',
    'envMapIntensity',
    'flatShading',
    'blending',
    'name',
  ];
  for (const key of scalarKeys) {
    if (src[key] !== undefined) m[key] = src[key];
  }
  const clonedKeys = ['color', 'emissive', 'normalScale'];
  for (const key of clonedKeys) {
    if (src[key] && src[key].clone) m[key] = src[key].clone();
  }
  const textureKeys = [
    'map',
    'emissiveMap',
    'roughnessMap',
    'metalnessMap',
    'bumpMap',
    'normalMap',
    'alphaMap',
    'aoMap',
  ];
  for (const key of textureKeys) {
    if (src[key]) m[key] = src[key];
  }
  if (src.color && !m.color) m.color = src.color.clone();
  m.needsUpdate = true;
  return m;
}

async function enterFilm() {
  if (film.active || film.loading) return;
  film.loading = true;
  film.error = null;
  hud.setFilmState('loading', {
    title: '装配光线…',
    note: '正在把整座宫殿交给光线，请稍候',
  });
  cameraRig?.setEnabled(false);
  await nextFrame();

  const savedEnv = {
    environment: scene.environment,
    environmentIntensity: scene.environmentIntensity,
    fog: scene.fog,
    exposure: renderer.toneMappingExposure,
    moonEmissive: palace.backdrop.moonMat.emissiveIntensity,
  };
  const saved = {
    visibility: new Map(),
    env: savedEnv,
    lights: [],
    materials: [],
  };
  let pt = null;
  try {
    // Hide everything that is only for the raster dream.
    if (atmosphere) hideWithMemory(saved, atmosphere.root);
    if (flameCards) hideWithMemory(saved, flameCards.root);
    if (ride) {
      ride.root.traverse((o) => {
        if (o.userData && o.userData.noPT) hideWithMemory(saved, o);
      });
    }
    // The palace handles its own noPT helpers, reflector and translucent floor.
    setPalacePathTracing(palace, true);

    // Path tracing understands only MeshStandardMaterial / MeshPhysicalMaterial
    // (and no points, lines or sprites): hide the rest.
    scene.traverse((o) => {
      if (!o.visible) return;
      if (o.isPoints || o.isLine || o.isLine2 || o.isSprite) {
        hideWithMemory(saved, o);
        return;
      }
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const unsupported = mats.some(
        (m) => !m || !(m.isMeshStandardMaterial || m.isMeshPhysicalMaterial),
      );
      if (unsupported) hideWithMemory(saved, o);
    });

    // Swap remaining physical materials for standard ones (see helper above).
    const StandardCtor = materials.terracotta.constructor;
    scene.traverse((o) => {
      if (!o.isMesh || !o.visible || !o.material) return;
      if (Array.isArray(o.material)) {
        let changed = false;
        const swapped = o.material.map((mat) => {
          if (mat && mat.isMeshPhysicalMaterial) {
            changed = true;
            return physicalToStandard(mat, StandardCtor);
          }
          return mat;
        });
        if (changed) {
          saved.materials.push([o, o.material]);
          o.material = swapped;
        }
      } else if (o.material.isMeshPhysicalMaterial) {
        saved.materials.push([o, o.material]);
        o.material = physicalToStandard(o.material, StandardCtor);
      }
    });

    scene.environment = materials._env?.envData || textures.env;
    scene.environmentIntensity = 2.35;
    scene.fog = null;
    renderer.toneMappingExposure = 1.24;
    palace.backdrop.moonMat.emissiveIntensity = 0.34;

    // The path tracer's MIS light sampling has a different energy balance than
    // the raster pipeline, so lift the practical lights for the film exposure.
    scene.traverse((o) => {
      if (!o.isLight) return;
      saved.lights.push([o, o.intensity]);
      const mul = o.isSpotLight ? 3.1 : o.name.startsWith('toyPractical') ? 1.15 : 2.8;
      o.intensity *= mul;
    });

    const { WebGLPathTracer } = await import('three-gpu-pathtracer');
    pt = new WebGLPathTracer(renderer);
    // Direct light sampling (spot / point lights) requires MIS.
    pt.multipleImportanceSampling = true;
    pt.bounces = 6;
    pt.filterGlossyFactor = 0.45;
    pt.tiles.set(2, 2);
    pt.renderScale = state.quality === 'low' ? 0.5 : 0.78;
    pt.renderDelay = 80;
    pt.fadeDuration = 400;
    pt.minSamples = 4;
    pt.textureSize.set(1024, 1024);
    pt.dynamicLowRes = false;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    pt.setScene(scene, camera);

    film.pt = pt;
    film.saved = saved;
    film.active = true;
    film.loading = false;
    hud.setFilmState('active');
    hud.updateFilm(pt.samples || 0, 0.08);
  } catch (err) {
    console.error('[胶片] 路径追踪装配失败', err?.stack || err);
    film.error = err;
    film.loading = false;
    film.active = false;
    if (film.pt) {
      try {
        film.pt.dispose();
      } catch {
        /* ignore */
      }
      film.pt = null;
    }
    restoreFromFilm(saved);
    cameraRig?.setEnabled(true);
    hud.setFilmState('error', {
      message: '胶片未能显影：此设备或浏览器暂时无法运行路径追踪。',
    });
  }
}

function restoreFromFilm(saved) {
  if (!saved) return;
  for (const [obj, vis] of saved.visibility) {
    obj.visible = vis;
  }
  saved.visibility.clear();
  if (saved.env) {
    scene.environment = saved.env.environment;
    scene.environmentIntensity = saved.env.environmentIntensity;
    scene.fog = saved.env.fog;
    if (Number.isFinite(saved.env.exposure)) renderer.toneMappingExposure = saved.env.exposure;
    if (Number.isFinite(saved.env.moonEmissive)) {
      palace.backdrop.moonMat.emissiveIntensity = saved.env.moonEmissive;
    }
  }
  if (saved.lights) {
    for (const [light, intensity] of saved.lights) {
      light.intensity = intensity;
    }
    saved.lights.length = 0;
  }
  if (saved.materials) {
    for (const [mesh, material] of saved.materials) {
      mesh.material = material;
    }
    saved.materials.length = 0;
  }
  if (palace) setPalacePathTracing(palace, false);
}

function exitFilm() {
  if (film.loading) return;
  if (film.pt) {
    try {
      film.pt.dispose();
    } catch {
      /* ignore */
    }
    film.pt = null;
  }
  film.active = false;
  restoreFromFilm(film.saved);
  film.saved = null;
  cameraRig?.setEnabled(true);
  hud.setFilmState('idle');
  // Ensure the raster frame is drawn immediately and camera projection restored.
  camera.updateProjectionMatrix();
  lastFrameTime = performance.now() / 1000;
}

function renderFilmLoop() {
  if (!film.active || !film.pt) return;
  try {
    film.pt.renderSample();
    const samples = film.pt.samples || 0;
    const progress = 0.08 + 0.92 * (1 - Math.exp(-samples / 110));
    hud.updateFilm(samples, progress);
  } catch (err) {
    console.error('[胶片] 渲染失败', err);
    film.error = err;
    exitFilm();
    hud.setFilmState('error', {
      message: '胶片显影中断：路径追踪在此设备上不稳定，已返回实时渲染。',
    });
  }
}

/* ================================================================== */
/* Resize                                                             */
/* ================================================================== */

function computeDpr() {
  const cap = state.quality === 'low' ? 1.0 : 1.6;
  return Math.min(window.devicePixelRatio || 1, cap);
}

function onResize() {
  if (!renderer) return;
  state.width = window.innerWidth;
  state.height = window.innerHeight;
  state.dpr = computeDpr() * state.dprScale;
  renderer.setPixelRatio(state.dpr);
  renderer.setSize(state.width, state.height);
  camera.aspect = state.width / state.height;
  camera.updateProjectionMatrix();
  const pw = Math.round(state.width * state.dpr);
  const ph = Math.round(state.height * state.dpr);
  pipeline?.resize(state.width, state.height, state.dpr);
  atmosphere?.resize(state.width, state.height, state.dpr);
  flameCards?.resize(state.width, state.height, state.dpr);
  if (palace) resizePalace(palace, pw, ph);
}

/* ================================================================== */
/* Boot                                                               */
/* ================================================================== */

async function boot() {
  // HUD first so we can report progress and errors.
  hud = createHud({
    onMusic: handleMusic,
    onFilm: handleFilm,
    onPreset: handlePreset,
  });

  try {
    const canvas = document.getElementById('scene');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = reducedQuery.matches;
    reducedQuery.addEventListener?.('change', (e) => {
      reducedMotion = e.matches;
      if (cameraRig) cameraRig.reducedMotion = reducedMotion;
    });

    state.width = window.innerWidth;
    state.height = window.innerHeight;
    state.dpr = computeDpr() * state.dprScale;

    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(state.dpr);
    renderer.setSize(state.width, state.height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.93;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x040707, 1);

    canvas.addEventListener(
      'webglcontextlost',
      (event) => {
        event.preventDefault();
        hud.showError('梦境暂时中断：WebGL 上下文丢失，请刷新页面重新入殿。');
      },
      false,
    );

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x040707);
    camera = new THREE.PerspectiveCamera(37, state.width / state.height, 0.08, 95);
    camera.position.set(0, 2.95, 7.9);

    hud.setProgress(0.04, '研墨 · 铺设秦宫材质');
    await nextFrame();

    const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    textures = createTextures(renderer, {});
    await nextFrame();

    hud.setProgress(0.26, '描金 · 调制旧塑料与贴纸');
    await nextFrame();
    const stickers = createStickerTextures(aniso);
    const plastics = createPlasticTextures(aniso);
    await nextFrame();

    hud.setProgress(0.4, '合漆 · 布置天光地气');
    await nextFrame();
    materials = createMaterials(textures, plastics, stickers);
    const env = setupEnvironment(renderer, scene, textures);
    materials._env = env;
    scene.fog = new THREE.FogExp2(0x0a1719, 0.0115);
    await nextFrame();

    hud.setProgress(0.52, '筑基 · 营造咸阳宫殿');
    await nextFrame();
    clothTime = { value: 0 };
    const drawSize = new THREE.Vector2();
    renderer.getDrawingBufferSize(drawSize);
    palace = buildPalace({
      scene,
      materials,
      textures,
      clothTime,
      anisotropy: aniso,
      rendererSize: () => ({ width: drawSize.width, height: drawSize.height }),
    });
    await nextFrame();

    hud.setProgress(0.69, '造像 · 喜羊羊与始皇帝');
    await nextFrame();
    ride = buildSheepRide({ materials, clothTime, anisotropy: aniso });
    ride.root.position.copy(RIDE_HOME);
    scene.add(ride.root);
    qin = buildQinEmperor(materials);
    qin.root.position.copy(ride.qinMount);
    ride.tiltRig.add(qin.root);
    await nextFrame();

    hud.setProgress(0.82, '开光 · 点亮彩灯与月色');
    await nextFrame();
    lighting = createLighting({ scene, palace, quality: state.quality });
    atmosphere = buildAtmosphere({
      scene,
      textures,
      palace,
      renderer,
      width: state.width,
      height: state.height,
      dpr: state.dpr,
    });
    flameCards = buildFlameCards({ scene, palace, textures });
    flameCards.resize(state.width, state.height, state.dpr);
    pipeline = createRenderPipeline({
      renderer,
      scene,
      camera,
      width: state.width,
      height: state.height,
      pixelRatio: state.dpr,
      quality: state.quality,
    });
    springs = createSprings();
    cameraRig = new CameraRig({
      camera,
      domElement: document.getElementById('scene'),
      initial: initialPreset,
      reducedMotion,
      onChange: (name) => {
        hud.setActivePreset(name);
      },
    });
    hud.setActivePreset(initialPreset);
    music = new DreamMusic();
    await nextFrame();

    hud.setProgress(0.93, '入殿 · 梦正在醒来');
    await nextFrame();

    // First deterministic frame under the loading veil.
    state.ready = true;
    state.wall = 0;
    updateAll(1 / 60, state.time);
    pipeline.render(1 / 60, state.time);
    await nextFrame();
    state.ready = true;

    // Interaction wiring that needs the scene ready.
    const sceneCanvas = document.getElementById('scene');
    sceneCanvas.addEventListener('pointerdown', () => {
      hud.markInteracted();
      if (!state.musicTouched && !music.isPlaying && !state.audioStarting) {
        state.musicTouched = true;
        startMusic();
      }
    });

    window.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if (e.key === 'Escape') {
        if (film.active) exitFilm();
        return;
      }
      if (e.key === 'm' || e.key === 'M') {
        handleMusic();
      } else if (e.key === 'f' || e.key === 'F') {
        handleFilm();
      } else if (e.key === 'r' || e.key === 'R') {
        cameraRig?.reset();
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        const names = ['wide', 'throne', 'face', 'gate', 'robe'];
        handlePreset(names[Number(e.key) - 1]);
      }
    });

    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', () => setTimeout(onResize, 220));

    hud.completeLoading();
    hud.setMusicState('idle');
    setTimeout(() => hud.setMusicState('idle'), 900);

    lastFrameTime = performance.now() / 1000;
    requestAnimationFrame(frame);
    state.ready = true;
  } catch (err) {
    console.error('[大秦梦核] 启动失败', err?.stack || err);
    hud?.showError(
      `此间梦境未能展开：${err?.message || '未知错误'}。请刷新页面，或换用支持 WebGL 2 的现代浏览器。`,
    );
  }
}

function frame(nowMs) {
  requestAnimationFrame(frame);
  const now = nowMs / 1000;
  let dt = now - lastFrameTime;
  lastFrameTime = now;
  if (!Number.isFinite(dt) || dt <= 0) dt = 1 / 60;
  dt = Math.min(dt, 0.05);

  if (!state.ready) return;

  if (film.loading) return;
  if (film.active) {
    renderFilmLoop();
    return;
  }

  state.frameCount++;
  state.fpsAccum += dt;
  state.fpsTimer += dt;
  if (state.fpsTimer > 0.75) {
    state.fps = state.frameCount / state.fpsAccum;
    state.frameCount = 0;
    state.fpsAccum = 0;
    state.fpsTimer = 0;
    // Adaptive resolution: if the machine struggles, gently trade pixels for
    // smoothness (never below 68% of the starting resolution).
    if (!state.freeze) {
      if (state.fps < 34) state.lowFpsTimer += 0.75;
      else state.lowFpsTimer = Math.max(0, state.lowFpsTimer - 0.2);
      if (state.lowFpsTimer > 2.2 && state.dprScale > 0.68) {
        state.lowFpsTimer = 0;
        state.dprScale = Math.max(0.68, state.dprScale - 0.13);
        onResize();
      }
    }
  }

  state.wall += dt;
  if (state.freeze) state.time = state.freezeTime;
  else state.time += dt;

  updateAll(dt, state.time);
  pipeline.render(dt, state.time);
}

/* ================================================================== */
/* Debug API (also used by the visual smoke tests)                     */
/* ================================================================== */

window.__qinDream = {
  get ready() {
    return state.ready;
  },
  get state() {
    return { ...state, film: { active: film.active, loading: film.loading, error: film.error?.message || null } };
  },
  setPreset(name, immediate = true) {
    if (!cameraRig || !CAMERA_PRESETS[name]) return false;
    cameraRig.setPreset(name, immediate);
    return true;
  },
  setTime(t) {
    if (Number.isFinite(t)) {
      state.time = t;
      state.freezeTime = t;
      state.freeze = true;
    }
    return state.time;
  },
  unfreeze() {
    state.freeze = false;
  },
  startAudio: startMusic,
  stopAudio() {
    if (music?.isPlaying) {
      music.stop();
      hud.setMusicState('off');
    }
  },
  toggleFilm: handleFilm,
  enterFilm,
  exitFilm,
  getAudioLevel() {
    return music?.getLevel?.() ?? 0;
  },
  getCamera() {
    return {
      position: camera?.position.toArray() ?? [],
      target: cameraRig?.target.toArray() ?? [],
      fov: camera?.fov ?? 0,
      preset: cameraRig?.activePreset ?? null,
    };
  },
  getMusicState() {
    return {
      playing: !!music?.isPlaying,
      ctxState: music?.ctx?.state ?? 'none',
      level: music?.getLevel?.() ?? 0,
      error: music?.lastError?.message ?? null,
    };
  },
  setFreeze(v) {
    state.freeze = !!v;
  },
  get scene() {
    return scene;
  },
  get textures() {
    return textures;
  },
  get materials() {
    return materials;
  },
  get lighting() {
    return lighting;
  },
  get filmState() {
    return film;
  },
  get renderer() {
    return renderer;
  },
  get pipeline() {
    return pipeline;
  },
  get ride() {
    return ride;
  },
  get qin() {
    return qin;
  },
  get palace() {
    return palace;
  },
  get cameraRig() {
    return cameraRig;
  },
};

boot();
