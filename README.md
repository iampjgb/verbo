# Verbo v3 prototype

Clickable prototype of the Verbo UX overhaul (issue #44). It is a design prototype, not the Verbo app. It has no connection to the `main` or `v2` code.

Open `index.html` from any static host. Run it locally with `python3 -m http.server` in this folder.

## What is here
- `index.html`: the page (template and styles), plus PWA tags. `app.js`: the code. `support.js`: the runtime that draws the page.
- `support.js`: the design canvas runtime that the page needs.
- `data/bsb`, `data/kjv`: full Bible text, one file per book (66 each). The page loads a book the first time you open it.
- `manifest.webmanifest`, `sw.js`, `icons/`: install and offline shell.

## Changes in this prototype
Page curl turn, bottom nav that hides on scroll down, bottom drawers you can drag, verse text with Read more in the Study drawer, a one-list chapter picker, full BSB and KJV text, and a fix for the empty word study entry G6063. Later changes: Back to the Study drawer and back to a Word study page after opening a verse, a soft fade on the landing verse, word study pages with pronunciation, usage counts, a plain-words grammar parse and a per-book chart with verse lists, and source credits on the Word study, people, places, commentary, cross-reference and About screens.

## Limits
ADB, ASD and Greek text are partial (ADB and ASD 1,037 verses each, Greek John only). Fonts load from Google Fonts and fall back to system fonts offline. Not tested on a real iPhone.

## Credits
Hebrew, Aramaic and Greek dictionary entries: Translators Brief lexicons of Extended Strong's (TBESH, TBESG) by STEPBible.org, based on work at Tyndale House Cambridge, CC BY 4.0. Greek entries draw on Abbott-Smith's Manual Greek Lexicon (1922, public domain). Files in data/lex are shortened copies.
