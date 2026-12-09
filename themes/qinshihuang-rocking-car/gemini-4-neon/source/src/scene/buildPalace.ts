import * as THREE from 'three';
import type { SceneTextureLibrary } from './textures';

export const DAIS_TOP_Y = 1.65;

export interface QinPalaceRig {
  root: THREE.Group;
  updateAtmosphere: (time: number, dreamcoreEnabled: boolean) => void;
}

/**
 * Builds an authentic Qin Dynasty Xianyang Palace interior (咸阳宫大殿)
 * with solemn obsidian-black, cinnabar-vermilion, carved grey-black stone,
 * patinated bronze tripods (青铜大鼎), multi-branch bronze palace lamps (连枝宫灯),
 * monumental black-and-gold lacquer imperial screen (玄漆金绘屏风), Qin Dou-Gong brackets,
 * hanging "秦" silk banners, volumetric dreamcore sunbeams (丁达尔光柱), and curling incense smoke!
 */
export function buildQinPalace(textures: SceneTextureLibrary): QinPalaceRig {
  const root = new THREE.Group();
  root.name = 'QinXianyangPalace';

  // --- Architectural PBR Materials ---
  const palaceFloorMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.palaceStoneMap,
    bumpMap: textures.palaceStoneBump,
    bumpScale: 0.015,
    roughnessMap: textures.palaceStoneRoughness,
    roughness: 0.36,
    metalness: 0.14,
  });

  const daisStoneMat = new THREE.MeshStandardMaterial({
    color: 0x3b3e45,
    bumpMap: textures.palaceStoneBump,
    bumpScale: 0.02,
    roughness: 0.72,
    metalness: 0.06,
  });

  const darkStoneTrimMat = new THREE.MeshStandardMaterial({
    color: 0x22252b,
    roughness: 0.64,
    metalness: 0.1,
  });

  const dragonRampMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.dragonRampMap,
    bumpMap: textures.dragonRampBump,
    bumpScale: 0.045,
    roughness: 0.62,
    metalness: 0.08,
  });

  const vermilionColMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.vermilionWoodMap,
    bumpMap: textures.vermilionWoodBump,
    bumpScale: 0.012,
    roughness: 0.36,
    metalness: 0.1,
  });

  const darkTimberMat = new THREE.MeshStandardMaterial({
    color: 0x1e1918,
    bumpMap: textures.vermilionWoodBump,
    bumpScale: 0.01,
    roughness: 0.76,
    metalness: 0.05,
  });

  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.bronzePatinaMap,
    bumpMap: textures.bronzePatinaBump,
    bumpScale: 0.025,
    roughness: 0.44,
    metalness: 0.82,
  });

  const goldAccentMat = new THREE.MeshStandardMaterial({
    color: 0xc99c45,
    roughness: 0.30,
    metalness: 0.88,
  });

  const carpetMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.carpetMap,
    roughness: 0.88,
    metalness: 0.04,
  });

  const lacquerScreenMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.imperialScreenMap,
    roughness: 0.28,
    metalness: 0.28,
  });

  const bannerMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.bannerMap,
    roughness: 0.82,
    metalness: 0.12,
    side: THREE.DoubleSide,
  });

  const flameMat = new THREE.MeshBasicMaterial({
    color: 0xffc864,
  });

  // =========================================================================
  // 1. GRAND HALL FLOOR & SURROUNDING WALLS / OPEN DREAMCORE CLERESTORY
  // =========================================================================
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(46, 52), palaceFloorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, 4);
  floor.receiveShadow = true;
  root.add(floor);

  // Subtle dark ambient occlusion strips along dais base and wall bases
  const aoRimMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadowMap,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  });

  // Back wall behind the throne dais (obsidian carved stone + glowing pale dreamcore side portals)
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(36, 15.5, 0.8),
    darkTimberMat,
  );
  backWall.position.set(0, 7.75, -10.5);
  backWall.receiveShadow = true;
  root.add(backWall);

  // Carved Qin wall frieze panels along back wall
  for (let i = -3; i <= 3; i++) {
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 6.2, 0.24),
      darkStoneTrimMat,
    );
    panel.position.set(i * 4.8, 4.4, -10.05);
    root.add(panel);
  }

  // Left & Right colonnade side walls with high dreamcore misty lattice windows (棂格高窗)
  const dreamWindowMat = new THREE.MeshBasicMaterial({
    color: 0xc8d9ce, // surreal pale Chinese dreamcore misty skylight
  });

  for (const side of [-1, 1] as const) {
    // Lower solid wall wainscot
    const lowWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 5.2, 42),
      darkStoneTrimMat,
    );
    lowWall.position.set(side * 14.5, 2.6, 5.0);
    root.add(lowWall);

    // Upper eaves wall
    const highWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 4.5, 42),
      darkTimberMat,
    );
    highWall.position.set(side * 14.5, 13.0, 5.0);
    root.add(highWall);

    // Glowing misty clerestory window openings between y = 5.2 and y = 10.75
    for (let wz = -6; wz <= 16; wz += 5.5) {
      const winGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 4.6), dreamWindowMat);
      winGlow.position.set(side * 14.0, 7.9, wz);
      winGlow.rotation.y = -side * (Math.PI / 2);
      root.add(winGlow);

      // Dark wooden Qin window lattice mullions
      for (let m = -1; m <= 1; m++) {
        const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.8, 0.14), darkTimberMat);
        vBar.position.set(side * 13.88, 7.9, wz + m * 1.05);
        root.add(vBar);
      }
      for (let h = -1; h <= 1; h++) {
        const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 3.8), darkTimberMat);
        hBar.position.set(side * 13.88, 7.9 + h * 1.45, wz);
        root.add(hBar);
      }
    }
  }

  // =========================================================================
  // 2. MONUMENTAL 3-TIER QIN THRONE DAIS (高台丹陛) & DRAGON RAMP (御路石)
  // =========================================================================
  const daisGroup = new THREE.Group();
  root.add(daisGroup);

  const tiers: Array<{ w: number; h: number; d: number; y: number; z: number }> = [
    { w: 11.4, h: 0.55, d: 8.8, y: 0.275, z: -0.4 },
    { w: 9.4, h: 0.55, d: 7.2, y: 0.825, z: -0.7 },
    { w: 7.6, h: 0.55, d: 5.8, y: 1.375, z: -0.95 }, // top sits exactly at y = 1.65!
  ];

  tiers.forEach((t, idx) => {
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(t.w, t.h, t.d),
      idx === 2 ? darkStoneTrimMat : daisStoneMat,
    );
    slab.position.set(0, t.y, t.z);
    slab.castShadow = true;
    slab.receiveShadow = true;
    daisGroup.add(slab);

    // Carved Qin bronze edge molding tucked cleanly beneath the stone top surface (zero Z-fighting!)
    const lip = new THREE.Mesh(
      new THREE.BoxGeometry(t.w + 0.16, 0.08, t.d + 0.16),
      bronzeMat,
    );
    lip.position.set(0, t.y + t.h * 0.5 - 0.075, t.z);
    daisGroup.add(lip);
  });

  // Grand Front Ceremonial Staircase (9 broad Qin stone steps climbing to y = 1.65)
  const stepCount = 9;
  for (let s = 0; s < stepCount; s++) {
    const sh = DAIS_TOP_Y / stepCount;
    const stepY = sh * (s + 0.5);
    const stepZ = 4.95 - s * 0.36;
    const stepMesh = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, sh, 0.42),
      daisStoneMat,
    );
    stepMesh.position.set(0, stepY, stepZ);
    stepMesh.receiveShadow = true;
    stepMesh.castShadow = true;
    daisGroup.add(stepMesh);
  }

  // Central Carved Qin Dragon-Cloud Imperial Ramp (丹陛御路石) splitting the staircase
  const rampLen = 3.65;
  const rampMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.22, rampLen),
    dragonRampMat,
  );
  rampMesh.position.set(0, DAIS_TOP_Y * 0.5 + 0.06, 3.52);
  rampMesh.rotation.x = Math.atan2(DAIS_TOP_Y, 3.25);
  rampMesh.receiveShadow = true;
  daisGroup.add(rampMesh);

  // Heavy Stone Balustrades & Bronze-Capped Posts (望柱) flanking the dais & stairs
  const postGeo = new THREE.BoxGeometry(0.24, 0.92, 0.24);
  const capGeo = new THREE.OctahedronGeometry(0.16, 1);

  const placeBalustradePost = (x: number, baseY: number, z: number) => {
    const post = new THREE.Mesh(postGeo, daisStoneMat);
    post.position.set(x, baseY + 0.46, z);
    post.castShadow = true;
    daisGroup.add(post);

    const cap = new THREE.Mesh(capGeo, bronzeMat);
    cap.position.set(x, baseY + 0.98, z);
    daisGroup.add(cap);
  };

  for (const side of [-1, 1] as const) {
    // Upper throne platform corner & side posts
    placeBalustradePost(side * 3.65, DAIS_TOP_Y, 1.82);
    placeBalustradePost(side * 3.65, DAIS_TOP_Y, -0.8);
    placeBalustradePost(side * 3.65, DAIS_TOP_Y, -3.5);
    // Staircase base posts
    placeBalustradePost(side * 2.72, 0, 5.1);
    placeBalustradePost(side * 2.72, 0.85, 3.4);

    // Side rails on upper platform
    const sideRail = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.14, 5.35),
      darkStoneTrimMat,
    );
    sideRail.position.set(side * 3.65, DAIS_TOP_Y + 0.64, -0.85);
    daisGroup.add(sideRail);
  }

  // Grand Imperial Obsidian-and-Crimson Carpet leading down the hall & crowning the dais
  const daisCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 4.4),
    carpetMat,
  );
  daisCarpet.rotation.x = -Math.PI / 2;
  daisCarpet.position.set(0, DAIS_TOP_Y + 0.015, -0.25);
  daisCarpet.receiveShadow = true;
  daisGroup.add(daisCarpet);

  const hallCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 16.0),
    carpetMat,
  );
  hallCarpet.rotation.x = -Math.PI / 2;
  hallCarpet.position.set(0, 0.018, 13.0);
  hallCarpet.receiveShadow = true;
  root.add(hallCarpet);

  // =========================================================================
  // 3. MONUMENTAL QIN BLACK-LACQUER & GOLD IMPERIAL FOLDING SCREEN (斧扆屏风)
  // =========================================================================
  const screenGroup = new THREE.Group();
  screenGroup.position.set(0, DAIS_TOP_Y, -2.55);
  root.add(screenGroup);

  // 5-panel slightly folded lacquer imperial screen framing the kiddie ride with continuous panoramic UVs!
  const panelSpecs = [
    { x: -2.42, z: 0.44, rotY: 0.42, w: 1.05, h: 3.35, u0: 0.0, u1: 0.18 },
    { x: -1.42, z: 0.12, rotY: 0.18, w: 1.15, h: 3.65, u0: 0.18, u1: 0.37 },
    { x: 0.0, z: 0.0, rotY: 0.0, w: 1.75, h: 4.05, u0: 0.37, u1: 0.63 },
    { x: 1.42, z: 0.12, rotY: -0.18, w: 1.15, h: 3.65, u0: 0.63, u1: 0.82 },
    { x: 2.42, z: 0.44, rotY: -0.42, w: 1.05, h: 3.35, u0: 0.82, u1: 1.0 },
  ];

  panelSpecs.forEach((p) => {
    const pGroup = new THREE.Group();
    pGroup.position.set(p.x, p.h * 0.5 + 0.18, p.z);
    pGroup.rotation.y = p.rotY;

    // Carved dark sandalwood outer frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(p.w + 0.14, p.h + 0.18, 0.12),
      darkTimberMat,
    );
    frame.castShadow = true;
    frame.receiveShadow = true;
    pGroup.add(frame);

    // Gold lacquer painted artwork face with sliced panoramic UVs so mountain & script span seamlessly
    const artGeo = new THREE.PlaneGeometry(p.w, p.h);
    const uvAttr = artGeo.attributes.uv;
    for (let i = 0; i < uvAttr.count; i++) {
      const u = uvAttr.getX(i);
      uvAttr.setX(i, p.u0 + u * (p.u1 - p.u0));
    }
    uvAttr.needsUpdate = true;
    const art = new THREE.Mesh(artGeo, lacquerScreenMat);
    art.position.z = 0.064;
    pGroup.add(art);

    // Gold corner brackets & carved screen feet
    const foot = new THREE.Mesh(
      new THREE.BoxGeometry(p.w + 0.20, 0.20, 0.34),
      bronzeMat,
    );
    foot.position.y = -p.h * 0.5 - 0.09;
    pGroup.add(foot);

    const crest = new THREE.Mesh(
      new THREE.BoxGeometry(p.w + 0.18, 0.12, 0.16),
      goldAccentMat,
    );
    crest.position.y = p.h * 0.5 + 0.10;
    pGroup.add(crest);

    screenGroup.add(pGroup);
  });

  // =========================================================================
  // 4. COLONNADE OF TOWERING QIN VERMILION PILLARS, DOU-GONG (斗拱) & BEAMS
  // =========================================================================
  const buildQinColumn = (x: number, z: number) => {
    const colGroup = new THREE.Group();
    colGroup.position.set(x, 0, z);

    // Contact shadow grounding
    const colShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), aoRimMat);
    colShadow.rotation.x = -Math.PI / 2;
    colShadow.position.y = 0.014;
    colGroup.add(colShadow);

    // Tiered carved Qin stone plinth (柱础)
    const plinthLow = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.34, 1.48), daisStoneMat);
    plinthLow.position.y = 0.17;
    plinthLow.receiveShadow = true;
    colGroup.add(plinthLow);

    const plinthMid = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.32, 16), bronzeMat);
    plinthMid.position.y = 0.48;
    colGroup.add(plinthMid);

    // Massive vermilion lacquer timber shaft
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.52, 10.6, 22),
      vermilionColMat,
    );
    shaft.position.y = 5.9;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    colGroup.add(shaft);

    // Ornamental antique bronze structural collar bands around the shaft
    for (const by of [1.2, 5.2, 9.6]) {
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(0.495, 0.036, 8, 24),
        bronzeMat,
      );
      band.rotation.x = Math.PI / 2;
      band.position.y = by;
      colGroup.add(band);
    }

    // Authentic multi-tiered Qin Dou-Gong bracket set (栌斗 + 华拱)
    const luDou = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.34, 1.22), darkTimberMat);
    luDou.position.y = 11.32;
    colGroup.add(luDou);

    const gongCrossA = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.28, 0.52), vermilionColMat);
    gongCrossA.position.y = 11.66;
    colGroup.add(gongCrossA);

    const gongCrossB = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.28, 2.1), vermilionColMat);
    gongCrossB.position.y = 11.66;
    colGroup.add(gongCrossB);

    const topCap = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.36, 2.45), darkTimberMat);
    topCap.position.y = 12.0;
    colGroup.add(topCap);

    root.add(colGroup);
  };

  const colZPositions = [-7.8, -1.8, 4.4, 10.6, 16.8];
  for (const cz of colZPositions) {
    buildQinColumn(-8.4, cz);
    buildQinColumn(8.4, cz);
  }

  // Heavy coffered palace crossbeams & ceiling rafters spanning above
  for (const bz of colZPositions) {
    const mainBeam = new THREE.Mesh(
      new THREE.BoxGeometry(26, 0.72, 0.78),
      darkTimberMat,
    );
    mainBeam.position.set(0, 12.55, bz);
    root.add(mainBeam);

    // Gold-painted Qin beam tie underside stripe
    const goldTie = new THREE.Mesh(
      new THREE.BoxGeometry(17, 0.14, 0.84),
      goldAccentMat,
    );
    goldTie.position.set(0, 12.22, bz);
    root.add(goldTie);
  }

  // Longitudinal purlins & dark vaulted coffered ceiling
  for (const bx of [-8.4, -4.2, 0, 4.2, 8.4]) {
    const purlin = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 34), darkTimberMat);
    purlin.position.set(bx, 13.25, 4.5);
    root.add(purlin);
  }
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(32, 38),
    new THREE.MeshStandardMaterial({ color: 0x0e0d11, roughness: 0.92 }),
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 13.75, 4.5);
  root.add(ceiling);

  // =========================================================================
  // 5. HANGING OBSIDIAN "秦" IMPERIAL BANNERS (玄鸟秦旗)
  // =========================================================================
  const banners: THREE.Mesh[] = [];
  const bannerGeo = new THREE.PlaneGeometry(1.35, 3.6, 6, 16);
  for (const side of [-1, 1] as const) {
    for (const bz of [-4.8, 1.4, 7.6]) {
      const bar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 1.65, 10),
        bronzeMat,
      );
      bar.rotation.z = Math.PI / 2;
      bar.position.set(side * 6.85, 10.6, bz);
      root.add(bar);

      const banner = new THREE.Mesh(bannerGeo, bannerMat);
      banner.position.set(side * 6.85, 8.75, bz);
      banner.rotation.y = -side * 0.25;
      root.add(banner);
      banners.push(banner);
    }
  }

  // =========================================================================
  // 6. QIN RITUAL BRONZE TRIPOD CAULDRONS (青铜大鼎) & INCENSE SMOKE
  // =========================================================================
  const smokeSprites: Array<{
    sprite: THREE.Sprite;
    originX: number;
    originY: number;
    originZ: number;
    phase: number;
    speed: number;
  }> = [];

  const buildBronzeDing = (x: number, baseY: number, z: number) => {
    const ding = new THREE.Group();
    ding.position.set(x, baseY, z);

    // Contact shadow
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), aoRimMat);
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.018;
    ding.add(sh);

    // 3 sturdy bronze tripod legs (三足鼎立)
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.072, 0.68, 12),
        bronzeMat,
      );
      leg.position.set(Math.cos(a) * 0.34, 0.34, Math.sin(a) * 0.34);
      leg.castShadow = true;
      ding.add(leg);
    }

    // Deep sculpted bronze cauldron belly (LatheGeometry)
    const bowlProfile = [
      new THREE.Vector2(0.0, 0.42),
      new THREE.Vector2(0.42, 0.48),
      new THREE.Vector2(0.56, 0.78),
      new THREE.Vector2(0.53, 1.12),
      new THREE.Vector2(0.60, 1.20),
      new THREE.Vector2(0.48, 1.20),
      new THREE.Vector2(0.44, 0.96),
      new THREE.Vector2(0.0, 0.92),
    ];
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlProfile, 28), bronzeMat);
    bowl.castShadow = true;
    bowl.receiveShadow = true;
    ding.add(bowl);

    // Twin upright rectangular bronze loop ears (双立耳)
    for (const side of [-1, 1] as const) {
      const ear = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.036, 8, 16),
        bronzeMat,
      );
      ear.position.set(side * 0.48, 1.32, 0);
      ding.add(ear);
    }

    // Glowing red-amber incense ember bed inside the cauldron
    const ember = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 18),
      new THREE.MeshBasicMaterial({ color: 0xb83c18 }),
    );
    ember.rotation.x = -Math.PI / 2;
    ember.position.y = 1.08;
    ding.add(ember);

    root.add(ding);

    // Curling incense smoke wisps rising slowly into the dreamcore light beams
    for (let s = 0; s < 6; s++) {
      const spMat = new THREE.SpriteMaterial({
        map: textures.smokeWispMap,
        transparent: true,
        opacity: 0.25,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(spMat);
      sp.position.set(x, baseY + 1.35 + s * 0.55, z);
      sp.scale.setScalar(0.9 + s * 0.28);
      root.add(sp);
      smokeSprites.push({
        sprite: sp,
        originX: x,
        originY: baseY + 1.28,
        originZ: z,
        phase: s / 6 + (x > 0 ? 0.33 : 0),
        speed: 0.14 + (s % 3) * 0.02,
      });
    }
  };

  buildBronzeDing(-3.15, 0, 5.9);
  buildBronzeDing(3.15, 0, 5.9);

  // =========================================================================
  // 7. TALL BRONZE MULTI-BRANCH PALACE LAMPS (青铜连枝宫灯) & HALBERD RACKS
  // =========================================================================
  const lampFlames: THREE.Mesh[] = [];
  const buildBronzeLamp = (x: number, baseY: number, z: number) => {
    const lamp = new THREE.Group();
    lamp.position.set(x, baseY, z);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 0.24, 16), bronzeMat);
    base.position.y = 0.12;
    lamp.add(base);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.068, 2.25, 14), bronzeMat);
    stem.position.y = 1.25;
    stem.castShadow = true;
    lamp.add(stem);

    // 3 curved bronze branches holding shallow oil dishes + warm flames
    for (let b = 0; b < 3; b++) {
      const ang = (b / 3) * Math.PI * 2;
      const bx = Math.cos(ang) * 0.34;
      const bz = Math.sin(ang) * 0.34;
      const by = 1.85 + (b === 0 ? 0.35 : 0);

      const branchCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, by - 0.25, 0),
        new THREE.Vector3(bx * 0.65, by - 0.18, bz * 0.65),
        new THREE.Vector3(bx, by, bz),
      ]);
      const branch = new THREE.Mesh(
        new THREE.TubeGeometry(branchCurve, 12, 0.02, 7, false),
        bronzeMat,
      );
      lamp.add(branch);

      const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.06, 0.045, 14), bronzeMat);
      dish.position.set(bx, by + 0.02, bz);
      lamp.add(dish);

      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.12, 10), flameMat);
      flame.position.set(bx, by + 0.10, bz);
      lamp.add(flame);
      lampFlames.push(flame);

      // Soft warm amber dreamcore candle halo sprite
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: textures.smokeWispMap,
          color: 0xffb654,
          transparent: true,
          opacity: 0.48,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      halo.position.set(bx, by + 0.12, bz);
      halo.scale.set(0.42, 0.42, 1);
      lamp.add(halo);
    }

    root.add(lamp);
  };

  buildBronzeLamp(-3.1, DAIS_TOP_Y, -1.65);
  buildBronzeLamp(3.1, DAIS_TOP_Y, -1.65);
  buildBronzeLamp(-5.4, 0, 2.8);
  buildBronzeLamp(5.4, 0, 2.8);

  // Ceremonial Qin Bronze Halberds (青铜长戟) flanking the imperial screen
  for (const side of [-1, 1] as const) {
    for (let h = 0; h < 2; h++) {
      const halberd = new THREE.Group();
      halberd.position.set(side * (3.1 + h * 0.32), DAIS_TOP_Y, -2.55 + h * 0.25);
      halberd.rotation.z = side * 0.08;
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.026, 3.4, 10),
        darkTimberMat,
      );
      pole.position.y = 1.7;
      halberd.add(pole);

      const spearTip = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.38, 4), bronzeMat);
      spearTip.position.y = 3.55;
      halberd.add(spearTip);

      const crossBlade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 0.016), bronzeMat);
      crossBlade.position.set(-side * 0.12, 3.24, 0);
      crossBlade.rotation.z = side * 0.18;
      halberd.add(crossBlade);
      root.add(halberd);
    }
  }

  // =========================================================================
  // 8. CHINESE DREAMCORE VOLUMETRIC SUNBEAMS (丁达尔光柱) & FLOATING DUST MOTES
  // =========================================================================
  const sunbeamUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0.16 },
    uColor: { value: new THREE.Color(0xcce2d4) },
  };

  const sunbeamMat = new THREE.ShaderMaterial({
    uniforms: sunbeamUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(abs(dot(vNormal, vViewDir)), 1.65);
        float verticalFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
        float shimmer = 0.85 + 0.15 * sin(vUv.x * 18.0 + uTime * 0.45);
        float alpha = fresnel * verticalFade * shimmer * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });

  const beamGeo = new THREE.CylinderGeometry(1.1, 2.8, 16.5, 20, 1, true);
  const beamConfigs: Array<[number, number, number, number]> = [
    [-4.8, 6.8, -0.5, -0.48],
    [-2.4, 7.2, 4.2, -0.44],
    [1.8, 7.0, 1.5, -0.46],
    [4.6, 6.8, 7.2, -0.42],
  ];
  for (const [bx, by, bz, rz] of beamConfigs) {
    const beam = new THREE.Mesh(beamGeo, sunbeamMat);
    beam.position.set(bx, by, bz);
    beam.rotation.z = rz;
    beam.rotation.x = 0.14;
    root.add(beam);
  }

  // Floating nostalgic golden-jade palace dust motes (Points)
  const dustCount = 260;
  const dustPositions = new Float32Array(dustCount * 3);
  const dustSeeds = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    // Deterministic spread across the central throne vista
    const t1 = Math.sin(i * 12.9898) * 43758.5453;
    const t2 = Math.sin(i * 78.233) * 43758.5453;
    const t3 = Math.sin(i * 39.425) * 43758.5453;
    const r1 = t1 - Math.floor(t1);
    const r2 = t2 - Math.floor(t2);
    const r3 = t3 - Math.floor(t3);
    dustPositions[i * 3] = (r1 - 0.5) * 18;
    dustPositions[i * 3 + 1] = 0.6 + r2 * 9.5;
    dustPositions[i * 3 + 2] = -4.5 + r3 * 16;
    dustSeeds[i] = r1 * Math.PI * 2;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xf0e4c6,
    map: textures.smokeWispMap,
    size: 0.16,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  root.add(dustPoints);

  const updateAtmosphere: QinPalaceRig['updateAtmosphere'] = (time, dreamcoreEnabled) => {
    sunbeamUniforms.uTime.value = time;
    sunbeamUniforms.uOpacity.value = dreamcoreEnabled ? 0.155 : 0.065;
    sunbeamUniforms.uColor.value.setHex(dreamcoreEnabled ? 0xc2dfd2 : 0xffe4b8);
    dustMat.opacity = dreamcoreEnabled ? 0.52 : 0.22;

    // Gentle breeze sway on hanging Qin banners
    banners.forEach((b, idx) => {
      b.rotation.x = Math.sin(time * 0.9 + idx * 1.1) * 0.045;
    });

    // Subtle organic candle flicker on palace bronze lamps
    lampFlames.forEach((fl, idx) => {
      const f = 0.88 + 0.22 * Math.sin(time * 9.2 + idx * 2.3) + 0.08 * Math.sin(time * 17.5 + idx);
      fl.scale.set(1, f, 1);
    });

    // Slowly rising curling incense smoke from the twin bronze Ding cauldrons
    smokeSprites.forEach((s) => {
      const cycle = (s.phase + time * s.speed) % 1;
      s.sprite.position.set(
        s.originX + Math.sin(time * 0.8 + s.phase * 12) * (0.12 + cycle * 0.42),
        s.originY + cycle * 3.8,
        s.originZ + Math.cos(time * 0.6 + s.phase * 10) * (0.08 + cycle * 0.25),
      );
      const scale = 0.55 + cycle * 1.95;
      s.sprite.scale.set(scale, scale * 1.15, 1);
      const fade = Math.sin(cycle * Math.PI);
      (s.sprite.material as THREE.SpriteMaterial).opacity = fade * (dreamcoreEnabled ? 0.26 : 0.14);
    });

    // Gentle upward drift on palace dust motes
    const posAttr = dustGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < dustCount; i++) {
      let y = posAttr.getY(i) + 0.004;
      if (y > 10.2) y = 0.6;
      const x = posAttr.getX(i) + Math.sin(time * 0.5 + dustSeeds[i]) * 0.0018;
      posAttr.setXYZ(i, x, y, posAttr.getZ(i));
    }
    posAttr.needsUpdate = true;
  };

  return {
    root,
    updateAtmosphere,
  };
}
