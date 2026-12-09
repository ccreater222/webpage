/** Post-processing chain: Render -> GTAO -> Bloom -> Dream -> Output. */

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { DreamShader } from './dreamShader.js';

export function createPost(renderer, scene, camera, width, height) {
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(width, height);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const gtao = new GTAOPass(scene, camera, width, height);
  gtao.output = GTAOPass.OUTPUT.Default;
  gtao.blendIntensity = 0.85;
  gtao.updateGtaoMaterial({ radius: 0.28, distanceExponent: 1.2, thickness: 0.6, scale: 1.1 });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
  composer.addPass(gtao);

  const bloom = new UnrealBloomPass(new THREE.Vector2(width, height), 0.55, 0.72, 0.82);
  composer.addPass(bloom);

  const dream = new ShaderPass(DreamShader);
  dream.uniforms.uResolution.value = [width, height];
  composer.addPass(dream);

  const output = new OutputPass();
  composer.addPass(output);

  return {
    composer, renderPass, gtao, bloom, dream, output,
    setSize(w, h) {
      composer.setSize(w, h);
      dream.uniforms.uResolution.value = [w, h];
    },
    render(dt) {
      composer.render(dt);
    },
  };
}
