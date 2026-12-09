import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import {
  createInitialKinematicsState,
  stepKinematics,
  triggerCoinInsert,
  type RideIntensity,
} from './kinematics';
import { createSceneTextures } from './textures';
import { buildKiddieRide } from './buildRide';
import { buildEmperorQin } from './buildEmperor';
import { buildQinPalace, DAIS_TOP_Y } from './buildPalace';

export type CameraPresetId = 'palace' | 'emperor' | 'ride' | 'side';

export interface SceneSettings {
  running: boolean;
  intensity: RideIntensity;
  dreamcore: boolean;
  pathTrace: boolean;
}

export interface SceneTelemetry {
  coinsInserted: number;
  pathTraceSamples: number;
  isSoftwareGl: boolean;
}

export interface QinRideSceneController {
  setSettings: (next: SceneSettings) => void;
  setCameraPreset: (preset: CameraPresetId) => void;
  insertCoin: () => number;
  dispose: () => void;
}

const CAMERA_PRESETS: Record<
  CameraPresetId,
  { pos: [number, number, number]; target: [number, number, number]; fov: number }
> = {
  palace: { pos: [3.15, 4.25, 7.25], target: [0.0, 3.05, -0.05], fov: 44 },
  emperor: { pos: [0.62, 4.02, 1.95], target: [0.0, 3.82, -0.10], fov: 35 },
  ride: { pos: [-1.75, 2.75, 2.65], target: [0.0, 2.72, 0.25], fov: 42 },
  side: { pos: [3.55, 3.45, 0.65], target: [0.0, 3.15, 0.05], fov: 40 },
};

/**
 * Custom Chinese Dreamcore (中式梦核) post-processing shader:
 * misty jade-amber twilight tonal lift, gentle nostalgic 2000s halation fringe,
 * subtle chromatic aberration at edges, organic film grain, and dreamy vignette.
 */
const DreamcoreGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uStrength: { value: 1.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uStrength;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);

      // Gentle radial chromatic fringe typical of nostalgic 2000s DV / dreamcore photography
      float ca = 0.0024 * uStrength * dist;
      float r = texture2D(tDiffuse, vUv - centered * ca).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv + centered * ca).b;
      vec3 col = vec3(r, g, b);

      // Dreamcore lifted misty celadon shadows + warm nostalgic amber highlights
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 shadowTint = vec3(0.032, 0.055, 0.052);
      vec3 highlightTint = vec3(1.04, 1.01, 0.94);
      vec3 graded = col * mix(vec3(0.95, 1.02, 1.0), highlightTint, smoothstep(0.2, 0.85, luma));
      graded += shadowTint * (1.0 - smoothstep(0.0, 0.55, luma)) * 0.65;

      // Subtle nostalgic film grain
      float grain = (hash(vUv * 540.0 + fract(uTime * 0.37)) - 0.5) * 0.028 * uStrength;
      graded += grain;

      // Soft dreamy vignette framing the imperial dais
      float vig = 1.0 - smoothstep(0.38, 0.94, dist) * (0.34 * uStrength);
      graded *= vig;

      vec3 finalCol = mix(col, graded, uStrength);
      gl_FragColor = vec4(max(finalCol, 0.0), 1.0);
    }
  `,
};

/**
 * Progressive Monte Carlo accumulation blend shader for Path-Tracing Render Mode.
 */
const AccumulateShader = {
  uniforms: {
    tCurrent: { value: null },
    tAccum: { value: null },
    uWeight: { value: 1.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tCurrent;
    uniform sampler2D tAccum;
    uniform float uWeight;
    varying vec2 vUv;
    void main() {
      vec4 curr = texture2D(tCurrent, vUv);
      vec4 prev = texture2D(tAccum, vUv);
      gl_FragColor = mix(prev, curr, uWeight);
    }
  `,
};

const CopyShader = {
  uniforms: {
    tDiffuse: { value: null },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      gl_FragColor = texture2D(tDiffuse, vUv);
    }
  `,
};

function detectSoftwareGl(): boolean {
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

// Low-discrepancy Halton sequence for crisp progressive path-trace sub-pixel & shadow jitter
function halton(index: number, base: number): number {
  let f = 1;
  let r = 0;
  let i = index;
  while (i > 0) {
    f /= base;
    r += f * (i % base);
    i = Math.floor(i / base);
  }
  return r;
}

export function mountQinRideScene(
  container: HTMLElement,
  initialSettings: SceneSettings,
  onTelemetry: (t: SceneTelemetry) => void,
): QinRideSceneController {
  const isSoftwareGl = detectSoftwareGl();

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x161d1e);
  scene.fog = new THREE.FogExp2(0x161d1e, 0.030);

  // Mandatory Studio PBR Environment Reflection (RoomEnvironment on every device)
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.72;
  pmremGenerator.dispose();

  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;
  const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 85);
  camera.position.set(...CAMERA_PRESETS.palace.pos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...CAMERA_PRESETS.palace.target);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.065;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.minPolarAngle = 0.14;
  controls.minDistance = 1.45;
  controls.maxDistance = 15.5;
  controls.panSpeed = 0.65;
  controls.update();

  // --- Balanced Warm/Cool Palace + Dreamcore Lighting Rig (5 lights total for crisp fast PBR) ---
  // Moody misty celadon-sky / deep obsidian palace-floor hemisphere fill for Chinese Dreamcore contrast
  const hemiLight = new THREE.HemisphereLight(0x88b0aa, 0x221612, 0.82);
  scene.add(hemiLight);

  // Primary warm golden diagonal sunbeam key light illuminating Emperor face, kiddie ride & dais
  const keyLight = new THREE.DirectionalLight(0xffdfb0, 2.65);
  const keyBasePos = new THREE.Vector3(-4.2, 10.5, 8.2);
  keyLight.position.copy(keyBasePos);
  keyLight.target.position.set(0, 3.1, 0);
  scene.add(keyLight.target);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 32;
    keyLight.shadow.camera.left = -9.5;
    keyLight.shadow.camera.right = 9.5;
    keyLight.shadow.camera.top = 9.5;
    keyLight.shadow.camera.bottom = -9.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.025;
  }
  scene.add(keyLight);

  // Cool jade-cyan dreamcore rim backlight separating Emperor & screen from deep hall shadows
  const rimLight = new THREE.DirectionalLight(0x74c6be, 1.25);
  rimLight.position.set(6.5, 7.5, -6.5);
  scene.add(rimLight);

  // --- Build Procedural Textures & Composite 3D Assemblies ---
  const textures = createSceneTextures(renderer.capabilities.getMaxAnisotropy());
  const palace = buildQinPalace(textures);
  scene.add(palace.root);

  const ride = buildKiddieRide(textures);
  ride.root.position.set(0, DAIS_TOP_Y, 0.15);
  scene.add(ride.root);

  const emperor = buildEmperorQin(textures);
  ride.rockerPivot.add(emperor.root);

  // --- GPU Post-Processing (SSAO Ambient Occlusion + Bloom + Dreamcore Grading) ---
  let composer: EffectComposer | null = null;
  let ssaoPass: SSAOPass | null = null;
  let bloomPass: UnrealBloomPass | null = null;
  let dreamcorePass: ShaderPass | null = null;

  // Progressive Path-Tracing / Stochastic Accumulation Buffers (GPU only)
  const MAX_PT_SAMPLES = 48;
  let ptSampleCount = 0;
  let ptSceneRT: THREE.WebGLRenderTarget | null = null;
  let ptAccumA: THREE.WebGLRenderTarget | null = null;
  let ptAccumB: THREE.WebGLRenderTarget | null = null;
  let ptQuadScene: THREE.Scene | null = null;
  let ptQuadCam: THREE.OrthographicCamera | null = null;
  let ptAccumMat: THREE.ShaderMaterial | null = null;
  let ptCopyMat: THREE.ShaderMaterial | null = null;
  let ptQuadMesh: THREE.Mesh | null = null;

  if (!isSoftwareGl) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));

    ssaoPass = new SSAOPass(scene, camera, width, height);
    ssaoPass.kernelRadius = 0.65;
    ssaoPass.minDistance = 0.002;
    ssaoPass.maxDistance = 0.095;
    composer.addPass(ssaoPass);

    bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.42, // refined dreamy halation strength
      0.55, // soft spread
      0.74, // threshold so LEDs, flames & sunbeams glow softly without blowing out plastic
    );
    composer.addPass(bloomPass);

    dreamcorePass = new ShaderPass(DreamcoreGradeShader);
    dreamcorePass.uniforms.uStrength.value = initialSettings.dreamcore ? 1.0 : 0.15;
    composer.addPass(dreamcorePass);

    composer.addPass(new OutputPass());

    // Accumulation ping-pong targets for Progressive Path-Tracing Mode
    const rtOpts: THREE.RenderTargetOptions = {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    };
    const pr = renderer.getPixelRatio();
    const rtW = Math.max(1, Math.floor(width * pr));
    const rtH = Math.max(1, Math.floor(height * pr));
    ptSceneRT = new THREE.WebGLRenderTarget(rtW, rtH, rtOpts);
    ptAccumA = new THREE.WebGLRenderTarget(rtW, rtH, rtOpts);
    ptAccumB = new THREE.WebGLRenderTarget(rtW, rtH, rtOpts);
    ptQuadScene = new THREE.Scene();
    ptQuadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    ptAccumMat = new THREE.ShaderMaterial(AccumulateShader);
    ptCopyMat = new THREE.ShaderMaterial(CopyShader);
    ptQuadMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ptAccumMat);
    ptQuadScene.add(ptQuadMesh);

    // Pre-warm shaders once on real GPUs
    renderer.compile(scene, camera);
  }

  // --- Mutable Simulation & Camera Transition State ---
  let settings: SceneSettings = { ...initialSettings };
  const kinState = createInitialKinematicsState(ride.ledMaterials.length);
  // Warm up kinematics by 0.65s so first paint already shows lively mid-rocking pose!
  for (let i = 0; i < 38; i++) {
    stepKinematics(kinState, 1 / 60, {
      running: true,
      intensity: settings.intensity,
      ledCount: ride.ledMaterials.length,
    });
  }

  let activeCamTransition: {
    pos: THREE.Vector3;
    target: THREE.Vector3;
    fov: number;
  } | null = null;

  const resetPathTrace = () => {
    ptSampleCount = 0;
  };

  controls.addEventListener('start', () => {
    // Cancel scripted camera glide immediately when user manually orbits
    activeCamTransition = null;
    resetPathTrace();
  });
  controls.addEventListener('change', () => {
    if (settings.pathTrace && !activeCamTransition) {
      resetPathTrace();
    }
  });

  // Apply atmosphere palette helper
  const syncAtmosphereStyle = () => {
    const bgHex = settings.dreamcore ? 0x0f191a : 0x0d0d12;
    (scene.background as THREE.Color).setHex(bgHex);
    (scene.fog as THREE.FogExp2).color.setHex(bgHex);
    (scene.fog as THREE.FogExp2).density = settings.dreamcore ? 0.036 : 0.018;
    if (dreamcorePass) {
      dreamcorePass.uniforms.uStrength.value = settings.dreamcore ? 1.0 : 0.12;
    }
    if (bloomPass) {
      bloomPass.strength = settings.dreamcore ? 0.48 : 0.24;
    }
  };
  syncAtmosphereStyle();

  // --- WebGL Context Lost Guard ---
  let contextLost = false;
  const onContextLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
  };
  const onContextRestored = () => {
    contextLost = false;
  };
  renderer.domElement.addEventListener('webglcontextlost', onContextLost);
  renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

  // --- Resize Handler ---
  const onResize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (composer) composer.setSize(w, h);
    if (ssaoPass) ssaoPass.setSize(w, h);
    if (bloomPass) bloomPass.resolution.set(w, h);
    if (ptSceneRT && ptAccumA && ptAccumB) {
      const pr = renderer.getPixelRatio();
      const rw = Math.max(1, Math.floor(w * pr));
      const rh = Math.max(1, Math.floor(h * pr));
      ptSceneRT.setSize(rw, rh);
      ptAccumA.setSize(rw, rh);
      ptAccumB.setSize(rw, rh);
      resetPathTrace();
    }
    if (!contextLost && !disposed) {
      if (isSoftwareGl || !composer) {
        renderer.render(scene, camera);
      } else {
        composer.render();
      }
    }
  };
  window.addEventListener('resize', onResize);

  // --- Render Loop (GPU rAF + Software WebGL afterDraw Pacing) ---
  let disposed = false;
  let frameId = 0;
  let lastNow = performance.now();
  let lastTelemetryPush = 0;
  const _savedCamPos = new THREE.Vector3();

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (status === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function applyCurrentPoseToMeshes() {
    ride.updateVisuals({
      ridePitch: kinState.ridePitch,
      rideRoll: kinState.rideRoll,
      rideYaw: kinState.rideYaw,
      rideHeave: kinState.rideHeave,
      vibration: kinState.chassisVibration,
      steeringAngle: kinState.steeringAngle,
      bellSwing: kinState.bellSwing.value,
      ledIntensities: kinState.ledIntensities,
      colorA: kinState.activeLightColorA,
      colorB: kinState.activeLightColorB,
    });

    emperor.updatePose({
      torsoPitch: kinState.torsoPitch.value,
      torsoRoll: kinState.torsoRoll.value,
      headPitch: kinState.headPitch.value,
      tasselFront: kinState.tasselFront.value,
      tasselBack: kinState.tasselBack.value,
      pendantSwing: kinState.pendantSwing.value,
      steeringAngle: kinState.steeringAngle,
      leftGripInRocker: ride.steeringLeftGripLocal,
      rightGripInRocker: ride.steeringRightGripLocal,
    });

    palace.updateAtmosphere(kinState.time, settings.dreamcore);
  }

  // Apply initial warm-up pose right before first frame
  applyCurrentPoseToMeshes();

  function tick() {
    if (disposed) return;

    const now = performance.now();
    const rawDt = Math.max(0.001, (now - lastNow) / 1000);
    const dt = Math.min(rawDt, 0.05);
    lastNow = now;

    // Smooth exponential camera preset transition (uses wall-clock rawDt so it finishes crisply on software WebGL too!)
    if (activeCamTransition) {
      const k = 1 - Math.exp(-5.8 * Math.min(rawDt, 0.35));
      camera.position.lerp(activeCamTransition.pos, k);
      controls.target.lerp(activeCamTransition.target, k);
      camera.fov += (activeCamTransition.fov - camera.fov) * k;
      camera.updateProjectionMatrix();
      if (
        camera.position.distanceTo(activeCamTransition.pos) < 0.02 &&
        controls.target.distanceTo(activeCamTransition.target) < 0.02
      ) {
        camera.position.copy(activeCamTransition.pos);
        controls.target.copy(activeCamTransition.target);
        camera.fov = activeCamTransition.fov;
        camera.updateProjectionMatrix();
        activeCamTransition = null;
      }
      resetPathTrace();
    }

    controls.update();

    if (!contextLost) {
      if (settings.pathTrace && !activeCamTransition) {
        // Progressive Stochastic Path-Trace / Multi-Sample Soft-Shadow + DOF Accumulation!
        if (!isSoftwareGl && ptSceneRT && ptAccumA && ptAccumB && ptQuadScene && ptQuadCam && ptAccumMat && ptCopyMat && ptQuadMesh) {
          if (ptSampleCount < MAX_PT_SAMPLES) {
            ptSampleCount += 1;
            const jx = (halton(ptSampleCount, 2) - 0.5) * 1.4;
            const jy = (halton(ptSampleCount, 3) - 0.5) * 1.4;
            const lx = (halton(ptSampleCount, 5) - 0.5) * 1.35;
            const ly = (halton(ptSampleCount, 7) - 0.5) * 1.35;

            // Jitter key light position for velvety progressive area-light soft shadows
            keyLight.position.set(keyBasePos.x + lx, keyBasePos.y + ly * 0.5, keyBasePos.z + ly);

            // Subtle stochastic camera aperture DOF jitter + sub-pixel projection jitter
            _savedCamPos.copy(camera.position);
            const dofRadius = 0.016;
            camera.position.x += (halton(ptSampleCount, 11) - 0.5) * dofRadius;
            camera.position.y += (halton(ptSampleCount, 13) - 0.5) * dofRadius;
            camera.lookAt(controls.target);

            const pr = renderer.getPixelRatio();
            const w = Math.max(1, renderer.domElement.width);
            const h = Math.max(1, renderer.domElement.height);
            camera.setViewOffset(w / pr, h / pr, jx / pr, jy / pr, w / pr, h / pr);

            renderer.setRenderTarget(ptSceneRT);
            renderer.render(scene, camera);

            // Restore camera & key light
            camera.clearViewOffset();
            camera.position.copy(_savedCamPos);
            camera.lookAt(controls.target);
            keyLight.position.copy(keyBasePos);

            // Accumulate sample into ping-pong target
            ptAccumMat.uniforms.tCurrent.value = ptSceneRT.texture;
            ptAccumMat.uniforms.tAccum.value = ptAccumA.texture;
            ptAccumMat.uniforms.uWeight.value = 1 / ptSampleCount;
            ptQuadMesh.material = ptAccumMat;
            renderer.setRenderTarget(ptAccumB);
            renderer.render(ptQuadScene, ptQuadCam);

            // Swap ping-pong buffers
            const tmp = ptAccumA;
            ptAccumA = ptAccumB;
            ptAccumB = tmp;
          }

          // Display accumulated ray-traced buffer to screen
          ptCopyMat.uniforms.tDiffuse.value = ptAccumA.texture;
          ptQuadMesh.material = ptCopyMat;
          renderer.setRenderTarget(null);
          renderer.render(ptQuadScene, ptQuadCam);
        } else {
          // Software WebGL fallback for Path-Trace still mode
          if (ptSampleCount < MAX_PT_SAMPLES) ptSampleCount = Math.min(MAX_PT_SAMPLES, ptSampleCount + 4);
          renderer.render(scene, camera);
        }
      } else {
        // Live real-time non-linear animated mode
        ptSampleCount = 0;
        stepKinematics(kinState, dt, {
          running: settings.running,
          intensity: settings.intensity,
          ledCount: ride.ledMaterials.length,
        });
        applyCurrentPoseToMeshes();

        if (dreamcorePass) {
          dreamcorePass.uniforms.uTime.value = kinState.time;
        }

        if (isSoftwareGl || !composer) {
          renderer.render(scene, camera);
        } else {
          composer.render();
        }
      }
    }

    // Throttle React telemetry callback to <= 6Hz
    if (now - lastTelemetryPush > 165) {
      lastTelemetryPush = now;
      onTelemetry({
        coinsInserted: kinState.coinsInserted,
        pathTraceSamples: ptSampleCount,
        isSoftwareGl,
      });
    }

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }
  }

  tick();

  return {
    setSettings(next) {
      const prevPt = settings.pathTrace;
      const prevDream = settings.dreamcore;
      settings = { ...next };
      if (settings.dreamcore !== prevDream) {
        syncAtmosphereStyle();
        resetPathTrace();
      }
      if (settings.pathTrace !== prevPt) {
        resetPathTrace();
      }
    },
    setCameraPreset(preset) {
      const p = CAMERA_PRESETS[preset];
      activeCamTransition = {
        pos: new THREE.Vector3(...p.pos),
        target: new THREE.Vector3(...p.target),
        fov: p.fov,
      };
      resetPathTrace();
    },
    insertCoin() {
      triggerCoinInsert(kinState);
      if (settings.pathTrace) {
        settings.pathTrace = false;
        resetPathTrace();
      }
      onTelemetry({
        coinsInserted: kinState.coinsInserted,
        pathTraceSamples: ptSampleCount,
        isSoftwareGl,
      });
      return kinState.coinsInserted;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      textures.dispose();
      envTex.dispose();
      ptSceneRT?.dispose();
      ptAccumA?.dispose();
      ptAccumB?.dispose();
      composer?.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
