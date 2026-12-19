# Verbo UI proposals, round 1 (December 19, 2026)

Status: **waiting for Zee's approval.** Nothing here is on `v3` yet.

These fix the UI items left from the mobile audit (PR 87). Each one has a before and after screenshot. The after screenshots come from this branch (`ui-proposals`), so the code already works. The change is in `index.html` on this branch, and the same change is in `round1.diff`.

## For the agent applying this (Claude Duet or any Claude session)

1. Read `CLAUDE.md` on `v3` first. Pull the latest `v3`. Never force-push `v3`.
2. Apply only the items Zee approved. Each item below names the code it touches.
3. Easiest path: `git checkout v3 && git pull && git diff 280d3dd ui-proposals -- index.html | git apply --3way`. If `v3` moved and a hunk fails, apply that item by hand using the notes below.
4. Bump `VERSION` in `sw.js`, run the quick check in `CLAUDE.md`, run the regression tests, then push `v3` and run the Pages workflow (`gh workflow run pages.yml --ref main`).
5. Add a short section to `NOTES-STEP1.md` and the UI guide (`docs/ui-guide` branch).

## The items

| # | Item | Screenshot | What changes | Code |
|---|---|---|---|---|
| 1 | Home date and greeting (audit F3) | `img/home.png` | Shows today's date and Good morning, afternoon or evening from the phone's clock, not a fixed Thursday 17 December | `greeting`, `dateLine` in the home values |
| 2 | Continue reading (F3) | `img/home.png` | Opens the last passage read, saved in localStorage `verbo-last` by `openPassage`. First launch still shows John 3:16 | `contTitle`, `contSub`, `openContinue`, `openPassage` |
| 3 | Welcome card (F3) | `img/home.png` | "Not now" and "Take the tour" are remembered (`verbo-welcomed`), so the card does not come back on every launch | `welcome` initial state, `dismissWelcome`, `startTour` |
| 4 | Calendar date (F3) | `img/calendar.png` | "Today, 19 December" from the phone's date | `calToday` |
| 5 | Continue card contrast (F14) | `img/home.png` | Card color `#B42D4E` (paper theme `hero`), text at full white. Passes 4.5 to 1 | `THEMES.paper.hero`, hero `<p>` opacity removed |
| 6 | Verse bar on small phones (F11) | `img/versebar-320.png` | Below 375 px wide, Memorize and Copy hide (both are in More). Labels no longer run together | CSS `@media (max-width:374px)` on `.vbar .act` |
| 7 | Missing verses (F12) | `img/missing-verse.png` | The 16 BSB verses that are not in the earliest manuscripts show a short italic note under the number. Wording is a placeholder for Zee to approve | `miss` in the verse values, `.vmiss` |
| 8 | Long note titles (F9) | `img/longtitle.png` | Long words break inside the note card | `overflow-wrap:anywhere` on the note title |
| 9 | Search focus ring (F13) | `img/search-focus.png` | One rounded ring around the whole search box, no square inside | `.srchbox`, `.xsearch` focus rules |
| 10 | Template pickers (F15) | none (iPhone only) | 15 px to 16 px so iPhone does not zoom in | `.nlp-sel` |
| 11 | Money and weights tabs (O3) | `img/money.png` | "NT coins" and "OT weights" fit on a 320 px phone | `mnModes` labels |
| 12 | Reference past the end (O9) | `img/badref.png` | "John has 21 chapters. Try John 21." | `gsBad` in `xSearch` |
| 13 | Verse step in Go to passage (O18) | `img/picker-verse.png` | After a chapter, a verse grid with "Start at verse 1" and Back. Needs `data/conc/vmap.json`; without it the chapter opens as before | `pVerseStep`, `pVerse`, picker markup |
| 14 | Save all books when offline (O7) | none | When offline search covers only some books, the banner adds a "Save all books for offline" button | `gsOff`, `gsSaveAll`, `.gsbanner` |
| 15 | Search tip text | `img/search-focus.png` | Fixes "Strong\u2019s" and "app\u2019s" showing as code | search tip paragraph |

## Not in this round

- O15 text that follows the phone's text size (px to rem across the app) and O16 44 px tap targets everywhere. Both touch most styles, so they need their own round and a full screenshot pass.
- O1 and O2 screen-reader names. No visual change.
- O17 demo notes and books on first launch. Needs a decision on what a new user sees.
- Speed (splitting the 1.8 MB `index.html`).

## Tested

Desktop Chromium at phone sizes (320, 360, 390 px), light theme, no page errors. Not yet checked on a real iPhone or Android phone.
