import * as THREE from 'three';
import { LED_PALETTE } from './kinematics';
import type { SceneTextureLibrary } from './textures';

export interface KiddieRideRig {
  root: THREE.Group;
  rockerPivot: THREE.Group;
  steeringWheel: THREE.Group;
  bellowsGroup: THREE.Group;
  bellPivot: THREE.Group;
  ledMaterials: THREE.MeshStandardMaterial[];
  ledLightA: THREE.PointLight;
  ledLightB: THREE.PointLight;
  steeringLeftGripLocal: THREE.Vector3;
  steeringRightGripLocal: THREE.Vector3;
  /** Updates steering wheel rotation, bellows tilt, bell swing, and flashing LED lights */
  updateVisuals: (params: {
    ridePitch: number;
    rideRoll: number;
    rideYaw: number;
    rideHeave: number;
    vibration: number;
    steeringAngle: number;
    bellSwing: number;
    ledIntensities: number[];
    colorA: [number, number, number];
    colorB: [number, number, number];
  }) => void;
}

/**
 * Helper to sculpt an organic rounded cartoon sheep head from a subdivided sphere
 * with plump cheeks, protruding smiling muzzle, subtle brow ridge, and eye sockets.
 */
function createSculptedGoatHeadGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.32, 40, 32);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const nx = v.x / 0.32;
    const ny = v.y / 0.32;
    const nz = v.z / 0.32;

    // Slightly wider cute oval head
    v.x *= 1.08;
    v.y *= 1.02;
    v.z *= 1.04;

    // Plump cheeks protruding laterally & forward on lower face
    const cheekMask =
      Math.exp(-Math.pow((Math.abs(nx) - 0.56) * 2.6, 2)) *
      Math.exp(-Math.pow((ny + 0.24) * 2.7, 2)) *
      Math.max(0, nz + 0.25);
    v.x += Math.sign(v.x) * cheekMask * 0.055;
    v.z += cheekMask * 0.032;

    // Gentle protruding sheep muzzle around front-lower face
    const muzzleMask =
      Math.exp(-Math.pow(nx * 2.4, 2)) *
      Math.exp(-Math.pow((ny + 0.28) * 2.8, 2)) *
      Math.max(0, nz);
    v.z += muzzleMask * 0.095;
    v.y -= muzzleMask * 0.018;

    // Subtle flattened forehead & slight socket recess for cartoon eyes
    const eyeSocket =
      Math.exp(-Math.pow((Math.abs(nx) - 0.32) * 5.0, 2)) *
      Math.exp(-Math.pow((ny - 0.08) * 5.2, 2)) *
      Math.max(0, nz);
    v.z -= eyeSocket * 0.018;

    // Gentle chin rounding
    if (ny < -0.55) {
      v.y += (-ny - 0.55) * 0.035;
    }

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a realistic curved goat horn with subtle concentric growth ridges
 */
function createGoatHornGeometry(side: 1 | -1): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(side * 0.085, 0.095, -0.02),
    new THREE.Vector3(side * 0.14, 0.085, -0.095),
    new THREE.Vector3(side * 0.125, -0.005, -0.145),
    new THREE.Vector3(side * 0.085, -0.045, -0.105),
  ]);
  const tubularSegs = 28;
  const radialSegs = 14;
  const geo = new THREE.TubeGeometry(curve, tubularSegs, 0.052, radialSegs, false);

  // Taper radius smoothly from thick base to rounded horn tip + add subtle organic rings
  const pos = geo.attributes.position;
  const center = new THREE.Vector3();
  const vert = new THREE.Vector3();
  for (let t = 0; t <= tubularSegs; t++) {
    const u = t / tubularSegs;
    curve.getPointAt(u, center);
    const taper = Math.pow(1 - u * 0.82, 0.85) * (1 + 0.06 * Math.sin(u * Math.PI * 14));
    for (let r = 0; r <= radialSegs; r++) {
      const idx = t * (radialSegs + 1) + r;
      vert.fromBufferAttribute(pos, idx);
      vert.sub(center).multiplyScalar(taper).add(center);
      pos.setXYZ(idx, vert.x, vert.y, vert.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds the complete weathered Pleasant Goat (喜羊羊) coin-operated kiddie ride.
 * Grounded at y = 0 in root space (caller places root at dais top).
 */
export function buildKiddieRide(textures: SceneTextureLibrary): KiddieRideRig {
  const root = new THREE.Group();
  root.name = 'PleasantGoatKiddieRide';

  // --- Shared Cheap Weathered Plastic & Hardware Materials ---
  // Yellowed, scuffed cheap blow-molded white plastic (HDPE / fiberglass)
  const cheapWhitePlastic = new THREE.MeshPhysicalMaterial({
    color: 0xf4efe2,
    map: textures.weatheredPlasticMap,
    roughnessMap: textures.weatheredPlasticRoughness,
    bumpMap: textures.weatheredPlasticBump,
    bumpScale: 0.008,
    roughness: 0.56,
    metalness: 0.02,
    clearcoat: 0.45,
    clearcoatRoughness: 0.42,
  });

  // Slightly warmer sun-aged cream plastic for sheep face skin & horns
  const sheepFacePlastic = new THREE.MeshStandardMaterial({
    color: 0xf7dfc4,
    roughnessMap: textures.weatheredPlasticRoughness,
    bumpMap: textures.weatheredPlasticBump,
    bumpScale: 0.003,
    roughness: 0.42,
    metalness: 0.02,
  });

  const hornPlastic = new THREE.MeshStandardMaterial({
    color: 0xe6c385,
    roughnessMap: textures.weatheredPlasticRoughness,
    roughness: 0.44,
    metalness: 0.04,
  });

  // Cheap bright street-arcade blue & red injection-molded plastics (slightly faded & scuffed)
  const cheapBluePlastic = new THREE.MeshStandardMaterial({
    color: 0x2a7cd4,
    roughnessMap: textures.weatheredPlasticRoughness,
    bumpMap: textures.weatheredPlasticBump,
    bumpScale: 0.004,
    roughness: 0.36,
    metalness: 0.04,
  });

  const cheapRedPlastic = new THREE.MeshStandardMaterial({
    color: 0xd93535,
    roughnessMap: textures.weatheredPlasticRoughness,
    roughness: 0.34,
    metalness: 0.05,
  });

  const cheapYellowPlastic = new THREE.MeshStandardMaterial({
    color: 0xeec12d,
    roughnessMap: textures.weatheredPlasticRoughness,
    roughness: 0.34,
    metalness: 0.1,
  });

  const weatheredPedestalMat = new THREE.MeshStandardMaterial({
    color: 0x2b6cb3,
    roughnessMap: textures.weatheredPlasticRoughness,
    bumpMap: textures.weatheredPlasticBump,
    bumpScale: 0.008,
    roughness: 0.52,
    metalness: 0.15,
  });

  const rustedSteelMat = new THREE.MeshStandardMaterial({
    color: 0x4b433c,
    roughness: 0.78,
    metalness: 0.72,
  });

  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x1b1c1f,
    roughness: 0.88,
    metalness: 0.05,
  });

  const bellGoldMat = new THREE.MeshStandardMaterial({
    color: 0xf4c430,
    roughness: 0.26,
    metalness: 0.78,
  });

  const ledMaterials: THREE.MeshStandardMaterial[] = [];

  // =========================================================================
  // 1. STATIC GROUNDED MECHANICAL BASE PEDESTAL (y = 0 .. 0.52)
  // =========================================================================
  const baseGroup = new THREE.Group();
  root.add(baseGroup);

  // Soft radial contact shadow right on dais floor
  const shadowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(2.35, 2.75),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.012;
  baseGroup.add(shadowDisc);

  // Heavy rubber anti-slip base skirt
  const skirtShape = new THREE.Shape();
  skirtShape.moveTo(-0.56, -0.78);
  skirtShape.lineTo(0.56, -0.78);
  skirtShape.quadraticCurveTo(0.64, -0.78, 0.64, -0.68);
  skirtShape.lineTo(0.64, 0.68);
  skirtShape.quadraticCurveTo(0.64, 0.78, 0.56, 0.78);
  skirtShape.lineTo(-0.56, 0.78);
  skirtShape.quadraticCurveTo(-0.64, 0.78, -0.64, 0.68);
  skirtShape.lineTo(-0.64, -0.68);
  skirtShape.quadraticCurveTo(-0.64, -0.78, -0.56, -0.78);

  const skirtGeo = new THREE.ExtrudeGeometry(skirtShape, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  skirtGeo.rotateX(Math.PI / 2);
  const skirtMesh = new THREE.Mesh(skirtGeo, rubberMat);
  skirtMesh.position.y = 0.09;
  skirtMesh.castShadow = true;
  skirtMesh.receiveShadow = true;
  baseGroup.add(skirtMesh);

  // Stepped weathered blue fiberglass motor housing pedestal
  const pedGeo = new THREE.BoxGeometry(1.12, 0.34, 1.38);
  const pedMesh = new THREE.Mesh(pedGeo, weatheredPedestalMat);
  pedMesh.position.y = 0.25;
  pedMesh.castShadow = true;
  pedMesh.receiveShadow = true;
  baseGroup.add(pedMesh);

  // Yellow plastic trim bumper strip wrapping the pedestal
  const trimStrip = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 0.075, 1.42),
    cheapYellowPlastic,
  );
  trimStrip.position.y = 0.41;
  trimStrip.castShadow = true;
  baseGroup.add(trimStrip);

  // Exposed rusted steel mounting plate + corner hex bolts
  const topPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.05, 1.12),
    rustedSteelMat,
  );
  topPlate.position.y = 0.465;
  baseGroup.add(topPlate);

  const boltGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.025, 6);
  for (const bx of [-0.41, 0.41]) {
    for (const bz of [-0.5, 0.5]) {
      const bolt = new THREE.Mesh(boltGeo, rustedSteelMat);
      bolt.position.set(bx, 0.495, bz);
      baseGroup.add(bolt);
    }
  }

  // Visible heavy-duty steel coil springs peeking around the central mechanism
  for (const [sx, sz] of [
    [-0.24, 0.28],
    [0.24, 0.28],
    [-0.24, -0.28],
    [0.24, -0.28],
  ]) {
    const springPts: THREE.Vector3[] = [];
    for (let k = 0; k <= 36; k++) {
      const t = k / 36;
      const ang = t * Math.PI * 2 * 4.5;
      springPts.push(new THREE.Vector3(Math.cos(ang) * 0.048, t * 0.26, Math.sin(ang) * 0.048));
    }
    const springCurve = new THREE.CatmullRomCurve3(springPts);
    const springMesh = new THREE.Mesh(
      new THREE.TubeGeometry(springCurve, 44, 0.011, 7, false),
      rustedSteelMat,
    );
    springMesh.position.set(sx, 0.47, sz);
    baseGroup.add(springMesh);
  }

  // Coin Acceptor Box ("投币 1元") bolted to the right side of the pedestal
  const coinBoxGroup = new THREE.Group();
  coinBoxGroup.position.set(0.67, 0.34, 0.28);
  baseGroup.add(coinBoxGroup);

  const coinBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.42, 0.30),
    cheapRedPlastic,
  );
  coinBody.castShadow = true;
  coinBoxGroup.add(coinBody);

  const coinFaceMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.coinPlateMap,
    roughness: 0.42,
    metalness: 0.28,
  });
  const coinFace = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.38), coinFaceMat);
  coinFace.position.set(0.123, 0, 0);
  coinFace.rotation.y = Math.PI / 2;
  coinBoxGroup.add(coinFace);

  // Nostalgic absurd black power cable snaking out the back of the base across the ancient Qin carpet!
  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.22, 0.14, -0.72),
    new THREE.Vector3(-0.34, 0.025, -1.05),
    new THREE.Vector3(-0.78, 0.02, -1.35),
    new THREE.Vector3(-1.35, 0.02, -1.12),
    new THREE.Vector3(-1.82, 0.02, -1.55),
    new THREE.Vector3(-2.35, 0.02, -1.78),
  ]);
  const powerCord = new THREE.Mesh(
    new THREE.TubeGeometry(cordCurve, 40, 0.016, 8, false),
    rubberMat,
  );
  baseGroup.add(powerCord);

  // Rubber accordion dust bellows connecting pedestal to rocking body
  const bellowsGroup = new THREE.Group();
  bellowsGroup.position.set(0, 0.48, 0.02);
  root.add(bellowsGroup);
  for (let i = 0; i < 5; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.21 - (i % 2) * 0.025, 0.032, 10, 24),
      rubberMat,
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = i * 0.048 + 0.02;
    bellowsGroup.add(ring);
  }

  // =========================================================================
  // 2. ROCKING PLEASANT GOAT BODY ASSEMBLY (rockerPivot at y = 0.72)
  // =========================================================================
  const rockerPivot = new THREE.Group();
  rockerPivot.position.set(0, 0.72, 0.02);
  root.add(rockerPivot);

  // Sculpted fiberglass lower hull & chassis tub (U-shaped open cockpit sheep body)
  const hullFloor = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.16, 1.48),
    cheapWhitePlastic,
  );
  hullFloor.position.set(0, 0.02, -0.02);
  hullFloor.castShadow = true;
  hullFloor.receiveShadow = true;
  rockerPivot.add(hullFloor);

  // Plump rounded fiberglass left & right sheep body side fenders
  for (const side of [-1, 1] as const) {
    const sideWall = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.21, 0.96, 12, 20),
      cheapWhitePlastic,
    );
    sideWall.rotation.x = Math.PI / 2;
    sideWall.scale.set(0.68, 1.0, 1.15);
    sideWall.position.set(side * 0.42, 0.25, -0.04);
    sideWall.castShadow = true;
    sideWall.receiveShadow = true;
    rockerPivot.add(sideWall);

    // Sculpted cute sheep hoof-fenders molded into the lower sides (4 cartoon hooves!)
    for (const hz of [-0.46, 0.46]) {
      const legBulge = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 18, 14),
        cheapWhitePlastic,
      );
      legBulge.scale.set(0.72, 1.15, 0.95);
      legBulge.position.set(side * 0.44, 0.06, hz);
      legBulge.castShadow = true;
      rockerPivot.add(legBulge);

      // Cute blue-grey cartoon shoe/hoof molded at bottom
      const hoof = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.105, 0.10, 16),
        cheapBluePlastic,
      );
      hoof.position.set(side * 0.45, -0.07, hz + 0.02);
      rockerPivot.add(hoof);
    }

    // Nostalgic faded "快乐喜羊羊 · 爸爸妈妈我真棒" vinyl sticker decal on each flank
    const decalMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: textures.goatDecalSideMap,
      roughness: 0.36,
      metalness: 0.02,
      clearcoat: 0.55,
      clearcoatRoughness: 0.3,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const decalPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.30), decalMat);
    decalPlane.position.set(side * 0.568, 0.25, -0.04);
    decalPlane.rotation.y = side * (Math.PI / 2);
    rockerPivot.add(decalPlane);
  }

  // Plump rear sheep rump & sculpted backrest shell
  const rearRump = new THREE.Mesh(
    new THREE.SphereGeometry(0.47, 28, 20),
    cheapWhitePlastic,
  );
  rearRump.scale.set(1.06, 0.94, 0.72);
  rearRump.position.set(0, 0.28, -0.62);
  rearRump.castShadow = true;
  rearRump.receiveShadow = true;
  rockerPivot.add(rearRump);

  // Cute fluffy sheep stubby tail on the rear
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0.32, -0.96);
  for (const [tx, ty, tz, tr] of [
    [0, 0, 0, 0.11],
    [0.055, 0.03, -0.02, 0.08],
    [-0.055, 0.03, -0.02, 0.08],
    [0, 0.065, -0.015, 0.085],
  ]) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(tr, 14, 12), cheapWhitePlastic);
    puff.position.set(tx, ty, tz);
    tailGroup.add(puff);
  }
  rockerPivot.add(tailGroup);

  // Plump front sheep chest cowl
  const frontChest = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 28, 20),
    cheapWhitePlastic,
  );
  frontChest.scale.set(1.04, 0.98, 0.88);
  frontChest.position.set(0, 0.30, 0.58);
  frontChest.castShadow = true;
  frontChest.receiveShadow = true;
  rockerPivot.add(frontChest);

  // Molded cockpit bucket seat (weathered cheap red plastic cushion & backrest)
  const seatPan = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.10, 0.46),
    cheapRedPlastic,
  );
  seatPan.position.set(0, 0.14, -0.22);
  seatPan.receiveShadow = true;
  rockerPivot.add(seatPan);

  const seatBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.42, 0.11),
    cheapRedPlastic,
  );
  seatBack.position.set(0, 0.36, -0.45);
  seatBack.rotation.x = -0.14;
  seatBack.castShadow = true;
  rockerPivot.add(seatBack);

  // Ribbed black rubber cockpit footwell mat
  const footMat = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.025, 0.44),
    rubberMat,
  );
  footMat.position.set(0, 0.108, 0.22);
  rockerPivot.add(footMat);

  // --- Dashboard Console & Arcade Buttons ---
  const dashGroup = new THREE.Group();
  dashGroup.position.set(0, 0.48, 0.42);
  dashGroup.rotation.x = -0.35;
  rockerPivot.add(dashGroup);

  const dashShell = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.26, 0.18),
    cheapBluePlastic,
  );
  dashShell.castShadow = true;
  dashGroup.add(dashShell);

  const dashGraphic = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.21),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.goatDashboardMap,
      roughness: 0.35,
      emissive: 0x163830,
      emissiveIntensity: 0.45,
    }),
  );
  dashGraphic.position.set(0, 0.01, -0.094);
  dashGraphic.rotation.y = Math.PI;
  dashGroup.add(dashGraphic);

  // 4 tactile candy-colored cheap arcade music buttons along the dashboard top
  const btnColors = [0xff3b3b, 0xffd22b, 0x2de062, 0x2ab8ff];
  btnColors.forEach((hex, idx) => {
    const btn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.036, 0.032, 16),
      new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.28,
        emissive: hex,
        emissiveIntensity: 0.35,
      }),
    );
    btn.position.set(-0.18 + idx * 0.12, 0.14, 0.01);
    dashGroup.add(btn);
  });

  // --- Cheap Red Plastic Steering Wheel ---
  const steeringColumn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.042, 0.28, 14),
    cheapBluePlastic,
  );
  steeringColumn.position.set(0, 0.57, 0.34);
  steeringColumn.rotation.x = Math.PI / 2 - 0.48;
  rockerPivot.add(steeringColumn);

  const steeringWheel = new THREE.Group();
  steeringWheel.position.set(0, 0.65, 0.25);
  steeringWheel.rotation.x = -0.48;
  rockerPivot.add(steeringWheel);

  const wheelRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.165, 0.024, 12, 28),
    cheapRedPlastic,
  );
  wheelRim.castShadow = true;
  steeringWheel.add(wheelRim);

  // 3 spokes + central yellow cartoon horn cap
  for (let s = 0; s < 3; s++) {
    const ang = (s * Math.PI * 2) / 3 - Math.PI / 2;
    const spoke = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 0.15, 10),
      cheapRedPlastic,
    );
    spoke.position.set(Math.cos(ang) * 0.075, Math.sin(ang) * 0.075, 0);
    spoke.rotation.z = ang + Math.PI / 2;
    steeringWheel.add(spoke);
  }
  const hornCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.056, 0.034, 18),
    cheapYellowPlastic,
  );
  hornCap.rotation.x = Math.PI / 2;
  steeringWheel.add(hornCap);

  // Grip coordinates in rockerPivot local space for Emperor Qin Shi Huang's hands!
  const steeringLeftGripLocal = new THREE.Vector3(-0.16, 0.65, 0.25);
  const steeringRightGripLocal = new THREE.Vector3(0.16, 0.65, 0.25);

  // =========================================================================
  // 3. SCULPTED PLEASANT GOAT (喜羊羊) HEAD, WOOL CURLS, HORNS, COLLAR & BELL
  // =========================================================================
  const goatHeadGroup = new THREE.Group();
  goatHeadGroup.position.set(0, 0.68, 0.80);
  goatHeadGroup.scale.setScalar(0.84);
  goatHeadGroup.rotation.x = -0.05;
  rockerPivot.add(goatHeadGroup);

  // Sculpted organic face/cranium
  const goatHeadMesh = new THREE.Mesh(
    createSculptedGoatHeadGeometry(),
    sheepFacePlastic,
  );
  goatHeadMesh.castShadow = true;
  goatHeadMesh.receiveShadow = true;
  goatHeadGroup.add(goatHeadMesh);

  // Iconic fluffy Pleasant Goat white wool crown & curling forelock (羊毛卷发簇)
  const woolTufts: Array<[number, number, number, number]> = [
    [0, 0.29, 0.06, 0.165],
    [-0.14, 0.26, 0.03, 0.14],
    [0.14, 0.26, 0.03, 0.14],
    [0.05, 0.34, 0.16, 0.125], // signature front curled tuft!
    [-0.08, 0.33, 0.13, 0.115],
    [0.23, 0.17, -0.05, 0.125],
    [-0.23, 0.17, -0.05, 0.125],
    [0, 0.23, -0.17, 0.165],
    [-0.16, 0.16, -0.20, 0.145],
    [0.16, 0.16, -0.20, 0.145],
    [0, 0.05, -0.25, 0.165],
    [0, -0.09, -0.22, 0.145],
  ];
  for (const [wx, wy, wz, wr] of woolTufts) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(wr, 18, 14), cheapWhitePlastic);
    puff.position.set(wx, wy, wz);
    puff.castShadow = true;
    goatHeadGroup.add(puff);
  }

  // Curved cream-amber sheep horns flanking the wool curls
  for (const side of [-1, 1] as const) {
    const horn = new THREE.Mesh(createGoatHornGeometry(side), hornPlastic);
    horn.position.set(side * 0.21, 0.22, 0.02);
    horn.castShadow = true;
    goatHeadGroup.add(horn);

    // Cute floppy sculpted sheep ears (outer cream + inner pink)
    const earGroup = new THREE.Group();
    earGroup.position.set(side * 0.33, 0.05, -0.02);
    earGroup.rotation.z = side * -0.45;
    earGroup.rotation.y = side * -0.25;
    const earOuter = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 16, 12),
      sheepFacePlastic,
    );
    earOuter.scale.set(1.35, 0.58, 0.38);
    earGroup.add(earOuter);

    const earInner = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0xf2a5a8, roughness: 0.65 }),
    );
    earInner.scale.set(1.25, 0.45, 0.25);
    earInner.position.set(0, -0.005, 0.026);
    earGroup.add(earInner);
    goatHeadGroup.add(earGroup);
  }

  // Glossy oversized Pleasant Goat cartoon eyes (cleanly proud of the sculpted face!)
  const glossyBlackMat = new THREE.MeshStandardMaterial({
    color: 0x0b0c10,
    roughness: 0.12,
    metalness: 0.05,
  });
  const glossyWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.14,
    metalness: 0.02,
  });
  const blushMat = new THREE.MeshStandardMaterial({
    color: 0xf47a87,
    roughness: 0.62,
  });

  for (const side of [-1, 1] as const) {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * 0.115, 0.045, 0.312);
    eyeGroup.rotation.y = side * 0.24;
    goatHeadGroup.add(eyeGroup);

    // Dark cartoon eye outline ring
    const outline = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 14), glossyBlackMat);
    outline.scale.set(0.84, 1.08, 0.28);
    outline.position.z = -0.004;
    eyeGroup.add(outline);

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.080, 18, 14), glossyWhiteMat);
    sclera.scale.set(0.84, 1.08, 0.35);
    eyeGroup.add(sclera);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.048, 16, 12), glossyBlackMat);
    pupil.scale.set(0.82, 1.12, 0.42);
    pupil.position.set(-side * 0.012, -0.004, 0.022);
    eyeGroup.add(pupil);

    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), glossyWhiteMat);
    shine.position.set(-side * 0.026, 0.026, 0.042);
    eyeGroup.add(shine);

    // Painted cheerful curved eyebrow
    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.048, 0.122, 0.012),
      new THREE.Vector3(0, 0.142, 0.022),
      new THREE.Vector3(0.048, 0.124, 0.010),
    ]);
    const brow = new THREE.Mesh(
      new THREE.TubeGeometry(browCurve, 12, 0.011, 6, false),
      glossyBlackMat,
    );
    eyeGroup.add(brow);

    // Rosy cartoon cheek blush cleanly proud of plump cheek surface
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 10), blushMat);
    cheek.scale.set(1.22, 0.65, 0.22);
    cheek.position.set(side * 0.215, -0.068, 0.295);
    cheek.rotation.y = side * 0.48;
    goatHeadGroup.add(cheek);
  }

  // Cute pink nose & cheerful wide cartoon smile cleanly proud of the sheep muzzle!
  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.026, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xdf7b6c, roughness: 0.45 }),
  );
  nose.scale.set(1.25, 0.78, 0.85);
  nose.position.set(0, -0.045, 0.415);
  goatHeadGroup.add(nose);

  const smileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.105, -0.095, 0.372),
    new THREE.Vector3(-0.048, -0.142, 0.410),
    new THREE.Vector3(0.0, -0.148, 0.422),
    new THREE.Vector3(0.048, -0.142, 0.410),
    new THREE.Vector3(0.105, -0.095, 0.372),
  ]);
  const smileMesh = new THREE.Mesh(
    new THREE.TubeGeometry(smileCurve, 20, 0.013, 8, false),
    new THREE.MeshStandardMaterial({ color: 0xb8242e, roughness: 0.42 }),
  );
  goatHeadGroup.add(smileMesh);

  // Iconic Pleasant Goat Royal-Blue Neck Collar Ribbon + Swinging Brass Bell!
  const collarTorus = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.042, 14, 32),
    cheapBluePlastic,
  );
  collarTorus.position.set(0, 0.43, 0.74);
  collarTorus.rotation.x = Math.PI / 2 + 0.28;
  collarTorus.castShadow = true;
  rockerPivot.add(collarTorus);

  // Swinging bell pivot under the goat's chin
  const bellPivot = new THREE.Group();
  bellPivot.position.set(0, 0.38, 0.96);
  rockerPivot.add(bellPivot);

  const bellLoop = new THREE.Mesh(
    new THREE.TorusGeometry(0.022, 0.007, 8, 14),
    bellGoldMat,
  );
  bellPivot.add(bellLoop);

  const bellSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.072, 22, 18),
    bellGoldMat,
  );
  bellSphere.position.y = -0.075;
  bellSphere.castShadow = true;
  bellPivot.add(bellSphere);

  // Decorative equatorial groove ring around the bell
  const bellBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.073, 0.009, 8, 22),
    bellGoldMat,
  );
  bellBand.rotation.x = Math.PI / 2;
  bellBand.position.y = -0.075;
  bellPivot.add(bellBand);

  const bellSlot = new THREE.Mesh(
    new THREE.BoxGeometry(0.085, 0.016, 0.025),
    rubberMat,
  );
  bellSlot.position.set(0, -0.128, 0.045);
  bellPivot.add(bellSlot);

  // =========================================================================
  // 4. 24 COLORFUL BLINKING STREET-ARCADE LED DOME BULBS + 2 SYNCED LIGHTS
  // =========================================================================
  const bulbGeo = new THREE.SphereGeometry(0.028, 12, 10);
  const bulbSocketGeo = new THREE.CylinderGeometry(0.032, 0.035, 0.018, 12);

  const addLedBulb = (
    parent: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    rotX: number,
    rotZ: number,
    index: number,
  ) => {
    const [r, g, b] = LED_PALETTE[index % LED_PALETTE.length];
    const col = new THREE.Color(r, g, b);
    const mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 1.4,
      roughness: 0.18,
      metalness: 0.08,
    });
    ledMaterials.push(mat);

    const gNode = new THREE.Group();
    gNode.position.set(x, y, z);
    gNode.rotation.set(rotX, 0, rotZ);

    const socket = new THREE.Mesh(bulbSocketGeo, rustedSteelMat);
    gNode.add(socket);

    const dome = new THREE.Mesh(bulbGeo, mat);
    dome.position.y = 0.022;
    gNode.add(dome);

    parent.add(gNode);
  };

  let ledIdx = 0;
  // 6 bulbs along left flank rail & 6 bulbs along right flank rail
  for (let i = 0; i < 6; i++) {
    const z = -0.52 + i * 0.21;
    addLedBulb(rockerPivot, -0.54, 0.41, z, 0, Math.PI / 2 - 0.35, ledIdx++);
  }
  for (let i = 0; i < 6; i++) {
    const z = 0.53 - i * 0.21;
    addLedBulb(rockerPivot, 0.54, 0.41, z, 0, -Math.PI / 2 + 0.35, ledIdx++);
  }
  // 6 bulbs in a cheerful arc across the sheep's front chest / collar
  for (let i = 0; i < 6; i++) {
    const a = -0.95 + (i / 5) * 1.9;
    addLedBulb(
      rockerPivot,
      Math.sin(a) * 0.44,
      0.34 - Math.cos(a) * 0.06,
      0.66 + Math.cos(a) * 0.34,
      Math.PI / 2,
      -a * 0.5,
      ledIdx++,
    );
  }
  // 6 bulbs along the static base pedestal yellow trim skirt
  for (let i = 0; i < 6; i++) {
    const x = -0.45 + i * 0.18;
    addLedBulb(baseGroup, x, 0.41, 0.72, Math.PI / 2, 0, ledIdx++);
  }

  // Two synchronized dynamic PointLights casting shifting colorful kiddie-ride light
  // onto Qin Shi Huang's black silk brocade and the palace stone steps!
  const ledLightA = new THREE.PointLight(0xff2a44, 3.6, 8.5, 1.6);
  ledLightA.position.set(-0.72, 0.72, 0.62);
  rockerPivot.add(ledLightA);

  const ledLightB = new THREE.PointLight(0x22ddff, 3.6, 8.5, 1.6);
  ledLightB.position.set(0.72, 0.72, 0.62);
  rockerPivot.add(ledLightB);

  const updateVisuals: KiddieRideRig['updateVisuals'] = ({
    ridePitch,
    rideRoll,
    rideYaw,
    rideHeave,
    vibration,
    steeringAngle,
    bellSwing,
    ledIntensities,
    colorA,
    colorB,
  }) => {
    rockerPivot.position.set(vibration * 0.6, 0.72 + rideHeave + vibration, 0.02);
    rockerPivot.rotation.set(ridePitch, rideYaw, rideRoll);

    // Rubber bellows tilts & compresses half as much to bridge base to rocker smoothly
    bellowsGroup.rotation.set(ridePitch * 0.52, 0, rideRoll * 0.52);
    bellowsGroup.scale.y = 1 + rideHeave * 2.4;

    // Steering wheel slight turn
    steeringWheel.rotation.z = steeringAngle;

    // Pleasant Goat brass bell swings dynamically!
    bellPivot.rotation.x = bellSwing;
    bellPivot.rotation.z = -rideRoll * 1.4;

    // Update all 24 flashing LED domes (keep emissive saturated so colors stay vibrant red/green/cyan/yellow!)
    for (let i = 0; i < ledMaterials.length; i++) {
      const intensity = ledIntensities[i % ledIntensities.length] ?? 0.5;
      ledMaterials[i].emissiveIntensity = 0.12 + intensity * 1.65;
    }

    // Update dynamic dreamcore colorful bounce lights
    ledLightA.color.setRGB(colorA[0], colorA[1], colorA[2]);
    ledLightB.color.setRGB(colorB[0], colorB[1], colorB[2]);
  };

  return {
    root,
    rockerPivot,
    steeringWheel,
    bellowsGroup,
    bellPivot,
    ledMaterials,
    ledLightA,
    ledLightB,
    steeringLeftGripLocal,
    steeringRightGripLocal,
    updateVisuals,
  };
}
