import { BPM, LOOP_SECONDS, buildLoop, midiToFreq } from './score.js';

/**
 * A tiny, deliberately cheap-sounding toy band synthesized live with Web Audio.
 * Nothing is loaded from disk: toy piano, xylophone, music-box bell, rubbery
 * bass, reed organ "oom-pah" and a fizzy shaker, squeezed through a band-limited
 * "speaker" with waveshaper grit, wow-and-flutter delay and tape hiss.
 *
 * The loop is phase-aligned to the visual clock passed to start(phaseSeconds)
 * so the marquee lights and the melody share the same beat.
 */
export class DreamMusic {
  constructor() {
    this.ctx = null;
    this.graph = null;
    this.playing = false;
    this.interval = null;
    this.loop = buildLoop();
    this.activeSources = new Set();
    this.loopIndex = 0;
    this.musicTime0 = 0;
    this.nextLoopStart = 0;
    this.masterTarget = 1.08;
    this.lastError = null;
    this._tick = this._tick.bind(this);
  }

  get supported() {
    return typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
  }

  get isPlaying() {
    return this.playing;
  }

  get beat() {
    // Beat position in seconds for visual sync.
    if (!this.ctx || !this.playing) return null;
    return this.ctx.currentTime - this.musicTime0;
  }

  async start(phaseSeconds = 0) {
    if (!this.supported) throw new Error('Web Audio is not available in this browser');
    if (this.playing) return;
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AC({ latencyHint: 'interactive' });
      }
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      this._buildGraph();
      this._buildNoise();
      this.playing = true;
      this.lastError = null;
      const now = this.ctx.currentTime;
      // Align the 64-beat loop to the visual phase.
      const phase = ((phaseSeconds % LOOP_SECONDS) + LOOP_SECONDS) % LOOP_SECONDS;
      this.musicTime0 = now + 0.08 - phase;
      const firstLoop = Math.max(0, Math.floor((now + 0.04 - this.musicTime0) / LOOP_SECONDS));
      this.loopIndex = firstLoop;
      this.nextLoopStart = this.musicTime0 + firstLoop * LOOP_SECONDS;
      // Fade the speaker in.
      const master = this.graph.master.gain;
      master.cancelScheduledValues(now);
      master.setValueAtTime(0.0001, now);
      master.exponentialRampToValueAtTime(this.masterTarget, now + 0.35);
      this._tick();
      this.interval = setInterval(this._tick, 90);
    } catch (err) {
      this.lastError = err;
      this.playing = false;
      throw err;
    }
  }

  stop() {
    if (!this.playing && !this.ctx) return;
    this.playing = false;
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.graph) {
      const master = this.graph.master.gain;
      master.cancelScheduledValues(now);
      master.setValueAtTime(master.value || this.masterTarget, now);
      master.exponentialRampToValueAtTime(0.0001, now + 0.16);
    }
    for (const src of this.activeSources) {
      try {
        src.stop(now + 0.18);
      } catch {
        /* already stopped */
      }
    }
    this.activeSources.clear();
    const graph = this.graph;
    const ctx = this.ctx;
    setTimeout(() => {
      if (this.playing) return;
      if (graph) {
        try {
          graph.master.disconnect();
          graph.analyser.disconnect();
        } catch {
          /* fine */
        }
      }
      this.graph = null;
      if (ctx.state === 'running') ctx.suspend().catch(() => {});
    }, 260);
  }

  async toggle(phaseSeconds = 0) {
    if (this.playing) {
      this.stop();
      return false;
    }
    await this.start(phaseSeconds);
    return true;
  }

  /** RMS of the current audio output (0..1) — used for smoke tests / VU. */
  getLevel() {
    if (!this.ctx || !this.graph || !this.playing) return 0;
    const data = new Uint8Array(this.graph.analyser.fftSize);
    this.graph.analyser.getByteTimeDomainData(data);
    let sum = 0;
    for (let i = 0; i < data.length; i++) {
      const v = (data[i] - 128) / 128;
      sum += v * v;
    }
    return Math.sqrt(sum / data.length);
  }

  _buildNoise() {
    const ctx = this.ctx;
    if (this.noiseBuffer) return;
    const len = Math.floor(ctx.sampleRate * 1.2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let seed = 0x1234567;
    for (let i = 0; i < len; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      data[i] = (seed / 2147483648) * 0.7;
    }
    this.noiseBuffer = buf;
  }

  _buildGraph() {
    const ctx = this.ctx;
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.6;
    master.connect(analyser);

    // The "cheap PA speaker": band-limit -> soft clipping -> gentle compression.
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 130;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 4200;
    lp.Q.value = 0.6;
    const presence = ctx.createBiquadFilter();
    presence.type = 'peaking';
    presence.frequency.value = 2400;
    presence.Q.value = 0.9;
    presence.gain.value = 3.5;
    const shaper = ctx.createWaveShaper();
    const n = 1024;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1;
      curve[i] = Math.tanh(x * 1.55) * 0.92;
    }
    shaper.curve = curve;
    shaper.oversample = '2x';
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 18;
    comp.ratio.value = 3.2;
    comp.attack.value = 0.006;
    comp.release.value = 0.22;

    const bus = ctx.createGain();
    bus.gain.value = 0.9;
    bus.connect(hp);
    hp.connect(lp);
    lp.connect(presence);
    presence.connect(shaper);
    shaper.connect(comp);
    comp.connect(master);

    // Cheap echo / warble.
    const delay = ctx.createDelay(0.35);
    delay.delayTime.value = 0.105;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.17;
    const delayWet = ctx.createGain();
    delayWet.gain.value = 0.14;
    const delayTone = ctx.createBiquadFilter();
    delayTone.type = 'lowpass';
    delayTone.frequency.value = 2400;
    bus.connect(delay);
    delay.connect(delayTone);
    delayTone.connect(feedback);
    feedback.connect(delay);
    delayTone.connect(delayWet);
    delayWet.connect(shaper);
    // Slow flutter.
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.72;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.0018;
    lfo.connect(lfoGain);
    lfoGain.connect(delay.delayTime);
    lfo.start();

    // Hiss of an old speaker / worn tape.
    const hissSrc = ctx.createBufferSource();
    this._buildNoise();
    hissSrc.buffer = this.noiseBuffer;
    hissSrc.loop = true;
    const hissFilter = ctx.createBiquadFilter();
    hissFilter.type = 'bandpass';
    hissFilter.frequency.value = 3100;
    hissFilter.Q.value = 0.5;
    const hissGain = ctx.createGain();
    hissGain.gain.value = 0.0125;
    hissSrc.connect(hissFilter);
    hissFilter.connect(hissGain);
    hissGain.connect(shaper);
    hissSrc.start();

    // Low, almost inaudible mechanical hum.
    const hum = ctx.createOscillator();
    hum.type = 'sine';
    hum.frequency.value = 50;
    const humGain = ctx.createGain();
    humGain.gain.value = 0.012;
    hum.connect(humGain);
    humGain.connect(shaper);
    hum.start();

    this.graph = {
      master,
      analyser,
      bus,
      shaper,
      delay,
      hissSrc,
      hum,
      lfo,
      noiseBuffer: this.noiseBuffer,
    };
  }

  _tick() {
    if (!this.playing || !this.ctx || !this.graph) return;
    const ctx = this.ctx;
    const horizon = ctx.currentTime + 0.55;
    let guard = 0;
    while (this.nextLoopStart < horizon && guard < 4) {
      // Only schedule events still in the future (first partial loop may start
      // with some notes already skipped when joining mid-tune).
      const skipBefore = ctx.currentTime + 0.018;
      for (const e of this.loop.events) {
        const at = this.nextLoopStart + e.seconds;
        if (at < skipBefore) continue;
        if (at > horizon + 0.9) continue;
        this._playEvent(e, at);
      }
      this.nextLoopStart += LOOP_SECONDS;
      guard++;
    }
  }

  _track(source, nodesToDisconnect = []) {
    this.activeSources.add(source);
    source.onended = () => {
      this.activeSources.delete(source);
      for (const n of nodesToDisconnect) {
        try {
          n.disconnect();
        } catch {
          /* already gone */
        }
      }
    };
  }

  _playEvent(e, at) {
    const ctx = this.ctx;
    const graph = this.graph;
    if (!graph) return;
    const freq = midiToFreq(e.midi);
    const dur = e.duration * (60 / BPM);
    const level = e.velocity;
    switch (e.voice) {
      case 'piano':
        this._toyPiano(at, freq, dur, level);
        break;
      case 'bell':
        this._bell(at, freq, dur, level, 0.44);
        break;
      case 'sparkle':
        this._bell(at + (e.beat % 1) * 0.01, freq, dur, level, 0.75);
        break;
      case 'xylo':
        this._xylo(at, freq, dur, level);
        break;
      case 'bass':
        this._bass(at, freq, dur, level);
        break;
      case 'organ':
        this._organ(at, freq, dur, level);
        break;
      case 'shaker':
        this._shaker(at, level);
        break;
      default:
        break;
    }
  }

  _toyPiano(at, freq, dur, vel) {
    const ctx = this.ctx;
    const bus = this.graph.bus;
    const env = ctx.createGain();
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = Math.min(6500, 1900 + freq * 2.2);
    tone.Q.value = 0.5;
    env.connect(tone);
    tone.connect(bus);
    const end = at + 0.09 + dur * 0.55 + 0.24;
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(0.62 * vel, at + 0.006);
    env.gain.exponentialRampToValueAtTime(0.22 * vel, at + Math.min(0.2, dur * 0.5));
    env.gain.exponentialRampToValueAtTime(0.0001, end);

    const oscs = [
      { type: 'triangle', mul: 1, gain: 0.6, detune: 0 },
      { type: 'sine', mul: 2.004, gain: 0.18, detune: 3 },
      { type: 'sine', mul: 4.03, gain: 0.075, detune: -4 },
      { type: 'sine', mul: 7.1, gain: 0.03, detune: 5 },
    ];
    for (const o of oscs) {
      const osc = ctx.createOscillator();
      osc.type = o.type;
      osc.frequency.value = freq * o.mul;
      osc.detune.value = o.detune + (this._wobble ? this._wobble() : 0);
      const g = ctx.createGain();
      g.gain.value = o.gain;
      osc.connect(g);
      g.connect(env);
      osc.start(at);
      osc.stop(end + 0.03);
      this._track(osc, [g]);
    }
    // Tiny hammer click.
    this._click(at, 0.045 * vel, 3200);
  }

  _bell(at, freq, dur, vel, bright = 0.5) {
    const ctx = this.ctx;
    const bus = this.graph.bus;
    const env = ctx.createGain();
    env.connect(bus);
    const end = at + Math.max(0.4, dur * 1.6 + 0.35);
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(0.3 * vel, at + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, end);
    const partials = [
      [1, 0.7, 1.0],
      [2.76, 0.24 * bright, 0.62],
      [5.4, 0.1 * bright, 0.36],
      [8.93, 0.035 * bright, 0.25],
    ];
    for (const [mul, gain, decay] of partials) {
      const fullGain = decay;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq * mul;
      const g = ctx.createGain();
      g.gain.value = gain;
      const localEnv = ctx.createGain();
      localEnv.gain.setValueAtTime(0.0001, at);
      localEnv.gain.exponentialRampToValueAtTime(fullGain, at + 0.004);
      localEnv.gain.exponentialRampToValueAtTime(0.0001, at + Math.max(0.18, 1.35 * decay));
      osc.connect(g);
      g.connect(localEnv);
      localEnv.connect(env);
      osc.start(at);
      osc.stop(at + 1.6);
      this._track(osc, [g, localEnv]);
    }
  }

  _xylo(at, freq, dur, vel) {
    const ctx = this.ctx;
    const bus = this.graph.bus;
    const env = ctx.createGain();
    env.connect(bus);
    const end = at + 0.34;
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(0.38 * vel, at + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, end);
    for (const [mul, gain] of [
      [1, 0.75],
      [2.98, 0.22],
      [6.1, 0.08],
    ]) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq * mul;
      const g = ctx.createGain();
      g.gain.value = gain;
      osc.connect(g);
      g.connect(env);
      osc.start(at);
      osc.stop(end + 0.02);
      this._track(osc, [g]);
    }
    this._click(at, 0.04 * vel, 5000);
  }

  _bass(at, freq, dur, vel) {
    const ctx = this.ctx;
    const bus = this.graph.bus;
    const env = ctx.createGain();
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 420;
    env.connect(tone);
    tone.connect(bus);
    const end = at + 0.18 + Math.min(0.55, dur * 0.8);
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(0.58 * vel, at + 0.012);
    env.gain.exponentialRampToValueAtTime(0.26 * vel, at + 0.1);
    env.gain.exponentialRampToValueAtTime(0.0001, end);
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = freq;
    const g2 = ctx.createGain();
    g2.gain.value = 0.5;
    osc.connect(env);
    osc2.connect(g2);
    g2.connect(env);
    osc.start(at);
    osc2.start(at);
    osc.stop(end + 0.02);
    osc2.stop(end + 0.02);
    this._track(osc, [g2]);
    this._track(osc2);
  }

  _organ(at, freq, dur, vel) {
    const ctx = this.ctx;
    const bus = this.graph.bus;
    const env = ctx.createGain();
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 1500;
    env.connect(tone);
    tone.connect(bus);
    const end = at + 0.3 + Math.min(0.2, dur);
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(0.15 * vel, at + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, end);
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = freq;
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = freq * 1.005;
    const g2 = ctx.createGain();
    g2.gain.value = 0.45;
    osc.connect(env);
    osc2.connect(g2);
    g2.connect(env);
    osc.start(at);
    osc2.start(at);
    osc.stop(end + 0.02);
    osc2.stop(end + 0.02);
    this._track(osc, [g2]);
    this._track(osc2);
  }

  _shaker(at, vel) {
    const ctx = this.ctx;
    const bus = this.graph.bus;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 6800;
    filter.Q.value = 0.8;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(0.2 * (vel / 0.12), at + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, at + 0.075);
    src.connect(filter);
    filter.connect(env);
    env.connect(bus);
    src.start(at, 0, 0.12);
    src.stop(at + 0.1);
    this._track(src, [filter, env]);
  }

  _click(at, level, freq) {
    const ctx = this.ctx;
    const bus = this.graph.bus;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = freq;
    const env = ctx.createGain();
    env.gain.setValueAtTime(level, at);
    env.gain.exponentialRampToValueAtTime(0.0001, at + 0.018);
    src.connect(filter);
    filter.connect(env);
    env.connect(bus);
    src.start(at, 0, 0.03);
    src.stop(at + 0.025);
    this._track(src, [filter, env]);
  }
}
