# The rest of the reader: where the work stands

Branch `reader-layouts`, made from `next` at e0c6f5f4. The owner asked for it on December 30, 2026: Compare, Split, two columns, Focus mode, name links, parallel passages and pictures beside headings, the same as in v3. Read `CLAUDE.md` in this folder on the branch `side-menu` for the rules of the rebuild.

- `src/read/Reader.tsx` draws the top bar, the bar of a picked verse and the sheets, and picks the layout. `pane.ts` says what a layout gets.
- `src/read/endless.ts`: reading without an end, for every layout. `view.ts`: the choices of the layout, saved as `vnext-view`.
- One file for each layout: `Single.tsx`, `Compare.tsx`, `Split.tsx`, `Columns.tsx`.
- `tests/pair.py`: v3 and the trial with the same data, compared dot by dot.

Not in this round: two pages side by side, because it changes `App.tsx` and `lib/nav.ts`, which belong to the branch `side-menu`.

## December 31, 2026

- Pages only: see Reader in `README.md`. The parts are joined and have their own rows in `trial.yml` (reader single, compare, split, columns, and the same beside v3 in pictures).
- Font, spacing, names, pictures and parallels are in `prefs`; `vnext-view` keeps the layout. Backups carry two columns, the word-by-word lines and the width of Split; the chosen layout and second Bible are not in them.
- Told to the owner: in v3 too, the number of a picked verse (and red words in Cream) is a little too faint for the accessibility check.
- Not tried on a real iPhone: the page turn beside the browser's own swipe from the edge, and turning while the voice reads.
- KJV John 3:22 in v3's built-in chapter says Judea, the file `data/kjv/42.json` Judæa. Told to the owner.
- Different from v3, on purpose: "Parallels:" and "Also in" open the account in the lower pane of Split, because the page with the accounts side by side (harmony) is not in the trial yet.

## January 2, 2027

- Study drawer: added a scoped Bible version selector using the reader's picker (searchable, without changing reader preferences), verse comparison and translation-aware copy/share/memorize. This does not change the reader's Compare layout. `tests/study.py ui` covers selection, navigation, cancellation and comparison; `axe` includes Compare. Awaiting CI and visual review in both engines before release.
