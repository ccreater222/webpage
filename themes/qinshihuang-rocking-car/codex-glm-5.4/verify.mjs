/**
 * Headless verification: WebGL support, console errors, screenshots at
 * desktop and mobile viewports.
 */
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';
import { spawn } from 'node:child_process';

const PORT = 8787;
const server = spawn('node', ['server.mjs', String(PORT)], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 1400));

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const URL = process.env.URL || `http://127.0.0.1:${PORT}/`;
mkdirSync('screenshots', { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: [
    '--no-sandbox',
    '--disable-gpu-sandbox',
    '--use-gl=angle',
    '--use-angle=metal',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--enable-unsafe-swiftshader',
    '--window-size=1600,1000',
  ],
  defaultViewport: { width: 1600, height: 1000, deviceScaleFactor: 1 },
});

const results = { consoleErrors: [], pageErrors: [], failedRequests: [] };
const page = await browser.newPage();
page.on('console', msg => {
  if (msg.type() === 'error') results.consoleErrors.push(msg.text());
});
page.on('pageerror', err => results.pageErrors.push(String(err)));
page.on('requestfailed', req => results.failedRequests.push(`${req.url()} ${req.failure()?.errorText}`));

await page.goto(URL, { waitUntil: 'networkidle0', timeout: 60000 });
await page.waitForFunction(() => window.__QINXI__ !== undefined, { timeout: 60000 });
await new Promise(r => setTimeout(r, 3500));

// WebGL + scene facts
const facts = await page.evaluate(() => {
  const { world, THREE } = window.__QINXI__;
  const gl = world.renderer.getContext();
  const info = world.renderer.info;
  let meshes = 0, instanced = 0, lights = 0, points = 0, sprites = 0, triangles = 0;
  world.scene.traverse(o => {
    if (o.isMesh) { meshes++; if (o.isInstancedMesh) instanced++; }
    if (o.isLight) lights++;
    if (o.isPoints) points++;
    if (o.isSprite) sprites++;
  });
  return {
    webgl2: typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext,
    renderer: gl.getParameter(gl.RENDERER),
    version: gl.getParameter(gl.VERSION),
    maxTexture: gl.getParameter(gl.MAX_TEXTURE_SIZE),
    drawCalls: info.render.calls,
    triangles: info.render.triangles,
    meshes, instanced, lights, points, sprites,
    pixelRatio: world.renderer.getPixelRatio(),
    size: world.renderer.getSize(new THREE.Vector2()).toArray(),
    camera: world.camera.position.toArray().map(n => +n.toFixed(2)),
    bulbs: world.ride.userData.bulbs.length,
    elapsed: +world.state.elapsed.toFixed(2),
    dpr: window.devicePixelRatio,
    fpsText: document.getElementById('fps').textContent,
  };
});

await page.screenshot({ path: 'screenshots/desktop-initial.png' });

// click coin
await page.click('#start');
await new Promise(r => setTimeout(r, 2500));
const afterStart = await page.evaluate(() => {
  const { world, audio } = window.__QINXI__;
  return {
    playing: world.state.playing,
    audioCtx: audio.ctx?.state || 'none',
    audioTime: +(audio.ctx?.currentTime || 0).toFixed(2),
    masterGain: audio.master?.gain.value,
    label: document.querySelector('#start .label').textContent,
    hudLive: document.getElementById('hud').classList.contains('live'),
  };
});
await page.screenshot({ path: 'screenshots/desktop-riding.png' });

// let it ride and grab another frame later
await new Promise(r => setTimeout(r, 4000));
await page.screenshot({ path: 'screenshots/desktop-riding-2.png' });

// mobile
const mobile = await browser.newPage();
const mobileErrors = [];
mobile.on('console', m => { if (m.type() === 'error') mobileErrors.push(m.text()); });
mobile.on('pageerror', e => mobileErrors.push(String(e)));
await mobile.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await mobile.goto(URL, { waitUntil: 'networkidle0', timeout: 60000 });
await mobile.waitForFunction(() => window.__QINXI__ !== undefined, { timeout: 60000 });
await new Promise(r => setTimeout(r, 3000));
const mobileFacts = await mobile.evaluate(() => {
  const { world } = window.__QINXI__;
  const c = document.querySelector('#stage canvas');
  return {
    canvas: c ? [c.clientWidth, c.clientHeight, c.width, c.height] : null,
    viewport: [innerWidth, innerHeight],
    scroll: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
    overflowX: document.documentElement.scrollWidth > innerWidth,
    state: world.state.playing,
  };
});
await mobile.screenshot({ path: 'screenshots/mobile-390x844.png' });
// tap to start on mobile
await mobile.tap('#start');
await new Promise(r => setTimeout(r, 2200));
await mobile.screenshot({ path: 'screenshots/mobile-riding.png' });
const mobileAfter = await mobile.evaluate(() => ({
  playing: window.__QINXI__.world.state.playing,
  audio: window.__QINXI__.audio.ctx?.state || 'none',
}));

console.log(JSON.stringify({
  facts, afterStart, mobileFacts, mobileAfter,
  desktopErrors: results,
  mobileErrors,
}, null, 2));

await browser.close();
