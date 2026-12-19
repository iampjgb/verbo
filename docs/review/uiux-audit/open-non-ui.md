# Verbo v3: open non-UI items

Checked on `v3` at `280d3dd` (Dec 19). This list collects every non-UI item from the first audit, the re-audit at `3ec5b32`, and the notes, search, reading and library reports. Non-UI means behaviour, data, saving, offline, security and speed, not layout or colour. The three commits after `5b86202` (map, harmony, topics) did not touch any of these areas. The key items were re-run on `280d3dd`.

## Fixed since the reports

- 1 John missing offline after Save (re-audit N1). Now all 66 books open offline after Save.
- New note puts the cursor in the note (first audit F2, re-audit N2, notes N4).
- Voice notes named `.m4a` while recorded as WebM (O14).
- About showed an old version number (O4).
- Hebrew and Greek words found nothing in Search (O8).
- Fixed earlier at `3ec5b32`: Android Back, verse ranges, old-style references in books, PDFs opening, offline counts, backup file, data cache version.
- Fact-check H4 (PR 86): the Gospel harmony is no longer cut short. Sermon on the Mount is now Matthew 5:1 to 7:29 and Luke 6:20-49.

## P1, still open

1. A crafted backup file can run code when a note is opened (notes N1, security).
2. Backup leaves out photos, voice notes and files in notes. It also holds only the list of imported books, not the books themselves (notes N2, checked again).
3. Words typed in the last half second are lost when the app closes (notes N3).
4. Bible highlights and bookmarks are lost when the app restarts (reading R1).
5. Removing a book also deletes your notes, highlights and bookmarks on it, with no warning or undo (library L1).
6. The reader forgets your place, and Home and Library "Continue reading" always say John 3:16 (reading R2, R3).
7. Common references fail in Search: `1 jn 4:8`, `Jude 3`, `Song of Songs 2:4`, `Philipians 4:13` (search S1).

## P2, still open

8. Text size, font and spacing reset after a restart (reading R4).
9. Going to another tab and back jumps to the top of the chapter (reading R5).
10. Removing a PDF leaves the file on the phone (library L2).
11. The same book can be added again and again (library L3).
12. A text file named .pdf is accepted, and PDFs are listed by file name (library L5, L6).
13. Search lists results in Bible order, not best match first (S2), doesn't say which Bible it searched (S4), and Enter doesn't save to Recent (S5).
14. Bad references give no help: `Gen 50:27` opens an empty card, `John 22:1` and `Jn 99:99` fall back to word results (S8, O9).
15. Home shows a fixed date ("Thursday, 17 December") and greeting (first audit F3).
16. Notes all say "Just now", and edited notes don't move to the top (notes N6).
17. Pasted web text keeps its colours, sizes and other markup (notes N7).
18. With the installed app and a browser tab both open, the last one to save wipes notes written in the other (notes N8).
19. "Save to this phone" and "Remove from phone" on built-in library items only change a label (library).
20. Offline messages: an unsaved chapter says "the full app has the whole Bible offline" (reading R6, search S14), and word study says "filled in for John 3" for other chapters (O6).
21. Speed: the app is one 1.8 MB file. Lighthouse performance 43 on a slowed phone (first audit).

## P3, still open

22. 8 broken image requests on every launch from template placeholders (O5).
23. Android app icons (maskable) are not saved for offline use.
24. Search: `G26` opens Genesis 26 before the Strong's entry (S7), `Mt 5:3-12; Lk 6:20` finds nothing (S9), the testament filter stays on for the next search (S10), only the first word is highlighted (S11), spelling help misses swapped letters (S3).
25. Search reruns on every screen update while results show (S13).
26. An empty checklist leaves an "Untitled note" (N5). Undo doesn't undo a template switch (N12). Removing a template block deletes its text (N13).
27. A mixed import doesn't say which file failed (library L7).
28. 1,000 notes render at once (N19).
29. Storage protection: the app asks the browser to keep its data, but this test browser never grants it. Check on a real phone.

## Features, not bugs

- Tags and search inside Notes (notes N9, N10). The proposed code is in `notes-fixes.diff`.
- Undo after removing a book, and a family tree view (first audit).

## Overlap with the fact-check (PR 86)

These are data fixes and fit best with PR 86's list:

- Interlinear Greek missing in Romans 16:25-27, John 7:53 and 8 other verses: first audit O12 is the same as PR 86 H1.
- Psalm 119 letter headings (O13) sit next to PR 86 M1, Psalm titles merged into verse 1.
- Blank verses with no note: first audit F12 is the same as PR 86 M2.
- Event verse lists cut at 30 verses (PR 86 L9) feed the Study drawer.

## How the fixes would land

- One new branch from the latest `v3`, and one pull request into `v3` for Zee to review and merge. Nothing is pushed to `main` or `v3`.
- One commit per area: backup and notes, reading, library, search, Home and offline messages.
- Each fix is tested on a local copy first, with before and after screenshots and a full screen crawl.
- PR 87 stays as the report.
- Speed (item 21) is a bigger change and works better as its own pull request.
