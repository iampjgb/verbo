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

- Study tools (added December 19, 2026). Details in `NOTES-STEP1.md`.
  - Parallels: chapter line under the title, "Also in" lines in the text, Study chapter tab Parallels, a parallel opens in the Split view lower pane (`xParVerses`, `xParPane`, `parOpen`, spRes `par:`). Data: `data/harmony.json`.
  - Concordance: Library, Concordance with English, Hebrew and Greek tabs, word entry with Strong's chips, dictionary entry with "How the KJV translates it" and every use, "Every use in the Bible" in the Words drawer (pages `conc`, `concW`, `concS`). Data: `data/conc/` (vmap.json, en-index.json, en/*.json, s/*.json).
  - Topics from Nave's: Library, Topics, topic pages, Topics tab in the Study drawer at verse and chapter level (pages `topics`, `topic`, `xStTop`). Data: `data/topics/` (index.json, letter files, v/0.json to v/65.json).
  - Study charts: Harmony of the Gospels, compare accounts, Money and weights converter (pages `charts`, `harmony`, `harmEv`, `money`).
  - Global search: grouped results, Search in chips, history with pin, remove and clear all, spelling help, exact phrases in quotes, missing download banner, Try again (`xSearch`, `xHist`, localStorage `verbo-search`).

## Quick check

Run in the v3 folder. Every line must print 1 or more.

```
for k in nedMount nedTpls ntbSave nedEntLink nedPickOpen ntrash nedAddFiles nedDrawSave nedLinkOpen nedBkOpen stVix stNotesFor ilxNeed ilBuild ilWord rver rtabs i-study spBarMount spCycle sptuck xParVerses xParPane parOpen xStTop xSearch xHist onConcW onConcS onHarmEv onMoney lkEvery; do printf "%s " $k; grep -c "$k" index.html; done
grep -c "data/vix.json" sw.js; grep -c "data/fact.json" sw.js; ls data/ilx | wc -l   # must print 66
ls data/topics/v | wc -l; ls data/conc/en | wc -l; grep -c "data/harmony.json" sw.js   # 66, 25 or more, 1
```
