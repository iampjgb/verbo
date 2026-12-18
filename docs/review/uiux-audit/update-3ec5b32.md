# Verbo v3 mobile UI/UX audit: update after the non-UI fixes

This update re-runs the phone audit on `v3` at commit `3ec5b32` ("Audit fixes (non-UI)"), which comes after `2784932` (Search round 2). The first audit was on `e1b55fd`; see [README.md](README.md). Same scope: mobile only, light and dark, 7 simulated phone sizes. No app code was changed.

## At a glance

- **Overall score: 6.2 out of 10, up from 5.8.** Navigation, search, library and offline went up. The other areas are unchanged.
- **Fixed and checked:** Android Back, real backup and restore, offline book counts and Save, PDFs kept and opened, verse ranges in Search, old-style references in imported books, versioned data cache.
- **New bugs found:**
  - N1 (P1): after Save says the whole Bible is on the phone, 1 John still does not open offline.
  - N2 (P2): typing straight after New note opens a new empty editor on each space.
- **Still open:** the UI items F2, F3 and F9 to F15 from the first report. They were not in this commit, so the proposed fixes in [`proposed-fixes.diff`](proposed-fixes.diff) still apply to those items.
- **No regressions:** no sideways scrolling on any of 42 screens on 7 phones, no script errors, all 16 CCEL samples behave as before or better.

## Updated scores

| Area | e1b55fd | 3ec5b32 | What changed |
|---|---|---|---|
| Navigation | 5 | **7** | Android Back now goes to Home from every tab and page. The book picker still has no verse step. |
| Reading | 7 | 7 | Section headings now show in the text. Missing verses still show only a number. |
| Search | 6 | **7** | `Rom 8:28-39` works. New groups for section headings, people and places. Hebrew and Greek words still find nothing. |
| Notes | 6 | 6 | Unchanged. New note still leaves the cursor on the button (and see N2). |
| Study drawer | 6 | 6 | Unchanged |
| Interlinear | 7 | 7 | Unchanged |
| Library and import | 5 | **6** | PDFs are kept and open in the phone's PDF viewer. Old-style references are linked. PDFs still cannot be read inside Verbo. |
| Settings | 6 | 6 | Unchanged |
| Visual design | 7 | 7 | Unchanged. Home still shows a fixed date and passage. |
| Accessibility | 5 | 5 | Same axe results (64 name mismatches, 13 contrast, 212 landmark, 16 heading, 4 scroll). Lighthouse 95. |
| Performance | 4 | 4 | Lighthouse 43. Fast 3G ready in 2.3 s, Slow 3G 7.6 s, second visit 0.7 s. |
| Offline | 5 | **6** | Real counts, a working Save, real backup and restore, versioned data cache. Lowered by N1. |
| **Overall** | **5.8** | **6.2** | Average of the 12 areas |

## Fixed and checked

Before is `e1b55fd`. After is `3ec5b32` as committed, not a local patch.

### F1. Android Back (fixed)

Back now steps to Home from Read, Library, Search and Notes, and from any page or drawer it steps back one level, then to Home, then out of the app.

![Back](img/update-3ec5b32/01-back.png)

| From | Back goes to (3ec5b32) |
|---|---|
| Read, Library, Notes tab | Home, then out |
| Library, then Concordance | Library, Home, then out |
| Study drawer | Reader, Home, then out |
| Study, then a word page | Study, reader, Home |
| Search result verse | Home, then out |
| Settings | Home, then out |
| Library book sheet | Library, Home, then out |

### F4. Verse ranges in Search (fixed)

![Range](img/update-3ec5b32/04-range.png)

### F5. Old-style references in imported books (fixed)

| Book | References linked before | After |
|---|---|---|
| Matthew Henry vol. 5 | 87 | 6,330 |
| Schaff, Creeds vol. 3 | 87 | 4,121 |
| Schaff, History vol. 1 | 3,430 | 3,434 |
| Brother Lawrence | 0 | 3 |
| Spurgeon sermons | 126 | 127 |

A sample of 50 Roman-numeral links from Matthew Henry and Creeds all pointed to the right verse (for example `Psa. xciv. 7–9` to Psalm 94:7, `1 Chron. xvii. 24` to 1 Chronicles 17:24). Still not linked: same-chapter references such as `ver. 13-21`. Matthew Henry's EPUB marks 10,426 references in all, so reading CCEL's own reference links during import would cover the rest.

![References](img/update-3ec5b32/05-roman.png)

### F6. PDFs kept and opened (fixed for now)

All 9 CCEL PDFs import, survive a reload and open in the phone's PDF viewer. Reading PDF text inside Verbo is still a missing feature.

![PDF](img/update-3ec5b32/06-pdf.png)

### F7. Offline page counts and Save (fixed, with N1)

The page shows "8 of 66 books" until you save. Save fetched the rest in under 2 seconds on the test network, and the row then reads "Saved". Obadiah, Leviticus, Romans and Revelation then opened with the network off.

![Offline](img/update-3ec5b32/07-offline.png)

![Saved](img/update-3ec5b32/offline-saved.png)

### F8. Backup and restore (fixed)

Tested end to end: added a note on one simulated phone, saved a backup file (82 KB, with notes, highlights, bookmarks, word notes and library items), then restored it on a second phone. The app asked "Restore 4 notes and your settings from this backup? Items already on this phone stay." and after reloading the note was there. A file that is not a Verbo backup gets "This is not a Verbo backup file".

![Backup](img/update-3ec5b32/08-backup.png)

![Restore message](img/update-3ec5b32/restore-confirm.png) ![Note restored](img/update-3ec5b32/restore-notes.png) ![Wrong file](img/update-3ec5b32/restore-bad-file.png)

Small follow-ups:
- The backup leaves out note templates and template settings when they have not been changed. That is fine, but say what the file holds on the Offline page.
- The restore toast covers the Save a backup button for a moment.

### Data cache version (fixed)

The service worker now names the data cache `verbo-v3-data-v2` and copies what was saved in the old cache into the new one before deleting it. On a fresh install the cache list shows only the new shell and the new data cache. The move from the old cache to the new one was not tested.

## New bugs

### N1. 1 John is missing offline after Save says the Bible is saved (P1)

After Save, the Offline page says "Berean Standard Bible: Saved". With the network off, 1 John shows "This chapter's text isn't loaded in the prototype". Search offline says "Searched the 65 of 66 books on this phone".

Cause, as far as the test shows: the data cache held 64 of the 66 BSB files after Save. Romans and 1 John were missing. Both are fetched during the first launch, before the offline worker takes control, so they never reach the cache. Save skips them because they are already in memory. Romans still opened because Romans 8 is built into the app; 1 John did not.

Suggested fix: on Save, ask the service worker to cache every book file directly, or re-fetch the books already in memory once the worker is in control. Count saved books from the cache, not from memory. Also change the message on a missing chapter. "The full app has the whole Bible offline" reads as a promise.

![Saved](img/update-3ec5b32/offline-saved.png) ![1 John offline](img/update-3ec5b32/offline-1john-missing.png) ![Search 65 of 66](img/update-3ec5b32/offline-search-65.png)

### N2. Typing after New note opens more empty editors (P2)

After New note, focus stays on the New note button (F2). Typing "Grace and peace to you" with a keyboard presses that button once per space, so 5 editors open on top of each other and Back has to be pressed 5 times. On a phone the on-screen keyboard does not open, so this mainly hits Bluetooth keyboards, tablets and desktop. The F2 fix (focus the note body) removes it.

![New note after typing](img/update-3ec5b32/new-note-space.png)

## Still open from the first report

These are UI items, so they were not in this commit. Screenshots are from `3ec5b32`.

| Item | Status at 3ec5b32 | Screenshot |
|---|---|---|
| F2 New note focus | Open, plus N2 | ![](img/update-3ec5b32/still-note-focus.png) |
| F3 Home fixed date, greeting and passage | Open | ![](img/update-3ec5b32/still-home.png) |
| F9 Long note titles | Open | ![](img/update-3ec5b32/still-longtitle.png) |
| F10 Study tabs cut with no hint | Open | ![](img/update-3ec5b32/still-tabs.png) |
| F11 Verse bar at 320 px | Open | ![](img/update-3ec5b32/still-vbar-320.png) |
| F12 Missing verses show only a number | Open | ![](img/update-3ec5b32/still-empty-verse.png) |
| F13 Square focus box in round search field | Open. Search now focuses the field on open, so the box shows every time. | ![](img/update-3ec5b32/still-focus.png) |
| F14 Continue card contrast | Open | ![](img/update-3ec5b32/still-hero.png) |
| F15 Template picker 15 px | Open | see README |
| O1 to O18 | Unchanged, except O7: offline search now covers what Save downloaded (but see N1) | see README |

The proposed fixes for these items are the same as in the first report. They are in [`proposed-fixes.diff`](proposed-fixes.diff), which was made against `e1b55fd`. The diff's non-UI parts are now in `v3`, so those hunks will no longer apply. The UI hunks should be re-applied by hand.

## Rechecks with no change

- **Width:** 42 screens on 7 phones (320 to 430 px) light, plus iPhone 14 dark: no sideways scrolling. The new search groups fit at 320 px.
- **Inputs:** every field 16 px or more except the template picker (F15).
- **Edge cases:** code-like text in notes and search still shows as plain text. 20 fast tab taps, no errors. `Jn 99:99` still gives a generic "No results".
- **Converter:** all 7 EPUBs import with no broken characters and survive a reload. Section counts are unchanged.
- **Speed:** same as before. Second visit 0.7 to 0.8 s.
- **Storage protection:** the browser still reports storage as not protected after Save in this test. Headless Chromium may refuse the request, so check on a real phone.

![Search at 320 px](img/update-3ec5b32/search-320.png)

## Fix order now

1. N1 so Save really covers all 66 books.
2. F3 Home, F2 note focus (also fixes N2).
3. F10, F11, F12, F14, then the accessibility items.
4. Performance: split the single 1.8 MB file.

## Limits

Simulated phones in headless Chromium, not real devices. Android Back was tested as browser Back. iPhone swipe-back, Safari input zoom and iOS storage clean-up could not be tested. The live site could not be reached, so commit `3ec5b32` was served locally.
