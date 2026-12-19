# Study drawer, media, Search and reading fixes

This round builds the Study drawer and media fixes from [study.md](study.md) and [media.md](media.md), plus the changes Zee asked for on December 19: Go to passage, one reference reader, chapter buttons, Search, the word by word view, Recent searches, the Topics screen and the topic page.

All of it is in #92, branch `audit-study-media`. It was merged into `v3` as c48c34d and published on December 19 (Pages run 50458006797, version v3-proto-59-study).

## What v3 holds besides this PR

No other session has pushed to `v3` since PR 91 was merged at `0cd7996`. The two commits from other sessions before that, `a3d288b` "UI round 1" and `6fd2b2e` "Search round 3", went live with PR 91. A publish after this PR carries only this PR.

## What changed

### Study drawer

- **Words:** Greek or Hebrew for every verse, from the STEPBible data the app already ships (`data/ilx`). Before, only John 3 had words.
- **Cross-refs:** every verse, from OpenBible.info (CC BY, 344,799 rows, the 12 most-voted per verse). 66 files, 3.2 MB (0.9 MB compressed), loaded one book at a time. Built by `build/xref.py`.
- **Outline:** every chapter, from the section headings already in the app.
- **Empty tabs:** Commentary is hidden where there is none. The "prototype" wording is gone.
- **Not done:** Matthew Henry for the whole Bible. No public copy could be reached from here, so Commentary stays John only.

### Media in notes

- Done or Back while a voice note records now keeps the recording and turns the microphone off. Before, the recording was lost and the microphone stayed on.
- A photo or file removed from a note is deleted from the phone when the note closes. Before, it stayed in storage.
- The Media tab no longer shows a "once the Library can hold them" placeholder.

### Go to passage and references

- Tapping a chapter opens it at verse 1. The verse step is gone, with no long press. This reverses the earlier finding that the picker needed a verse step.
- The box now reads references. Before, it only filtered book names, so "John 2:5" found nothing.
- One reader serves Search and Go to passage. It reads Jn3.16, jn3:16, JN 3 16, John 3v16, Jn 3:16-18, Jn 3:16–4:2, Jn 3:16,18, lists with ";", John iii. 16, John ch. 3 ver. 16, I John and 1st John, Jno., Psa., Cant., Apocalypse, 3 Kings for 1 Kings, and close misspellings like Jhon and Romasn. 32 of 32 test forms read correctly.
- When it can't read one, it says why, like "John has 21 chapters." or "Genesis 50 has 26 verses."

### Chapter buttons

- One line at phone widths, with short names: "Deut 8", "1 Thess 2", "Song 1". The chapter number never gets cut.
- Previous and Next open the chapter at its top.

### Search

- **Chips:** one per kind of match, with counts, best match first. Your own things (Notes, Highlights, Bookmarks, Media) come after a thin divider. "Anxiety" now shows Topics first, with Care, which Nave's lists for Anxiety.
- **Versions:** Search looks in BSB, KJV, Ang Dating Biblia and the ASD starter chapters, with a chip per version and the version on every result. "Asawa" finds 502 verses and says "No results in BSB. 502 in Ang Dating Biblia."
- **Greek and Hebrew:** script with or without accents or vowel points, English spellings (ch or kh, ph or f), Strong's numbers and partial typing. τετέλεσται, τετελεσται and tetelestai all list John 19:28 and 19:30. G5055 lists its 28 verses.
- **People:** a person and their Nave's topic share one row. Same-named people get a tag from the data, like "A Jewish Christian surnamed Justus" for the Jesus of Colossians 4:11. No row says only "Person". Typing "Jesus" now makes Jesus Christ the best match.
- **Recent searches:** saved on Enter or when a result opens, never while typing. Jesu then Jesus keeps only Jesus, and old lists are tidied the same way. The last 8 show, with Show all. Swipe left removes, swipe right pins, and Edit does both with buttons for screen readers. A row that opened something shows what, like "Jesus Christ · Person", and goes straight back to it.
- **Banner:** "Pick up where you left off" is gone from Search. Home keeps Continue reading.

### Ang Dating Biblia

- The full 1905 text, 31,102 verses, from `scrollmapper/bible_databases` (`sources/tl/TagAngBiblia`, Philippine Bible Society 1905, public domain). All 1,037 verses the app already had match it word for word.
- 66 files, 4.9 MB (1.3 MB compressed). Nothing is downloaded at install; a book downloads when you read or search it. Built by `build/adb.py`.
- ASD (Ang Salita ng Diyos) stays at its starter chapters.

### Word by word

- Greek and Hebrew are the darkest text and slightly larger. Transliteration is smaller and gray. Meaning is plain dark text. Word blocks have wider gaps. Purple stays only on the selected chips.
- A Side by side switch puts English on the left and the original on the right, verse by verse. On a phone the right column shows the original word only; a tap shows its meaning. On a wide screen it shows all three lines. The choice is remembered.

### Topics

- The Recent row on the Topics screen is gone, and nothing records it any more.
- The topic page keeps the name and counts in the top bar. A person's topic opens with a one-line intro and Profile and Family tree buttons. "Find in [topic]" filters rows and references. One Expand all or Collapse all control.
- Compact rows show the first reference and "+ N more" and open in place with the verse text.
- Labels are shorter ("Lineage" for "Lineage of", "Meets Moses in the wilderness" for "Meets, Moses in the wilderness"). Each opened row shows Nave's own wording, so nothing is lost.
- **How rows are grouped:** only a person's topic is grouped. A label that starts with a death word goes to Death, one that names priesthood, anointing or priestly garments goes to Priesthood (only when 2 or more rows match), and one that starts with a family word (lineage, marriage, children, sons, daughters, wife, father, mother, brother, sister, descendants) goes to Family. Everything else is Life, sorted in Bible order. Notes go to Other and "See" links to See also. Other topics keep Nave's order with no grouping.

## Pictures

Each picture shows the same screen before and after, at 390 px wide unless it says 320 px.

| | |
|---|---|
| Study: Words | ![](img/study-search/st01-words.png) |
| Study: Cross-refs | ![](img/study-search/st02-refs.png) |
| Study: Outline | ![](img/study-search/st03-outline.png) |
| Voice note and Done | ![](img/study-search/m02-after-done.png) |
| Next note after that | ![](img/study-search/m02b-next-note.png) |
| Media tab | ![](img/study-search/m03-media-tab.png) |
| Chapter buttons | ![](img/study-search/p01-chapend-ip14.png) |
| Chapter buttons, 320 px | ![](img/study-search/p02-chapend-se1.png) |
| Song of Songs, 320 px | ![](img/study-search/p03-chapend-song.png) |
| Next opens at the top | ![](img/study-search/p04-next-top.png) |
| Go to passage | ![](img/study-search/p05-goto-ref.png) |
| A reference it can't read | ![](img/study-search/p06-goto-bad.png) |
| Anxiety | ![](img/study-search/s01-anxiety.png) |
| Asawa | ![](img/study-search/s02-asawa.png) |
| Greek letters | ![](img/study-search/s03-greek.png) |
| English spelling | ![](img/study-search/s04-translit.png) |
| Jesus | ![](img/study-search/s05-jesus.png) |
| Mary | ![](img/study-search/s06-mary.png) |
| Your highlights | ![](img/study-search/s07-own.png) |
| Recent searches | ![](img/study-search/s08-recent.png) |
| Suggestions for Jesus | ![](img/study-search/s09-sug-jesus.png) |
| Topics screen | ![](img/study-search/t05-topics-list.png) |
| Aaron | ![](img/study-search/t01-aaron.png) |
| Aaron, a row opened | ![](img/study-search/t02-aaron-open.png) |
| Jesus, the Christ | ![](img/study-search/t03-long.png) |
| Faith | ![](img/study-search/t04-short.png) |
| Word by word | ![](img/study-search/w01-il-stacked.png) |
| Side by side, Greek | ![](img/study-search/w02-il-side.png) |
| Side by side, Hebrew | ![](img/study-search/w03-il-heb-side.png) |
| Dark theme | ![](img/study-search/w04-il-dark.png) |

## Checks

- All 32 reference forms read in both Search and Go to passage, with the two error messages.
- Done while recording: before, the microphone stayed on and the voice note was lost. After, the microphone is off and the note keeps it.
- A photo added and removed: before, 1 file stayed stored. After, 0.
- The app loads offline from its service worker and reads saved chapters.
- The earlier suites ran on the new build against `v3` at `0cd7996`: P3 and data (14 checks), PR 88 fixes (11), notes (6) and backup (22). Every difference is an intended change: more results for G26, the range label for Matthew 5:3–12, the People label, and the reference error shown in its own card. One restore check listed two more imported books after restore, which looks like a timing difference in the test.
- Search takes about 185 ms per search at 4x CPU slowdown, up from about 145 ms, because three versions are searched.

## What only a real phone can check

- The microphone light turning off after Done, on iPhone and Android.
- Voice recording on iPhone Safari.
- Swipe on Recent searches with a real finger, and Listen voices, which the test browser doesn't have.
