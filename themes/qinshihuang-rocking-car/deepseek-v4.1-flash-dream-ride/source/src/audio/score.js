/**
 * Original toy-piano tune for 大秦梦核.
 *
 * The melody is pentatonic F major (F G A C D), 16 bars at 132 BPM — cheerful,
 * a little sing-song and just off enough to feel like a cheap ride speaker
 * echoing in an empty palace. Everything here is pure data so it can be tested
 * in Node; `music.js` turns the arrangement into Web Audio.
 */

export const BPM = 132;
export const LOOP_BEATS = 64;
export const LOOP_SECONDS = (LOOP_BEATS * 60) / BPM;
export const BEATS_PER_BAR = 4;
export const pentatonicPitchClasses = [5, 7, 9, 0, 2]; // F G A C D

export function midiToFreq(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}

/**
 * 8 arpeggio notes per bar for each chord, plus bass / voicing registers.
 * Pitches chosen to sit in a bright toy-music register without piercing.
 */
const CHORDS = {
  F: {
    root: 41,
    fifth: 48,
    arp: [65, 72, 77, 84, 81, 77, 72, 77],
    voicing: [53, 60, 65, 69],
  },
  Dm: {
    root: 38,
    fifth: 45,
    arp: [62, 69, 74, 77, 81, 77, 74, 69],
    voicing: [50, 57, 62, 65],
  },
  Bb: {
    root: 34,
    fifth: 41,
    arp: [58, 65, 70, 74, 77, 74, 70, 65],
    voicing: [46, 53, 58, 62],
  },
  C: {
    root: 36,
    fifth: 43,
    arp: [60, 67, 72, 76, 79, 76, 72, 67],
    voicing: [48, 55, 60, 64],
  },
};

const CHORD_BY_BAR = [
  'F', 'Dm', 'Bb', 'F',
  'F', 'Dm', 'Bb', 'C',
  'Bb', 'F', 'C', 'F',
  'Bb', 'Dm', 'C', 'F',
];

// [midi, duration in beats] — each bar sums to exactly 4 beats.
const MELODY_BARS = [
  [[77, 0.5], [79, 0.5], [81, 1], [84, 0.5], [81, 0.5], [79, 1]],
  [[77, 0.5], [81, 0.5], [79, 0.5], [77, 0.5], [74, 1], [72, 1]],
  [[74, 0.5], [77, 0.5], [79, 0.5], [81, 0.5], [84, 1], [81, 0.5], [79, 0.5]],
  [[77, 0.5], [79, 0.5], [81, 0.5], [79, 0.5], [77, 2]],
  [[81, 0.5], [84, 0.5], [86, 1], [84, 0.5], [81, 0.5], [79, 1]],
  [[77, 0.5], [79, 0.5], [81, 0.5], [84, 0.5], [81, 0.5], [79, 0.5], [77, 0.5], [74, 0.5]],
  [[72, 0.5], [74, 0.5], [77, 0.5], [79, 0.5], [81, 1], [84, 1]],
  [[81, 0.5], [79, 0.5], [77, 0.5], [74, 0.5], [72, 2]],
  [[84, 0.5], [84, 0.25], [86, 0.25], [84, 0.5], [81, 0.5], [77, 1], [79, 0.5], [81, 0.5]],
  [[84, 0.5], [81, 0.5], [79, 0.5], [77, 0.5], [79, 1], [81, 1]],
  [[86, 0.5], [84, 0.5], [81, 0.5], [79, 0.5], [77, 0.5], [79, 0.5], [89, 0.5], [84, 0.5]],
  [[77, 0.5], [74, 0.5], [72, 0.5], [74, 0.5], [77, 2]],
  [[84, 0.5], [84, 0.25], [86, 0.25], [84, 0.5], [81, 0.5], [77, 1], [79, 0.5], [81, 0.5]],
  [[81, 0.5], [84, 0.5], [86, 0.5], [84, 0.5], [81, 1], [84, 1]],
  [[86, 0.5], [84, 0.5], [81, 0.5], [79, 0.5], [77, 0.5], [81, 0.5], [84, 1]],
  [[81, 0.5], [79, 0.5], [77, 1], [72, 2]],
];

const SPARKLE_RUN = [84, 86, 89, 91, 93, 96]; // C6 D6 F6 G6 A6 C7

function assertBars() {
  if (MELODY_BARS.length !== 16 || CHORD_BY_BAR.length !== 16) {
    throw new Error('score: expected 16 bars');
  }
  MELODY_BARS.forEach((bar, index) => {
    const sum = bar.reduce((s, [, d]) => s + d, 0);
    if (Math.abs(sum - BEATS_PER_BAR) > 1e-9) {
      throw new Error(`score: bar ${index + 1} sums to ${sum} beats`);
    }
  });
}

/**
 * Build the whole 64-beat loop as a flat, time-sorted list of note events.
 * @returns {{
 *   bpm: number, loopBeats: number, duration: number, bars: number,
 *   chords: string[], events: Array<{beat:number,seconds:number,duration:number,midi:number,voice:string,velocity:number}>
 * }}
 */
export function buildLoop() {
  assertBars();
  const events = [];
  const beatToSeconds = 60 / BPM;

  const push = (beat, duration, midi, voice, velocity) => {
    events.push({
      beat,
      seconds: beat * beatToSeconds,
      duration,
      midi,
      voice,
      velocity,
    });
  };

  for (let bar = 0; bar < MELODY_BARS.length; bar++) {
    const barStart = bar * BEATS_PER_BAR;
    const chordName = CHORD_BY_BAR[bar];
    const chord = CHORDS[chordName];
    const melodyBar = MELODY_BARS[bar];

    // --- Main melody: toy piano ------------------------------------------------
    let cursor = 0;
    let noteIndex = 0;
    for (const [midi, dur] of melodyBar) {
      const absoluteBeat = barStart + cursor;
      const accent = cursor === 0 ? 0.88 : cursor % 1 === 0 ? 0.8 : 0.72;
      push(absoluteBeat, dur, midi, 'piano', accent);

      // Music-box bell doubles selected long/high melody notes an octave up.
      const shouldBell =
        (noteIndex % 3 === 0 || (dur >= 1 && midi >= 77)) && !(bar >= 12 && noteIndex % 2 === 1);
      if (shouldBell && midi + 12 <= 98) {
        push(absoluteBeat, Math.max(0.2, dur * 1.15), midi + 12, 'bell', 0.26);
      }

      cursor += dur;
      noteIndex++;
    }

    // --- Xylophone arpeggio: bouncing eighth notes -----------------------------
    for (let step = 0; step < 8; step++) {
      const arpMidi = chord.arp[step] + (bar % 4 === 3 && step >= 6 ? 12 : 0);
      const vel = 0.2 + (step % 2 === 0 ? 0.08 : 0) + (bar >= 8 ? 0.03 : 0);
      push(barStart + step * 0.5, 0.42, arpMidi, 'xylo', vel);
    }

    // --- Bass: bouncy root fifth root fifth ------------------------------------
    push(barStart, 0.86, chord.root, 'bass', 0.6);
    push(barStart + 1.5, 0.42, chord.root + 7, 'bass', 0.4);
    push(barStart + 2, 0.8, chord.root + 12, 'bass', 0.5);
    push(barStart + 3.5, 0.36, chord.fifth, 'bass', 0.36);

    // --- Reed organ "oom-pah" chords -------------------------------------------
    for (const off of [1, 3]) {
      for (const midi of chord.voicing) {
        push(barStart + off, 0.38, midi, 'organ', 0.15);
      }
    }

    // --- Shaker: cheap speaker fizz on every eighth -----------------------------
    for (let step = 0; step < 8; step++) {
      const offbeat = step % 2 === 1;
      push(barStart + step * 0.5, 0.16, 84, 'shaker', offbeat ? 0.12 : 0.07);
    }
  }

  // --- Sparkle pickups at the end of each 8-bar half ----------------------------
  for (const endBar of [7, 15]) {
    const start = endBar * BEATS_PER_BAR + 3;
    SPARKLE_RUN.forEach((midi, i) => {
      push(start + i * 0.125, 0.22, midi, 'sparkle', 0.22 + i * 0.015);
    });
  }

  events.sort((a, b) => a.beat - b.beat || a.voice.localeCompare(b.voice) || a.midi - b.midi);

  return {
    bpm: BPM,
    loopBeats: LOOP_BEATS,
    bars: 16,
    duration: LOOP_SECONDS,
    chords: [...CHORD_BY_BAR],
    events,
  };
}
