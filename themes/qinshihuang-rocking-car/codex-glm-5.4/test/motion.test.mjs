import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleMotion, sampleRider, sampleOrnament, MOTION_DEFAULTS } from '../src/lib/motion.js';

test('motion stays inside safe angular range', () => {
  for (let t = 0; t < 60; t += 0.05) {
    const m = sampleMotion(t);
    assert.ok(Number.isFinite(m.roll) && Math.abs(m.roll) <= 0.30, `roll ${m.roll} at ${t}`);
    assert.ok(Math.abs(m.pitch) <= 0.20, `pitch ${m.pitch}`);
    assert.ok(m.energy >= 0 && m.energy <= 1.0001, `energy ${m.energy}`);
  }
});

test('motion is deterministic for a fixed seed', () => {
  const a = sampleMotion(3.21, { seed: 11 });
  const b = sampleMotion(3.21, { seed: 11 });
  const c = sampleMotion(3.21, { seed: 12 });
  assert.deepEqual(a, b);
  assert.notDeepEqual(a, c);
});

test('motion is not a plain sinusoid (nonlinear dwell)', () => {
  let nearExtreme = 0;
  const N = 4000;
  for (let i = 0; i < N; i++) {
    const m = sampleMotion(i * 0.01);
    if (Math.abs(m.roll) > 0.8 * MOTION_DEFAULTS.rollAmp) nearExtreme++;
  }
  assert.ok(nearExtreme / N > 0.2, `extreme dwell ratio ${nearExtreme / N}`);
});

test('rider lags and stays in range', () => {
  for (let t = 0; t < 30; t += 0.1) {
    const r = sampleRider(t, sampleMotion(t).roll);
    assert.ok(Math.abs(r.lean) < 0.5 && Math.abs(r.headPitch) < 0.6);
    assert.ok(Number.isFinite(r.sleeveSwing));
  }
});

test('ornament sway is bounded and deterministic', () => {
  const a = sampleOrnament(2.5, 0.4);
  assert.deepEqual(a, sampleOrnament(2.5, 0.4));
  assert.ok(Math.abs(a.swingX) < 0.6 && Math.abs(a.swingZ) < 0.6);
});
