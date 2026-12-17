# Contributing

Thanks for helping! This project is deliberately small: plain HTML, CSS and JavaScript, no framework and no bundler.

## Run it

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # unit tests for the maths and the A4 layout
npm run build   # static copy in dist/
npm run deploy  # publish dist/ to the gh-pages branch (live demo)
```

The live site is **GitHub Pages, deploy from the `gh-pages` branch, folder /** — not a GitHub Actions workflow. `npm run deploy` rebuilds `dist/` and force-pushes that snapshot to `gh-pages`. Do not add a workflow under `.github/workflows/` unless you mean to switch Pages to “GitHub Actions” (that needs a token with the `workflow` scope). A copy of such a workflow is kept only as `docs/github-pages-workflow.yml.example`.

## Ground rules

- **No runtime dependencies**, no CDN links, no tracking. Everything must work offline once loaded.
- Fonts and images are **files** (WOFF2/TTF/WebP/PNG/SVG), never base64 in code.
- The page must keep working when opened from `file://` (the PDF buttons then fall back to the print view).
- Any change to the maths or the sheet layout needs a test in `test/`.
- Keep all three languages in sync (`assets/i18n.js`).
- Printed output is the product: if you touch the PDF writer, compare a printed or rendered A4 page before and after (`pdftoppm -r 130 -png file.pdf out`).

## Good first contributions

- Translations (copy a language block in `assets/i18n.js`).
- Gear presets as JSON in `examples/` (flash, camera, films) with the source of the guide number.
- Bug reports with the exported set (**Export set (JSON)**) and your browser/OS.

By contributing you agree your work is released under the same license as this repository: Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0), including the Commercial Entity Exclusion and attribution requirements in [LICENSE](LICENSE).
