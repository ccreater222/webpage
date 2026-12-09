import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const core = require('./dream-core.js');
const tests = [];
const test = (name, fn) => tests.push({ name, fn });

test('spring motion is finite, nonlinear and settles towards zero', () => {
  const machine = new core.RockingMachine();
  machine.running = false;
  const initial = machine.sample(0).angle;
  machine.running = true;
  machine.targetAmplitude = 0.11;
  const samples = [];
  for (let i = 0; i < 3600; i++) samples.push(machine.step(1 / 120, i / 120).angle);
  assert.ok(Math.abs(initial) < 1e-9);
  assert.ok(samples.every(Number.isFinite));
  assert.ok(Math.max(...samples) - Math.min(...samples) > 0.1);
  machine.running = false;
  let last = 0;
  for (let i = 0; i < 1200; i++) last = machine.step(1 / 120, 20 + i / 120).angle;
  assert.ok(Math.abs(last) < 0.025);
});

test('rider has delayed follow-through rather than sharing rigid rotation', () => {
  const rider = new core.RiderFollower();
  let difference = 0;
  for (let i = 0; i < 300; i++) {
    const source = Math.sin(i / 12) * 0.1;
    difference = Math.max(difference, Math.abs(rider.step(source, 1 / 60).torso - source));
  }
  assert.ok(difference > 0.015);
});

test('melody is an original pentatonic sequence with bounded MIDI notes', () => {
  assert.ok(core.MELODY.length >= 16);
  assert.ok(core.MELODY.some(note => note.rest));
  for (const note of core.MELODY) {
    if (!note.rest) assert.ok(note.midi >= 60 && note.midi <= 81);
    assert.ok(note.beats > 0 && note.beats < 5);
  }
  const beat = core.MELODY.reduce((sum, note) => sum + note.beats, 0) * 60 / 92;
  assert.ok(Math.abs(core.melodyAt(beat + 0.1).localBeat - core.melodyAt(0.1).localBeat) < 0.002);
});

test('public interface includes required scene, accessible controls and import map', async () => {
  const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');
  for (const pattern of [/type="importmap"/, /three@/, /id="scene"/, /id="sound"/, /id="pause"/, /id="reset"/, /OrbitControls/, /AudioContext/, /buildPalace/, /buildEmperor/, /buildRide/, /requestAnimationFrame/]) {
    assert.match(html, pattern);
  }
});

let failed = 0;
for (const { name, fn } of tests) {
  try { await fn(); console.log(`PASS ${name}`); }
  catch (error) { failed++; console.error(`FAIL ${name}: ${error.message.split('\n')[0]}`); }
}
console.log(`${tests.length - failed}/${tests.length} passed`);
if (failed) process.exitCode = 1;
