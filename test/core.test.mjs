import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { gnOut, dist, packSheet, packSlot, FT } = createRequire(import.meta.url)("../assets/core.js");

const base = { gn: 36, gnUnit: "m", gnIso: 100, iso: 400, outUnit: "m" };

test("GN 36 m @ ISO 100, film ISO 400, f/8, full power -> 9.0 m", () => {
  assert.equal(dist(base, 8, 1).toFixed(1), "9.0");
});
test("each halving of power divides the distance by sqrt(2)", () => {
  assert.ok(Math.abs(dist(base, 8, 2) - dist(base, 8, 1) / Math.SQRT2) < 1e-9);
  assert.ok(Math.abs(dist(base, 8, 4) - dist(base, 8, 1) / 2) < 1e-9);
});
test("one stop smaller aperture (f/5.6 -> f/8) divides the distance by ~sqrt(2)", () => {
  assert.ok(Math.abs(dist(base, 5.6, 1) / dist(base, 8, 1) - 8 / 5.6) < 1e-9);
});
test("four times the film ISO doubles the distance", () => {
  const a = gnOut({ ...base, iso: 100 }), b = gnOut({ ...base, iso: 400 });
  assert.ok(Math.abs(b / a - 2) < 1e-9);
});
test("feet <-> metres conversion of the guide number", () => {
  const m = gnOut({ ...base, iso: 100, gn: 30, gnUnit: "m", outUnit: "ft" });
  assert.ok(Math.abs(m - 30 * FT) < 1e-9);
  const f = gnOut({ ...base, iso: 100, gn: 100, gnUnit: "ft", outUnit: "m" });
  assert.ok(Math.abs(f - 100 / FT) < 1e-9);
});
test("A4 sheet holds 2 x 4 = 8 cards of 85 x 54 mm", () => {
  const sh = packSheet();
  assert.deepEqual([sh.cols, sh.rows, sh.n], [2, 4, 8]);
  assert.ok(sh.mar * 2 + sh.cols * sh.cs[0] + (sh.cols - 1) * sh.gap <= sh.pw);
  assert.ok(sh.mar * 2 + sh.rows * sh.cs[1] + (sh.rows - 1) * sh.gap <= sh.ph);
});
test("duplex: every back sits exactly behind its front (long-edge flip)", () => {
  const sh = packSheet();
  for (let i = 0; i < sh.n; i++) {
    const f = packSlot(i, "front", sh), b = packSlot(i, "back", sh);
    assert.equal(f.y, b.y);
    assert.equal(f.x + b.x + sh.cs[0], sh.pw); // mirrored across the vertical centre line
  }
});
