# Verbo v3 — Comprehensive re-audit (v343)

**Audit date:** December 28, 2026 (Asia/Manila)
**Live application:** https://iampjgb.github.io/verbo/v3/ — About reported Version 343, December 28, 2026, up to date.
**Audited branch & source:** v3, commit `082a7ae0eefdf8355758e2d04f39d4f0c5ee3264` ([PR #403](https://github.com/iampjgb/verbo/pull/403), merged 22:07:12 PHT).
**Baseline:** v308, `baf7391557241ef55a503b474dfa5e68e3ef2f0c` (December 27). Branch comparison: 94 commits ahead, 0 behind, 25 changed files returned, 35 application version increments.

## 1. Executive assessment

**89/100**, previously 88/100 (v308), 84/100 (v294), 78/100 (v265). Continued controlled alpha is reasonable using test data and independently retained backups. Do not give a broad public readiness guarantee or encourage people to keep their only copy of important notes here yet. The newest notebook, handwriting and linked Study flows are genuine improvements, but they materially increase the data-consistency and real-device testing requirements.

|Area|Weight|v265|v294|v308|v343|Change vs v308|
|---|---:|---:|---:|---:|---:|---:|---:|
|UI/UX|15%|78|86|90|93|+3|
|Accessibility|10%|82|85|88|90|+2|
|Functionality|20%|89|93|95|96|+1|
|Offline reliability|20%|75|82|88|89|+1|
|Security, privacy, data integrity|15%|70|82|86|85|-1|
|Performance|10%|64|64|64|64|0|
|Testing and maintainability|10%|81|91|95|96|+1|
|Weighted total|100%|77.7|84.2|87.7|88.7|+1.0|

Same weighted, judgmental rubric as before. Performance remains unchanged without comparable performance measurements; source-byte growth is a risk indicator, not a measured slowdown. No security certification, rights clearance, screen-reader compliance certification or physical-device stress pass implied.

## 2. Deployment, test evidence and methodology

- [Merged validation run 52311522172](https://github.com/iampjgb/verbo/actions/runs/52311522172) completed successfully. [File checks log](https://github.com/iampjgb/verbo/actions/runs/52311522172/job/161783054636) explicitly shows version v3-proto-343-tidy-start, 9 inline scripts, SW, support JS, version, manifests, cached shell and core JSON, plus test-shard allocation passed. Merge browser jobs skipped, since **identical Git-tree files passed** on [PR run 52309851874](https://github.com/iampjgb/verbo/actions/runs/52309851874). Do not count this as a second independent browser run.
- PR run: 5/5 browser shards succeeded (app 1/3, 2/3, 3/3; drawers 1/2, 2/2). File checks and aggregate release checks also green. Logs were inspected, not merely status badges.
- [App 1/3](https://github.com/iampjgb/verbo/actions/runs/52309851874/job/161777615460): Home, journal, note persistence, backups after simulated crash, document rejection, search to exact verse, research/dictionaries, swipes, handwriting and writing tools, two side pages, notebook shelf, shapes, linked Study, alpha onboarding. Selected contrast tokens and measured touch controls passed at 320–1024 px. Not a physical-device accessibility audit.
- [App 2/3](https://github.com/iampjgb/verbo/actions/runs/52309851874/job/161777615432): search counts, accessibility, slow chapter handling, taxonomy match, two windows keeping highlights, CSP, wide filters, actual service-worker offline John 1 reload, cache eviction/reconciliation, original language and Filipino headings, memory verses.
- [App 3/3](https://github.com/iampjgb/verbo/actions/runs/52309851874/job/161777615490): text-first restore with collision/retry, restore preflight cancel and quota selection, large ZIP/locked/repacked/damage/repeated restore. 27 MB synthetic media fixture; not 250–400 MB real-device evidence. Text-first collision test explicitly covers JSON and plain ZIP using small image/drawing fixtures, not a locked >25 MiB same-size collision. 
- [Drawer 1/2](https://github.com/iampjgb/verbo/actions/runs/52309851874/job/161777615444) and [2/2](https://github.com/iampjgb/verbo/actions/runs/52309851874/job/161777615475): five theme/viewport/text-size combinations across Paper, White and Dark, people/places/events/things/maps/journeys/lexicon/concordance and journal.
- Independent live desktop inspection (1363×936) of deployed v343; navigation/preferences/recent-search and reading-place state changed through normal use. No existing notes, attachments, highlights, backups, or production files were edited/deleted. Existing synthetic QA devotion/highlight present from prior audit. No app-origin errors in sampled logs; extension-only errors excluded.
- Independently executed bounded Node probes of exact extracted current functions and mocked browser storage/worker dependencies using synthetic data only. Not a live exploit, device stress test or end-to-end recovery certification.

### Direct UI smoke results

|Flow|Result|Evidence/qualification|
|---|---|---|
|Version and Home|PASS|About v343 up to date; Home Continue, Getting started, devotion, memory, trivia and chapter context visible.|
|Library taxonomy|PASS|6 Dictionaries including Dictionary of Bible Themes; all wide filters visible.|
|Library focus on re-sort|PASS|Opened ISBE when not first and recent order changed; after Close, document.activeElement belonged to ISBE (v308 returned to Tyndale). Background focus briefly appeared on Tyndale before dismissal; verify focus is trapped when dialog opens with screen reader.|
|Journal and notebook shelf|PASS, visual navigation only|Journal All/Devotions/Notes/Margins and Notebooks; Covers/List, new notebook and options clearly visible. Did not write/delete existing notes.|
|Split view|PASS, scoped|Reader left, Journal right loaded; per-pane Linked/On its own and cross-page link options. Show Study beside Bible opened Greek words at John 3:1; Next verse produced John 3:2 and left reader scrolled. Close right restored single page.|
|Search|PASS settled results; transient ambiguity|Nicodemus search settled at 14 results, 5 BSB verses. Result John 7:50 opened preview and Open chapter boxed exact verse and marked word. First attempted click while suggestion list was still open navigated to John 3:1 instead; not reproduced once settled, so investigate suggestion/result pointer and focus races rather than declaring a confirmed general wrong-verse bug.|
|Offline settings|PASS status screen only|Ready offline; 52 MB in audited profile, ~153 MB optional additional downloads; 2/11 commentaries, 4/6 dictionaries saved. No actual offline toggle on live profile. Actual offline reload verified in CI.|
|Console|PASS in observed scope|No application-origin error observed in sampled logs; browser extension messages excluded.|
|Security/backup data manipulation|NOT run on deployed data|Synthetic local probes and reviewed CI only.|
|Phone/tablet physical use|NOT TESTED|CI desktop Chrome with viewport simulations; previous PR bodies report local Chromium/WebKit checks; this is not independent WebKit/real Safari/Apple Pencil execution.|

Visual refinements: notebook covers are attractive, chapter navigation and verse highlight treatment improved, Study panel clear and informative. At desktop width the split Study action rail has a horizontal scrollbar and partially visible control; tab rail has an explicit next arrow. Consider priority actions visible, overflow menu and responsive wrapping. Notebook shelf currently has a large gap before Recently deleted when sparse. Consider a compact shelf on sparse desktop and an inline Explain/Feedback route for alpha testers. These are UX polish, not release blockers.

## 3. Prior finding remediation matrix

|ID|v308 finding|v343 status|Evidence and remaining work|
|---|---|---|---|
|A01 P1|EPUB/DOCX archive validation|PARTIAL (important fix)|v309 rejects CRC 0 mismatch and unsupported compression; independently reproduced both rejections. Duplicate names still last-entry-wins in both parsers; strict structure, flags/entry limits and total decoded-size budgets still needed.|
|A02 P1|Large backup memory and preflight|PARTIAL, improved|v312 preflight allows Notes only, full restore, cancellation and low storage warning; CI reads <2 MB before asking for 27 MB fixture. Legacy JSON still whole-file parse/base64; ID-only presence estimate misses collisions; locked files and many chunks still need physical memory testing. ZIP32 count/size constraints.|
|A03 P1|Cross-store crash-safe restore|PARTIAL, improved|v309 persists localStorage postimages with notes in IDB, bkMend replays missing highlights after committed IDB; CI simulates postcommit localStorage loss. Reverse crash direction (localStorage writes before IDB transaction commits) still lacks durable preimage/commit marker and physical kill tests.|
|A04 P1|Lost book deduplication|RESOLVED IN TESTED SCOPE|Previously fixed v298, current CI again confirms lost book recovery. Same-name/size fallback risks for missing legacy data remain.|
|A05 P1|Offline cache readiness/migration|PARTIAL|Core eviction/recheck tested. v343 prefetches original language data for current book and graceful image failure. Persisted readiness reused initially; warm not awaited in activation. Cache-first same-path stale mock reproduced. Data lock v5 unchanged common hashes (1853→1858, five additions); no specific stale changed data in this transition.|
|A06 P2|Audio Range/seek|OPEN/PARTIAL|Current mocked service worker gives HTTP 200/full 10 bytes (no Content-Range) for cached Range request bytes=2–4. Existing audio timing CI is mocked; actual downloaded seek on iOS remains unproved.|
|A07 P2|Oversized covers/clipped wide filters|RESOLVED IN TESTED SCOPE|CI layout sizes; live wide library filters in view.|
|A08 P2|Taxonomy/download state/focus return|RESOLVED IN TESTED SCOPE|v309 stable-ID focus return checked live; v310 dictionary counts and Offline groups aligned, six dictionary cards now shown. Pending screen-reader modal focus.|
|A09 P2|Search loading/reader alignment|RESOLVED IN TESTED SCOPE + follow-up|v309/311/313–318; CI slow search, filters, direct reference and exact verse; live settled John 7:50 opens boxed verse. Investigate transient suggestions interaction.|
|A10 P2|Device accessibility|PARTIAL|CI has contrast, 44px selected targets, Escape, large text; native screen reader, iOS zoom/gestures and tool discoverability pending. Margin Bible globally disables browser zoom while active (canvas zoom is provided), assess accessible alternative.|
|A11 P2|Performance/stress|OPEN|Raw index 3,435,040→3,756,218 bytes (+321,178, +9.35%); monolithic app loaded in same-origin iframe with each split page. CI five shards improve release feedback, not app responsiveness. No real-device performance baseline.|
|A12 P2|CSP/backup protection/branch controls|PARTIAL|CSP blocks injected scripts/connections in CI, locked backup wrong password passes regression; unsafe-eval still present in compiler policy and rights of broad media host policy to review. Branch rulesets not independently checked today. Locked backup identity and plaintext-default concerns (C01).|
|A13 P2|Resource license/provenance registry|OPEN|About provides rights attributions, not a machine-readable item/edition/version/hash/territory/permission registry or individual content verification.|
|B01 P1|Text-only then complete restore collision|PARTIAL / NEW VARIANT|v311 stable ID plus plain ZIP CRC and JSON fixtures resolve ordinary documented tests. Locked ZIP comparison accepts same-size >25 MiB or any read error as same. Equal-timestamp remap remains skipped by bkJoinMeta. See C01.|

## 4. New findings, independent local reproductions, remedies

### C01 — P1: locked ZIP restore wrong attachment identity (B01 remaining variant)
Source [index lines 5183–5196](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L5183-L5196); [merge lines 3546–3548](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L3546-L3548). The light restore code declares a locked attachment identical if the existing Blob has the same declared size and exceeds 25 MiB. It also returns true if decrypt/read fails. Exact isolated function tested with two synthetic Blobs, each 26,214,401 bytes, differing in every byte: comparator returned true, while bkSame returned false. On a small file where take() throws, comparator returned true. Equal-timestamp note merge separately kept old attachment link (direct probe).
 
Likely consequence: Notes only initially binds to wrong local file, and a subsequent full restore creates a new file ID for the correct bytes but equal-timestamp note merge may retain old link. This whole cycle is inferred from source plus reproduced components, not independently run end to end.
 
**Acceptance:** put authenticated byte digest/length into encrypted backup index (avoid leaking unencrypted content digests); for old locked backups conservatively treat identity as unknown and assign stable unresolved reference; never declare a failed read or same size equal. Add collision fixtures for >25 MiB, small decrypt errors, same-ID differing media, text-only then full, repeat restore, current note modified before full, both legacy and ZIP. Preserve local object and backup object and rebind only an unchanged restored note or explicit mapping metadata.

### C02 — P1: stale note list overwrites newer edits in another pane
Source [notesPut 6635–6654](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L6635-L6654). Navigator Locks serializes requests but notesPut only merges unknown IDs; for known IDs it writes the caller's entire list without checking stored revision. BroadcastChannel updates are asynchronous and skip open editors. In isolated exact method probe with mocked storage and lock: DB note A timestamp 20, note B timestamp 1; stale pane submits A timestamp 1 plus changed B timestamp 30. Final DB has A timestamp 1 (newer content lost), B timestamp 30. No real user's note affected. The scenario is particularly relevant with the new split layout.

**Acceptance:** transaction-level per-note patch with base revision, preserve newer unrelated records; explicit conflict copy/merge for same-ID simultaneous changes, durable deletion tombstones and same approach for folders/margin notes. Test two panes, separate tabs, disabled Web Locks, stale snapshots, edits and deletes, concurrent restore, reload and offline. Verify after closing/reopening that each change survives.

### C03 — P2: erased margin handwriting label can return during restore
Source [mbJoin lines 3863–3865](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L3863-L3865). The function filters incoming deleted strokes against the local tombstone map, but independently merges wd (manually added words) by string concatenation/substring. Exact isolated fixture: local stroke deleted, older backup still contains stroke & wd; merged stroke list remains empty but wd becomes "erased text". UI may or may not surface stale words depending on later validation; persistent metadata inconsistency reproduced. Use per-mark IDs and versioned annotation text/tombstone, remove stale labels when no linked stroke survives. Test erase all, partial erase, rename, older/newer backup, search and re-save.

### C04 — P2: phone landscape behavior conflicts with installed PWA configuration
[index line 16](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L16) attempts portrait orientation lock for phones. [Phone manifest](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/manifest.webmanifest) explicitly specifies portrait; tablet manifest does not. v329 described phone landscape layout and no upright lock, and CI tests sideways browser layouts; installed phone can behave differently. Align manifest and start-up logic with desired phone support, or explicitly document portrait-only installed mode. Test rotation while pen down, devotions and restoration of reading place on real devices. No actual installed-device orientation failure asserted.

### C05 — P2: duplicate archive names and bounds
Source [zip parsers lines 2881–2900](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L2881-L2900). Exact local valid archive accepted; CRC 0 mismatch and unknown method rejected (A01 improvement). A tiny synthetic archive containing two entries called backup.json was accepted by both parsers, with second entry selected. No content exploitation needed. Duplicates should be rejected; validate local/central header agreement, flags, offsets, path/name limits, file count, compressed/uncompressed/cumulative sizes, text encoding and CRC. zipJoin uses 16-bit counts and 32-bit offsets; check before writing. Limit output before allocation rather than trusting declared decoded size. CI fixtures include duplicate manifest, malformed boundaries and quota/cancel.

### C06 — P2: development-only three-page load test still exposed
[three-test.js](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/three-test.js) accessible using query even though v343 removed button. Its three app instances execute ordinary app initialization with a memory-only localStorage shim (not all IndexedDB/CacheStorage effects), and the benchmark measures animation frame gaps and page survival, not heap or peak memory. It states nothing is saved except its own marker; source does not guarantee full storage isolation. Do not run on existing user data. Move to dedicated QA route/build and isolated test DB/cache, measure real memory and capture error conditions; do not expand to three live panes until real tablet pressure tests pass. 

### C07 — P2: narrow-pane Study action overflow and alpha feedback
Live desktop right Study panel action rail clipped to partial last control, horizontal scroll available. Tabs have a next arrow; actions do not offer the equivalent discoverability in inspected state. Keep primary actions accessible, add overflow control (with labels and accessible focus), test at minimum split widths, 200% font and dark. Make alpha feedback one click in app with optional diagnostics consent. Avoid collecting journal content with feedback.
 
### C08 — P2: backup preflight can undercount collision storage
[lines 5146–5152](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L5146-L5152) checks only whether IDs exist, not whether they match backup content. If IDs present but bytes differ, it can omit the preflight entirely and later allocate duplicate copies; a source-inferred capacity risk. Count unverified/colliding entries conservatively and show an accurate estimate/choice before heavy decoding. Include low-space repeated restore fixtures.

## 5. Independent test summary

|Synthetic probe|Result|
|---|---|
|Book ZIP normal stored entry|Accepted|
|Book ZIP invalid CRC declared 0|Rejected (fixed)|
|Book ZIP unsupported method|Rejected (fixed)|
|Book ZIP duplicate name|Accepted, last entry wins|
|Backup ZIP duplicate name|Accepted, last entry wins|
|Locked same-size different >25 MiB files|Incorrectly considered equal|
|Locked small file with read/decrypt error|Incorrectly considered equal|
|Equal timestamp note with changed attachment reference|Older local ref kept|
|Concurrent stale list saving another note|Newer unrelated note reverted in mock|
|Margin merge, erased stroke and label in older backup|Stroke stayed erased; label restored|
|Cached audio Range 2–4 mock|HTTP 200, no Content-Range, full 10 bytes|
|Cache-first existing data URL mock|Old content, zero network calls|

No real personal data or malicious traffic used; all local fixture tests are extracted-function checks. Do not extrapolate to confirmed real user data loss or comprehensive end-to-end tests.

## 6. Performance, stress, offline and maintenance roadmap

Priority: instrument before further expanding the app. The source size is raw (not compressed network bytes). Frames each initialize an independent app instance, so repeated fetch/cache, parse, JS heap, event listeners and search loads must be measured. CI shards validate behavior quickly but do not measure experience.

|Scenario|Proposed test and release gate|
|---|---|
|Cold/warm startup|Chrome dev and iPhone/Android PWA on low-memory hardware; record LCP, INP, CLS, total JS/parse/event-loop delay, peak heap/device memory, time to reader and notes. Suggested p75 goals LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1; choose specific budgets from baseline.|
|Single vs two vs three panes|Identical reading/Study/search/notes sequences on physical iPad; measure startup, per-frame memory, dropped frames, app kill/recovery, power. Three-pane feature remains a test, not complete.|
|Large journals|1k/10k synthetic notes, handwriting strokes, highlights and bookmarks; search, folder shelf, edits, scroll and backup. Profile save latency and prevent lost records.|
|Backup|25/100/250/400 MiB synthetic fixtures where device supports them, encrypted/unlocked, corrupt, duplicate IDs, damaged metadata, quotas and cancellation. Measure peak memory and consistent content hashes after restore.|
|Interruption|OS kill before localStorage update, after local changes before IDB commit, after IDB commit before marker and before UI success; commit or roll back as one logical transaction.|
|Offline|First install incomplete, reconnect, lost cache, v308→v343 update interruption, BSB/core offline, optional original language cached vs uncached, image retry and font fallback. Distinguish core readiness from optional packs.|
|Audio|Streaming/downloaded all three readers, byte-range and offline seeking, pause/background/lockscreen/vendor CORS and actual recordings, not mock playback alone.|
|Device UX & accessibility|VoiceOver, TalkBack, Apple Pencil and finger handwriting, 200% text, Reduce Motion, contrast, 44-point targets, focus order, landscape, keyboard, zoom and large titles in notebook covers.|
|Source/license|Per-resource origin/edition/date/download URL, author/publisher, permission/license, territory, attribution text, transformation, checksum; distinguish licensed data from merely publicly viewable resources.|
|CI/release|Require green v3 release checks and review through branch rules; version pin workflows and retain results. Add browser engine/device matrix and named regression tests for new findings. Branch protection not independently verified today.|

## 7. Resource and release-change assessment

- v309–313: bulk of remediation for prior restore/document/search/focus findings; v310 Dictionary of Bible Themes inclusion and offline taxonomy.
- v314–318: language-specific headings, compare per-language titles, memory verse progress, filter arrows, verse marking, pen thickness/emoji, correct book-reference verse mapping.
- v319–330: note and devotion editing tools, handwriting, swiping, side-by-side reading, shared drawing tools, page controls and grouped margins.
- v331–343: notebook covers, per-note paper, separate folders/notebooks and shelf, one-page phone layout, linked Study, manual handwriting words in Search (not OCR), alpha setup, offline language/image handling.
- Data-lock v5: 1,853 → 1,858 file fingerprints; five new files (emoji1.json, heads-asd.json, heads-ceb.json, heads-hil.json, names-tl1.json), no deletions and no hash changes among prior entries. Eight Bible translation packs, 11 commentary and six dictionary listings. Source attribution quality improved but not separate copyright or theological review. No broad new Spurgeon sermon library or modern copyrighted translations verified from this release comparison.
- Recent planning PRs #392, #393, #394 remain draft/open in observed list; separate notebooks and manual labels implemented, three-page production feature and automatic handwriting recognition not established.
- Onboarding advises Home Screen install on iOS and backup before migration; live desktop Getting started shows three options, menu no longer displays Cell groups. In-app feedback remains planned.

## 8. Prioritized next-release acceptance

**P1 before broad alpha/beta expansion:** C02 stale-pane saves; C01 locked attachment identity; A03 both crash directions; A02/C08 preflight + memory; A01 archive bounds; A05 verified cache readiness. Data recovery must be reproducible without data loss.
 
**P2 following P1:** C03 erase/restore labels; C04 actual orientation; A06 offline audio seek; C05 strict duplicate names and archive limits (raise severity if ambiguity affects restore identity); C06 isolated load test; C07 overflow and feedback; A10/A11 actual-device accessibility/performance; A12/A13 security controls and rights registry.

Suggested organized release PR sequence (not created):
1. Data integrity: transactional note-level merge + two-stage restore, authenticated file identity and durable recovery.
2. Offline/archive: deduplication and strict ZIP parser, capacity preflight, manifest/readiness and audio Range.
3. Mobile accessibility and performance: responsive pane actions, orientation, real-device smoke/stress, feedback.
4. Legal/resource manifest and release governance.

## 9. Evidence links

- [v343 audited source](https://github.com/iampjgb/verbo/tree/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264), [v343 release PR #403](https://github.com/iampjgb/verbo/pull/403), [comparison v308…v343](https://github.com/iampjgb/verbo/compare/baf7391557241ef55a503b474dfa5e68e3ef2f0c...082a7ae0eefdf8355758e2d04f39d4f0c5ee3264).
- [Current smoke suite](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/tools/ci/smoke.py), [workflow](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/.github/workflows/v3-validation.yml), [PR exact-tree CI](https://github.com/iampjgb/verbo/actions/runs/52309851874), [merge CI](https://github.com/iampjgb/verbo/actions/runs/52311522172).
- [SW](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/sw.js), [data lock](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/tools/ci/datalock.json), [CSP](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/tools/ci/csp.py).
- [Restore IDB and localStorage recovery](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L5221-L5246), [bkMend](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L5304-L5308), [handwriting words](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L11357-L11360).
- [Linked Study PR #396](https://github.com/iampjgb/verbo/pull/396), [split link controls #398](https://github.com/iampjgb/verbo/pull/398), [three-page QA #399](https://github.com/iampjgb/verbo/pull/399), [notebooks #400](https://github.com/iampjgb/verbo/pull/400), [shelf #401](https://github.com/iampjgb/verbo/pull/401), [manual handwriting words #402](https://github.com/iampjgb/verbo/pull/402).

**Conclusion:** v343 is materially more capable and polished than v308, but full release readiness is constrained by persistence and device risk. Avoid more feature expansion until the highest impact failures are covered by regression tests. This is a read-only audit of source and CI plus normal live navigation and isolated mocks; no code, PR, or deployment modifications were made.
