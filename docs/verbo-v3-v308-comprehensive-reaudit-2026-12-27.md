# Verbo v3 — Comprehensive re-audit (v308)

**Audit date:** December 27, 2026 (Asia/Manila)  
**Live deployment:** https://iampjgb.github.io/verbo/v3/ — About reported Version 308, December 27, 2026, up to date.  
**Audited source:** `baf7391557241ef55a503b474dfa5e68e3ef2f0c`, merged [PR #363](https://github.com/iampjgb/verbo/pull/363) at 10:36:53 PHT.  
**Baseline:** v294, `7c09df65f7e989a1be9dcacc38295a56e27cf278`; [previous audit PR #347](https://github.com/iampjgb/verbo/pull/347) remains open at inspection. Compare: 34 commits ahead, 296 changed files, 14 app version increments.  
**Scope:** read-only live UI audit, source and change review, verified CI logs, bounded isolated code-level probes. No application code, production user records, or GitHub PR modified.

## 1. Executive assessment

**88/100** (previous 84/100, v265 78/100). Significant improvements in UI, content quality, backup format, missing-book repair, security policy, offline revalidation and test coverage. Suitable for continued controlled beta, not an unconditional public-release certification. The most important outstanding items are archive validation, interruption-safe restoration and two-stage restore reference integrity.

|Area|Weight|v265|v294|v308|Change vs v294|
|---|---:|---:|---:|---:|---:|
|UI/UX|15%|78|86|90|+4|
|Accessibility|10%|82|85|88|+3|
|Functionality|20%|89|93|95|+2|
|Offline reliability|20%|75|82|88|+6|
|Security, privacy, integrity|15%|70|82|86|+4|
|Performance|10%|64|64|64|0|
|Testing and maintainability|10%|81|91|95|+4|
|Weighted score|100%|77.7|84.2|87.7|+3.5|

Scores are rounded judgmental assessments using the same previous rubric, not measurements or external certification. No comparable actual web-vitals data, so performance score retained.

## 2. Deployment and CI evidence

- [Latest merged validation run](https://github.com/iampjgb/verbo/actions/runs/52045369204): completed successfully. File checks re-ran and passed. Logs explicitly show the browser tests were skipped on merge **because identical Git-tree files already passed** in [PR validation run 52044777910](https://github.com/iampjgb/verbo/actions/runs/52044777910). All three browser jobs (app, drawers 1 of 2, drawers 2 of 2), file checks and aggregated release checks of that run succeeded. This is not a claim browser tests ran twice.
- [App browser-job log](https://github.com/iampjgb/verbo/actions/runs/52044777910/job/160921788896) explicitly reported successful: Home devotion complete/reload; added book/backup script suppression; first-letter search; Library cover sizing; deferred Search empty state; ordinary damage rejection for EPUB and PDF; lost-book recovery; ZIP backup plaintext/locked/repacked/corruption/quota/repeated restore; Hebrew/Greek book names; mocked audio synchronization; CSP blocking; wide filters; actual service-worker offline John 1 reload; cache loss/recovery after reconnection; all browser release checks.
- [Smoke suite](https://github.com/iampjgb/verbo/blob/baf7391557241ef55a503b474dfa5e68e3ef2f0c/tools/ci/smoke.py): genuine 27 MiB synthetic ZIP-media fixture; not a 400 MB physical-device test. Audio timing test uses fake Audio class and saved timestamp tables, not actual network audio. Test coverage includes selected themes, dimensions, quotas, reloads, reference drawers and state. Current browser tests split into 3 jobs.
- Live desktop (1363 × 936): Home / About / Offline and backup / Library / Dictionary detail / Search / Reader / audio player navigation observed directly. New Library 5 × ~188 px covers, complete filters visible; focused ISBE then dismissed, focus moved to Tyndale, not ISBE. Zicodemus search yielded 14 results, including 5 BSB verses, and an explicit Nicodemus correction in settled results. Search filter rail still horizontally clipped; no premature No results observed in this check. Audio player appeared with Hays and next verse changed shown reference to John 3:3, then stopped; recorded audio not listened to or byte-range measured. No app-origin errors among observed browser logs (extension errors excluded).
- Current 11 saved packs and ~50 MB locally with ~153 MB additional downloads in audited profile; partial startup scan changed from 46 to 50 MB before settling. This is not the user's physical device and not a full-download experiment.
- Existing profile had synthetic QA notes/highlights from prior audit; none were deleted or edited. Physical device, large real backups, screen-reader and full-resource benchmarks remain pending.

## 3. Review of prior audit remediation (A01–A13 from PR #347)

|ID|Previous finding|v308 result|Evidence and next step|
|---|---|---|---|
|A01 P1|EPUB/DOCX archive validation|OPEN|Exact current zipOpen still accepts zero-declared-CRC corruption and an unsupported compression-method declaration. Tiny independent probes reproduced both. New backup parser zipLazy correctly rejects those fixtures. Unify validation, verify bounds, methods and all decoded sizes/CRC.|
|A02 P1|Large backup memory|PARTIAL|v300 ZIP backup (over 25 MiB of counted Blob files), chunk-oriented read/crypto, text-only ZIP skips media reads. 27 MiB CI passed. Older JSON still whole-file parses and decodes media before exclusion. Light mode offered only after failed write; preflight before materializing large parts and measure physical memory. ZIP32 caps archive near 4 GB; don't promise unbounded backups.|
|A03 P1|Crash safe cross-store restore|OPEN|Quota rollback remains tested; VDB transaction durable strict, localStorage compensation via in-memory array. No durable cross-store journal or app-kill test. A process termination after local writes before IDB commit can leave divergent state.|
|A04 P1|Lost legacy books wrongly flagged duplicate|RESOLVED IN TESTED SCOPE|v298 libSame returns false if no comparable content; independent missing-content mock false; CI recovers lost EPUB/text/PDF under same stable ID. Legacy comparison still treats normalized text as equivalence, ignoring markup/images; name+size fallback for a missing no-hash book may match wrong edition. Offer explicit identity confirmation or compare original hash if available.|
|A05 P1|Offline cache readiness/migration|PARTIAL|v302 rechecks app/fonts/core files after reload/reconnect/visibility/Offline settings; CI evicts BSB, xref/font and recovers. Yet persisted offReady initially trusted until response, Ready offline label still broad. Same-path cache-first remains and activation warm is not awaited. Data-lock comparison v5→v5: 1721→1853 fingerprints; +199, -67, zero changed common hashes. Renaming corrected people data avoids cache collision in this release, but synthetic cached old content serves old without a network call; guard future changes.|
|A06 P2|Audio Range/seek|PARTIAL|v299 adds measured timing data, wrong-file fallback, skipped verse handling; 66 book timing files per narrator (Hays, Souer, Gilbert). CI checks mocked audio; live next control works. Query requests bypass worker but ordinary cached Range returns full HTTP 200 in isolated mock, no Content-Range; physical iOS/Android save/seek offline remains unverified.|
|A07 P2|Oversized covers/clipped Library filters|RESOLVED IN TESTED SCOPE|v301/v308. Live 5 × 188px at desktop, all filters through Documents/Saved visible, CI tests widths 390,768,1024,1440 and wide filters 768/1280.|
|A08 P2|Taxonomy/download-state/focus|OPEN/PARTIAL|Live focus defect persists: dismissing ISBE detail landed on Tyndale after recently viewed order changed. Dictionary of Bible Themes in offline manager but absent from 5 dictionary cards; Strong's taxonomy differs. KJV partial quantity shown correctly after scan.|
|A09 P2|Search loading/reader alignment|PARTIAL, SEARCH FIXED|CI explicitly tests slow/failed load, retry, no transient false empty, single status announcement. Live typo shows correction and results. Search rail clips last chips; previous direct Search→Study selected verse and Greek edition difference not fully rechecked.|
|A10 P2|Accessibility device validation|PARTIAL|Wider layout, status live-region tests, keyboard trivia and selected contrast/200% tests. Actual VoiceOver/TalkBack, physical zoom/gesture not done; persistent focus bug.|
|A11 P2|Performance and stress|OPEN|Raw index.html 3,380,701→3,435,040 bytes (+54,339; +1.61%). Source bytes not runtime or compressed transfer size. CI parallelization improves release feedback, not app speed; no comparable LCP/INP/CLS/memory timings.|
|A12 P2|Security policy/backup keys/branch controls|PARTIAL, IMPROVED|v296 dynamic CSP injected after template, before app boot, CI verifies suppression of injected scripts and outbound connections. 'unsafe-eval' required by support template compiler, and broad HTTPS media allowed; reduce where possible, use earliest enforceable policy. Locked ZIP correct/wrong password tests passed; recovery key/physical crash and branch ruleset not independently rechecked. Prior branch protection result was unprotected.|
|A13 P2|Provenance/license registry|OPEN|Live About lists rights of Bibles, recordings, data, sources and libraries; per-resource machine-readable origin, edition, hash, permission and territory audit outstanding.|

Two findings resolved in tested scope, multiple partial improvements. The previous original 19-point list is still covered by prior audit report (PR #347), which maps them to A01–A13. This is not a blanket closure of prior findings.

## 4. New high-priority data-integrity finding B01: two-stage restore reference collision

**P1 — isolated source-level reproduction, not a production incident.** New ZIP text-only path records an existing same-ID file as present without comparing bytes (index.html lines 4675–4677). A later complete restore identifies different file contents, generates a fresh ID and remaps incoming note HTML (4680–4682, 4695–4697). The existing note restored in the first pass may have the same timestamp, so the exact `bkJoinMeta` function (3274–3276) retains the current note rather than adopting the remapped link. A bounded synthetic merge of an equal-timestamp note with a remapped attachment confirmed the old file link remains, while a strictly newer timestamp updates the link. The end-to-end collision is a predicted risk from the source trace, not independently run against production.

**Acceptance:** add fixture: existing media with same ID / differing bytes; restore a new note text-only; then complete restore; restored note must reference the backup's correct media; existing local note/attachment unchanged. Use stable restore mapping, validate content before claiming presence, repair links on same-timestamp retry while preserving genuine user edits; cover legacy JSON and ZIP; repeat restore without duplicate/orphan content.

## 5. Other risks and prioritized fixes

|ID|Severity|Work and acceptance criteria|
|---|---|---|
|A01|P1|Common archive validator for book and backup ZIPs: CRC always including zero; compression 0/8 only, flags/bounds/duplicates, entry-count and per-entry/total decoded limits with cancellation. Test small malformed fixtures. No partial commit on fatal text damage.|
|B01|P1|Two-stage restore stable reference map/retry tests as above.|
|A03|P1|Durable commit marker or put authoritative settings in IDB; kill/restart during each stage; recover one consistent snapshot including note links, no lost local settings.|
|A02|P1|Before decoding, offer restore text only/estimate/cancel; validate metadata and decompression budgets; write staging incrementally without keeping every file/work object in RAM; legacy JSON compatibility with honest supported size; 25/100/250/400 MiB synthetic measurements on physical devices. ZIP32 file count and central directory bounds: validate all limits before writing/reading.|
|A05|P1|Reconcile cached readiness before declaring ready, display core vs optional packs, lifecycle await/retry, fingerprint/URL version gate for changed paths, cache upgrade from v294 and v308 after interrupted download.|
|A06|P2|Correct Range or no cache for unsupported range requests; test fresh streaming and downloaded chapter playback/seek, background, lock screen, vendor CORS behavior and fallback for all three narrators.|
|A08/A09|P2|Stable-ID focus return and shared resource registry, make search category overflow discoverable on desktop, synchronize reader to selected verse, label edition differences and add regression tests.|
|A10/A11|P2|Physical-device accessibility and performance/stress suite.|
|A12/A13|P2|Security headers/CSP compiler migration, recovery-key and locked-backup tamper tests; branch ruleset required checks; rights-provenance manifest with validation.|

New backup format checks CRC 0 and unsupported compression method correctly in isolated probes, unlike book format. It still loads the full central directory and permits deflate output up to the entry's claimed size; no independent low-memory or entry-count bounds test. Current ZIP writer 32-bit sizes and offsets, 16-bit item count, max ~4.29 GB and no ZIP64. These are design limits and risks, not demonstrated failures on user data.

## 6. Independent bounded code-level test results

|Probe|Observed|
|---|---|
|Valid stored entry (EPUB parser / backup parser)|Both accepted|
|Normal CRC mismatch|Both rejected|
|Declared zero CRC with nonmatching small payload|Book parser accepted; backup parser rejected|
|Valid deflate|Both accepted|
|Unsupported declared method with valid deflate bytes|Book parser accepted; backup parser rejected|
|Legacy duplicate check with missing content and no hash|Returns false (previous failure fixed)|
|Same-timestamp changed attachment link in bkJoinMeta|Retains previous link; newer timestamp updates|
|Mock service worker cached audio Range bytes=2–4|HTTP 200, no Content-Range, full 10-byte sample; query URL bypasses worker|
|Mock cache hit for same data URL with stale content|Returns cached old data; no network request|

These probes execute extracted current functions using tiny synthetic input and mocked dependencies. No adversarial requests to the deployed website, no storage deletion on production and no real user-file fixture.

## 7. Resource and content quality

- Eight translations, all 66 book files each in data lock: BSB, KJV, WEB, ADB, ASD, CEB, ILO, HIL. Previous catalog baseline holds: 11 commentaries, 5 dictionary listings, 5 classics, 2 research editions, 31 catalog entries plus additional tools. Inventory is not individual verse/license verification.
- v295 Hebrew/Greek book-name search, pronunciation subject to local speech voices; test checks UI/fake speech output.
- v304 explicitly labels eleven uncertain name meanings. v305 reports ~50 family-card relationship corrections and three added people; v307 reports corrected key verses after manual review, one-chapter reference numbers fixed. v306 improves verse quotation typography. v303 daily trivia persists through restart. Source/release notes reviewed; historical and theological correctness not independently certified.
- Three audio timing tables of 66 books each. Release notes identify three Gilbert source recordings with wrong chapter and Hays fallback, and omitted recorded verses. Validate actual recordings/time alignment, and source-specific rights rather than assuming all audio or alignment assets have same license.
- No comprehensive new Spurgeon sermon collection verified; priority stability and content quality first.

## 8. Release-readiness gates and stress plan

1. Fix P1 archive, restore identity/transaction durability, memory preflight, core cache reconciliation. Add regression tests and prove no unrelated behavior regression.
2. Install/update on physical iPhone Safari/PWA and Android Chrome/PWA, across devices with limited storage; test OS kill, resume/visibility, cold offline, interrupted upgrade, cache eviction, large uploads/backups, audio offline seek.
3. Repeatable stress fixtures: 1k/10k synthetic notes and highlights; 1k/10k bookmarks; 5/25/100/250/400 MiB files/ZIP backups where device capacity supports them; multiple tabs, quota failure, repeated restore including same-ID media collision, cancellation and retry. Record time, peak memory, error count, data integrity and dev-device specs. No production stress test.
4. Real device metrics: p75 LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 as general web-vitals goals; separately measure cold/warm offline start, reader chapter flip, search indexing/results and backup import/restore. These are proposed targets, not measured results. Set budgets based on baseline.
5. Accessibility HIG-inspired audit on physical devices: consistent gestures, 44-point touch targets, VoiceOver/TalkBack, keyboard/focus, high contrast, dynamic text/zoom and Reduce Motion; do not equate selected browser checks to formal Apple compliance.
6. Source/license validation, corrected bibliographic/verse/family mapping tests and audio-source validation. Required CI/review and test artifact retention; release candidate after P1 gates; controlled beta before broad release.

## 9. Evidence links

- [Audited source tree](https://github.com/iampjgb/verbo/tree/baf7391557241ef55a503b474dfa5e68e3ef2f0c)
- [v298 lost books PR #351](https://github.com/iampjgb/verbo/pull/351), [v299 audio PR #352](https://github.com/iampjgb/verbo/pull/352), [v300 backups PR #355](https://github.com/iampjgb/verbo/pull/355), [v301 Library/Search PR #356](https://github.com/iampjgb/verbo/pull/356), [v302 offline PR #357](https://github.com/iampjgb/verbo/pull/357), [v308 filters PR #363](https://github.com/iampjgb/verbo/pull/363)
- [Book and backup ZIP parsers, index lines 2603–2635](https://github.com/iampjgb/verbo/blob/baf7391557241ef55a503b474dfa5e68e3ef2f0c/index.html#L2603-L2635)
- [Backup restoration, 4659–4745](https://github.com/iampjgb/verbo/blob/baf7391557241ef55a503b474dfa5e68e3ef2f0c/index.html#L4659-L4745)
- [Local compensation and merge, 3270–3276](https://github.com/iampjgb/verbo/blob/baf7391557241ef55a503b474dfa5e68e3ef2f0c/index.html#L3270-L3276)
- [VDB transaction, 2788–2795](https://github.com/iampjgb/verbo/blob/baf7391557241ef55a503b474dfa5e68e3ef2f0c/index.html#L2788-L2795)
- [Deduplication/recovery 8419–8438](https://github.com/iampjgb/verbo/blob/baf7391557241ef55a503b474dfa5e68e3ef2f0c/index.html#L8419-L8438)
- [Service worker, lines 26–48](https://github.com/iampjgb/verbo/blob/baf7391557241ef55a503b474dfa5e68e3ef2f0c/sw.js#L26-L48)
- [Content security policy](https://github.com/iampjgb/verbo/blob/baf7391557241ef55a503b474dfa5e68e3ef2f0c/tools/ci/csp.py)
- [Browser release suite](https://github.com/iampjgb/verbo/blob/baf7391557241ef55a503b474dfa5e68e3ef2f0c/tools/ci/smoke.py)
- [CI run for exact tested tree](https://github.com/iampjgb/verbo/actions/runs/52044777910) and [merge run](https://github.com/iampjgb/verbo/actions/runs/52045369204)

Audit current as of the audited commit and live inspection. This report is not a claim all tests passed universally, security certification, legal rights clearance or a new PR. Re-audit after remediation; suggested next focus P1 data integrity and real-device beta gates, not more features.
