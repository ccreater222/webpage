import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url || "/", "http://127.0.0.1");
    const requested = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
    const body = await readFile(path.join(root, requested.replace(/^\/+/, "")));
    response.writeHead(200, {
      "content-type": path.extname(requested) === ".html" ? "text/html; charset=utf-8" : "application/octet-stream",
      "cache-control": "no-store",
    });
    response.end(body);
  } catch {
    response.writeHead(404).end("not found");
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;
const browser = await chromium.launch({
  headless: true,
  args: ["--ignore-gpu-blocklist", "--enable-webgl", "--use-angle=swiftshader"],
  env: { ...process.env, PLAYWRIGHT_BROWSERS_PATH: path.join(root, ".browsers") },
});
const page = await browser.newPage({ viewport: { width: 1000, height: 700 }, deviceScaleFactor: 1 });
await page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForFunction(() => window.__QIN_RIDE__?.ready === true, null, { timeout: 60000 });
await page.locator("#startButton").click();
await page.evaluate(() => {
  document.querySelectorAll(".hud, .side-mark, .grain-layer, .scan-layer").forEach((node) => {
    node.style.display = "none";
  });
});
await mkdir(path.join(root, "artifacts"), { recursive: true });
const cameras = [
  ["hero-a", [5.0, 7.2, 12.5], [0, 3.55, 0.2]],
  ["hero-b", [4.0, 6.35, 10.6], [0, 3.55, 0.25]],
  ["hero-c", [6.3, 7.7, 11.4], [0, 3.3, 0.2]],
  ["hero-d", [3.5, 6.8, 12.0], [0, 3.55, 0.2]],
];
for (const [name, camera, target] of cameras) {
  await page.evaluate(
    ([cameraPos, targetPos]) => {
      const experience = window.qinRideExperience;
      experience.controls.autoRotate = false;
      experience.controls.minDistance = 0.8;
      experience.controls.target.set(...targetPos);
      experience.camera.position.set(...cameraPos);
      experience.controls.update();
    },
    [camera, target],
  );
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(root, "artifacts", `${name}.png`) });
}
await browser.close();
await new Promise((resolve) => server.close(resolve));
console.log("camera sweep complete");
