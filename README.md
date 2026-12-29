# Verbo

A Bible study app that works without internet. It is live at https://iampjgb.github.io/verbo/ (the app itself is at `/v3/`).

## Branches
- `main`: the app (version 3). Pull requests go here.
- `old-app`: the first Verbo and the front page of the site.
- `v2`: the second Verbo. It is not on the site.

## What is here
- `index.html`: the page (template and styles). `app.js`: the code. `support.js`: the runtime that draws the page.
- `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/`: installing and working offline.
- `data/`: Bible texts, dictionaries, commentaries, maps and pictures. `tools/sources.json` names the source of each.
- `build/`, `tools/`: the scripts that made the data, and the release checks in `tools/ci/`.
- `CLAUDE.md`: rules and notes for changing the app.

## Run and check
Start any static server in this folder, such as `python3 -m http.server`, and open it.
Checks: `python tools/ci/validate.py` and `python tools/ci/smoke.py`.

## Credits
Sources and licenses are listed in the app under About and sources.
