# Notes step 1: rich note editor (v3 prototype)

Branch: `notes-step1`, made from `v3`. Nothing in `v3`, `main` or `v2` was changed.

## What changed

The note page was a title field, three type chips and a plain text box. It is now a rich editor.

- Header: Back, "Note" with a live status (Saving… / Saved), Undo, ⋯ menu, Done. Trash moved into the ⋯ menu.
- Source card: book name (or verse) and the quote in one card. Tap it to open the book at that place, or the verse drawer for a Bible note. Replaces the "Open in the book" button.
- Template chip: shows the note's template. Tap it to pick one.
- Each template sits in its own block: a bordered box with the template name and a × button. × removes the whole block, with Undo for 6 seconds.
- Switching template replaces a block you have not written in. If you have written in it, your writing moves into the matching parts of the new template (same heading, or a close match: Scripture/Passage/Highlight/Text, Observation/Light/Read, Interpretation/Explain/Meaning/Reflect, Application/Apply/Arrow, Prayer/Respond). Parts with no match are kept at the end of the new block under their own heading, and the toast names them. Text outside blocks is never touched. Blank removes untouched blocks only.
- Templates (from v2): Blank, SOAP, Inductive, Lectio Divina, HEAR, Swedish method, Word study, Character study, Book overview, Sermon notes, Prayer (ACTS). Grey prompt lines are hints and never become note text.
- Title is optional. A note without a title uses its first line in the list.
- Editor: paragraphs, Title, Heading, Subheading, Body, Small, bold, italic, underline, strikethrough, quote, divider line, bullet list, numbered list, checklist (tap the box), indent and outdent (nested lists, also Tab and Shift+Tab), left, center and right alignment, and five highlight colours that match the reader (they switch in Dark).
- Tool bar above the keyboard: Aa, Checklist, Link a verse, Redo, Hide keyboard. Aa opens the format panel in place of the keyboard.
- Verse references link by themselves as soon as you type a space or punctuation after them (John 3:16, 1 John 5:1, Ezek 36:26). Tap one to open the verse drawer. Edit a linked reference and the link follows: John 3:16 to John 3:1 updates the link, and deleting the chapter and verse leaves plain "John" with no link. Links use `--ref` with a dotted underline, as in the guide.
- Undo and redo: its own history, 200 steps per note. Cmd or Ctrl + Z and Shift + Z also work.
- ⋯ menu: Template, Share, Copy text, Export as Markdown, Delete note. Delete has no confirm. A toast says "Note deleted" with Undo for 6 seconds.
- An empty new note is not saved.
- Saving: every note is now saved on the phone (IndexedDB `verbo-lib`, store `meta`, key `notes`). Before this, only book notes were saved. Notes store `html` and a plain `body` (used by the list, search and Home).
- `sw.js` version is now `v3-proto-32-notes1`, so installed apps pick up the change.

## Not in this step (still to do)

- Photos, video, voice notes and files (v2 has them).
- Handwriting and drawing (v2 has a full-page mode).
- Trash with restore (v2 has it). Only the 6-second Undo exists here.
- Full people, places and events data (Theographic) and auto-linking of people, places, events and words in notes. v3 still has only the 10 John 3 demo entries.
- Folding headings, template builder, the new templates (verse mapping, COMA and others), links to book paragraphs inside a note.

## Tested

Chromium at 390 x 844, Paper and Dark:
- New note, typing, headings, nested bullets, checklist, highlight then bold on the same words, undo, redo.
- Template picker, Inductive on an empty note.
- Verse links typed in a note, tap opens the verse drawer.
- Done, reload, the note is still there. Opened again with all formatting.
- Delete from the ⋯ menu, then Undo brings it back.
- Note from a paragraph in The Pilgrim's Progress, source card and quote.
- Offline: service worker in control, network off, new note, reload, still there.

Not tested on a real iPhone or with VoiceOver. The Aa panel uses `inputmode="none"` to keep the keyboard closed while it is open. This needs a check on iPhone.

## How to apply

1. Review on the branch preview, or run `python3 -m http.server` in this folder.
2. If approved, merge `notes-step1` into `v3`.
3. Add the "Note editor" section in `docs/ui-guide/VERBO-UI-GUIDE.md` (already on the `docs/ui-guide` branch).
