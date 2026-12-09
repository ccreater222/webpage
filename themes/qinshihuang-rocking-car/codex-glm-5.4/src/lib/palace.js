/**
 * Palace layout data. Pure and deterministic; the model layer reads this.
 * Units are metres. X is left/right (symmetry axis at x=0), Y up, Z depth
 * with +Z toward the viewer.
 */

export const PALACE_DEFAULTS = Object.freeze({
  width: 24,
  depth: 20,
  height: 9.6,
  daisWidth: 7.2,
  daisDepth: 5.6,
  daisHeight: 1.05,
  columnHeight: 7.4,
  columnRadius: 0.42,
  bayX: 5.0,
  bayZ: 5.0,
});

export function buildPalaceLayout(overrides = {}) {
  const d = { ...PALACE_DEFAULTS, ...overrides };
  const columns = [];
  // Perimeter columns: 5 x 4 grid, skipping the central front bay for the stair.
  const xs = [-2, -1, 0, 1, 2].map(k => k * d.bayX);
  const zs = [-1.5, -0.5, 0.5, 1.5].map(k => k * d.bayZ);
  for (const z of zs) {
    for (const x of xs) {
      if (z > 0 && x === 0) continue; // central stair opening
      columns.push({ x, z, height: d.columnHeight, radius: d.columnRadius });
    }
  }
  // Rear wall pilasters.
  for (const x of [-8.4, -3.2, 3.2, 8.4]) {
    columns.push({ x, z: -8.6, height: d.columnHeight * 0.94, radius: d.columnRadius * 0.8, pilaster: true });
  }

  const lanterns = [];
  for (const z of [-2.4, 2.6]) {
    for (const x of [-4.6, 4.6]) lanterns.push({ x, y: 5.4, z, phase: x * 0.3 + z });
  }
  lanterns.push({ x: 0, y: 6.1, z: -5.2, phase: 1.7 });

  const braziers = [
    { x: -5.2, y: 0, z: 4.6, phase: 0.4 },
    { x: 5.2, y: 0, z: 4.6, phase: 2.2 },
  ];

  const steps = [];
  for (let i = 0; i < 5; i++) {
    steps.push({ y: d.daisHeight * (i + 1) / 6, z: 2.4 + (5 - i) * 0.32, width: 2.2 - i * 0.06, depth: 0.34 });
  }

  const rails = [
    { x: 0, z: 2.9, w: 3.0, h: 1.0 },
  ];

  return {
    hall: { width: d.width, depth: d.depth, height: d.height },
    dais: { width: d.daisWidth, depth: d.daisDepth, height: d.daisHeight },
    columns,
    lanterns,
    braziers,
    steps,
    rails,
  };
}
