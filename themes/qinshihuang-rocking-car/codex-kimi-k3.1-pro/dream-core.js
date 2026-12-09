(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DreamCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  class RockingMachine {
    constructor() {
      this.running = true;
      this.targetAmplitude = 0.115;
      this.angle = 0;
      this.velocity = 0;
      this.phase = 0;
    }

    sample(time) {
      return {
        angle: this.angle,
        lift: Math.abs(this.angle) * 0.09 + Math.sin(this.phase * 2) * 0.005,
        sway: Math.sin(this.phase * 0.47) * 0.015,
      };
    }

    step(dt, time) {
      dt = Math.min(Math.max(dt, 0), 1 / 30);
      this.phase += dt * 3.35;
      const drive = this.running ? Math.sin(this.phase) + 0.19 * Math.sin(this.phase * 2.07 + 0.4) : 0;
      const restoring = -29 * this.angle - 3.6 * this.velocity;
      const acceleration = restoring + drive * 24;
      this.velocity += acceleration * dt;
      this.angle += this.velocity * dt;
      if (!this.running) this.angle *= 1 - dt * 1.8;
      this.angle = Math.max(-0.19, Math.min(0.19, this.angle));
      return this.sample(time);
    }
  }

  class RiderFollower {
    constructor() {
      this.pelvis = 0;
      this.pelvisVelocity = 0;
      this.torso = 0;
      this.torsoVelocity = 0;
    }

    step(source, dt) {
      dt = Math.min(Math.max(dt, 0), 1 / 30);
      this.pelvisVelocity += ((source * 0.62 - this.pelvis) * 44 - this.pelvisVelocity * 8.2) * dt;
      this.pelvis += this.pelvisVelocity * dt;
      const target = this.pelvis * 1.3 - this.pelvisVelocity * 0.075;
      this.torsoVelocity += ((target - this.torso) * 30 - this.torsoVelocity * 5.4) * dt;
      this.torso += this.torsoVelocity * dt;
      return { pelvis: this.pelvis, torso: this.torso };
    }
  }

  const MELODY = [
    { midi: 72, beats: 1 }, { midi: 76, beats: 1 }, { midi: 79, beats: 1 }, { midi: 76, beats: 1 },
    { midi: 74, beats: 1 }, { midi: 72, beats: 0.5 }, { midi: 74, beats: 0.5 }, { midi: 76, beats: 2 },
    { midi: 74, beats: 1 }, { midi: 76, beats: 1 }, { midi: 77, beats: 1 }, { midi: 74, beats: 1 },
    { midi: 72, beats: 1 }, { midi: 69, beats: 0.5 }, { midi: 72, beats: 0.5 }, { midi: 72, beats: 2 },
    { midi: 76, beats: 0.5 }, { midi: 79, beats: 0.5 }, { midi: 81, beats: 1 }, { midi: 79, beats: 1 },
    { midi: 76, beats: 1 }, { midi: 74, beats: 1 }, { midi: 72, beats: 2 },
    { midi: 74, beats: 1 }, { midi: 76, beats: 1 }, { midi: 72, beats: 1 }, { midi: 69, beats: 1 },
    { midi: 72, beats: 2 }, { rest: true, beats: 2 },
  ];

  function melodyAt(seconds, bpm = 92) {
    const beatsPerSecond = bpm / 60;
      const totalBeats = MELODY.reduce((sum, note) => sum + note.beats, 0);
    const absoluteBeat = seconds * beatsPerSecond;
    let beat = Math.abs(absoluteBeat % totalBeats) < 1e-8 ? 0 : ((absoluteBeat % totalBeats) + totalBeats) % totalBeats;
    let cursor = 0;
    for (let index = 0; index < MELODY.length; index++) {
      const note = MELODY[index];
      if (beat < cursor + note.beats) return { ...note, index, beat, localBeat: beat - cursor };
      cursor += note.beats;
    }
    return { ...MELODY[MELODY.length - 1], index: MELODY.length - 1, beat, localBeat: MELODY[MELODY.length - 1].beats };
  }

  function lampIntensity(index, time, running = true) {
    if (!running) return 0.25 + 0.05 * Math.sin(time + index);
    const chase = Math.sin(time * 8.4 - index * 1.27);
    const flutter = Math.sin(time * 19.1 + index * 3.1) * 0.15;
    return 0.2 + 2.8 * Math.pow(Math.max(0, chase + flutter), 3);
  }

  function sample(options = {}) {
    const seconds = Number(options.seconds || 0);
    const steps = Math.min(Number(options.steps || 120), 20000);
    const machine = new RockingMachine();
    const rider = new RiderFollower();
    const frames = [];
    for (let i = 0; i < steps; i++) {
      const time = seconds + i / 60;
      const ride = machine.step(1 / 60, time);
      frames.push({ time, ride, rider: rider.step(ride.angle, 1 / 60), note: melodyAt(time) });
    }
    return frames;
  }

  return { RockingMachine, RiderFollower, MELODY, melodyAt, lampIntensity, sample };
});

if (typeof process !== 'undefined' && process.argv && /dream-core\.js$/.test(process.argv[1] || '')) {
  const args = process.argv.slice(2);
  const command = args.find(arg => !arg.startsWith('--')) || 'motion';
  const option = (name, fallback) => {
    const index = args.indexOf(name);
    return index === -1 ? fallback : args[index + 1];
  };
  const DreamCore = module.exports;
  const result = command === 'melody'
    ? { notes: DreamCore.MELODY, at: DreamCore.melodyAt(Number(option('--seconds', 0))) }
    : DreamCore.sample({ seconds: Number(option('--seconds', 0)), steps: Number(option('--steps', 120)) });
  process.stdout.write(JSON.stringify(result, null, args.includes('--json') ? 2 : 0) + '\n');
}
