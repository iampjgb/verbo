# Verbo Trial

A test of a rebuilt Verbo with React components and Tailwind. It has two screens: Home and the Bible reader. The live app (the rest of this branch) is not changed by it.

- **Going back:** Version 361 is kept on the branch `v361-keep`. The trial is only this folder: leave it out and nothing else changes.
- **Address:** `/next/trial.html`, beside `/v3/`. There must be no `index.html` in this folder. The first Verbo's offline worker looks after the whole site and would save such a page as its own.
- **Saved data:** everything is named `vnext-` and goes through `src/lib/store.ts`. Never use a name of the live app (`verbo-`, `vb-`, `vb2-`, `vblock-`) and never open its database. `tests/trial.py` compares all of the live app's data before and after.
- **Bible text, pictures and fonts** are read from `/v3/`, because a third copy would take the site close to GitHub's limit of 1 GB. The offline copy keeps them under addresses of the trial.
- `src/gen/` is made from `app.js` by `tools/extract.py`.
- **Reader:** chapters below may be added at any time; chapters above only while the page is still, and only with their text. The words being read stay in place after every redraw (`hold`).

```
npm ci && npm run build
python3 tests/trial.py                               # needs playwright, as in tools/ci
VERBO_TEST_ENGINE=webkit python3 tests/trial.py      # Safari's engine
python3 tests/shots.py OUT                           # pictures of both apps, side by side
python3 tests/speed.py                               # times both apps
```
