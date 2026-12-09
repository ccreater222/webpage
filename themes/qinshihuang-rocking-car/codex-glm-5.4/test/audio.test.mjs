import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSong, midiToFreq, songStats } from '../src/lib/audio.js';

test('song has tracks, sorted notes and valid range', () => {
  const song = buildSong();
  assert.ok(song.tempo > 60 && song.tempo < 200);
  assert.ok(song.tracks.length >= 3);
  for (const track of song.tracks) {
    assert.ok(track.notes.length > 0, `${track.name} empty`);
    for (let i = 1; i < track.notes.length; i++) {
      assert.ok(track.notes[i][0] >= track.notes[i - 1][0], `${track.name} not sorted`);
    }
    for (const [beat, midi, dur, vel] of track.notes) {
      assert.ok(beat >= 0 && dur > 0 && vel > 0 && vel <= 1);
      assert.ok(midi >= 36 && midi <= 96, `midi ${midi} out of range`);
    }
  }
});

test('melody is pentatonic and loops cleanly', () => {
  const song = buildSong();
  const melody = song.tracks.find(t => t.name === 'melody');
  // D major pentatonic (gong-shang-jue-zhi-yu transposed): D E F# A B
  const allowed = new Set([2, 4, 6, 9, 11]);
  for (const [, midi] of melody.notes) assert.ok(allowed.has(((midi % 12) + 12) % 12), `non-pentatonic ${midi}`);
  assert.ok(song.loopBeats > 0 && Number.isInteger(song.loopBeats));
});

test('songStats reports finite duration and note count', () => {
  const s = songStats(buildSong());
  assert.ok(s.notes > 20 && s.durationSec > 4 && Number.isFinite(s.durationSec));
});

test('midiToFreq is A4-440 accurate', () => {
  assert.ok(Math.abs(midiToFreq(69) - 440) < 1e-6);
  assert.ok(Math.abs(midiToFreq(60) - 261.6256) < 0.01);
});
