/**
 * Adds a cheap vertex-shader wind sway to any MeshStandard/PhysicalMaterial.
 * The sway is weighted towards the free (bottom) edge of a hanging cloth, so
 * the pinned top edge stays still. One shared time uniform drives every cloth.
 */
export function addClothSway(material, options) {
  const {
    time,
    topY = 0,
    bottomY = -1,
    ampX = 0.03,
    ampZ = 0.04,
    frequency = 2.2,
    speed = 1.15,
    phase = 0,
    key = 'cloth',
  } = options;

  const prevCompile = material.onBeforeCompile;
  material.onBeforeCompile = function onBeforeCompile(shader, renderer) {
    if (typeof prevCompile === 'function') prevCompile.call(this, shader, renderer);
    shader.uniforms.uClothTime = time;
    shader.uniforms.uClothTopY = { value: topY };
    shader.uniforms.uClothBottomY = { value: bottomY };
    shader.uniforms.uClothAmpX = { value: ampX };
    shader.uniforms.uClothAmpZ = { value: ampZ };
    shader.uniforms.uClothFreq = { value: frequency };
    shader.uniforms.uClothSpeed = { value: speed };
    shader.uniforms.uClothPhase = { value: phase };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uClothTime;
        uniform float uClothTopY;
        uniform float uClothBottomY;
        uniform float uClothAmpX;
        uniform float uClothAmpZ;
        uniform float uClothFreq;
        uniform float uClothSpeed;
        uniform float uClothPhase;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        {
          float w = clamp((uClothTopY - position.y) / max(0.0001, uClothTopY - uClothBottomY), 0.0, 1.0);
          w = pow(w, 1.55);
          float waves = sin(uClothTime * uClothSpeed + position.y * uClothFreq + position.x * 2.1 + position.z * 1.7 + uClothPhase);
          float waves2 = cos(uClothTime * uClothSpeed * 0.71 + position.y * uClothFreq * 1.7 - position.x * 1.3 + uClothPhase * 1.7);
          transformed.x += (waves * 0.55 + waves2 * 0.35) * uClothAmpX * w;
          transformed.z += (waves * 0.72 + waves2 * 0.55) * uClothAmpZ * w;
        }`,
      );
  };
  material.customProgramCacheKey = () => `cloth|${key}|${topY}|${bottomY}|${ampX}|${ampZ}|${frequency}|${speed}|${phase}`;
  material.needsUpdate = true;
  return material;
}

export const CLOTH_PRESETS = {
  banner: { ampX: 0.018, ampZ: 0.05, frequency: 2.0, speed: 1.0 },
  curtain: { ampX: 0.04, ampZ: 0.06, frequency: 1.6, speed: 0.8 },
  sleeve: { ampX: 0.012, ampZ: 0.035, frequency: 3.0, speed: 1.7 },
  skirt: { ampX: 0.02, ampZ: 0.035, frequency: 2.6, speed: 1.3 },
};
