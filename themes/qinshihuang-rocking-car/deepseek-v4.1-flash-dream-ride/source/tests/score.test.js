import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BPM,
  LOOP_BEATS,
  LOOP_SECONDS,
  buildLoop,
  midiToFreq,
  pentatonicPitchClasses,
} from '../src/audio/score.js';

const VOICES = ['piano', 'bell', 'xylo', 'bass', 'organ', 'shaker'];

test('tempo and loop length are consistent', () => {
  assert.equal(BPM, 132);
  assert.equal(LOOP_BEATS, 64);
  assert.ok(Math.abs(LOOP_SECONDS - (64 * 60) / 132) < 1e-9);
  assert.ok(Math.abs(LOOP_SECONDS - 29.0909) < 0.01);
});

test('midiToFreq matches equal temperament', () => {
  assert.equal(midiToFreq(69), 440);
  assert.ok(Math.abs(midiToFreq(81) - 880) < 1e-9);
  assert.ok(Math.abs(midiToFreq(60) - 261.625565) < 1e-5);
  assert.ok(Math.abs(midiToFreq(24) - midiToFreq(36) / 2) < 1e-9);
});

test('the loop is a complete, ordered 64-beat arrangement', () => {
  const loop = buildLoop();
  assert.equal(loop.events.length > 200, true, 'arrangement should be rich');
  assert.equal(loop.duration, LOOP_SECONDS);
  for (const voice of VOICES) {
    assert.ok(loop.events.some((e) => e.voice === voice), `missing voice ${voice}`);
  }
  let lastBeat = -1;
  for (const e of loop.events) {
    assert.ok(Number.isFinite(e.beat) && e.beat >= 0 && e.beat < LOOP_BEATS, `bad beat ${e.beat}`);
    assert.ok(e.duration > 0 && e.beat + e.duration <= LOOP_BEATS + 1e-9, `bad duration at ${e.beat}`);
    assert.ok(e.beat >= lastBeat - 1e-9, 'events must be sorted by beat');
    assert.ok(Number.isFinite(e.seconds) && e.seconds >= 0 && e.seconds < LOOP_SECONDS);
    assert.ok(e.midi >= 24 && e.midi <= 100, `midi ${e.midi} out of range`);
    assert.ok(e.velocity > 0 && e.velocity <= 1);
    lastBeat = e.beat;
  }
  assert.equal(loop.bars, 16);
  assert.equal(loop.chords.length, 16);
});

test('the melody is pentatonic, original and fills every bar', () => {
  const loop = buildLoop();
  const melody = loop.events.filter((e) => e.voice === 'piano');
  assert.ok(melody.length > 60, 'melody should have plenty of notes');
  const total = melody.reduce((sum, e) => sum + e.duration, 0);
  assert.ok(Math.abs(total - LOOP_BEATS) < 1e-9, `melody fills ${total} beats, expected ${LOOP_BEATS}`);

  const allowed = new Set(pentatonicPitchClasses);
  for (const e of melody) {
    assert.ok(allowed.has(((e.midi % 12) + 12) % 12), `melody note ${e.midi} is outside F pentatonic`);
  }

  // More than one octave of melodic movement, and a memorable contour.
  const pitches = melody.map((e) => e.midi);
  assert.ok(Math.max(...pitches) - Math.min(...pitches) >= 12);
  assert.ok(new Set(pitches).size >= 8);
  assert.ok(melody.some((e) => e.duration >= 1.5), 'should contain held notes');
  assert.ok(melody.some((e) => e.duration <= 0.25), 'should contain a quick toy-like run');

  // Bass and accompaniment only use quiet, diatonic-friendly registers.
  const bass = loop.events.filter((e) => e.voice === 'bass');
  assert.ok(bass.length >= 24);
  for (const e of bass) assert.ok(e.midi >= 30 && e.midi <= 55);
});

test('buildLoop is deterministic', () => {
  const a = buildLoop();
  const b = buildLoop();
  assert.deepEqual(a, b);
});
