# Verbo Trial

A test of a rebuilt Verbo with React components and Tailwind. It has Home, the Bible reader, Study, Search, the Library, notes, maps, Bible audio, Memorize and a person's own books; `AREAS.md` says which folder is what. The live app (the rest of this branch) is not changed by it.

- **Going back:** Version 361 is kept on the branch `v361-keep`. The trial is only this folder: leave it out and nothing else changes.
- **Address:** `/next/trial.html`, beside `/v3/`. There must be no `index.html` in this folder. The first Verbo's offline worker looks after the whole site and would save such a page as its own.
- **Saved data:** everything is named `vnext-` and goes through `src/lib/store.ts`. Never use a name of the live app (`verbo-`, `vb-`, `vb2-`, `vblock-`) and never open its database. `tests/trial.py` compares all of the live app's data before and after.
- **Bible text, pictures and fonts** are read from `/v3/`, because a third copy would take the site close to GitHub's limit of 1 GB. The offline copy keeps them under addresses of the trial.
- **Notes** (`src/notes/`) are kept in the live app's own HTML, in the trial's own database `vnext-lib`. `html.ts` holds the three rules: a part that wasn't edited is written back exactly as it came, a part is only editable when it can be written back the same, and anything else is shown but locked. `tests/notes.py` takes notes made by the live app over in a real backup, changes one word in each, compares everything else, and restores them in the live app. Recordings, drawings and handwriting are shown and can be taken out, not edited. `backup.ts` also opens locked backups; what is typed is never kept. A new file waits in `hold()` until its note is saved, so both go in one step. Folders change through `move()` only. `tpl.ts` (templates), `refs.ts` and `links.ts` (references) follow the live app's own functions; `lists.json` is made from `app.js` by `node next/src/notes/lists.mjs`. `PART=1`, `2` or `3` runs a part of `tests/notes.py`.
- **Pages and drawers** go through `src/lib/nav.ts`: addresses after the #, and `peek()` for the one small drawer. The addresses of the Library are listed in `src/library/Library.tsx`; `tests/joined.py` walks from one area to the next.
- **Bible audio** (`src/audio/`): only `start.ts`, `Listen.tsx` and `Mini.tsx` are in the start, because iPhones let a sound begin only inside the tap; `engine.ts` follows. A jump stays silent until the verse is really reached. Saved chapters are in the store `vnext-audio` under addresses of the trial (`~audio/…`), and `sw.js` gives them out in parts. Nothing is asked of another site before the person starts to listen. `tests/audio.py` (`PART=1` to `4`, `SEED=`) uses a silent sound file, and a stand-in for the audio element where Safari's engine has no decoders.
- **Maps** (`src/maps/`) are drawn by the live app's own functions, taken over; `tests/maps.py` compares the drawings.
- **Bible audio** (`src/audio/`): `start.ts` is in the start and makes the sound begin inside the tap; `engine.ts` comes after it. Saved chapters are in the cache `vnext-audio`, which `sw.js` plays. Memorize plays Hays through `src/mem/recording.ts`.
- **Your own books** (`src/books/`) have a database of their own, `vnext-books`. Everything in them goes through the allow list in `safe.ts` on its way to the page: a converter that writes a new tag or attribute must add it there.
- `src/gen/` is made from `app.js` by `tools/extract.py`.
- **Reader:** chapters below may be added at any time; chapters above only while the page is still, and only with their text. The words being read stay in place after every redraw (`hold`).

```
npm ci && npm run build
python3 tests/trial.py      # Home and the reader; needs playwright, as in tools/ci
python3 tests/joined.py     # the areas together
python3 tests/notes.py      # and library.py, search.py, study.py; some take PART=
VERBO_TEST_ENGINE=webkit python3 tests/study.py      # Safari's engine
python3 tests/shots.py OUT  # pictures of both apps, side by side
python3 tests/speed.py      # times both apps
```
