# Verbo v3 mobile UI/UX audit

**Update:** the non-UI fixes landed in `v3` at `3ec5b32`. The re-audit there scores 6.2 out of 10 and finds one new P1 offline bug. See [update-3ec5b32.md](update-3ec5b32.md).

**Notes:** a focused test of notes at `0601e8b` scores notes 6.5 out of 10 and proposes 9 fixes. See [notes.md](notes.md).

**Search:** a focused test of search at `5b86202` scores search 7 out of 10 and proposes 6 fixes. See [search.md](search.md).

**Reading:** a focused test of the Bible reader and book reader at `5b86202` scores reading 6.5 out of 10 and proposes 6 fixes. See [reading.md](reading.md).

**Library:** a focused test of the library and file import at `5b86202` scores the library 6.5 out of 10 and proposes 7 fixes. See [library.md](library.md).

**Fixes:** the 20 open P1 and P2 bugs, plus one new note bug, are fixed in a pull request into `v3` (branch `audit-fixes`). Before and after pictures: [fixes.md](fixes.md). Open items: [open-non-ui.md](open-non-ui.md).

**P3 and data:** the P3 items and four data problems from the fact-check are fixed in #89, merged into `v3` and published on Dec 19. Before and after pictures and results: [p3data.md](p3data.md).

**Speed:** #90, merged into `v3` and published on Dec 19, raises Lighthouse performance from 42 to 53. Results: [speed.md](speed.md).

**Backup and offline:** backup and restore score 5.5 out of 10 and offline 7.5. Restore replaces the phone's own highlights, bookmarks and settings. See [backup.md](backup.md).
The 6 fixes are in #91 into `v3`, not merged: [backup-fixes.md](backup-fixes.md).

**Study drawer:** 6 out of 10. Words, cross-references and commentary work only in John 3, though the whole-Bible Greek and Hebrew already ship with the app. See [study.md](study.md).

**Media:** 7 out of 10. Photos, video, files and voice notes work. Leaving a note while recording keeps the microphone on. See [media.md](media.md).

**Study, media, Search and reading fixes:** the Study drawer and media fixes, plus Zee's December 19 asks for Go to passage, references, chapter buttons, Search, word by word and topics, are in #92, merged into `v3` (c48c34d) and published on December 19: [study-search-fixes.md](study-search-fixes.md).

**Word study, Aramaic, side by side and swipe:** the blank Word study page Zee found on December 19 and four related asks, in the PR from `wsfix` into `v3`: [word-study-fixes.md](word-study-fixes.md).

This report reviews the Verbo v3 prototype on phones. It scores each part of the app, lists what is broken or hard to use, and proposes fixes. Each fix has a before and after screenshot. The after screenshots come from a local copy of the app with the fix applied. Nothing in `v3` or `main` was changed.

Scope for this round: mobile only (320 px to 430 px wide), light and dark, iPhone and Android sizes. Tablet and desktop come later.

## At a glance

- **Overall score: 5.8 out of 10.** The reading and study experience is strong. The weak spots are Android back, offline claims that are not true yet, PDF import, and speed on a mid-range phone.
- **Must fix first:** Android Back closes the app from any tab (F1). The Offline page says books are saved when they are not, and Save a backup saves nothing (F7, F8). PDFs are listed after import but the file is not kept (F6).
- **Converter:** all 7 CCEL EPUBs import cleanly, with Greek, Hebrew, Latin and German text intact. None of the 9 CCEL PDFs can be read in the app.
- **No page overflowed sideways** on any of the 7 phone sizes, in light or dark, including when the keyboard field takes focus.
- **Proposed fixes:** 16 before and after pairs below. The code is in [`proposed-fixes.diff`](proposed-fixes.diff) (178 lines, applies cleanly to `v3` at `e1b55fd`).

## What was tested

| Item | Detail |
|---|---|
| App version | `v3` branch at commit `e1b55fd`. The live site could not be reached from the test machine, so the same commit was served locally. |
| Browser | Headless Chromium 158 with Playwright, in a cloud workspace |
| Phones (simulated) | iPhone SE 1st gen (320), Galaxy S20 (360), iPhone SE 2nd/3rd gen (375), Galaxy A (384), iPhone 14 (390), Pixel 7 (412), iPhone 15 Pro Max (430) |
| Themes | Light and dark |
| Screens | 43 screens per phone, about 340 screenshots |
| Other tools | axe-core (accessibility), Lighthouse 12 (mobile), network and CPU throttling |
| Samples | 16 CCEL files: 7 EPUB and 9 PDF from `verbo-test-samples` |

**Limits.** These are simulated phones in Chromium. They do not show iPhone-only behavior such as Safari's zoom on small inputs, the swipe-back gesture, the real keyboard, or how iOS clears website storage after 7 days without use. Android Back was simulated as a browser Back. Test on one real iPhone and one real Android phone before release.

## Scores

Scores are out of 10 for the app as it stands at `e1b55fd`.

| Area | Score | Why |
|---|---|---|
| Navigation | 5 | Five clear tabs. Android Back closes the app from any tab but Home. The book picker stops at chapters, so a verse takes extra scrolling. |
| Reading | 7 | Clean type, good line length, Red letter and highlights work in light and dark. Verses missing from modern Bibles show only a number. The verse action bar is cramped at 320 px. |
| Search | 6 | Reference search is forgiving (`jn3:16`, `1 John 4:8`). Ranges like `Rom 8:28-39` and Hebrew or Greek words return nothing. Offline search covers only books already opened. |
| Notes | 6 | Templates, media, voice notes and offline use all work. New notes do not put the cursor in the note. Long titles run off the card. The list starts with demo notes. |
| Study drawer | 6 | Rich content. 9 to 10 tabs with no sign that more are off screen. Word study is filled in only for John 3. |
| Interlinear | 7 | Greek and right-to-left Hebrew line up correctly. 3 verses have no Greek with no note why. Psalm 119 letter headings are missing. |
| Library and import | 5 | EPUB import is solid. PDF, Word, text and Markdown files are listed but not kept. Old-style references (Acts xvi. 10) are not linked. |
| Settings | 6 | Clear and short. The template picker text is 15 px, which makes iPhones zoom in. The About page shows a different version from the app. |
| Visual design | 7 | Calm and consistent. Home shows a fixed date, greeting and passage. Some labels clip on small phones. |
| Accessibility | 5 | Lighthouse 95, but axe finds 64 buttons whose spoken name does not match their label, 13 low-contrast texts and many small tap targets. App text does not follow the phone's text size. |
| Performance | 4 | Lighthouse performance 43 on a mid-range phone profile. The whole app is one 1.8 MB file. After the first visit it opens in under 1 second. |
| Offline | 5 | The app shell and every opened chapter work offline. The Offline page claims things are saved when they are not. Storage is not protected from clean-up. |
| **Overall** | **5.8** | Average of the 12 areas |

## Proposed fixes with before and after

Each pair was taken on the same simulated phone with the same steps. Before is `v3` at `e1b55fd`. After is the same file with the fix from `proposed-fixes.diff`. Priority: P1 blocks a core job or misleads, P2 is a clear annoyance, P3 is polish.

### F1. Android Back closes the app from any tab (P1)

From Read, Library, Search or Notes, Android Back leaves Verbo. Tab switches are not in the history, so Back has nothing to go to. Overlays and pages inside a tab step back correctly, then the next Back closes the app.

**Fix:** count a non-Home tab as one history step, and send Back to Home before leaving.

![Back from Read tab](img/pairs/01-back.png)

### F2. New note does not put the cursor in the note (P2)

After New note, or Note from a verse, the keyboard does not open in the note body. Typing goes nowhere until you tap the body. One extra tap on the most common writing job.

**Fix:** focus the note body when a new empty note opens.

![Note focus](img/pairs/02-note-focus.png)

### F3. Home shows a fixed date, greeting and passage (P1)

Home always says "Thursday, 17 December" and "Good afternoon", and Continue reading always opens John 3:16. The welcome card comes back on every launch even after Not now. The Calendar also says "Today, 17 December".

**Fix:** use the phone's date and time, remember the last passage read, and remember Not now.

![Home](img/pairs/03-home.png)

Calendar still shows the fixed date (no fix in this round):

![Calendar](img/findings/calendar-fixed-date.png)

### F4. Verse ranges find nothing in Search (P2)

`Rom 8:28-39` returns "No results". People type ranges often.

**Fix:** accept a range and go to its first verse. A later step can show the whole range.

![Range search](img/pairs/04-range.png)

### F5. Old-style references in imported books are not linked (P2)

CCEL books such as Matthew Henry write references as `Acts xvi. 10` or `Col. iv. 14`. The converter only finds Arabic numbers, so it linked only 87 references in Matthew Henry vol. 5. The EPUB itself marks 10,426 references.

**Fix:** also read Roman-numeral chapter numbers. Better still, read CCEL's own `scripRef` links during import.

![Roman numeral references](img/pairs/05-roman.png)

### F6. PDFs are listed but cannot be opened (P1)

All 9 CCEL PDFs import in a second and show as "PDF · size", but the file itself is not kept. Opening one gives "This kind of file opens in a later step". Word, text and Markdown files behave the same. The title is the file name.

**Fix in this round:** keep the PDF on the phone and open it in the phone's PDF viewer. **Next:** read the PDF text into Verbo (see Converter results).

![PDF open](img/pairs/06-pdf.png)

![PDF sheet](img/findings/pdf-import-sheet.png)

### F7. Offline page says books are saved when they are not (P1)

The page says "Berean Standard Bible: Saved" and "Everything marked Saved is on this phone". After a normal first visit only 8 of 66 BSB books are on the phone. The Save buttons only change a label.

**Fix:** show how many books are really on the phone, make Save download them, and ask the browser to keep the data.

![Offline page](img/pairs/07-offline.png)

### F8. Save a backup saves nothing (P1)

The button shows "Backup saved to Files" but no file is made. Restore also only shows a message. Notes live only in the browser's storage, so clearing site data or losing the phone loses them.

**Fix:** download a real backup file with notes, highlights, bookmarks and settings. Restore should read that file (not built in this round).

![Backup](img/pairs/08-backup.png)

### F9. Long note titles run off the card (P3)

A title with a long unbroken word runs past the card edge in the Notes list.

**Fix:** let long words break inside cards.

![Long title](img/pairs/09-longtitle.png)

### F10. Study tabs are cut with no hint (P2)

The Study drawer has 9 tabs for a verse and 10 for a chapter. Only 4 fit. Nothing shows that the row scrolls. Search filter chips and Library chips have the same problem.

**Fix:** fade the right edge so the cut tab reads as "more this way". Longer term, see Tap and decision load.

![Study tabs](img/pairs/10-tabs.png)

### F11. Verse action labels run together at 320 px (P2)

On the smallest phones the seven actions read "ListenMemorizeCopy". At 200% text size they overlap on every phone.

**Fix:** below 375 px show five actions and keep Memorize and Copy in More, which already has them.

![Verse bar](img/pairs/11-vbar.png)

### F12. Missing verses show only a number (P2)

16 verses are not in the BSB because they are not in the earliest manuscripts (Matthew 17:21, 18:11, 23:14; Mark 7:16, 9:44, 9:46, 11:26, 15:28; Luke 17:36, 23:17; John 5:4; Acts 8:37, 15:34, 24:7, 28:29; Romans 16:24). The app shows a bare verse number, which looks like a bug.

**Fix:** add a short note under the number. The wording here is a placeholder for the team to decide.

![Empty verse](img/pairs/12-empty.png)

### F13. Search focus outline is a square inside a round field (P3)

**Fix:** draw the focus ring on the rounded field.

![Search focus](img/pairs/13-focus.png)

### F14. White text on the Continue card is too faint (P2)

White at 85% and 90% on `#C93458` measures 4.09 and 4.41 to 1. The minimum for small text is 4.5.

**Fix:** darken the card to `#B42D4E` (light) and `#AD2A4A` (dark). Both pass.

![Hero contrast](img/pairs/14-hero.png)

### F15. Template picker makes iPhones zoom in (P3)

The two "start with" pickers on Manage templates use 15 px text. iPhone Safari zooms the page when a field under 16 px gets focus. Chromium does not zoom, so both shots look alike. The fix is the font size: 15 px before, 16 px after. Every other field in the app is 16 px or more.

![Select](img/pairs/15-select.png)

## Other findings without a fix in this round

| # | Finding | Priority | Suggested fix | Screenshot |
|---|---|---|---|---|
| O1 | 2 Library buttons have no name for screen readers (`button.vcb`, the grid and list switch) | P2 | Add `aria-label="Grid view"` and `"List view"` | ![](img/findings/library-unnamed-buttons.png) |
| O2 | 64 buttons whose spoken name differs from their visible label (reader top bar, version chip, sort) | P2 | Make `aria-label` start with the visible text, or drop it | see Accessibility |
| O3 | Money and weights tab label "Weights (Old Testament)" clips | P3 | Shorten to "Weights (OT)" or let the row scroll with a fade | ![](img/findings/money-clipped-tab.png) |
| O4 | About says version `v3-proto-31`, the service worker is `v3-proto-42` | P3 | Read the version from one place | ![](img/findings/about-build-mismatch.png) |
| O5 | 8 broken image requests (404) on every launch from template placeholders like `{{ cover }}` | P3 | Use `data-src` until the template fills the value | none (console only) |
| O6 | Word study offline for any chapter but John 3 says "filled in for John 3" | P2 | Expected for a prototype. Say "Word study comes for this chapter soon" | ![](img/findings/offline-study-genesis.png) |
| O7 | Offline search says "Searched the 7 of 66 books on this phone" with no way to get the rest | P2 | Add a "Save all books" button in that message (uses F7) | ![](img/findings/offline-search-7-books.png) |
| O8 | Hebrew and Greek words return no results (`לב`, `ἀγάπη`) | P2 | Send non-Latin searches to the concordance and lexicon | ![](img/findings/search-hebrew.png) |
| O9 | `Jn 99:99` gives the generic "No results" | P3 | Say "John has 21 chapters" | ![](img/findings/search-bad-ref.png) |
| O10 | Import toast joins two messages: "Adding creeds3Preparing sections · 44 of 88" | P3 | Add a separator or replace the first message | none (toast too fast to catch) |
| O11 | Brother Lawrence import shows no author; sections are titled "Book i", "Chapter ii" | P3 | Fall back to `dc:creator` in the OPF; keep source titles but add the first line | ![](img/findings/practice-no-author.png) |
| O12 | Interlinear has no Greek for John 7:53, Romans 16:25 to 27 and 2 Corinthians 13:14, with no note | P2 | Show "Greek for this verse is not in this data set" | ![](img/findings/interlinear-rom16.png) |
| O13 | Psalm 119 letter headings (Aleph, Beth...) are missing | P3 | Add section headings from the BSB | ![](img/findings/interlinear-ps119.png) |
| O14 | Voice notes are saved with the name `.m4a` but recorded as WebM on Android Chrome | P3 | Name the file by the recorder's real type | ![](img/findings/voice-note-sheet.png) |
| O15 | At 200% text size the tab bar, passage title and chips clip. App text does not follow the phone's text setting | P2 | Move font sizes from `px` to `rem` and test at 200% | ![](img/findings/text200-read-verse.png) ![](img/findings/text200-home.png) |
| O16 | Many tap targets under 44 px (concordance letters 29, topic rows 28, money chips, template rows, display settings) | P2 | Minimum 44 by 44 px hit area | see Accessibility |
| O17 | Notes list and Offline page start with demo data | P3 | Remove before release | ![](img/findings/notes-long-title.png) |
| O18 | The book picker stops at chapter. A verse needs a scroll | P3 | Add a verse grid step, with "Skip" to start at verse 1 | ![](img/findings/picker-no-verse.png) |

## Back navigation

Tested on a simulated Pixel 7 with browser Back standing in for Android Back.

| From | Back goes to | Result |
|---|---|---|
| Home | Leaves the app | Expected |
| Read, Library, Search, Notes tab | Leaves the app | **Wrong.** Should go to Home (F1) |
| Study drawer | Closes the drawer | Correct |
| Study, then a word, then Back | Returns to Study | Correct |
| Note editor | Notes list | Correct |
| A page inside a tab, Back twice | Tab root, then leaves the app | **Wrong.** The second Back should go to Home (F1) |
| In-app back arrows | Always one level up | Correct |

iPhone swipe-back could not be simulated. It uses the same history, so it should match the table once F1 is fixed. Check on a real iPhone.

## Width and focus

- No sideways scrolling on any of 43 screens on 7 phones in light or dark.
- No sideways scrolling when any text field takes focus (search, library, concordance, topics, lexicon, money, chapter picker, templates, settings, study notes).
- All text fields are 16 px or larger, so iPhones will not zoom, except the template pickers (F15).

## Tap and decision load

Taps counted on a simulated Pixel 7 from Home.

| Job | Taps now | With fixes | Notes |
|---|---|---|---|
| Open Romans 8:28 from the picker | 5 plus a scroll | 6, no scroll | Add a verse step (O18) |
| Open Romans 8:28 from Search | 2 plus typing | same | Fastest path. Show it on Home |
| Add a note to a verse | 4 | 3 | F2 removes the tap into the body |
| Open the Study drawer for a verse | 2 | 2 | Good |
| Word study from a verse | 3 | 3 | Good |
| Import a book | About 5 | About 5 | Library, plus, Book, the phone's file picker, pick |
| Play audio for a verse | 2 | 2 | No Listen button in the reader top bar |

**Choices on screen:**

- Verse bar: 5 colors and 7 actions. F11 drops to 5 actions on small phones.
- Study drawer: 9 to 10 tabs. Suggest 4 fixed tabs (Words, Cross-refs, Commentary, Notes) and a "More" tab for People, Places, Events, Media, Outline and Parallels.
- Library: 8 filter chips. Suggest All, Bibles, Books and Notes, with the rest in a filter sheet.
- Add sheet: "Audio, video and images: coming in a later step" takes a full row. Hide it until it works.

## Media and file upload

Tested on a simulated Pixel 7.

| Item | Result |
|---|---|
| Photo (JPG) in a note | Saved, shown, still there offline after reload |
| Video (MP4, WebM) | Saved and plays, online and offline |
| Audio (M4A, MP3) | Saved and plays, online and offline |
| PDF attached to a note | Saved and opens |
| Recorded voice note | Records, saves, plays offline (file name issue O14) |
| 105 MB file | Rejected with a clear message |

![Note with media](img/findings/media-note.png) ![Note with media offline](img/findings/media-note-offline.png)

## Converter results (CCEL samples)

All files from `verbo-test-samples`. Times are on the test machine.

### EPUB

| File | Time | Sections | References linked | Other text | Result |
|---|---|---|---|---|---|
| creeds3 (Schaff, Creeds vol. 3) | 3.7 s | 82 (6 empty) | 87 | Greek 612, Latin 2,227 and German 4,867 characters intact; 13 images; 603 tables; 4,540 footnote marks | Good |
| hcc1 (Schaff, History vol. 1) | 3.3 s | 130 | 3,430 | Greek 41,554 and Hebrew 778 characters intact | Good |
| mhc5 (Matthew Henry vol. 5) | 3.1 s | 100 (4 empty) | 87 of 10,426 | | References missed (F5) |
| morneve (Spurgeon) | 2.9 s | 749 | 894 | | Good |
| olneyhymns | 2.2 s | 426 | 397 | | Good |
| practice (Brother Lawrence) | 2.2 s | 25 | | No author, plain section titles | O11 |
| sermons01 (Spurgeon) | 2.4 s | 54 | 126 | | Good |

All 7 stayed in the Library after a reload. No broken characters or replacement marks.

![Creeds open](img/findings/creeds3-epub-open.png)

### PDF

All 9 PDFs (creeds3, ebd2, hcc1, kjv, mhc5, morneve, olneyhymns, practice, sermons01, including the 52 MB creeds3.pdf) were accepted and listed. None can be read in Verbo (F6).

**Suggested converter for PDF:** read the text layer with PDF.js in a background worker, then reuse the EPUB section builder. Split on the PDF outline where it exists, and on page headings where it does not. Keep the original file so the page view is always available. Load PDF.js only when a PDF is imported, so the app stays small.

## Performance

Simulated Pixel 7 with 4 times slower CPU, files served compressed.

| Test | First visit | Second visit |
|---|---|---|
| Fast 3G | Ready in 2.4 s, first text at 0.7 s, 593 KB | 0.7 s |
| Slow 3G | Ready in 7.7 s, first text at 2.1 s | 0.9 s |
| Offline ready (service worker done) | 14 s on Fast 3G, 71 s on Slow 3G | |

Lighthouse (mobile): Performance **43**, Accessibility **95**, Best practices **96**, SEO **90**. First contentful paint 3.7 s, largest contentful paint 7.2 s, total blocking time 1,380 ms, layout shift 0.024.

**Suggested fixes:** split the 1.8 MB `index.html` so the Home screen loads first and Study, Library and Notes load when opened. Move the embedded data (commentary, cross-references) to files the service worker caches. Add a meta description.

## Offline

After one normal visit, with the network off:

- Works: Home, John 3, Genesis 1, Psalm 23, concordance, topics, notes, media in notes.
- Partly works: search covers only the 7 books opened so far (O7); word study only for John 3 (O6).
- Does not work as stated: the Offline page's Saved labels and Save buttons (F7), backup and restore (F8).
- Storage used: 16.4 MB. The app does not ask the browser to keep this data except during an import, so the phone can clear it when space is low. F7 asks when the user saves books.
- The data cache name never changes, so an update to the Bible data would not reach phones that already have the old files. Add a version to the data cache name.
- App icons for Android (maskable) are not cached for offline.

## Accessibility

axe-core on 19 screens, light and dark:

| Rule | Count | Impact | Example |
|---|---|---|---|
| Spoken name differs from label | 64 | Serious | Reader top bar buttons, version chip, sort button |
| Content outside landmarks | 212 | Moderate | Most page content |
| Heading levels skip | 16 | Moderate | Study drawer sections |
| Low contrast | 13 | Serious | Continue card (F14); verse 16 red on yellow 4.45; share chip 2.92; dark search highlight 3.52 |
| Scroll area not reachable by keyboard | 4 | Serious | Study words list |

Plus: 2 unnamed buttons (O1), small tap targets (O16), text does not follow the phone's size setting (O15). The app's own text size slider goes to 28 px and the reading text reflows well at that size.

## Bible data on screen

- BSB and KJV both have 31,102 verses in 1,189 chapters with matching verse counts.
- 16 BSB verses are empty by design (F12).
- The interlinear covers 31,099 verses. 3 are missing with no note (O12).
- Hebrew right-to-left word order and Greek render correctly in light and dark.
- Search results escape HTML safely. Test strings like `<img onerror>` show as plain text.

![Search shows code as text](img/findings/search-xss-text.png)

## Missing essential features

For an offline-first Bible study app, in suggested order.

1. **Real backup and restore.** A file the user can save and load (F8 starts this). Add a reminder every 30 days and before a big import.
2. **Save the whole Bible for offline in one tap.** With progress and size shown (F7 starts this).
3. **Protected storage.** Ask the browser to keep data on first note, highlight or saved book. Explain what happens on iPhone if the app is not opened for weeks.
4. **Read PDFs inside Verbo.** Text extraction plus the original page view (F6).
5. **Word, text and Markdown import.** Convert to the same reader as EPUB.
6. **Verse step in the passage picker** (O18).
7. **Range and original-language search** (F4, O8).
8. **Update notice.** Tell the user when a new version is ready and let them reload.
9. **Sync or export between devices.** Even a manual export of notes as Markdown or PDF.
10. **Family tree (genealogy) view.** See below.
11. **Reading plan reminders.** Local notifications where the phone allows.
12. **Text that follows the phone's text size** (O15).

### Family tree view (suggested design)

There is no family view in the app today. The fact-check report (PR 86) found that Theographic's People data has father links for 1,584 people, children for 963, siblings for 944, mother for 201 and spouses for 175. The links are consistent. `data/fact.json` does not include these fields yet, so the converter needs to add them.

**Entry points:** a "Family" tab in the person drawer, and "Family tree" in Library > Study charts.

**Layout on a phone:**

- Start from one person, centered. Parents above, spouses beside, children below. Show one generation up and one down.
- Tap any name to recenter on them. Back steps through the people you visited.
- A row of chips at the top for main lines: Adam to Noah, Noah to Abraham, Abraham to David, David to the exile, and Jesus (Matthew) and Jesus (Luke).
- Each person card shows name, years if known, and verse count. Tap the verse count to open their verses.
- Where Bible passages disagree (Zerubbabel's father, Joseph's father, Cainan), show both links with a dotted line and a short note with the verses. Do not pick one.
- Label "son of God" for Adam as Luke 3:38.
- Vertical scroll only, no sideways pan, so it works at 320 px.
- Works offline from the same `fact.json`.

## Fix order

1. F1 Android back, F7 and F8 offline and backup, F6 PDF open, F3 Home.
2. F2 note focus, F4 ranges, F5 old references, F10 and F11 crowded rows, F12 missing verses, F14 contrast, O8, O12, O15, O16.
3. F9, F13, F15 and the rest of the O list.
4. Performance: split the single file.

## How to try the fixes

The diff touches only `index.html`. To try it locally without changing the branch:

```
git worktree add /tmp/v3-try v3
cd /tmp/v3-try
git apply /path/to/docs/review/uiux-audit/proposed-fixes.diff
python3 -m http.server 8000
```

Then open `http://localhost:8000/index.html` in a phone-sized browser window. The 42 main screens were checked after the change: no errors and no sideways scrolling.

This report and its images are for review only. The Pages build removes `docs/review/uiux-audit` so they stay off the live site.
