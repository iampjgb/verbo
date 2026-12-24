# Verbo v3 vs. Logos — resource library gap analysis

**Review date:** 2026-12-24 (Asia/Manila)  
**Repository:** iampjgb/verbo  
**Target branch:** v3  
**Audited baseline:** [v258, commit 4194b5c](https://github.com/iampjgb/verbo/commit/4194b5c1086ed02d0b98b2b6c90c9b5805912e06)  
**PR baseline:** [v259, commit ea03457](https://github.com/iampjgb/verbo/commit/ea034571fd586a29822b59b4143c78802b1a51af)

## Executive summary

Verbo already has a substantial offline-first Bible study foundation: four translations, whole-Bible original-language data, ten traditional commentary collections, interconnected people/places/events, concordance, topical entries, interactive maps, harmonies, and its own book reader.

The largest gap against Logos is not the number of study tools; it is the breadth, depth, provenance, and indexing of the resource collection. Prioritize a **Verbo Open Library** initiative with curated freely redistributable sources, optional offline downloads, durable citations, and verse/lemma/topic indexing. Do not copy the Logos interface or assume a Logos license transfers to Verbo.

This is a **repository-based resource inventory**, not a live UI, security, performance, theological peer-review or offline runtime audit. Availability means a resource or implementation was found in the audited v3 source/data; it does not guarantee every entry renders, downloads, or is accurate. "Missing" means not found in the shipped catalog, not that a user cannot import a document. Logos's libraries vary by package, purchase, and subscription; its broader ecosystem is the comparison benchmark, rather than an assumed identical installation or book count.

## 1. Verified inventory

| Item | Count / coverage | Evidence |
|---|---:|---|
| Bible translations | 4 (2 English, 2 Tagalog), 66 book files each | `VERS`, `OFFS`; data/bsb, data/kjv, data/adb, data/asd |
| Original-language interlinear | 66 book files | data/ilx; Hebrew, Greek and biblical Aramaic |
| Commentary collections | 10 | `COMMS` in index.html |
| Commentary book data files | 449 | data/cm, data/mh, data/scofield (files, not 449 distinct published works) |
| Greek lexicon records | 9,659 | data/lex/G.json |
| Hebrew/Aramaic lexicon records | 13,087 | data/lex/H.json |
| Total lexicon records | 22,746 | Includes extended IDs/variants; not a unique lemma count |
| Topical index | 5,319 entries | data/topics/index.json |
| People records | 3,069 | data/fact.json, p |
| Place records | 1,296 | data/fact.json, pl |
| Event records | 501 | data/fact.json, ev |
| Atlas maps | 19 map records | data/map/atlas2.json, maps |
| Journey records | 66 | data/map/atlas2.json, jy |
| Gospel harmony | 121 entries | data/harmony.json |
| OT parallels | 66 entries | data/ot-parallels.json |
| Cross-references | 66 book files | data/xref |
| Trivia questions | 314 | data/trivia.json, q; many adapted from unfoldingWord Translation Questions |
| Trivia facts (v259 follow-up) | 3,255 records across 1,189 chapters, 66 books | data/triv-facts2.json; PR #302 superseded v258 facts file |
| Preloaded classic EPUBs | 2 | `PRELOAD`; data/books |
| Research editions | 2 | `LIB`; data/embed.json, L.eph and L.deut |
| BSB audio | 3 configured narrators; chapter timings for 66 books | `AU_NAR`, data/audio; external MP3 URLs, actual audio playback/cache not tested |

### Commentary inventory

| Resource | Coverage | Book files |
|---|---|---:|
| Matthew Henry Complete | Whole Bible | 66 |
| Matthew Henry Concise | Whole Bible | 66 |
| Jamieson, Fausset and Brown | Whole Bible | 66 |
| Adam Clarke | Whole Bible | 66 |
| John Calvin | 48 books | 48 |
| Keil and Delitzsch | Old Testament | 39 |
| Albert Barnes | New Testament | 27 |
| Catena Aurea (Thomas Aquinas, compiler) | Four Gospels | 4 |
| Scofield Reference Notes (1917) | Selected verses throughout the Bible | 66 |
| Spurgeon's Treasury of David | Psalms | 1 |
| **Total** | | **449** |

### Other existing resources and limitations

- Bibles: Berean Standard Bible (BSB), King James Version (KJV), Ang Dating Biblia (1905), Biblica Open Ang Salita ng Diyos (ASD). Offline data files are present; verify full verse coverage and all required notices at ingestion.
- Original languages: STEPBible interlinear, Strong's, STEP lexicon entries and Greek meanings drawing on Abbott-Smith; grammar, word forms, roots, transliteration, usage counts and concordance. This is not a substitute for independent scholarly lexicons, critical editions or grammar textbooks.
- Easton's Bible Dictionary, Nave's Topical Bible, OpenBible.info cross-references, structured biblical entities, illustrated media, genealogy, biblical money/measurements, things, food, charts, Hebrew calendar and alphabets.
- BSB audio sources: Hays, Souer, Gilbert are configurable. Chapter timings exist; an actual download/playback/cache audit is still needed.
- Built-in classic EPUBs: John Bunyan, *The Pilgrim's Progress* (Standard Ebooks edition); Augustine of Hippo, *Confessions* (E. B. Pusey translation, Project Gutenberg edition).
- Built-in research: Ephesians (6 chapter overviews, 155 note records, AI-assisted editorial draft; bibliography not bundled) and Deuteronomy (34 chapter overviews, 125 note records; all 959 verse positions indexed but only 14 dedicated verse notes per its status; source list not bundled). Both are explicitly not independently peer reviewed. Do not present them as complete verified scholarly commentaries. Audit prior exegesis migrations to v3.
- The source contains EPUB, PDF and DOCX conversion/reader support, notes, highlights, bookmarks, library search, cross-linking and offline tools. User-imported books are not countable from the repository.

## 2. Logos vs. Verbo category matrix

Status: **Available** = meaningful implemented resource; **Partial** = limited content or scholarly depth; **Not bundled** = no dedicated shipped collection found.

| Resource category | Verbo v3 | Status | Next action |
|---|---|---|---|
| Bible translations | BSB, KJV, ADB, ASD | Available | Add open translations and verified Filipino-language editions |
| Original Scripture languages | Hebrew, Greek, biblical Aramaic | Available | Expand distinct textual editions and manuscript provenance |
| Interlinear Bibles | STEPBible word-level data | Available | Preserve alignment/versification and source rights |
| Bible commentaries | 10 classical collections | Available | Add diverse expository and technical commentary sets |
| Concordances | English, Greek, Hebrew | Available | Add advanced lemma/corpus search |
| Topical Bibles | Nave's | Available | Add topical cross-indexes |
| Cross-references | OpenBible.info | Available | Add Treasury of Scripture Knowledge as a separate source |
| Bible atlases | Interactive maps/journeys | Available | More historical atlases and geography resources |
| Biblical people and places | Structured profiles | Available | Add cited historical/archaeological evidence |
| Genealogy | Family trees | Available | Document interpretive ambiguities |
| Timelines | Biblical chronology | Available | Show alternative chronology schemes and uncertainty |
| Bible harmonies | Gospel and OT parallels | Available | Improve alignment/source transparency |
| Trivia | 314 questions; v259 facts | Available | Review question bank licenses and accuracy |
| Biblical culture | Things, food, money, measures | Available | Add independently cited culture/archaeology texts |
| Bible dictionaries/encyclopedias | Easton's and integrated profiles | Partial | ISBE, Smith, Fausset, Hastings |
| Greek and Hebrew lexicons | Strong's, STEP, Abbott-Smith-derived entries | Partial | BDB, Thayer, historically licensed LSJ |
| Biblical grammar | Word-level grammatical data | Partial | Gesenius, Robertson, other original textbooks |
| Study Bibles | Scofield notes | Partial | Additional licensed/open study notes, not mere commentary relabeling |
| Exegesis/hermeneutics | Ephesians and Deuteronomy drafts | Partial | Migrate earlier work; verify sources, citations, and coverage |
| Christian classics | 2 preloaded EPUBs | Partial | Curated downloadable classics |
| Audio Bibles | BSB, 3 configured narrators | Partial | WEB and other explicitly redistributable recordings |
| Bible surveys and introductions | Commentary introductions/limited research material | Partial | Independent OT/NT surveys |
| Early Church Fathers | Catena Aurea extracts | Partial | Ante-Nicene Fathers and Nicene/Post-Nicene Fathers |
| Systematic theology | No dedicated collection found | Not bundled | Hodge, Calvin, Strong, Aquinas, diverse traditions |
| Biblical theology | No dedicated collection found | Not bundled | Historical biblical-theology works |
| Sermon library | No published sermon collection found | Not bundled | Spurgeon, Wesley, Edwards, Luther, Whitefield, Owen |
| Academic journals | No curated collection found | Not bundled | Verify open-access redistribution terms article-by-article |
| Church history | No dedicated collection found | Not bundled | Eusebius, Schaff, other historical collections |
| Biblical archaeology | No dedicated collection found | Not bundled | Cited historical geography/archaeology sources |
| Ancient historical sources | Josephus and Tacitus not bundled | Not bundled | Whiston Josephus, historical Tacitus translations, Philo, Suetonius |
| Manuscripts/critical apparatus | No dedicated collection found | Not bundled | Open original editions and independently licensed apparatus |
| Apocrypha/pseudepigrapha | No bundled collection found | Not bundled | Identify editions, canon distinctions and traditions accurately |
| Creeds/confessions | No dedicated v3 collection found | Not bundled | Apostles', Nicene, Chalcedonian, historical confessions |
| Apologetics/world religions | No dedicated collection found | Not bundled | Historical and licensed modern works, multiple perspectives |
| Published devotionals | No dedicated collection found | Not bundled | Morning and Evening, classic spiritual formation works |
| Audiobooks/recorded lectures | No dedicated collection found | Not bundled | LibriVox and independently cleared recordings |
| Seminary textbooks/courses | No curated collection found | Not bundled | Verified open courses, public-domain textbooks |
| Counseling/pastoral ministry | No curated collection found | Not bundled | Curated theological/pastoral references, clearly distinguish modern clinical guidance |

## 3. Recommended additions (not yet imported or rights-cleared)

### Commentaries

High priority: Alexander Maclaren, John Gill, Cambridge Bible for Schools and Colleges, John Chrysostom's homilies.

Medium priority: Bengel's Gnomon, Pulpit Commentary, Expositor's Greek Testament, Augustine's biblical homilies. Consider uncovering additional Barnes OT works as distinct resources. Modern series (NICOT, NICNT, Word Biblical Commentary, Anchor Yale Bible) require suitable publisher rights; they are examples of the scholarly coverage gap, not free sources.

### Collection priorities

| Priority | Collection | Candidate titles / authors |
|---|---|---|
| P1 | Ancient history | Josephus: Antiquities, Wars, Against Apion, Life; Tacitus: Annals, Histories; Philo; Eusebius; Suetonius |
| P1 | Theology | Charles Hodge, Calvin's Institutes, A. H. Strong, Aquinas, Geerhardus Vos (verify edition/territorial rights) |
| P1 | Sermons | Spurgeon, Jonathan Edwards, Wesley, Luther, Whitefield, Owen, Chrysostom, Maclaren |
| P1 | Early Christianity | Ante-Nicene Fathers, Nicene/Post-Nicene Fathers, Didache, Apostolic Fathers, Justin Martyr, Irenaeus |
| P1 | Original languages | Brown–Driver–Briggs, Thayer, historic Liddell–Scott, Gesenius, A. T. Robertson |
| P2 | Dictionaries/encyclopedias | ISBE (1915), Smith, Fausset, Hastings, Schaff-Herzog |
| P2 | Ancient Scripture | Septuagint, Vulgate, Peshitta, Textus Receptus, independent textual comparisons |
| P2 | Devotionals | Spurgeon: Morning and Evening; Practice of the Presence of God; Imitation of Christ; Andrew Murray; Pursuit of God only if rights verified |
| P2 | Church history/confessions | Historic conciliar documents, confessions, church histories; attribute tradition and date |
| P3 | Modern scholarship/media | Licensed journals, monographs, textbooks, study Bibles, sermon archives, audiobooks and courses |

### Translation priorities

- Immediate candidates: [WEB](https://ebible.org/bible/details.php?id=eng-web), [ASV 1901](https://ebible.org/Bible/details.php?id=eng-asv) (public-domain statements and machine-readable formats).
- Historical editions for verification: Darby, Young's Literal Translation, Douay-Rheims. Bible in Basic English and Cebuano: verify exact editions, jurisdictions, licenses and language coverage.
- License-dependent: ESV, NIV, NASB, NKJV, AMP, The Message, MBB05. Locked translation labels in v3 are not evidence of licensed bundled text. Seek publisher licenses or provide authorized online access subject to the specific provider agreement. Never bulk extract protected text through unofficial endpoints.

## 4. Resource maturity assessment

Subjective scores out of 100, relative to the breadth of the broader Logos ecosystem; **not** measured performance or parity. Areas with limited resources are not necessarily poor UI implementations.

| Area | Assessment |
|---|---:|
| Bible reading resources | 65 |
| Classical commentaries | 80 |
| Original-language study | 70 |
| Biblical people, maps and timelines | 85 |
| Cross-references and topical study | 80 |
| General theological library | 20 |
| Academic research resources | 20 |
| Published sermon collections | 0 |
| Historical literature | 15 |
| Audio resource library | 30 |
| Personal book engine | 75 |

## 5. Recommended architecture: Verbo Open Library

Keep the app offline-first. Do not increase the app-shell precache by thousands of books. Maintain a compact searchable catalog with optional independently downloadable resource packs. The user's existing reader and notes workflows should be reused, not replaced.

### Catalog metadata and index

- Stable resource, edition, series and volume IDs, type/subtype, author/editor/translator, publication year, language, canon and versification.
- Source URL, bibliographic citation, rights/license, jurisdiction/territorial limitations, attribution, modification notices, license proof, retrieval date, source hash and version.
- Reference milestones (book, chapter, verse/range; citation-page anchors), lemma/Strong's, topics, people, places and events where appropriate.
- Download URL, content hash, compressed/uncompressed sizes, pack members, storage/availability states and migration version.
- Distinguish authored historical texts from AI-assisted drafts, summaries and editorial material; display tradition and historical context.
- Preserve original edition wording, page references and footnotes. Do not silently modernize or claim an author's endorsement.

Use a versioned, validated catalog schema and structured content with stable anchors. EPUB/PDF/DOCX are useful delivery formats but are not themselves sufficient for deep cross-resource indexing. Reuse verse drawers, original-language lookups and synchronized study panels. Support full-text search and metadata facets (author, type, subject, tradition, language, date, availability). Allow users to choose download/remove individual titles or collections; do not silently discard annotations.

### License and ingestion safeguards

- Verify the specific **text, translation, edition, transcription, images, cover, audio recording, and distribution rights** separately. Free-to-read does not mean freely redistributable.
- Respect public-domain territorial differences; preserve copyright and CC attribution/share-alike notices. CCEL asks for permission for republication/commercial use of its editions; do not treat all online transcriptions as cleared.
- Obtain explicit written permission for protected modern full texts, audio, and offline copies. John Piper's Desiring God policy permits certain noncommercial excerpts/unaltered embeds, not arbitrary redistribution or complete transcript republishing.
- Reject unknown-rights resources from the shipped catalog. Maintain a rights/provenance manifest and a review queue. Use verified sources; no indiscriminate scraping.
- Sanitize imported HTML/EPUB and enforce safe URL schemes, archive/decompression limits, content-size ceilings and safe handling of untrusted files; do not execute embedded scripts.
- For structured verse data, validate canon/versification, index integrity, duplicate/missing records, cross-references, attribution and full import counts. Document differences before matching variants.
- QA audio playback, pause/resume, seek, chapter transitions, low bandwidth and downloads on supported mobile/desktop devices. Respect source licensing, storage quota, and offline availability states.

## 6. Roadmap and trackable acceptance criteria

These are proposed goals, not verified ready-to-import counts. Counts are cumulative unique editions or sermon records by type, not an apples-to-apples comparison with Logos volumes. Each phase needs separate implementation PRs.

| Phase | Scope | Target / acceptance |
|---|---|---|
| 0 | Catalog foundation | Versioned schema, provenance/rights manifest, resource taxonomy, ingestion validation, migration review; no regressions to existing library |
| 1 | Essential references | 25 additional foundational titles; first batch with verified rights, cover/title metadata and verse/lemma indexing where appropriate |
| 2 | Theology/history | 100 curated theological/historical books; downloadable collections, citations and cross-links |
| 3 | Classics | 500 curated Christian classics; author/subject filters, offline full-text search, import and update tests |
| 4 | Sermons | 3,500+ classical sermon records as an aspirational goal; source/author/date/primary passage, indexed text and optional authorized audio |
| 5 | Open library scale | 1,000+ integrated books and research resources, with storage-budget, search-latency, accessibility and recovery tests |
| 6 | Licensing | Investigate publisher partnerships for modern Bible translations, scholarly commentary sets and other resources; add only with documented permissions |

### Implementation backlog (proposed)

- [ ] P0: Inventory and reconcile the current v3 catalog; tag resource types and confirm all existing license proofs.
- [ ] P0: Introduce stable resource metadata and provenance schema, versioned manifests, hashes, optional download packs, and automated validators.
- [ ] P0: Verify and migrate existing exegesis books with source bibliographies and accurate research/draft status.
- [ ] P1: Add WEB and ASV, test full canon and Compare/Reader parity, license notices and offline download.
- [ ] P1: Add foundational lexicons, grammars, dictionaries and Treasury of Scripture Knowledge without duplicating existing tools or corrupting existing IDs.
- [ ] P1: Pilot Josephus/Tacitus collections with passage, person, place, event and citation anchors.
- [ ] P1: Pilot systematic theology and early Church Fathers collections; label theological tradition, edition and translation.
- [ ] P1: Pilot sermon catalog with 25–100 verified historical sermons, search by author and passage, source/rights info, and offline support; expand only after validation.
- [ ] P2: Expand classical commentaries and devotional collections, advanced original-language/textual editions, archaeology and church history.
- [ ] P2: Add explicitly authorized audio Bible/sermon/audiobook recordings; track audio rights and download status per source.
- [ ] P2: Add library facets, collection management, citation export and full-text/semantic associations where justified by existing architecture.
- [ ] P3: Investigate modern resource licensing and open educational resources; maintain separate review status for non-redistributable or access-only resources.

### Cross-phase quality gate

For any resource PR, document: provenance, license status, exact edition/translation, verified record count, import validation, cross-reference and citation tests, mobile/desktop reader behavior, light/dark mode, screen-reader/keyboard access, storage size, offline behavior, failure/retry states, compatibility with existing annotations and backup/restore, and a rollback path. No resource pack should be considered complete merely because its files exist in GitHub.

## 7. Evidence and source references

**Verbo audited source** (pinned to v258 except noted):

- [index.html](https://github.com/iampjgb/verbo/blob/4194b5c1086ed02d0b98b2b6c90c9b5805912e06/index.html) — VERS, COMMS, LIB, PRELOAD, OFFS, SRCS, AU_NAR and library/reader logic.
- [data directory](https://github.com/iampjgb/verbo/tree/4194b5c1086ed02d0b98b2b6c90c9b5805912e06/data) — shipped resources.
- [data/cm](https://github.com/iampjgb/verbo/tree/4194b5c1086ed02d0b98b2b6c90c9b5805912e06/data/cm) — compressed commentary sets; [data/books](https://github.com/iampjgb/verbo/tree/4194b5c1086ed02d0b98b2b6c90c9b5805912e06/data/books) — two EPUBs.
- [data/embed.json](https://github.com/iampjgb/verbo/blob/4194b5c1086ed02d0b98b2b6c90c9b5805912e06/data/embed.json) — research drafts and chapter/note records.
- [data/fact.json](https://github.com/iampjgb/verbo/blob/4194b5c1086ed02d0b98b2b6c90c9b5805912e06/data/fact.json), [data/topics/index.json](https://github.com/iampjgb/verbo/blob/4194b5c1086ed02d0b98b2b6c90c9b5805912e06/data/topics/index.json), [data/trivia.json](https://github.com/iampjgb/verbo/blob/4194b5c1086ed02d0b98b2b6c90c9b5805912e06/data/trivia.json).
- [PR #302 (v259)](https://github.com/iampjgb/verbo/pull/302) — new chapter trivia facts; [triv-facts2.json](https://github.com/iampjgb/verbo/blob/ea034571fd586a29822b59b4143c78802b1a51af/data/triv-facts2.json). Compared v258 to v259; trivia facts were the resource-related change and the 314-question file was unchanged.

**Logos comparison:**

- [2026 curated libraries](https://www.logos.com/configure/libraries)
- [Known library resource types (Logos community wiki)](https://community.logos.com/wiki/logos-user-wiki/personal-books/list-of-resource-types/)
- [Logos: Reading Bibles and other resources together](https://support.logos.com/hc/en-us/articles/360036146912-3-How-to-Read-Your-Bible-and-other-Resources-Together) — link sets and overlapping reference milestones.

**Candidate source repositories and rights references:**

- [Project Gutenberg](https://www.gutenberg.org/) — historical editions; e.g. [Josephus Antiquities](https://www.gutenberg.org/ebooks/2848), [Wars](https://www.gutenberg.org/ebooks/2850), [Edwards sermons](https://www.gutenberg.org/ebooks/34632), [Wesley works](https://www.gutenberg.org/ebooks/author/34731), [Whitefield works](https://www.gutenberg.org/ebooks/author/55037).
- [CrossWire SWORD](https://www.crosswire.org/) — structured Bible study resources, including [Treasury of Scripture Knowledge](https://www.crosswire.org/sword/modules/ModInfo.jsp?beta=true&modName=TSK); inspect individual module licenses.
- [Standard Ebooks](https://standardebooks.org/) — verify edition-specific rights.
- [eBible.org](https://ebible.org/) — open Bible translations and audio; [WEB audio](https://ebible.org/webaudio/).
- [CCEL copyright policy](https://www.ccel.org/about/copyright.html) — permission for republishing its editions; [Schaff collections](https://www.ccel.org/ccel/schaff) for historical edition discovery.
- [Spurgeon Library](https://www.spurgeon.org/) — 3,563 published sermons across 63 volumes; verify the rights of the actual edition/transcription before import.
- [LibriVox public domain](https://librivox.org/pages/public-domain/) — rights statements for audio (US public domain; check other jurisdictions).
- [Desiring God permissions](https://www.desiringgod.org/permissions) — modern author resource restrictions.

**Decision:** Prioritize a rights-verified, deeply indexed, optional-download library over additional standalone study tools or bulk ingestion of raw PDFs. This PR is documentation only; it does not add resources, change the application, publish a release, or claim runtime verification.
