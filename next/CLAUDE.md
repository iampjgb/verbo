# Rebuilding Verbo in React and Tailwind: the guide for whoever carries on

Written on December 30, 2026 for any Claude, on any account, that takes over this work. Read it whole before you change anything. Then read `README.md` and `AREAS.md` in this folder, and `../CLAUDE.md` for the live app.

## The goal, in the owner's words

"The feel and pixel by pixel and functions must be 100% identical." The rebuilt app must look, feel and work exactly like Verbo v3. v3 is the specification. Where you think v3 could be better, keep what v3 does, and write your idea to the owner.

## What is where

| What | Where |
|---|---|
| Verbo v3, the live app | branch `main`, files at the top of the repository: `index.html` (template and styles), `app.js` (code), `sw.js`, `data/`. Published at `/verbo/v3/` |
| The trial, the rebuilt app | folder `next/` on the branch `next`. Published at `/verbo/next/trial.html` |
| The side menu, being rebuilt | branch `side-menu`, made from `next`. Where it stands: `next/MENU-PROGRESS.md` |
| The Library's study pages | `src/who`, `src/things`, `src/charts`, `src/words`, `src/library/more.tsx`: people and places, events, things, genealogy, media, concordance, most used words, study charts, letters, Hebrew calendar, food and trivia |
| Who does what | the newest comments on pull request 430 |

## The switch (December 31, 2026)

`VERBO_SWITCH=1` builds this app for `/v3/`, where it would take the live app's place. Only that build reads the switch code in `src/switch/` as on: the move at first open (`boot.ts`), the live app's unsaved writing (`fold.ts`) and settings (`carry.ts`), and the one file that may take the live app's data away, in Erase and Remove the earlier copy (`retire.ts`). The trial at `/next/` is built and behaves as before. How to publish it is in `tools/switch/README.md`, and it waits for the owner's word. `tests/switch.py` checks it in both engines.

## Rules that never bend

1. **Nothing goes live without the owner's yes.** That means `main`, and also `next`, because a push to `next` publishes the trial by itself when its checks pass. Show pictures first, then ask, then publish.
2. **Never use the live app's saved data.** Both apps share one web address. Every name the trial saves starts with `vnext-`, and it never opens the database `verbo-lib`. Saving goes through `src/lib/store.ts`, or a `db.ts`.
3. **Never force-push, and never push an older copy over a newer one.** Pull first. Another session may be working at the same time.
4. **Save often.** Commit and push after every step that works, on a branch of your own, and write in the progress file what is done and what comes next. The owner asked for this, so another account can carry on when a limit is reached.
5. **Rebuild, don't carry over.** Write React components with Tailwind. Don't copy v3's page text, styles or code into the trial, and don't draw it in a shadow root. That was tried for the side menu and taken back.
6. **One page at a time.** Rebuild it, compare it, fix it, commit it, then take the next one. A big rebuild in one go lost things the owner liked.
7. **Be honest.** What isn't built says so in the app. What wasn't tested is said to the owner. Nothing here has been tried on a real iPhone unless the owner says so.

The owner's rules for how Verbo looks and works:

- A tap on an item in a list opens the small drawer from the bottom first, never a page.
- The square with the number of tabs is on every page and is always the last item. With several tabs there is still only one square.
- Filter pills belong to every kind of search.
- Never write in all capitals; use proper case.
- No divider lines between rows, no stripes, no long dashes. Plain, short English. The book is called Psalms.

## How to rebuild one page

1. **Find it in v3.** Open `index.html` and find its block, for example `<sc-if value="{{ onPlans }}">`. In `app.js` find where each `{{ value }}` is made. Pages open with `push('plans')`, drawers with `setState({ overlay: 'settings' })`.
2. **Write down everything it does before you write code:** every button, every state (empty, loading, offline, failed, very long text), what is saved and under which name, what Back does, every message at the bottom, the movement and its length.
3. **Collect its styles.** Take every rule that reaches it, later rules included, because v3 overrides itself. Look also for rules under `[data-ts=…]` (size of the app's text), `[data-vbt=…]` (theme), `[data-wd=…]` and `[data-ls]` (wide screens and a phone on its side).
4. **Write the component.** Use the parts that exist (`src/ui`, `src/lib`, `src/menu/frame.tsx`). Make a small new part when the same thing comes back three times.
5. **Turn v3's CSS into Tailwind like this:**

| v3 | Here |
|---|---|
| `font-size: calc(15px*var(--ts,1))` | `text-[.9375rem]`: the size of the app's text is the size of `<html>`, so letters are in rem |
| `font-size: calc(22px*var(--tb,1))` (headings grow half as much) | `text-[calc(22px*var(--tb))]` |
| `min(var(--ts0,1),1.45)` | `min(var(--ts),1.45)` inside `calc()` |
| paddings, gaps, heights, corners in px | the same px in brackets: `p-[20px]`. Not `p-5`, because that grows with the text |
| `var(--surface)`, `var(--muted)` and so on | `bg-surface`, `text-muted`: the names are in `styles.css` |
| no `line-height` in v3 | `leading-[normal]` on the box around it: Tailwind sets 1.5 by itself |
| margins the browser gives `p`, `h2`, `ol` | write them out: Tailwind takes them away |
| `svg.ic` that grows with large text | `tl:[zoom:1.15] txl:[zoom:1.3]` |
| wide layouts | the variants `wm`, `wl`, `ls` in `styles.css` |
| `:active { opacity: .7 }` | `active:opacity-70` |

6. **Movement:** 320 ms with `cubic-bezier(.32,.72,0,1)` for drawers and pages, 240 ms for what darkens, 160 ms for small things. A new page comes from the right, and the old one goes 28% to the left. Nothing moves when the phone asks for less motion.
7. **Moving around:** pages are addresses after the `#` (`src/lib/nav.ts`), so the phone's Back takes one step at a time and a page survives an update.
8. **Backups go both ways.** What you save must fit v3's backup file, so a backup of v3 opens in the trial and one of the trial opens in v3.
9. **Load it late.** A page's code loads when it is opened. The start of the app must stay fast.

## The tests every page needs

A page isn't finished until all of these are written and pass, in Chrome and in Safari's engine. Every test runs beside the real v3, on one address (`tools/ci/testsite.py`).

| Test | What it proves |
|---|---|
| **Pictures** | v3 and the trial are opened with the same data and the same clock, and a picture of the same part is compared dot by dot. Allowed difference: none. Where something must differ (a version number, how much is saved), hide it in both and write why. Do this for the first look **and** for every screen behind it: scrolled to the end, empty, full, failed, each choice open |
| **Looks** | the same pictures in Paper, Cream, White and Dark; on a phone (390 × 844), a small phone (320 × 640), a tablet (820 × 1180), a computer (1280 × 800) and a phone on its side (844 × 390); with the app's text at 92%, 100%, 130% and 200% |
| **Functions** | every button is pressed, and what it does is checked where it counts: in what is saved, in the reader, on Home. The same taps in v3 give the same result |
| **Words** | the text of the page is the same, letter by letter |
| **Back** | Back takes one step at a time, from every depth, and ends where the person began. Escape does the same |
| **Feel** | the start, middle and end of each movement, its length, and that nothing moves with less motion. Drag a drawer up, down and closed; swipe a row; drag a row to a new place |
| **Saved data** | everything v3 saved is the same before and after, erasing included. No name outside `vnext-` is ever used while the page runs |
| **Backups** | v3 to the trial and back, open and locked, with notes, highlights, plans, books and settings |
| **Offline** | the page opens and works with no internet, and a file that can't load says so with Try again |
| **Update** | the notice of a new version, Later, Update, and coming back to the same place |
| **Everyone** | an axe check in Paper and Dark, all of it with the keyboard, touch areas of 44 px, nothing under 11 px, boxes to type in at least 16 px |
| **Speed** | not slower than v3 to start or to open the page (`tests/speed.py`) |

After closing a page, take a picture of the **whole** window and compare it with the one from before. The copied menu once covered Home completely, and tests that looked only at the menu saw nothing wrong.

Then the owner tries it on a real iPhone and a real Android phone: sound, keyboard, Home Screen app, Back by swiping. Tests can't stand in for that.

### Tests that exist

`trial.py` and `joined.py` (Home, reader, areas together), `notes.py`, `library.py`, `search.py`, `study.py`, `maps.py`, `audio.py`, `mem.py`, `books.py`, `menu.py` (side menu, picture against picture) and `menudo.py` (what the menu does), `tabs.py` (tabs for any page), `who.py`, `things.py`, `words.py` and `charts.py` (the Library's study pages) and `study_look.py` (those pages beside v3: `LOOK=eink,dark,tablet python3 tests/study_look.py person,family`). `shots.py` makes pictures of both apps side by side.

### Tests still to be made

- **Pictures dot by dot for Home, the reader, Study, Search, the Library, notes, maps, audio and Memorize.** The tests of these compare what they show and do, not how they look. Until this is done, nobody can say they are identical. `menu.py` shows how: `pair()`, `settle()`, `compare()`.
- The looks above that `menu.py` leaves out: White, small phone, tablet, phone on its side, other text sizes.
- Feel, for every page.
- The new menu tests in the matrix of `trial.yml`.

## What v3 has, and where the trial stands

"Works" means built and tested for what it does. It doesn't mean identical in look.

| In v3 | In the trial |
|---|---|
| Home | works; widgets (Explore, Edit widgets, Add a widget), the verse of the day's More, backgrounds, own pictures and Lock Screen picture work (`tests/widgets.py`); Edit Home, Recent, trivia and bookmarks are missing; not compared dot by dot |
| Bible reader, versions, highlights, reading options | works for one version; Compare, Split, two columns, two pages side by side, Focus mode, name links, parallel passages and pictures beside headings are missing |
| Study drawer | works; Trivia, Things, Parallels, Background, Media and Library tabs are missing |
| Search | works |
| Library: commentaries, dictionaries, introductions, classics, topics, words | works |
| Notes, devotions, templates, folders, locked backups | works; handwriting and Drawing (`src/ink/`, `tests/ink.py`), the notebook look with covers, paper, turning pages and Pages, Words for handwriting and the left hand (`src/notes/book/`, `src/notes/Words.tsx`, `tests/notebook.py`); missing: recording, links made by themselves while typing, the shelf of notebooks in Journal, a tall piece of handwriting split across pages, and the leaf's back showing the next page |
| Maps, journeys, the Atlas | works |
| Bible audio and Memorize | works; not heard on a real iPhone |
| Your own books | works |
| The menu of a picked verse: bookmark, 13 colors with names, tags, quick note, share, More | works, the same as v3 (`tests/versebar.py`). The list of notes and marks in the Library, and Study beside the text on wide screens, are missing |
| Margin Bible | works (`src/margin/`, `tests/margin.py`, `tests/margin_read.py`, `tests/margin_same.mjs`, `tests/margin_sum.mjs`): pen, highlighter and underline on whole words, wavy underlines, eraser, shapes, typed notes, emoji, pictures, voice notes, files, the Select tool (draw around marks, then move, size, turn, recolor or remove them), blank pages, undo, Clean, margins left, right, both and center, paper, versions, fonts, size and line spacing, zoom, the margin pencils in Read, the Journal's Margins tab and margin words in Search, opened at a place by `#margin/<key>@<page>,<y>`. The live app's records, so pages match it line for line and come over with the carry and backups. Missing: the live app's five-pen wide bar, a lasso that follows each mark's own outline (it goes by the middle of each mark's box), pencils in Compare and the interlinear, and deleting a margin chapter from the Journal |
| Tabs for any page | works: the square on every page, the switcher, pins, the hold menus, kept as `vnext-tabs` and brought over from v3 (`src/tabs/`, `tests/tabs.py`); card pictures and every page not compared dot by dot |
| Noah's ark in 3D | works (`src/library/Ark.tsx`) |
| Side menu, Settings, plans, calendar, offline and backup, about, updates | works, the same as v3 dot by dot (`tests/menu.py`) |
| People, places, events, things, genealogy, media, concordance, most used words, charts, harmony, money and measures, letters, Hebrew calendar, food, trivia | works (`tests/who.py`, `things.py`, `words.py`, `charts.py`); compared piece by piece with v3 by `tests/study_look.py` (every word, box and picture: place, size, color and letters) on a phone, a tablet, a phone on its side, a wide screen, in light and dark and with large text. Missing: adding your own videos in Media |

This list was made from the code on December 30, 2026. Check it against v3 before you plan by it, because v3 gets new versions almost every day: read `whatsnew.json` and compare `main` with the commit you started from.

## How to run things

```
cd next && npm ci && npm run build      # checks the types too
python3 tests/menu.py                   # beside v3; ONLY=plans  LOOK=dark  OUT=/tmp/pictures
VERBO_TEST_ENGINE=webkit python3 tests/menu.py
```

When packages can't be installed where you work, let GitHub do it: start the workflow "Verbo trial" by hand on your branch. Its parts called "menu same" compare the pictures.

## Joining and publishing

1. Bring the newest `next` into your branch. Nobody else should be publishing at that moment.
2. Every check passes in both engines.
3. Pictures of both apps, side by side, for the owner. Say what still differs.
4. The owner says yes, in their own words.
5. Add an entry to `next/public/whatsnew.json` in plain words, then join to `next`. The site publishes by itself.
6. Open the published trial and look at it. Then tell the owner.

## Traps already found

- A tick or a cover that lies over the page can be invisible to a test that clicks. Compare whole pictures.
- `window` inside a wrapped window is not equal to the real one; the look for updates silently never started.
- Playwright says no to a browser question by itself. Accept it in the test, or a restore seems to do nothing.
- The page's security rules stop `fetch('data:…')` and `eval`.
- Files in `data/` never change under the same name: the offline copy keeps the old one. Give a changed file a new name.
- Whole-page letters in pictures can differ by a hair when a box lies on a see-through layer. Give the box a solid colour before you allow a difference.
- `git fetch origin next` then use `FETCH_HEAD`, when the copy you have follows only `main`.
