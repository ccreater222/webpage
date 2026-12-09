import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const result = await esbuild.build({
  entryPoints: [path.join(root, 'src/main.js')],
  bundle: true,
  write: false,
  format: 'esm',
  target: ['chrome110', 'safari16', 'firefox115'],
  minify: true,
  legalComments: 'none',
  alias: { 'three': path.join(root, 'node_modules/three/build/three.module.js'),
           'three/addons': path.join(root, 'node_modules/three/examples/jsm') },
  logLevel: 'info'
});
let js = result.outputFiles[0].text;
// embed as an inline module via base64 data URL to keep index.html a
// self-contained single file with no relative script dependencies.
const b64 = Buffer.from(js, 'utf8').toString('base64');
const shell = fs.readFileSync(path.join(root, 'src/shell.html'), 'utf8');
const html = shell.replace('/* __BUNDLE__ */', `import("data:text/javascript;base64,${b64}");`);
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log(`index.html written: ${(html.length / 1024).toFixed(1)} KiB (bundle ${(js.length / 1024).toFixed(1)} KiB)`);
