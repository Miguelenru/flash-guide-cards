// Publish dist/ to the gh-pages branch (GitHub Pages: Deploy from a branch, folder /).
// The branch is rebuilt from scratch each time and force-pushed: gh-pages is the site, not source history.
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const git = (args, cwd = root, extra = {}) =>
  execSync(`git ${args}`, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"], ...extra }).trim();

execSync("npm run build", { cwd: root, stdio: "inherit" });
const dist = join(root, "dist");
if (!existsSync(join(dist, "index.html"))) throw new Error("dist/index.html is missing");
if (!existsSync(join(dist, ".nojekyll"))) writeFileSync(join(dist, ".nojekyll"), "");

const remote = git("remote get-url origin");
const tmp = mkdtempSync(join(tmpdir(), "fgc-pages-"));
const env = {
  ...process.env,
  GIT_AUTHOR_NAME: "NEGATIVO",
  GIT_AUTHOR_EMAIL: "negativo@negativo.es",
  GIT_COMMITTER_NAME: "NEGATIVO",
  GIT_COMMITTER_EMAIL: "negativo@negativo.es",
};
try {
  cpSync(dist, tmp, { recursive: true });
  git("init -b gh-pages", tmp);
  git(`remote add origin ${JSON.stringify(remote)}`, tmp);
  git("add -A", tmp);
  execSync('git -c commit.gpgsign=false commit -m "Publish static site to GitHub Pages"', {
    cwd: tmp, env, stdio: "inherit",
  });
  // gh-pages is a published snapshot, not a history we merge: always replace the branch.
  execSync("git push -u origin HEAD:gh-pages --force", { cwd: tmp, stdio: "inherit" });
  const sha = git("rev-parse HEAD", tmp);
  console.log(`published ${sha} → origin/gh-pages`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
