/**
 * Build: bundle src/main.js and inline it into a single self-contained
 * index.html. Three.js is bundled, so the delivered file works offline.
 *
 * NOTE: a replacer *function* is mandatory here — the minified bundle
 * contains `$&`, `$'` and `` $` `` sequences that a string replacement
 * string would interpret as substitution patterns, corrupting the output.
 */
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const result = await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: true,
  write: false,
  legalComments: 'none',
});

const js = result.outputFiles[0].text;
const template = readFileSync('src/index.template.html', 'utf8');

if (!template.includes('<!--APP_BUNDLE-->')) {
  throw new Error('template is missing the <!--APP_BUNDLE--> marker');
}
const html = template.replace('<!--APP_BUNDLE-->', () => `<script>\n${js}\n</script>`);

mkdirSync('dist', { recursive: true });
writeFileSync('dist/app.js', js);
writeFileSync('index.html', html);
console.log(`built index.html (${(Buffer.byteLength(html) / 1024).toFixed(0)} KB, three.js bundled, offline-ready)`);
