import test from 'node:test';
import assert from 'node:assert/strict';
import {
  Spring,
  damp,
  ledBankCount,
  ledColorForBank,
  ledColors,
  ledIntensity,
  ledPointColor,
  rideMotion,
} from '../src/anim/motion.js';

test('rideMotion is smooth, bounded and genuinely non-sinusoidal', () => {
  let min = Infinity;
  let max = -Infinity;
  let maxStep = 0;
  let prev = rideMotion(0);
  const samples = [];

  for (let i = 0; i <= 2400; i++) {
    const t = i / 60;
    const m = rideMotion(t);
    assert.ok(Number.isFinite(m.pitch));
    assert.ok(Number.isFinite(m.roll));
    assert.ok(Number.isFinite(m.yaw));
    assert.ok(Number.isFinite(m.lift));
    assert.ok(Math.abs(m.pitch) < 0.2, `pitch ${m.pitch} out of range at ${t}`);
    assert.ok(Math.abs(m.roll) < 0.05);
    assert.ok(Math.abs(m.yaw) < 0.04);
    assert.ok(Math.abs(m.lift) < 0.04);
    min = Math.min(min, m.pitch);
    max = Math.max(max, m.pitch);
    if (i > 0) maxStep = Math.max(maxStep, Math.abs(m.pitch - prev.pitch));
    prev = m;
    if (i % 10 === 0) samples.push(m.pitch);
  }

  assert.ok(max - min > 0.2, 'rocking amplitude should be visible');
  assert.ok(maxStep < 0.02, 'motion must stay smooth frame to frame');

  // A pure sine wave crosses its mean with evenly spaced, anti-symmetric lobes.
  // The ride must not: compare the two halves of the signal and peak spacing.
  const mean = samples.reduce((a, b) => a + b, 0) / samples.length;
  const centered = samples.map((v) => v - mean);
  const firstHalf = centered.slice(0, Math.floor(centered.length / 2));
  const secondHalf = centered.slice(Math.floor(centered.length / 2));
  let asymmetry = 0;
  for (let i = 0; i < Math.min(firstHalf.length, secondHalf.length); i++) {
    asymmetry += Math.abs(firstHalf[i] + secondHalf[i]);
  }
  asymmetry /= Math.min(firstHalf.length, secondHalf.length);
  assert.ok(asymmetry > 0.005, 'half-wave symmetry should be broken');

  // The two swing lobes should have meaningfully different amplitudes.
  const forwardPeak = Math.max(...samples);
  const backwardPeak = Math.min(...samples);
  assert.ok(
    Math.abs(Math.abs(forwardPeak) - Math.abs(backwardPeak)) > 0.006,
    'front and back swings should differ',
  );
});

test('rideMotion is deterministic and continuous under large time jumps', () => {
  const a = rideMotion(12.345);
  const b = rideMotion(12.345);
  assert.deepEqual(a, b);
  const near = rideMotion(400.0001);
  const far = rideMotion(400.0168);
  assert.ok(Math.abs(near.pitch - far.pitch) < 0.02);
});

test('Spring converges critically-damped-ish without exploding', () => {
  const spring = new Spring(0, { stiffness: 90, damping: 14, mass: 1 });
  let peak = 0;
  for (let i = 0; i < 600; i++) {
    const v = spring.step(1, 1 / 60);
    assert.ok(Number.isFinite(v));
    peak = Math.max(peak, Math.abs(v));
  }
  assert.ok(Math.abs(spring.value - 1) < 0.01, `value settled at ${spring.value}`);
  assert.ok(Math.abs(spring.velocity) < 0.05);
  assert.ok(peak < 2.0, 'no massive overshoot');

  const fast = new Spring(0, { stiffness: 180, damping: 9, mass: 1 });
  for (let i = 0; i < 300; i++) fast.step(1, 1 / 60);
  assert.ok(Math.abs(fast.value - 1) < 0.01);
});

test('Spring handles zero, negative and huge dt gracefully', () => {
  const s = new Spring(0, { stiffness: 60, damping: 12 });
  s.step(1, 0);
  assert.equal(s.value, 0);
  s.step(1, -1);
  assert.ok(Number.isFinite(s.value));
  s.step(-2, 10);
  assert.ok(Number.isFinite(s.value));
  s.reset(3);
  assert.equal(s.value, 3);
  assert.equal(s.velocity, 0);
});

test('damp is frame-rate independent', () => {
  const a = damp(0, 1, 6, 1 / 30);
  let b = 0;
  for (let i = 0; i < 2; i++) b = damp(b, 1, 6, 1 / 60);
  assert.ok(Math.abs(a - b) < 1e-12);
  assert.equal(damp(2, 2, 6, 0.1), 2);
});

test('LED banks cover every colour and chase in a deterministic pattern', () => {
  assert.equal(ledBankCount, ledColors.length * 4);
  const seen = new Set();
  for (let bank = 0; bank < ledBankCount; bank++) seen.add(ledColorForBank(bank));
  assert.equal(seen.size, ledColors.length);

  for (let bank = 0; bank < ledBankCount; bank++) {
    let min = Infinity;
    let max = -Infinity;
    for (let i = 0; i < 400; i++) {
      const v = ledIntensity(i / 60, bank);
      assert.ok(v >= 0 && v <= 1.4, `intensity ${v} out of range`);
      min = Math.min(min, v);
      max = Math.max(max, v);
    }
    assert.ok(max - min > 0.25, `bank ${bank} should visibly flash`);
    assert.equal(ledIntensity(3.21, bank), ledIntensity(3.21, bank));
  }

  // At a chase step one quadrant is much brighter than the opposite one.
  const spread = Math.max(...[0, 1, 2, 3].map((g) => ledIntensity(0.0, g)))
    - Math.min(...[0, 1, 2, 3].map((g) => ledIntensity(0.0, g)));
  assert.ok(spread > 0.35, `expected chase contrast, got ${spread}`);
});

test('LED point colours cycle through the toy palette', () => {
  const set = new Set();
  for (let i = 0; i < 120; i++) set.add(ledPointColor(i / 30).join(','));
  assert.ok(set.size >= 3, 'point colour should cycle');
  const c = ledPointColor(1.23);
  assert.equal(c.length, 3);
  for (const v of c) assert.ok(v >= 0 && v <= 1);
});
