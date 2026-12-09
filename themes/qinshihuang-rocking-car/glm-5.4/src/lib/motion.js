/**
 * Nonlinear rocking motion for the kiddie ride, and the rider's delayed follow.
 * Pure, deterministic, no dependencies.
 *
 * Design notes
 * - The base wave is phase-distorted, then squashed through tanh so the car
 *   "dwells" at the extremes like a heavy, under-powered motor.
 * - Three incommensurate modulators keep it from ever looking looped.
 * - A seeded hash supplies motor stutters without Math.random state.
 */

export const MOTION_DEFAULTS = Object.freeze({
  rollAmp: 0.235,
  pitchAmp: 0.085,
  baseFreq: 0.46,
  rollLag: 0.22,
  headLag: 0.35,
});

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Deterministic pseudo-random in [0,1) from an integer seed. */
export function hash01(n) {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

/** Slow amplitude envelope: the motor sags and recovers. */
export function amplitude(t, seed = 7) {
  const slow = 0.82 + 0.14 * Math.sin(t * 0.17 + 0.6) + 0.04 * Math.sin(t * 0.53 + 2.1);
  return slow;
}

/** Phase-distorted, frequency-modulated drive. Returns radians. */
export function drivePhase(t) {
  const mod =
    0.55 * Math.sin(t * 1.7) +
    0.31 * Math.sin(t * 2.31 + 1.3) +
    0.19 * Math.sin(t * 0.83 + 4.0);
  return MOTION_DEFAULTS.baseFreq * Math.PI * 2 * t + 0.42 * Math.sin(mod);
}

/**
 * Sample the ride at time t (seconds).
 * Returns { roll, pitch, bob, energy, phase, kick }.
 */
export function sampleMotion(t, opts = {}) {
  const seed = opts.seed ?? 7;
  const amp = amplitude(t, seed);
  const phase = drivePhase(t);
  // Phase warp: asymmetric rise/fall, like a real spring-loaded carriage.
  const warped = phase + 0.22 * Math.sin(phase * 2.0 + 0.4);
  const s = Math.sin(warped);
  // tanh shaping (0..1) adds a dwell at the extremes without discontinuity.
  const shaped = Math.tanh(1.7 * s) / Math.tanh(1.7);
  // Motor stutter: short decaying pulses at pseudo-random intervals.
  const pulseIdx = Math.floor(t / 0.37);
  const pulsePhase = (t / 0.37) % 1;
  const pulseAmp = (hash01(pulseIdx * 31 + seed) - 0.5) * 0.055;
  const kick = pulseAmp * Math.exp(-pulsePhase * 7) * Math.sin(pulsePhase * Math.PI * 3);
  const roll = MOTION_DEFAULTS.rollAmp * amp * shaped + kick;
  const pitch = MOTION_DEFAULTS.pitchAmp * amp * Math.tanh(1.3 * Math.sin(warped * 0.5 + 0.7)) / Math.tanh(1.3);
  const bob = 0.028 * amp * Math.sin(warped * 2.0 + 1.1);
  const energy = clamp(Math.abs(shaped) * 0.85 + Math.abs(kick) * 6, 0, 1);
  return { roll, pitch, bob, energy, phase: warped, kick };
}

/**
 * The rider follows with a lag. `roll` is the carriage angle at time t.
 * Head lags further and nods from inertia; sleeves drag behind.
 */
export function sampleRider(t, roll) {
  const lag = MOTION_DEFAULTS.rollLag;
  const headLag = MOTION_DEFAULTS.headLag;
  const lean = roll * 0.78 + 0.03 * Math.sin(t * 1.9);
  const headPitch = 0.42 * roll + 0.06 * Math.sin(t * 2.3 - headLag) + 0.018 * Math.sin(t * 5.1);
  const headRoll = 0.55 * roll + 0.02 * Math.sin(t * 1.7 + 1.2);
  const sleeveSwing = 0.16 * Math.sin(t * 1.55 - 0.7) + 0.5 * roll;
  const shoulderTwist = 0.12 * Math.sin(t * 1.1 + 0.3);
  return { lean, headPitch, headRoll, sleeveSwing, shoulderTwist, lag, headLag };
};

/**
 * Pendulum sway for the mianliu (jade bead strings) and tassels.
 * `drive` is carriage angular velocity, `phase` the current drive phase.
 */
export function sampleOrnament(phase, drive) {
  const swingX = 0.16 * Math.sin(phase * 1.0 + 1.6) + 0.9 * drive;
  const swingZ = 0.11 * Math.sin(phase * 0.5 + 0.3) + 0.35 * drive;
  return { swingX: clamp(swingX, -0.5, 0.5), swingZ: clamp(swingZ, -0.5, 0.5) };
};
