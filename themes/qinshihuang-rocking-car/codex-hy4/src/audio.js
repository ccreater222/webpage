// Web Audio: procedural children's music-box tune + kiddie-ride machinery.
// No external assets; everything synthesized.

const A4 = 440;
const note = (n) => A4 * Math.pow(2, (n - 69) / 12);

// 童谣-ish pentatonic melody in C major, 2 bars x 4 phrases, with a
// slightly "out of tune" carnival feel (detuned oscillators).
const MELODY = [
  // [midi, beats, velocity]
  [72, 1, 1], [76, 1, 1], [79, 1, 1], [76, .5, .8], [74, .5, .8], [72, 1, 1], [67, 1, .8],
  [69, 1, 1], [72, 1, 1], [76, 1, 1], [74, .5, .8], [72, .5, .8], [71, 2, .9],
  [72, 1, 1], [74, 1, 1], [76, 1, 1], [79, 1, 1], [81, 1, 1], [79, 1, .9], [76, 1, .9], [74, 1, .8],
  [72, .5, 1], [74, .5, 1], [76, .5, 1], [79, .5, 1], [76, 1, .9], [72, 2, 1],
];
const BASS = [48, 55, 53, 55, 48, 55, 50, 55];

export class RideAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.beat = 0;
    this.bpm = 126;
    this.startTime = 0;
    this.nextNoteTime = 0;
    this.melodyIndex = 0;
    this.bassIndex = 0;
    this.timer = null;
    this.master = null;
    this.musicBus = null;
    this.mechBus = null;
    this.noiseBuf = null;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0;
    this.master.connect(this.ctx.destination);
    // gentle bus compression-ish via waveshaper-free gain staging
    this.musicBus = this.ctx.createGain(); this.musicBus.gain.value = .30;
    this.mechBus = this.ctx.createGain(); this.mechBus.gain.value = .26;
    this.musicBus.connect(this.master);
    this.mechBus.connect(this.master);
    // shared noise buffer
    const len = this.ctx.sampleRate * 2;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = buf;
    // reverb-ish: short feedback delay for the "dreamcore" hollow hall
    const delay = this.ctx.createDelay(1.0);
    delay.delayTime.value = .19;
    const fb = this.ctx.createGain(); fb.gain.value = .28;
    const wet = this.ctx.createGain(); wet.gain.value = .22;
    delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(this.master);
    this.hall = delay;
  }

  async toggle() {
    this.init();
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(this.enabled ? .85 : 0.0, now + .45);
    if (this.enabled) {
      this.startTime = now + .1;
      this.nextNoteTime = this.startTime;
      this.melodyIndex = 0; this.bassIndex = 0;
      if (!this.timer) this.timer = setInterval(() => this.schedule(), 45);
      this.coin();
    }
    return this.enabled;
  }

  env(node, t, a, d, peak) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    node.connect(g);
    return g;
  }

  // Bell / music-box tone: sine + slightly detuned sine + inharmonic partial
  tone(freq, t, dur, vel = 1, bus = this.musicBus) {
    const c = this.ctx;
    const out = c.createGain(); out.gain.value = 1;
    const parts = [[1, .55], [2.01, .14], [3.03, .07], [4.98, .035]];
    parts.forEach(([mul, amp], i) => {
      const o = c.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq * mul, t);
      o.detune.setValueAtTime((i % 2 ? 5 : -4) + (Math.random() - .5) * 3, t);
      const g = this.env(o, t, .006 + i * .002, dur * (1 - i * .12), amp * vel);
      g.connect(out);
      o.start(t); o.stop(t + dur + .1);
    });
    out.connect(bus);
    // tiny hammer click
    const n = c.createBufferSource(); n.buffer = this.noiseBuf;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq * 3; bp.Q.value = 3;
    n.connect(bp);
    const g = this.env(bp, t, .001, .018, .10 * vel);
    g.connect(bus);
    n.start(t); n.stop(t + .05);
  }

  // Toy "ba-dum" bass
  bass(freq, t, dur) {
    const c = this.ctx;
    const o = c.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(freq * .82, t + dur * .8);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 480;
    o.connect(lp);
    const g = this.env(lp, t, .012, dur, .42);
    g.connect(this.musicBus);
    o.start(t); o.stop(t + dur + .1);
  }

  // Mechanical clunk of the rocker hitting its stops
  clunk(t, strength = 1) {
    const c = this.ctx;
    const n = c.createBufferSource(); n.buffer = this.noiseBuf;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 190; bp.Q.value = 1.2;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    n.connect(bp); bp.connect(lp);
    const g = this.env(lp, t, .002, .12, .22 * strength);
    g.connect(this.mechBus);
    n.start(t); n.stop(t + .18);
    const o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(120, t);
    o.frequency.exponentialRampToValueAtTime(48, t + .1);
    const g2 = this.env(o, t, .002, .11, .20 * strength);
    g2.connect(this.mechBus);
    o.start(t); o.stop(t + .2);
  }

  // Coin-insert jingle
  coin() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [88, 93, 96].forEach((m, i) => this.tone(note(m), t + i * .075, .55, .8));
  }

  // Squeaky spring / motor whir
  spring(t) {
    const c = this.ctx;
    const o = c.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(58, t);
    o.frequency.linearRampToValueAtTime(72, t + .5);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 340; bp.Q.value = 5;
    o.connect(bp);
    const g = c.createGain();
    g.gain.setValueAtTime(.0001, t);
    g.gain.linearRampToValueAtTime(.035, t + .15);
    g.gain.exponentialRampToValueAtTime(.0001, t + .55);
    bp.connect(g); g.connect(this.mechBus);
    o.start(t); o.stop(t + .6);
  }

  schedule() {
    if (!this.ctx || !this.enabled) return;
    const c = this.ctx;
    const spb = 60 / this.bpm;
    while (this.nextNoteTime < c.currentTime + .25) {
      const [m, beats, vel] = MELODY[this.melodyIndex % MELODY.length];
      const dur = beats * spb;
      this.tone(note(m), this.nextNoteTime, Math.min(dur * .95, 1.1), vel);
      // harmony a third below on strong beats
      if (this.melodyIndex % 4 === 0) this.tone(note(m - 4), this.nextNoteTime, dur * .8, .35);
      if (this.melodyIndex % 2 === 0) {
        this.bass(note(BASS[this.bassIndex % BASS.length]), this.nextNoteTime, spb * .9);
        this.bassIndex++;
      }
      if (this.melodyIndex % 7 === 3) this.spring(this.nextNoteTime);
      this.nextNoteTime += dur;
      this.melodyIndex++;
    }
    // rocker clunk roughly on the endpoints of the rocking motion
    const ph = (c.currentTime - this.startTime) * 1.42;
    this.beat = Math.pow(Math.abs(Math.sin(ph)), 12);
    if (!this._lastClunk) this._lastClunk = 0;
    const cycle = Math.floor((ph + Math.PI / 2) / Math.PI);
    if (cycle !== this._lastClunk) {
      this._lastClunk = cycle;
      this.clunk(c.currentTime, .8 + (cycle % 3) * .12);
    }
  }

  update() {
    if (this.ctx && this.enabled) {
      this.beat = Math.pow(Math.abs(Math.sin((this.ctx.currentTime - this.startTime) * 1.42)), 10);
    } else this.beat = 0;
  }
}
