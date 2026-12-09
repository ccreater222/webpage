import * as THREE from 'three';
import type { SceneTextureLibrary } from './textures';

export interface EmperorRig {
  root: THREE.Group;
  torsoPivot: THREE.Group;
  headPivot: THREE.Group;
  tasselFrontPivot: THREE.Group;
  tasselBackPivot: THREE.Group;
  pendantPivot: THREE.Group;
  /** Updates torso 前仰后合, head bob, 12-strand crown bead pendulums, and hand-to-steering-wheel IK */
  updatePose: (params: {
    torsoPitch: number;
    torsoRoll: number;
    headPitch: number;
    tasselFront: number;
    tasselBack: number;
    pendantSwing: number;
    steeringAngle: number;
    leftGripInRocker: THREE.Vector3;
    rightGripInRocker: THREE.Vector3;
  }) => void;
}

/**
 * Anatomically sculpted non-geometric human head for Emperor Qin Shi Huang (秦始皇).
 * Deforms a high-resolution (56x48) UV sphere using smooth Gaussian/signed anatomical fields:
 * cranial vault, stern brow ridge (眉弓), recessed orbital sockets, high bridged nose with
 * alae & nostrils, prominent cheekbones (颧骨), hollow cheeks, philtrum, sculpted full lips,
 * strong square imperial jaw & chin, and smooth anatomical transition to the neck.
 * UV convention: u=0.5 faces +Z (front of face), matching createEmperorSkinTextures.
 */
function createSculptedEmperorHeadGeometry(): THREE.BufferGeometry {
  const segW = 40;
  const segH = 32;
  // Rotate sphere so u=0.5 faces +Z (default SphereGeometry has u=0.5 facing +X when phiStart=0)
  const geo = new THREE.SphereGeometry(0.118, segW, segH, -Math.PI / 2, Math.PI * 2, 0, Math.PI);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  const gauss = (val: number, center: number, width: number) =>
    Math.exp(-Math.pow((val - center) / width, 2));

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // Normalize onto unit sphere directions (front is +Z, up is +Y, right is +X)
    const r = v.length() || 1;
    const ux = v.x / r;
    const uy = v.y / r;
    const uz = v.z / r;

    // 1. Cranial proportions: tall dignified head, slightly narrower temples, fuller occiput
    let x = v.x * 0.90;
    let y = v.y * 1.18;
    let z = v.z * 1.04;

    const frontMask = Math.max(0, uz);
    const absX = Math.abs(ux);

    // Narrow lower jaw slightly into a commanding squared imperial jawline
    if (uy < 0) {
      const lowerT = -uy;
      // Square off jaw angles around |ux| ~ 0.55, uy ~ -0.58
      const jawCorner = gauss(absX, 0.54, 0.22) * gauss(uy, -0.52, 0.24) * Math.max(0, uz + 0.35);
      x *= 1 - lowerT * 0.16;
      x += Math.sign(ux) * jawCorner * 0.015;
      z += jawCorner * 0.008;
    }

    // Elongated dignified chin & slightly recessed mentolabial fold beneath lower lip
    const chin = gauss(ux, 0, 0.24) * gauss(uy, -0.78, 0.17) * frontMask;
    y -= chin * 0.017;
    z += chin * 0.022;

    const underLipDip = gauss(ux, 0, 0.22) * gauss(uy, -0.56, 0.08) * frontMask;
    z -= underLipDip * 0.009;

    // 2. Forehead & authoritative brow ridge (眉弓)
    const forehead = gauss(ux, 0, 0.48) * gauss(uy, 0.42, 0.25) * frontMask;
    z += forehead * 0.009;

    const browRidge = gauss(absX, 0.22, 0.24) * gauss(uy, 0.19, 0.075) * frontMask;
    z += browRidge * 0.015;

    // 3. Recessed orbital eye sockets (deep-set piercing gaze)
    const eyeSocket = gauss(absX, 0.28, 0.13) * gauss(uy, 0.04, 0.095) * frontMask;
    z -= eyeSocket * 0.019;

    // Subtle lower-lid bag & cheekbone (颧骨)
    const zygoma = gauss(absX, 0.48, 0.18) * gauss(uy, -0.10, 0.13) * Math.max(0, uz + 0.12);
    x += Math.sign(ux) * zygoma * 0.013;
    z += zygoma * 0.014;

    // Subtle cheek hollow beneath zygomatic arch (distinguished middle-aged face)
    const cheekHollow = gauss(absX, 0.46, 0.15) * gauss(uy, -0.34, 0.15) * Math.max(0, uz + 0.1);
    x -= Math.sign(ux) * cheekHollow * 0.009;

    // 4. Anatomically sculpted Nose: bridge, tip, alae (nostril wings), and subtle nostril indents
    const noseBridge = gauss(ux, 0, 0.095) * gauss(uy, -0.02, 0.15) * frontMask;
    const noseTip = gauss(ux, 0, 0.105) * gauss(uy, -0.19, 0.085) * frontMask;
    const noseWing = gauss(absX, 0.135, 0.06) * gauss(uy, -0.22, 0.06) * frontMask;
    const nostrilIndent = gauss(absX, 0.085, 0.036) * gauss(uy, -0.26, 0.035) * frontMask;

    z += noseBridge * 0.024 + noseTip * 0.033 + noseWing * 0.013 - nostrilIndent * 0.009;
    y -= noseTip * 0.006;

    // Philtrum groove between nose & upper lip
    const philtrum = gauss(ux, 0, 0.045) * gauss(uy, -0.32, 0.055) * frontMask;
    z -= philtrum * 0.005;

    // 5. Sculpted Upper & Lower Lips with stern imperial crease
    const mouthWidth = gauss(ux, 0, 0.23);
    const upperLip = mouthWidth * gauss(uy, -0.39, 0.045) * frontMask;
    const lowerLip = mouthWidth * gauss(uy, -0.47, 0.05) * frontMask;
    const mouthCrease = mouthWidth * gauss(uy, -0.43, 0.022) * frontMask;
    const mouthCorner = gauss(absX, 0.24, 0.055) * gauss(uy, -0.44, 0.04) * frontMask;

    z += upperLip * 0.014 + lowerLip * 0.015 - mouthCrease * 0.010 - mouthCorner * 0.006;

    // 6. Nasolabial fold ridge
    const nasoRidge =
      gauss(absX - (0.14 + Math.max(0, -uy - 0.18) * 0.35), 0, 0.055) *
      gauss(uy, -0.31, 0.14) *
      frontMask;
    z += nasoRidge * 0.005;

    // 7. Smooth narrowing at skull base into neck
    if (uy < -0.82) {
      const neckT = (-uy - 0.82) / 0.18;
      x *= 1 - neckT * 0.2;
      z *= 1 - neckT * 0.2;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted anatomical human ear (helix rim, concha hollow, ear lobule)
 */
function createSculptedEar(side: 1 | -1, skinMat: THREE.Material): THREE.Group {
  const ear = new THREE.Group();
  // Outer helix curve
  const helixCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.012, 0.008),
    new THREE.Vector3(side * 0.008, 0.032, 0.002),
    new THREE.Vector3(side * 0.014, 0.024, -0.016),
    new THREE.Vector3(side * 0.012, -0.006, -0.018),
    new THREE.Vector3(side * 0.006, -0.028, -0.006),
    new THREE.Vector3(0, -0.026, 0.006),
  ]);
  const helix = new THREE.Mesh(
    new THREE.TubeGeometry(helixCurve, 18, 0.0065, 8, false),
    skinMat,
  );
  ear.add(helix);

  // Inner ear cup (pinna / concha)
  const pinna = new THREE.Mesh(new THREE.SphereGeometry(0.024, 14, 12), skinMat);
  pinna.scale.set(0.35, 1.15, 0.72);
  pinna.position.set(side * 0.005, 0.0, -0.006);
  ear.add(pinna);

  // Imperial thick auspicious earlobe (耳垂)
  const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 10), skinMat);
  lobe.scale.set(0.65, 1.15, 0.85);
  lobe.position.set(side * 0.005, -0.028, -0.002);
  ear.add(lobe);

  return ear;
}

/**
 * Sculpted 5-fingered imperial hand curled naturally around the kiddie ride steering wheel
 */
function createSculptedHand(side: 1 | -1, skinMat: THREE.Material): THREE.Group {
  const hand = new THREE.Group();
  // Palm
  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.078, 0.032), skinMat);
  palm.scale.set(0.95, 1.0, 0.92);
  hand.add(palm);

  // 4 curled fingers gripping forward & down around wheel rim
  for (let f = 0; f < 4; f++) {
    const fx = (-0.024 + f * 0.016) * side;
    const lenScale = f === 1 || f === 2 ? 1.0 : 0.86;
    const fingerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(fx, -0.034, 0.0),
      new THREE.Vector3(fx, -0.058 * lenScale, 0.024),
      new THREE.Vector3(fx, -0.044 * lenScale, 0.048),
      new THREE.Vector3(fx, -0.018 * lenScale, 0.036),
    ]);
    const finger = new THREE.Mesh(
      new THREE.TubeGeometry(fingerCurve, 10, 0.0075, 7, false),
      skinMat,
    );
    hand.add(finger);
  }

  // Opposable thumb wrapping over top of rim
  const thumbCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-side * 0.032, -0.006, 0.006),
    new THREE.Vector3(-side * 0.044, -0.022, 0.030),
    new THREE.Vector3(-side * 0.026, -0.026, 0.048),
  ]);
  const thumb = new THREE.Mesh(
    new THREE.TubeGeometry(thumbCurve, 8, 0.009, 7, false),
    skinMat,
  );
  hand.add(thumb);

  return hand;
}

/**
 * Builds Emperor Qin Shi Huang (秦始皇) in authentic Qin Dynasty obsidian-black & bronze-gold
 * imperial Mianfu regalia (玄衣纁裳 + 十二旒冕冠 + 玉带钩 + 组玉佩 + 定秦剑),
 * seated inside the Pleasant Goat kiddie ride.
 */
export function buildEmperorQin(textures: SceneTextureLibrary): EmperorRig {
  const root = new THREE.Group();
  root.name = 'EmperorQinShiHuang';
  // Seated prominently inside the kiddie ride cockpit so his sculpted face, collar & 十二旒冕冠 tower above Pleasant Goat!
  root.position.set(0, 0.34, -0.18);
  root.scale.setScalar(1.24);

  // --- Authentic Imperial PBR Materials ---
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.emperorSkinMap,
    roughnessMap: textures.emperorSkinRoughness,
    roughness: 0.62,
    metalness: 0.02,
  });

  const robeBrocadeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.imperialBrocadeMap,
    bumpMap: textures.imperialBrocadeBump,
    bumpScale: 0.01,
    roughnessMap: textures.imperialBrocadeRoughness,
    roughness: 0.78,
    metalness: 0.28,
  });

  const crimsonTrimMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.imperialTrimMap,
    roughness: 0.54,
    metalness: 0.24,
  });

  const innerCrimsonSilkMat = new THREE.MeshStandardMaterial({
    color: 0x761712,
    roughness: 0.56,
    metalness: 0.08,
  });

  const antiqueGoldMat = new THREE.MeshStandardMaterial({
    color: 0xd8ab4e,
    roughness: 0.26,
    metalness: 0.92,
  });

  const whiteJadeMat = new THREE.MeshStandardMaterial({
    color: 0xe8f1e5,
    roughness: 0.18,
    metalness: 0.06,
  });

  const blackLacquerMat = new THREE.MeshStandardMaterial({
    color: 0x15141a,
    roughness: 0.18,
    metalness: 0.16,
  });

  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x161414,
    roughness: 0.68,
    metalness: 0.06,
  });

  // =========================================================================
  // 1. LOWER BODY (Seated thighs, draped imperial robe folds, Bixi apron, silk shoes)
  // =========================================================================
  const lowerBody = new THREE.Group();
  root.add(lowerBody);

  // Draped lower imperial skirt/pelvis volume resting snugly in the bucket seat
  const hipRobe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.28, 0.22, 24),
    robeBrocadeMat,
  );
  hipRobe.scale.set(1.12, 1.0, 0.92);
  hipRobe.position.set(0, 0.05, 0.02);
  hipRobe.castShadow = true;
  hipRobe.receiveShadow = true;
  lowerBody.add(hipRobe);

  // Seated left & right legs extending forward into the kiddie ride footwell
  for (const side of [-1, 1] as const) {
    // Upper thigh draped in obsidian brocade
    const thigh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.105, 0.26, 10, 18),
      robeBrocadeMat,
    );
    thigh.rotation.x = Math.PI / 2 - 0.15;
    thigh.rotation.z = side * -0.14;
    thigh.position.set(side * 0.145, 0.04, 0.22);
    thigh.castShadow = true;
    lowerBody.add(thigh);

    // Lower shin & crimson trouser cuff descending to footwell
    const shin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.098, 0.30, 16),
      robeBrocadeMat,
    );
    shin.position.set(side * 0.165, -0.06, 0.40);
    shin.rotation.x = 0.22;
    lowerBody.add(shin);

    // Authentic upturned-toe Qin Imperial Silk Shoe (玄舄) with gold trim
    const shoeGroup = new THREE.Group();
    shoeGroup.position.set(side * 0.175, -0.10, 0.47);
    const shoeBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.095, 0.055, 0.19),
      blackLacquerMat,
    );
    shoeGroup.add(shoeBase);
    const shoeToe = new THREE.Mesh(
      new THREE.ConeGeometry(0.048, 0.08, 12),
      crimsonTrimMat,
    );
    shoeToe.rotation.x = Math.PI / 2 - 0.45;
    shoeToe.position.set(0, 0.022, 0.11);
    shoeGroup.add(shoeToe);
    lowerBody.add(shoeGroup);
  }

  // Ceremonial Bixi Apron (蔽膝) in embroidered vermilion & gold draped over the lap
  const bixiCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.14, 0.14),
    new THREE.Vector3(0, 0.10, 0.29),
    new THREE.Vector3(0, -0.02, 0.38),
  ]);
  const bixiGeo = new THREE.PlaneGeometry(0.24, 0.34, 8, 12);
  const bPos = bixiGeo.attributes.position;
  for (let i = 0; i < bPos.count; i++) {
    const px = bPos.getX(i);
    const py = bPos.getY(i); // +0.17 (top) down to -0.17 (bottom)
    const t = Math.min(1, Math.max(0, (0.17 - py) / 0.34));
    const pt = bixiCurve.getPointAt(t);
    // Trapezoidal flare (wider at bottom) + subtle cloth drape curve
    const flare = 0.78 + t * 0.42;
    bPos.setXYZ(i, px * flare, pt.y, pt.z - Math.abs(px) * 0.12);
  }
  bixiGeo.computeVertexNormals();
  const bixiMesh = new THREE.Mesh(bixiGeo, crimsonTrimMat);
  bixiMesh.castShadow = true;
  lowerBody.add(bixiMesh);

  // Ornate Qin Bronze Imperial Sword (定秦剑) strapped/resting at left hip!
  const swordGroup = new THREE.Group();
  swordGroup.position.set(-0.26, 0.14, 0.06);
  swordGroup.rotation.set(0.42, 0.18, -0.22);
  lowerBody.add(swordGroup);

  const scabbard = new THREE.Mesh(
    new THREE.BoxGeometry(0.036, 0.018, 0.66),
    blackLacquerMat,
  );
  scabbard.position.z = -0.12;
  swordGroup.add(scabbard);
  // Gold scabbard chape & middle slide fittings (玉璏 / 剑珌)
  for (const fz of [-0.42, -0.12, 0.18]) {
    const fitting = new THREE.Mesh(
      new THREE.BoxGeometry(0.042, 0.024, 0.055),
      antiqueGoldMat,
    );
    fitting.position.z = fz;
    swordGroup.add(fitting);
  }
  const swordGuard = new THREE.Mesh(
    new THREE.BoxGeometry(0.088, 0.028, 0.028),
    antiqueGoldMat,
  );
  swordGuard.position.z = 0.22;
  swordGroup.add(swordGuard);
  const swordGrip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.016, 0.17, 12),
    crimsonTrimMat,
  );
  swordGrip.rotation.x = Math.PI / 2;
  swordGrip.position.z = 0.31;
  swordGroup.add(swordGrip);
  const swordPommel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.022, 0.02, 16),
    whiteJadeMat,
  );
  swordPommel.rotation.x = Math.PI / 2;
  swordPommel.position.z = 0.405;
  swordGroup.add(swordPommel);

  // =========================================================================
  // 2. ARTICULATED UPPER TORSO (torsoPivot — rocks 前仰后合 with ride!)
  // =========================================================================
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.13, 0.0);
  root.add(torsoPivot);

  // Sculpted broad imperial chest & layered robe torso (LatheGeometry with waist cinch & broad shoulders)
  const torsoProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.22, 0.01),
    new THREE.Vector2(0.195, 0.12), // cinched imperial belt waist
    new THREE.Vector2(0.225, 0.28),
    new THREE.Vector2(0.255, 0.46), // commanding broad chest
    new THREE.Vector2(0.23, 0.56),
    new THREE.Vector2(0.115, 0.61), // collar opening
    new THREE.Vector2(0.0, 0.61),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoProfile, 32);
  torsoGeo.scale(1.08, 1.0, 0.78);
  const torsoMesh = new THREE.Mesh(torsoGeo, robeBrocadeMat);
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  torsoPivot.add(torsoMesh);

  // Broad padded imperial shoulder mantle / capelet (云肩 / 广袖肩部轮廓)
  const shoulderMantle = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.52),
    robeBrocadeMat,
  );
  shoulderMantle.scale.set(1.24, 0.58, 0.78);
  shoulderMantle.position.set(0, 0.45, -0.01);
  shoulderMantle.castShadow = true;
  torsoPivot.add(shoulderMantle);

  // Authentic Crossed Right-Over-Left Qin Imperial Collar (交领右衽)
  // Inner crisp white collar edge (中单白领) + vermilion-crimson middle collar + gold-brocade outer lapel!
  const leftLapelCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.10, 0.60, -0.03),
    new THREE.Vector3(-0.085, 0.52, 0.145),
    new THREE.Vector3(0.02, 0.35, 0.195),
    new THREE.Vector3(0.13, 0.17, 0.175),
  ]);
  const rightLapelCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.10, 0.60, -0.03),
    new THREE.Vector3(0.085, 0.52, 0.142),
    new THREE.Vector3(-0.01, 0.38, 0.185),
  ]);

  const outerLapelL = new THREE.Mesh(
    new THREE.TubeGeometry(leftLapelCurve, 22, 0.036, 10, false),
    crimsonTrimMat,
  );
  outerLapelL.scale.set(1.0, 1.0, 0.58);
  torsoPivot.add(outerLapelL);

  const outerLapelR = new THREE.Mesh(
    new THREE.TubeGeometry(rightLapelCurve, 18, 0.034, 10, false),
    crimsonTrimMat,
  );
  outerLapelR.scale.set(1.0, 1.0, 0.58);
  torsoPivot.add(outerLapelR);

  // Inner crimson & white silk neckline peeks inside the V-collar
  const innerCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.096, 0.022, 10, 24),
    innerCrimsonSilkMat,
  );
  innerCollar.position.set(0, 0.58, 0.025);
  innerCollar.rotation.x = Math.PI / 2 + 0.35;
  torsoPivot.add(innerCollar);

  // Wide Imperial Leather & Gold-Embossed Belt (革带) + White Jade Belt Hook (玉带钩)
  const beltMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.215, 0.218, 0.092, 32),
    crimsonTrimMat,
  );
  beltMesh.scale.set(1.09, 1.0, 0.81);
  beltMesh.position.set(0, 0.135, 0.0);
  torsoPivot.add(beltMesh);

  // Gold belt plaques (带銙) ringing the waist
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(0.046, 0.054, 0.016),
      antiqueGoldMat,
    );
    plaque.position.set(Math.sin(a) * 0.236, 0.135, Math.cos(a) * 0.178);
    plaque.rotation.y = a;
    torsoPivot.add(plaque);
  }

  // Carved White Jade Imperial Belt Hook (玉带钩) at front center
  const jadeHook = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.022, 0.068, 8, 14),
    whiteJadeMat,
  );
  jadeHook.rotation.z = Math.PI / 2;
  jadeHook.position.set(0, 0.135, 0.188);
  torsoPivot.add(jadeHook);

  // Articulated Hanging Jade Pendant Assemblage (组玉佩) at right waist
  const pendantPivot = new THREE.Group();
  pendantPivot.position.set(0.16, 0.11, 0.14);
  torsoPivot.add(pendantPivot);

  const cord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.004, 0.004, 0.22, 6),
    innerCrimsonSilkMat,
  );
  cord.position.y = -0.11;
  pendantPivot.add(cord);

  // Jade Bi disc (玉璧) + Jade Huang arc (玉璜) + crimson silk tassel
  const jadeBi = new THREE.Mesh(
    new THREE.TorusGeometry(0.032, 0.011, 10, 20),
    whiteJadeMat,
  );
  jadeBi.position.y = -0.075;
  pendantPivot.add(jadeBi);

  const jadeHuang = new THREE.Mesh(
    new THREE.TorusGeometry(0.036, 0.009, 8, 16, Math.PI * 0.9),
    whiteJadeMat,
  );
  jadeHuang.rotation.z = Math.PI * 1.05;
  jadeHuang.position.y = -0.15;
  pendantPivot.add(jadeHuang);

  const silkTassel = new THREE.Mesh(
    new THREE.ConeGeometry(0.018, 0.075, 10),
    innerCrimsonSilkMat,
  );
  silkTassel.position.y = -0.22;
  pendantPivot.add(silkTassel);

  // =========================================================================
  // 3. ARTICULATED IMPERIAL ARMS, FLOWING WIDE SLEEVES (广袖) & HANDS ON WHEEL
  // =========================================================================
  interface ArmRig {
    shoulder: THREE.Group;
    elbow: THREE.Group;
    hand: THREE.Group;
    upperLen: number;
    lowerLen: number;
  }

  const buildArm = (side: 1 | -1): ArmRig => {
    const upperLen = 0.285;
    const lowerLen = 0.285;

    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.275, 0.49, 0.01);
    torsoPivot.add(shoulder);

    // Upper sleeve draped down along -Y in local arm space
    const upperSleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.118, upperLen, 16),
      robeBrocadeMat,
    );
    upperSleeve.position.y = -upperLen * 0.5;
    upperSleeve.castShadow = true;
    shoulder.add(upperSleeve);

    const elbow = new THREE.Group();
    elbow.position.set(0, -upperLen, 0);
    shoulder.add(elbow);

    // Forearm wide imperial sleeve (广袖) with heavy hanging silk fold & crimson-gold cuff!
    const foreSleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.135, lowerLen * 0.92, 16),
      robeBrocadeMat,
    );
    foreSleeve.position.y = -lowerLen * 0.45;
    foreSleeve.castShadow = true;
    elbow.add(foreSleeve);

    // Heavy drooping broad-sleeve silk drape hanging below the forearm
    const sleeveDrape = new THREE.Mesh(
      new THREE.ConeGeometry(0.145, 0.30, 14),
      robeBrocadeMat,
    );
    sleeveDrape.scale.set(0.52, 1.0, 1.25);
    sleeveDrape.position.set(0, -lowerLen * 0.46, -0.095);
    sleeveDrape.rotation.x = 0.28;
    sleeveDrape.castShadow = true;
    elbow.add(sleeveDrape);

    // Embroidered crimson & gold cuff ring
    const cuff = new THREE.Mesh(
      new THREE.TorusGeometry(0.088, 0.022, 10, 20),
      crimsonTrimMat,
    );
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -lowerLen * 0.88;
    elbow.add(cuff);

    // Sculpted wrist & 5-fingered hand
    const hand = createSculptedHand(side, skinMat);
    hand.position.set(0, -lowerLen, 0);
    elbow.add(hand);

    return { shoulder, elbow, hand, upperLen, lowerLen };
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // =========================================================================
  // 4. ANATOMICALLY SCULPTED HEAD, FACIAL FEATURES, BEARD & 十二旒冕冠
  // =========================================================================
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.61, 0.015);
  torsoPivot.add(headPivot);

  // Sculpted neck with realistic sternocleidomastoid contour & subtle Adam's apple
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.062, 0.074, 0.13, 20),
    skinMat,
  );
  neck.position.set(0, 0.045, 0.0);
  headPivot.add(neck);

  const headCenterY = 0.185;
  const headGroup = new THREE.Group();
  headGroup.position.set(0, headCenterY, 0.012);
  headPivot.add(headGroup);

  // High-resolution non-geometric sculpted face & cranium
  const headMesh = new THREE.Mesh(createSculptedEmperorHeadGeometry(), skinMat);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  headGroup.add(headMesh);

  // Sculpted anatomical ears on left & right temples
  const earL = createSculptedEar(-1, skinMat);
  earL.position.set(-0.104, -0.008, -0.008);
  headGroup.add(earL);

  const earR = createSculptedEar(1, skinMat);
  earR.position.set(0.104, -0.008, -0.008);
  headGroup.add(earR);

  // Realistic multi-layer Eyes (sclera + detailed iris + glossy specular highlight)
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.emperorIrisMap,
    roughness: 0.08,
    metalness: 0.04,
  });

  for (const side of [-1, 1] as const) {
    // Eyeball recessed naturally inside the sculpted orbital socket
    const eyeball = new THREE.Mesh(new THREE.SphereGeometry(0.0165, 18, 16), eyeMat);
    eyeball.position.set(side * 0.032, 0.006, 0.096);
    // Rotate sphere UV so iris center faces +Z
    eyeball.rotation.y = -Math.PI / 2;
    headGroup.add(eyeball);

    // Sculpted upper eyelid fold (dignified hooded phoenix-eye shape 丹凤眼)
    const upperLidCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.015, 0.006, 0.107),
      new THREE.Vector3(side * 0.028, 0.0155, 0.113),
      new THREE.Vector3(side * 0.044, 0.014, 0.108),
      new THREE.Vector3(side * 0.052, 0.008, 0.097),
    ]);
    const upperLid = new THREE.Mesh(
      new THREE.TubeGeometry(upperLidCurve, 14, 0.0046, 7, false),
      skinMat,
    );
    headGroup.add(upperLid);

    // Lower eyelid rim
    const lowerLidCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.016, 0.003, 0.107),
      new THREE.Vector3(side * 0.032, -0.0035, 0.111),
      new THREE.Vector3(side * 0.049, 0.004, 0.099),
    ]);
    const lowerLid = new THREE.Mesh(
      new THREE.TubeGeometry(lowerLidCurve, 12, 0.0034, 6, false),
      skinMat,
    );
    headGroup.add(lowerLid);

    // Sculpted thick sweeping imperial sword-eyebrows (剑眉)
    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.012, 0.025, 0.116),
      new THREE.Vector3(side * 0.031, 0.032, 0.115),
      new THREE.Vector3(side * 0.054, 0.035, 0.101),
      new THREE.Vector3(side * 0.064, 0.030, 0.088),
    ]);
    const browMesh = new THREE.Mesh(
      new THREE.TubeGeometry(browCurve, 16, 0.0052, 7, false),
      hairMat,
    );
    browMesh.scale.set(1.0, 0.72, 0.75);
    headGroup.add(browMesh);
  }

  // Dignified Qin-style Sweeping Mustache (八字长须) & Chin Beard (颔须) made from curved hair locks
  const beardGroup = new THREE.Group();
  headGroup.add(beardGroup);

  for (const side of [-1, 1] as const) {
    // 5 layered curved mustache strands on each side for organic non-blocky flow
    for (let s = 0; s < 5; s++) {
      const spread = (s - 2) * 0.004;
      const mCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.006, -0.044 + spread * 0.4, 0.114),
        new THREE.Vector3(side * 0.032, -0.048 + spread * 0.5, 0.112),
        new THREE.Vector3(side * 0.058, -0.064 + spread * 0.8, 0.096),
        new THREE.Vector3(side * 0.072, -0.098 + spread * 1.1, 0.076),
        new THREE.Vector3(side * 0.066, -0.128, 0.068),
      ]);
      const strand = new THREE.Mesh(
        new THREE.TubeGeometry(mCurve, 16, 0.0042 - Math.abs(s - 2) * 0.0006, 6, false),
        hairMat,
      );
      beardGroup.add(strand);
    }
  }

  // Layered imperial chin goatee (颔须) cascading smoothly from the lower jaw
  for (let b = -3; b <= 3; b++) {
    const bx = b * 0.0085;
    const len = 0.12 - Math.abs(b) * 0.012;
    const gCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(bx, -0.088, 0.104 - Math.abs(b) * 0.004),
      new THREE.Vector3(bx * 0.92, -0.088 - len * 0.45, 0.108 - Math.abs(b) * 0.005),
      new THREE.Vector3(bx * 0.65, -0.088 - len, 0.096 - Math.abs(b) * 0.006),
    ]);
    const lock = new THREE.Mesh(
      new THREE.TubeGeometry(gCurve, 12, 0.0055 - Math.abs(b) * 0.0005, 6, false),
      hairMat,
    );
    beardGroup.add(lock);
  }

  // Dark hair cap & sideburns framing the face cleanly beneath the crown
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.119, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat,
  );
  hairCap.scale.set(0.92, 1.14, 1.05);
  hairCap.rotation.x = -0.32;
  hairCap.position.set(0, 0.01, -0.008);
  headGroup.add(hairCap);

  // =========================================================================
  // 5. AUTHENTIC QIN IMPERIAL MIAN CROWN (十二旒冕冠 + 玉笄 + 充耳玉瑱)
  // =========================================================================
  const crownGroup = new THREE.Group();
  crownGroup.position.set(0, 0.115, -0.005);
  headGroup.add(crownGroup);

  // Black lacquer rounded crown cap (冠卷 / 武) with gold brow band
  const crownCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.104, 0.105, 28),
    blackLacquerMat,
  );
  crownCap.scale.set(0.95, 1.0, 1.08);
  crownCap.position.y = 0.03;
  crownCap.castShadow = true;
  crownGroup.add(crownCap);

  const crownGoldBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.101, 0.009, 10, 32),
    antiqueGoldMat,
  );
  crownGoldBand.rotation.x = Math.PI / 2;
  crownGoldBand.scale.set(0.96, 1.08, 1.0);
  crownGoldBand.position.y = -0.015;
  crownGroup.add(crownGoldBand);

  // Piercing Imperial White-Jade Hairpin (玉笄) with gold finials
  const hairpin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.007, 0.007, 0.27, 10),
    whiteJadeMat,
  );
  hairpin.rotation.z = Math.PI / 2;
  hairpin.position.set(0, 0.032, -0.01);
  crownGroup.add(hairpin);

  for (const side of [-1, 1] as const) {
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.013, 12, 10), antiqueGoldMat);
    finial.position.set(side * 0.136, 0.032, -0.01);
    crownGroup.add(finial);

    // Imperial ear-pendant silk cords & white jade Chonger (充耳 / 玉瑱)
    const earCord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.003, 0.003, 0.155, 6),
      innerCrimsonSilkMat,
    );
    earCord.position.set(side * 0.116, -0.048, -0.004);
    crownGroup.add(earCord);

    const earJade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.009, 0.012, 0.032, 12),
      whiteJadeMat,
    );
    earJade.position.set(side * 0.116, -0.125, -0.004);
    crownGroup.add(earJade);
  }

  // Grand Flat Imperial Mortarboard (延板): black obsidian lacquer top, crimson underside, gold rim!
  const boardGroup = new THREE.Group();
  boardGroup.position.set(0, 0.095, 0.012);
  boardGroup.rotation.x = 0.07; // Authentic slight forward imperial tilt (前低后高)
  crownGroup.add(boardGroup);

  const boardTop = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.014, 0.44),
    blackLacquerMat,
  );
  boardTop.castShadow = true;
  boardGroup.add(boardTop);

  const boardUnder = new THREE.Mesh(
    new THREE.BoxGeometry(0.272, 0.008, 0.432),
    innerCrimsonSilkMat,
  );
  boardUnder.position.y = -0.009;
  boardGroup.add(boardUnder);

  // Gold edge trim framing the mortarboard
  const boardRim = new THREE.Mesh(
    new THREE.BoxGeometry(0.288, 0.010, 0.448),
    antiqueGoldMat,
  );
  boardRim.position.y = -0.003;
  boardGroup.add(boardRim);

  // 12 Front & 12 Back Articulated Jade-Bead Strands (十二旒 — batched into InstancedMesh!)
  const beadPalette = [
    new THREE.Color(0xf0f4ee), // white jade
    new THREE.Color(0x32a07e), // emerald celadon
    new THREE.Color(0xc9322c), // cinnabar agate
    new THREE.Color(0xe6b648), // imperial gold
    new THREE.Color(0x314e8a), // lapis azure
  ];
  const beadGeo = new THREE.SphereGeometry(0.0072, 8, 6);
  const beadInstMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.2,
    metalness: 0.25,
  });
  const strandCordGeo = new THREE.CylinderGeometry(0.0014, 0.0014, 0.175, 5);
  const dummyObj = new THREE.Object3D();

  const buildTasselCurtain = (zEdge: number): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(0, -0.010, zEdge);
    boardGroup.add(pivot);

    const strands = 12;
    const beadsPerStrand = 8;
    const spanX = 0.236;

    const cordsInst = new THREE.InstancedMesh(strandCordGeo, antiqueGoldMat, strands);
    const beadsInst = new THREE.InstancedMesh(beadGeo, beadInstMat, strands * beadsPerStrand);
    cordsInst.frustumCulled = false;
    beadsInst.frustumCulled = false;

    let bIdx = 0;
    for (let s = 0; s < strands; s++) {
      const sx = -spanX / 2 + (s / (strands - 1)) * spanX;
      dummyObj.position.set(sx, -0.086, 0);
      dummyObj.rotation.set(0, 0, 0);
      dummyObj.scale.set(1, 1, 1);
      dummyObj.updateMatrix();
      cordsInst.setMatrixAt(s, dummyObj.matrix);

      for (let b = 0; b < beadsPerStrand; b++) {
        dummyObj.position.set(sx, -0.018 - b * 0.021, 0);
        dummyObj.updateMatrix();
        beadsInst.setMatrixAt(bIdx, dummyObj.matrix);
        beadsInst.setColorAt(bIdx, beadPalette[(s + b) % beadPalette.length]);
        bIdx++;
      }
    }
    cordsInst.instanceMatrix.needsUpdate = true;
    beadsInst.instanceMatrix.needsUpdate = true;
    if (beadsInst.instanceColor) beadsInst.instanceColor.needsUpdate = true;
    pivot.add(cordsInst);
    pivot.add(beadsInst);
    return pivot;
  };

  const tasselFrontPivot = buildTasselCurtain(0.212);
  const tasselBackPivot = buildTasselCurtain(-0.212);

  // =========================================================================
  // 6. ANALYTICAL 2-BONE ARM IK SOLVER (Zero allocations per frame!)
  // =========================================================================
  const _shoulderWorld = new THREE.Vector3();
  const _targetLocal = new THREE.Vector3();
  const _toTarget = new THREE.Vector3();
  const _poleDir = new THREE.Vector3();
  const _elbowPos = new THREE.Vector3();
  const _upDir = new THREE.Vector3();
  const _xAxis = new THREE.Vector3();
  const _yAxis = new THREE.Vector3();
  const _zAxis = new THREE.Vector3();
  const _rotMat = new THREE.Matrix4();
  const _invTorso = new THREE.Matrix4();
  const _gripRotated = new THREE.Vector3();
  const _wheelCenter = new THREE.Vector3(0, 0.65, 0.25);

  const solveArmIK = (arm: ArmRig, side: 1 | -1, gripInRocker: THREE.Vector3) => {
    // Convert grip position (in rockerPivot space) into torsoPivot local space
    torsoPivot.updateMatrix();
    root.updateMatrix();
    _invTorso.copy(root.matrix).multiply(torsoPivot.matrix).invert();
    _targetLocal.copy(gripInRocker).applyMatrix4(_invTorso);

    _shoulderWorld.copy(arm.shoulder.position);
    _toTarget.subVectors(_targetLocal, _shoulderWorld);
    const L1 = arm.upperLen;
    const L2 = arm.lowerLen;
    const dist = Math.min(Math.max(_toTarget.length(), 0.08), L1 + L2 - 0.005);

    // Law of cosines for shoulder angle alpha
    const cosAlpha = Math.max(-1, Math.min(1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist)));
    const alpha = Math.acos(cosAlpha);

    // Outward & downward elbow pole direction for natural seated imperial arm posture
    _poleDir.set(side * 0.72, -0.68, -0.18).normalize();
    const dir = _toTarget.clone().normalize();
    // Orthonormal pole component perpendicular to dir
    const bendAxis = _poleDir.sub(dir.clone().multiplyScalar(_poleDir.dot(dir))).normalize();

    // Compute elbow position in torsoPivot space
    _elbowPos
      .copy(_shoulderWorld)
      .addScaledVector(dir, Math.cos(alpha) * L1)
      .addScaledVector(bendAxis, Math.sin(alpha) * L1);

    // Orient shoulder so its -Y axis points from shoulder -> elbow
    _yAxis.subVectors(_shoulderWorld, _elbowPos).normalize();
    _zAxis.set(0, 0, 1);
    _xAxis.crossVectors(_yAxis, _zAxis).normalize();
    if (_xAxis.lengthSq() < 0.001) _xAxis.set(1, 0, 0);
    _zAxis.crossVectors(_xAxis, _yAxis).normalize();
    _rotMat.makeBasis(_xAxis, _yAxis, _zAxis);
    arm.shoulder.quaternion.setFromRotationMatrix(_rotMat);

    // Orient elbow so its -Y axis points from elbow -> target hand
    _upDir.subVectors(_elbowPos, _targetLocal).normalize();
    // Transform _upDir into shoulder local space
    const invShoulder = arm.shoulder.quaternion.clone().invert();
    _yAxis.copy(_upDir).applyQuaternion(invShoulder).normalize();
    _zAxis.set(0, 0, 1);
    _xAxis.crossVectors(_yAxis, _zAxis).normalize();
    if (_xAxis.lengthSq() < 0.001) _xAxis.set(1, 0, 0);
    _zAxis.crossVectors(_xAxis, _yAxis).normalize();
    _rotMat.makeBasis(_xAxis, _yAxis, _zAxis);
    arm.elbow.quaternion.setFromRotationMatrix(_rotMat);
  };

  const updatePose: EmperorRig['updatePose'] = ({
    torsoPitch,
    torsoRoll,
    headPitch,
    tasselFront,
    tasselBack,
    pendantSwing,
    steeringAngle,
    leftGripInRocker,
    rightGripInRocker,
  }) => {
    // Emperor leans forward & backward (前仰后合) with spring lag
    torsoPivot.rotation.set(torsoPitch, 0, torsoRoll);
    headPivot.rotation.set(headPitch, -torsoRoll * 0.4, -torsoRoll * 0.25);

    // 十二旒 jade bead curtains swing like damped pendulums!
    tasselFrontPivot.rotation.x = tasselFront;
    tasselFrontPivot.rotation.z = -torsoRoll * 1.1;
    tasselBackPivot.rotation.x = tasselBack;
    tasselBackPivot.rotation.z = -torsoRoll * 1.1;

    // Hanging waist jade pendant swings too
    pendantPivot.rotation.x = pendantSwing;
    pendantPivot.rotation.z = -torsoRoll * 1.25;

    // Rotate steering wheel grips slightly with steeringAngle around wheel axis
    const cosS = Math.cos(steeringAngle);
    const sinS = Math.sin(steeringAngle);
    const applyWheelRot = (src: THREE.Vector3, out: THREE.Vector3) => {
      const dx = src.x - _wheelCenter.x;
      const dy = src.y - _wheelCenter.y;
      const dz = src.z - _wheelCenter.z;
      out.set(
        _wheelCenter.x + dx * cosS - dy * sinS,
        _wheelCenter.y + dx * sinS + dy * cosS,
        _wheelCenter.z + dz,
      );
    };

    applyWheelRot(leftGripInRocker, _gripRotated);
    solveArmIK(leftArm, -1, _gripRotated);
    applyWheelRot(rightGripInRocker, _gripRotated);
    solveArmIK(rightArm, 1, _gripRotated);
  };

  return {
    root,
    torsoPivot,
    headPivot,
    tasselFrontPivot,
    tasselBackPivot,
    pendantPivot,
    updatePose,
  };
}
