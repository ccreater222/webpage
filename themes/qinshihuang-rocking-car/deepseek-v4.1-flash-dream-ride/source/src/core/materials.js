import * as THREE from 'three';

/**
 * Shared PBR materials. All unique, scene-specific materials (walls, decals,
 * LED bulbs, cloth shaders) are created in their own modules from these maps.
 */
export function createMaterials(textures, plastics, stickers) {
  const T = textures;
  const P = plastics;

  const physical = (params) => new THREE.MeshPhysicalMaterial(params);
  const standard = (params) => new THREE.MeshStandardMaterial(params);

  const gold = standard({
    color: 0xe2b25a,
    metalness: 1.0,
    roughness: 0.27,
    envMapIntensity: 1.35,
  });
  const brightGold = standard({
    color: 0xffd47a,
    metalness: 1.0,
    roughness: 0.2,
    envMapIntensity: 1.6,
  });
  const antiqueGold = standard({
    color: 0xb98f43,
    metalness: 0.95,
    roughness: 0.44,
    envMapIntensity: 1.15,
  });
  const darkGold = standard({
    color: 0x8a6a31,
    metalness: 0.9,
    roughness: 0.5,
    envMapIntensity: 1.0,
  });

  const redLacquer = physical({
    map: T.redLacquer.map,
    color: 0xffffff,
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 0.8,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.0,
    sheen: 0.18,
    sheenColor: new THREE.Color(0xb63a24),
    sheenRoughness: 0.6,
  });
  const blackLacquer = physical({
    map: T.blackLacquer.map,
    color: 0xffffff,
    roughness: 0.26,
    metalness: 0.08,
    clearcoat: 0.85,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.15,
  });
  const stoneDark = standard({
    map: T.stone.map,
    color: 0xb8b6b0,
    roughness: 0.82,
    metalness: 0.02,
    envMapIntensity: 0.7,
  });
  const stoneWarm = standard({
    map: T.stone.map,
    color: 0xd0c2aa,
    roughness: 0.76,
    metalness: 0.02,
    envMapIntensity: 0.75,
  });
  const bronze = standard({
    map: T.bronze.map,
    roughnessMap: T.bronze.roughnessMap,
    metalnessMap: T.bronze.metalnessMap,
    color: 0xffffff,
    roughness: 1.0,
    metalness: 1.0,
    envMapIntensity: 1.25,
  });
  const bronzePolished = standard({
    map: T.bronze.map,
    color: 0xffe0a0,
    roughness: 0.22,
    metalness: 1.0,
    envMapIntensity: 1.5,
  });
  const terracotta = standard({
    map: T.terracotta.map,
    bumpMap: T.terracotta.bumpMap,
    bumpScale: 0.025,
    color: 0xf2e2d0,
    roughness: 0.9,
    metalness: 0.0,
    envMapIntensity: 0.55,
  });

  const weave = (map, opts = {}) =>
    physical({
      map,
      bumpMap: T.weaveBump,
      bumpScale: 0.012,
      roughness: 0.56,
      metalness: 0.02,
      sheen: 0.36,
      sheenRoughness: 0.48,
      sheenColor: new THREE.Color(0xa88a5d),
      clearcoat: 0.08,
      clearcoatRoughness: 0.5,
      envMapIntensity: 0.85,
      ...opts,
    });
  const blackBrocade = weave(T.blackBrocade.map);
  const redBrocade = weave(T.redBrocade.map, {
    sheen: 0.34,
    sheenColor: new THREE.Color(0xd9a885),
    envMapIntensity: 0.8,
  });
  const redBrocadeDark = weave(T.redBrocade.map, {
    color: 0x9d8d8d,
    roughness: 0.62,
    envMapIntensity: 0.65,
  });

  const silkWhite = physical({
    color: 0xe9dfc8,
    roughness: 0.55,
    metalness: 0.0,
    sheen: 0.7,
    sheenColor: new THREE.Color(0xffefd4),
    sheenRoughness: 0.5,
    clearcoat: 0.05,
    envMapIntensity: 0.75,
  });
  const redSilk = physical({
    map: T.redBrocade.map,
    color: 0xffffff,
    roughness: 0.52,
    sheen: 0.75,
    sheenColor: new THREE.Color(0xf3b67a),
    sheenRoughness: 0.45,
    metalness: 0.0,
    envMapIntensity: 0.8,
  });
  const darkSilk = physical({
    map: T.blackBrocade.map,
    color: 0xb8b0a8,
    roughness: 0.6,
    sheen: 0.5,
    sheenColor: new THREE.Color(0x8b6b45),
    sheenRoughness: 0.55,
    envMapIntensity: 0.7,
  });

  const skin = physical({
    map: T.skin.map,
    bumpMap: T.skin.bumpMap,
    bumpScale: 0.008,
    color: 0xd1a184,
    roughness: 0.5,
    metalness: 0.0,
    clearcoat: 0.12,
    clearcoatRoughness: 0.55,
    sheen: 0.22,
    sheenColor: new THREE.Color(0xffc6a6),
    sheenRoughness: 0.6,
    envMapIntensity: 0.65,
  });
  const skinHead = skin.clone();
  skinHead.vertexColors = true;

  const hair = physical({
    map: T.hair.map,
    color: 0x28221d,
    roughness: 0.4,
    metalness: 0.0,
    clearcoat: 0.35,
    clearcoatRoughness: 0.32,
    sheen: 0.3,
    sheenColor: new THREE.Color(0x6c5b4a),
    sheenRoughness: 0.5,
    envMapIntensity: 0.85,
  });
  const hairGrey = hair.clone();
  hairGrey.color.set(0x514c45);
  const browHair = hair.clone();
  browHair.color.set(0x241c16);
  browHair.roughness = 0.52;

  const eyeWhite = physical({
    map: T.eyes.sclera,
    color: 0xffffff,
    roughness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    metalness: 0.0,
    envMapIntensity: 1.0,
  });
  const eyeIris = physical({
    map: T.eyes.iris,
    color: 0xffffff,
    roughness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    metalness: 0.0,
    emissive: 0x2a1608,
    emissiveIntensity: 0.35,
    envMapIntensity: 1.0,
    transparent: true,
    alphaTest: 0.01,
  });
  const eyeHighlight = standard({
    color: 0xffffff,
    roughness: 0.05,
    metalness: 0.0,
    emissive: 0xfff8e8,
    emissiveIntensity: 1.2,
  });
  const eyeDark = standard({ color: 0x0a0605, roughness: 0.25, metalness: 0.0 });

  const jade = physical({
    color: 0x4d9c80,
    roughness: 0.14,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    sheen: 0.35,
    sheenColor: new THREE.Color(0xcfeee0),
    sheenRoughness: 0.35,
    emissive: 0x0e3027,
    emissiveIntensity: 0.35,
    envMapIntensity: 1.25,
    ior: 1.66,
  });
  const jadeWhite = jade.clone();
  jadeWhite.color.set(0xd5d7bf);
  jadeWhite.emissive.set(0x2e2f25);
  const agate = physical({
    color: 0x9b1b17,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    metalness: 0.0,
    envMapIntensity: 1.15,
  });
  const pearl = physical({
    color: 0xf2e9d4,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    metalness: 0.0,
    sheen: 0.6,
    sheenColor: new THREE.Color(0xfff8e6),
    envMapIntensity: 1.2,
  });
  const threadGold = standard({
    color: 0xc9a04d,
    metalness: 0.75,
    roughness: 0.45,
    envMapIntensity: 1.1,
  });
  const threadRed = physical({
    color: 0x831813,
    roughness: 0.62,
    sheen: 0.55,
    sheenColor: new THREE.Color(0xe9a26f),
    sheenRoughness: 0.5,
    metalness: 0.0,
  });
  const leather = physical({
    color: 0x1e1511,
    roughness: 0.48,
    clearcoat: 0.25,
    clearcoatRoughness: 0.45,
    metalness: 0.0,
    sheen: 0.25,
    sheenColor: new THREE.Color(0x7a5138),
    sheenRoughness: 0.4,
  });
  const leatherRed = leather.clone();
  leatherRed.color.set(0x5b1712);

  // --- Aged toy plastics ------------------------------------------------------
  const plastic = (tex, opts = {}) =>
    physical({
      map: tex.map,
      roughnessMap: tex.roughnessMap,
      bumpMap: tex.bumpMap,
      bumpScale: 0.008,
      color: 0xffffff,
      roughness: 1.0,
      metalness: 0.0,
      clearcoat: 0.55,
      clearcoatRoughness: 0.36,
      envMapIntensity: 0.9,
      ...opts,
    });
  const plasticMats = {
    wool: plastic(P.wool, { clearcoat: 0.45, clearcoatRoughness: 0.42, roughness: 1.04 }),
    face: plastic(P.face, { clearcoat: 0.6, clearcoatRoughness: 0.3 }),
    blue: plastic(P.blue, { clearcoat: 0.7, clearcoatRoughness: 0.28 }),
    pink: plastic(P.pink, { clearcoat: 0.68, clearcoatRoughness: 0.3 }),
    red: plastic(P.red, { clearcoat: 0.68, clearcoatRoughness: 0.3 }),
    yellow: plastic(P.yellow, { clearcoat: 0.62, clearcoatRoughness: 0.34 }),
    green: plastic(P.green, { clearcoat: 0.66, clearcoatRoughness: 0.3 }),
    cream: plastic(P.cream, { clearcoat: 0.45, clearcoatRoughness: 0.5, roughness: 1.1 }),
    darkBlue: plastic(P.darkBlue, { clearcoat: 0.64, clearcoatRoughness: 0.34 }),
    rubber: plastic(P.rubber, { clearcoat: 0.12, clearcoatRoughness: 0.7, roughness: 1.15 }),
    horn: plastic(P.horn, { clearcoat: 0.5, clearcoatRoughness: 0.4 }),
    goldPlastic: plastic(P.goldPlastic, {
      metalness: 0.75,
      roughness: 0.75,
      clearcoat: 0.3,
      clearcoatRoughness: 0.4,
    }),
  };

  const chromeWorn = standard({
    color: 0xa9a59a,
    metalness: 0.92,
    roughness: 0.36,
    bumpMap: P.rubber.bumpMap,
    bumpScale: 0.015,
    envMapIntensity: 1.3,
  });
  const rust = standard({
    color: 0x7b3e20,
    metalness: 0.25,
    roughness: 0.86,
    envMapIntensity: 0.5,
  });
  const whiteEnamel = physical({
    color: 0x2b2623,
    roughness: 0.45,
    clearcoat: 0.4,
    clearcoatRoughness: 0.35,
  });

  return {
    gold,
    brightGold,
    antiqueGold,
    darkGold,
    redLacquer,
    blackLacquer,
    stoneDark,
    stoneWarm,
    bronze,
    bronzePolished,
    terracotta,
    blackBrocade,
    redBrocade,
    redBrocadeDark,
    silkWhite,
    redSilk,
    darkSilk,
    skin,
    skinHead,
    hair,
    hairGrey,
    browHair,
    eyeWhite,
    eyeIris,
    eyeHighlight,
    eyeDark,
    jade,
    jadeWhite,
    agate,
    pearl,
    threadGold,
    threadRed,
    leather,
    leatherRed,
    plastic: plasticMats,
    chromeWorn,
    rust,
    whiteEnamel,
    _stickers: stickers,
    _textures: T,
  };
}

/**
 * Build the image-based lighting environment and attach it to the scene.
 * Returns both the equirect source (used by the path tracer) and the
 * prefiltered PMREM texture (used by the real-time PBR pipeline).
 */
export function setupEnvironment(renderer, scene, textures) {
  const equirect = textures.env;
  equirect.mapping = THREE.EquirectangularReflectionMapping;
  equirect.colorSpace = THREE.SRGBColorSpace;
  equirect.needsUpdate = true;

  // The WebGL path tracer (film mode) needs an HDR-style DataTexture rather
  // than a DOM canvas. Build a linear-light float copy, bottom-up so that no
  // Y-flip is needed by its importance-sampling preprocess.
  const envData = (() => {
    const img = equirect.image;
    const w = img.width;
    const h = img.height;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const c = canvas.getContext('2d', { willReadFrequently: true });
    c.drawImage(img, 0, 0);
    const src = c.getImageData(0, 0, w, h).data;
    const data = new Float32Array(w * h * 4);
    const toLinear = (v) => {
      const x = v / 255;
      return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    };
    const gain = 1.35;
    for (let y = 0; y < h; y++) {
      const sy = h - 1 - y;
      for (let x = 0; x < w; x++) {
        const si = (sy * w + x) * 4;
        const di = (y * w + x) * 4;
        data[di] = toLinear(src[si]) * gain;
        data[di + 1] = toLinear(src[si + 1]) * gain;
        data[di + 2] = toLinear(src[si + 2]) * gain;
        data[di + 3] = 1;
      }
    }
    const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.FloatType);
    tex.name = 'dreamEnvEquirectData';
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.LinearSRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.generateMipmaps = false;
    tex.flipY = false;
    tex.needsUpdate = true;
    return tex;
  })();

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(equirect);
  const envMap = envRT.texture;
  envMap.name = 'dreamEnvPMREM';

  scene.environment = envMap;
  scene.environmentIntensity = 0.58;
  scene.background = new THREE.Color(0x040707);
  pmrem.dispose();

  return { equirect, envData, envMap, envRT };
}
