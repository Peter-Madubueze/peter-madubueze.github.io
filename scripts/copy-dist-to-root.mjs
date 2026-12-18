import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const dist = join(root, "dist");

if (!existsSync(dist)) {
  console.error("dist/ is missing. Run npm run build first.");
  process.exit(1);
}

const assetsDir = join(root, "assets");
if (existsSync(assetsDir)) {
  rmSync(assetsDir, { recursive: true, force: true });
}

for (const name of readdirSync(dist)) {
  cpSync(join(dist, name), join(root, name), { recursive: true });
}

mkdirSync(root, { recursive: true });
console.log("Copied dist/ to the repository root for GitHub Pages.");
