import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { buildPalace } from './palace.js';
import { buildRide } from './ride.js';
import { buildEmperor } from './emperor.js';
import { RideAudio } from './audio.js';
import { clamp, lerp, TAU, mat, mesh, box, sphere, cylinder, tube, torus } from './util.js';

const $ = s => document.querySelector(s);
const statusEl = $('#status');
const errEl = $('#error');

function fail(msg, e) {
  console.error(msg, e || '');
  errEl.style.display = 'block';
  errEl.textContent = '渲染错误: ' + msg + (e ? '\n' + (e.message || e) : '');
  statusEl.textContent = '初始化失败';
}

try {
  // ---------------- renderer ----------------
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.62;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  $('#app').appendChild(renderer.domElement);

  // ---------------- scene / camera ----------------
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0d0b12');
  scene.fog = new THREE.FogExp2('#1a141c', 0.011);

  const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, .1, 120);
  camera.position.set(4.4, 4.2, 7.0);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 2.9, 0);
  controls.enableDamping = true;
  controls.dampingFactor = .055;
  controls.minDistance = 3.2;
  controls.maxDistance = 24;
  controls.maxPolarAngle = Math.PI * .495;
  controls.minPolarAngle = .12;
  controls.autoRotate = true;
  controls.autoRotateSpeed = .32;
  controls.update();

  // ---------------- environment / lighting ----------------
  // Hemisphere + a warm "throne room" ambient fill: good environment lighting
  const hemi = new THREE.HemisphereLight(0xffd9a8, 0x2a2432, 1.45);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0xb0a0c0, .60);
  scene.add(ambient);

  // Key: warm shaft from the "heavenly" opening behind the throne
  const key = new THREE.DirectionalLight(0xffd0a0, 2.6);
  key.position.set(-5, 11, -7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 1; key.shadow.camera.far = 34;
  key.shadow.camera.left = -12; key.shadow.camera.right = 12;
  key.shadow.camera.top = 12; key.shadow.camera.bottom = -12;
  key.shadow.bias = -.0006;
  key.shadow.normalBias = .025;
  scene.add(key);

  // Cool rim / moonlight through lattice windows
  const rim = new THREE.DirectionalLight(0x8fb6e8, 1.7);
  rim.position.set(8, 6, 7);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xd06a6a, .85);
  fill.position.set(0, 3, 11);
  scene.add(fill);

  // Light shaft cone behind the ride (volumetric-ish, additive)
  const shaftGeo = new THREE.ConeGeometry(4.4, 11, 40, 1, true);
  const shaftMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec3 vP; varying vec2 vUv;
      void main(){ vP=position; vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `varying vec3 vP; varying vec2 vUv; uniform float uTime;
      void main(){
        float h = clamp(vUv.y,0.,1.);
        float a = pow(h,1.4)*0.075*(0.85+0.15*sin(uTime*0.6));
        float edge = sin(vUv.x*3.14159);
        gl_FragColor = vec4(vec3(1.0,0.76,0.48)*a*edge,1.0);
      }`
  });
  const shaft = new THREE.Mesh(shaftGeo, shaftMat);
  shaft.position.set(-1.5, 6.5, -4.0);
  shaft.rotation.z = .12;
  scene.add(shaft);

  // ---------------- build world ----------------
  const palace = buildPalace(scene);
  const ride = buildRide(scene);
  ride.root.position.set(0, palace.daisTop + .02, .15);

  const emperor = buildEmperor(scene);
  // Seat the emperor on the molded saddle of the sheep.
  emperor.root.position.set(-.20 + .20, palace.daisTop + .02 + 1.22 + 1.48 - .06, .05);
  emperor.root.scale.setScalar(.82);
  emperor.root.rotation.y = Math.PI + .04;

  // ---------------- "Chinese dreamcore": floating seal-script motes ----------------
  const motes = [];
  {
    const g = new THREE.Group(); scene.add(g);
    const colors = [0xc9a24a, 0x8a2a30, 0x7fa88c, 0xd8b35e];
    for (let i = 0; i < 46; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({
        color: colors[i % colors.length], transparent: true, opacity: .10 + (i % 5) * .035,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      // use a tiny diamond-shaped canvas glyph
      if (!s.material.map) {
        const c = document.createElement('canvas'); c.width = c.height = 32;
        const cx = c.getContext('2d');
        cx.strokeStyle = '#fff'; cx.lineWidth = 2;
        cx.strokeRect(7, 7, 18, 18);
        cx.beginPath(); cx.moveTo(16, 7); cx.lineTo(16, 25); cx.moveTo(7, 15); cx.lineTo(25, 15); cx.stroke();
        const t = new THREE.CanvasTexture(c); s.material.map = t;
      }
      const a = (i / 46) * TAU * 3.3;
      s.position.set(Math.cos(a) * (3 + (i % 7)), 1.5 + (i * .37) % 7, Math.sin(a) * (2 + (i % 5)) - 1);
      s.scale.setScalar(.09 + (i % 4) * .045);
      g.add(s);
      motes.push({ s, a, y: s.position.y, sp: .04 + (i % 9) * .012 });
    }
  }

  // ---------------- postprocessing: AO + bloom ----------------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const ssao = new SSAOPass(scene, camera, innerWidth, innerHeight, 24);
  ssao.kernelRadius = 11;
  ssao.minDistance = .002;
  ssao.maxDistance = .085;
  ssao.output = SSAOPass.OUTPUT.Default;
  composer.addPass(ssao);
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .58, .72, .82);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ---------------- audio ----------------
  const audio = new RideAudio();
  let audioOn = false;
  const btn = $('#audioBtn');
  const setAudioLabel = () => { btn.textContent = audioOn ? '♪ 音乐 · 开' : '♪ 音乐 · 关'; };
  btn.addEventListener('click', async () => {
    audioOn = await audio.toggle();
    setAudioLabel();
  });
  setAudioLabel();

  // extra interaction: clicking the coin box / handle starts music too
  renderer.domElement.addEventListener('dblclick', async () => {
    if (!audioOn) { audioOn = await audio.toggle(); setAudioLabel(); }
  });

  // UI buttons
  $('#camBtn').addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    $('#camBtn').textContent = '镜头 · ' + (controls.autoRotate ? '自动' : '手动');
  });
  $('#lightBtn').addEventListener('click', () => {
    ssao.enabled = !ssao.enabled;
    $('#lightBtn').textContent = '环境光闭塞 · ' + (ssao.enabled ? '开' : '关');
  });
  $('#resetBtn').addEventListener('click', () => {
    camera.position.set(4.6, 4.0, 5.6);
    controls.target.set(0, 3.15, 0);
    controls.update();
  });

  // camera "推镜" preset on key
  addEventListener('keydown', e => {
    if (e.key === '1') { camera.position.set(0, 3.7, 5.6); controls.target.set(0, 3.0, 0); }
    if (e.key === '4') { camera.position.set(-1.0, 4.0, 4.6); controls.target.set(-.2, 3.4, .4); }
    if (e.key === '2') { camera.position.set(2.2, 4.0, 3.4); controls.target.set(-.1, 3.3, 0); }
    if (e.key === '3') { camera.position.set(9, 6.5, 12); controls.target.set(0, 3.4, -1); }
    if (e.key.toLowerCase() === 'm') btn.click();
    controls.update();
  });

  function fitCamera() {
    // on portrait screens widen the FOV and move in so the throne stays framed
    const aspect = innerWidth / innerHeight;
    const portrait = aspect < 1;
    camera.fov = portrait ? clamp(42 / aspect * .62, 42, 62) : 42;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    if (portrait && !window.__cameraFitted) {
      window.__cameraFitted = true;
      camera.position.set(2.6, 3.7, 3.4);
      controls.target.set(0, 3.2, 0);
      controls.update();
    }
  }
  fitCamera();
  addEventListener('resize', () => {
    fitCamera();
    renderer.setSize(innerWidth, innerHeight);
    composer.setSize(innerWidth, innerHeight);
    bloom.setSize(innerWidth, innerHeight);
  });

  // ---------------- loop ----------------
  const clock = new THREE.Clock();
  let frames = 0, acc = 0, fps = 60;
  const fpsEl = $('#fps');

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), .05);
    const time = clock.elapsedTime;
    acc += dt; frames++;
    if (acc > .6) { fps = frames / acc; frames = 0; acc = 0; fpsEl.textContent = fps.toFixed(0) + ' FPS'; }

    audio.update();
    ride.update(dt, time, audio);
    const rideAngle = ride.rocker.rotation.z;
    const rideLag = Math.sin(time * 1.42 - .55);
    emperor.update(dt, time, rideAngle, rideLag);

    // lantern flicker + drifting dust + dreamcore motes
    palace.lanterns.forEach((l, i) => {
      l.light.intensity = 5.2 + Math.sin(time * 5.1 + l.phase) * .7 + Math.sin(time * 13.3 + i) * .35;
      l.g.rotation.z = Math.sin(time * .7 + l.phase) * .022;
    });
    palace.dust.rotation.y = time * .006;
    palace.dust.position.y = Math.sin(time * .22) * .12;
    motes.forEach(m => {
      m.s.position.y = m.y + Math.sin(time * m.sp * 6 + m.a) * .35;
      m.s.material.opacity = .10 + .10 * (Math.sin(time * .8 + m.a) * .5 + .5);
      m.s.material.rotation = time * .12;
    });
    shaftMat.uniforms.uTime.value = time;

    controls.update();
    composer.render();
  }

  statusEl.textContent = '场景就绪';
  // hide the loading veil only after a real composited frame, so slow
  // software renderers never show an empty screen or a half-built veil.
  composer.render();
  requestAnimationFrame(() => {
    const veil = $('#loading');
    if (veil) { veil.style.opacity = '0'; setTimeout(() => veil.remove(), 700); }
  });
  animate();

  // expose for verification
  window.__SCENE__ = { scene, camera, renderer, composer, ride, emperor, palace, audio, controls };

} catch (e) {
  fail('初始化异常', e);
}
