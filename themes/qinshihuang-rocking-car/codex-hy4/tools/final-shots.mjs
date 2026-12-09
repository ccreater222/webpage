import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new',
  args: ['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle',
    '--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
});
for (const c of [
  { n:'desktop', w:1440, h:900, dsf:1 },
  { n:'mobile-390x844', w:390, h:844, dsf:2, m:true }
]) {
  const p = await browser.newPage();
  await p.setViewport({width:c.w,height:c.h,deviceScaleFactor:c.dsf,isMobile:!!c.m,hasTouch:!!c.m});
  await p.goto('http://127.0.0.1:8848/',{waitUntil:'domcontentloaded',timeout:60000});
  // wait until real frames have been composited, then let the veil fade out
  await p.waitForFunction(() => window.__SCENE__ && window.__SCENE__.ride.t > 0.4, {timeout:120000});
  await new Promise(r=>setTimeout(r,1800));
  const st = await p.evaluate(()=>({veil:!!document.querySelector('#loading'),t:window.__SCENE__.ride.t,
    canvas:[document.querySelector('canvas').width,document.querySelector('canvas').height],
    error:document.querySelector('#error').style.display}));
  await p.screenshot({path:`screenshots/${c.n}.png`});
  console.log(c.n, JSON.stringify(st));
  await p.close();
}
await browser.close();
