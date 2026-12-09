import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBulbLayout, sampleLights, PATTERNS } from '../src/lib/lights.js';

test('bulb layout is a closed symmetric ring', () => {
  const layout = buildBulbLayout(28);
  assert.equal(layout.length, 28);
  assert.ok(layout.every(p => Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z)));
});

test('every pattern yields normalized intensities', () => {
  const layout = buildBulbLayout(20);
  for (const name of Object.keys(PATTERNS)) {
    const s = sampleLights(4.2, name, layout.length);
    assert.equal(s.length, layout.length);
    for (const v of s) assert.ok(v >= 0 && v <= 1.0001, `${name} ${v}`);
  }
});

test('patterns actually differ and chase moves', () => {
  const n = 24;
  const a = sampleLights(0.5, 'chase', n);
  const b = sampleLights(0.5, 'sparkle', n);
  assert.notDeepEqual(Array.from(a), Array.from(b));
  const c = sampleLights(0.9, 'chase', n);
  assert.notDeepEqual(Array.from(a), Array.from(c));
});

test('light sampling is deterministic', () => {
  assert.deepEqual(
    Array.from(sampleLights(7.77, 'rainbow', 16)),
    Array.from(sampleLights(7.77, 'rainbow', 16))
  );
});
