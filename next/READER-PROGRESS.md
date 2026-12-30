# The rest of the reader: where the work stands

Branch `reader-layouts`, made from `next` at e0c6f5f4. The owner asked for it on December 30, 2026: Compare, Split, two columns, Focus mode, name links, parallel passages and pictures beside headings, the same as in v3. Read `CLAUDE.md` in this folder on the branch `side-menu` for the rules of the rebuild.

- `src/read/Reader.tsx` draws the top bar, the bar of a picked verse and the sheets, and picks the layout. `pane.ts` says what a layout gets.
- `src/read/endless.ts`: reading without an end, for every layout. `view.ts`: the choices of the layout, saved as `vnext-view`.
- One file for each layout: `Single.tsx`, `Compare.tsx`, `Split.tsx`, `Columns.tsx`.
- `tests/pair.py`: v3 and the trial with the same data, compared dot by dot.

Not in this round: two pages side by side, because it changes `App.tsx` and `lib/nav.ts`, which belong to the branch `side-menu`.
