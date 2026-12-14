# Verbo (v2)

The new Verbo: a mobile-first Bible study app. Read, compare versions, study words in Hebrew and Greek, read commentaries, keep notes and journals, follow reading plans and lead a cell group. Free, no ads. It installs on phones, tablets and computers and works offline.

This branch is published at **/v2/** on the Verbo site. The older app on `main` stays at the site root.

## Install it
- **Android, or Chrome/Edge on a computer:** open the site and choose **Install app** (in the browser menu or the address bar).
- **iPhone or iPad:** in Safari, tap **Share**, then **Add to Home Screen**.

Everything you make (notes, highlights, journals, imported books) stays on your device.

## What's here
- `index.html`, `app.js`: the app (built; do not edit by hand)
- `b/`: Bible texts, study packs, maps and other data, one file per pack
- `fonts/`, `vendor/pdfjs/`: fonts and the PDF reader, stored here so the app works offline
- `manifest.webmanifest`, `sw.js`, `icons/`: what makes it installable and offline
- `src/Verbo.dc.html`: the source, the same file as the Verbo design prototype
- `tools/`: the build that turns the source into the app (`compile.mjs` turns the prototype markup into Preact render code; `build.mjs` packages data, fonts and the offline worker)

## Credits
Sources and licences for each Bible version, commentary and dataset are listed in the app under **Menu → About Verbo**. Built with [Preact](https://preactjs.com) (MIT) and [PDF.js](https://mozilla.github.io/pdf.js/) (Apache 2.0). Fonts: Inter, Literata, Lora, Atkinson Hyperlegible, Caveat and Noto Serif Hebrew (SIL Open Font License), from Fontsource.
