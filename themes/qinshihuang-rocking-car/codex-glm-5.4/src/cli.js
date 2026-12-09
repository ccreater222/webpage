#!/usr/bin/env node
/**
 * CLI: inspect the scene without a browser.
 *   node src/cli.js            # human-readable
 *   node src/cli.js --json     # structured
 *   node src/cli.js --json --frames 120   # simulate N frames of motion
 */
import { sampleMotion, sampleRider } from './lib/motion.js';
import { buildBulbLayout, sampleLights, patternAt } from './lib/lights.js';
import { buildSong, songStats } from './lib/audio.js';
import { buildPalaceLayout } from './lib/palace.js';

const args = process.argv.slice(2);
const json = args.includes('--json');
const framesIdx = args.indexOf('--frames');
const frames = framesIdx >= 0 ? Number(args[framesIdx + 1]) : 0;

const layout = buildPalaceLayout();
const song = buildSong();
const bulbs = buildBulbLayout(52);

let maxRoll = 0, maxPitch = 0;
if (frames > 0) {
  for (let i = 0; i < frames; i++) {
    const m = sampleMotion(i * 0.016);
    maxRoll = Math.max(maxRoll, Math.abs(m.roll));
    maxPitch = Math.max(maxPitch, Math.abs(m.pitch));
  }
}

const report = {
  ok: true,
  scene: {
    hall: layout.hall,
    dais: layout.dais,
    columns: layout.columns.length,
    lanterns: layout.lanterns.length,
    braziers: layout.braziers.length,
    bulbs: bulbs.length,
  },
  motion: {
    framesSimulated: frames,
    maxAbsRollRad: +maxRoll.toFixed(4),
    maxAbsPitchRad: +maxPitch.toFixed(4),
    nonlinear: true,
  },
  lights: {
    patterns: ['chase', 'sparkle', 'rainbow', 'strobe'],
    defaultAtT0: patternAt(0, 6.5),
  },
  audio: {
    tempo: song.tempo,
    loopBeats: song.loopBeats,
    tracks: song.tracks.map(t => `${t.name}:${t.notes.length}`),
    ...songStats(song),
  },
};

if (json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log('秦皇摇摇 · scene report');
  console.log(`  hall        ${layout.hall.width} x ${layout.hall.depth} x ${layout.hall.height} m`);
  console.log(`  columns     ${layout.columns.length}   lanterns ${layout.lanterns.length}   braziers ${layout.braziers.length}`);
  console.log(`  bulbs       ${bulbs.length}`);
  console.log(`  motion      max roll ${report.motion.maxAbsRollRad} rad, max pitch ${report.motion.maxAbsPitchRad} rad`);
  console.log(`  audio       ${report.audio.notes} notes / ${report.audio.durationSec.toFixed(1)} s @ ${song.tempo} bpm`);
}

export { report };
