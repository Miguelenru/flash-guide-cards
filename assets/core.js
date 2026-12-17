/* Flash Guide Cards - pure maths and sheet layout (no DOM). Works in the browser and in Node. CC BY-NC 4.0. */
(function (root) {
  "use strict";
  var FT = 3.28084; /* feet per metre */

  /* Guide number converted to the output unit, and corrected for the film ISO. */
  function gnOut(s) {
    var g = +s.gn || 0;
    if (s.gnUnit !== s.outUnit) g = s.gnUnit === "ft" ? g / FT : g * FT;
    return g * Math.sqrt((+s.iso || 100) / (+s.gnIso || 100));
  }

  /* Flash-to-subject distance for f-number N at power p (1 = full, 2 = 1/2, 4 = 1/4 ...).
     Distance = GN x sqrt(film ISO / rated ISO) x sqrt(1/power) / N */
  function dist(s, N, p) {
    return gnOut(s) * Math.sqrt(1 / p) / N;
  }

  /* A4 portrait, 85 x 54 mm cards, 6 mm gap, 10 mm margin -> 2 x 4 = 8 cards per sheet. */
  function packSheet() {
    var cs = [85, 54], gap = 6, mar = 10, pw = 210, ph = 297;
    var cols = Math.floor((pw - 2 * mar + gap) / (cs[0] + gap));
    var rows = Math.floor((ph - 2 * mar + gap) / (cs[1] + gap));
    return { pw: pw, ph: ph, cols: cols, rows: rows, n: cols * rows, cs: cs, gap: gap, mar: mar };
  }

  /* Position (mm) of card i. On the back the columns are mirrored, so with long-edge duplex
     every back lands exactly behind its front. */
  function packSlot(i, side, sh) {
    sh = sh || packSheet();
    var r = Math.floor(i / sh.cols), c = i % sh.cols;
    var y = sh.mar + r * (sh.cs[1] + sh.gap);
    var x = side === "back"
      ? sh.pw - sh.mar - sh.cs[0] - c * (sh.cs[0] + sh.gap)
      : sh.mar + c * (sh.cs[0] + sh.gap);
    return { x: x, y: y, r: r, c: c };
  }

  var api = { FT: FT, gnOut: gnOut, dist: dist, packSheet: packSheet, packSlot: packSlot };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.FlashCore = api;
})(typeof window !== "undefined" ? window : globalThis);
