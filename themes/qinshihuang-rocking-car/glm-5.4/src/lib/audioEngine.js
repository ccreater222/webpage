/**
 * WebAudio scheduling for the song, the motor, and coin sounds.
 * Keeps all mutable state behind an object so it can be started/stopped.
 */

import { buildSong, midiToFreq, coinInsertNotes } from './audio.js';
import { sampleMotion } from './motion.js';

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.playing = false;
    this.song = buildSong();
    this.songTime = 0;
    this.nextNote = new Map();
    this.timer = null;
    this.motor = null;
    this.startTime = 0;
  }

  ensure() {
    if (this.ctx) return;
    const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.85;
    this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.9;
    this.musicGain.connect(this.master);
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.8;
    this.sfxGain.connect(this.master);
    // simple reverb via convolver with generated impulse
    this.reverb = this.ctx.createConvolver();
    this.reverb.buffer = this.makeImpulse(2.2, 2.8);
    this.reverbGain = this.ctx.createGain();
    this.reverbGain.gain.value = 0.22;
    this.reverb.connect(this.reverbGain);
    this.reverbGain.connect(this.master);
    this.musicGain.connect(this.reverb);
    this.sfxGain.connect(this.reverb);
  }

  makeImpulse(seconds, decay) {
    const rate = this.ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (1 - Math.exp(-i / 200));
      }
    }
    return buf;
  }

  async start() {
    this.ensure();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    if (this.playing) return true;
    this.playing = true;
    this.songTime = 0;
    this.nextNote.clear();
    this.startTime = this.ctx.currentTime + 0.1;
    // coin clink
    this.coin();
    this.startMotor();
    this.schedule();
    this.timer = setInterval(() => this.schedule(), 120);
    return true;
  }

  stop() {
    this.playing = false;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.stopMotor();
  }

  setMuted(muted) {
    if (this.master) this.master.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.05);
  }

  startMotor() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = 62;
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.46;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 16;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 240;
    filter.Q.value = 3;
    const gain = ctx.createGain();
    gain.gain.value = 0.0;
    gain.gain.setTargetAtTime(0.08, ctx.currentTime, 0.4);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start();
    lfo.start();
    this.motor = { osc, lfo, gain, filter };
  }

  stopMotor() {
    if (!this.motor) return;
    const { osc, lfo, gain } = this.motor;
    const t = this.ctx.currentTime;
    gain.gain.setTargetAtTime(0.0001, t, 0.15);
    setTimeout(() => { try { osc.stop(); lfo.stop(); } catch (e) { /* already stopped */ } }, 500);
    this.motor = null;
  }

  /** Mechanical click when the ride hits an extreme. */
  click(strength = 1) {
    if (!this.ctx || !this.playing) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const noise = ctx.createBufferSource();
    const len = Math.floor(ctx.sampleRate * 0.04);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.18));
    noise.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    filter.Q.value = 2.5;
    const g = ctx.createGain();
    g.gain.value = 0.12 * strength;
    noise.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    noise.start(t);
  }

  coin() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    coinInsertNotes().forEach(([beat, midi, dur, vel], i) => {
      const when = t + beat * 0.5;
      const osc = ctx.createOscillator();
      osc.type = i % 2 ? 'triangle' : 'square';
      osc.frequency.value = midiToFreq(midi);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(0.18 * vel, when + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur * 0.8);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(when);
      osc.stop(when + dur);
    });
  }

  schedule() {
    if (!this.playing || !this.ctx) return;
    const now = this.ctx.currentTime;
    const beatDur = 60 / this.song.tempo;
    const horizon = now + 0.35;
    // map from loop-time to schedule time
    for (const track of this.song.tracks) {
      const key = track.name;
      let idx = this.nextNote.get(key) ?? 0;
      const notes = track.notes;
      let guard = 0;
      while (guard++ < 64) {
        const [beat, midi, dur, vel] = notes[idx % notes.length];
        const loop = Math.floor(idx / notes.length);
        const when = this.startTime + (beat + loop * this.song.loopBeats) * beatDur;
        if (when > horizon) break;
        if (when >= now - 0.05) this.playNote(track, midi, dur, vel, when);
        idx++;
      }
      this.nextNote.set(key, idx);
    }
  }

  playNote(track, midi, dur, vel, when) {
    const ctx = this.ctx;
    const beatDur = 60 / this.song.tempo;
    const seconds = dur * beatDur;
    if (track.instrument === 'noise') {
      this.percussion(midi, vel, when);
      return;
    }
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    if (track.instrument === 'lead') {
      osc.type = 'square';
      osc.frequency.value = midiToFreq(midi);
      filter.frequency.value = 2600;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(track.gain * vel, when + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, when + seconds * 0.92);
    } else if (track.instrument === 'bass') {
      osc.type = 'triangle';
      osc.frequency.value = midiToFreq(midi);
      filter.frequency.value = 900;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(track.gain * vel, when + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, when + seconds * 0.95);
    } else {
      osc.type = 'sawtooth';
      osc.frequency.value = midiToFreq(midi);
      filter.frequency.value = 1200;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(track.gain * vel, when + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, when + seconds);
    }
    osc.connect(filter);
    filter.connect(g);
    g.connect(this.musicGain);
    osc.start(when);
    osc.stop(when + seconds + 0.05);
  }

  percussion(midi, vel, when) {
    const ctx = this.ctx;
    if (midi === 42) {
      // hat
      const src = ctx.createBufferSource();
      const len = Math.floor(ctx.sampleRate * 0.06);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.18));
      src.buffer = buf;
      const f = ctx.createBiquadFilter();
      f.type = 'highpass';
      f.frequency.value = 6000;
      const g = ctx.createGain();
      g.gain.value = 0.06 * vel;
      src.connect(f); f.connect(g); g.connect(this.musicGain);
      src.start(when);
      return;
    }
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    if (midi === 36) {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(130, when);
      osc.frequency.exponentialRampToValueAtTime(44, when + 0.12);
      g.gain.setValueAtTime(0.22 * vel, when);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 0.16);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, when);
      osc.frequency.exponentialRampToValueAtTime(140, when + 0.08);
      g.gain.setValueAtTime(0.10 * vel, when);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 0.12);
    }
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(when);
    osc.stop(when + 0.2);
  }

  /** Motor pitch follows the current motion energy, for a mechanical feel. */
  update(energy) {
    if (!this.motor || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.motor.osc.frequency.setTargetAtTime(58 + energy * 26, t, 0.08);
    this.motor.filter.frequency.setTargetAtTime(200 + energy * 260, t, 0.08);
  }
}
