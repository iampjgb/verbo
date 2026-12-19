# Verbo v3 search: focused test

This is a deep test of the Search tab on `v3` at commit `5b86202`, the newest commit on Dec 19. Same scope as the other reports: phones, simulated in headless Chromium, mostly iPhone 14 size, with Pixel 7 for speed. No app code was changed. Proposed fixes were tried on a local copy only; the code is in [`search-fixes.diff`](search-fixes.diff) (73 lines, applies cleanly to `5b86202`).

## At a glance

- **Search score: 7 out of 10 now, about 8.5 with the proposed fixes.** One box finds verses, words, Greek and Hebrew, Strong's numbers, people, places, topics, notes, commentary, your books and even settings. Typing feels instant.
- **Works well:**
  - Most references work, including `jn 3 16`, `Jn3.16`, `Rom 8:28-39` and `SoS 2:4`.
  - Exact phrases in quotes.
  - Greek and Hebrew with or without accents.
  - Transliterations such as `agape`, `logos` and `tetelestai`, and Strong's numbers such as `H430`.
  - Spelling help for words such as `Jeruslem`.
  - Results grouped with counts.
  - Search inside your imported books.
  - No sideways scrolling, and no accessibility errors found by axe.
- **Fix first:**
  1. Common references fail: `1 jn 4:8`, `Phm 6`, `Jude 3`, `Song of Songs 2:4` and misspelled books such as `Philipians 4:13` or `Isiah 53` (P1).
  2. Results come in Bible order, not best match first. `Jesus wept` shows Matthew 26:75 before John 11:35 (P2).
  3. Search only covers the version open in the reader and does not say which. `charity` finds 1 verse in BSB and 24 in KJV (P2).
  4. Pressing Enter does not save the search to Recent (P2).
- **Proposed fixes:** 6 fixes, shown in 9 before and after pairs below (S6 has no visible change). No errors or sideways scrolling on 42 screens with the fixes applied.

## Scores

| Part of search | Score | Why |
|---|---|---|
| Verse and range lookup | 6 | Most short forms work. `1 jn`, single-chapter books, multi-word book names and misspelled book names fail. |
| Words and phrases | 7 | All words must appear, quotes work, word forms match. No ranking, only the first word is highlighted. |
| Greek, Hebrew, Strong's | 8 | Accents optional, transliterations and inflected forms found. `G26` opens Genesis 26 first and shows the Strong's entry second. |
| Spelling help | 6 | Fixes one-letter slips in single words. Misses swapped letters (`beleive`) and book names. |
| Filters and scope | 7 | Group chips with counts, testament filter in Bible. The testament filter stays on for the next search. |
| Empty and no-result states | 7 | Recent, pinned and example searches, clear hints. One-letter queries show a blank page. `John 22:1` gives word matches instead of "John has 21 chapters". |
| History | 6 | Saved only when you open a result, not on Enter. Pin and clear work. |
| Offline | 6 | Works for downloaded books and says how many it searched. Strong's and word lists work offline. |
| Speed | 8 | About 100 ms per update on a slowed phone. Typing stays at 33 ms per key. |
| Accessibility | 6 | No axe errors. 44 px chips. Result counts are not announced to screen readers. |
| **Search overall** | **7** | |

## What was tested

About 110 queries, each typed into the real search box on a simulated iPhone 14, plus speed, offline, keyboard and accessibility runs.

| Group | Queries | Result |
|---|---|---|
| References | `John 3:16`, `jn 3 16`, `Jn3.16`, `1John 4 8`, `Rom 8:28-39`, `Rom 8:28–30`, `Romans 8`, `Ps 23`, `SoS 2:4`, `Phil 4:13`, `Obad 1`, `Rev 22:21`, `PSALM 23`, `Ps 23 ` | All open the right place |
| References that fail | `1 jn 4:8`, `I John 4:8`, `first john 4:8`, `Phm 6`, `Philemon 6`, `Jude 3`, `Song of Songs 2:4`, `Song of Solomon 2:4`, `Gen 1:1-2:3`, `Mt 5:3-12; Lk 6:20`, `Jn 3:16 KJV`, `john3v16`, `Philipians 4:13`, `Isiah 53` | No results, or only word matches |
| Bad references | `Gen 50:27`, `John 22:1`, `Psalm 151` | `Gen 50:27` opens an empty "Go to" card. The others fall back to word matches with no hint |
| Words | `love` (479 verses), `grace` (129), `the` (26,234), `LORD` (6,686), `faith hope love`, `born again`, `forgive` | All words must be in the verse. Prefix matching finds word forms. Bible order |
| Phrases | `"the Lord is my shepherd"`, `"Jesus wept"`, `"God is love"` | Exact matches only |
| KJV and UK words | `charity`, `unto`, `thee`, `saviour`, `baptise`, `Melchisedec`, `Elias` | Found only when the reader is on KJV, with no hint that switching would help. `Elias` matches "Eliasaph" |
| Greek and Hebrew | `ἀγάπη`, `αγαπη`, `λόγος`, `אֱלֹהִים`, `אלהים`, `agape`, `logos`, `tetelestai`, `elohim`, `shalom`, `chesed` | All found in Words |
| Strong's | `H430`, `26`, `G26`, `g 26`, `G0026`, `H9999` | `H430` and `26` work. `G26` opens Genesis 26 first. `H9999` gives the generic "No results" |
| Typos | `Jeruslem`, `Nicodemas`, `rightousness`, `Melkizedek` fixed. `beleive`, `Philipians`, `Isiah` not | |
| Odd input | `a`, `?`, `(`, `%`, `.*`, `<b>x</b>`, emoji, 500 characters, spaces | No errors. Code shows as text. One-letter and symbol queries show a blank page |
| Other groups | `John`, `Mark`, `Acts`, `3:16`, `dark mode`, `Barnabas` | Book names alone search words, not the book |

## Proposed fixes with before and after

Before is `5b86202`. After is the same file with the fix from `search-fixes.diff`.

### S1. Common references fail (P1)

The reference reader only knows about 40 short forms and one-word book names. It misses `1 jn`, `I John`, `first john`, `Phm`, multi-word names such as `Song of Songs`, verse-only references to one-chapter books (`Jude 3`, `Philemon 6`), chapter-to-chapter ranges (`Gen 1:1-2:3`) and misspelled book names.

**Fix:** a fuller list of short forms; read `I`, `first`, `second`; allow book names of several words; treat `Jude 3` as Jude 1:3; accept `1:1-2:3`; match a book name one or two letters off.

![1 jn](img/search/s01-1jn.png)

![Song of Songs](img/search/s02-song.png)

![Jude 3](img/search/s03-jude.png)

![Misspelled book](img/search/s04-typo-book.png)

### S2. Best matches are not first (P2)

Verses are listed in Bible order. For `Jesus wept` the verse itself is fifth. For `lord shepherd`, Psalm 23:1 is not on the first screen.

**Fix:** put verses with the whole phrase first, then verses where the words sit close together in order, then verses with whole-word matches, then the rest in Bible order.

![Jesus wept](img/search/s05-rank.png)

![lord shepherd](img/search/s06-rank-bible.png)

### S3. Spelling help misses swapped letters (P3)

`beleive` gives "No results". The spelling help counts two swapped letters as two mistakes.

**Fix:** count a swap of two letters next to each other as one mistake.

![beleive](img/search/s07-typo-word.png)

### S4. Results don't say which Bible was searched (P2)

Search covers only the version open in the reader. KJV words such as `charity`, `saviour` or `Melchisedec` find nothing in BSB, and nothing says to try KJV.

**Fix in this round:** the Bible header names the version ("Bible · KJV · 24"). **Next:** when BSB finds nothing, offer "Search the KJV instead".

![Version](img/search/s08-version.png)

### S5. Enter doesn't save the search (P2)

A search is saved to Recent only when you open a result. Typing a search, pressing Enter and reading the list leaves no trace. The keyboard key says "return", not "search".

**Fix:** Enter saves the search and closes the keyboard, and the key reads "search".

![Enter](img/search/s09-enter.png)

### S6. Screen readers don't hear the result count (P2)

Nothing announces how many results came back or that the search moved to a verse.

**Fix:** a hidden status line that reads "176 results", "No results" or "Go to John 3:16". No visible change, so no screenshot.

## Other findings, no fix in this round

| # | Finding | Priority | Suggested fix | Screenshot |
|---|---|---|---|---|
| S7 | `G26`, `g 26` and `G0026` open Genesis 26 first, with the Strong's entry below | P3 | When the letter is G or H with no space and 1 to 4 digits, show the Strong's entry first | ![](img/search/f-g26.png) |
| S8 | `Gen 50:27` opens an empty "Go to" card; `John 22:1` falls back to word matches | P2 | Say "Genesis 50 has 26 verses" or "John has 21 chapters" | none (see table) |
| S9 | `Mt 5:3-12; Lk 6:20` gives no results | P3 | Show one "Go to" card per reference | none |
| S10 | The testament filter stays on for the next search, with the chip only visible under Bible | P3 | Reset it on a new search, or show it next to the Bible count | ![](img/search/f-nt-filter.png) |
| S11 | Only the first word of a search is highlighted in each verse | P3 | Highlight every search word | ![](img/search/s05-rank.png) |
| S12 | One-letter and symbol searches show a blank page | P3 | Say "Type at least 2 letters" | ![](img/search/f-empty.png) |
| S13 | Search reruns in full on every screen update while results are shown, about 100 ms on a slowed phone, more with large books imported | P3 | Run it when the query changes, not on every update | none (timing only) |
| S14 | Offline, a chapter not yet on the phone says "This chapter’s text isn’t in the prototype" | P3 | Say "This chapter needs a connection once" | ![](img/search/f-offline.png) |
| S15 | `Elias` finds "Eliasaph" first because words match by their start | P3 | Rank whole-word matches first (S2 does this) | none |

## Tap counts

Counted on a simulated Pixel 7. The search box takes focus when the tab opens.

| Job | Taps now | With fixes |
|---|---|---|
| Open a verse by reference | Search, type, Read: 2 | 2, and more references work |
| Find a phrase and open the verse | Search, type, scroll, tap: 2 plus scrolling | 2, best match on top |
| Narrow to the New Testament | Search, type, Bible, New Testament, tap: 4 | 4 |
| Look up Strong's G26 | Search, type, scroll past Genesis 26, tap: 2 plus scrolling | 2 if S7 is done |
| Repeat a search | Search, tap it in Recent: 2, only if you opened a result last time | 2, also after Enter |

## Speed

Simulated Pixel 7, whole Bible loaded.

| Measure | Normal CPU | CPU slowed 4 times |
|---|---|---|
| Show results for `love` (566) | 31 ms | 106 ms |
| `love one` | 31 ms | 172 ms |
| `Jn 3:16` | 34 ms | 45 ms |
| Unrelated screen update with results shown | 24 ms | 105 ms |
| Typing, per key | 33 ms | 33 ms |
| With Matthew Henry vol. 5 imported | | 117 to 138 ms |

## Offline

- After one visit, search said "You’re offline. Searched the 8 of 66 books on this phone" and showed matches from those books.
- References to chapters already read open normally. Others show a "Go to" card with no text (S14).
- Strong's, word lists, topics and section headings work offline.

## Accessibility

- axe-core found no problems on the empty, results or no-results screens.
- The search box has a label, chips are 44 px tall and keyboard Tab moves from Clear to the chips.
- Result counts are not announced (S6).

## How the fixes were checked

Each fix was applied to a local copy of `5b86202`, then the same queries were run before and after. The 42 main screens were crawled on iPhone 14 with no errors and no sideways scrolling.

## Limits

Simulated phones in headless Chromium, not real devices. iPhone's keyboard, voice dictation and Safari's search key could not be tested. Ranking was judged on a sample of queries.
