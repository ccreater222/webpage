import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPalaceLayout } from '../src/lib/palace.js';

test('palace layout has plausible dimensions', () => {
  const p = buildPalaceLayout();
  assert.ok(p.hall.width > 10 && p.hall.depth > 8 && p.hall.height > 5);
  assert.ok(p.dais.width > 2 && p.dais.height > 0.2);
  assert.ok(p.steps.length >= 3);
});

test('columns are symmetric about the central axis', () => {
  const p = buildPalaceLayout();
  assert.ok(p.columns.length >= 8);
  for (const c of p.columns) {
    assert.ok(Number.isFinite(c.x) && Number.isFinite(c.z) && c.height > 3);
  }
  const xs = p.columns.map(c => c.x);
  for (const x of xs) {
    assert.ok(xs.some(o => Math.abs(o + x) < 1e-9), `no mirror for ${x}`);
  }
});

test('lanterns and braziers are placed and finite', () => {
  const p = buildPalaceLayout();
  assert.ok(p.lanterns.length >= 4 && p.braziers.length >= 2);
  for (const l of [...p.lanterns, ...p.braziers]) {
    assert.ok([l.x, l.y, l.z].every(Number.isFinite));
  }
});

test('layout is deterministic', () => {
  assert.deepEqual(buildPalaceLayout(), buildPalaceLayout());
});
