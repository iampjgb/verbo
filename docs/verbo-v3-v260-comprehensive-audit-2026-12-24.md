# Verbo v3 — comprehensive webapp audit (v260)

**Date:** 2026-12-24, Asia/Manila  
**Deployment:** https://iampjgb.github.io/verbo/v3/  
**Source:** [v3 @ bc721fd14167305ba280984f561064768ccd3dc3](https://github.com/iampjgb/verbo/tree/bc721fd14167305ba280984f561064768ccd3dc3)  
**Release:** v260, service worker `v3-proto-260-factrefs`, DATA_V 5. Live About screen identifies version 260.
**Related planning:** [PR #304 — Logos resource gap and e-Sword resource discovery](https://github.com/iampjgb/verbo/pull/304). This audit is separate from the resource roadmap.

## Executive decision

**Conditional alpha readiness; not yet broad production/offline-first readiness.** The core reading/study experience is compelling and the exact release's CI is green. Independent testing uncovered false or inconsistent resource availability states, cache lifetime and invalidation issues, archive integrity and import resource-budget gaps, and a potential restore conflict/data-loss path. Treat these as release blockers for reliable large libraries. Do not advertise every resource as offline unless that resource is verified present. Do not expand the catalog substantially until the P1 reliability gates are met.

No app code, user files, credentials, deployed configuration or library resources were changed. The original Paper theme and One pane reader layout were restored after live UI inspection. Navigation and search can update ordinary browser-local state. Existing browser context was not cleared, and no backup/restore, destructive action, full-library download, upload or production stress request was made. Test data in controlled harnesses was synthetic.

## 1. Scope, methods, and evidence levels

- **Live:** Cloud Chrome, 1363×936 viewport with prior QA-session state, current public deployment; inspected Home, Read, verse toolbar, Study (Words, lexicon drill-down, commentary), Library, Search, Journal, Settings menu, About, Offline and backup, maps, trivia and comparison layout. Paper and Dark screenshots visually inspected; no physical iPhone/Android or screen-reader run. Existing content was not edited.
- **CI:** [Exact v260 workflow run 51604827721](https://github.com/iampjgb/verbo/actions/runs/51604827721), completed successfully; job 159502255626. Read actual output and corresponding [smoke.py](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/tools/ci/smoke.py), [validate.py](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/tools/ci/validate.py), [workflow](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/.github/workflows/v3-validation.yml). CI results are repository evidence, not independent re-execution.
- **Source:** [index.html](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html), [sw.js](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/sw.js), support.js, manifest.webmanifest, release checks. Live version and worker version agree. Line links below pin this commit.
- **Controlled tests:** Executed the exact service worker in a Node VM with mocked fetch, Cache Storage, lifecycle events and synthetic bodies; executed extracted ZIP reader against tiny valid, corrupt and high-compression-ratio synthetic archives; exercised exact backup encryption primitives with Node Web Crypto and a FileReader shim. These are reproducible isolated logic tests, not real-device browser measurements or production exploit tests.
- **Not measured:** cold network download, Core Web Vitals, real-device memory/thermal stress, full iOS PWA install lifecycle and actual audio playback, all resource combinations, all 1,189 chapters, full backup/restore in a clean browser, full accessibility audit, live response headers and dependency-CVE inventory. The shell's direct Git/HTTP route did not provide a trusted checkout (TLS verification failed); repository files were fetched via GitHub connector instead. The cloud browser did not expose Performance Timeline or offline/network throttling APIs, so no invented latency, Lighthouse score or network stress numbers are reported.

Evidence tags: **LIVE** observed UI; **CI** verified run output; **LOCAL** controlled isolated test; **SRC** code-based finding; **GAP** pending verification. P1 = release-blocking reliability/security/data loss risk; P2 = substantial UX/function risk; P3 = improvement or coverage gap. No confirmed remote exploit or production data-loss incident.

## 2. Overall assessment (review scores, not benchmark scores)

The scores are a transparent qualitative baseline, weighted by the importance of offline-first use. Unmeasured performance and security are scored conservatively. Targets are acceptance goals, not claimed post-fix results.

| Area | Weight | v260 baseline /100 | Target /100 | What must improve |
|---|---:|---:|---:|---|
| UI/UX and navigation | 15% | 76 | 90 | One-step expected actions, desktop/tablet, unified catalog |
| Accessibility | 10% | 82 | 92 | Full-page contrast, keyboard, focus, SR, zoom targets |
| Functional/smoke | 20% | 84 | 95 | Expand coverage of comparison, sources, study, audio, imports, trivia |
| Offline and resilience | 20% | 60 | 95 | Real saves, stale cache, quota, interruptions, migration |
| Security/privacy/data integrity | 15% | 65 | 93 | Bounded imports, integrity, secure backup/restore, defense in depth |
| Performance/scalability | 10% | 65 | 90 | Measured cold/warm budgets, lazy resource packs, stress |
| Release QA/maintainability | 10% | 76 | 95 | Comprehensive CI with fixture tests and controlled device matrix |
| **Weighted overall** | **100%** | **72.25 ≈ 72** | **93** | P1 fixes before broader rollout |

## 3. Confirmed strengths and regression evidence

| Test | Result | Evidence / scope |
|---|---|---|
| Home opens; Continue and personalization flow visible | PASS | LIVE existing state; CI independently tests continue and customization |
| John 3 reader and existing highlighted verse rendered | PASS | LIVE single-pane reading and verse toolbar |
| John 3:16 -> Study -> Greek words -> G25 agapáō | PASS | LIVE meaning, pronunciation text, section tabs, source credit rendered |
| John 3:16 -> Commentary | PASS | LIVE Matthew Henry Concise text and person links |
| BSB/KJV Compare | PASS | LIVE paired verse rows loaded for John; restored One pane; other versions and verse-number differences pending |
| Exact reference search John 3:16 | PASS | LIVE correct preview and Read/Study/Copy/Add to note actions |
| Invalid chapter John 999:999 | PASS | LIVE says John has 21 chapters and offers John 21; nonmatching string showed no results while background indexing continued |
| Library filter | PARTIAL | LIVE filter works, but only two translations present; see AUD-02 |
| Journal and Dark theme | PASS | LIVE Journal list, devotional entry points, contrast satisfactory visually; CI completes synthetic devotion |
| Maps | PASS | LIVE catalog 23 maps / 66 journeys and contextual Israel in Jesus' day map with map controls and sources; no offline map test |
| Trivia | PASS | LIVE 314-question Play view, Facts list and Psalm 117:2 fact opens Scripture dialog; v260 chapter-fact separate-reference behavior needs a dedicated regression |
| About and source disclosures | PASS | LIVE v260 and source/license info |
| Offline settings | PARTIAL | LIVE reports 46 MB and 1/4 Bibles, 2/10 commentaries, 2/3 study tools saved; user data not modified; real offline reload proven only by CI and synthetic worker |
| JavaScript/assets/manifest | PASS | CI validates five inline scripts, SW/support JS, version match, cached files and core JSON |
| Home touch targets + contrast | PASS (sampled) | CI Home and edit sheet touched targets ≥44 CSS px; 14 color token pairs per case: Paper 390, White 320, Dark 390, Dark 1024; minimum tested normal-text pairs 4.81, 4.82, 6.11, 6.11 respectively; minimum tested controls 3.09, 3.64, 3.33, 3.33. Not full-app WCAG certification |
| Home plan, edit settings, and devotion persistence | PASS | CI: reload after marking read, Home settings hide/reorder/reset, complete synthetic devotion persists; simulated storage failures report error and retry |
| Actual offline navigation | PASS (CI sample) | CI uses real local Service Worker cache, disables network, reloads and reads John 3. Does not verify all optional packs |
| Errors | PASS (limited) | CI asserts no page errors in its scope; sampled live console entries were browser-extension errors, not app-origin failures. No guarantee other paths are error-free |

## 4. Prioritized findings and remediation

| ID | Priority | Evidence | Finding and effect | Fix / acceptance test |
|---|---|---|---|---|
| AUD-01 | P1 | SRC + LIVE status discrepancy | **False Library Save:** cover/list `r.get` uses a 1.2-second timer to mark the title owned and toast success without fetching. The distinct offline manager actually downloads. Library item detail also includes a timer for non-Bibles. User may expect offline access that is not actually present. | Route every resource Save to one real download manager, show partial progress and final verified bytes/book count, not a timer. With empty caches/offline or injected quota failure, no saved claim. Test cover/list/detail and Offline screens agree after reload. |
| AUD-02 | P1 | LIVE + SRC | **Tagalog Bibles absent in Library:** Library Bibles shows BSB and KJV only, despite Reader/onboarding and Offline manager listing ADB and ASD. Catalog shows 18 books instead of representing all four available translations. | Use a single catalog registry keyed by immutable edition IDs, generate Reader/Compare/Library/Offline from it. Test ADB/ASD search, open and save directly, attribution and exact counts. Include Original as a study resource with distinct availability semantics. |
| AUD-03 | P1 | LIVE + SRC | **Inconsistent availability/counts:** Library header said 4 on this phone while more item cards were labeled saved; offline screen also reports a different count based on sets, and some card statuses unconditionally treat non-Bible items as saved. | Derive header/filters/cards from a verified resource manifest and Cache Storage/IndexedDB. Explain whole vs partial vs preloaded vs online vs corrupt/evicted. Simulate partial and missing resources across all screens. |
| AUD-04 | P1 | LOCAL + SRC | **Cache write not awaited/handled:** same-origin data fetch returns HTTP 200 but the background cache write can reject under quota and produce an unhandled rejection; lifecycle may also end before persistence. | Handle errors deterministically and extend the fetch event lifetime for persistence, without blocking online read unnecessarily. Test quota failure, app close mid-write, read-after-reload, retry, no unhandled rejection. |
| AUD-05 | P1 | LOCAL + SRC | **Stale resource on same-path update:** the data fetch path uses cache-first; worker only refreshes a selected change regex during DATA_V migration. Mock remote data changed at same URL, old content still served. This is a future release/data-correction risk, not evidence current v260 facts are stale. | Version/hash each pack; deterministic changed-file manifest; atomic validation/migration and explicit retry on correction failure, retaining last valid version identified as stale. Test updating an already-cached title, interrupted migration and rollback. |
| AUD-06 | P1 | LOCAL + SRC | **Archive integrity and decompression budget:** ZIP reader trusts central directory compressed size/offsets, reads entire decompressed stream to ArrayBuffer, and does not check CRC, total expanded size or compression ratio. Corrupted stored entry decoded successfully; 2,164-byte input expanded to 2,097,152 bytes. Larger authorized user files risk browser freezes/incorrect texts. | Bound input/entry/aggregate expanded bytes, entry count/ratio, image pixels, parsing time; validate offsets/signatures, supported methods, declared sizes and CRC. Use worker/cancel/streaming limits and transactional commit. Fail with specific message; no ghost card. |
| AUD-07 | P1 | SRC | **Backup conflict detection compares serialized section length and title:** two different restored works of equal serialized length and same title may be treated as duplicates, silently skipping the incoming document. Import duplicate detection also uses filename + size alone. | Use content SHA-256 (and version/edition) to distinguish actual duplicates; preserve conflicting versions and update annotations. Regression: same name/size/different bytes, same title/section length/different content, repeat restore idempotency. |
| AUD-08 | P1 | SRC | **Restore resource limits and schema:** whole backup parsed from file.text(), inline files decoded and work sections processed with partial shape checks; no overall preflight file/decoded-size/record budget identified. Restore uses multiple writes, so interrupted/partial restore demands explicit reconciliation. | Preflight strict versioned schema, length/type/count quotas and referential integrity; stage and validate before commit; rollback or resumable manifest with explicit received/failed counts. Test corrupt/oversized/wrong version/partial storage/kill/merge conflict using synthetic backups. |
| AUD-09 | P2 | LIVE + SRC | **Desktop/tablet unused width:** app root max-width 540px at 1363 viewport (~40% of width), including two-column Compare. Mobile-first presentation is good, but long two-column lines constrained and side-by-side study remains phone-shaped on desktop. | Preserve mobile layout below breakpoint; responsive desktop study workspace with persistent navigational rail and optional collapsible Reader/Study/Compare panels. Test 320, 390, 430, 768, 1024, 1366 and keyboard/fullscreen/zoom. No need to copy Logos. |
| AUD-10 | P2 | LIVE | **Onboarding and information density:** setup and welcome cards together take most of first visible screen even with reading progress and existing journal state. Library horizontally scrolling category filters partly hide labels next to view switch. | Combine optional onboarding with one dismissible entry and surface Continue first once returning; keep category scroll affordance or wrap/overflow menu, ensure selected filters remain reachable. Test first run, skip, return, Basic/Pro, 320px and both orientations. |
| AUD-11 | P2 | SRC + LOCAL | **Offline audio byte ranges:** audio cache logic serves cached response for range request without synthesizing 206/Content-Range. Mock range received 200, full body. Actual audible playback and seek on Safari/Chrome not tested; likely compatibility risk, not confirmed playback failure. | Serve correct range from readable downloaded media where possible or use supported local playback/blob strategy; test first play/seek/chapter transitions in airplane mode on iOS and Android, including invalid/unsatisfiable ranges, storage and permissions. |
| AUD-12 | P2 | SRC | **Optimistic offline-ready flag:** startup reads previous localStorage flag before reconciling actual current cached resource state; if caches have been evicted separately, display may briefly claim ready. | Use verified current manifest and Cache Storage checks before readiness; expose available text vs optional missing study/audio. Test storage eviction, stale ready flag, warm failure, interrupted warm and airplane-mode reload. |
| AUD-13 | P2 | SRC | **Defense in depth:** multiple direct innerHTML sinks (85 matching source lines; includes safe constants and sanitized content); EPUB/notes use sanitizing/escaping paths, including restored work section parts, but no CSP meta in source. Actual response headers and exploitability not verified. | Inventory sinks and all untrusted file/backup/media input paths, prefer safe DOM or audited sanitizer, test inert malformed content, remove unsafe inline execution where possible and deploy tested CSP (report-only then enforce when hosting allows). Audit dependency versions/SBOM and network policies. No vulnerability claim without reproduction. |
| AUD-14 | P2 | LIVE + SRC | **Backup privacy communication:** app explicitly warns unlocked backup files contain readable notes; optional password protection uses PBKDF2/AES-GCM. No full verification of app lock or local storage encryption, and exporting a backup is distinct from encrypting data at rest. | Preserve explicit opt-in, expose clear privacy notice and backup reminder. Verify encryption end-to-end, wrong credentials, recovery, key loss and locked-file interoperability. Do not claim on-device encryption absent actual implementation. |
| AUD-15 | P2 | SRC | **Large shell / architecture:** raw index.html 3,111,219 UTF-8 bytes, 11,763 lines; support.js 232,161 bytes; sw.js 14,048 bytes. Large single-page template and background warm pack may compete for parse, memory, startup and network. No measured slowdown claimed. | Split feature modules, lazy-load nonessential assets and fonts, move indexing/import to workers, schedule warm with bounded concurrency and pause/resume; benchmark baseline and enforce budgets with no offline regressions. |
| AUD-16 | P2 | CI + SRC | **Release checks are Home-centric:** exact workflow passes and is valuable; coverage omits many Library save paths, restore conflicts, import integrity, real-device audio, full study/ref comparisons and worker update regression. Branch API reports protected=false; rulesets not independently reviewed. | Add focused regression suites for this backlog; require successful checks for v3 via branch protection/ruleset if owner chooses. Test merge, deployed version and rollback; do not change repo settings in this audit. |

### Source anchors

- [AUD-01 Library rows and placeholder Save](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L11053-L11056), [cover/list bindings](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L1266-L1270), [detail handlers](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L11381-L11385).
- [AUD-02 VERS](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L1871-L1877), [LIB static array](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L2390-L2407), [OFFS](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L2925-L2943), [AUD-03 owned count](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L11082).
- [AUD-04/05/11 service worker](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/sw.js); [real offSave](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L6256-L6268).
- [AUD-06 zipOpen](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L2433-L2443), [import path](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L7724-L7748).
- [AUD-07/08 backup restore](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L4147-L4186), [import duplicate check](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L7729).
- [AUD-09 root layout](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L1230), [AUD-12 offWire](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L4082-L4089).
- [AUD-13 restored book parts pass through nedClean](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L4186), [reader rendering](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L7641), [note sanitization](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L3132), [AUD-14 encryption](https://github.com/iampjgb/verbo/blob/bc721fd14167305ba280984f561064768ccd3dc3/index.html#L3558-L3573).

## 5. Controlled test results (actual observed)

| Test | Result | Output / interpretation |
|---|---|---|
| Node syntax check | PASS | Exact sw.js and extracted zipOpen passed node --check |
| Mock SW install | PASS | 52 shell+font cache keys; mock fixture responses, not live bytes |
| Background warm, injected one 404 | PASS | 490/491 saved; terminal miss bsb:1, no false ready |
| Repeat warm after restoring availability | PASS | 491/491 saved; terminal miss empty; only missing entry fetched |
| Offline mock navigation and warmed Bible | PASS | Both returned 200 with fixture bodies |
| Offline uncached interlinear | EXPECTED REJECTION | Network unavailable; app fallback UI requires real-browser coverage |
| Remote update at unchanged URL | FAIL (risk) | Cached old fixture returned instead of updated fixture |
| Cache quota reject during data fetch | FAIL | Online status 200; observed unhandled QuotaExceededError |
| Cached audio Range request | FAIL (compatibility risk) | Returned 200, no Content-Range, full synthetic body; not a real audio playback test |
| Valid stored ZIP | PASS | 125 bytes input; 11-byte content |
| Corrupted stored ZIP content | FAIL integrity | Modified content read as “Jello Verbo” (CRC not checked) |
| High-ratio ZIP (~969×, bounded synthetic 2 MiB) | ACCEPTED — budget gap | 2,164 bytes input -> 2,097,152 bytes output; no policy boundary encountered |
| Four-byte malformed ZIP | PASS | Rejected as not a ZIP |
| Encryption passphrase | PASS | Restored synthetic Unicode note |
| Encryption recovery key | PASS | Restored identical synthetic note |
| Wrong passphrase | PASS | Rejected |
| Tampered AES-GCM ciphertext | PASS | Rejected damaged |

**Reproduction guidance:** extract zipOpen from pinned index.html without changing logic; use a tiny stored archive with a text file, flip one harmless content byte without rewriting CRC, and compress a bounded repeating-text fixture to test expansion. For worker logic, use an isolated mocked same-origin network and cache, inject one 404, retry warm, disable mock network, replace fixture response at same path, reject a cache put, and request a synthetic byte range from a cached response. For encryption, extract helper functions only and use Node webcrypto plus a FileReader-compatible shim. All tests local and synthetic; do not stress public deployment or use real personal notes.

## 6. Broader test matrix for follow-up CI/staging

| Module | Required test cases | Existing evidence / gap |
|---|---|---|
| App shell/navigation | Fresh start, skip onboarding, tab switch, Back/Escape, deep link, rapid navigation, reload, offline first launch and return | Live basic + CI Home; rapid/mixed modal focus and iOS pending |
| Bible Reader | Genesis 1, Psalms 119, John 3, Jude, Revelation 22; invalid 0/large chapter/verse, page flip, last/first book, text size, orientation | John live/CI; boundary and huge chapter pending |
| Compare | Every valid pair of 4, Original as supported, omitted verses, dissimilar versification, swap, change versions, offline/partial | BSB/KJV live only |
| Study | words, Greek/Hebrew/Aramaic, cross-refs, all 10 commentaries and no-coverage cases, person/place/event/topics/media, full chapter and verses | Greek/commentary live, other cases pending |
| Search | abbreviated/range/list reference, Greek accents and Hebrew, Tagalog, no/huge query, rapid cancellation, stale results, search after partial resource downloads | exact/invalid live, corpus and latency pending |
| Library | all 4 versions, saved counts, real/partial/error download, list/cover/sort/filter, progress, selection, open classic EPUB/research, duplicate, removal, never remove notes | live catalog filter; P1 save/catalog findings |
| Documents | TXT/MD/PDF/EPUB/DOCX, natural reading, TOC/tables/images/RTL, unsupported/zero/locked/malformed files, failed/partial import, cancellation, quota and same-name conflicts | ZIP local tests only; full import pending |
| Journal | create/edit/autosave/reopen, devotion template, linked verses, formatting, long content, keyboard/IME, folders/tags, delete/undo/trash, recovery and concurrent tabs | CI synthetic devotion and Home; broader CRUD/persistence pending |
| Plans and memory | progress/completion, day boundary/time zone/calendar, reset/failure, verse cards, reminders/no permission | CI plan mark-read persistence; rest pending |
| Maps and timelines | catalog, distinct map types, ancient/modern, zoom/pan/recenter, selected place, uncertain locations, journey stepping, offline assets | one map live, full offline map suite pending |
| Trivia | play/scoring, facts, chapter facts 3,255 source count, multiple refs individually activate, invalid refs, end round, persistence, offline | fact citation live; separate chapter-fact refs and scoring pending |
| Audio | provider/voice, play/pause/resume/seek/next, background/screen lock, no connection, downloaded/partial, low storage, stale MP3 and range requests | code and range mock only; real audible playback pending |
| Backup/privacy | locked/unlocked backup and recovery, correct/wrong passphrase, corrupt file, same-size conflicts, partial/quota, clean install restore, replay, migration, privacy notice | crypto unit passed; full integration pending |
| Accessibility | 320px/reflow and browser zoom 200%, keyboard-only, VoiceOver/TalkBack/NVDA, focus traps/return, reduced motion, touch targets, semantic labels and contrasts on every mode | CI Home token+touch tests; full WCAG review pending |
| Offline | clean profile slow network, interrupted precache, real complete pack, evicted cache, partial cache, OTA update, corrected same path, background pause/resume, battery, reconnection | actual John 3 CI + isolated worker tests |
| Security | untrusted content sanitization/mime/URLs, archive & image limits, dependency inventory, CSP/headers, no sensitive values in logs/URLs, data isolation, backup verification | static review + local fixture tests; no pentest |
| Resilience | 10/100/1,000 notes, 10/50/200 books (synthetic staged fixtures), repeated search/nav, multiple tabs, storage quota, update races, 30-minute soak on a low-end device, no production load test | pending performance baseline |

## 7. Performance and offline acceptance budgets (proposed, not measured v260)

Observed UI responds during sampled navigation, but remote automation timing is not application latency. Real metrics must be collected with controlled network/device profiles, repeated fresh and warm runs, median/P95 and field p75 where feasible. Web Vitals good thresholds: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1; target p75 on mobile/desktop. Additional Verbo-specific goals:

- Cold first meaningful Scripture display ≤3 s on defined throttled midrange mobile; warm/offline reader launch ≤1.5 s. Measure separately from all background files; document device/network and samples.
- Warm chapter and verse-study drawer P95 ≤300 ms; reference navigation/search exact P95 ≤300 ms after index ready; global search with a warmed index P95 ≤800 ms (measure by corpus/version and result count).
- Keep app-shell transfer budget explicit (record compressed payload and parsed JS; investigate reducing giant index). Lazy-load fonts, e.g. only configured face for first paint, preserve offline optional packs.
- Queue only essential resources initially, progress per pack; cap download concurrency (warm currently batches six; shell parallel install larger); use cancellation and persistent verified progress. CI sample reports actual ready offline; real live user session showed 46 MB on-device and Save everything about 108 MB (UI estimates, not measured download bytes).
- Import limits: establish per-type compressed/expanded file, entry, image pixel, total decoded bytes, processing-time and memory budgets based on low-end device tests; reject safely and explain before processing. No generic bulk upload.
- 30-minute soak with repeated Reader/Library/Search/Study/Journal navigations and synthetic library sizes; no crash, no unbounded retained memory, no lost annotations; report errors and P95 latency, actual allocated memory where documented. Do not use production load-testing traffic.

## 8. Fix sequence and tracking checklist

Each entry should become a focused implementation PR with test evidence, actual before/after measurements when possible, and no auto-merge unless owner approves.

- [ ] **Stability PR 1 (P1):** AUD-01/02/03 unify metadata and real download actions; verify BSB/KJV/ADB/ASD, cover/list/detail, counts and partial results. Make false saved impossible.
- [ ] **Stability PR 2 (P1):** AUD-04/05/12 worker/cache integrity, timeout/failure/retry, stale/evicted caches, migration, update/rollback. Add controlled tests to CI.
- [ ] **Stability PR 3 (P1):** AUD-06/07/08 safe import and backup integrity, collision rules, schema/decode/expansion budgets, transactional restore/rollback. Synthetic fixtures and device QA.
- [ ] **Reliability PR 4 (P2):** AUD-11 audio range/download/playback on physical iOS/Android; rights/attribution verify per recording. AUD-14 backup privacy and complete encrypted restore.
- [ ] **UX PR 5 (P2):** AUD-09/10 responsive desktop workspace, low-click mobile onboarding, filters, accessible drawer navigation.
- [ ] **Security PR 6 (P2):** AUD-13 independent sanitizer/HTML/media tests, dependency SBOM, hosting/header verification, CSP migration and privacy review. Do not misrepresent local lock as disk encryption.
- [ ] **Performance PR 7 (P2):** AUD-15 measurable baseline with low-end Android, actual iOS PWA and desktop; feature modularization, background pack strategy, low-storage/slow-network budgets.
- [ ] **QA PR 8 (P2):** AUD-16 coverage of all study modules and new v260 fact references, split fast checks vs browser/integration, clean profile, offline and migration, captured evidence. Review branch protection separately.
- [ ] **Release gate:** rerun existing exact-version CI and new regression suites, real-device full offline/backup, all P1 closed with proof, audit severity reassessed; update version and release notes only when actual fixes are shipped.

## 9. References

- [GitHub Actions exact release run](https://github.com/iampjgb/verbo/actions/runs/51604827721)
- [MDN: ExtendableEvent.waitUntil](https://developer.mozilla.org/en-US/docs/Web/API/ExtendableEvent/waitUntil) — keeping worker asynchronous work alive.
- [OWASP File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) — file validation and size/resource constraints (apply offline client-side as appropriate).
- [OWASP Content Security Policy](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html) — defense in depth, not a substitute for sanitization.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — contrast, focus, pointer target, keyboard and reflow; design target of 44 CSS px for primary touch controls.
- [Web Vitals](https://web.dev/articles/vitals) — LCP, INP, CLS and p75 measurement.

**Conclusion:** continue controlled alpha testing with clear backup/offline limitations. Fix misleading resource saves and import/restore/cache integrity before bulk e-Sword ingestion or wider public launch. This PR records findings only; it does not resolve them.
