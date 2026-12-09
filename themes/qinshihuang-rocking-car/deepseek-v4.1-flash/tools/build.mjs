import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const template = await readFile(path.join(root, "src/index.template.html"), "utf8");
const styles = await readFile(path.join(root, "src/styles.css"), "utf8");
const app = await readFile(path.join(root, "src/app.js"), "utf8");

if (!template.includes("/*__STYLES__*/") || !template.includes("/*__APP__*/")) {
  throw new Error("Template placeholders are missing.");
}
if (app.includes("</script")) {
  throw new Error("App source contains a closing script tag.");
}

const built = template.replace("/*__STYLES__*/", styles).replace("/*__APP__*/", app);
await writeFile(path.join(root, "index.html"), built);

const bytes = Buffer.byteLength(built);
console.log(`Built index.html (${(bytes / 1024).toFixed(1)} KiB, app ${(Buffer.byteLength(app) / 1024).toFixed(1)} KiB)`);
