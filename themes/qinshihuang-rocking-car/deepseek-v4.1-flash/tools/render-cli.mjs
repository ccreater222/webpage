import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const has = (name) => args.includes(name);
const value = (name, fallback) => {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};

if (has("--help")) {
  console.log(`Usage: node tools/render-cli.mjs [options]
  --out <file>       preview PNG (default artifacts/cli-preview.png)
  --width <px>       viewport width (default 1440)
  --height <px>      viewport height (default 900)
  --wait <ms>        settle wait before capture (default 2200)
  --no-start         leave the opening overlay visible
  --camera <x,y,z>   override inspection camera position
  --target <x,y,z>   override inspection look-at target
  --quality <mode>   high | balanced | low
  --hide-ui          hide the HUD for a clean render
  --json             emit machine-readable diagnostics
  --help             show this help`);
  process.exit(0);
}

const out = path.resolve(root, value("--out", "artifacts/cli-preview.png"));
const width = Number(value("--width", "1440"));
const height = Number(value("--height", "900"));
const wait = Number(value("--wait", "2200"));
const start = !has("--no-start");
const json = has("--json");
const cameraOverride = value("--camera", "");
const targetOverride = value("--target", "");
const qualityOverride = value("--quality", "");
const hideUi = has("--hide-ui");
const host = "127.0.0.1";

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${host}`);
    const requested = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
    const file = path.resolve(root, `.${requested}`);
    if (!file.startsWith(root + path.sep) && file !== path.join(root, "index.html")) {
      res.writeHead(403).end("forbidden");
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, {
      "content-type": path.extname(file) === ".html" ? "text/html; charset=utf-8" : "application/octet-stream",
      "cache-control": "no-store",
    });
    res.end(body);
  } catch {
    res.writeHead(404).end("not found");
  }
});

await new Promise((resolve) => server.listen(0, host, resolve));
const port = server.address().port;
let browser;
try {
  browser = await chromium.launch({
    headless: true,
    args: ["--ignore-gpu-blocklist", "--enable-webgl", "--use-angle=swiftshader"],
    env: { ...process.env, PLAYWRIGHT_BROWSERS_PATH: path.join(root, ".browsers") },
  });
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto(`http://${host}:${port}/index.html`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForFunction(() => window.__QIN_RIDE__?.ready === true, null, { timeout: 60000 });
  if (start) {
    await page.locator("#startButton").click();
    await page.waitForTimeout(500);
  }
  if (cameraOverride || targetOverride || hideUi || qualityOverride) {
    await page.evaluate(
      ({ camera, target, hide, quality }) => {
        const experience = window.qinRideExperience;
        if (quality) experience.setQuality(quality, false);
        if (hide) {
          document.querySelectorAll(".hud, .side-mark, .grain-layer, .scan-layer").forEach((node) => {
            node.style.display = "none";
          });
        }
        if (target) {
          const [x, y, z] = target.split(",").map(Number);
          experience.controls.target.set(x, y, z);
        }
        if (camera) {
          const [x, y, z] = camera.split(",").map(Number);
          experience.controls.minDistance = 0.8;
          experience.camera.position.set(x, y, z);
        }
        experience.controls.autoRotate = false;
        experience.controls.update();
      },
      { camera: cameraOverride, target: targetOverride, hide: hideUi, quality: qualityOverride },
    );
  }
  await page.waitForTimeout(wait);
  await mkdir(path.dirname(out), { recursive: true });
  await page.screenshot({ path: out });
  const diagnostics = await page.evaluate(() => window.__QIN_RIDE__.diagnostics());
  const result = { ok: errors.length === 0, artifact: path.relative(root, out), width, height, errors, diagnostics };
  if (json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`Rendered ${result.artifact} (${width}x${height})`);
    console.log(
      `meshes=${diagnostics.meshCount} triangles=${diagnostics.triangleCount} frames=${diagnostics.frameCount} audio=${diagnostics.audioStarted}`,
    );
    if (errors.length) console.error(errors.join("\n"));
  }
  process.exitCode = errors.length ? 1 : 0;
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
