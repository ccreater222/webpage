import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const checks = [];
const ok = (name, cond, info = '') => checks.push({ name, pass: !!cond, info });
ok('index.html exists', html.length > 10000, `${(html.length / 1024).toFixed(1)} KiB`);
ok('no external script src', !/<script[^>]+src=/i.test(html));
ok('single inline module', /<script type="module">/.test(html));
ok('data-url bundle embedded', /data:text\/javascript;base64,[A-Za-z0-9+/=]{5000,}/.test(html));
ok('no three CDN needed', !/cdn\.|unpkg|jsdelivr/i.test(html));
const m = html.match(/data:text\/javascript;base64,([A-Za-z0-9+/=]+)/);
let js = m ? Buffer.from(m[1], 'base64').toString('utf8') : '';
ok('bundle decodes', js.length > 100000, `${(js.length / 1024).toFixed(1)} KiB`);
for (const k of ['WebGLRenderer', 'OrbitControls', 'SSAOPass', 'UnrealBloomPass',
  'ACESFilmicToneMapping', 'AudioContext', 'createOscillator',
  'setHSL', 'LatheGeometry', 'ExtrudeGeometry', 'CanvasTexture', 'FogExp2'])
  ok('bundle contains ' + k, js.includes(k));
for (const k of ['\u59cb\u7687\u5e1d', '\u559c\u7f8a\u7f8a', '\u73af\u5883\u5149\u95ed\u585e', '\u97f3\u4e50'])
  ok('HTML has UI text ' + k, html.includes(k));
// source syntax
for (const f of ['util.js','textures.js','palace.js','ride.js','emperor.js','audio.js','main.js']) {
  const p = path.join(root, 'src', f);
  ok('source present: ' + f, fs.existsSync(p));
}
fs.writeFileSync(path.join(root, '.check-bundle.mjs'), js);
let bad = checks.filter(c => !c.pass);
checks.forEach(c => console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.name}${c.info ? '  ('+c.info+')' : ''}`));
console.log(`\n${checks.length - bad.length}/${checks.length} checks passed`);
process.exit(bad.length ? 1 : 0);
