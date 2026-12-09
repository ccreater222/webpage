/**
 * Pure, deterministic non-linear kinematics and LED chaser state machine
 * for the Pleasant Goat kiddie ride and Emperor Qin Shi Huang's secondary motion.
 * Zero Three.js / DOM dependencies so it runs fast in node:test.
 */

export type RideIntensity = 'gentle' | 'classic' | 'turbo';

export interface KinematicsConfig {
  running: boolean;
  intensity: RideIntensity;
  ledCount: number;
}

export interface SpringChannel {
  value: number;
  velocity: number;
}

export interface KinematicsState {
  time: number;
  camPhase: number;
  coinBoostTimer: number; // seconds remaining of coin-insert surge
  coinsInserted: number;
  // Ride pose
  ridePitch: number;       // radians, forward (+) / backward (-)
  rideRoll: number;        // radians, worn bushing lateral wobble
  rideYaw: number;         // radians, slight twist
  rideHeave: number;       // meters vertical bounce
  chassisVibration: number;// meters high-freq motor buzz
  steeringAngle: number;   // radians slight wheel wiggle
  // Emperor secondary spring-damper channels (前仰后合)
  torsoPitch: SpringChannel;
  torsoRoll: SpringChannel;
  headPitch: SpringChannel;
  tasselFront: SpringChannel; // 十二旒前旒 pendulum
  tasselBack: SpringChannel;  // 十二旒后旒 pendulum
  pendantSwing: SpringChannel;// 组玉佩 sway
  bellSwing: SpringChannel;   // 喜羊羊铃铛 sway
  // Previous ride pitch for acceleration computation
  prevRidePitch: number;
  prevRidePitchVel: number;
  // LED chaser outputs (0..1 intensity per bulb)
  ledIntensities: number[];
  // Dominant RGB tint for synced dynamic point lights (r, g, b in 0..1)
  activeLightColorA: [number, number, number];
  activeLightColorB: [number, number, number];
}

export const LED_PALETTE: ReadonlyArray<[number, number, number]> = [
  [1.0, 0.14, 0.22], // street-side crimson red
  [1.0, 0.78, 0.08], // warm amber yellow
  [0.12, 0.94, 0.42], // bright emerald green
  [0.12, 0.82, 1.0], // electric cyan
  [0.98, 0.22, 0.85], // magenta pink
  [1.0, 0.48, 0.08], // tangerine orange
];

export function createInitialKinematicsState(ledCount = 24): KinematicsState {
  return {
    time: 0,
    camPhase: 0,
    coinBoostTimer: 0,
    coinsInserted: 1,
    ridePitch: 0,
    rideRoll: 0,
    rideYaw: 0,
    rideHeave: 0,
    chassisVibration: 0,
    steeringAngle: 0,
    torsoPitch: { value: 0, velocity: 0 },
    torsoRoll: { value: 0, velocity: 0 },
    headPitch: { value: 0, velocity: 0 },
    tasselFront: { value: 0, velocity: 0 },
    tasselBack: { value: 0, velocity: 0 },
    pendantSwing: { value: 0, velocity: 0 },
    bellSwing: { value: 0, velocity: 0 },
    prevRidePitch: 0,
    prevRidePitchVel: 0,
    ledIntensities: new Array(ledCount).fill(0),
    activeLightColorA: [...LED_PALETTE[0]] as [number, number, number],
    activeLightColorB: [...LED_PALETTE[3]] as [number, number, number],
  };
}

export function triggerCoinInsert(state: KinematicsState): void {
  state.coinsInserted += 1;
  state.coinBoostTimer = 7.5;
  // Give a playful physical kick when coin engages the motor clutch
  state.torsoPitch.velocity -= 0.45;
  state.tasselFront.velocity += 1.2;
  state.tasselBack.velocity += 1.0;
  state.bellSwing.velocity += 1.6;
}

/**
 * Computes an asymmetric, non-linear mechanical cam-crank waveform for the kiddie ride.
 * Real coin-operated rides climb slower under electric motor load, pause slightly near
 * apex, drop faster under gravity, and hit an elastic coil-spring rebound at the bottom.
 */
export function evaluateNonLinearCamWave(phase: number): {
  pitchNorm: number;
  heaveNorm: number;
  rollNorm: number;
} {
  // Normalize phase into [0, 2*PI)
  const twoPi = Math.PI * 2;
  const p = ((phase % twoPi) + twoPi) % twoPi;

  // Warp phase so upward climb takes ~56% of cycle (motor torque drag) and drop takes ~44%
  const warped = p + 0.28 * Math.sin(p) - 0.11 * Math.sin(2 * p);

  // Primary asymmetric pitch curve: flat-ish hesitation at apex, sharper dip & elastic bounce
  const fundamental = Math.sin(warped);
  const secondHarmonic = 0.24 * Math.sin(2 * warped - 0.55);
  const springBounce = 0.11 * Math.sin(3 * warped + 0.4) * Math.max(0, -fundamental);
  const cubicSnap = 0.14 * fundamental * fundamental * fundamental;

  const pitchNorm = (fundamental + secondHarmonic + springBounce + cubicSnap) / 1.38;

  // Vertical heave lags slightly behind pitch and has double-peak spring compression
  const heaveNorm =
    0.68 * Math.sin(warped - 0.65) +
    0.26 * Math.cos(2 * warped - 0.35) +
    0.06 * Math.sin(4 * warped);

  // Worn rubber bushing causes subtle figure-8 lateral roll wobble at half/one-and-half harmonic
  const rollNorm =
    0.65 * Math.sin(p * 0.5 + 0.3) * (0.5 + 0.5 * Math.abs(fundamental)) +
    0.35 * Math.sin(2 * p + 1.1);

  return { pitchNorm, heaveNorm, rollNorm };
}

function stepSpring(
  ch: SpringChannel,
  target: number,
  stiffness: number,
  damping: number,
  impulse: number,
  dt: number,
  clampMax: number,
): void {
  const force = (target - ch.value) * stiffness - ch.velocity * damping + impulse;
  ch.velocity += force * dt;
  ch.value += ch.velocity * dt;
  if (ch.value > clampMax) {
    ch.value = clampMax;
    if (ch.velocity > 0) ch.velocity *= -0.25;
  } else if (ch.value < -clampMax) {
    ch.value = -clampMax;
    if (ch.velocity < 0) ch.velocity *= -0.25;
  }
}

export function stepKinematics(
  state: KinematicsState,
  rawDt: number,
  config: KinematicsConfig,
): KinematicsState {
  // Clamp dt for stability during tab switches or slow software WebGL frames
  const dt = Math.min(Math.max(rawDt, 0.0001), 0.05);
  state.time += dt;

  if (state.coinBoostTimer > 0) {
    state.coinBoostTimer = Math.max(0, state.coinBoostTimer - dt);
  }

  const boostFactor = state.coinBoostTimer > 0
    ? 1 + 0.42 * Math.sin(Math.min(1, state.coinBoostTimer / 7.5) * Math.PI)
    : 1;

  const baseFreq =
    config.intensity === 'gentle'
      ? 2.8
      : config.intensity === 'turbo'
        ? 5.2
        : 3.9;
  const baseAmp =
    config.intensity === 'gentle'
      ? 0.145
      : config.intensity === 'turbo'
        ? 0.255
        : 0.205;

  let targetPitch = 0;
  let targetRoll = 0;
  let targetYaw = 0;
  let targetHeave = 0;
  let vibration = 0;
  let steeringTarget = 0;

  if (config.running) {
    // Non-linear angular speed variation (motor sags slightly when pushing heavy emperor uphill)
    const sagMod = 1 - 0.16 * Math.cos(state.camPhase);
    state.camPhase += dt * baseFreq * boostFactor * sagMod;

    const wave = evaluateNonLinearCamWave(state.camPhase);
    const amp = baseAmp * (1 + (boostFactor - 1) * 0.65);

    targetPitch = wave.pitchNorm * amp;
    targetHeave = wave.heaveNorm * (0.068 * (amp / 0.205));
    targetRoll = wave.rollNorm * (0.052 * (amp / 0.205));
    targetYaw = Math.sin(state.camPhase * 0.5 - 0.7) * 0.028 * boostFactor;
    // Slight motor chassis buzz
    vibration =
      (Math.sin(state.time * 47.0) * 0.6 + Math.sin(state.time * 83.0) * 0.4) *
      0.0022 *
      boostFactor;
    // Emperor occasionally nudges the cheap plastic steering wheel with dignified stiffness
    steeringTarget =
      Math.sin(state.camPhase * 0.5) * 0.22 + Math.sin(state.time * 0.9) * 0.08;
  }

  // Smooth exponential transition when toggling run/pause
  const blend = 1 - Math.exp(-9.5 * dt);
  state.ridePitch += (targetPitch - state.ridePitch) * blend;
  state.rideRoll += (targetRoll - state.rideRoll) * blend;
  state.rideYaw += (targetYaw - state.rideYaw) * blend;
  state.rideHeave += (targetHeave - state.rideHeave) * blend;
  state.chassisVibration = vibration;
  state.steeringAngle += (steeringTarget - state.steeringAngle) * (1 - Math.exp(-6.0 * dt));

  // Derive angular velocity & angular acceleration of ride pitch for inertial coupling
  const pitchVel = (state.ridePitch - state.prevRidePitch) / dt;
  const pitchAcc = (pitchVel - state.prevRidePitchVel) / dt;
  const clampedAcc = Math.max(-18, Math.min(18, pitchAcc));
  state.prevRidePitch = state.ridePitch;
  state.prevRidePitchVel = pitchVel;

  // Emperor Qin Shi Huang's torso rocks 前仰后合 with inertial lag & elastic whip!
  // When ride pitches forward (+), torso initially lags back (-acc), then lunges forward with exaggeration.
  const torsoTargetPitch = state.ridePitch * 0.78;
  stepSpring(
    state.torsoPitch,
    torsoTargetPitch,
    34.0,
    4.6,
    -clampedAcc * 0.22,
    dt,
    0.42,
  );

  stepSpring(
    state.torsoRoll,
    state.rideRoll * 0.9,
    28.0,
    4.8,
    0,
    dt,
    0.18,
  );

  // Head/neck has dignified counter-balance yet still nods & tilts noticeably with jolts
  const headTargetPitch = -state.torsoPitch.value * 0.22 + state.ridePitch * 0.42;
  stepSpring(
    state.headPitch,
    headTargetPitch,
    42.0,
    5.4,
    -clampedAcc * 0.28,
    dt,
    0.34,
  );

  // Crown 十二旒 jade bead tassels behave like hanging damped pendulums!
  // Gravity pulls them vertical (-totalHeadPitch), while angular acceleration whips them further
  const totalHeadWorldPitch = state.ridePitch + state.torsoPitch.value + state.headPitch.value;
  const tasselGravityTarget = -totalHeadWorldPitch * 0.92;
  stepSpring(
    state.tasselFront,
    tasselGravityTarget,
    46.0,
    2.6,
    -clampedAcc * 0.48 - state.torsoPitch.velocity * 0.35,
    dt,
    0.62,
  );
  stepSpring(
    state.tasselBack,
    tasselGravityTarget,
    41.0,
    2.4,
    -clampedAcc * 0.44 - state.torsoPitch.velocity * 0.3,
    dt,
    0.62,
  );

  // Jade belt pendant assemblage (组玉佩) & Pleasant Goat collar bell
  stepSpring(
    state.pendantSwing,
    -state.ridePitch * 0.85,
    36.0,
    2.8,
    -clampedAcc * 0.35,
    dt,
    0.55,
  );
  stepSpring(
    state.bellSwing,
    -state.ridePitch * 1.1,
    54.0,
    2.3,
    -clampedAcc * 0.55,
    dt,
    0.75,
  );

  // Colorful kiddie ride LED chaser pattern (classic 2000s Chinese street chase + coin strobe)
  const count = state.ledIntensities.length;
  const chaseSpeed = state.coinBoostTimer > 0 ? 11.0 : config.running ? 5.2 : 2.0;
  const phaseStep = state.time * chaseSpeed;
  const modeCycle = Math.floor(state.time / 5.5) % 3;

  for (let i = 0; i < count; i++) {
    let level: number;
    if (state.coinBoostTimer > 0) {
      // Celebratory fast rainbow chase + sparkle flash
      const wave = Math.sin(phaseStep * 1.5 - i * 0.72);
      const sparkle = Math.sin(state.time * 18.0 + i * 2.1) > 0.35 ? 1.0 : 0.25;
      level = Math.max(0.18, (wave * 0.5 + 0.5) * sparkle);
    } else if (modeCycle === 0) {
      // Classic running marquee chase (3 bulbs lit sliding around)
      const dist = ((i - phaseStep) % count + count) % count;
      level = dist < 3.2 ? 1.0 - dist * 0.22 : 0.14;
    } else if (modeCycle === 1) {
      // Alternating odd/even street-arcade blink
      const group = Math.floor(phaseStep * 0.65) % 2;
      const isLit = i % 2 === group;
      level = isLit ? 0.96 : 0.12;
    } else {
      // Dreamy overlapping wave pulse
      level = 0.22 + 0.78 * Math.pow(0.5 + 0.5 * Math.sin(phaseStep * 0.85 - i * 0.55), 2);
    }
    state.ledIntensities[i] = level;
  }

  // Compute smoothly cycling dominant RGB colors for the 2 dynamic LED point lights
  const paletteIdxA = Math.floor(state.time * (state.coinBoostTimer > 0 ? 4.2 : 1.7)) % LED_PALETTE.length;
  const paletteIdxB = (paletteIdxA + 3) % LED_PALETTE.length;
  const colorLerp = 1 - Math.exp(-8.0 * dt);
  for (let c = 0; c < 3; c++) {
    state.activeLightColorA[c] += (LED_PALETTE[paletteIdxA][c] - state.activeLightColorA[c]) * colorLerp;
    state.activeLightColorB[c] += (LED_PALETTE[paletteIdxB][c] - state.activeLightColorB[c]) * colorLerp;
  }

  return state;
}
