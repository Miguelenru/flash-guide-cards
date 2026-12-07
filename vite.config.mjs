// Vite is only used as a dev server / preview server. The app itself is plain static files
// (no bundler step), so the same index.html also runs from a plain `python -m http.server`.
import { defineConfig } from "vite";
export default defineConfig({ base: "./", publicDir: false, server: { open: false } });
