# Verbo v3 library and import: focused test

This is a deep test of the Library tab and file import on `v3` at commit `5b86202`. Same scope as the other reports: phones, simulated in headless Chromium, iPhone 14 size, with Pixel 7 for the converter run and the screen crawl. It used the CCEL test samples from PR #85 (7 EPUBs and 9 PDFs) plus a few broken files made for the test. No app code was changed. Proposed fixes were tried on a local copy only; the code is in [`library-fixes.diff`](library-fixes.diff) (71 lines, applies cleanly to `5b86202`).

## At a glance

- **Library score: 6.5 out of 10 now, about 8 with the proposed fixes.** The EPUB converter is excellent. Managing books is where it falls short: removing a book silently deletes your notes, the same book can be added again and again, and PDFs show up under their file names.
- **Works well:**
  - All 7 CCEL EPUBs were added in 2 to 4 seconds each on a Pixel 7 size phone, with no errors and no broken characters.
  - The converter keeps Greek (41,554 Greek letters in Schaff's History), Hebrew, tables (2,495 in Olney Hymns) and images. It finds Bible references: 6,330 in Matthew Henry vol. 5.
  - Covers, titles and authors come from the EPUB file.
  - A progress card shows "Preparing sections · 9 of 88" while a book is added.
  - Books stay after a restart.
  - Damaged EPUBs (empty, not a zip, cut short) give a clear message: "That file could not be opened. It may be protected or damaged."
  - The Add sheet says plainly that files stay on the phone and nothing is uploaded.
  - Library search finds books by title or author. Filter chips, grid and list views, and sort by Recent, Title or Type all work.
  - axe found no accessibility problems on the library, list view, Add sheet or book sheet.
- **Fix first:**
  1. Removing a book also deletes your notes, highlights and bookmarks on it, with no warning and no undo (P1).
  2. Removing a PDF leaves the file on the phone. A 7 MB PDF still used 7 MB after it was removed (P2).
  3. The same book can be added again. Three copies of one book were accepted with no warning (P2).
  4. New books go to the bottom of the library, below the 9 built-in items (P2).
  5. PDFs are listed by file name ("mhc5", "ebd2"), though 8 of the 9 CCEL PDFs have a title and author inside (P2).
  6. A text file renamed to .pdf is added as a PDF (P2).
- **Proposed fixes:** 7 fixes, shown in 7 before and after pairs below. No errors or sideways scrolling on 84 crawled screens with the fixes applied.

## Scores

| Part of the library | Score | Why |
|---|---|---|
| EPUB converter | 9 | Fast, keeps Greek, Hebrew, tables, images and footnotes, finds references. |
| PDF import | 5 | Stored and opened in the phone's PDF viewer. No title, author or cover from the file. No check that it is really a PDF. |
| Covers and details | 7 | EPUB covers and authors shown. "Your file" when a book has no author. PDFs get a plain colour cover. |
| Finding books | 7 | Search, filters, three sorts, grid and list. No sort by author or date added. New books go to the bottom. |
| Removing books | 3 | One tap, no confirm, no undo. Your notes, highlights and bookmarks on the book go with it. PDF files stay on the phone. |
| Errors and duplicates | 5 | Good message for broken EPUBs. Duplicates and fake PDFs are accepted. A mixed batch says "1 could not be read" without saying which. |
| Built-in items | 4 | "Save to this phone" and "Remove from phone" on built-in items only change a label, and "Remove" comes back after a restart. |
| Accessibility | 8 | No axe problems. The grid and list buttons are 36 by 32 px, below 44 px. |
| **Library overall** | **6.5** | |

## What was tested

| Area | What was done | Result |
|---|---|---|
| CCEL EPUBs | creeds3, hcc1, mhc5, morneve, olneyhymns, practice, sermons01 | All added in 2 to 4 s, no errors, no broken characters, kept after restart |
| CCEL PDFs | creeds3 (52 MB), ebd2, hcc1, kjv, mhc5, morneve, olneyhymns, practice, sermons01 | All added and kept. Listed by file name |
| Three at once | practice, creeds3, morneve | Progress card for each, then "3 files were added". New books at the bottom |
| Duplicates | practice.epub twice, then a renamed copy | Three copies |
| Broken files | empty .epub, text named .epub, EPUB cut to 100 KB, text named .pdf | EPUBs refused with a clear message. The fake PDF was added |
| Mixed batch | sermons01.epub with a broken EPUB | "1 could not be read or saved", without the file name |
| Remove | Book with a note, a highlight and a bookmark | All four gone at once |
| Remove PDF | hcc1.pdf (7 MB) | File stays in the phone's storage |
| Built-in items | Remove Matthew Henry, then restart. Save Deuteronomy research draft | Remove undone by restart. Save is a 1.2 s timer, nothing is downloaded |
| Search | Schaff, spurgeon, creeds, Lawrence | Title and author found. Lawrence not found, because that EPUB has no author |
| Accessibility | axe on library, list, Add sheet, book sheet; tap target sizes | No problems. Grid and list buttons 36 by 32 px |

## Proposed fixes with before and after

Before is `5b86202`. After is the same file with the fix from `library-fixes.diff`.

### L1. Removing a book deletes your notes (P1)

Remove deletes the book and also every note, highlight and bookmark tied to it. There is no question first and no undo. Notes are your own writing and are hard to get back.

**Fix:** keep notes when a book is removed, and show "Removed ‘…’. Your notes stay in Notes." with Undo for 6 seconds. Undo puts the book, its highlights and its bookmarks back.

![Remove with Undo](img/library/l01-remove.png)

![Notes after removing the book](img/library/l01b-notes.png)

### L2. Removing a PDF leaves the file on the phone (P2)

The book entry goes, but the PDF itself stays in storage. Phone storage used stayed at 8 MB after removing a 7 MB PDF. With the fix it dropped to 2 MB.

**Fix:** delete the stored PDF too. Undo puts it back.

![PDF details](img/library/l02-pdf-item.png)

### L3. The same book can be added again (P2)

**Fix:** skip a file with the same name and size as one already in the library, and say "… is already in your library."

![Duplicate](img/library/l03-duplicate.png)

### L4. New books go to the bottom (P2)

With "Sort: Recent", new books are placed after every built-in item, so after adding a book you scroll past 9 covers to find it.

**Fix:** put newly added books first in Recent.

![New books first](img/library/l04-new-first.png)

### L5. PDFs are listed by file name (P2)

"practice", "mhc5" and "ebd2" tell you little. 8 of the 9 CCEL PDFs carry their title and author inside the file.

**Fix:** read the title and author from the PDF's document information, found through its cross-reference table, and fall back to the file name. "mhc5" becomes "Commentary on the Whole Bible Volume V (Matthew to John)" by Matthew Henry.

![PDF titles](img/library/l05-pdf-titles.png)

### L6. A file that is not a PDF is accepted (P2)

A text file named `fake.pdf` was added as "fake".

**Fix:** check that the file starts like a PDF, and refuse it with the same message used for broken EPUBs.

![Fake PDF](img/library/l06-fake-pdf.png)

### L7. Mixed batch doesn't say which file failed (P3)

**Fix:** name the file: "… was added. Could not open fake.epub." The same change drops the extra full stop in toasts such as "…Protestant Churches. was added".

## Other findings, no fix in this round

- **Built-in items pretend to download (P2).** "Save to this phone" on Deuteronomy research draft waits 1.2 seconds and shows Saved. "Remove from phone" on Matthew Henry is undone by a restart. These should say what is really on the phone, or be hidden until there is something to download.
- **Tapping a book opens a details sheet, not the book (P3).** Reading takes 2 taps: the cover, then Open.
- **"5 on this phone" counts only built-in items (P3).** It ignores the books you added.
- **No sort by author or date added (P3).**
- **No cancel while a large book is being added (P3).** The progress card also doesn't say "book 2 of 3".
- **"Your file" as author (P3).** When an EPUB has no author, "Unknown author" or nothing reads better.
- **Grid and list buttons are 36 by 32 px (P3).** Below the 44 px used elsewhere.
- **PDFs open in the phone's viewer (P3, also in the reading report).** Verbo themes, highlights and progress don't apply.
- **Audio, video and images are "Coming in a later step" (noted).** Covered in the media review.

![Adding a book](img/library/f-L1-importing.png) ![EPUB covers](img/library/f-L1-bottom.png)

![List view](img/library/f-L2-list.png) ![Add sheet](img/library/f-L7-add-sheet.png)

![Book details](img/library/f-L5-item-epub.png) ![Save to this phone](img/library/f-L6-item-deut.png)

## Tap counts

| Task | Taps |
|---|---|
| Add a book | 2 (+, Book), then the phone's file picker |
| Open a book | 2 (cover, Open) |
| Remove a book | 2 (cover, Remove), no confirm |
| Change sort | 1 per step (Sort cycles Recent, Title, Type) |
| Switch grid and list | 1 |

## Storage and offline

- Imported books are stored on the phone and kept after a restart. Library storage grew from 2 MB to 10 MB after three EPUBs.
- The app asks the browser to keep its storage. The simulated browser did not grant it, so this could not be checked.
- Removed PDFs are not cleared from storage (L2).

## How the fixes were checked

Each fix was applied to a local copy of `5b86202`, then the same steps were run on both copies with the same files. The 42 main screens were crawled on iPhone 14 and Pixel 7 (84 screens) with no page errors and no sideways scrolling.

## Limits

Simulated phones in headless Chromium, not real devices. The real iPhone and Android file pickers, iCloud and Google Drive files, and storage limits on a full phone could not be tested. PDF titles are read from the common kind of PDF; a PDF that stores its details in a compressed section falls back to the file name.
