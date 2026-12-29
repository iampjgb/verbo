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

# Notes step 2 (same branch): people, trash, media, drawing

## What changed

- People, places and events: `data/fact.json` (copied from v2's Theographic pack: 3,068 people, 1,296 places, 501 events; Easton's descriptions). Loaded on first note open and cached for offline use by `sw.js` (`v3-proto-33-notes2`).
- Names in notes link by themselves when you move on from the line or leave the note. Clear matches use `--ent` with a dashed underline. A name with several matches (John, Mary, Simon) gets a grey dotted underline. Tap it for "Which John?": candidates ranked by the verses in the note and the note's passage, plus the books each person wrote (1 John points to John the Apostle). "Likely" shows when one clearly leads. Choices are kept per note. "Not a person here" or "Leave unlinked" keeps that name plain in the note.
- A name followed by a chapter number stays part of the verse reference (John 3:16). Delete the 3:16 and "John" is matched as a name again.
- Common English words that are also names (On, So, Field, Rock and others) are never linked. God is not linked, as in the book reader.
- Tap a linked name to open the person, place or event drawer. Entries are added to `D.facts` only when opened, after the book reader's name list is built, so the book reader is unchanged.
- Recently deleted: deleting a note moves it to Recently deleted (row at the end of the Notes list). Restore or Delete forever, Delete all. Kept 30 days. Undo on every step. Stored as `meta/ntrash`.
- Add to note (+): Photos, Camera, Video, Voice note (up to 10 minutes), File. Stored on the phone in a new IndexedDB store `files` (database `verbo-lib` now version 2; existing stores are kept). Large photos are made smaller (2048 px, JPEG). Files over 100 MB are refused. The sheet shows how much space Verbo uses.
- Drawing (pen): full-screen canvas with Pen, Marker, Eraser, six colours from the theme, width, undo. Apple Pencil pressure is used and finger touches are ignored once a pencil is seen. Saved into the note as a vector drawing that follows Paper and Dark. Tap a drawing to edit it again.
- Every photo, video, voice note, file and drawing is one block with a × to remove it (Undo for 6 seconds). Files of notes deleted for good are cleaned up.
- Export as Markdown writes [Photo: name], [Voice note: name], [Drawing].

## Tested (Chromium, 390 x 844)

- Names: Nicodemus, Jesus, Jerusalem linked. John and Mary grey. Which John? picks John the Apostle as Likely from John 3:2 and 1 John 5:1. Drawer opens.
- Recently deleted: delete, reload, restore.
- Photo from a file, voice note with a fake microphone, drawing with two colours, reload: all still there.
- Offline: service worker in control, network off, names still link.

## Not tested or not done

- Real iPhone and VoiceOver. Camera and microphone permission prompts on iPhone.
- Scan page (from the mockup) is not built.
- Voice notes have no transcript.
- Files are not in any backup yet. They stay on this phone only.

# Notes step 3 (same branch): more templates

- 19 templates in four groups: Start with (Blank), Study methods, Prayer and sermons, For books. In a book note, For books comes first.
- New: Verse mapping, COMA, Discovery Bible Study, Topical study, Chapter summary, Parable study, Memory verse (with practice days), Reading reflection (fills the book and section).
- Inductive is now the full study: Observation (5 W's and H, repeated words, contrasts and comparisons, lists and timeline), Interpretation (context, cross references, key words, meaning), Application (two checklist items).
- Hints now also work in list items, checklist items and quotes.
- Switching templates: more close matches (Summary/Retell/The story, Context/Setting, Cross references/Key verses/Scripture, Obey with Application). A sub-part such as "Repeated words" goes under its parent section in the new template when the parent exists, instead of the end.
- Each template has its own short badge in the picker.
- Tested: every template applies in a block, switching with writing moves it into the right place, no errors.

# Notes step 4 (same branch): links to book paragraphs

- The link button in the note tool bar opens "Add a link": one search box for verses and the Library.
  - Empty: recent books. Tap one to browse its chapters and paragraphs.
  - A reference (John 3:16): the verse at the top, tap to link it. Below it, book paragraphs that mention it.
  - Words: paragraphs across every book in the Library, grouped by book, the book read last first, matches in bold, chapter and page under each. Three per book, then "Show all N in this book". If the exact words are not together, paragraphs with all the words are shown.
  - Filter chips: All (with the count) and, in a book note, This book.
  - Nothing found: says so and suggests fewer words.
- Paragraph picker: opens on the tapped result, already chosen, scrolled into view. Chapter menu at the top. "Link · p. N" puts a book chip at the cursor. "Back to results" keeps the search.
- Book chip in a note: `span.blink` (`--tint` fill, `--primary` text, book icon, " · p. N"). It stores the book id, section and the first 120 characters of the paragraph, so it finds the paragraph again after a font or size change. Tap it: drawer with the paragraph marked and the text before and after, Unlink, Open in book. Open in book saves the note and opens the reader on top of it, so Back returns to the note.
- Book reader, Note on a paragraph: "Add to note" sheet. New note (as before, with a highlight) or one of the five latest notes, which gets the chip added at the end and opens.
- Book reader marks: a rose dot at the end of every paragraph a note links to, with a number when several notes do. Tap it for "Notes on this paragraph"; tap a note to open it.
- Paragraph text for search and quotes leaves out footnote numbers.
- `sw.js` is now `v3-proto-34-notes4`.

Tested in Chromium: search "great burden" (14 paragraphs in two books), link from a result, verse link from "John 3:16", chip drawer, Open in book and Back to the note, the margin dot and its list, Add to note from the reader into an existing note. Earlier tests still pass.

Limits: page numbers are estimates, as in the reader. Search matches words, not meaning. Audio and video are not in the Library yet, so they are not searched.

# Notes step 5 (same branch): template builder

- Templates sheet: search field, then Pinned, My templates, and the built-in groups. Each row has a star to pin or unpin it (SOAP and Inductive start pinned). "Default" and "Mine" tags. "New template" at the end. ⋯ opens Manage templates.
- Tapping a template opens a preview of its parts first (hints shown in grey). Buttons: Duplicate (built-in) or Edit (mine), and Use template. Blank still applies at once.
- Builder page (New template / Edit template): name, Show for (Bible, Books, Both), and parts. Drag a part by its grip to reorder, or use the up and down buttons. Tap a part to edit its title, hint and number of list items, make it a sub-part, or remove it (Undo for 6 seconds). Add part offers: Heading with hint, Short field, Verse fill-in, Date fill-in, Bullet list, Numbered list, Checklist, Drawing, Divider. A Drawing part puts a "Tap to draw" space in the note.
- Duplicate turns a built-in template into editable parts. Save as template (in the note ⋯ menu) turns the note's headings, fields and lists into a new template.
- Manage templates: default template for new Bible notes and for new book notes (Blank and Reading reflection to start), My templates with Edit, Import (a .json file) and Share mine (share sheet or download), and a switch per template to show or hide it in the list.
- New notes now start with the default template, in its own block, so it can still be switched or removed.
- Stored on the phone: `meta/ntpls` (my templates) and `meta/ntplPrefs` (pins, hidden, defaults).
- `sw.js` is now `v3-proto-35-notes5`.

Tested in Chromium: duplicate Verse mapping, rename, edit a part, add a checklist, drag it to the top, save, use it in a note, set SOAP as the default and see it on a new note, reload and find the template and pins still there. Earlier tests updated for the preview step and passing.

# Study drawer step (same branch): verse and chapter level

- New `data/vix.json` (0.49 MB, about 0.1 MB compressed): every verse mapped to its people, places and events, built from the Theographic Bible Metadata files on GitHub (CC BY-SA 4.0). Also event sort keys and dates, and place types. Cached for offline use by `sw.js` (`v3-proto-36-study1`).
- Tabs, This verse: Words, Cross-refs, Commentary, Notes, People, Places, Events, Media, Library. Whole chapter: Outline, Notes, People, Places, Events, Background, Media.
- Tabs show counts. People, Places, Events and Media tabs with nothing in them are hidden. Notes always shows, so you can add one. The selected tab scrolls into view. Switching between This verse and Whole chapter keeps Notes, People, Places, Events or Media selected.
- Notes: a "New note on John 3:16" (or "on John 3") button; notes on the verse, on a range that includes it ("On a range with this verse"), and notes that link to it in their text. Chapter level groups them by verse.
- People: name, short Easton's description, verses (chapter level). God is left out, as in the rest of the app.
- Places: a small map that shows the places relative to each other (north arrow, scale, Jerusalem as a grey reference point when nearby), then the list with type and verses. It is not a real map with coastlines; the Atlas can replace it later.
- Events: timeline sorted by date. Chapter level also shows the event before and after in grey. Dates read "about AD 27". Tap an event to go to its first verse.
- Media: Listen (verse or chapter), media inside your notes on this verse or chapter, and a "From your Library" note for when the Library holds media.
- Tapping a person, place or event opens the link drawer. Back or close returns to the Study drawer.

Tested in Chromium on John 3: chapter Notes 2, People 5, Places 4, Events 2; verse 3:16 Notes 1, People 1, Events 1. Earlier tests pass.


## Word by word Greek and Hebrew (December 18, 2026)

- Compare, then pick "Greek and Hebrew" (listed as Orig) as the right version. The label shows Greek in the New Testament and Hebrew in the Old.
- A bar under the version names has three on/off chips: Transliteration, Meaning, Grammar. Each adds its own line under every word and works alone; the original word always shows. Default: Transliteration and Meaning on. All off gives plain flowing text. Transliteration reads "Translit." when the bar is 355px or narrower. Saved on the phone (`localStorage` key `verbo-ilx`, `{t,m,g}`); older `{l,s}` values are converted.
- Phone layout: English verse first, Greek under it at full width. Words wrap like a sentence. A container rule puts them side by side when the reading area is 620px or wider. The v3 frame is capped near 540px, so that layout does not show yet.
- Hebrew runs right to left. Cantillation marks are removed; vowel points stay.
- Tap a word: it is marked and the Words panel opens with an "In John 10:1" card (form, transliteration, meaning, full grammar), then the dictionary entry from the offline lexicon.
- Tap the English verse: the usual verse tools open.
- Data: `data/ilx/<book index>.json`, from the STEPBible interlinear (TAGNT and TAHOT, Tyndale House, CC BY 4.0), copied from main's `bible/ilx` chunks and split per book. 26 MB in all; John is 0.8 MB. A book downloads the first time it is opened and the service worker keeps it for offline use.
- Offline and not yet downloaded: a message says so, with Try again. It reloads by itself when the phone comes back online.
- Grammar tags: Greek from Robinson codes ("pres act ind 1s", "noun gsf"); Hebrew from OSHB codes ("qal perf 3ms", "conj + noun fs"). Full words in the Words panel.
- Tests: /home/claude/test t17 to t20.


## Reader top bar (December 19, 2026)

- Order: tabs (only when 2 or more passages are open; icon with the count), passage pill, version chip ("BSB ⌄", outlined), view icon, Aa, Study.
- The view icon shows the current layout: one page (Single), two pages side by side (Compare), two stacked (Split). It opens the existing layout menu with names and hints.
- In Compare the version chip is hidden; the Compare row below holds both versions and the swap.
- Study uses a new icon (book with a magnifying glass, symbol `i-study`). The open book read as Library.
- Hide on scroll: the existing `data-bars-off` rule (bottom bar) now also slides the top bar up and moves the reading area to the top. Single view only; turned off when the layout changes or you leave Read. Reduced motion: no animation.
- Narrow bars (345px or less): the small arrows in the passage pill and version chip are hidden so the passage name fits.
- Screen reader labels: "2 passages open. Switch passage", "Bible version, Berean Standard Bible. Change", "View: Single. Change".
- Test: /home/claude/test/t24.py.


## Split view lower pane (December 19, 2026)

- Header looks like a drawer: rounded top, shadow, grab handle, title 17px with a 13px line under it, "Linked" as a tinted on/off chip, close. The ↕ button is gone.
- Drag the handle or header: the pane follows the finger and snaps to 1/3, 1/2 or 2/3 of the reading area (state `spFrac`). A short vibration on snap where the phone supports it.
- Tap the handle: steps 1/3 → 1/2 → 2/3. Screen reader label says the current size.
- Drag below about 1/5: tucks into a slim bar ("Matthew Henry · Verse 1 · Tap or drag up to open"). Tap or drag up to reopen. Drag down from the tucked bar to close Split view (state `spTuck`).
- A click right after a drag is ignored, so dragging over the title or Linked does not open them.
- Commentary blocks no longer have the border line on the left.
- Test: /home/claude/test/t27.py.

## Study tools (December 19, 2026)

Built from the approved mockups (parallels, concordance, charts, topics, global search).

- Parallels. The reader shows "Parallels: Mark 6 · Luke 9 ..." under a Gospel chapter title and "Also in Mark 6:30–44 ..." at the verse where a shared event starts. Tapping a reference opens it in the Split view lower pane (spRes `par:Book|c1|v1|c2|v2`, link off). The Study drawer has a chapter tab Parallels, hidden when a chapter has none. Data: `data/harmony.json`, 121 Gospel events from Theographic (CC BY-SA 4.0). Gap: Theographic links fewer Gospels to some events than printed harmonies do. For example, John 6 is not tied to the feeding of the five thousand.
- Concordance. Library, Concordance. English tab: A–Z index of KJV words with verse counts in braces. Word entry: every verse with the word marked, a Strong's chip per verse, and filter chips by original word. Words used in more than 2,500 verses are listed with a count only. Hebrew and Greek tabs: browse by Strong's number or A–Z, search by number, word or meaning. Dictionary entry: meaning, "How the KJV translates it", every use. The Words drawer has "Every use in the Bible". Data built by `/home/claude/build/conc.py` from data/kjv and data/ilx. Gap: the Strong's number for each English word is matched by the app from STEPBible glosses, so some are wrong or missing ("No match" chip).
- Topics. Nave's Topical Bible (public domain), data from BradyStephenson/bible-data (CC BY 4.0), built by `/home/claude/build/naves.py`. 5,319 topics. Library, Topics: search, recent topics, A–Z. Topic page: collapsible subtopics with verse text, "See" links to other topics. Study drawer: Topics tab at verse and chapter level. Gap: topic links inside notes are not built yet.
- Study charts. Library, Study charts: Harmony of the Gospels (filter 2 or more, all four, all), Compare accounts page (Read, or read with another Gospel below in Split view), Money and weights converter in days' wages and grams. Gap: coin words in the Bible text are not tappable yet.
- Global search. Search tab: grouped sections (Bible, Words, People and places, Topics, My notes, Commentary, In your books, catalog), Search in chips with counts, See all. Every word must match; "quotes" find an exact phrase. References like "jn 3 16" show Go to. If nothing matches, the app tries the closest KJV word or name ("Showing results for Nicodemus"). History: pin, remove, clear all (pins stay), kept in localStorage `verbo-search` on the phone. Banner while Bible books are still downloading or when offline. Try again when Words or Topics data fail to load.
- Offline: harmony, concordance index and topics index are cached on install. Other files are cached when first opened.

## Search round 2 (December 19, 2026)
- Autofocus: `goTab('search')` calls `xFocusSearch()`. The X button calls `xRefocus()` and ignores pointer down so the keyboard stays up.
- `xRefRes(ref, q)`: for a verse or chapter reference, groups for section, parallels, notes, people and places, original words, topics, commentary, your books.
- Headings: `data/heads.json` from the BSB USFM (public domain), built by `build/heads.py`.
- Strong's: `^[gh]?\d{1,4}[a-z]?$` opens the dictionary entry.
- Word forms: `data/conc/f/<letter>.json`, key is the STEPBible transliteration, built by `build/forms.py`.
- Menus and tools: `xTools()` list, each with name, where, keywords and a go function. Add new screens here.
- People, places, events: name match first, then definition text match.
- Known gaps: spelling suggestion can still be loose; profile screen redesign is only a mockup.

## Audit fixes, more non-UI (December 19, 2026)
- Word, text and Markdown files become readable books (`convertDocx`, `convertText`, `xBuildWork`). Markdown and Word headings split sections; plain text splits about every 6000 characters. Not read yet: Word tables, images and footnotes.
- O4: About reads the version from `sw.js`.
- O8: Greek and Hebrew letters search the lexicon (accents and vowel points ignored).
- O12: a verse with no original-language words says so.
- O14: voice note file type follows what the recorder produced.
- Not done: O5 (404 for `{{ }}` image placeholders, needs a template engine change), PDF text reading, splitting the 1.8 MB file.

## Profiles and map (December 19, 2026)
- Data built by `build/prof.py` from Theographic Bible Metadata (CC BY-SA 4.0). `data/prof.json` lists people (`p`), places (`pl`) and events (`ev`) in the same order as `data/fact.json`. Fields: also called, birth and death year, birth and death place, father, mother, partners, siblings, half siblings, children, events, groups, key verses (from Easton's references), and all verses (`v`, delta-encoded global verse numbers, decode with `undelta` and `cvRef`).
- `data/sum/<letter>.json`: Theographic's AI-written summaries (draft status). Shown with a "Made with AI" label and their sources. Summaries that failed Theographic's own citation check are left out.
- Profile page: `pgVals(top)`. Ids `fp<n>`, `fl<n>`, `fe<n>`. Older ids keep the old page (`pfOld`).
- Map: `build/basemap.py` makes `data/map/base.json` from Natural Earth (public domain): land, lakes, rivers, clipped to the Bible lands, finer around Israel. Modern reservoirs and canals are left out. `mapSvg(op)` draws the ancient style; places come from `data/fact.json` coordinates (OpenBible.info and Theographic). Region labels are not drawn, since their names change by era.
- Map page `map`: drag to pan, pinch or wheel to zoom, tap a place to select it. Tools: Distance rings (Sabbath walk 1.1 km, 1 hour 4.5 km, a day's journey 30 km) and Measure (straight line). Units: km first, miles first when the phone language is en-US or en-GB.
- Not done: ancient roads, hill shading, event pins on the full map, Today layer inside the app (the Google Maps button opens the spot instead).
- Bug fixes: Offline Save counts a book only after it is downloaded and in the cache (`DL.ok`, `dlScan`), retries failures, and stops with a message when offline. New note moves the cursor into the note body.

## Map roads, names, hills and event pins (December 19, 2026)
- `build/anc.py` makes `data/map/anc.json` from the Ancient World Mapping Center geodata (ODC Open Database License, from the Barrington Atlas): Roman-period roads (major and minor) and region, mountain and plain names along their atlas lines, with date ranges.
- Era switch on the map: Time of Jesus shows Roman roads and names dated to that time (or undated). Old Testament hides the roads and shows only names dated before 330 BC, which are few in this data. Profiles open the map in the era of the person, event or place.
- Mountain names get hill marks along their line. Places with events get a red pin with the count; the map sheet lists the first four events.
- Limits: road routes are approximate; the Dead Sea and coasts are today's outlines (Natural Earth).

## Harmony and Concordance index (December 19, 2026)
- `build/harmony.py` rebuilds `data/harmony.json` from Theographic events. The old file lost verses (John 6:1-14 and Luke 9:16-17 were missing from the Feeding of the 5,000). Each event now has every range per Gospel (`r`), the first-to-last span (`s`, still used by Parallels), a group (`t`: miracle, parable, teaching, encounter, journey, event), a period (`ph`) and places (`p`). Order uses full dates where the data has them.
- Groups come from event titles; each event is in one group.
- Harmony page: search filters by words, or by reference when the text is a reference (John 6). Links open the passage with a Back button to the Harmony (`pageGo`). Profile verse links now come back to the profile the same way.
- Concordance: the A–Z grid is replaced by a right-edge index (`ccAzMount`). Hebrew and Greek by number show range starts (1, 501, 1001...). Letter view shows the whole letter (up to 3,000 English words, 1,500 Hebrew or Greek) and a Next button.

- Topics uses the same right-edge index as the Concordance (`ccAzMount` takes a setter; `.azpage`). The letter grid is gone. Whole letter shows (up to 3,000), with Next.

## UI round 1 (December 19, 2026)
- Applied from branch `ui-proposals` (spec in `docs/ui-proposals/README.md` there), merged on top of PR 88 to 90. Where PR 88 to 90 already fixed an item (Home date and greeting, Continue reading, missing-verse note, "John has 21 chapters"), their version was kept.
- Added: welcome card remembered (`verbo-welcomed`), Calendar date (`calToday`), Continue card `#B42D4E` at full white, verse bar hides Memorize and Copy under 375 px, long note titles wrap, one rounded search focus ring (`.srchbox`), template pickers at 16 px, "NT coins" and "OT weights", verse step in Go to passage (`pVerseStep`), "Save all books for offline" in the offline search banner, search tip apostrophes fixed.

## Search round 3 (December 19, 2026)
- Suggestions while typing: after 2 letters a list drops under the box. Order: the top person, place or event, a topic, the other names, one section heading, then See all results. Tapping a name opens its profile. Enter, the background, the X or See all closes it (`xSearchMore`, state `gsSug`).
- Best match card: shows only for an exact full name, or an alias that one person has, so "john" shows no card. Facts: Lived or When, In the Bible. Buttons: Open profile, Family with count, Map (birth place for people, place itself for places). People and places then moves to the top and leaves out that name.
- Greek spellings in the KJV New Testament (Elias, Esaias, Eliseus, Jeremias, Osee, Noe, Sara, Agar, Rachab, Booz, Ozias, Ezekias, Josias, Achaz, Manasses, Roboam, Gedeon, Jephthae, Melchisedec, Thara, Phares, Esrom, Naasson, Messias): a "Did you mean" card with the KJV count from `data/conc/en-index.json`, Search, profile and every use in the KJV.
- Empty screen: Pick up where you left off (reader book and chapter), Recent, From <chapter> (top people and places from `data/vix.json` and the chapter's section headings), Try. The long help text is gone.
- Bible results (Bible chip): Best match or Bible order, book groups Law, History, Poetry, Prophets, Gospels, Acts, Paul's letters, Other letters, Revelation with counts; "Whole phrase first" when the phrase leads. Highlight marks only word starts, and only the whole phrase when a verse has it. The testament chips were replaced by the book groups.
- The browser's own clear button in the search box is hidden, so there is one X.
- Proper case: `.lbl`, `.hmph`, `.hmg b` and `.ntpl-hn` no longer use uppercase.
- Known: test t7 (note editor undo toast) also fails on the version before this change.
