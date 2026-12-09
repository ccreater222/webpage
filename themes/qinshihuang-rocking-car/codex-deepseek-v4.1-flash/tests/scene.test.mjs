import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const indexFile = path.join(root, "index.html");
const browsersPath = path.join(root, ".browsers");

async function readIndex() {
  return readFile(indexFile, "utf8");
}

function makeServer() {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url || "/", "http://127.0.0.1");
      const requested = url.pathname === "/" ? "/index.html" : url.pathname;
      const file = path.join(root, requested.replace(/^\/+/, ""));
      if (!file.startsWith(root)) {
        res.writeHead(403).end("forbidden");
        return;
      }
      const body = await readFile(file);
      const ext = path.extname(file);
      const type =
        ext === ".html"
          ? "text/html; charset=utf-8"
          : ext === ".js" || ext === ".mjs"
            ? "text/javascript; charset=utf-8"
            : ext === ".css"
              ? "text/css; charset=utf-8"
              : "application/octet-stream";
      res.writeHead(200, { "content-type": type, "cache-control": "no-store" });
      res.end(body);
    } catch {
      res.writeHead(404).end("not found");
    }
  });
}

test("single-file scene source contains the required visual and interaction contract", async () => {
  const html = await readIndex();
  assert.match(html, /<canvas[^>]+data-scene-root/);
  assert.match(html, /id="startButton"/);
  assert.match(html, /id="soundButton"/);
  assert.match(html, /id="resetButton"/);
  assert.match(html, /three@0\.170\.0/);
  assert.match(html, /WebGLRenderer/);
  assert.match(html, /ACESFilmicToneMapping/);
  assert.match(html, /SSAOPass/);
  assert.match(html, /UnrealBloomPass/);
  assert.match(html, /AudioContext/);
  assert.match(html, /createPalace/);
  assert.match(html, /createEmperor/);
  assert.match(html, /createSheepRide/);
  assert.match(html, /createToyAudio/);
  assert.match(html, /nonlinearRock/);
  assert.match(html, /咸陽宮/);
  assert.match(html, /冕冠|十二旒/);
  assert.doesNotMatch(html, /<script[^>]+src="(?!https:\/\/)/);
  assert.doesNotMatch(html, /<img[^>]+src="https?:\/\//);
  const info = await stat(indexFile);
  assert.ok(info.size > 80_000, `expected substantial authored scene, got ${info.size} bytes`);
});

test("live scene renders, animates nonlinearly, plays audio, and supports orbit", { timeout: 300_000 }, async (t) => {
  const server = makeServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--ignore-gpu-blocklist",
      "--enable-webgl",
      "--use-angle=swiftshader",
      "--disable-dev-shm-usage",
    ],
    env: { ...process.env, PLAYWRIGHT_BROWSERS_PATH: browsersPath },
  });
  t.after(async () => {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const pageErrors = [];
  const consoleErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });

  await page.goto(`http://127.0.0.1:${port}/index.html`, {
    waitUntil: "domcontentloaded",
    timeout: 120_000,
  });
  await page.waitForFunction(() => window.__QIN_RIDE__?.ready === true, null, {
    timeout: 120_000,
  });
  await page.waitForTimeout(1200);

  const opened = await page.evaluate(() => window.__QIN_RIDE__.diagnostics());
  assert.ok(opened.meshCount >= 180, `expected 180+ meshes, got ${opened.meshCount}`);
  assert.ok(opened.triangleCount >= 200_000, `expected 200k+ triangles, got ${opened.triangleCount}`);
  assert.ok(opened.faceFeatureCount >= 12, `expected sculpted face features, got ${opened.faceFeatureCount}`);
  assert.equal(pageErrors.length, 0, pageErrors.join("\n"));
  assert.equal(consoleErrors.length, 0, consoleErrors.join("\n"));

  await page.locator("#startButton").click();
  await page.waitForFunction(() => window.__QIN_RIDE__.diagnostics().audioStarted === true);
  await page.waitForFunction(
    () => {
      const d = window.__QIN_RIDE__.diagnostics();
      return d.audioState === "running" && d.audioLevel > 0.0005;
    },
    null,
    { timeout: 15_000 },
  );

  const samples = [];
  let previousFrame = opened.frameCount;
  for (let i = 0; i < 7; i += 1) {
    await page.waitForFunction(
      (frame) => window.__QIN_RIDE__.diagnostics().frameCount > frame,
      previousFrame,
      { timeout: 30_000 },
    );
    const sample = await page.evaluate(() => {
      const d = window.__QIN_RIDE__.diagnostics();
      return {
        rock: d.rideRock,
        pitch: d.ridePitch,
        bulb: d.bulbSignature,
        frames: d.frameCount,
        audio: d.audioStarted,
        audioLevel: d.audioLevel,
        triangles: d.triangleCount,
      };
    });
    samples.push(sample);
    previousFrame = sample.frames;
  }
  assert.ok(samples.at(-1).frames > samples[0].frames + 4, "render loop did not advance");
  assert.ok(new Set(samples.map((s) => s.rock.toFixed(5))).size >= 5, "ride rock is static/flat");
  assert.ok(new Set(samples.map((s) => s.bulb.toFixed(5))).size >= 3, "bulbs are not chasing");
  assert.ok(samples.every((s) => s.audio), "audio did not stay active");
  assert.ok(samples.some((s) => s.audioLevel > 0.0005), "audio graph is silent");

  const before = await page.evaluate(() => {
    const c = window.__QIN_RIDE__.camera.position;
    return { x: c.x, y: c.y, z: c.z };
  });
  await page.mouse.move(730, 430);
  await page.mouse.down();
  await page.mouse.move(930, 470, { steps: 12 });
  await page.mouse.up();
  await page.waitForFunction(
    (frame) => window.__QIN_RIDE__.diagnostics().frameCount > frame + 1,
    previousFrame,
    { timeout: 30_000 },
  );
  const after = await page.evaluate(() => {
    const c = window.__QIN_RIDE__.camera.position;
    return { x: c.x, y: c.y, z: c.z };
  });
  const delta =
    Math.abs(after.x - before.x) + Math.abs(after.y - before.y) + Math.abs(after.z - before.z);
  assert.ok(delta > 0.05, "orbit drag did not move the camera");

  await page.locator("#soundButton").click();
  await page.waitForFunction(() => window.__QIN_RIDE__.diagnostics().muted === true, null, {
    timeout: 10_000,
  });
  assert.equal(
    await page.evaluate(() => window.__QIN_RIDE__.diagnostics().muted),
    true,
    "sound toggle did not mute",
  );
  await page.locator("#soundButton").click();
  await page.waitForFunction(() => window.__QIN_RIDE__.diagnostics().muted === false);

  await page.locator("#resetButton").click();
  await page.waitForFunction(
    (frame) => window.__QIN_RIDE__.diagnostics().frameCount > frame + 1,
    previousFrame,
    { timeout: 30_000 },
  );
  const reset = await page.evaluate(() => window.__QIN_RIDE__.diagnostics());
  assert.ok(reset.cameraDistance > 8 && reset.cameraDistance < 30);
  await page.evaluate(() => document.querySelector("#toast")?.classList.remove("visible"));
  await page.screenshot({ path: path.join(root, "artifacts", "desktop-verification.png") });
  assert.equal(pageErrors.length, 0, pageErrors.join("\n"));
  assert.equal(consoleErrors.length, 0, consoleErrors.join("\n"));
  await page.close();
});
