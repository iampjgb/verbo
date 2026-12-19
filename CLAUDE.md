# Read this before changing v3

v3 holds work from more than one Claude session. Keep it intact.

## Rules

1. Start from the latest `v3` on GitHub. Pull it before any change. Never push an older copy over it, and never force-push `v3`.
2. If you build v3 from a prototype file (for example `Prototype.dc.html`), first carry everything below into that file. Then build. A build from an older prototype file deletes these features.
3. Before you push, check that all of the items in "Must still work" are still in `index.html` and `sw.js`. The quick check below does this.
4. A full copy of v3 as of December 18, 2026 is on the branch `v3-backup-20261218`. Use it to restore anything that goes missing.

## Must still work (added December 18, 2026)

Details are in `NOTES-STEP1.md`. The UI guide is on the `docs/ui-guide` branch.

- Note editor: rich text, tool bar, Aa panel, undo and redo, ⋯ menu (`ned*` methods, `.ned` styles).
- Templates in removable blocks, 19 built-in templates, template builder, Manage templates (`nedTpls`, `ntb*`, pages `ntplEdit` and `ntplMng`).
- Verse links, people, places and events linking, "Which John?" picker (`nedRefSync`, `nedEntLink`, `nedPick*`).
- Recently deleted (page `ntrash`).
- Photos, video, voice notes, files and drawing in notes (IndexedDB `verbo-lib` version 2, store `files`).
- Links to book paragraphs, "Add a link" search, book chips, reader marks (`nedLink*`, `nedBk*`, `.ur-nmark`).
- Study drawer at verse and chapter level: Notes, People, Places, Events, Media tabs (`stVix`, `stNotesFor`).
- Data files: `data/fact.json`, `data/vix.json`, both listed in `sw.js`.
- Reader top bar (added December 19, 2026): tabs button only when 2+ passages are open, passage pill, version chip (hidden in Compare, which has its own version row), view icon that shows the current layout, Aa, Study. Top and bottom bars slide away while reading in Single view (`.rtop`, `.rver`, `.rtabs`, `data-bars-off`).
- Split view lower pane (added December 19, 2026): drawer-style header with a grab handle, drag to resize with snaps at one third, half and two thirds, tap the handle to step sizes, drag down to tuck it into a slim bar, drag down again to close. No border line beside commentary blocks (`spBarMount`, `spCycle`, `.spbar`, `.sptuck`).
- Word by word Greek and Hebrew in Compare (added December 18, 2026): three on/off chips Transliteration, Meaning, Grammar (first two on by default), tap a word for the Words panel (`ilxNeed`, `ilBuild`, `ilWord`, `.ilbar`). Data: `data/ilx/0.json` to `data/ilx/65.json`, one file per book, STEPBible CC BY 4.0.

- Profiles and map (added December 19, 2026). Details in `NOTES-STEP1.md`. Person, place and event pages: header facts, tabs with counts (About, Family, Life, Events, People, Places, Verses, Topics), AI summary labeled "Made with AI", Easton entry, key verses (`pgVals`, page `profile` with ids `fp`, `fl`, `fe`). Ancient-style offline map in place pages and a full Map page with pan, pinch, distance rings, straight-line measure, km and miles, Google Maps link (`mapSvg`, `mapVals`, `mapWire`, page `map`). Data: `data/prof.json`, `data/sum/*.json` (25 files), `data/map/base.json`, `data/map/anc.json` (Roman roads and ancient names, era switch Time of Jesus or Old Testament, event pins). Offline page counts a book as saved only when it is in the offline copy (`dlScan`).
- Search round 2 (added December 19, 2026). Details in `NOTES-STEP1.md`. Search box autofocuses on the Search tab and stays focused after the X (`xFocusSearch`, `xRefocus`). A verse or chapter reference shows every resource for it (`xRefRes`). Section headings for the whole Bible (`data/heads.json`, BSB, public domain). Strong's numbers (G4336, H6419, 5055). Greek and Hebrew word forms such as tetelestai (`data/conc/f/*.json`, STEPBible CC BY 4.0). Menus and tools, including dark mode, are searchable (`xTools`, `xToolHits`). People, places and events are searched by name and by definition text.
- Study tools (added December 19, 2026). Details in `NOTES-STEP1.md`.
  - Parallels: chapter line under the title, "Also in" lines in the text, Study chapter tab Parallels, a parallel opens in the Split view lower pane (`xParVerses`, `xParPane`, `parOpen`, spRes `par:`). Data: `data/harmony.json`.
  - Concordance: Library, Concordance with English, Hebrew and Greek tabs, word entry with Strong's chips, dictionary entry with "How the KJV translates it" and every use, "Every use in the Bible" in the Words drawer (pages `conc`, `concW`, `concS`). Data: `data/conc/` (vmap.json, en-index.json, en/*.json, s/*.json).
  - Topics from Nave's: Library, Topics, topic pages, Topics tab in the Study drawer at verse and chapter level (pages `topics`, `topic`, `xStTop`). Data: `data/topics/` (index.json, letter files, v/0.json to v/65.json).
  - Study charts: Harmony of the Gospels, compare accounts, Money and weights converter (pages `charts`, `harmony`, `harmEv`, `money`). Harmony (December 19, 2026): timeline by period, groups with counts (Timeline, Miracles, Parables, Teachings, Encounters, Journeys, In all four), search by words or reference, plain reference links that come back to the list (`hmSecs`, `harmQ`). Data rebuilt by `build/harmony.py` with every verse range (`r`).
  - Concordance and Topics side index (December 19, 2026): A–Z strip on the right, tap or slide, letter bubble, pinned letter header, Next letter (`ccAzMount`, `.ccaz`, `tpAzSet`).
  - Global search: grouped results, Search in chips, history with pin, remove and clear all, spelling help, exact phrases in quotes, missing download banner, Try again (`xSearch`, `xHist`, localStorage `verbo-search`).

- Search round 3 (added December 19, 2026). Details in `NOTES-STEP1.md`. Suggestions list while typing (`xSearchMore`, `.gsug`, state `gsSug`), Best match card for an exact person, place or event name (`gsBest`), Greek spellings such as Elias for Elijah (`gsAka`), empty screen with recent searches and ideas from the chapter (`xSearchFrom`; the Pick up where you left off banner was removed from Search on December 19, 2026 at the owner's request), Bible results with Best match or Bible order and book groups (`gsRanges`, `sSort`, `sRange`), only word starts and whole phrases highlighted (`xSegs`). No uppercase labels anywhere: `.lbl` and the other labels use proper case.

- Study drawer, Search and reading round (added December 19, 2026, PR "Study drawer, media, Search and reading fixes").
  - Study drawer: Words for every verse from `data/ilx`, Cross-refs for every verse (`data/xref/0.json` to `65.json`, OpenBible.info CC BY, built by `build/xref.py`), outlines for every chapter from `data/heads.json`, empty tabs hidden.
  - One reference reader for Search and Go to passage (`readRefs`, `refBook`, `refLabel`): Jn3.16, ranges, lists, Roman numerals, old names, misspellings, a reason when a reference can't be read. Go to passage opens a chapter at verse 1 with no verse step; a chapter opened without a verse starts at its top (`_chTop`). Chapter buttons use short names on one line (`bookShort`, `.chnav`).
  - Search: one chip per kind of match with counts, Bible content first then your own (Notes, Highlights, Bookmarks, Media) after a divider (`gsScopes`, `.gsdiv`); every Bible version (`SVERS`, `gsVers`, `sVer`); Greek and Hebrew in any form (`xGFold`, `data/conc/g/*.json` built by `build/scr.py`); a person and their Nave's topic share one row, same-named people get a tag (`xPersonTopic`, `xPersonTag`, `xTopicPerson`).
  - Ang Dating Biblia (1905, public domain) in full: `data/adb/0.json` to `65.json`, built by `build/adb.py`, loaded like BSB and KJV by `need()`.
  - Recent searches: saved on Enter or when a result opens, a longer search replaces its start, last 8 with Show all, swipe left to remove and right to pin, Edit for the same with buttons, a tag of what was opened (`xHistAdd`, `xHistTag`, `xHistGo`, `xRecSwipe`). The Topics screen keeps no Recent row.
  - Topic page: header with counts, person intro with Profile and Family tree, Find in topic, section chips for a person's topic, compact rows with Nave's wording kept (`tpGroups`, `tpSecs`).
  - Word by word: darker original-language line, gray transliteration, wider gaps, Side by side switch remembered in `verbo-ilx` (`ilSide`, `.ilv.side`).
  - Notes: closing a note while recording keeps the voice note and stops the microphone (`_nedRecThen`); files removed from a note are deleted when it closes (`_nedNew`, `nedGcLater`).

- One Word study sheet (added December 19, 2026). Tapping a word, in word by word or in the Study drawer, opens one sheet with tabs: This verse (the form here in plain words from its grammar code, `wsRows`, code one tap away), Meaning, Stats (uses, verses, books, verses per book, KJV words from `data/conc/s`), Every use (by book, find a book or verse, a verse opens inside the sheet) and Related (where it comes from, other senses of the number, entries that mention it). The exact sense is kept (`wsId`). Back, in the sheet or the phone's own, steps back inside the sheet before closing it, and from the Study drawer returns to it.
- Word study, Aramaic and side by side round (added December 19, 2026).
  - Word study opens every Greek, Hebrew and Aramaic Strong's number. An entry missing from the built-in list is built from `data/lex/G.json` or `H.json` (`lexAdopt`), after `lexLoad` finishes (`LEX.done`, `LEX.cbs`). The exact sense that was tapped is kept (`lexK`, `lexAdopt(k, true)`), so different people with one number (Abijah, H0029) open their own entry. The page names the language and the right source (`lxLangLbl`, `lxCredit`), lists the senses (`lxSenses`) and hides an empty KJV line.
  - Aramaic: grammar codes that start with A mark Aramaic words. The word-by-word view labels Aramaic verses (`ilAram`, `.iltag`), and the version button and credit say Aramaic or Hebrew and Aramaic for those chapters (`ilChLang`).
  - Side by side keeps transliteration, meaning and grammar on phones, in smaller type.
  - Opening a Search result in another version says so, with a way back (`toastAct`).
  - Swipe left or right turns the chapter with the page curl in every layout, single, compare, side by side and split (`initCurl`; the touched pane curls, and in split view both `.sptop` and `.spbot` curl together (`drawOne`, `g.more`); horizontal scrollers and bars are skipped, and the click after a turn is swallowed). With reduce motion, `chSwipeBind` changes the chapter without it.
  - Side by side with transliteration, meaning or grammar on (`.ilv.side.det`): English 40%, original 60%; Hebrew words sit in an even grid, two per row on phones, with labels wrapping under each word; Greek keeps its natural spacing.
  - Switching the version, the compare version, the layout, word by word, side by side or the word-by-word lines keeps the verse that was at the top (`vwTrack`, `vwKeep`, `vwApply`; a touch, wheel or key stops the restore). Opening a passage at a verse also lands on it in compare and split views. Compare rows carry `data-v`.

- Bible text and date fixes (added December 19, 2026).
  - Years from Theographic (`data/fact.json`, `data/prof.json`, `data/harmony.json`) are astronomical: 0 is 1 BC, -4003 is 4004 BC. Show them with `pgYear`, `pgSpan` or `stYear`, never as `-y` with BC.
  - 64 places in `data/bsb/` had words under the wrong verse number (Numbers, Joshua, 1 Chronicles, Ezra and others). `build/bsb_verses.py` checks a rebuilt `data/bsb` against the BSB USFM and must print `runs 0`.

- Search original words and dates (added December 19, 2026).
  - Greek and Hebrew words by their English-letter spelling: exact, loose (kh/ch/x, ph/f, tz/ts, w/v, y/u, double letters), words that start with it, one-letter typos, then by meaning (`xTrKey`, `xTrLoose`, `xTrIx`, `xOrigFind`, `xKUses`). Their own chip Original words (`R.ow`, `gs_ow`, `gs_owTop`); the English concordance chip is KJV words. A word used more than a person of the same name becomes the Best match card with Open word study and Every use (`gsBest.kind 'word'`, `xWordOpen`). Typeahead rows say what each one is (Hebrew word, Person, Place, Topic).
  - Years: 30 BC, 30BC, 30 B.C., BC 30, 30 BCE, AD 30, A.D. 30, 30 AD, 30 CE, c. 30 BC (`xDateQ`, astronomical year) show events and people of that time from `data/prof.json` under the Timeline chip (`xTimeline`, `R.tl`, `gs_tl`).
  - Home has no search button at the top; Search is the bottom tab.

- Matthew Henry on every chapter (added December 19, 2026). `data/mh/0.json` to `65.json`, Matthew Henry's Concise Commentary (public domain) from the CrossWire MHCC 2.0 module in the Ubuntu package sword-comm-mhcc, built by `build/mhcc.py` (per chapter: `o` outline, `s` sections [first verse, last verse, paragraphs]). `mhOf` reads it (John still from `data/embed.json`) for the Split view pane, the Study drawer Commentary tab (`mhV`) and the Library reader. The Strong's list shows every Greek and Hebrew word (`lexAllList`). No "prototype" wording in the app.

- Endless reading (added December 19, 2026). No previous or next chapter buttons. Each reader (`.rinf`: Single `.rscroll`, Compare `.scroll`, Split `.sptop`) shows the chapter before above the heading and the chapter after below it (`chPv`, `.chpv.pv`, `.chpv.nx`, headings carry `data-chh`), across books (`nbCh`). When scrolling stops, the chapter that fills the page becomes the open one and the page stays still (`infCheck`, `_infKeep`); a chapter opened any other way starts at its own heading (`chTopIn`, `_infUser`). Tabs are not added for chapters reached this way. Page turn copies drop `rinf` and `data-chh`.

- More commentaries (added December 19, 2026). `COMMS` lists Matthew Henry, Scofield Reference Notes 1917 (`data/scofield/0.json` to `65.json`) and Spurgeon's Treasury of David (`data/tdavid/1.json` to `150.json`, Psalms only), all public domain from CrossWire SWORD modules in Ubuntu packages, built by `build/swordcomm.py`. `commOf(id, book, ch)` reads them for the Split view pane (`spRes` `comm`, `comm:sco`, `comm:tdv`), the Study drawer Commentary tab and the Library readers (`sco`, `tdv`). Endless reading switches chapters only after the person scrolls (`_infUser`) and past the chapter heading.

- Works offline (added December 19, 2026). Fonts are kept in `fonts/` (Inter, Literata, Lora, Atkinson Hyperlegible, OFL, latin, latin-ext, greek subsets, `fonts/fonts.css`); no Google Fonts link. `sw.js` caches the app and fonts on install (`FILES`, `FONTS`), opens the app from the saved copy (`req.mode === 'navigate'`), never stores a redirected response (`plain`), and after activation saves `BOOKS` plus BSB, Matthew Henry, Scofield and cross-refs for all 66 books in the background (`WARM`, `warm()`; the page asks again with message `{type:'warm'}` 4 seconds after load). The manifest name is Verbo.

- Verse bar bookmark (added December 19, 2026): when the verse is bookmarked the button shows a red filled icon and the word Saved (`.vbbm`, `.vbbmt`); the verse bar and Study drawer bookmark buttons carry `aria-pressed` (`markPressed`). A selected verse has its fill only, no red line under it (`ring: 'none'`).

- Highlight colors and tags (added December 19, 2026): 13 colors in `HL_PAL` (Soft, Bold, Earth) with light and dark values in `HL` and bar dots in `HL_DOTD`. Colors can be named (`hlNames`) and up to 5 show in the verse bar (`hlFav`, `.vbdot`, Colors button opens sheet `hlpick`, `hpVals`). Tags: a named color is a tag (`c:color`), plain tags are `t:name` (`tagList`, `vtags`, `tgAll`, `tgOf`); the verse bar Tags button opens sheet `tags` (`tgVals`); Memorize moved under More. Notes tab: tag chips and Everything, Notes, Highlights, Bookmarks chips (`ntVals`, `.ntchips`, `.ntcard`); the old notes view shows when Notes and All are picked. Search matches tag names on highlights and bookmarks. All of it is saved in `verbo-read`.

- Hebrew book names and Hebrew spellings in Search (added December 19, 2026): `HEB_BK` lists the Hebrew names of the Old Testament books; `hebBook` reads them in `refBook`, and a name alone opens chapter 1 (`ref.heb`) with the Hebrew word under Or the Hebrew word (`gsAltL`). Original words also match after a joined prefix (be-, ve-, ha-, le-, ke-, mi-, she-) and by a vowel-free key (`HEB_SK`, `IX.sk`, how `prefix` and `sound`), and word forms in `data/conc/f` match by the same key within 2 letters.
- Ready offline sign (added December 19, 2026): the page asks the service worker to save the core files as soon as it is ready; `warm()` reports progress to open pages (`tell`, message `{type:'warm', done, total, end}`, a file the server doesn't have counts as done). Home shows a progress line (`offWire`, `.offnote`, `offShow`) and one toast when everything is saved (localStorage `verbo-offready`).

- Accessibility round (added December 19, 2026): the passage and version buttons' names start with what they show (`.rpass`, `verAria`); Library rows read title then sub (`ariaTail`, `.vhid`); section headings in the reader are h2; the app has `role="main"`; the Study drawer verse scrolls only when opened (`sOvf`); red letters on a highlighted verse use `--redhl` (light `#8A1D38`, dark `#FFB0BE`), at least 4.5 to 1 on every highlight; light gold highlight is `#FEF4CC`; underline highlight in dark uses `--uhl`. An axe scan of 19 screens in light and dark finds nothing.

## Updates and What's new (added December 19, 2026)

- Every time `VERSION` in `sw.js` changes, add an entry at the top of `whatsnew.json`: `v` (the new VERSION), `date`, `title` and `items`, in plain words for the person using the app. About and sources shows the newest three under Updates, and the update bar shows the newest title.
- The update bar (`updBar`, `.updbar`) sits at z-index 88, above pages (40) and drawers (60 to 81), and below the toast (90). Keep it above them, or Update can't be tapped from About and sources or with a drawer open.
- Study drawer (December 19, 2026): opens at 88%, lowest drag stop 50% (`initSheets`, `P*0.5`), colors stay. Its tabs sit in `.tbw` with a fade and ‹ › arrows on the side that has more tabs, and the selected tab is kept in view (`tbSync`, `tbStep`).
- Study drawer verse (December 19, 2026): up to 5 lines (`sClamp` 5) in Literata, Read more only when cut (`data-cut`), and a smaller This verse or Whole chapter switch (`.seg.sm`).
- Word study sheet (December 19, 2026): one height on every tab, 88% open and 50% when lowered (`lkH`, `L2.half`); its tabs sit in `.tbw.wsw` with the same fade and arrows (`wsTbLeft`, `wsTbRight`).
- Cross-ref and event drawer (December 19, 2026): a cross-ref or event in the Study drawer opens the lookup sheet's verse view over it (`xrOpen`, `xrStep`, item `xr`), at the same 88% / 50% height as the other drawers (`lkH`), with ‹ › through the list, an Open chapter button pinned at the bottom (`.lkpin`) that keeps a way back (`xBack`), and Back or the phone's back to the same Study tab and scroll (`ret:'study'`, `hardBack`).
- The running version comes from the service worker (`verGet`, message `{type:'version'}`); `sw.js` fetches `whatsnew.json` and itself from the network first.

## Quick check

Run in the v3 folder. Every line must print 1 or more.

```
for k in redhl sOvf rpass HEB_BK hebBook HEB_SK offWire offnote gsAltL HL_PAL hlFav tgOf tgVals ntVals hpVals vbbm markPressed commOf COMMS chPv nbCh infCheck chTopIn mhOf lexAllList xTrKey xOrigFind xDateQ xTimeline xWordOpen xrOpen xrStep lkH wsTbLeft tbSync tbStep verGet wnLoad updBar vwKeep wsRows wsId lxCredit ilAram ilChLang chSwipeBind readRefs refBook bookShort xGFold xPersonTag xHistTag tpGroups ilSide nedMount nedTpls ntbSave nedEntLink nedPickOpen ntrash nedAddFiles nedDrawSave nedLinkOpen nedBkOpen stVix stNotesFor ilxNeed ilBuild ilWord rver rtabs i-study spBarMount spCycle sptuck xParVerses xParPane parOpen xStTop xSearch xHist onConcW onConcS onHarmEv onMoney lkEvery xFocusSearch xRefRes xTools xToolHits xRefocus pgVals mapSvg mapVals mapWire dlScan hmSecs ccAzMount tpAzSet xSearchMore xSearchFrom gsRanges gsAka; do printf "%s " $k; grep -c "$k" index.html; done
grep -c "whatsnew.json" sw.js; grep -c "fonts/fonts.css" sw.js; grep -c "warm()" sw.js; grep -c "data/vix.json" sw.js; grep -c "data/fact.json" sw.js; ls data/ilx | wc -l   # must print 66
ls data/conc/f | wc -l; ls data/xref | wc -l; ls data/adb | wc -l; ls data/conc/g | wc -l; grep -c "data/heads.json" sw.js; grep -c "data/prof.json" sw.js; grep -c "data/map/base.json" sw.js; grep -c "data/map/anc.json" sw.js; ls data/sum | wc -l; ls data/mh | wc -l; ls data/scofield | wc -l; ls data/tdavid | wc -l; ls data/topics/v | wc -l; ls data/conc/en | wc -l; grep -c "data/harmony.json" sw.js   # 66, 66, 66, 46, 25 or more, 1
```
