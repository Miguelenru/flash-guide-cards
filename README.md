<div align="center">

<img src="docs/hero.png" alt="Flash Guide Cards: pocket flash-distance cards for film photographers" width="100%">

# ⚡ Flash Guide Cards

**Type your flash and your film. Get a pocket card that tells you how far to stand. Print it, cut it, laminate it, stick it in the camera bag.**

Free for non-commercial use · source-available · no account · no tracking · prints as a razor-sharp vector PDF

[![Live demo](https://img.shields.io/badge/▶_Live_demo-open_the_app-ffce2e?style=for-the-badge&labelColor=110f0d)](https://miguelenru.github.io/flash-guide-cards/)

[![License: CC BY-NC 4.0](https://img.shields.io/badge/license-CC_BY--NC_4.0_(Non--Commercial)-ffce2e?labelColor=110f0d)](LICENSE)
![Vector PDF](https://img.shields.io/badge/PDF-100%25_vector-ffce2e?labelColor=110f0d)
![No build step](https://img.shields.io/badge/runtime-vanilla_JS-ffce2e?labelColor=110f0d)
![Languages](https://img.shields.io/badge/UI-EN_·_ES_·_RU-ffce2e?labelColor=110f0d)
[![Made by Negativo](https://img.shields.io/badge/made_by-Negativo-110f0d?labelColor=ffce2e&color=110f0d)](https://negativo.es/?utm_source=github&utm_medium=oss&utm_campaign=flash-guide-cards)

[**English**](#readme) · [**Español**](#-en-español) · [**Русский**](#-по-русски)

</div>

---

## Why this exists

Shooting film with an old manual flash means doing maths in the dark: *guide number ÷ aperture, then correct for the film speed, then for the power setting…* And the answer is "how many metres can the subject be from the flash". You will not remember that table at a wedding, a party or a street portrait at night.

**Flash Guide Cards** turns your flash guide number and your film into a tidy credit-card-sized chart: apertures down the side, flash power across the top, distance in every cell. Print one, or a whole stack for every film you carry.

<div align="center">
<img src="docs/demo.gif" alt="Demo: typing a guide number and ISO updates the card live; switching theme; flipping to the back; adding more cards to the print set" width="760">
</div>

| Dark (saves your eyes) | Light (saves your ink) | The back |
|---|---|---|
| <img src="docs/card-dark-front.png" alt="Dark card, front"> | <img src="docs/card-light-front.png" alt="Light card, front"> | <img src="docs/card-dark-back.png" alt="Card back with the Negativo camera logo"> |

## What you get

- 🎯 **Live card preview.** Change anything and the card updates instantly.
- 🗂 **Print set.** Add as many cards as you want (one per film, per flash, per camera), reorder, duplicate, remove.
- 📄 **One A4 document.** 85 × 54 mm cards, 8 per sheet, **crop marks**, and the backs **mirrored for long-edge duplex** so every back lands exactly behind its front. Extra pages are added automatically.
- 🖨 **Vector PDF.** Real text, real lines, embedded fonts (Latin + Cyrillic). Crisp at any zoom, ~100 KB for a whole set.
- 🌗 **Dark and light cards.** Black cards look great; light cards use almost no ink.
- 🎞 **Your gear, your numbers.** Guide number in metres or feet at any ISO, film ISO, output in metres or feet, any list of apertures and power levels, closest-focus cut-off, shutter type (leaf or focal-plane) and X-sync speed.
- 🌒 **Background-light table on the back.** Flash freezes the subject, but how bright must the background be to show up? The back of the card answers that for each shutter speed.
- 💾 **Export / import sets as JSON**, so you can share your cards (see [`examples/`](examples)).
- 🌍 **English · Español · Русский.** Automatic from your browser, or `?lang=es`.
- 🔒 **Everything runs in your browser.** Nothing is uploaded. No cookies, no analytics, no server.

<div align="center">
<img src="docs/ui-dark.png" alt="Screenshot of the app in dark mode" width="49%"> <img src="docs/ui-light.png" alt="Screenshot of the app in light mode" width="49%">
</div>

<div align="center">
<img src="docs/ui-mobile.png" alt="Mobile layout" height="420"> <img src="docs/ui-dark-es.png" alt="Spanish interface" height="420"> <img src="docs/ui-dark-ru.png" alt="Russian interface" height="420">
</div>

## The A4 print set

Eight cards per sheet, fronts on one side, backs on the other. Print **double-sided, flip on the long edge, at 100 %**.

<div align="center">
<img src="docs/a4-front.png" alt="A4 sheet, front side: eight cards with crop marks" width="48%"> <img src="docs/a4-back.png" alt="A4 sheet, back side: eight mirrored card backs" width="48%">
</div>

### Print, cut, laminate

1. Click **Download PDF · all cards**.
2. Open it in a PDF viewer. Print on **A4**, **both sides**, **flip on the long edge**, scale **100 % / actual size** (never "fit to page").
3. Cut along the crop marks. Cards are **85 × 54 mm**, which is a bank card.
4. Laminate in a **54 × 86 mm** card pouch. For comfortable sealing margins use a slightly larger pouch, or pick the **80 × 48 mm** card size, which is made for the 54 × 86 pouch.
5. Round the corners if you like. Punch a hole and put it on the flash strap.

> Printer doesn't do duplex? Print page 1, put the sheet back in the tray (long-edge flip) and print page 2. Do a test on scrap paper first, and keep the card sizes at 100 %.

## How the maths works

```
                          ┌────────────┐
distance  =  guide number × √(film ISO ÷ rated ISO) × √(power) ÷ f-number
                          └────────────┘
```

- **Guide number (GN)** is the flash's strength, usually quoted **at ISO 100, in metres, at full power**. Use the one from your flash manual. You can enter it in feet and at any ISO.
- **Film ISO**: a film four times faster makes the flash reach twice as far (√4 = 2).
- **Power**: each halving of power (1/1 → 1/2 → 1/4 …) divides the distance by √2 ≈ 1.41.
- **f-number**: opening up one stop (f/8 → f/5.6) multiplies the distance by ≈ 1.41.

**Worked example.** GN 36 m at ISO 100, ISO 400 film, f/8, full power:

`36 × √(400 ÷ 100) × √(1) ÷ 8 = 36 × 2 ÷ 8 = 9.0 m`

(This exact case is a unit test: [`test/core.test.mjs`](test/core.test.mjs).)

Notes that matter in practice:

- Shutter speed does **not** change how much flash reaches the film. It only has to be one the flash can sync with: **leaf shutters sync at every speed** (typical of medium format: Rolleiflex, Hasselblad, Mamiya C), **focal-plane shutters only up to their X-sync speed**.
- Guide numbers are measured indoors, where walls bounce light back. Outdoors at night, open up ⅔ to 1 stop or treat the distance as a maximum.
- Distances shorter than your lens can focus are dropped, and rows or columns left empty disappear.
- Treat the cards as a very good starting point, not a lab instrument. Check against your own flash manual and shoot a test roll.

## Example: Godox iM30 + Kiev 30

A real use case that started this project: a tiny **Godox iM30** (GN 15 m at ISO 100) on a **Kiev 30** (16 mm subminiature, closest focus 0.5 m, flash sync at every speed) with three slow films, well below ISO 100: *Kodak Imagelink HQ (ISO 12)*, *Agfa Aviphot Pan (ISO 25)* and *Kodak Vision 250D (ISO 50)*.

Load the ready-made sets (**Import set** button) or open the PDFs directly:

| Set | Import | Ready-to-print PDF |
|---|---|---|
| Dark cards | [`examples/im30-kiev30-dark.json`](examples/im30-kiev30-dark.json) | [`examples/im30-kiev30-dark.pdf`](examples/im30-kiev30-dark.pdf) |
| Light cards | [`examples/im30-kiev30-light.json`](examples/im30-kiev30-light.json) | [`examples/im30-kiev30-light.pdf`](examples/im30-kiev30-light.pdf) |
| Starter: 8 cards, GN 20 / 28 / 36 / 45 at ISO 100 and 400 film | [`examples/starter-8-cards.json`](examples/starter-8-cards.json) | [`examples/starter-8-cards.pdf`](examples/starter-8-cards.pdf) |

<div align="center">
<img src="docs/a4-kiev30-dark.png" alt="A4 sheet with three iM30 + Kiev 30 cards, dark" width="48%"> <img src="docs/a4-kiev30-light.png" alt="A4 sheet with three iM30 + Kiev 30 cards, light" width="48%">
</div>

The iM30 guide number comes from <https://www.shaka1277.com/flash>. Always double-check yours against the manual.

## Run it yourself

There is **no build step and no backend**. It is plain HTML + CSS + JS (about 115 KB of code and strings; fonts self-hosted as WOFF2).

**Option A. Use the hosted app:** <https://miguelenru.github.io/flash-guide-cards/>

**Option B. Run it locally with Node** (recommended: gives you the direct PDF download):

```bash
git clone https://github.com/Miguelenru/flash-guide-cards.git
cd flash-guide-cards
npm install
npm run dev          # http://localhost:5173
```

**Option C. No Node? Any static server works:**

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

**Option D. Just open `index.html`** (download the ZIP, double-click). The whole UI, card preview and SVG export work. Browsers block loading PDF fonts from `file://`, so the PDF buttons switch to the browser's **Print → Save as PDF** view, which produces the same A4 sheets (vector too). For the one-click PDF download use B or C.

**Build a static copy** to put on any host (GitHub Pages, Netlify, your own server):

```bash
npm test             # maths + A4 layout unit tests
npm run build        # → dist/
```

The public demo at <https://miguelenru.github.io/flash-guide-cards/> is that `dist/` folder, published on the **`gh-pages`** branch (GitHub Pages set to *Deploy from a branch*, folder `/`). To update it after a change:

```bash
npm run deploy       # builds dist/ and force-pushes it to gh-pages
```

(`gh-pages` is only the published snapshot, not source history.) An unused GitHub Actions workflow, if you ever prefer CI, lives in [`docs/github-pages-workflow.yml.example`](docs/github-pages-workflow.yml.example).

### Project layout

```
index.html          the app (single page)
assets/core.js      pure maths + A4 layout (no DOM, unit-tested)
assets/tool.js      UI, card layout, SVG + vector PDF writers, print view
assets/i18n.js      all strings (EN / ES / RU)
assets/tool.css     styles
assets/fonts/       Inter, JetBrains Mono, Space Grotesk (WOFF2) + PDF subsets (TTF)
examples/           importable sets and ready-to-print PDFs
scripts/build.mjs   copies the site to dist/
```

The PDF is written by hand (no libraries): Type 0 / Identity-H fonts with a `ToUnicode` map, Flate-compressed streams and Form XObjects, so each card is drawn once and placed many times.

### Add a language

Copy one block in [`assets/i18n.js`](assets/i18n.js), translate it, and add the code to `LANGS` in [`assets/tool.js`](assets/tool.js) plus a link in the header of `index.html`. If it needs glyphs outside Latin/Cyrillic, add a font subset too.

## Roadmap

Ideas, not promises. PRs welcome.

- [ ] Half-stop power steps (+0.5) on the cards
- [ ] More paper sizes (US Letter) and card sizes
- [ ] Import flash/film presets from a small community database
- [ ] Offline PWA with install prompt
- [ ] Exposure-compensation row (bounce, diffuser, bare-bulb)
- [ ] More UI languages (FR, DE, IT, PT, JA?)

## Contributing

Bug reports, translations and gear presets are very welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Made by Negativo

<a href="https://negativo.es/?utm_source=github&utm_medium=oss&utm_campaign=flash-guide-cards"><b>Negativo</b> (negativo.es)</a> is a home for film photography: manuals, guides and tools for analog cameras. This tool started as a feature there and is now free for everybody. If it saves you a roll, come say hi.

Licensed under [CC BY-NC 4.0](LICENSE) (non-commercial; attribution to Miguel de la Cruz / Negativo required; not for use by for-profit companies). Fonts: Inter, JetBrains Mono and Space Grotesk, under the SIL Open Font License 1.1.

---

## 🇪🇸 En español

**Tarjetas guía de flash**: introduce el número guía de tu flash y la sensibilidad de tu película y obtén una tarjeta de bolsillo con la distancia a la que debe estar el sujeto, para cada diafragma y cada potencia. Imprímela, recórtala, plastifícala y llévala en la bolsa.

- Prueba la app: <https://miguelenru.github.io/flash-guide-cards/?lang=es>
- Una tarjeta suelta o un **set de tarjetas en un único PDF A4** (85 × 54 mm, 8 por hoja, **marcas de corte**, reversos **espejados para dúplex por el borde largo**).
- **PDF vectorial**: texto y líneas reales, nítido a cualquier tamaño.
- Fórmula: **distancia = NG × √(ISO película ÷ ISO del NG) × √(potencia) ÷ diafragma**.
- Los obturadores centrales (habituales en **medio formato**: Rolleiflex, Hasselblad, Mamiya C) sincronizan el flash a todas las velocidades; los de plano focal, solo hasta su velocidad X.
- **Imprimir:** A4, doble cara, **volteo por el borde largo**, escala **100 %** (tamaño real, nunca «ajustar a la página»). Corta por las marcas y plastifica en funda de **54 × 86 mm**.
- **En local:** `npm install && npm run dev`, o `python3 -m http.server`, o abre `index.html` (en ese caso el PDF sale por «Imprimir → Guardar como PDF»).
- **Publicar la demo** (rama `gh-pages`): `npm run deploy`.
- Ejemplo incluido: **Godox iM30 + Kiev 30** con tres películas (ver [`examples/`](examples)).

Hecho por [Negativo](https://negativo.es/?utm_source=github&utm_medium=oss&utm_campaign=flash-guide-cards). [CC BY-NC 4.0](LICENSE): uso no comercial, atribución obligatoria a Miguel de la Cruz / Negativo; prohibido el uso por empresas con actividad comercial o con ánimo de lucro.

## 🇷🇺 По-русски

**Карточки ведущего числа для вспышки.** Введите ведущее число (GN) вашей вспышки и чувствительность плёнки, и получите карманную карточку: на каком расстоянии должен быть объект при каждой диафрагме и мощности. Распечатайте, вырежьте, заламинируйте.

- Приложение: <https://miguelenru.github.io/flash-guide-cards/?lang=ru>
- Одна карточка или **набор карточек в одном PDF формата A4** (85 × 54 мм, по 8 на лист, **метки реза**, оборот **зеркально для двусторонней печати по длинному краю**).
- **Векторный PDF** с кириллицей.
- Формула: **расстояние = GN × √(ISO плёнки ÷ ISO для GN) × √(мощность) ÷ диафрагма**.
- **Печать:** A4, двусторонняя, **переворот по длинному краю**, масштаб **100 %**. Ламинируйте в файле для карточек **54 × 86 мм**.
- **Локально:** `npm install && npm run dev`, либо `python3 -m http.server`, либо откройте `index.html` (тогда PDF через «Печать → Сохранить как PDF»).
- **Публикация демо** (ветка `gh-pages`): `npm run deploy`.
- В примерах: **Godox iM30 + Kiev 30** с тремя плёнками ([`examples/`](examples)).

Сделано в [Negativo](https://negativo.es/?utm_source=github&utm_medium=oss&utm_campaign=flash-guide-cards). [CC BY-NC 4.0](LICENSE): только некоммерческое использование; обязательная атрибуция Miguel de la Cruz / Negativo; запрещено использование коммерческими организациями и компаниями с целью извлечения прибыли.
