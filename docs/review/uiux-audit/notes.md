# Verbo v3 notes: focused test

This is a deep test of notes and note taking on `v3` at commit `0601e8b`, the newest commit on Dec 19. It goes further than the notes rows in [README.md](README.md) and [update-3ec5b32.md](update-3ec5b32.md). Same scope: phones, simulated in headless Chromium, mostly iPhone 14 size, with Pixel 7 for speed. No app code was changed. Proposed fixes were tried on a local copy only; the code is in [`notes-fixes.diff`](notes-fixes.diff) (143 lines, applies cleanly to `0601e8b`).

## At a glance

- **Notes score: 6.5 out of 10 now, about 8 with the proposed fixes.** Writing is the strongest part of Verbo. Finding notes again and keeping them safe are the weakest.
- **Works well:**
  - 20 templates, with writing moved across when you switch templates.
  - Rich formatting, checklists and drawing.
  - Verse references and Bible names typed in a note become links on their own.
  - Notes on one verse or a range, and the Notes tab in the Study drawer.
  - Trash with Undo, Markdown export.
  - Speed stays good at 1,000 notes.
- **Must fix:**
  1. A crafted backup file can run code inside Verbo when a note is opened (P1, security).
  2. Backup and restore loses photos, voice notes and files attached to notes (P1).
  3. Words typed in the last half second are lost if the app is closed or swiped away (P1).
  4. There is no way to add tags, no search inside Notes and no real dates (P1 for a notes app).
- **Proposed fixes:** 9, each with before and after screenshots below. No errors or sideways scrolling on 42 screens with the fixes applied.

## Scores

| Part of notes | Score | Why |
|---|---|---|
| Writing and editing | 8 | Autosave, undo and redo, headings, lists, quotes, highlights, checklists all work. New note leaves the cursor on the button. |
| Templates | 8 | 20 built in, pin, preview, your own templates. Switching moves your writing into the new template. |
| Bible links | 8 | References and names link as you type and open a verse card. Link search finds verses and your library. |
| Organizing and finding | 3 | No tags, no search box in Notes, no sort, every note says "Just now". Global Search does find notes. |
| Keeping notes safe | 4 | Lost words on a sudden close, two copies of the app overwrite each other, backup drops media, crafted backups can run code. |
| Media and drawing | 7 | Photos, video, audio, voice notes and drawings save and work offline. Lost in backup. |
| Accessibility | 7 | axe finds no problems in the editor, list, format panel or templates. Toolbar buttons are 44 px. Checklist ticks are not announced. |
| Speed with many notes | 7 | 1,000 notes: Notes tab opens in 0.9 s on a slowed phone, typing stays at 33 ms per key. |
| **Notes overall** | **6.5** | |

## What was tested

| Area | Tests | Result |
|---|---|---|
| Saving | Done, back arrow, Android Back, reload, close right after typing, offline | All keep the note except a close within half a second of typing (N3) |
| Undo | Undo, redo, Ctrl+Z, across pauses | Works, one step per pause |
| Blank notes | Back from an empty note, title only, empty checklist | Empty note is dropped. An empty checklist leaves "Untitled note" (N5) |
| Formatting | Heading, bold, italic, bullet and numbered lists, quote, gold highlight | All saved after reload. Enter after a quote stays inside the quote |
| Checklists | Add items, tick one, reload | Tick saved. Items have no checkbox role for screen readers |
| Templates | Apply SOAP, type, switch to Inductive, undo, remove block, save as template | Writing moves across. Undo does not undo a template switch. Removing a block takes your text with it, with Undo in a toast |
| Drawing | Draw strokes, Done, reload | Saved as a drawing in the note |
| Links | Type "John 3:16", "Rom 8:28", "Abraham", "Jerusalem"; tap a link; link search | All link. Tapping opens a verse card with BSB and KJV. A link added with the link tool has no space before it |
| Verse notes | Note from Romans 8:28, from Psalm 23:1 to 3 | Both attach the reference. Study drawer shows "Notes 1" |
| Lists | All, By book, Tags; global Search | Grouping works. Tags only shows the 3 demo notes' tags |
| Trash | Delete, Undo toast, Recently deleted, Restore, Delete all | All work. 30 days kept |
| Export | Copy text, Share, Export as Markdown | Markdown file named after the title |
| Media | Photo, drawing; backup; restore on a new phone | Drawing survives, photo is missing (N2) |
| Odd input | Pasted web page, `<script>`, `javascript:` links, outside images, Hebrew, Greek, emoji | See N1, N7. Hebrew, Greek and emoji save and search fine |
| Two copies | Installed app and a browser tab open together | The second save wipes the first (N8) |
| Heavy use | 1,000 notes, one note of 248,000 characters | No errors. See Speed |

## Proposed fixes with before and after

Before is `0601e8b`. After is the same file with the fix from `notes-fixes.diff`.

### N1. A crafted backup can run code (P1, security)

Restore puts a note's saved HTML straight into the editor. A backup file with `<img onerror=...>` in a note runs that code when the note is opened. Someone could share a "study notes" backup that does this. The same applies to pasted HTML: the app does not clean it, so outside images load and styles come along (see N7).

**Fix:** clean note HTML before it is shown: drop scripts, frames, forms and `on...` handlers, block `javascript:` links and outside images. In the shot, a backup file puts a red banner on screen when it runs.

![Crafted backup](img/notes/n08-crafted-backup.png)

### N2. Backup and restore loses photos, voice notes and files (P1)

The backup file holds notes as text. Attachments live in a separate store that the backup leaves out. On a new phone the note says "This file is not on this phone". Drawings survive because they are stored inside the note.

**Fix:** add every attached file to the backup and put it back on restore. The test backup grew from 82 KB to 97 KB with one photo.

![Restore photo](img/notes/n07-restore-photo.png)

### N3. The last words are lost when the app closes (P1)

Notes save 0.45 s after you stop typing. Nothing saves when the app is hidden or closed, so a quick swipe away loses the last words. In the test, "Psalm 90 reminds me to count my days" came back as "Psalm 90 reminds me".

**Fix:** keep a copy of the note on every keystroke and pick it up on the next launch. Also save when the app is hidden.

![Fast close](img/notes/n01-fastclose.png)

### N4. New note does not put the cursor in the note (P2)

Same as F2 and N2 in the earlier reports. On a phone the keyboard does not open, so you tap again. With a keyboard, each space opens another empty editor.

![New note typing](img/notes/n02-newnote-typing.png)

### N5. An empty checklist leaves an "Untitled note" (P3)

Tapping Checklist and going back saves an empty note. The same happens with an empty numbered list or a divider.

![Empty checklist](img/notes/n03-empty-checklist.png)

### N6. Every note says "Just now", and edited notes stay where they were (P2)

The app saves the word "Just now" with the note, never a time. A note written last week still says "Just now". Editing a note does not move it up the list.

**Fix:** save the time a note was made and last changed. Show "Today, 7:51 AM", "Yesterday" or a date, and put the last edited note first.

![Dates and order](img/notes/n04-dates-order.png)

### N7. Pasted web text keeps its colours and sizes (P2)

Text pasted from a web page arrives with its own fonts, colours and sizes. Outside images in it are fetched from the web, which also breaks offline.

**Fix:** clean pasted HTML: keep headings, lists, bold and links, drop styles and outside images.

![Paste](img/notes/n09-paste.png)

### N9. No search inside Notes (P1)

The Notes tab has no search box. Global Search finds notes, but mixed in with Bible, words, people and topics.

**Fix:** a search box at the top of Notes that filters by title, text, reference and tag.

![Search notes](img/notes/n05-search-notes.png)

### N10. No way to add tags (P1)

The Tags view exists, but nothing in the app adds a tag. Only the 3 demo notes have tags. Every new note goes under "No tag".

**Fix:** a tags field under the title. Typing "prayer, church" puts the note in both groups.

![Tag field](img/notes/n06a-tag-field.png)

![Tags view](img/notes/n06-tags-view.png)

## Other findings, no fix in this round

| # | Finding | Priority | Suggested fix | Screenshot |
|---|---|---|---|---|
| N8 | With the installed app and a browser tab open, each saves the whole notes list, so the last save wipes notes written in the other | P2 | Save one note at a time, or reload the list before saving | ![](img/notes/f-two-tabs.png) |
| N11 | Checklist items have no checkbox role, so a screen reader does not say ticked or not ticked | P2 | `role="checkbox"` and `aria-checked` on each item | ![](img/notes/f-checklist.png) |
| N12 | Undo does not undo a template switch | P3 | Record the switch as one undo step | ![](img/notes/f-template-switch.png) |
| N13 | Removing a template block deletes the text typed in it, with only a short Undo toast | P3 | Ask first when the block has text, or keep the text as plain paragraphs | ![](img/notes/f-template-block-removed.png) |
| N14 | On a note with no template, Save as template ignores the note's text and starts from default parts | P3 | Build the template from the note's headings | ![](img/notes/f-save-as-template.png) |
| N15 | Enter after a quote stays inside the quote, so a list typed next is also quoted | P3 | Leave the quote on an empty line, as most editors do | ![](img/notes/f-format.png) |
| N16 | A verse added with the link tool sits right after the last word with no space | P3 | Add a space when needed | ![](img/notes/f-link-search.png) |
| N17 | The note mark in the reader is a thin red line under the verse, close to the selection style, with no icon | P3 | A small note icon after the verse number | ![](img/notes/f-reader-note-mark.png) |
| N18 | A line that starts in Hebrew is laid out left to right | P3 | `dir="auto"` on paragraphs | ![](img/notes/f-greek-hebrew.png) |
| N19 | 1,000 notes all render at once | P3 | Show the first 100 and load more on scroll | none (timing only) |

## Tap counts

Counted on a simulated Pixel 7.

| Job | Taps now | With fixes |
|---|---|---|
| Write a new note | Notes, New note, tap the text, type, Done: 4 | 3 |
| Note on a verse | Verse, Note, tap the text, type, Done: 4 | 3 |
| Note on Psalm 23:1 to 3 | Verse 1, verse 3, Note, tap the text, type, Done: 5 | 4 |
| Use a template | Template chip, pick, Use template: 3 | 3 |
| Find an old note | Search tab, type, scroll past Bible results: 2 plus scrolling | Notes, type: 1 |
| Tag a note | Not possible | Type in the tags field: 1 |
| Delete and restore | More, Delete note, then Undo: 3 | 3 |

## Speed

Simulated Pixel 7 with the CPU slowed 4 times, 1,003 notes of about 900 characters each.

| Measure | Result |
|---|---|
| Open the Notes tab | 0.89 s |
| Switch grouping to Tags | 0.87 s |
| Typing in a note | 33 ms per key |
| Save | 86 ms |
| Notes ready after reload (normal speed) | 0.3 s |
| Storage used | 2.4 MB |
| One note of 248,000 characters | Typing 33 ms per key, saved and reloaded whole |

## Accessibility

- axe-core found no problems on the Notes list, the editor, the format panel or the template list.
- The note text is a labelled multi-line text box. All toolbar buttons have names and are 44 by 44 px. The template chip is 36 px tall.
- Checklist ticks are not announced (N11).

## How the fixes were checked

Each fix was applied to a local copy of `0601e8b`, then:
- The same steps were run before and after (shots above).
- The 42 main screens were crawled on iPhone 14: no errors, no sideways scrolling.
- Save, back, undo and edit tests passed again.

## Limits

Simulated phones in headless Chromium, not real devices. Paste was simulated with a script; real browsers already strip some code from pasted HTML, but keep styles and outside images. Closing the app was simulated with a reload. The on-screen keyboard and iPhone storage clean-up could not be tested.
