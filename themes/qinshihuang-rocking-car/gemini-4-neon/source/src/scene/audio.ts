/**
 * 100% Procedural Web Audio API Chinese Kiddie Ride Music & Dreamcore Palace Reverb Engine.
 * Recreates the unmistakably nostalgic, slightly tinny 2000s street kiddie-ride piezo speaker
 * playing a cheerful pentatonic children's tune echoing softly inside the vast Qin palace!
 */

// Cheerful nostalgic Chinese children's kiddie-ride melody (pentatonic C-major bounce)
// Format: [MIDI note (0 = rest), duration in 16th-note steps]
const MELODY_PATTERN: ReadonlyArray<[number, number]> = [
  // Phrase 1: bouncy joyful opening (inspired by classic Chinese kiddie ride songs)
  [72, 2], [72, 2], [76, 2], [79, 2],
  [81, 2], [79, 2], [76, 4],
  [74, 2], [74, 2], [76, 2], [72, 2],
  [69, 2], [72, 2], [67, 4],
  // Phrase 2: playful rising answer
  [72, 2], [74, 2], [76, 2], [79, 2],
  [84, 3], [81, 1], [79, 4],
  [76, 2], [79, 2], [74, 2], [76, 2],
  [72, 6], [0, 2],
  // Phrase 3: cheerful skipping chorus
  [79, 2], [79, 2], [81, 2], [84, 2],
  [81, 2], [79, 2], [76, 4],
  [74, 2], [76, 2], [79, 2], [76, 2],
  [74, 4], [0, 4],
  // Phrase 4: nostalgic nursery-rhyme cadence
  [72, 2], [76, 2], [79, 2], [81, 2],
  [79, 2], [76, 2], [74, 2], [72, 2],
  [74, 2], [76, 2], [72, 2], [69, 2],
  [72, 6], [0, 2],
];

const BASS_PATTERN: ReadonlyArray<number> = [
  48, 55, 52, 55, 53, 57, 48, 55,
  50, 55, 48, 52, 45, 52, 43, 55,
  48, 55, 52, 55, 53, 57, 48, 55,
  50, 55, 43, 55, 48, 55, 48, 0,
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export class KiddieRideAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private speakerBus: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private dreamcoreReverb = true;
  private melodyIndex = 0;
  private bassIndex = 0;
  private stepRemainder = 0;
  private tempoMultiplier = 1.0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.24;
      this.masterGain.connect(this.ctx.destination);

      // Cheap plastic kiddie-ride speaker bandpass coloration (tinny nostalgic charm)
      this.speakerBus = this.ctx.createBiquadFilter();
      this.speakerBus.type = 'bandpass';
      this.speakerBus.frequency.value = 1650;
      this.speakerBus.Q.value = 0.72;

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.62;
      this.speakerBus.connect(this.dryGain);
      this.dryGain.connect(this.masterGain);

      // Vast empty Qin palace dreamcore hall reverb (procedural impulse response)
      const convolver = this.ctx.createConvolver();
      convolver.buffer = this.createPalaceImpulseResponse(this.ctx, 3.2, 2.4);
      const reverbFilter = this.ctx.createBiquadFilter();
      reverbFilter.type = 'lowpass';
      reverbFilter.frequency.value = 2400;

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = this.dreamcoreReverb ? 0.58 : 0.14;

      this.speakerBus.connect(convolver);
      convolver.connect(reverbFilter);
      reverbFilter.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createPalaceImpulseResponse(
    ctx: AudioContext,
    durationSec: number,
    decay: number,
  ): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * durationSec);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env * 0.48;
      }
    }
    return impulse;
  }

  public setDreamcoreMode(enabled: boolean): void {
    this.dreamcoreReverb = enabled;
    if (this.wetGain && this.ctx) {
      this.wetGain.gain.setTargetAtTime(enabled ? 0.62 : 0.14, this.ctx.currentTime, 0.15);
    }
  }

  public setTempoMultiplier(mult: number): void {
    this.tempoMultiplier = Math.max(0.75, Math.min(1.35, mult));
  }

  public start(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;
    this.isPlaying = true;
    this.stepRemainder = 0;
    this.scheduleNextTick();
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public playCoinInsertSfx(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.speakerBus) return;
    const now = ctx.currentTime;

    // 1. Crisp metallic 1-Yuan coin drop clink (2 high inharmonic partials)
    const clinkOsc = ctx.createOscillator();
    const clinkGain = ctx.createGain();
    clinkOsc.type = 'sine';
    clinkOsc.frequency.setValueAtTime(2840, now);
    clinkOsc.frequency.setValueAtTime(3620, now + 0.055);
    clinkGain.gain.setValueAtTime(0.001, now);
    clinkGain.gain.linearRampToValueAtTime(0.32, now + 0.01);
    clinkGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    clinkOsc.connect(clinkGain);
    clinkGain.connect(this.masterGain!);
    clinkOsc.start(now);
    clinkOsc.stop(now + 0.26);

    // 2. Classic street kiddie-ride startup arpeggio chime ("欢迎乘坐!")
    const chimeNotes = [72, 76, 79, 84];
    chimeNotes.forEach((midi, idx) => {
      const t = now + 0.14 + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(midiToFreq(midi), t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.2, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      osc.connect(gain);
      gain.connect(this.speakerBus!);
      osc.start(t);
      osc.stop(t + 0.28);
    });
  }

  private scheduleNextTick(): void {
    if (!this.isPlaying || !this.ctx || !this.speakerBus) return;

    const baseStepMs = 155 / this.tempoMultiplier;
    const now = this.ctx.currentTime;

    // Slight nostalgic voltage pitch-wobble (classic worn Chinese kiddie-ride chip!)
    const detuneCents = Math.sin(now * 1.4) * (this.dreamcoreReverb ? 11 : 4);

    if (this.stepRemainder <= 0) {
      const [midi, durSteps] = MELODY_PATTERN[this.melodyIndex];
      this.melodyIndex = (this.melodyIndex + 1) % MELODY_PATTERN.length;
      this.stepRemainder = durSteps;

      if (midi > 0) {
        const durSec = (durSteps * baseStepMs) / 1000;
        // Toy square-wave lead + chime overtone
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        overtone.type = 'triangle';
        const freq = midiToFreq(midi);
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(detuneCents, now);
        overtone.frequency.setValueAtTime(freq * 2, now);
        overtone.detune.setValueAtTime(detuneCents + 3, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.04, now + durSec * 0.72);
        gain.gain.exponentialRampToValueAtTime(0.001, now + durSec * 0.96);

        const overGain = this.ctx.createGain();
        overGain.gain.value = 0.32;

        osc.connect(gain);
        overtone.connect(overGain);
        overGain.connect(gain);
        gain.connect(this.speakerBus);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + durSec);
        overtone.stop(now + durSec);
      }
    }

    // Play bouncy oom-pah toy bass on every 2nd 16th-step
    if (this.stepRemainder % 2 === 0) {
      const bassMidi = BASS_PATTERN[this.bassIndex % BASS_PATTERN.length];
      this.bassIndex = (this.bassIndex + 1) % BASS_PATTERN.length;
      if (bassMidi > 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(midiToFreq(bassMidi), now);
        osc.detune.setValueAtTime(detuneCents * 0.5, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.24, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(this.speakerBus);
        osc.start(now);
        osc.stop(now + 0.24);
      }
    }

    this.stepRemainder -= 1;
    this.timerId = window.setTimeout(() => this.scheduleNextTick(), baseStepMs);
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
