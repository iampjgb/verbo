# Verbo v3 reading: focused test

This is a deep test of reading on `v3` at commit `5b86202`, the newest commit on Dec 19. It covers the Bible reader and the book reader. Same scope as the other reports: phones, simulated in headless Chromium, mostly iPhone 14 size, with Pixel 7 for the screen crawl. No app code was changed. Proposed fixes were tried on a local copy only; the code is in [`reading-fixes.diff`](reading-fixes.diff) (101 lines, applies cleanly to `5b86202`).

## At a glance

- **Reading score: 6.5 out of 10 now, about 8.5 with the proposed fixes.** The page itself is very good: clear type, a calm column, good themes, swipe between chapters, and a book reader that handles long CCEL books, wide tables and footnotes well. What lets it down is memory. Most of what you do in the Bible reader is forgotten when the app restarts.
- **Works well:**
  - Literata at 18 px with a 31.5 px line height, about 41 letters a line. Easy to read on a phone.
  - Text size 14 to 28 px, three fonts, three spacing levels, verse numbers and red letters on or off.
  - Paper, White and Dark themes all pass axe contrast checks.
  - Swipe left and right moves between chapters. Next and previous buttons at the chapter end.
  - At 200% zoom nothing runs off the side.
  - Book reader: page or scroll mode, tap the edge to turn a page, page count shown, resumes at the right page after a restart, bookmarks kept.
  - CCEL books: 88 wide tables in a creeds volume each scroll sideways inside their own box with a "Full size" button, and the page never scrolls sideways. Footnotes jump to the note with a "Back to the text" button.
- **Fix first:**
  1. Bible highlights and bookmarks are lost when the app restarts (P1).
  2. The Bible reader forgets your place. After a restart it opens John 3 at verse 1 (P1).
  3. Home and Library "Continue reading" always say John 3, verse 16, whatever you read (P1).
  4. Text size, font and spacing reset after a restart. Only the theme is kept (P2).
  5. Switching to another tab and back jumps to the top of the chapter (P2).
  6. Offline, an unsaved chapter says "The full app has the whole Bible offline", which is not true for this app and offers no way to save it (P2).
- **Proposed fixes:** 6 fixes, shown in 6 before and after pairs below. No errors or sideways scrolling on 84 crawled screens with the fixes applied.

## Scores

| Part of reading | Score | Why |
|---|---|---|
| Type and line length | 9 | 41 letters a line at 18 px, 52 at 14 px, 26 at 28 px. Good line height. |
| Text size, fonts, themes | 7 | Wide range and all fonts load. No separate sepia theme (Paper is the warm one). Only the theme survives a restart. |
| Verse numbers and headings | 8 | Small raised numbers, section headings, can be turned off. Chapter is H1, sections H3, no H2. |
| Footnotes and cross-references | 7 | BSB text in the app has no footnotes. Cross-references live in the Study drawer. Book footnotes jump and come back, with no preview in place. |
| Chapter and book navigation | 7 | 3 taps to any chapter. No verse step in the picker. Swipe works. |
| Resume and progress | 4 | Books resume well. The Bible forgets the chapter, the verse and the scroll position. Home always says John 3:16. |
| Highlights and bookmarks | 4 | Five colours and bookmarks, easy to add. Bible ones are lost on restart. Book ones are kept. |
| Greek, Hebrew, interlinear | 7 | Greek marked as Greek for screen readers. axe reported one rule on the interlinear view. |
| EPUB and PDF layout | 8 | Long CCEL books, tables and footnotes handled well. PDF opens in the phone's PDF viewer, not in Verbo. |
| Offline reading | 6 | Opened chapters work offline. An unsaved chapter shows a wrong message and no way to save it. |
| 200% zoom | 9 | No sideways scrolling. |
| Screen readers | 6 | Each verse is a toggle button, so a screen reader says "button, not pressed" 36 times in John 3. No main landmark. Two labels don't match the visible text. |
| **Reading overall** | **6.5** | |

## What was tested

| Area | What was done | Result |
|---|---|---|
| Type | Measured font, line height and letters per line at 14, 18, 24 and 28 px | Good at every size |
| Fonts and spacing | Literata, Lora, Atkinson; Compact, Comfortable, Airy | All load and look right |
| Themes | Paper, White, Dark, with axe on each | Only "label does not match visible text" on 2 buttons |
| Zoom | Page zoom 200% | No sideways scrolling |
| Navigation | Picker to Romans 8, swipe left and right, next and previous chapter | All work. Picker opens the chapter at the top |
| Restart | Read Romans 8 to verse 21, restart, open Read | Back to John 3:1 |
| Settings after restart | 24 px, Lora, Airy, then restart | Back to 18 px, Literata, Comfortable |
| Tabs | Romans 8 at verse 15, go to Search, back to Read | Back at verse 1 |
| Highlights and bookmarks | Psalm 23:1 green, 23:4 bookmarked, restart | Both gone |
| Offline | Offline, open Habakkuk 3 (never opened) | Wrong message |
| Book reader | Pilgrim's Progress: tap edges, jump to a section, restart | Pages turn, resumes at the same section and page |
| Book bookmarks | Bookmark, restart | Kept |
| CCEL samples | creeds3 (4,083 pages, 88 wide tables), hcc1 (footnotes), mhc5 (211 footnote links, a table) | Tables scroll inside a box with "Full size". Footnotes jump and come back |
| Book modes | Pages and Scroll, Dark theme | Both work |
| Markdown | Imported a short .md file | Renders headings and emphasis. Library title is the file name, not the first heading |
| Screen readers | axe on John 3 and the interlinear view, landmarks, lang | See Accessibility |

## Proposed fixes with before and after

Before is `5b86202`. After is the same file with the fix from `reading-fixes.diff`. The fixes keep one small record, `verbo-read`, in the phone's local storage: text size, font, spacing, verse numbers, red letters, Bible highlights, Bible bookmarks, and the book, chapter and verse you were reading. It is written only when one of these changes.

### R1. Bible highlights and bookmarks are lost on restart (P1)

The Bible reader keeps highlights and bookmarks in memory only. Book highlights and bookmarks are saved, but Bible ones are not, so a whole study session's colours disappear when the phone closes the app.

**Fix:** save them with the reading record and load them at start.

![Highlights and bookmarks](img/reading/r03-marks.png)

### R2. The reader forgets your place (P1)

After a restart the app opens Home, and Read shows John 3 from verse 1.

**Fix:** remember the book, chapter and the verse at the top of the screen as you scroll, and open Read there.

![Resume](img/reading/r01-resume.png)

### R3. "Continue reading" always says John 3, verse 16 (P1)

The Home card, its Study button and the Library "Continue" card are fixed text. They never change.

**Fix:** show the real last chapter and verse, and open it.

![Home continue card](img/reading/r06-home.png)

### R4. Text size, font and spacing reset on restart (P2)

Only the theme is saved.

**Fix:** save text size, font, spacing, verse numbers and red letters too.

![Settings kept](img/reading/r02-settings.png)

### R5. Switching tabs loses your place (P2)

Going to Search and back to Read puts you at the top of the chapter.

**Fix:** keep the scroll position when you leave Read and put it back when you return to the same chapter.

![Tabs](img/reading/r04-tabs.png)

### R6. Wrong message for a chapter not yet saved (P2)

Offline, a chapter you have never opened says the text "isn't loaded in the prototype" and "the full app has the whole Bible offline". This is the full app, and the whole Bible can be saved from Menu, Offline and backup, but the message doesn't say so.

**Fix:** say the chapter isn't saved on this phone yet, and add a "Save the whole Bible" button that opens the Offline page.

![Missing chapter](img/reading/r05-missing.png)

## Other findings, no fix in this round

- **Verses are buttons (P2).** Each verse is a toggle button so you can tap to select it. A screen reader reads every verse as "button, not pressed". A better pattern is plain text for reading, with selection on a long press or a separate action.
- **No main landmark (P3).** Screen-reader users can't jump straight to the text.
- **Labels don't match (P3).** The chapter button and the version button have labels that differ from what they show, which confuses voice control.
- **No verse step in the picker (P3).** You land at the top of the chapter and scroll to the verse.
- **Footnotes have no preview (P3).** In books, a footnote takes you to the end of the section. A small pop-up with the note would keep your place.
- **Markdown title (P3).** A Markdown file is listed by its file name, not its first heading.
- **Home still shows fixed text (P2, also in the first report).** "Thursday, 17 December", "Good afternoon" at any hour, and "Time for today's reading: John 3" do not change.
- **PDF (P3).** PDFs open in the phone's PDF viewer, so Verbo's themes, highlights and progress don't apply.

![Themes: paper](img/reading/f-R1-theme-paper.png) ![Themes: dark](img/reading/f-R1-theme-dark.png)

![28 px](img/reading/f-R2-fs28.png) ![200% zoom](img/reading/f-R2-zoom200.png)

![Verse bar](img/reading/f-R4-verse-bar.png) ![Chapter picker](img/reading/f-R3-picker-ch.png)

![Interlinear](img/reading/f-R6-interlinear.png) ![Pilgrim's Progress](img/reading/f-B1-pilgrim.png)

![Wide table in a CCEL book](img/reading/f-B4-creeds-table.png) ![Footnote and Back to the text](img/reading/f-B4-footnote-tap.png)

![Scroll mode](img/reading/f-B6-scroll-mode.png) ![Markdown import](img/reading/f-B5-md.png)

## Tap counts

| Task | Taps |
|---|---|
| Open any chapter from Read | 3 (chapter button, book, chapter) |
| Go to a verse | 3, then scroll |
| Next chapter | 1 swipe or 1 tap at the chapter end |
| Highlight a verse | 2 (verse, colour) |
| Bookmark a verse | 2 (verse, bookmark) |
| Change text size | 2, then 1 per step |
| Turn a book page | 1 tap on the edge or 1 swipe |
| Back to your place after a restart | Not possible now. 1 tap (Read or Continue) with the fixes |

## Offline

- Chapters you have opened work offline.
- The whole Bible can be saved from Menu, Offline and backup. The reader doesn't point there (R6).
- Built-in books and imported books read offline.

## Accessibility

- axe-core: John 3 in all three themes shows only "label does not match visible text" on 2 buttons. The interlinear view shows one rule.
- Greek is marked as Greek, and the page language is set.
- Top bar buttons are 44 px tall. Picker chapter buttons are 53 by 44 px.
- See "Verses are buttons" and "No main landmark" above.

## How the fixes were checked

Each fix was applied to a local copy of `5b86202`, then the same steps were run on both copies: read and restart, change settings and restart, highlight and restart, switch tabs, go offline and open an unsaved chapter, check Home. The 42 main screens were crawled on iPhone 14 and Pixel 7 (84 screens) with no page errors and no sideways scrolling.

## Limits

Simulated phones in headless Chromium, not real devices. Real screen readers (VoiceOver, TalkBack) and browser text zoom were not used; page zoom stood in for text zoom. Selecting text in the book reader could not be driven reliably, so book highlights were not fully tested.
