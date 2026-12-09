import puppeteer from 'puppeteer-core';
const url = process.env.URL || 'http://127.0.0.1:8848/';
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new',
  args: ['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader',
         '--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist',
         '--autoplay-policy=no-user-gesture-required']
});
const results = [];
for (const caseDef of [
  { name: 'desktop', w: 1440, h: 900, dsf: 1, shot: 'screenshots/desktop.png' },
  { name: 'mobile', w: 390, h: 844, dsf: 2, shot: 'screenshots/mobile-390x844.png', mobile: true }
]) {
  const page = await browser.newPage();
  const errors = [], warnings = [];
  page.on('pageerror', e => errors.push('PAGEERROR: ' + (e.stack || e.message)));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); if (m.type() === 'warn') warnings.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) errors.push('HTTP ' + r.status() + ' ' + r.url()); });
  await page.setViewport({ width: caseDef.w, height: caseDef.h, deviceScaleFactor: caseDef.dsf,
    isMobile: !!caseDef.mobile, hasTouch: !!caseDef.mobile });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await new Promise(r => setTimeout(r, 7000));
  const info = await page.evaluate(() => {
    const s = window.__SCENE__, c = document.querySelector('canvas'), e = document.querySelector('#error');
    let objects = 0, meshes = 0, lights = 0, sprites = 0;
    s.scene.traverse(o => { objects++; if (o.isMesh) meshes++; if (o.isLight) lights++; if (o.isSprite) sprites++; });
    return { hasScene: !!s, errorBox: e.style.display === 'none' ? null : e.textContent,
      status: document.querySelector('#status').textContent, fps: document.querySelector('#fps').textContent,
      canvas: c ? { w: c.width, h: c.height, cw: c.clientWidth, ch: c.clientHeight } : null,
      loadingGone: !document.querySelector('#loading'),
      objects, meshes, lights, sprites, passes: s.composer.passes.length,
      bulbs: s.ride.bulbs.length, tassels: s.emperor.tassels.length,
      lanterns: s.palace.lanterns.length,
      rockerAngle: s.ride.rocker.rotation.z, emperorTilt: s.emperor.torsoPivot.rotation.z,
      bulbIntensity: s.ride.bulbs[0].m.emissiveIntensity
    };
  });
  await page.screenshot({ path: caseDef.shot });
  // interaction + audio
  await page.click('#audioBtn');
  await new Promise(r => setTimeout(r, 1800));
  const audio = await page.evaluate(() => ({ enabled: window.__SCENE__.audio.enabled,
    state: window.__SCENE__.audio.ctx?.state, notes: window.__SCENE__.audio.melodyIndex }));
  await page.click('#camBtn'); await page.click('#lightBtn'); await page.click('#resetBtn');
  const ui = await page.evaluate(() => ({ cam: document.querySelector('#camBtn').textContent,
    ao: document.querySelector('#lightBtn').textContent }));
  await new Promise(r => setTimeout(r, 900));
  const anim = await page.evaluate(() => ({ rockerAngle: window.__SCENE__.ride.rocker.rotation.z,
    emperorTilt: window.__SCENE__.emperor.torsoPivot.rotation.z,
    bulbIntensity: window.__SCENE__.ride.bulbs[0].m.emissiveIntensity }));
  results.push({ case: caseDef.name, info, audio, ui, anim, errors, warnings: warnings.slice(0, 4) });
  await page.close();
}
console.log(JSON.stringify(results, null, 2));
await browser.close();
const bad = results.filter(r => r.errors.length || !r.info.hasScene || r.info.errorBox || !r.audio.enabled || r.audio.notes < 3);
if (bad.length) { console.error('VERIFY FAILED'); process.exit(1); }
console.log('VERIFY OK');
