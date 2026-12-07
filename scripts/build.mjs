// Static "build": copy index.html + assets/ (+ examples/) into dist/. No bundling, no transpiling.
import { cpSync, rmSync, mkdirSync, existsSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "dist");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, "index.html"), join(out, "index.html"));
cpSync(join(root, "assets"), join(out, "assets"), { recursive: true });
if (existsSync(join(root, "examples"))) cpSync(join(root, "examples"), join(out, "examples"), { recursive: true });
writeFileSync(join(out, ".nojekyll"), ""); // GitHub Pages: serve files as they are

const size = (d) => readdirSync(d).reduce((n, f) => { const p = join(d, f); return n + (statSync(p).isDirectory() ? size(p) : statSync(p).size); }, 0);
console.log(`built dist/ (${(size(out) / 1024).toFixed(0)} KB)`);
