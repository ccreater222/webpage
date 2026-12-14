/**
 * Pure motion + timing logic for the dream ride.
 *
 * Nothing in this file imports Three.js so the feel of the ride can be
 * unit-tested without a browser. The scene layer converts these signals
 * into rotations and shader/light inputs.
 */

const TAU = Math.PI * 2;

export const RIDE_BPM = 132;

/** Saturated, cheap-toy LED colours (linear-ish RGB used by point lights). */
export const ledColors = [
  [1.0, 0.07, 0.26], // 桃红
  [0.02, 0.68, 1.0], // 青蓝
  [1.0, 0.78, 0.07], // 柠檬黄
  [0.2, 1.0, 0.16], // 草绿
  [0.56, 0.2, 1.0], // 葡萄紫
];

/** 5 colours × 4 quadrants around the ride. */
export const ledBankCount = ledColors.length * 4;

export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Frame-rate independent exponential smoothing. */
export function damp(current, target, lambda, dt) {
  if (!(dt > 0)) return current;
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

/**
 * A small damped spring for secondary motion (head, tassels, beard, sleeves).
 * Sub-steps keep it stable even when the frame time spikes.
 */
export class Spring {
  constructor(value = 0, { stiffness = 90, damping = 13, mass = 1 } = {}) {
    this.value = value;
    this.velocity = 0;
    this.target = value;
    this.stiffness = Math.max(0.001, stiffness);
    this.damping = Math.max(0, damping);
    this.mass = Math.max(0.001, mass);
  }

  reset(value = 0) {
    this.value = value;
    this.target = value;
    this.velocity = 0;
    return this;
  }

  step(target, dt) {
    const safeDt = clamp(Number.isFinite(dt) ? dt : 0, 0, 0.25);
    if (safeDt <= 0) return this.value;

    this.target = target;
    const steps = Math.max(1, Math.ceil(safeDt / (1 / 120)));
    const h = safeDt / steps;
    const k = this.stiffness;
    const c = this.damping;
    const m = this.mass;

    for (let i = 0; i < steps; i++) {
      const force = -k * (this.value - target) - c * this.velocity;
      this.velocity += (force / m) * h;
      this.value += this.velocity * h;
    }

    return this.value;
  }
}

/**
 * Nonlinear rocking motion of the whole kiddie ride.
 *
 * The main swing is pushed off-centre by a 2nd harmonic, a hidden 3rd
 * harmonic and a very slow 0.37× drift. A tanh term makes the stops softer,
 * a quadratic term makes the forward lurch hit harder, and a rare Gaussian-ish
 * "kick" adds a surge of excitement twice per drift cycle. No pure sine here.
 */
export function rideMotion(t) {
  const th = t * 2.24; // ~2.8 s per full rock
  const s =
    Math.sin(th) +
    0.22 * Math.sin(2 * th + 0.62) +
    0.09 * Math.sin(3 * th + 1.9) +
    0.07 * Math.sin(0.37 * th + 0.4);

  const pitch =
    0.086 * s +
    0.032 * Math.tanh(s * 1.25) +
    0.007 * s * s * Math.sign(s) +
    0.006 * Math.pow(0.5 + 0.5 * Math.sin(th + 0.9), 10);

  const kick = Math.pow(0.5 + 0.5 * Math.sin(th * 0.5 + 0.4), 18);
  const roll =
    0.022 * Math.sin(0.5 * th + 1.2) +
    0.009 * Math.sin(1.3 * th + 0.4) +
    0.004 * Math.sin(th + 2.2);
  const yaw = 0.016 * Math.sin(0.5 * th + 2.6) + 0.007 * Math.sin(1.1 * th + 0.7);
  const lift = 0.008 * Math.sin(2 * th + 0.9) + 0.016 * kick;

  return { pitch, roll, yaw, lift, rockers: Math.sin(th), phase: th, kick };
}

/** Which palette colour a LED bank belongs to. */
export function ledColorForBank(bank) {
  const b = ((bank % ledBankCount) + ledBankCount) % ledBankCount;
  return Math.floor(b / 4);
}

/**
 * Cheap marquee-light chase, synced to the 132 BPM loop.
 * Two quadrants are stepped through per beat, colours alternate on eighth
 * notes, and every bar starts with a brief all-on accent. A deterministic
 * hi-frequency flicker gives the "bad wiring" feel without ever going dark.
 */
export function ledIntensity(t, bank, { bpm = RIDE_BPM } = {}) {
  const beat = t * (bpm / 60);
  const color = ledColorForBank(bank);
  const group = ((bank % 4) + 4) % 4;

  const pos = ((beat * 2) % 4 + 4) % 4;
  const dist = Math.min(Math.abs(group - pos), 4 - Math.abs(group - pos));
  const chase = Math.exp(-dist * dist * 1.7);
  const pulse = Math.pow(0.5 + 0.5 * Math.cos(TAU * beat), 2.2);
  const colorBias = color % 2 === 0 ? 1 : 0.84;
  const eighth = Math.floor(beat * 2) + color;
  const alternate = eighth % 2 === 0 ? 1 : 0.68;
  const accent = Math.floor(beat) % 8 === 0 && beat % 1 < 0.32 ? 0.26 : 0;
  const flicker =
    0.87 + 0.13 * Math.sin(t * 31.0 + bank * 2.17) * Math.sin(t * 11.3 + bank * 0.7 + 0.5);

  const value = (0.11 + 0.84 * chase * colorBias + 0.36 * pulse * alternate + accent) * flicker;
  return clamp(value, 0.05, 1.4);
}

/** Slowly cycling light colour for the three coloured practicals near the ride. */
export function ledPointColor(t, { bpm = RIDE_BPM } = {}) {
  const beat = t * (bpm / 60);
  const index = Math.floor(beat / 2) % ledColors.length;
  const next = (index + 1) % ledColors.length;
  const mix = smoothstep(0.72, 1, (beat / 2) % 1);
  return ledColors[index].map((v, i) => clamp(lerp(v, ledColors[next][i], mix), 0, 1));
}
