# Verbo

A Bible-study web app: read, compare versions side by side, study with Hebrew and Greek, commentaries, maps and guided study, and keep notes. It installs on phones, tablets and computers and works offline.

## Use it
Open the site address on any device:
- **Android, or Chrome/Edge on a computer:** choose **Install** (in Settings, or in the browser's address bar).
- **iPhone or iPad:** in Safari, tap **Share**, then **Add to Home Screen**.

Bible texts save to the device automatically. Extra study sets (Hebrew and Greek, commentaries, maps) can be saved in **Settings → Offline library**.

## What's here
- `index.html`: opens the new Verbo (`/v3/`, branch `v3`); people with notes in the old app get a choice first
- `old.html`: the whole old app
- `bible/`: Bible texts and study data
- `manifest.webmanifest`, `sw.js`, `icons/`, `screens/`: what makes it installable and offline
- `offline-packs.json`: the study sets offered for offline use

AI features (Ask AI, written studies, cloud sync) work when Verbo runs inside Claude.

## Credits
Hebrew and Greek dictionary entries: Translators Brief lexicons of Extended Strong's (TBESH, TBESG) by STEPBible.org, based on work at Tyndale House Cambridge, CC BY 4.0.

Calvin's Commentary on Acts (translated by Henry Beveridge, public domain): text from the Christian Classics Ethereal Library (ccel.org), split into chapters and verses for Verbo.

Words of Jesus (red letters): marked in the CrossWire KJV module (public domain), taken from the open-bibles collection (github.com/seven1m/open-bibles) and matched word by word to the KJV text in Verbo.

Grammar, sentence roles, referents and meaning groups: MACULA Greek (SBLGNT) and MACULA Hebrew (WLC) by Clear Bible and Biblica, CC BY 4.0 (github.com/Clear-Bible), including semantic domains from the Semantic Dictionary of Biblical Greek and the Semantic Dictionary of Biblical Hebrew (United Bible Societies, used with permission within MACULA). Built into `bible/mac/`.

Book introductions and outlines (`bible/intro/intros.json`): written with AI for Verbo and labelled "Made with AI" in the app.

Aramaic (Peshitta): Syriac New Testament, British and Foreign Bible Society text (public domain), from the Oxford-BYU Digital Syriac Corpus, TEI edition by James E. Walters (CC BY 4.0). Murdock (from the Aramaic): James Murdock, 1852 (public domain), via the CrossWire SWORD module. Syriac font: Noto Sans Syriac (SIL OFL). Aramaic words in Daniel, Ezra and Jeremiah 10:11 are marked from MACULA Hebrew.
