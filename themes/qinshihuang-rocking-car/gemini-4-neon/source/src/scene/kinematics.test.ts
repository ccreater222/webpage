import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialKinematicsState,
  evaluateNonLinearCamWave,
  stepKinematics,
  triggerCoinInsert,
} from './kinematics';

test('non-linear cam wave is asymmetric and bounded', () => {
  const samples = [];
  for (let i = 0; i < 64; i++) {
    const phase = (i / 64) * Math.PI * 2;
    samples.push(evaluateNonLinearCamWave(phase));
  }
  const pitches = samples.map((s) => s.pitchNorm);
  const maxPitch = Math.max(...pitches);
  const minPitch = Math.min(...pitches);

  assert.ok(maxPitch > 0.6 && maxPitch <= 1.25, `unexpected maxPitch ${maxPitch}`);
  assert.ok(minPitch < -0.6 && minPitch >= -1.25, `unexpected minPitch ${minPitch}`);

  // Verify waveform is genuinely non-sinusoidal (asymmetry between quarter-wave points)
  const q1 = evaluateNonLinearCamWave(Math.PI * 0.35).pitchNorm;
  const q3 = evaluateNonLinearCamWave(Math.PI * 1.35).pitchNorm;
  assert.ok(
    Math.abs(q1 + q3) > 0.05,
    `expected asymmetric cam wave, got q1=${q1}, q3=${q3}`,
  );
});

test('running kinematics produces rocking ride and lagged Emperor torso/tassel inertia', () => {
  const state = createInitialKinematicsState(24);
  let maxRidePitch = 0;
  let minRidePitch = 0;
  let maxTorsoPitch = 0;
  let maxTasselSwing = 0;

  for (let i = 0; i < 240; i++) {
    stepKinematics(state, 1 / 60, {
      running: true,
      intensity: 'classic',
      ledCount: 24,
    });
    maxRidePitch = Math.max(maxRidePitch, state.ridePitch);
    minRidePitch = Math.min(minRidePitch, state.ridePitch);
    maxTorsoPitch = Math.max(maxTorsoPitch, Math.abs(state.torsoPitch.value));
    maxTasselSwing = Math.max(maxTasselSwing, Math.abs(state.tasselFront.value));
  }

  assert.ok(maxRidePitch > 0.12, `ride should rock forward: ${maxRidePitch}`);
  assert.ok(minRidePitch < -0.12, `ride should rock backward: ${minRidePitch}`);
  assert.ok(maxTorsoPitch > 0.08, `Emperor torso should lean with ride: ${maxTorsoPitch}`);
  assert.ok(maxTasselSwing > 0.1, `crown tassels should swing dynamically: ${maxTasselSwing}`);
  assert.equal(state.ledIntensities.length, 24);
  assert.ok(state.ledIntensities.some((v) => v > 0.6), 'LEDs should illuminate');
});

test('coin insert increments coin counter, activates boost timer, and imparts physical kick', () => {
  const state = createInitialKinematicsState(24);
  const beforeCoins = state.coinsInserted;
  triggerCoinInsert(state);

  assert.equal(state.coinsInserted, beforeCoins + 1);
  assert.ok(state.coinBoostTimer > 7.0);
  assert.ok(Math.abs(state.torsoPitch.velocity) > 0.2);

  // Advance 8 seconds and verify boost decays smoothly back to 0
  for (let i = 0; i < 480; i++) {
    stepKinematics(state, 1 / 60, {
      running: true,
      intensity: 'classic',
      ledCount: 24,
    });
  }
  assert.equal(state.coinBoostTimer, 0);
});

test('paused ride settles back toward rest posture without NaN or blowup', () => {
  const state = createInitialKinematicsState(16);
  for (let i = 0; i < 90; i++) {
    stepKinematics(state, 1 / 60, { running: true, intensity: 'turbo', ledCount: 16 });
  }
  for (let i = 0; i < 360; i++) {
    stepKinematics(state, 1 / 60, { running: false, intensity: 'turbo', ledCount: 16 });
  }

  assert.ok(Math.abs(state.ridePitch) < 0.01, `ridePitch did not settle: ${state.ridePitch}`);
  assert.ok(Math.abs(state.torsoPitch.value) < 0.02, `torsoPitch did not settle: ${state.torsoPitch.value}`);
  assert.ok(Number.isFinite(state.tasselFront.value));
});
