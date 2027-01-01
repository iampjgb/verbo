# How the trial is built in parallel

One area, one owner, one folder. Only change files in your own folder, plus the lines named here. If you need something in a shared file, add it at the end of the file in the smallest way and say so in your report.

| Area | Folder | Test file |
|---|---|---|
| Study and small drawers | `src/study/` (`Peek.tsx` is the entry), and the Study button in `src/read/VerseBar.tsx` | `tests/study.py` |
| The menu of a picked verse | `src/read/VerseBar.tsx`, `VerseTools.tsx` (colors, tags, quick note), `Share.tsx`, `marks.ts` (what is saved) | `tests/versebar.py` |
| Search | `src/search/` | `tests/search.py` |
| Library, commentaries, dictionaries | `src/library/` | `tests/library.py` |
| The book reader (commentaries, classics, your own books) | `src/library/reader/` (`Reader.tsx` is the page, `text.tsx` puts a section on it, `measure.ts` counts pages, `marks.ts` paints highlights) | `tests/book.py`, `tests/book_look.py` beside the live app |
| The Journal page: lists, cards, calendar, filters, notebook shelf, New | `src/notes/journal/`, `src/notes/Journal.tsx`, `src/notes/Folders.tsx` | `tests/journal.py`, `tests/journal_look.py` beside the live app |
| Notes | `src/notes/` | `tests/notes.py` |
| Maps, the Atlas and journeys | `src/maps/` (`Maps.tsx` is the entry) | `tests/maps.py` |
| Bible audio and the player | `src/audio/` (`Player.tsx`, `Mini.tsx`) | `tests/audio.py` |
| Memorize | `src/mem/` (`Memorize.tsx`) | `tests/mem.py` |
| Your own books | `src/books/` (`Own.tsx`) | `tests/books.py` |
| People and places, Events with the timeline of lives, Genealogy | `src/who/` | `tests/who.py` |
| Things, Food, Media | `src/things/` | `tests/things.py` |
| Concordance, Most used words, Letters | `src/words/` | `tests/words.py` |
| Study charts (harmony, parallels, money and measures), Hebrew calendar, Trivia | `src/charts/` | `tests/charts.py` |
| Home's widgets, Edit widgets, Add a widget, the verse of the day's background and pictures | `src/home/widgets/`, `src/home/votd/`, `src/home/carry.ts` | `tests/widgets.py` |
| Shared: `App.tsx`, `lib/`, `ui/`, `read/Reader.tsx`, `styles.css` | the lead | `tests/trial.py` |

## Rules

- **The live app is the specification.** Same look, same words, same results. Look at `../app.js`, `../index.html` and the notes in `../CLAUDE.md` for the area. Never change a file outside `next/`.
- **Saved data:** only through `src/lib/store.ts` (localStorage, names `vnext-…`) or `src/notes/db.ts` (database `vnext-lib`). Never a name of the live app.
- **Data** is read with `useData`/`want` from `lib/data.ts` (JSON in `/v3/data/`). `.gz` files need a reader of their own (`DecompressionStream`). Never copy data into `next/`. HTML from data or a person goes through `clean()` (`notes/plain.ts`) before it is shown.
- **Moving around:** `lib/nav.ts`. Lists open `peek({...})` first, never a page. Pages of the Library are `push('library/…')`. A passage opens with `go({ b, c, v }, true)`.
- **Look:** Tailwind with the tokens in `styles.css`; `card`, `btn`, `icb`. Sizes in rem. Nothing under 11px, boxes you type in at least 16px, touch areas 44px. No divider lines between rows, no stripes, no all-caps, no em dashes. References say Psalms. Plain, short English.
- **Fast:** heavy work in steps, lists drawn in parts, big files only when opened. Nothing of an area in the start.
- **Honest:** what isn't built says so (`soon()`), a file that can't load says so with Try again. Credits of sources stay where the live app shows them.
- **Tests** run beside the real live app (see `tests/notes.py`), in Chrome and with `VERBO_TEST_ENGINE=webkit`, with an axe check in `eink` and `dark`. Compare results with the live app where you can.
