import * as THREE from 'three';
import {
  group,
  mergeGeos,
  mesh,
  roundedBox,
  sphere,
  sweepGeometry,
  torus,
  xform,
} from '../core/geometry.js';

/**
 * A stylised terracotta guardian, ~2.05 m tall, built from a few merged meshes
 * so each statue is only three draw calls. Four are placed around the dais.
 */
export function createWarriorTemplate(materials) {
  const T = materials.terracotta;
  const Tdark = T.clone();
  Tdark.color.set(0xbca896);
  Tdark.name = 'terracottaShade';

  const clay = [];
  const armor = [];
  const detail = [];

  // --- boots & legs ----------------------------------------------------------
  for (const s of [-1, 1]) {
    clay.push(
      xform(roundedBox(0.19, 0.11, 0.36, 0.045, 3), { pos: [s * 0.17, 0.06, 0.06] }),
    );
    // upturned clay toe
    clay.push(xform(sphere(0.105, 14, 10), { pos: [s * 0.17, 0.09, 0.23], scale: [0.85, 0.72, 1.05] }));
    // trouser legs
    clay.push(
      xform(sphere(0.135, 16, 12), { pos: [s * 0.17, 0.34, 0.0], scale: [0.9, 1.65, 0.92] }),
      xform(sphere(0.15, 16, 12), { pos: [s * 0.185, 0.64, 0.01], scale: [0.92, 1.2, 0.94] }),
    );
    // knee guard
    detail.push(xform(roundedBox(0.2, 0.13, 0.06, 0.03, 2), { pos: [s * 0.18, 0.62, 0.14] }));
  }

  // --- flared armoured tunic --------------------------------------------------
  clay.push(
    xform(new THREE.CylinderGeometry(0.265, 0.36, 0.66, 28, 3, true), {
      pos: [0, 0.78, 0],
      scale: [1.02, 1, 0.78],
    }),
  );
  // Close the tunic top/bottom with discs.
  clay.push(
    xform(new THREE.CylinderGeometry(0.36, 0.36, 0.035, 28), { pos: [0, 0.46, 0], scale: [1.02, 1, 0.78] }),
    xform(new THREE.CylinderGeometry(0.265, 0.265, 0.035, 28), { pos: [0, 1.1, 0], scale: [1.02, 1, 0.78] }),
  );
  // Pleat folds around the skirt.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.13;
    const r = 0.335;
    clay.push(
      xform(roundedBox(0.06, 0.54, 0.045, 0.022, 2), {
        pos: [Math.cos(a) * r * 1.02, 0.78, Math.sin(a) * r * 0.78],
        rot: [0, -a + Math.PI / 2, 0],
      }),
    );
  }
  // Front apron plate.
  detail.push(
    xform(roundedBox(0.3, 0.48, 0.05, 0.025, 3), { pos: [0, 0.78, 0.28] }),
    xform(roundedBox(0.375, 0.74, 0.035, 0.02, 2), { pos: [0, 0.8, -0.275] }),
  );

  // --- torso ------------------------------------------------------------------
  clay.push(
    xform(new THREE.CylinderGeometry(0.295, 0.265, 0.52, 26, 2), {
      pos: [0, 1.34, 0],
      scale: [1.02, 1, 0.68],
    }),
  );
  // Rounded shoulders / upper chest cap.
  clay.push(
    xform(sphere(0.3, 24, 16), { pos: [0, 1.54, 0], scale: [1.08, 0.58, 0.7] }),
  );
  // Lamellar chest plates (5 rows × 5 columns).
  for (let row = 0; row < 5; row++) {
    for (let col = -2; col <= 2; col++) {
      const y = 1.14 + row * 0.093;
      const x = col * 0.098;
      const z = 0.206 * Math.sqrt(Math.max(0.2, 1 - (x / 0.36) ** 2)) + 0.008;
      armor.push(
        xform(roundedBox(0.082, 0.078, 0.034, 0.014, 2), {
          pos: [x, y, z],
          rot: [-0.06, col * 0.14, 0],
        }),
      );
    }
  }
  // Back plates.
  for (let row = 0; row < 4; row++) {
    for (let col = -2; col <= 2; col++) {
      const y = 1.17 + row * 0.1;
      const x = col * 0.095;
      armor.push(
        xform(roundedBox(0.08, 0.078, 0.034, 0.014, 2), {
          pos: [x, y, -0.197],
          rot: [0.08, -col * 0.14, 0],
        }),
      );
    }
  }
  // Shoulder pauldrons.
  for (const s of [-1, 1]) {
    armor.push(
      xform(roundedBox(0.22, 0.11, 0.34, 0.05, 3), {
        pos: [s * 0.345, 1.56, 0],
        rot: [0, 0, s * -0.2],
      }),
      xform(roundedBox(0.18, 0.09, 0.3, 0.04, 2), {
        pos: [s * 0.39, 1.45, 0],
        rot: [0, 0, s * -0.3],
      }),
    );
  }
  // High collar and neck.
  armor.push(
    xform(torus(0.17, 0.038, 10, 28), { pos: [0, 1.62, 0], rot: [Math.PI / 2, 0, 0], scale: [1.15, 1, 0.85] }),
  );
  clay.push(xform(new THREE.CylinderGeometry(0.085, 0.1, 0.14, 16), { pos: [0, 1.67, 0] }));

  // --- belt -------------------------------------------------------------------
  armor.push(
    xform(new THREE.CylinderGeometry(0.3, 0.3, 0.085, 26, 1, true), {
      pos: [0, 1.06, 0],
      scale: [1.02, 1, 0.72],
    }),
    xform(roundedBox(0.15, 0.14, 0.05, 0.025, 2), { pos: [0, 1.05, 0.225] }),
  );
  // Hanging decorative cord + tassel at the left hip.
  detail.push(
    xform(roundedBox(0.065, 0.4, 0.03, 0.012, 2), { pos: [0.22, 0.83, 0.21], rot: [0.08, 0.12, 0.1] }),
    xform(sphere(0.06, 12, 8), { pos: [0.225, 0.61, 0.205], scale: [0.75, 1.3, 0.75] }),
  );

  // --- arms, hands resting forward --------------------------------------------
  for (const s of [-1, 1]) {
    clay.push(
      sweepGeometry(
        [
          [s * 0.37, 1.52, 0.0],
          [s * 0.44, 1.33, 0.07],
          [s * 0.43, 1.16, 0.17],
          [s * 0.35, 1.03, 0.29],
        ],
        { radiusFn: (t) => 0.088 - t * 0.015, radialSegments: 10, tubularSegments: 18 },
      ),
    );
    // Bracer.
    armor.push(
      xform(new THREE.CylinderGeometry(0.062, 0.076, 0.2, 14, 1, true), {
        pos: [s * 0.39, 1.1, 0.235],
        rot: [0.95, 0, s * 0.22],
      }),
    );
    // Hand.
    clay.push(
      xform(sphere(0.065, 14, 10), {
        pos: [s * 0.31, 0.98, 0.35],
        scale: [1.0, 1.2, 1.35],
        rot: [0.35, 0, s * 0.15],
      }),
    );
  }

  // --- head -------------------------------------------------------------------
  const head = [];
  clay.push(xform(sphere(0.165, 26, 18), { pos: [0, 1.86, 0.005], scale: [0.92, 1.07, 0.98] }));
  // Jaw/cheek block and nose.
  head.push(
    xform(sphere(0.13, 18, 12), { pos: [0, 1.79, 0.035], scale: [0.9, 0.8, 0.94] }),
    xform(roundedBox(0.05, 0.095, 0.065, 0.02, 2), { pos: [0, 1.855, 0.16], rot: [0.15, 0, 0] }),
    xform(roundedBox(0.19, 0.035, 0.04, 0.015, 2), { pos: [0, 1.905, 0.14] }),
    xform(roundedBox(0.075, 0.022, 0.03, 0.01, 2), { pos: [-0.075, 1.84, 0.148], rot: [0, 0, 0.14] }),
    xform(roundedBox(0.075, 0.022, 0.03, 0.01, 2), { pos: [0.075, 1.84, 0.148], rot: [0, 0, -0.14] }),
  );
  // Ears.
  for (const s of [-1, 1]) {
    head.push(
      xform(sphere(0.045, 12, 8), { pos: [s * 0.152, 1.85, 0.005], scale: [0.55, 1.3, 0.75] }),
    );
  }
  // Topknot to the right, with a tie.
  head.push(
    xform(sphere(0.078, 16, 12), { pos: [0.065, 2.055, -0.02], scale: [1, 1.15, 1] }),
    xform(torus(0.06, 0.018, 8, 20), { pos: [0.04, 2.01, -0.02], rot: [Math.PI / 2, 0, 0.5] }),
    // Hair band across forehead.
    xform(torus(0.15, 0.02, 8, 24, Math.PI), {
      pos: [0, 1.91, 0.005],
      rot: [Math.PI / 2, 0, 0],
      scale: [0.95, 1, 1],
    }),
  );
  // Moustache strokes.
  head.push(
    xform(roundedBox(0.085, 0.02, 0.024, 0.009, 2), { pos: [-0.05, 1.805, 0.152], rot: [0, 0, -0.35] }),
    xform(roundedBox(0.085, 0.02, 0.024, 0.009, 2), { pos: [0.05, 1.805, 0.152], rot: [0, 0, 0.35] }),
  );

  // --- assemble merged meshes -------------------------------------------------
  const root = group('terracottaGuardian');
  const clayMesh = mesh(mergeGeos(clay), T, { name: 'clayBody' });
  const armorMesh = mesh(mergeGeos(armor), Tdark, { name: 'clayArmor' });
  const detailMesh = mesh(mergeGeos(detail), T, { name: 'clayDetails' });
  const headMesh = mesh(mergeGeos(head), T, { name: 'clayHead' });
  root.add(clayMesh, armorMesh, detailMesh, headMesh);
  return root;
}

export function addWarriors(parent, materials, positions = []) {
  const template = createWarriorTemplate(materials);
  const out = [];
  for (const cfg of positions) {
    const w = template.clone(true);
    w.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    w.rotation.y = cfg.rotY ?? 0;
    const s = cfg.scale ?? 1;
    w.scale.setScalar(s);
    w.traverse((c) => {
      if (c.isMesh) {
        c.castShadow = true;
        c.receiveShadow = true;
      }
    });
    parent.add(w);
    out.push(w);
  }
  return out;
}
