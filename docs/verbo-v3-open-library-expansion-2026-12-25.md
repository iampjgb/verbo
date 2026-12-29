# Verbo v3 — curated open resource expansion and implementation plan

**Date:** 2026-12-25 (Asia/Manila)  
**Status:** Proposal; no content imported or licensed for redistribution by this change.  
**Base:** [v3 at fe2da88c](https://github.com/iampjgb/verbo/commit/fe2da88c0762d4110db033f34a021421c677c411)  
**Related:** [#304 — Logos gap analysis and e-Sword discovery](https://github.com/iampjgb/verbo/pull/304) (open at review time). This is an additive, source-specific acquisition and implementation plan; do not treat earlier proposals as implemented or create duplicate tickets/packs.

## 1. Goal and current baseline

Grow Verbo into a trusted, offline-first Bible research library while preserving its existing reading and study flows. Prioritize complementary primary sources, historical theology, language-specific resources and scholarly reference tools over duplicating traditional commentaries.

The previous v3 catalog audit found five Bible translations (BSB, KJV, WEB, ADB, ASD), ten classical commentary collections, four dictionary entries, four classics and two research editions. At this PR's base, the repository root and data directories were checked again: `data/bsb`, `data/kjv`, `data/web`, `data/adb`, `data/asd`, `data/cm`, `data/mh`, `data/scofield`, `data/xref`, `data/lex`, `data/ilx`, `data/orig`, `data/tyn`, `data/topics`, `data/audio`, `data/story`, and `data/books` exist. The four EPUBs in `data/books` are Antiquities of the Jews, Confessions, Morning and Evening, and Pilgrim's Progress. Existing study tools already include cross-references, original-language word data, biblical entities, maps and notes. Do not reimport these four EPUBs, WEB, Strong's, or existing Tyndale data under another name.

This is not a fresh full catalog/render audit: file presence does not prove complete coverage, rights compliance, availability offline or runtime correctness. Every proposed importer must reconcile with the current catalog and expose distinct editions only where useful.

## 2. Source registry and candidates

Status terminology:
- **Evidence found:** publisher/provider or repository identifies a candidate license or public-domain status; still requires pinning and review of the precise downloadable artifact.
- **Verify edition:** no exact cleared file selected; acquisition blocked pending source and rights review.
- **Reconcile:** overlap with existing features/resources; import only demonstrably missing content or a distinct edition.
- No item below is a claim of actual legal clearance, successful ingestion or deployment. Prefer public-domain originals or explicit CC BY, CC BY-SA or CC0 content, with all mandatory attribution and change notices. Public domain is jurisdiction-dependent; verify the intended territories and rights in the digitization, translation, introduction, notes, maps, artwork and audio separately. A free download, open-source reader, modern reprint, or e-Sword/SWORD file format alone is NOT permission.

### Pack A — independent reference and translation aids (P1)

| Candidate / source | License evidence and acquisition notes | Native integration |
|---|---|---|
| [Bible Aquifer catalog](https://www.aquifer.bible/whats-in-the-aquifer), [FAQ](https://www.aquifer.bible/faqs), [GitHub](https://github.com/BibleAquifer) | Provider describes 65 resources across 24 languages; nearly all CC BY, BY-SA or CC0, with a non-commercial/non-derivative Tok Pisin exception. Exact catalog/version/license governs; exclude restrictive content by default. Reconcile Tyndale and existing UBS-related resources first. | Resource-level discovery, article IDs, verse-linked notes; offline files over a mandatory API |
| [Dictionary of Bible Themes](https://github.com/BibleAquifer/DictionaryBibleThemes) | CC BY-SA 4.0 per repository; pin source release. Reconcile Nave's/topical entries. | Theme/topic explorer, related passages |
| [unfoldingWord Translation Notes](https://github.com/BibleAquifer/UWTranslationNotes) | CC BY-SA 4.0 per repository. Reconcile existing translation and study notes. Translation aids must not be mislabelled as original author commentary. | Verse reference and translation-note drawer |
| SIL Open Translator's Notes, unfoldingWord Translation Words, Translation Academy, FIA key terms | Discover exact resources in Aquifer catalog; verify each license, language and coverage. Existing trivia may use some related source material. | Translation technique, terms, translator study view |
| [ISBE, historic edition](https://www.crosswire.org/sword/modules/ModInfo.jsp?modName=ISBE) | CrossWire labels module Public Domain; select historical edition, not modern revised encyclopedia. | Article title/alias index, people/places/subject links |
| [Treasury of Scripture Knowledge](https://crosswire.org/sword/copyright/ModInfoCopyright.jsp?modName=TSK) and [module](https://www2.crosswire.org/sword/modules/ModInfo.jsp?modName=TSK) | CrossWire lists public domain; around 500,000 references described in module. Reconcile existing OpenBible cross-references, keep source attribution for distinct links, do not add duplicates. | Cross-reference source toggle and verse/range index |
| Brown–Driver–Briggs, Thayer, Hitchcock's Bible Names | Verify exact historical editions and digital rights; do not use protected enriched online editions or represent abbreviated glosses as full lexicons. | Definition-first lexicon, cross-links by lemma, language and sense |

### Pack B — historical primary sources, archaeology and context (P1)

| Candidate / source | Acquisition notes |
|---|---|
| [Josephus: The Wars of the Jews](https://www.gutenberg.org/ebooks/2850) | William Whiston translation; Gutenberg identifies US public domain. EPUB available; retain book/chapter/section citation anchors. |
| [Josephus: Against Apion and Life](https://www.gutenberg.org/ebooks/author/1050) | Select and confirm each exact historical translation/edition and completeness. Antiquities already exists; no duplicate import. |
| [Tacitus: Histories](https://www.gutenberg.org/ebooks/16927) | That Gutenberg volume covers I and II; do not advertise complete Histories based on this alone. Verify all available surviving books and edition rights. |
| Tacitus: Annals | Select a verified historical English translation of surviving text, label gaps in ancient transmission and exact edition. |
| [Alfred Edersheim: Life and Times of Jesus the Messiah](https://www.ccel.org/ccel/edersheim/lifetimes) | CCEL identifies its historical text as public domain ([rights metadata](https://www.ccel.org/e/edersheim/lifetimes/cache/lifetimes.html3)); distinguish historical interpretation from primary evidence. |
| Edersheim: The Temple — Its Ministry and Services; Sketches of Jewish Social Life | Verify exact edition and all artwork rights. |
| [Eusebius: Church History and Life of Constantine](https://ccel.org/s/schaff/npnf201/cache/npnf201.html3) | Historical NPNF edition labelled public domain by CCEL; avoid importing twice in Pack C. |
| Philo of Alexandria, Suetonius, Pliny the Younger | Optional historic translations; verify edition/rights and relevance. No claim biblical authors endorse these sources. |

Add a source-language, translator, publication date, citation (book/chapter/section), historical-context field and clear distinction between ancient eyewitness/near-contemporary texts and later scholarly reconstructions. Link relevant passages and entities with editorially reviewed mappings. Do not claim historical sources independently prove theological claims.

### Pack C — Early Christianity and Church Fathers (P1)

Study [CCEL's Early Church Fathers collection](https://ccel.org/fathers), including Ante-Nicene Fathers and Nicene/Post-Nicene Fathers, a historic 39-volume collection. Verify the exact digitized files per volume. [Additional Early Church Fathers texts](https://ccel.org/ccel/pearse/morefathers/files/home.html) expressly identify their English translations as out of copyright and introductions as public domain; verify individual material before ingestion.

- Clement of Rome: First Clement; Ignatius of Antioch: Epistles; Polycarp: Epistle to the Philippians; Didache (anonymous).
- Justin Martyr: First and Second Apologies; Irenaeus: Against Heresies; Tertullian: Apology; Origen: Against Celsus.
- Athanasius: On the Incarnation; John Chrysostom: homilies; Augustine: City of God, On Christian Doctrine.
- Jerome: letters and historical commentaries; Eusebius (deduplicate across historical pack).
- Keep existing Confessions and Catena Aurea. The same title in a collected edition is not inherently an additional distinct work.
- Label differing textual editions and disputed authorship, not just author names. Show traditional or historical perspectives, not app endorsements.

Pilot: one Apostolic Fathers volume and one historically important work; expand volume by volume once the importer and reader pass acceptance tests. Preserve chapter/section anchors and translation/editor metadata.

### Pack D — original languages and distinct Scripture editions (P1/P2)

| Candidate / source | License evidence / conditions | Integration |
|---|---|---|
| [Open Scriptures Hebrew Bible](https://github.com/openscriptures/morphhb/blob/master/LICENSE.md) | Westminster Leningrad Codex text public domain; OSHB annotations CC BY 4.0 with required attribution. | Selectable Hebrew text, lemmas, morphology; reconcile current STEP interlinear |
| [MACULA Hebrew](https://github.com/Clear-Bible/macula-hebrew) | Component-level license file; source text, morphology, syntax, glosses and semantic datasets may have different notices. Select only cleared layers. | Grammar/syntax and semantic-role explorer, referents with source labels |
| [MACULA Greek](https://github.com/Clear-Bible/macula-greek/blob/main/LICENSE.md) | Linguistic dataset CC BY 4.0; separately check underlying Greek editions and all component license notices; never infer rights in SBLGNT or another underlying text from the annotation license. | Greek syntax/semantic study and reference indexing |
| [Robinson–Pierpont Greek NT](https://www.byztxt.com/download/) | Publisher identifies specific earlier text files as public domain and requests attribution; select exact edition and verify associated data. | Byzantine text compare |
| Brenton Septuagint (1851) / [LXX2012](https://ebible.org/eng-lxx2012/) | Historical translation; LXX2012 editor dedicates American-English edits to public domain. Verify source edition and Greek text separately. | Septuagint English comparison, optional deuterocanonical books, distinct versification |
| Textus Receptus, Latin Vulgate, Peshitta (later) | Verify original edition and digital rights; no protected apparatus or modern translation extraction. | Separate edition compare, no silent text mixing |

Add a clear edition label, align verse IDs through a versioned mapping, support Greek diacritics/Hebrew vowel points and RTL, permit source and morphological searches, preserve clause/word IDs across imports. Do not infer translations or grammatical roles where source data is missing. Never assume language-rich annotations equal a new critical biblical text.

### Pack E — local-language and alternate Bible translations (P2)

| Candidate | Source and license evidence |
|---|---|
| Cebuano: Biblica Open Ang Pulong sa Dios | [eBible Cebuano OCB](https://www.ebible.org/details.php?id=cebocb), CC BY-SA 4.0; trademarks and notices separately. |
| Cebuano: Unlocked Literal Bible | [eBible copyright](https://ebible.org/cebulb/copyright.htm), CC BY-SA 4.0. |
| Ilocano: Unlocked Literal Bible | [eBible copyright](https://www.ebible.org/iloulb/copyright.htm), CC BY-SA 4.0. |
| Hiligaynon: Biblica Libre Ang Pulong Sang Dios | [eBible details](https://ebible.org/bible/details.php?id=hil), CC BY-SA 4.0; confirm all notices and source archive. |
| ASV 1901 | [eBible](https://ebible.org/bible/details.php?id=eng-asv), historic public-domain candidate. |
| Douay-Rheims 1899; Darby; Young's Literal Translation | Verify exact public-domain editions and data files before offering. |

For each, validate actual book and chapter coverage, missing or additional verses, canon/versification, language labels and search normalization. Use canonical USFM/USX/OSIS/structured source rather than scraping Bible websites. No duplicate WEB or ASD. MBB05, AMP, The Message, NASB, ESV, NIV and NKJV remain publisher-license dependent; do not offer full offline text without suitable authorization.

### Pack F — systematic theology, doctrines, creeds and confessions (P2)

Start with [Calvin's Institutes, Beveridge translation](https://www.ccel.org/c/calvin/institutes/index.html) (CCEL labels public domain; check later introductions separately), and [Philip Schaff's Creeds of Christendom vol. III](https://www.ccel.org/s/schaff/creeds3/cache/creeds3.html3) (public-domain metadata; review each volume).

Verify historical digital editions before including:
- Charles Hodge and Augustus H. Strong: Systematic Theology.
- Thomas Aquinas: Summa Theologica; John Owen: Mortification of Sin; Jonathan Edwards: Religious Affections.
- Martin Luther: Bondage of the Will; Richard Baxter: Reformed Pastor; J.C. Ryle: Holiness.
- Apostles', Nicene and Chalcedonian texts, historical confessions, comparative theology; identify dates, translations, tradition and edition.

Doctrine Explorer: browse Trinity, Christology, the Holy Spirit, Scripture, salvation, grace, baptism, church and eschatology; use author-attributed quotations from cleared works, citation anchors, represented perspectives and Scripture references. Sources are interpretations, not equivalent to Scripture. Do not present a selected tradition as the only view or create artificial consensus.

### Pack G — sermons, devotional works and illustrated learning (P2/P3)

- [John Wesley historical works/sermons](https://www.gutenberg.org/ebooks/68320) and [Spurgeon: Gleanings among the Sheaves](https://www.gutenberg.org/ebooks/42657) (extracts/meditations, not full sermon corpus).
- Candidate historical full sermons: Charles Spurgeon, George Whitefield, Jonathan Edwards, D.L. Moody, J.C. Ryle, Andrew Murray, Matthew Henry, Charles Finney, John Owen, Martin Luther and Chrysostom. A.W. Pink: only independently verified editions and territories. Do not equate online sermon archive access with redistribution rights. Modern theologians/sermons need explicit permission.
- [Open Bible Stories](https://openbiblestories.org/license/): unfoldingWord text under CC BY-SA 4.0; Sweet Publishing artwork CC BY-SA 3.0, with mandatory credits and trademark restrictions. Reconcile with current `data/story`. Build an optional illustrated narrative collection only from accepted text/image assets; distinguish summary from Bible translation.
- For any future audio or video: individually verify source recording and redistribution/offline rights, independent of the underlying book/sermon. Do not download, cache or bundle merely because remotely accessible. No audio assets in this PR.

## 3. Library UX (reuse the app's existing patterns)

- Keep existing Library, reader navigation, themes, notes, verse drawers and bookmarks. No parallel app shell or redesign of unrelated pages.
- Offer categories: Bibles, Commentaries, Dictionaries/Encyclopedias, Original Languages, Ancient History, Church Fathers, Theology/Doctrine, Sermons, Devotionals, Atlas, Exegesis and Illustrated Stories. Filters for resource type, language, author, available offline, installed and downloadable. Use existing typography tokens, cover treatments and spacing.
- Resource card/open detail: author, edition/translator, category, language, source and rights link, measured download size, offline state and a single primary action (Open/Download/Retry). Show full attribution and actual coverage. Don't show a disabled downloadable resource as available or claim licensed content.
- Native Scripture passage actions: show applicable resources in current verse/chapter context; passage links open the existing verse drawer without losing reader position; ability to jump to full article or book. Search by title, topic, author, original-language lemma, passage and full text only when indexed.
- Accessibility: semantic labels, focus order and restoration, keyboard escape, VoiceOver-readable status, sufficiently large touch targets, Dynamic Type/text zoom/reflow, contrast in light/dark themes and non-color status indicators.
- Download management: progress, cancel, retry, pause/resume where reliable, delete only selected pack after confirmation, preserve user highlights/notes and reading positions; clearly indicate when an offline source is unavailable. No forced sign-in or network requirement for previously downloaded permitted content.

## 4. Data and delivery contracts

Use the existing v3 storage/reader and catalog mechanisms wherever possible. Add separately versioned optional packs; no bulk pre-cache of the entire library or all new EPUBs. Evaluate storage costs before choosing a new engine.
- Catalog identity: stable resource ID, edition ID, type/category, author/editor/translator, title, language, publication date, edition/version, canon/versification, per-volume IDs, coverage, tags, citation anchors.
- Provenance: upstream source URL and release/commit, retrieval date, original source hash, license identifier and URL, exact required attribution/rights notice, territory evidence, modifications notice and rights-review state. Keep license proof with source archive/manifest. Separate components with different licenses. Only approved editions enter a public downloadable catalog.
- Payload: versioned schema, immutable payload version, compressed/uncompressed measured sizes, hash (SHA-256), download URL, index version, source attribution, pack members, dependencies; distinguish available/partial/installed/update/error. Preserve source text, section boundaries, footnotes and page anchors; track any editorial corrections as such.
- Import adapters: text/USFM/USX/OSIS for Bible and commentary, structured JSON/TSV for lexica/translation notes, ThML/XML/EPUB for long-form works, with validated data schemas and sanitization (no executable markup), canon normalization, references and provenance. SWORD/e-Sword imports only for rights-cleared, unprotected modules; avoid blindly trusting module metadata or executing code.
- Full-text index generated per pack; verse/lemma/topic/entity mapping only when validated. Case/diacritic normalization for search without altering original displayed text. Avoid synchronous indexing on the main thread and repeated whole-library scans.
- Offline transaction: validate integrity before registration, stage download then atomically activate, tolerate incomplete download/storage quota/update/eviction, avoid orphaned manifests, never overwrite user annotations. Version migration and rollback with compatibility tests. User-imported files remain private and independent.
- License restrictions: remove unavailable or withdrawn packs safely from future distribution without deleting user-created data; retain documented migration. Respect trademark restrictions, share-alike for covered adaptations and original attribution; don't imply authors endorse Verbo.

## 5. Trackable rollout — proposed implementation PR sequence

Each implementation PR must state its subset, source versions, rights evidence, acceptance test evidence, measured bytes and unresolved findings. Keep any overlapping tasks in #304 reconciled to avoid two implementations.

| ID | Stage | Owner action | Dependencies | Completion criteria |
|---|---|---|---|---|
| LIB-01 | P0 foundation | Reconcile live catalog and #304, create resource/rights/provenance manifest; implement one validated pack contract | None | Stable IDs; only cleared sources shown; no duplicates |
| LIB-02 | P1 reference pilot | ISBE and TSK; one Aquifer reference/notes resource not yet present | LIB-01 | Rights snapshots, validated article/verse indexing, no duplicate cross-refs |
| LIB-03 | P1 history pilot | Josephus Wars/Against Apion; Edersheim; scope Tacitus and Eusebius | LIB-01 | Complete verified available content/edition scope; citation anchors; reader links |
| LIB-04 | P1 Church Fathers | One verified Apostolic Fathers volume plus one major work; expand volume by volume | LIB-01, LIB-03 | Copyright and edition proof, cross-links, separate author/volume labels |
| LIB-05 | P1 language research | OSHB/MACULA approved layer pilot; Greek/Hebrew edition comparisons | LIB-01 | Validated morphology/RTL/unit alignment, source license and data layer proof |
| LIB-06 | P2 translation pilot | One Cebuano edition, then Ilocano and Hiligaynon; ASV and historic editions | LIB-01 | Complete actual coverage, canon mapping, licenses and offline reader/compare tests |
| LIB-07 | P2 doctrine | Calvin, selected historical theology, creeds and topic index | LIB-01 | Citation-backed doctrine mapping, perspective/edition labels |
| LIB-08 | P2 sermons | Exact historical sermon editions and search by passage/topic | LIB-01 | Source completeness and archive rights proven; text-based search |
| LIB-09 | P3 stories/media | Unused rights-cleared Open Bible Stories assets and text | LIB-01 | Artwork/text notices and provenance, offline asset validation |
| LIB-10 | P3 growth | Add further approved resources in small batches | LIB-02 through LIB-09 as relevant | Quality gates met per batch; performance/space budget recorded |

## 6. Quality gates for every implementation PR

- [ ] License review: exact edition and source version pinned; redistribution, intended territory, attribution, component/media rights and modification terms documented. Block unknowns. Check current licensing before release.
- [ ] Catalog deduplication: compare stable IDs, source edition and title aliases against built-ins, #304, and existing user imports; avoid overwritten annotations.
- [ ] Import QA: schema checks; book/chapter/verse coverage (expected vs actual), duplicate/missing IDs, structural XML/EPUB validation, character encoding, citation anchors and sampled comparison to authoritative source. Retain missing-content flags; no invented text.
- [ ] Reference QA: test Genesis 1:1, John 1:1, Romans 8:28, Psalms headings and alternate versification, multi-verse ranges, Greek/Hebrew search, book/chapter/verse drawer and back-navigation.
- [ ] Offline smoke test: clean install; download a pilot pack on Wi-Fi; airplane mode then reopen, search, navigate, highlight, bookmark and read after restart. Undownloaded packs must fail gracefully and never display empty text as complete.
- [ ] Edge cases: cancellation, interrupted or corrupted download/hash mismatch, quota exhaustion, eviction, slow connection, duplicate tapping, incompatible version, missing fonts/RTL, update with annotations, delete/reinstall and migration rollback.
- [ ] Performance: measure cold/warm startup, download speed, compressed/uncompressed bytes, indexing and representative search p50/p95, memory, and low-storage behavior on desktop and mobile Safari/Android. Compare against unchanged v3 baseline; no measured metrics claimed here. Agree measured per-pack and initial-load budgets before expanding.
- [ ] UX/accessibility: phone/tablet/desktop, light/dark, zoom, keyboard, screen reader, focus restoration, contrast and clear download states. Reuse existing components and navigation.
- [ ] Input safety/security: treat external packages as untrusted; validate size, hash, schema and URL, reject unsafe archive paths and executable embedded content, sanitize markup, protect notes/bookmarks. No secrets in client or catalog.
- [ ] Release discipline: separate small PRs, no direct production push, no automatic bulk preloads, record applicable tests and unresolved findings, make rollout independently reversible.

## 7. Scope of this change

Documentation only; no app logic, data, assets, version numbers, service worker, licenses or deployments changed. Candidate license metadata is research evidence, not legal clearance or verification of every file. No live performance, usability, offline or import tests have been performed. The next action is LIB-01, followed by one independently cleared pilot in LIB-02 and/or LIB-03.
