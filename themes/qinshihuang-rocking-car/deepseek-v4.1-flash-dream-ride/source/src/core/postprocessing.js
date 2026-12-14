import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';

/**
 * Final "Chinese dreamcore" grade, applied after tone mapping / sRGB encoding.
 * A little lens softness, dust in the gate, faded shadows, halation warmth, a
 * whisper of VHS jitter and analog grain.
 */
export const DreamGradeShader = {
  name: 'DreamGradeShader',
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(1920, 1080) },
    uAberration: { value: 0.0014 },
    uGrain: { value: 0.05 },
    uVignette: { value: 0.7 },
    uSaturation: { value: 1.13 },
    uContrast: { value: 1.055 },
    uScan: { value: 0.022 },
    uJitter: { value: 1.0 },
    uWarmth: { value: 1.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform float uAberration;
    uniform float uGrain;
    uniform float uVignette;
    uniform float uSaturation;
    uniform float uContrast;
    uniform float uScan;
    uniform float uJitter;
    uniform float uWarmth;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    float lum(vec3 c) {
      return dot(c, vec3(0.2126, 0.7152, 0.0722));
    }

    void main() {
      vec2 uv = vUv;
      // Barely perceptible horizontal tape jitter.
      float jitter = sin(uv.y * 380.0 + uTime * 1.1) * 0.00022
                   + sin(uv.y * 47.0 - uTime * 0.43 + 1.7) * 0.00042;
      uv.x += jitter * uJitter;
      // Slow gate-weave breathing.
      uv.y += sin(uTime * 0.37) * 0.00018 * uJitter;

      vec2 dir = uv - 0.5;
      float r2 = dot(dir, dir);
      float ca = uAberration * (0.35 + r2 * 3.2);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + dir * ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - dir * ca).b;

      // Faded, slightly crossed-processed colours: plum/teal shadows, warm highs.
      float l = lum(col);
      vec3 shadowTint = vec3(0.88, 0.985, 1.075);
      vec3 highTint = vec3(1.0 + 0.06 * uWarmth, 1.0, 1.0 - 0.09 * uWarmth);
      col = mix(col * shadowTint, col * highTint, smoothstep(0.06, 0.78, l));
      col = mix(vec3(l), col, uSaturation);
      col = (col - 0.5) * uContrast + 0.5;

      // Gentle highlight bloom/halation that survives the tone-mapper.
      float soft = 0.0;
      soft += texture2D(tDiffuse, uv + vec2(0.0032, 0.0)).g;
      soft += texture2D(tDiffuse, uv - vec2(0.0032, 0.0)).g;
      soft += texture2D(tDiffuse, uv + vec2(0.0, 0.0032)).g;
      soft += texture2D(tDiffuse, uv - vec2(0.0, 0.0032)).g;
      soft *= 0.25;
      col += max(soft - 0.72, 0.0) * vec3(1.0, 0.72, 0.48) * 0.28;

      col = max(col, vec3(0.0));
      // Soft oval vignette.
      float vig = smoothstep(1.02, 0.22, length(dir * vec2(0.94, 1.08)));
      col *= mix(1.0, vig, uVignette);

      // Film grain, a little stronger in the mids and shadows.
      vec2 gcoord = gl_FragCoord.xy;
      float n = hash12(gcoord + vec2(uTime * 61.7, uTime * 37.3));
      float n2 = hash12(gcoord.yx * 1.13 + vec2(uTime * 17.1, 9.2));
      float grain = (n - 0.5) * 0.7 + (n2 - 0.5) * 0.3;
      float lumaAfter = lum(col);
      col += grain * uGrain * (0.45 + 0.55 * (1.0 - lumaAfter));

      // Very light CRT/scanline texture.
      float scan = 0.5 + 0.5 * sin(gl_FragCoord.y * 1.55 + uTime * 1.5);
      col *= 1.0 - uScan * scan * 0.5;

      // Dusty dream exposure breathing.
      col *= 1.0 + sin(uTime * 0.73) * 0.006;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

function patchesGtao(gtao) {
  // Hide our additive / screen-only helpers from the normal-depth G-buffer so
  // they never punch holes into the ambient occlusion of the palace.
  const original = gtao._overrideVisibility.bind(gtao);
  gtao._overrideVisibility = function patchedOverrideVisibility() {
    original();
    const cache = gtao._visibilityCache;
    gtao.scene.traverse((obj) => {
      if (!obj.visible) return;
      if (obj.isReflector) {
        obj.visible = false;
        cache.push(obj);
        return;
      }
      if (obj.isMesh && obj.material) {
        const transparent = obj.material.transparent === true;
        if (obj.userData.noAO || (transparent && obj.name !== 'polishedPalaceFloor')) {
          obj.visible = false;
          cache.push(obj);
        }
      } else if (obj.userData && obj.userData.noAO && !obj.isPoints) {
        obj.visible = false;
        cache.push(obj);
      }
    });
  };
}

export function createRenderPipeline({
  renderer,
  scene,
  camera,
  width,
  height,
  pixelRatio = 1,
  quality = 'high',
}) {
  const pw = Math.round(width * pixelRatio);
  const ph = Math.round(height * pixelRatio);
  const target = new THREE.WebGLRenderTarget(pw, ph, {
    type: THREE.HalfFloatType,
    depthBuffer: true,
    samples: quality === 'low' ? 0 : 4,
    colorSpace: THREE.LinearSRGBColorSpace,
  });
  target.texture.name = 'composerMSAA';

  const composer = new EffectComposer(renderer, target);
  composer.setPixelRatio(1);
  composer.setSize(pw, ph);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const gtao = new GTAOPass(scene, camera, pw, ph);
  gtao.output = GTAOPass.OUTPUT.Default;
  gtao.blendIntensity = 0.82;
  gtao.updateGtaoMaterial({
    radius: 0.32,
    distanceExponent: 1.15,
    thickness: 1.2,
    distanceFallOff: 1.0,
    scale: 1.15,
    samples: quality === 'low' ? 8 : 16,
    screenSpaceRadius: false,
  });
  gtao.updatePdMaterial({
    lumaPhi: 10,
    depthPhi: 2,
    normalPhi: 3,
    radius: 5,
    radiusExponent: 1.0,
    rings: quality === 'low' ? 1 : 2,
    samples: quality === 'low' ? 8 : 16,
  });
  patchesGtao(gtao);
  composer.addPass(gtao);

  const bloom = new UnrealBloomPass(
    new THREE.Vector2(pw, ph),
    quality === 'low' ? 0.22 : 0.3,
    0.66,
    0.9,
  );
  bloom.threshold = 0.9;
  composer.addPass(bloom);

  const output = new OutputPass();
  composer.addPass(output);

  const grade = new ShaderPass(DreamGradeShader);
  grade.material.uniforms.uResolution.value.set(pw, ph);
  composer.addPass(grade);

  const fxaa = new FXAAPass();
  composer.addPass(fxaa);

  const state = { width, height, pixelRatio, pw, ph, quality };

  function resize(w, h, pr) {
    state.width = w;
    state.height = h;
    state.pixelRatio = pr;
    state.pw = Math.round(w * pr);
    state.ph = Math.round(h * pr);
    composer.setPixelRatio(1);
    composer.setSize(state.pw, state.ph);
    grade.material.uniforms.uResolution.value.set(state.pw, state.ph);
    renderPass.camera = camera;
    gtao.camera = camera;
    bloom.resolution.set(state.pw, state.ph);
    renderer.setViewport(0, 0, state.pw, state.ph);
  }

  function render(dt, time) {
    grade.material.uniforms.uTime.value = time;
    composer.render(dt);
  }

  return { composer, renderPass, gtao, bloom, output, grade, fxaa, render, resize, state };
}
