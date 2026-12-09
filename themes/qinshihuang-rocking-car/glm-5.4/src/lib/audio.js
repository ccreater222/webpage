/**
 * Procedural children's-song sequencer. Pure data + tiny helpers; the WebAudio
 * scheduling lives in the app layer so this module stays testable in Node.
 *
 * Melody is an original pentatonic tune in D major (gong-shang-jue-zhi-yu
 * shape), over a I-vi-IV-V progression, so it reads as "children's song"
 * without copying any existing tune.
 */

export const midiToFreq = m => 440 * Math.pow(2, (m - 69) / 12);

const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function n(name) {
  const m = /^([A-G])(#|b)?(-?\d+)$/.exec(name);
  if (!m) throw new Error(`bad note ${name}`);
  let semis = NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  return semis + (parseInt(m[3], 10) + 1) * 12;
}

// Beat grid. 8 beats per phrase, 4 phrases = 32 beats loop.
const MELODY = [
  // A phrase
  ['D5', 0, 0.5], ['E5', 0.5, 0.5], ['F#5', 1, 0.5], ['A5', 1.5, 0.5],
  ['F#5', 2, 0.75], ['E5', 2.75, 0.25], ['D5', 3, 1],
  ['B4', 4, 0.5], ['D5', 4.5, 0.5], ['E5', 5, 0.75], ['D5', 5.75, 0.25],
  ['A4', 6, 1.5], ['REST', 7.5, 0.5],
  // B phrase
  ['F#5', 8, 0.5], ['A5', 8.5, 0.5], ['B5', 9, 0.75], ['A5', 9.75, 0.25],
  ['F#5', 10, 1], ['E5', 11, 1],
  ['D5', 12, 0.5], ['E5', 12.5, 0.5], ['F#5', 13, 0.5], ['E5', 13.5, 0.5],
  ['D5', 14, 1.5], ['REST', 15.5, 0.5],
  // A' phrase
  ['A5', 16, 0.5], ['F#5', 16.5, 0.5], ['E5', 17, 0.75], ['D5', 17.75, 0.25],
  ['E5', 18, 1], ['F#5', 19, 1],
  ['D5', 20, 0.5], ['B4', 20.5, 0.5], ['D5', 21, 0.75], ['E5', 21.75, 0.25],
  ['D5', 22, 2],
  // C phrase (answer, low and bouncy)
  ['B4', 24, 0.5], ['D5', 24.5, 0.5], ['E5', 25, 0.5], ['F#5', 25.5, 0.5],
  ['A5', 26, 1], ['F#5', 27, 1],
  ['E5', 28, 0.5], ['F#5', 28.5, 0.5], ['E5', 29, 0.5], ['D5', 29.5, 0.5],
  ['D5', 30, 2],
];

const BASS = [
  ['D3', 0, 2], ['A2', 2, 2], ['B2', 4, 2], ['F#2', 6, 2],
  ['G2', 8, 2], ['D3', 10, 2], ['A2', 12, 2], ['A2', 14, 2],
  ['D3', 16, 2], ['A2', 18, 2], ['B2', 20, 2], ['F#2', 22, 2],
  ['G2', 24, 2], ['D3', 26, 2], ['A2', 28, 2], ['D3', 30, 2],
];

// Simple block chords on off-beats.
const CHORDS = [
  ['D4', 0], ['F#4', 0], ['A4', 0],
  ['A3', 2], ['D4', 2], ['F#4', 2],
  ['B3', 4], ['D4', 4], ['F#4', 4],
  ['F#3', 6], ['A3', 6], ['D4', 6],
  ['G3', 8], ['B3', 8], ['D4', 8],
  ['D4', 10], ['F#4', 10], ['A4', 10],
  ['A3', 12], ['D4', 12], ['F#4', 12],
  ['A3', 14], ['D4', 14], ['F#4', 14],
  ['D4', 16], ['F#4', 16], ['A4', 16],
  ['A3', 18], ['D4', 18], ['F#4', 18],
  ['B3', 20], ['D4', 20], ['F#4', 20],
  ['F#3', 22], ['A3', 22], ['D4', 22],
  ['G3', 24], ['B3', 24], ['D4', 24],
  ['D4', 26], ['F#4', 26], ['A4', 26],
  ['A3', 28], ['D4', 28], ['F#4', 28],
  ['D4', 30], ['F#4', 30], ['A4', 30],
];

const PERCUSSION = [
  ['kick', 0], ['kick', 2], ['kick', 4], ['kick', 6],
  ['kick', 8], ['kick', 10], ['kick', 12], ['kick', 14],
  ['kick', 16], ['kick', 18], ['kick', 20], ['kick', 22],
  ['kick', 24], ['kick', 26], ['kick', 28], ['kick', 30],
  ['snare', 2], ['snare', 6], ['snare', 10], ['snare', 14],
  ['snare', 18], ['snare', 22], ['snare', 26], ['snare', 30],
  ['hat', 1], ['hat', 3], ['hat', 5], ['hat', 7],
  ['hat', 9], ['hat', 11], ['hat', 13], ['hat', 15],
  ['hat', 17], ['hat', 19], ['hat', 21], ['hat', 23],
  ['hat', 25], ['hat', 27], ['hat', 29], ['hat', 31],
];

export const TRACK_NAMES = Object.freeze(['melody', 'bass', 'chord', 'perc']);

/**
 * Build the song. Notes are [beat, midi, durationBeats, velocity].
 */
export function buildSong() {
  const tracks = [
    { name: 'melody', instrument: 'lead', gain: 0.22, notes: [] },
    { name: 'bass', instrument: 'bass', gain: 0.20, notes: [] },
    { name: 'chord', instrument: 'pad', gain: 0.075, notes: [] },
    { name: 'perc', instrument: 'noise', gain: 0.12, notes: [] },
  ];
  const byName = Object.fromEntries(tracks.map(t => [t.name, t]));

  for (const [name, beat, dur] of MELODY) {
    if (name === 'REST') continue;
    byName.melody.notes.push([beat, n(name), dur, 0.9]);
  }
  for (const [name, beat, dur] of BASS) byName.bass.notes.push([beat, n(name), dur, 0.85]);
  for (const [name, beat] of CHORDS) byName.chord.notes.push([beat, n(name), 1.6, 0.7]);
  for (const [kind, beat] of PERCUSSION) byName.perc.notes.push([beat, kind === 'kick' ? 36 : kind === 'snare' ? 38 : 42, 0.2, 0.9]);

  for (const track of tracks) track.notes.sort((a, b) => a[0] - b[0]);

  return { tempo: 108, loopBeats: 32, tracks };
}

export function songStats(song) {
  let notes = 0;
  let last = 0;
  for (const track of song.tracks) {
    notes += track.notes.length;
    for (const [beat, , dur] of track.notes) last = Math.max(last, beat + dur);
  }
  return { notes, durationSec: (last / song.tempo) * 60 };
}

/** Coin-insert jingle: quick arpeggio, returns array of [beat, midi, dur, vel]. */
export function coinInsertNotes() {
  return [
    [0, n('D5'), 0.12, 0.8],
    [0.12, n('F#5'), 0.12, 0.8],
    [0.24, n('A5'), 0.12, 0.8],
    [0.36, n('D6'), 0.5, 1.0],
  ];
}
