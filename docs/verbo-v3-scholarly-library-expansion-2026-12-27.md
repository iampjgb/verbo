# Verbo v3 — scholarly resource expansion: delta proposal

**Date:** 2026-12-27 (Asia/Manila)  
**Target:** `v3`  
**Repository baseline:** [0f8c9fe7](https://github.com/iampjgb/verbo/commit/0f8c9fe7605549122162b835b7f355aaff5fc644)  
**Status:** Planning and acquisition proposal. No source files are ingested, no legal approval is claimed, and no runtime changes or deployments are included.

## 1. Position relative to existing work

Read this as a source-specific addendum to [PR #304: Logos gap analysis](https://github.com/iampjgb/verbo/pull/304) and [PR #314: open library expansion](https://github.com/iampjgb/verbo/pull/314). Both were open when inspected. Reuse their acquisition, rights and architecture work; do not create duplicate implementation tickets or build a second reader/catalog. [PR #364: v308 audit](https://github.com/iampjgb/verbo/pull/364) identifies outstanding integrity, offline and performance gates. These should precede broad content rollout.

The v308 audit recorded eight translations, eleven commentary collections, five dictionary listings, five classics and two research editions. At the newer branch baseline, `data/` and `data/books/` were rechecked. The eight Bible directories (BSB, KJV, WEB, ADB, ASD, CEB, ILO, HIL), interlinear, lexicon, concordance, cross-references, maps, original-language data, ISBE, Smith's, Dictionary of Bible Themes data and five EPUBs exist. This is repository presence, not an independent completeness or rights audit.

Existing classics:

- Josephus, *Antiquities of the Jews* and *Wars of the Jews*;
- Augustine, *Confessions*;
- Spurgeon, *Morning and Evening*;
- Bunyan, *Pilgrim's Progress*.

Relative to #314: WEB, Cebuano/Ilocano/Hiligaynon resources, ISBE and DBT data, and *Wars* must now be reconciled against the existing implementation instead of reimported. Do not mistake a repository data file for a guaranteed visible/downloadable catalog entry. Earlier proposed entries can be pending even if planned; confirm installed resource IDs, book coverage, editions and licenses at the start of each phase.

## 2. Newly specified research sources

These candidates add source detail beyond the previous roadmaps. No dedicated shipped collection for these sources was identified in the inspected data tree; embedded references or user-imported books were not exhaustively checked. Source links are license/discovery evidence, not approval to ingest all contents.

| ID | Source and authority | Candidate license / restriction | Native integration | Priority |
|---|---|---|---|---|
| R01 | [Met Open Access](https://www.metmuseum.org/hubs/open-access), [Collection API](https://metmuseum.github.io/) | CC0 only for designated open-access media/data; verify object-level image rights | Archaeology: accession, date/range, place of origin, material, artifact photo | P1 |
| R02 | [Smithsonian Open Access](https://www.si.edu/openaccess/faq), [developer tools](https://www.si.edu/openaccess/devtools) | CC0-designated assets; metadata rights do not imply media rights | Museum and artifact cards; selected cleared 2D/3D media | P1 |
| R03 | [Pleiades ancient gazetteer](https://pleiades.stoa.org/home/copyright), [citation guidance](https://pleiades.stoa.org/help/how-to-cite-pleiades) | CC BY 3.0. Retain contributors, stable place URIs and attribution | Enrich existing places and atlas; no second mapping engine | P1 |
| R04 | [Sefaria](https://www.sefaria.org/), [edition-specific licensing guidance](https://help.sefaria.org/hc/en-us/articles/18490043237148-How-to-Find-and-Understand-Licensing-or-Copyright-Information) | Varies by individual language/version. Select explicitly reusable editions only; link-only if unknown | Targums, Mishnah, historical Jewish interpretation, citation-level context | P2 |
| R05 | [ETCBC Dead Sea Scrolls](https://github.com/ETCBC/dss/blob/master/docs/about.md) | Data CC BY-NC; code MIT. Do not transfer code license to text. Non-commercial only; translations/photos are separate | Manuscript transcription, morphology, fragment identifiers and cautiously reviewed biblical parallels | P2 |
| R06 | [Oracc](https://oracc.museum.upenn.edu/doc/about/aboutoracc/), [reuse guidance](https://oracc.museum.upenn.edu/doc/help/visitingoracc/reusingoracc/index.html) | Default CC BY-SA 3.0; project-specific exceptions and image restrictions | Ancient Near Eastern documents: Babylonian/Assyrian historical context, royal inscriptions | P2 |
| R07 | [Papyri.info DDbDP](https://www.papyri.info/docs/ddbdp) | Data CC BY, code GNU GPL; verify version and separate translations/media | Documentary papyri: Koine usage, letters, contracts, ancient institutions | P2 |
| R08 | [First1KGreek](https://github.com/OpenGreekAndLatin/First1KGreek) | Repository CC BY-SA 4.0, review individual TEI rights | Original Greek literary corpus and historical language search | P3 |
| R09 | [Tyndale Bulletin](https://www.tyndalebulletin.org/about) | Volume 72 onward CC BY-NC-ND; earlier articles have separate terms. Link or preserve only permitted unmodified originals, no derivative distribution without permission | Academic bibliographic discovery, article links, eligible original PDFs | P2 |
| R10 | [SBL Press open resources](https://www.sbl-site.org/about-us/welcome/) | Open access does not prove redistribution. Check license for each article/book; link-only by default | Scholarly articles, TC textual criticism, ANEM and IVBS books | P3 |
| R11 | [Open English Bible](https://openenglishbible.org/), [CC0 source repo](https://github.com/openenglishbible/Open-English-Bible) | CC0; incomplete OT, verify current release coverage | Optional modern translation, missing books visibly labelled | P3 |
| R12 | [Perseus canonical texts](https://github.com/PerseusDL/canonical/blob/master/README.md) | Repository default CC BY-SA 3.0 US unless otherwise indicated; verify current repo/file license, honor obligations including credit and offering modifications back where required | Roman/Greek historical source corpus and stable CTS references; extend existing Josephus method | P1 |

**Terminology:** P1 = highest resource-development priority after release gates; P2 = second wave; P3 = specialized/later. None is an app-release severity or measured score.

### Candidate archaeology collection

Start with no more than ten items whose exact images and metadata are cleared and whose verse/entity links are editorially reviewed. Candidate examples (not a claim that the listed institutions hold the artifacts or that every photograph is freely licensed):

- Merneptah Stele — historical Israel;
- Tel Dan Stele — inscription commonly associated with the House of David;
- Cyrus Cylinder — Persian imperial context, not a direct record of Ezra's decree;
- Pilate Stone — Roman Judea;
- Lachish reliefs — Assyrian conquest of Lachish;
- Great Isaiah Scroll — manuscript history.

For artifacts with rights not established, display original editorial metadata and a link to the holding institution; no image mirroring. Distinguish original objects, replicas and artistic reconstructions. Use uncertain dates, readings and disputed attributions honestly. Do not market an artifact as proving a theological claim.

### Specific older proposals to carry forward without duplication

| Track | Representative resources / verified discovery points | Next action |
|---|---|---|
| Septuagint | [English Brenton](https://ebible.org/find/show.php?id=eng-Brenton) and [Greek Brenton](https://ebible.org/bible/details.php?id=grcbrent) explicitly identify these editions as public domain; [LXX2012](https://ebible.org/details.php?id=eng-lxx2012) modernizes Brenton spelling/usage | Pilot USFM or structured text and dedicated canon/versification; compare Hebrew OT and LXX, not silent replacement |
| Early Christianity | [CCEL Early Church Fathers](https://www.ccel.org/fathers.html); Clement, Ignatius, Polycarp, Didache, Justin, Irenaeus, Origen, Eusebius, Athanasius, Chrysostom, Jerome, *City of God* | Check [CCEL copyright policy](https://www.ccel.org/about/copyright.html): asks for permission to republish CCEL editions/commercial use. Obtain permission or use independently cleared historical editions. Deduplicate `Confessions` and Catena Aurea |
| Roman/Jewish history | [Tacitus Annals 15.44, Church/Brodribb](https://beta.perseus.tufts.edu/urn:cts:latinLit:phi1351.phi005.perseus-eng2:15.44/); [Histories I–II](https://www.gutenberg.org/ebooks/16927) (not complete Histories); Philo, Suetonius, Pliny, Herodotus, Plutarch, Strabo; Josephus *Life*, *Against Apion* | Pin actual text/edition, keep surviving gaps and section numbering; contextualize ancient authors and later interpretations |
| Sermons | [Spurgeon chronological index](https://archive.spurgeon.org/index/cindex.php), [Gleanings among the Sheaves](https://www.gutenberg.org/ebooks/42657) (extracts); Metropolitan Tabernacle Pulpit and New Park Street Pulpit historical editions, Wesley, Edwards, Luther, Whitefield | Index independently verified full historical sermon editions by passage, title, series/number, date and topics. No wholesale scraping of a modern site; do not claim extracts are full sermons |
| Theology and doctrine | [Calvin Institutes vol. 1](https://www.gutenberg.org/ebooks/45001), [vol. 2](https://www.gutenberg.org/ebooks/64392); Hodge, Edwards, Luther, Owen, Aquinas and historic confessions | Verify precise editions and jurisdiction, maintain author/translator/tradition attribution; distinguish viewpoints |
| Jewish/intertestamental | Targum Onkelos, selected Mishnah and Talmudic literature; Enoch, Jubilees, Tobit, Sirach, Maccabees | Verify language/version/edition. Clearly label canonical, deuterocanonical, pseudepigraphal and historical material according to relevant traditions; never present all as equivalent Scripture |

## 3. Proposed acquisition sequence

1. **Preparation:** reconcile #304/#314 and existing resource IDs; implement the rights/provenance registry and resolve #364 integrity/offline gates. Preserve the existing app-shell size budget.
2. **Pilot historical pack:** one English/Greek Septuagint pair and one independently cleared ancient history edition (Tacitus); pilot an Early Church Fathers volume if rights are resolved. Keep downloadable.
3. **Archaeology & geography:** curated CC0 Met/Smithsonian records; reconcile Pleiades against existing map/place IDs and OpenBible data; show match confidence and conflicting identifications.
4. **Sermons & theology:** verified historical editions with passage indexes; pilot one sermon volume and one theology work.
5. **Jewish/ANE & manuscripts:** selected Sefaria, Oracc, DDbDP and ETCBC resources gated by license and canon/fragment mapping. Non-commercial content must be separable and never migrated into commercial builds without suitable rights.
6. **Journals & specialized corpus:** bibliographic links followed by individually cleared downloadable documents; introduction of First1KGreek and OEB only after coverage and performance review.

Use one implementation PR per coherent pilot; no need for an all-at-once data dump. Each phase must establish actual pack sizes, index counts and device metrics before expanding.

## 4. Data contract and integration guidance

Reuse Verbo's current reader, Library, Search, verse drawers, entity cards, backup and offline manager. A compact metadata catalog may be delivered separately from the content, but don't create a second catalog or duplicate existing user data.

- **Resource:** stable ID; title; type; edition/series; author/editor/translator; publication date, language; source URL and stable external ID (CTS URN, Pleiades URI, museum accession, papyrus or manuscript siglum); rights status.
- **Rights:** text/translation/transcription/image/audio rights separately; license identifier and version, license evidence URL and retrieved date, exact source revision/hash, notices/attribution, changes, allowed distribution territories and use contexts, documented reviewer and decision. Unknown or restricted assets cannot become downloadable defaults; don't send them to external AI, narration or indexing services unless licensed for that use.
- **Anchors:** source-native volume/book/section/page/fragment; Scripture references with explicit canon/versification; topic/lemma/place/person associations, mapping provenance/confidence. Preserve original source numbering; verified aliases only; separate interpretive connections from primary text.
- **Pack:** immutable versioned manifest; source SHA-256 and pack SHA-256, compressed and unpacked size, file inventory, dependencies and minimum app version; install/remove per resource; no large app-shell precaching.
- **Document handling:** sanitize HTML/EPUB/TEI converted content; reject unsafe URLs, executable payloads, malformed archives, oversized or inconsistent decompression; stage downloads/restores and commit atomically. Apply current archive fixes before importing more untrusted documents.
- **Search:** selected title/author/subject/verse search works against metadata even if content isn't downloaded; full text only when appropriate index is available and license permits. Downloaded eligible materials work in airplane mode.
- **UI:** extend existing categories (Ancient History, Church Fathers, Theology, Sermons, Archaeology, Jewish Literature, Manuscripts, Academic Journals and Original Languages) as meaningful inventory arrives. Cards show actual availability, size, source/edition, license and single primary action; keep existing design tokens, bottom drawer and gestures. Artifact presentation includes holding institution, image credit, date and uncertainty; manuscript display uses clear lacunae/uncertain reading labels.
- **API:** no secret keys in public HTML or Git history. For live providers follow official API and caching terms, no permanent copy of protected Bible texts or images under display-only grants. Prefer build-time acquisition of licensed datasets (pin source and provenance) instead of live dependencies. Do not bypass rate limits or data-use terms.

## 5. Acceptance checklist for future implementation PRs

- [ ] Reconcile catalog against current branch; document what is missing versus already shipped or proposed; no duplicate editions unless distinct research value is described.
- [ ] Exact artifact-level license/territory, provenance, version and checksum verified; attribution displayed for each resource/asset. Unknown rights -> external link, not local pack.
- [ ] Validate complete available coverage, references and canon/versification mapping; report gaps, selected excerpts, disputed claims, translation source and incompatible numbering. No invented links, quotes, text or false completeness.
- [ ] Gold tests: Brenton Psalm numbering and Greek additions; Tacitus Annals 15.44 stable citation; an Apostolic Fathers chapter reference; artifact/verse link with uncertainty; a Pleiades place match; an unapproved image rejected; a noncommercial pack excluded from a commercial release.
- [ ] CI validates manifest schema, source and pack hashes, duplicate IDs, broken anchors, incompatible rights, dangerous archive/markup, compressed/uncompressed limits and missing files.
- [ ] User can search, open, download, retry, cancel, remove and reopen licensed resources without compromising existing notes/highlights/read positions; survive interruption, storage quota failure and corrupted downloads.
- [ ] Verify zero network requirement for installed eligible content, cold offline restart and offline updates, explicit online-only labels, no unapproved caching.
- [ ] Test mobile/desktop, light/dark, text zoom, focus restoration, keyboard and VoiceOver/TalkBack; ensure Library filters do not clip; verify existing Bible reader, compare, exegesis, and search regression suite.
- [ ] Benchmark startup, search, peak import memory, download size and storage before/after on representative physical devices; no unsupported claims of improved performance. Block content pack release on unresolved integrity regressions.
- [ ] Verify no unexpected network transfer, preserve user privacy, and provide release notes and known gaps. Do not publish automatically just because this proposal is merged.

## 6. Decisions requested in review

- Confirm whether Verbo will remain non-commercial; until then, keep NC/ND content outside default offline packs.
- Confirm whether to start with the Septuagint + Tacitus pilot or the archaeological museum pilot.
- Agree to a verified provenance and per-resource licensing gate before adding new packs.
- Reconcile earlier PRs to avoid parallel implementations. Link subsequent PRs to this document and #304/#314; treat this document as proposal-only.

The value is not a raw ebook count: it is trustworthy cross-referenceable historical, textual, linguistic and scholarly evidence from a Bible passage, with rights and uncertainty made visible.
