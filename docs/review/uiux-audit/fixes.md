# Verbo v3: fixes for the open P1 and P2 bugs

These are the before and after pictures for the fix pull request into `v3` (branch `audit-fixes`, 4 commits on top of `280d3dd`). Before is `v3` at `280d3dd`. After is the same app with the pull request applied. Each pair was taken on a simulated iPhone 14 with the same steps on both copies. The list of items is in [open-non-ui.md](open-non-ui.md).

The speed work (item 21), the P3 items and the fact-check data items (PR 86) are not in this pull request.

## New bug found while fixing

A note written on a verse after a restart replaced an older verse note. Verse notes were numbered from 4 in every session, so the second session's first verse note had the same number as the first session's. Fixed by giving each note its own id.

![Verse notes](img/fixes/f01-verse-notes.png)

## Notes and backup (items 1, 2, 3, 16, 17, 18)

![Crafted backup](img/fixes/n08-crafted-backup.png)

![Photo after restore](img/fixes/n07-restore-photo.png)

![Book after restore](img/fixes/f03-restore-book.png)

![Last words](img/fixes/n01-fastclose.png)

![Note times](img/fixes/n04-dates-order.png)

![Paste](img/fixes/n09-paste.png)

![Two copies](img/fixes/f02-two-copies.png)

## Reading (items 4, 6, 8, 9, 15, 20)

![Highlights and bookmarks](img/fixes/r03-marks.png)

![Resume](img/fixes/r01-resume.png)

![Continue reading](img/fixes/r06-home.png)

![Settings](img/fixes/r02-settings.png)

![Tabs](img/fixes/r04-tabs.png)

![Home date](img/fixes/f04-home.png)

![Offline chapter](img/fixes/r05-missing.png)

![Study message](img/fixes/f08-study.png)

## Library (items 5, 10, 11, 12, 19)

![Remove](img/fixes/l01-remove.png)

![Notes kept](img/fixes/l01b-notes.png)

![PDF details](img/fixes/l02-pdf-item.png)

![Duplicate](img/fixes/l03-duplicate.png)

![New first](img/fixes/l04-new-first.png)

![PDF titles](img/fixes/l05-pdf-titles.png)

![Fake PDF](img/fixes/l06-fake-pdf.png)

![Built-in book](img/fixes/f05-builtin.png)

## Search (items 7, 13, 14)

![1 jn](img/fixes/s01-1jn.png)

![Song of Songs](img/fixes/s02-song.png)

![Jude 3](img/fixes/s03-jude.png)

![Misspelled book](img/fixes/s04-typo-book.png)

![Best match first](img/fixes/s05-rank.png)

![Which Bible](img/fixes/s08-version.png)

![Enter](img/fixes/s09-enter.png)

![John 22:1](img/fixes/f06-john22.png)

![Gen 50:27](img/fixes/f07-gen50.png)

## Measured on both copies

| Check | Before | After |
|---|---|---|
| Crafted backup runs code | Yes | No |
| Backup file size with a photo note | 82 KB, no photo | 4 MB, photo included |
| Backup with an EPUB and a PDF | Book list only | Book text and PDF file included, book opens after restore |
| Typed words kept after a quick close | "Psalm 90 reminds me" | "Psalm 90 reminds me to count my days" |
| Bible highlight and bookmark after restart | Gone | Kept |
| Place after restart | John 3:1 | Romans 8:20 |
| Phone storage after removing a 7 MB PDF | 8 MB | 2 MB |
| Copies after adding the same book twice | 2 | 1 |
| Notes kept with the app and a tab open | 2 of 3 | 3 of 3 |

## Notes on the changes

- Restored book text is cleaned the same way as restored notes before it is saved.
- A backup with imported books is larger: one EPUB and one PDF made a 7.4 MB file.
- The search status line for screen readers came with the Enter fix and is kept.
- `sw.js` has a new version name so installed copies pick up the update.
