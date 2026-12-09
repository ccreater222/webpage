/**
 * Shared PBR materials. All textures are procedural (see textures.js).
 */

import * as THREE from 'three';
import * as TEX from './textures.js';

function plastic(hex, opts = {}) {
  return new THREE.MeshPhysicalMaterial({
    map: TEX.plasticTextures(hex, opts),
    color: 0xffffff,
    roughness: 0.44,
    roughnessMap: TEX.plasticRoughness(512, opts.seed || 7),
    metalness: 0.0,
    clearcoat: 0.5,
    clearcoatRoughness: 0.4,
    sheen: 0.25,
    sheenColor: new THREE.Color(0xfff0cc),
  });
}

export function makeMaterials() {
  return {
    floor: new THREE.MeshStandardMaterial({
      map: TEX.stoneFloorTextures(),
      roughnessMap: TEX.stoneRoughness(),
      roughness: 1.0,
      metalness: 0.08,
      color: 0xffffff,
      envMapIntensity: 0.7,
    }),
    stone: new THREE.MeshStandardMaterial({ color: 0x2c2924, roughness: 0.82, metalness: 0.03 }),
    stoneDark: new THREE.MeshStandardMaterial({ color: 0x17161a, roughness: 0.9 }),
    lacquer: new THREE.MeshPhysicalMaterial({
      map: TEX.lacquerTextures(),
      roughnessMap: TEX.lacquerRoughness(),
      roughness: 1.0,
      metalness: 0.05,
      clearcoat: 0.8,
      clearcoatRoughness: 0.25,
    }),
    gold: new THREE.MeshStandardMaterial({ color: 0xc9a24a, roughness: 0.3, metalness: 1.0 }),
    goldDim: new THREE.MeshStandardMaterial({ color: 0x8a6a2f, roughness: 0.48, metalness: 1.0 }),
    bronze: new THREE.MeshStandardMaterial({
      map: TEX.bronzeTextures(), color: 0xffffff, roughness: 0.44, metalness: 0.85,
    }),
    bronzeDark: new THREE.MeshStandardMaterial({ color: 0x4a3a22, roughness: 0.55, metalness: 0.8 }),
    jade: new THREE.MeshPhysicalMaterial({
      color: 0x9fcbb0, roughness: 0.16, metalness: 0.0,
      clearcoat: 1, clearcoatRoughness: 0.06, thickness: 0.6,
      sheen: 0.4, sheenColor: new THREE.Color(0xdfffe8),
    }),
    jadeDark: new THREE.MeshPhysicalMaterial({
      color: 0x5f8f74, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08,
    }),
    silk: new THREE.MeshPhysicalMaterial({
      map: TEX.brocadeTexture(), color: 0xffffff, roughness: 0.62, metalness: 0.16,
      sheen: 1.0, sheenColor: new THREE.Color(0xb2181c), sheenRoughness: 0.5,
      clearcoat: 0.12, clearcoatRoughness: 0.65,
    }),
    silkPlain: new THREE.MeshPhysicalMaterial({
      color: 0x1a1114, roughness: 0.7, metalness: 0.06,
      sheen: 1.0, sheenColor: new THREE.Color(0x8e1b1b), sheenRoughness: 0.45,
    }),
    silkRed: new THREE.MeshPhysicalMaterial({
      color: 0x7d1416, roughness: 0.58, metalness: 0.08,
      sheen: 1.0, sheenColor: new THREE.Color(0xff5a4a), sheenRoughness: 0.4,
    }),
    trim: new THREE.MeshStandardMaterial({
      map: TEX.goldTrimTexture(), color: 0xffffff, roughness: 0.32, metalness: 0.95,
      emissive: 0x1a1002, emissiveIntensity: 0.35,
    }),
    skin: new THREE.MeshPhysicalMaterial({
      map: TEX.skinTexture(), color: 0xffffff, roughness: 0.46, metalness: 0.0,
      clearcoat: 0.32, clearcoatRoughness: 0.38,
      sheen: 0.3, sheenColor: new THREE.Color(0xffb9a0), sheenRoughness: 0.75,
      emissive: 0x2a0f0a, emissiveIntensity: 0.16,
    }),
    skinDark: new THREE.MeshPhysicalMaterial({
      color: 0x8e5d45, roughness: 0.55, clearcoat: 0.2,
    }),
    lip: new THREE.MeshPhysicalMaterial({
      color: 0x6d3a34, roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.2,
    }),
    hair: new THREE.MeshStandardMaterial({ color: 0x0c0a0c, roughness: 0.38, metalness: 0.25 }),
    eyeWhite: new THREE.MeshPhysicalMaterial({
      color: 0xe8e2d8, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.03,
    }),
    iris: new THREE.MeshStandardMaterial({ color: 0x2a1a12, roughness: 0.18, metalness: 0.2 }),
    pupil: new THREE.MeshBasicMaterial({ color: 0x030303 }),
    beard: new THREE.MeshStandardMaterial({
      color: 0x0a0909, roughness: 0.55, metalness: 0.05, side: THREE.DoubleSide,
    }),
    brow: new THREE.MeshStandardMaterial({ color: 0x0b0a0a, roughness: 0.6, side: THREE.DoubleSide }),
    wall: new THREE.MeshStandardMaterial({
      map: TEX.wallTexture(), color: 0xffffff, roughness: 0.95, metalness: 0.0,
    }),
    roof: new THREE.MeshStandardMaterial({
      map: TEX.roofTileTexture(), color: 0xffffff, roughness: 0.55, metalness: 0.12,
      side: THREE.DoubleSide,
    }),
    dougong: new THREE.MeshStandardMaterial({
      map: TEX.dougongTexture(), color: 0xffffff, roughness: 0.6, metalness: 0.15,
    }),
    dragon: new THREE.MeshStandardMaterial({
      map: TEX.dragonRoundelTexture(), transparent: true, color: 0xffffff,
      roughness: 0.35, metalness: 0.9, emissive: 0x120c02, emissiveIntensity: 0.5,
      depthWrite: false, side: THREE.DoubleSide,
    }),
    bulb: new THREE.MeshBasicMaterial({ toneMapped: true }),
    sheep: plastic('#f7f3e4', { wear: 0.65, dust: 0.55, yellowing: 0.42, seed: 11 }),
    sheepBlue: plastic('#2f8fd8', { wear: 0.7, dust: 0.5, yellowing: 0.3, seed: 12 }),
    sheepRed: plastic('#d8323c', { wear: 0.8, dust: 0.6, yellowing: 0.3, seed: 13 }),
    sheepYellow: plastic('#e8c437', { wear: 0.8, dust: 0.6, yellowing: 0.45, seed: 14 }),
    sheepGreen: plastic('#3fae6a', { wear: 0.8, dust: 0.6, yellowing: 0.3, seed: 15 }),
    sheepBrown: plastic('#6b4a32', { wear: 0.85, dust: 0.7, yellowing: 0.4, seed: 16 }),
    sheepDark: plastic('#3a3a46', { wear: 0.6, dust: 0.5, yellowing: 0.2, seed: 17 }),
    metalDark: new THREE.MeshStandardMaterial({ color: 0x2a2a2e, roughness: 0.45, metalness: 0.9 }),
    metalChrome: new THREE.MeshStandardMaterial({ color: 0xbfc4cc, roughness: 0.18, metalness: 1.0 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.92 }),
    coinSlot: new THREE.MeshStandardMaterial({ color: 0x2a2724, roughness: 0.5, metalness: 0.6 }),
    sticker: new THREE.MeshStandardMaterial({
      map: TEX.marqueeTexture(), roughness: 0.5, metalness: 0.05,
    }),
    sheepFace: new THREE.MeshStandardMaterial({
      map: TEX.sheepFaceTexture(), roughness: 0.45, metalness: 0.0,
    }),
    flame: new THREE.MeshBasicMaterial({
      color: 0xffb066, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }),
    lanternPaper: new THREE.MeshPhysicalMaterial({
      color: 0xd8262a, roughness: 0.75, metalness: 0.0,
      transmission: 0.3, thickness: 0.4, emissive: 0xff2a18, emissiveIntensity: 0.55,
      side: THREE.DoubleSide,
    }),
    lanternSilk: new THREE.MeshPhysicalMaterial({
      color: 0xb8201e, roughness: 0.8, sheen: 0.6, sheenColor: new THREE.Color(0xff6a4a),
    }),
    lanternTassel: new THREE.MeshStandardMaterial({
      color: 0xc9a24a, roughness: 0.4, metalness: 0.85,
    }),
    ash: new THREE.MeshStandardMaterial({ color: 0x1a1714, roughness: 1 }),
  };
}
