# Verbo fact check

This report checks the facts and data in the Verbo app. It covers the Bible text, the Greek and Hebrew interlinear, the lexicon, the Study drawer (people, places, events and dates), family links, the library books and the facts the app states about its sources. It does not judge theology. Where scholars disagree, it says so and does not pick a side.

Nothing in the app was changed. This branch adds this report and one line to the publish workflow that keeps the report off the public site.

## What was checked

- **App commit:** `806f6a8` on `v3` (2026-12-19 00:49 +08:00, "Split view: drawer-style pane...").
- **Later commits:** `v3` moved to `e1b55fd` while this ran. That commit only adds files (concordance, Nave's topics, parallels, harmony, money charts) and edits `index.html`. None of the data files checked at `806f6a8` changed, and the date code in finding H3 is the same.
- **Fixes at `b5f5311`:** see "Fixed at b5f5311" below for what changed on `v3` after this report.
- **Recheck at `54ca5da`** (2026-12-19 16:02 +08:00, "Merge PR 93: Word study..."): every finding below was checked again, and the data added since `e1b55fd` was checked too. See "Recheck at 54ca5da" for what is fixed and what is new. Counts in "Counts by area" are from the first two passes.
- **Second pass at `e1b55fd`:** the new Nave's topics (`data/topics/`), concordance (`data/conc/`), Gospel harmony and parallels (`data/harmony.json`) and money and weights table were checked against their sources. Findings H4, M9 to M11 and L12 come from this pass.
- **Rating:** each finding is rated **correct**, **wrong**, **unsupported** (no source given or the source could not be found) or **disputed** (sources or scholars differ).
- **Severity:** high means a reader sees wrong Bible text or a wrong fact. Medium means a wrong label, a missing credit or a data flaw a reader can meet. Low means cosmetic or rare.

### Sources compared

| Area | Source | Version |
|---|---|---|
| BSB text | HelloAOLab/bible-api, `bible/bsb` USFM | `fd5acbb` (2026-12-16) |
| BSB, earlier revisions | usfm-bible/examples.bsb; BrianMacIntosh/bsb-wikidata | `48a9feb` (2025-08-04); `d101439` (2026-11-26) |
| KJV text | thiagobodruk/bible `json/en_kjv.json` | current |
| Interlinear and lexicon | STEPBible/STEPBible-Data (TAHOT, TAGNT, TBESG, TBESH) | `5de0a47` (2026-11-02) |
| People, places, events, verse tags, family links | robertrouse/theographic-bible-metadata CSV and `data-quality/issues.yaml` | `4886c5a` (2026-11-28) |
| Pilgrim's Progress | standardebooks/john-bunyan_the-pilgrims-progress | `f004dee` (2026-12-07) |
| Tagalog licences | YouVersion page for Biblica Open Ang Salita ng Diyos (version 1264); Bible Gateway page for ADB1905 | read 2026-12-19 |
| Nave's topics | BradyStephenson/bible-data `NavesTopicalDictionary.csv` (CC BY 4.0) | `720a8da` (2026-10-03) |
| Gospel harmony | Theographic `Events.csv` (same version as above) | `4886c5a` |
| Cross-references, Ang Dating Biblia (recheck) | scrollmapper/bible_databases `sources/extras/cross_references.txt` (OpenBible.info, CC BY) and `sources/tl/TagAngBiblia` | `59b18c5` (2026-10-24) |
| Strong's dictionary entries (recheck) | openscriptures/strongs `strongs-greek-dictionary.js` | `0acd2f2` |
| Genealogies | The Bible text itself (Gen 5, 10, 11; Ruth 4; 1 Chr 1 to 9; Ezra 3; Hag 1; Matt 1; Luke 3) | BSB and KJV above |

bereanbible.com, openbible.com, ebible.org and gutenberg.org could not be reached from the checking environment, so they were not used.

## Fixed at b5f5311

On Zee's request, the open findings were fixed on `v3` in PR #94 (verse numbers and BC dates) and PR #96 (the rest). `v3` is at `b5f5311` after both. The checks were run again on the result.

| Finding | Status at `b5f5311` |
|---|---|
| H2 Text under the wrong verse number | **Fixed** in #94. `build/bsb_verses.py` prints `runs 0`. |
| H3 BC dates one year late | **Fixed** in #94, on person pages, the Study drawer and the harmony. Creation shows 4004 BC and the birth of Jesus 4 BC. |
| M4 ASD licence | **Fixed.** The ASD now shows "Biblica Open 2025, CC BY-SA 4.0". |
| M5 Descriptions | **Fixed** where the data was wrong: 43 descriptions with joined references read "Exodus 2:1, 4" again, and Alexander (relative of Annas), Isaac and Simon Peter now show their own Easton entries. Other differences from Theographic's text are the app's own shortening and are left as they are. |
| M6 Inherited Theographic errors | **Partly fixed**, using the fixes Theographic's own issue list proposes. Deuel is a person of his own and Eliasaph's father (DQ-0103). 39 verses tagged to a namesake are retagged (DQ-0099, DQ-0100). Canneh and Lud have their own map points (DQ-0086, DQ-0088). Left open, because Theographic marks them as needing research: Ehud's 62 years (DQ-0023), the Acts dates (DQ-0052), places with no known site (DQ-0092) and the regional points it keeps on purpose. |
| M7 Chronology not named | **Fixed.** The Study drawer, person pages, harmony and Settings say the years follow Floyd Nolen Jones's chronology, which builds on Ussher's, and that many scholars date these events differently. |
| M8 Bibliography missing | **Fixed** by saying so. The two drafts now say their bibliography and source list are not included in the app yet. |
| M9 Song of Songs and Jude dropped | **Fixed.** 270 references restored. |
| M10 References in the wrong book | **Fixed.** Apple now links Song 7:8 and 8:5. Quotations and Allusions links Deuteronomy 10:20. |
| M11 "How the KJV translates it" | **Fixed** by saying so. The note now says how many uses were matched, for example "The app matched 78 of 116 uses to a KJV word". |
| M12 Family view shows disputed lines | **Fixed** by a note. People whose lines differ between passages (Heli and Mary, Joseph and Jacob, Cainan, Salah, Arphaxad, Zerubbabel, Shealtiel, Pedaiah, Jesse, David, Zeruiah, Abigail) show which passages say what and which one the tree follows. |
| L1 Stray spaces | **Fixed** in 311 verses, and "web.Then" in Judges 16:14. |
| L2 Other BSB revisions | **Left as is.** These 12 verses and 5 capital-letter differences match another BSB revision. |
| L3 Interlinear format | **Fixed.** Full grammar codes for 249 crasis words, and the parser now reads both words. 2,235 stray paragraph marks removed from Greek words. |
| L4 Lexicon differences | **Corrected in this report, no change needed.** The first check had the direction wrong. The app labels 117 entries Aramaic where STEP's lexicon labels them Hebrew or as names; 101 of them are used in the Aramaic chapters. The definition, lemma and gloss differences came from STEP rows that the first check matched loosely. |
| L5 Stale "Events" line | **Fixed.** Removed. |
| L6 Red letters | **Fixed** by saying so. The credit now says red letters are shown in John 3 only for now. |
| L7 Matthew Henry | **Partly fixed** earlier: labeled "Concise commentary". The lyteword source is still not confirmed. |
| L8 Confessions translator | **Fixed.** "Translated by E. B. Pusey." |
| L9 Verse lists cut short | **Partly fixed.** Events are full. Person pages list every verse. The people list inside `data/fact.json` still stops at 60 verses, with the full count kept. |
| L10 Lifespans | **Left as is.** These are disputed readings, not data errors. |
| L11 Easton | **Fixed.** The credit now says it is an older work and some views are dated. |
| L12 Topic references as text | **Fixed.** References left inside labels and "with" cross-references are linked. "See ..." lines keep theirs as text. |
| L13 Restored glosses | **Fixed, and corrected.** The verse tags were in 3 glosses, Matthew 15:6, 2 Corinthians 1:7 and 2 Thessalonians 1:8, not the 7 verses first named. Those 7 already matched. |
| L14 Word-form search | **Fixed.** The 67 form links include the restored verses. |
| L15 Wineskins event | **Fixed** by saying so in the harmony credit. |
| L16 Pronunciations | **Fixed.** The credit now says pronunciation guides are approximate and not from Strong's. |
| L17 Source of the AI summaries | **Open.** The source file could not be found, so only Zee or whoever added the file can name it. The summaries about Jethro and Eliasaph were corrected to match the Deuel fix. |

The app was not opened in a browser for this round; no browser was available in the checking environment. The JavaScript was syntax-checked and every changed data file was reread and compared again with its source.

## Recheck at 54ca5da

`v3` moved from `e1b55fd` to `54ca5da` (30 commits). One commit, `6b3c2e2`, fixed data named in this report. The same scripts were run again on the new data.

### Status of each finding

| Finding | Status at `54ca5da` |
|---|---|
| H1 Greek words lost in 10 verses | **Fixed.** All 10 verses now have their Greek, and the Strong's concordance counts include them. Two small leftovers: L13 and L14. |
| H2 Text under the wrong verse number | **Open.** The same 64 places. |
| H3 BC dates one year late | **Open, and now in more places.** The same rule is used on person pages (`pgYear`, `pgSpan`) and in the harmony timeline. Jesus' life shows as 3 BC to AD 30; Theographic's `-3` is 4 BC. The espousal of Mary shows as 5 BC; Theographic's `-5` is 6 BC. |
| H4 Gospel harmony cut short | **Fixed.** All 120 Theographic events in the harmony now have the same passages as Theographic. The Sermon on the Mount shows Matthew 5:1 to 7:29 and Luke 6:20-49. The feeding of the five thousand includes Luke 9:10-17 and John 6:1-14. One new event is not from Theographic (L15). |
| M1 Psalm titles merged into verse 1 | **Fixed.** All 116 titles are now headings above verse 1, and each matches the BSB word for word. The 22 Psalm 119 letters were added. |
| M2 Omitted verses shown blank | **Fixed.** The 16 verses now show "The BSB leaves this verse out, following the oldest manuscripts. Some later manuscripts include it." That matches the BSB's footnotes. |
| M3 Lexicon credit names Strong's | **Fixed.** Entries from STEP now credit STEP and Abbott-Smith. The 165 entries credited to Strong's match the openscriptures Strong's Greek text for lemma, meaning, KJV usage and root. |
| M4 ASD licence missing | **Open.** The ASD still shows "Tagalog · Biblica Open 2025" with no CC BY-SA 4.0. |
| M5 Merged references in descriptions | **Open.** People and place descriptions did not change. |
| M6 Inherited Theographic errors | **Open.** Now also shown in the family view (M12). |
| M7 Chronology not named | **Open.** The harmony now says "Dates are estimates", which helps, but no page names the chronology. |
| M8 Bibliography missing | **Open.** The Ephesians and Deuteronomy notes still cite a bibliography and a source list that are not in the app. |
| M9 Song of Songs and Jude dropped from topics | **Open.** `data/topics/` did not change. |
| M10 Topic references in the wrong book | **Open.** |
| M11 "How the KJV translates it" | **Open.** Still 42% of uses, and the note still says "close". |
| L1 to L4 | **Open.** Spacing, other BSB revisions, crasis codes and lexicon differences are unchanged. |
| L5 "Events are not in this prototype yet" | **Open.** The line is still in Settings, but the app now has event pages and a harmony. |
| L6 Red letters | **Open.** Still only John 3. The credit now says "CrossWire KJV module", which suggests full coverage. |
| L7 Matthew Henry edition | **Partly fixed.** The commentary is now labeled "Concise commentary". The lyteword source is still not confirmed. |
| L8 Confessions translator | **Open.** Pusey is still not named. |
| L9 Verse lists cut short | **Partly fixed.** All 501 event verse lists now match Theographic in full. People's lists still stop at 60 verses (41 people). |
| L10, L11, L12 | **Open.** Unchanged. |

### New data checked

- **Cross-references (`data/xref/`):** rebuilding with the app's own `build/xref.py` from OpenBible.info's list (scrollmapper copy, `59b18c5`) gives the same 66 files byte for byte. All 250,323 links point to real verses. The credit "OpenBible.info, CC BY, ranked by reader votes" is right. Correct.
- **Ang Dating Biblia (`data/adb/`):** rebuilding with `build/adb.py` from the scrollmapper TagAngBiblia file gives the same 66 files. It has all 31,102 verses with KJV numbering and no blank verses. The 1,037 verses the app shipped before are unchanged. "1905, public domain" matches the source's README. The text was not compared with a printed edition. Correct to its source.
- **Person, place and event profiles (`data/prof.json`):** birth and death years, birth and death places, other names, and father, mother, spouse, sibling, half-sibling and child links match Theographic for all 3,068 people. Correct to the source, with the inherited problems in M12.
- **AI summaries (`data/sum/`):** 4,840 summaries (3,063 people, 1,283 places, 494 events). All 11,606 verse references in them point to real verses. Ages and family details checked in a sample match the Bible. The app labels them "Made with AI" and asks readers to check the verses, which is good. See L17 on the source.
- **Aramaic labels:** the verses marked Aramaic are Ezra 4:8 to 6:18 and 7:12-26, Jeremiah 10:11, and Daniel 2:4 to 7:28 (2:4 marked as Hebrew, then Aramaic). That matches the standard division. Correct.
- **Word forms (`data/conc/f/`):** 67,313 of 67,380 form links match the interlinear. The rest is L14.
- **Map credits:** Natural Earth (public domain) and the Ancient World Mapping Center (Barrington Atlas, ODbL) are named correctly. The road lines and ancient names were not compared with the source data.

### New findings

**M12. The family view shows disputed links as fact.** Disputed.
- Where: person pages, Family tab and "Family tree" (`data/prof.json`), added since `e1b55fd`.
- What: the app now has the family view this report asked about. It uses Theographic's links as they are, with no note. So a reader sees Cainan as Salah's father, Pedaiah as Zerubbabel's only father, and Heli as Mary's father. Jesse's daughters Zeruiah and Abigail are missing, and Eliasaph's father Deuel is merged into Jethro. The genealogy section explains each one. A short note on these people, or "Some lines differ between passages", would keep readers from taking one reading as settled.

**L13. Seven restored Greek glosses start with a verse tag.** Wrong (cosmetic).
- Where: `data/ilx/`, first word of John 7:53, Romans 16:25, 16:26 and 16:27, Ephesians 1:10, Colossians 1:11 and 1 Timothy 6:21.
- What: the English gloss keeps STEP's alternate verse number, for example "{8.1} And" in John 7:53 and "{14.24} To Him" in Romans 16:25. It should read "And" and "To Him".

**L14. The word-form search misses the 10 restored verses.** Wrong (minor).
- Where: `data/conc/f/`.
- What: this index was not rebuilt after the H1 fix. 67 form and Strong's pairs lack one or two of the restored verses. For example, "dia" (G1223) lists 493 verses; the interlinear has 495.

**L15. One harmony event is not from Theographic.** Unsupported (minor).
- "Parable of the Wineskins" (Matthew 9:16-17, Mark 2:21-22, Luke 5:36-39) is not a Theographic event. The passages are the right parallels. The credit says the events come from Theographic, so this one needs its own source or a note.

**L16. The Strong's credit covers pronunciations that are not from Strong's.** Unsupported (minor).
- The credit says "Meanings, pronunciation and roots: Strong's Greek Dictionary". The pronunciation guides, such as "foh-NAY" for G5456, are not in the openscriptures Strong's text. The meanings and roots are.

**L17. The source of the AI summaries could not be found.** Unsupported.
- `NOTES-STEP1.md` says they are Theographic's AI-written summaries in draft status. They are not in the public Theographic repository at `4886c5a`, on any branch. The app labels them as AI and lists the dictionaries each one drew on. Naming where the file came from would let a reader trace it.

## Counts by area

| Area | Items checked | Correct | Wrong | Unsupported | Disputed |
|---|---|---|---|---|---|
| BSB text (`data/bsb/`) | 31,102 verses | 30,801 wording matches (307 of them with a stray space) | 64 places where text sits under the wrong verse number; 116 Psalm titles merged into verse 1 | 16 omitted verses shown as blank with no note | 17 verses that match another BSB revision or differ in capitals |
| KJV text (`data/kjv/`) | 31,102 verses | 31,102 | 0 | 0 | 0 |
| Interlinear (`data/ilx/`) | 31,099 verses, 442,373 words | Strong's numbers and English glosses 100%; transliteration 441,553 | About 115 words lost in 10 verses; 249 grammar codes cut short | 0 | Word choice for verses the BSB omits |
| Lexicon (`data/lex/`) | 21,020 entries | 9,529 Greek and 11,491 Hebrew match STEP | 1 Greek and 6 Hebrew definitions, 1 gloss, 118 Aramaic flags | 1,726 entries not in the STEP files checked | 0 |
| Study drawer (`data/fact.json`, `data/vix.json`) | 3,068 people, 1,296 places, 501 events, 31,102 verse tag rows | Names, genders, years, coordinates, event titles, dates, durations, and all 31,102 verse tag rows match Theographic | Every BC date shows one year late; 379 descriptions with merged references; inherited Theographic errors | Dates shown with no named chronology | Acts dates, Ehud, Job's age |
| Genealogy | Main lines from Adam to Jesus | Gen 5, Gen 10, Gen 11 dates, Abraham to David, the kings of Judah | 1 missing child link, 1 one-sided spouse link, 1 merged person | 0 | Cainan, Zerubbabel's father, Heli |
| Library (`data/books/`, embedded texts) | 2 books, 4 research or commentary sets, 848 cross-references | Both books; all 848 references point to real verses; 144 quoted cross-references match the BSB | 0 | Ephesians and Deuteronomy notes cite a bibliography the app does not ship | 0 |
| Stated facts (About and credits) | 17 claims | 9 | 2 | 5 | 1 |
| Nave's topics (`data/topics/`, `e1b55fd`) | 5,319 topics, 29,006 entry lines, 74,341 linked references | All topic names; 28,499 lines match the source exactly; every linked reference points to a real verse | About 262 Song of Songs and Jude references dropped; 33 references put in the wrong book | 0 | 0 |
| Concordance (`data/conc/`, `e1b55fd`) | 12,461 English words, 13,940 Strong's entries | Every English verse list and count matches the KJV; every Strong's verse list and count matches the interlinear | Inherits the 10 verses with lost Greek words (H1) | "How the KJV translates it" covers 42% of uses but is called close | 0 |
| Gospel harmony (`data/harmony.json`, `e1b55fd`) | 121 events | Titles and years match Theographic; 86 events have the same passages | 35 events cut short; 20 of them lose a Gospel | In-app note blames Theographic for the gap | 0 |

The BSB row counts places, not single verses, so it does not add up to 31,102. The 21 Psalm 119 letter headings differ only in how the source marks them and are counted as correct.

## Problems by severity

### High

**H1. The interlinear drops Greek words in 10 verses.** Wrong. Fixed at `54ca5da`.
- Where: `data/ilx/44.json` (Romans), `42.json` (John), `39.json` (Matthew), `53.json` (1 Timothy), `46.json` (2 Corinthians), `52.json` (2 Thessalonians), `50.json` (Colossians), `48.json` (Ephesians).
- What: about 115 words in STEP's TAGNT are missing. Romans 16:25-27 has no Greek at all (66 words). John 7:53 is missing (7 words). Matthew 15:6 loses its first half (11 words). Also 1 Tim 6:21 (17), 2 Cor 1:7 (7), 2 Thess 1:8 (3), Col 1:11 (2) and Eph 1:10 (2).
- Cause: every lost word sits on a TAGNT line whose reference carries an alternate versification in braces, such as `Rom.16.25{16.27}`. The importer seems to skip those lines.
- Source: STEPBible-Data TAGNT, `5de0a47`.

**H2. In 64 places, Bible text sits under the wrong verse number.** Wrong.
- Where: `data/bsb/` for Numbers, Deuteronomy, Joshua, 2 Samuel, 1 Chronicles, Ezra, Nehemiah and Ezekiel.
- What: when a verse runs onto an indented list line after a colon, the app moves that line into the next verse. Numbers 1:32 in the BSB reads "From the sons of Joseph: From the sons of Ephraim, according to the records of their clans...". The app shows only "From the sons of Joseph:" as verse 32 and puts the rest in verse 33. A reader who looks up the verse number, copies it, or shares it gets the wrong words.
- 40 of the 64 are in 1 Chronicles 1 to 9, the genealogies. That matters for any family view (see the genealogy section).
- Full list: NUM 1:32-33, 2:3-4, 2:10-11, 2:18-19, 2:25-26, 31:36-37; DEU 14:7-8; JOS 13:2-3, 15:5-6, 15:21-22, 15:33-34, 15:48-49, 15:61-62, 18:21-22, 19:1-2, 19:10-11, 21:20-21, 21:34-35; 2SA 23:32-33; 1CH 1:29-30, 2:1-2, 2:25-26, 2:28-29, 2:43-44, 2:50-51, 2:52-53, 2:54-55, 3:10-11, 3:17-18, 3:19-20, 4:17-18, 4:21-22, 5:4-5, 5:6-8, 5:24-25, 6:20-21, 6:22-23, 6:25-26, 6:29-30, 6:33-34, 6:39-40, 6:44-45, 6:50-51, 7:3-4, 7:8-9, 7:10-11, 7:17-18, 7:20-21, 7:36-37, 8:3-4, 8:9-10, 8:12-13, 8:39-40, 9:17-18, 23:21-22; EZR 8:2-3, 10:18-19, 10:31-32, 10:34-35, 10:38-39; NEH 11:10-11, 11:12-14; EZK 47:15-16, 48:30-31.
- Source: BSB USFM in HelloAOLab/bible-api `fd5acbb`. The 2024 examples.bsb copy places these lines the same way, so this is not a change between BSB revisions.

**H3. Every BC date shows one year late.** Wrong. Still open at `54ca5da`, and now also on person pages and the harmony timeline.
- Where: `index.html`, function `stYear` (line 2796 at `806f6a8`). Used for people's birth and death years and for event dates.
- What: Theographic stores years in astronomical numbering, where year 0 is 1 BC. Its own docs (`docs/chronology-and-dates.md`) say to convert with `1 - value`. The app shows `-value`. So creation (`-4003`) shows as "about 4003 BC" instead of 4004 BC, the Exodus as 1490 BC instead of 1491 BC, and David's birth as 1084 BC instead of 1085 BC. AD dates are fine.
- Fix idea: for a value of 0 or less, show `1 - n` BC.

**H4. The Gospel harmony and parallels cut 35 of 121 events short.** Wrong. Fixed at `54ca5da`.
- Where: `data/harmony.json`, used by Charts, Harmony, the "Compare accounts" page and the parallels line in the reader and Study drawer.
- What: each event's passages were built from the event verse lists in `data/fact.json`, which stop at 30 verses (see L9). Theographic's own `Events.csv` has the full lists. So any event longer than 30 verses is cut. 35 events are shorter than in Theographic, and 20 of them lose a whole Gospel (35 Gospel links in all). Examples:
  - Sermon on the Mount: the app shows Matthew 5:1-30 only. Theographic has Matthew 5:1 to 7:29 and Luke 6:20-49.
  - Feeding of the five thousand: the app shows Luke 9:10-15 and no John. Theographic has Luke 9:10-17 and John 6:1-14.
  - The Samaritan woman: John 4:5-34. Theographic has John 4:5-42.
- The note under the harmony says "Some events are linked to fewer Gospels than other harmonies list", and `NOTES-STEP1.md` says John 6 is not tied to the feeding. Theographic does tie John 6:1-14 to it. The gap comes from the 30-verse cut, not from Theographic.
- Source: Theographic `Events.csv`, `4886c5a`. Fix idea: build the harmony from `Events.csv`, not from `fact.json`.

### Medium

**M1. 116 Psalm titles are merged into verse 1.** Wrong placement. Fixed at `54ca5da`.
- Where: `data/bsb/18.json` and the Hebrew in `data/ilx/18.json`.
- What: titles such as "A Psalm of David, when he fled from his son Absalom" are printed as the start of verse 1. In the BSB and in English verse numbering they are a heading, not verse text. The words are correct. Only the placement is wrong.

**M2. 16 verses that the BSB leaves out show as blank, with no note.** Unsupported. Fixed at `54ca5da`.
- Where: `data/bsb/`. MAT 17:21, 18:11, 23:14; MRK 7:16, 9:44, 9:46, 11:26, 15:28; LUK 17:36, 23:17; JHN 5:4; ACT 8:37, 15:34, 24:7, 28:29; ROM 16:24.
- What: the BSB omits these from its main text and explains why in a footnote. The app stores an empty string and I found no footnote shown. A reader may think the app lost the verse. The interlinear does show Greek for several of them (for example Matthew 17:21 has 12 words), so the two panes disagree.

**M3. The lexicon credit names the wrong source.** Wrong label. Fixed at `54ca5da`.
- Where: `index.html` About page and lexicon footer: "Meanings, pronunciation and word roots: Strong's Greek Dictionary (James Strong, 1890, public domain)".
- What: the definitions in `data/lex/G.json` match STEP's TBESG, which is based on Abbott-Smith and marked "(AS)". The Hebrew definitions match STEP's TBESH. The lexicon popup itself says "Greek entries draw on Abbott-Smith", so two screens disagree.

**M4. The Tagalog ASD credit leaves out its licence.** Unsupported.
- Where: `index.html`, version list: `ASD ... meta:'Tagalog · Biblica Open 2025'`.
- What: the publisher's page names it "Biblica® Open Ang Salita ng Diyos™", "Karapatang-sipi © 2009, 2011, 2014, 2025 ng Biblica, Inc.", under CC BY-SA 4.0. CC BY-SA asks for the licence to be named. The app does not name it.
- ADB: "Ang Dating Biblia (1905), public domain" is correct. Bible Gateway lists its publisher as public domain.

**M5. 379 people and place descriptions have broken references, and 24 lost their opening note.** Wrong.
- Where: `data/fact.json`, the description field.
- What: the converter expands short references but drops the separators. Aaron reads "(Exodus 2:1 Exodus 2:4; 7:7)" where Easton has "(2:1, 4; 7:7)". 24 descriptions lost a leading bracket such as the Hebrew form of the name. In all, 211 people and 177 places differ from Theographic's text. Names, genders, years and coordinates all match.

**M6. Open data errors inherited from Theographic.** Wrong or disputed, as Theographic marks them.
Theographic keeps a public list of known problems. 37 are open and 24 need research. These reach the app today:
- **Jethro takes Deuel's verses** (DQ-0103, open). Jethro's verse list in the app includes Num 1:14, 2:14, 7:42, 7:47 and 10:20, which are about Deuel the Gadite.
- **Namesakes tagged to the wrong person** (DQ-0099, DQ-0100, open). Several Pharaohs, both kings named Joash and both named Jehoram, and others.
- **Wrong map pins** (DQ-0086, DQ-0088, open). Canneh sits on Calneh's point in Mesopotamia. Lud sits on Put's point in Libya.
- **Shared placeholder pins** (DQ-0109, open). In the app, 684 places sit on 228 shared points, so map pins stack.
- **No coordinates** for 50 places, such as Ophir, Uphaz, Gog and Magog (DQ-0092, needs research).
- **Ehud** (DQ-0023, needs research). The event lasts 62 years; Judges 3:30 gives 80 years of rest.
- **Acts dates** (DQ-0052, open). Theographic says its Acts events are 1 to 5 years off its own main chronology.
- The Hezron coordinates that DQ-0021 questions are already corrected in the app's copy (30.65, 34.42, in the Negev).

**M7. Dates are shown as fact without naming the chronology.** Disputed.
- Where: Study drawer years and event dates.
- What: the dates follow Floyd Nolen Jones, who builds on Ussher (creation 4004 BC, flood 2348 BC, Exodus 1491 BC). That is one tradition. Many scholars date these events differently, and the dates for creation and the flood are among the most disputed. The app says "about" but does not name the source. A short line such as "Dates follow the Jones/Ussher chronology" would do it.

**M8. The Ephesians and Deuteronomy research notes cite a bibliography the app does not include.** Unsupported.
- Where: `index.html`, `L.eph` and `L.deut`, shown as "Ephesians exegesis" and "Deuteronomy research draft" in the Library.
- What: six Ephesians notes cite sources by number, [1], [4], [5], [6] and [8], and the status line says "Bracketed numbers refer to the bibliography". No bibliography ships in the app. The Deuteronomy status mentions a "Source list" that is also not there. Both drafts already say they are AI-assisted or not peer reviewed, which is good.

**M9. Nave's topics drop every Song of Songs and Jude reference.** Wrong.
- Where: `data/topics/`.
- What: the source writes these two books as `So` and `Jude`, not as three capital letters like the other books. The app skips them. About 262 references on 212 lines in 168 topics are gone (124 Song of Songs, 138 Jude). No topic links to either book. Examples: Angel has lost Jude 1:6, 1:9 and 1:14; Rose has lost Song 2:1; Church has lost its Song of Songs entries such as "Dove" and "Spouse of Christ". 57 lines that cite only these books show as text with no link.
- Source: `NavesTopicalDictionary.csv`, `720a8da`.

**M10. 33 Nave's references point to the wrong book.** Wrong.
- Where: `data/topics/`.
- What: after a skipped `So` or `Jude`, or after "with" and a book name, the next chapter numbers are filed under the book before. Examples:
  - Apple: the source has "PRO 25:11; So 2:3,5; 7:8; 8:5". The app links Proverbs 7:8 and 8:5. They should be Song 7:8 and 8:5.
  - Anointing and Ointment: Song 4:10 becomes Ecclesiastes 4:10. Gold: Song 5:14 becomes Numbers 5:14. Goat and Gilead: Song 6:5 becomes Deuteronomy 6:5 and Judges 6:5.
  - Quotations and Allusions: "MAT 4:10; with DEU 6:13; 10:20" links Matthew 10:20 instead of Deuteronomy 10:20. That topic has 11 such links and Prophecy has 9.
  - Also Salome (Mark 16:1 shown as Matthew 16:1), Seir (Genesis 33:14, 16 shown as Deuteronomy), Saul (2 Samuel 2 shown as 1 Samuel 2) and Types (Hebrews 8:2 shown as Zechariah 8:2).
- A reader who taps one of these opens a verse that has nothing to do with the topic.

**M11. "How the KJV translates it" lists 42% of uses but says the numbers are close.** Unsupported.
- Where: `data/conc/s/`, shown on the Hebrew and Greek dictionary pages.
- What: of 447,353 Hebrew and Greek word uses, 186,650 are matched to a KJV English word. 3,740 of 13,940 entries have no English word at all. The note under the list says "Counted by the app from matched verses, so the numbers are close but not exact". For many words they are not close. Example: agape (G26) is used 116 times. The app lists "love 74, loved 4" and leaves out "charity". The KJV uses "charity" in 24 New Testament verses, and the interlinear has G26 in all 24.
- Fix idea: say how many uses are matched ("78 of 116 uses matched"), or drop the counts.

### Low

**L1. A stray space after a dash in 307 verses.** Wrong (cosmetic). Example: Genesis 3:19 "ground— because". This happens where the BSB breaks a poetry line after a dash. Judges 16:14 has the opposite problem, a missing space: "web.Then".

**L2. 17 verses match another BSB revision or differ in capitals.** Disputed (edition).
- 12 match an earlier or later BSB revision instead of the current one: 2KI 17:31; 1CH 26:29 (Izharites vs Izrahites); 2CH 24:3; PSA 119:1; PSA 119:165; ISA 5:22; ISA 22:24; MAT 8:15 ("serve Him" vs "serve them"); EPH 3:13-14; EPH 3:20; TIT 2:8.
- 5 differ only in capitals: JDG 5:31 ("Your enemies"), MAT 21:16 ("Do You hear"), LUK 17:34-35 ("one" vs "One"), JHN 12:34 ("how can You say").
- Fix idea: pick one BSB release and record which one.

**L3. Small interlinear format errors.** Wrong (cosmetic).
- 249 Greek crasis words show a cut-short grammar code, for example `P-1NS + G2532` instead of the full code.
- A stray "¶" sits inside some Greek words, for example ἐγείρεται.¶ in John 7:52.
- Transliteration differs from STEP in 820 words, all joined compounds. The app adds the rough breathing that STEP leaves out (hina, not ina). That is fine.

**L4. Small lexicon differences from STEP.** Wrong (minor).
- 118 Hebrew entries lose STEP's Aramaic flag in the part-of-speech code.
- Definitions differ for G0681 and for H1364, H1931, H3667B, H7024B and 2 others. H3667B also has a different lemma.
- H2428 gloss reads "strength: soldiers" where STEP has "strength: rich".
- 130 Greek and 1,596 Hebrew keys (mostly proper-name entries like H0001H) are not in TBESG or TBESH. They likely come from STEP's proper-names file, which was not checked.

**L5. A stale line on the About page.** Wrong. "Events are not in this prototype yet" appears under People, places and events, but the Study drawer has an events tab with 501 events.

**L6. Red letters cover only John 3.** Unsupported or overstated.
- The credit says "Words of Jesus in red: CrossWire KJV module". The data is one hard-coded list, John 3 verses 3, 5 to 8 and 10 to 21.
- Whether John 3:16-21 are Jesus' words or John's comment is disputed. The app's choice agrees with the BSB quote marks, which close at verse 21.

**L7. Commentary and church fathers credits.** Unsupported.
- The Matthew Henry text appears to be the Concise Commentary. For example, John 1 opens "The plainest reason why the Son of God is called the Word...". The credit says "Matthew Henry's Commentary" and cites "Markdown editions by lyteword, CC0". I could not find the lyteword source to confirm it.
- The church fathers credit says the exact edition of each is still to be confirmed. The app already says this itself.

**L8. The Confessions credit does not name the translator.** Unsupported (minor). The EPUB is E. B. Pusey's translation (Project Gutenberg 3296). The app's description names the edition but not the translator.

**L9. Verse lists are cut short without saying so.** Unsupported (minor). Event verse lists stop at 30 and people at 60. For example, "Creation of all things" shows 30 of its 34 verses and leaves out Genesis 1:31 to 2:3.

**L10. Lifespans that need a note.** Disputed.
- Aaron: birth and death years give 122 years. Numbers 33:39 says he was 123. This is likely year counting at the edges, not a data error.
- Job: the event "Lifetime of Job" is 140 years. Job 42:16 says he lived 140 years after his trials, so his whole life was longer. How long is disputed.
- Abram: the data has him born when Terah was 130. Genesis 11:26 says Terah was 70 when he fathered Abram, Nahor and Haran. Ussher and Jones read 130 from Genesis 11:32 with Acts 7:4. Both readings are held.

**L11. Easton's 1897 text carries dated scholarship.** Interpretation, not fact. For example, the Moses entry calls the native Egyptians "an African race" and makes claims about the Hyksos. The credit names Easton and 1897, which is fair. A word such as "historic dictionary, 1897" would help readers weigh it.

**L12. Some Nave's references show as plain text or are dropped.** Unsupported (minor).
- 50 lines, with 558 references, show the references as text with no link. They are lines where the label ends in capitals, such as "BENEFITS OF 1KI 8:33..." under Afflictions or "OF GOD 1SA 3:3..." under Ark. 41 "See ..." lines also keep their references as text, which looks like a choice.
- 189 lines lose their "with" cross-references (231 references), such as "1SA 22:20-23; with 22:6-19" under Abiathar.

## Correct

These were checked and found correct.
- **Books:** names, order (66 books, Protestant order) and chapter counts.
- **BSB wording:** 30,801 of 31,102 verses match word for word, 307 of them with only a stray space. The 7 chapters embedded in `index.html` match `data/bsb/`.
- **KJV:** all 31,102 verses match.
- **Interlinear:** Strong's numbers and English glosses match STEP for all 442,373 words compared.
- **Study drawer:** every name, gender, birth and death year, place type, coordinate, event title, start date and duration matches Theographic. The verse index in `data/vix.json` matches Theographic's verse tags for all 31,102 verses.
- **Gen 5 and Gen 11 lifespans:** 26 of the 27 lifetime events match the ages in the Bible (Hebrew text numbers). Job is the exception (L10). Birth intervals from Adam to Jacob match Gen 5, 11, 21 and 25, except Abram's birth (L10).
- **Cross-references:** all 848 references in the cross-references, the Ephesians notes and the Deuteronomy notes point to real chapters and verses. All 144 quoted cross-reference texts match the BSB.
- **Money and weights table** (added at `e1b55fd`): every coin ratio and weight matches the standard values and the cited verses. Examples: lepton 1/128 of a denarius (Mark 12:42), talent 6,000 denarii (Matt 18:24), talent 3,000 shekels (Exod 38:25-26), Ezekiel's 60-shekel mina (Ezek 45:12). The gram weights are the usual estimates, and the app marks them as estimates.
- **Concordance** (added at `e1b55fd`): every English word's verse list and verse count match the KJV text in the app, for all 12,461 words. The 41 most common words list a count only, as the app says. Every Strong's entry's verse list and use count match the interlinear, for all 13,940 entries. The verse map matches the KJV chapter lengths.
- **Nave's topics** (added at `e1b55fd`): all 5,319 topic names and their order match the source. 28,499 of 29,006 entry lines match it exactly. All 74,341 linked references point to real chapters and verses. The credit "Nave's Topical Bible by Orville J. Nave (public domain), as data from BradyStephenson/bible-data (CC BY 4.0)" is right; the repo's README and LICENSE say CC BY 4.0.
- **Gospel harmony titles and years** (added at `e1b55fd`): all 121 titles are Theographic events, and the years match. The harmony credit "Theographic Bible Metadata (CC BY-SA 4.0)" is right.
- **Pilgrim's Progress:** the text matches Standard Ebooks word for word. The only differences are invisible joining characters around dashes. The metadata matches.
- **Confessions:** the EPUB is Project Gutenberg ebook 3296, has all 13 books, and its metadata matches the app's description.
- **Licences:** BSB public domain; KJV public domain (outside the UK, where the Crown holds rights); STEPBible CC BY 4.0; Theographic CC BY-SA 4.0; OpenBible.info cross-references CC BY; Easton 1897 public domain; ADB 1905 public domain.

## Genealogy

### Does the app have a family view?

At `54ca5da`, yes. Person pages have a Family tab and a "Family tree" button, built from `data/prof.json`. Its links match Theographic for all 3,068 people, so the problems in the table below now show in the app (see M12).

At `806f6a8` and `e1b55fd`, no. There was no family tree, genealogy screen or parent and child link anywhere in `index.html`. The people data in `data/fact.json` holds name, description, verse count, verses, gender, birth year and death year. It holds no parent, child or spouse fields.

### What data could power one

The app already uses Theographic's People table, and `data/fact.json` keeps the same row order. Theographic's `People.csv` also has:

| Field | People with a value |
|---|---|
| father | 1,584 |
| children | 963 |
| siblings | 944 |
| mother | 201 |
| partners | 175 |

The links are consistent with each other. Every father, mother and child link is recorded on both sides. Only one spouse link is one-sided: Timna lists Eliphaz, but Eliphaz does not list Timna. Adding these fields to the converter that builds `fact.json` would be enough to draw a tree. Fix H2 first, since 40 of the misplaced verses are in the 1 Chronicles genealogies.

### Checked against the Bible

| Line | Bible | Theographic data | Rating |
|---|---|---|---|
| Adam to Noah | Gen 5 | All 10 generations, lifespans and birth years match | Correct |
| Sons of Noah's sons | Gen 10:2, 6, 22 | Japheth 7, Ham 4, Shem 5, all match | Correct |
| Shem to Abram | Gen 11:10-26; 1 Chr 1:24-27 | Matches, but adds Cainan between Arphaxad and Salah | Disputed |
| Abraham to David | Ruth 4:18-22; 1 Chr 2 | Matches | Correct |
| David to Jehoiachin | 1 Chr 3; Kings | Matches | Correct |
| Zerubbabel's father | 1 Chr 3:19 says Pedaiah; Ezra 3:2, Hag 1:1 and Matt 1:12 say Shealtiel | Pedaiah only. Shealtiel has no child link | Disputed |
| Joseph's father | Matt 1:16 says Jacob; Luke 3:23 says Heli | Joseph's father is Jacob. Heli is linked as Mary's father | Disputed |
| Adam's father | Luke 3:38, "son of God" | God is linked as Adam's father | Correct to the text; a view should label it |
| Jesse's children | 1 Chr 2:13-16 | 8 sons linked; his daughters Zeruiah and Abigail are not | Wrong (missing) |
| Eliasaph's father | Num 1:14, "Deuel" | Merged into Jethro (DQ-0103) | Wrong |

Notes on the disputed rows. These are known differences between Bible passages, not data errors. A family view should show both readings and not pick one.

- **Cainan.** Luke 3:36 and the Greek Septuagint of Genesis 11 have Cainan between Arphaxad and Salah. The Hebrew text of Genesis 11 and 1 Chronicles 1 does not. Theographic's dates follow the Hebrew text and skip him, while its father links include him, so the data disagrees with itself here.
- **Zerubbabel.** Three passages call him the son of Shealtiel, and 1 Chronicles 3:19 calls him the son of Pedaiah, Shealtiel's brother. Common explanations: Pedaiah was his natural father and Shealtiel his legal father through levirate marriage, or "son" means grandson or heir.
- **Matthew and Luke.** Matthew traces Joseph through Solomon and Jacob. Luke traces him through Nathan and Heli. Common explanations: Luke gives Mary's line (Heli as Mary's father); Matthew gives the royal or legal line and Luke the natural line; or a levirate marriage, an early view recorded by Julius Africanus and quoted by Eusebius. Theographic links Heli to Mary, which takes the first view. Shealtiel, Zerubbabel and others also appear twice, as separate records for Matthew and for Luke. Whether they are the same people is also disputed.
- **Matthew's skipped generations.** Matthew 1:8 and 1:11 leave out Ahaziah, Joash, Amaziah and Jehoiakim. The data follows the fuller line in Kings and Chronicles. That is fine, but a Matthew view would need to show the gap.

## Not checked

- The ADB and ASD text against a printed edition. The publisher sites could not be reached from the checking environment. The ADB does match the public-domain file it was built from.
- The map's road lines and ancient names against the Ancient World Mapping Center data.
- Every claim in the 4,840 AI summaries. Their verse references were all checked; their wording was only sampled.
- The wording of the Catena Aurea, church fathers and Matthew Henry quotes against a printed edition.
- How the app links names in the text to people (`scanEnts`, `ENT_ALIAS`). Name matching can pick the wrong person when several share a name.
- The CCEL test samples on branch `add-ccel-test-samples`. They are UI test files, not part of the app's library.

## How it was checked

Each source was downloaded and compared verse by verse or record by record with Python scripts. Bible text was compared after removing footnotes, cross-reference markers and spacing differences. A difference was counted as a verse-number problem only when the words moved between verses, not when only capitals or spaces changed. Theographic records were matched by row order and then by name. The scripts are not part of this branch. I can add them if you want them kept.
