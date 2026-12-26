# Verbo v3 — Comprehensive re-audit (v294)

**Date:** 26 December 2026 (PHT)  
**Deployment:** https://iampjgb.github.io/verbo/v3/  
**Audited commit:** `7c09df65f7e989a1be9dcacc38295a56e27cf278` on `v3` (merged PR #345, 14:32 PHT)  
**Comparison:** previous v265 audit, PR #312 (baseline score 78/100); 78 commits ahead of the baseline.  
**Mode:** read-only production inspection, source and CI review, bounded isolated regression probes. No application changes, destructive production tests, or PR created.

## Executive summary

**84/100 (+6).** Suitable for controlled alpha and a limited beta, subject to remediation and real-device release gates. Particularly strong improvements: Filipino-language Bibles, expanded reference library, desktop navigation, backup preflight/rollback, import safety, and automated browser validation. Primary release risks: archive integrity, restore memory/interrupt safety, offline readiness/cache migration, audio seek semantics, and missing measured performance/device coverage.

|Area|Weight|v265|v294|Change|
|---|---:|---:|---:|---:|
|UI/UX|15%|78|86|+8|
|Accessibility|10%|82|85|+3|
|Functionality|20%|89|93|+4|
|Offline reliability|20%|75|82|+7|
|Security/privacy/data integrity|15%|70|82|+12|
|Performance|10%|64|64|0|
|QA/maintainability|10%|81|91|+10|
|Weighted total|100%|77.7|84.2|+6.5|

Scores are judgmental, rounded, and weighted with the previous audit's rubric, not a certification or benchmark. The performance score is unchanged because comparable runtime measurements were not obtained.

## Evidence and validation

- Live About page explicitly reported Version 294, December 26, 2026, up to date. GitHub branch head was the audited SHA; branch API reported `protected: false` at audit time (verify organization-level rulesets separately).
- [PR #345](https://github.com/iampjgb/verbo/pull/345) and [current CI run](https://github.com/iampjgb/verbo/actions/runs/51909754781): success. Recent five push workflows also succeeded. CI checks JavaScript, version and offline manifests; browser smoke tests passed. CI is evidence of its configured test coverage only.
- [Pinned browser smoke suite](https://github.com/iampjgb/verbo/blob/7c09df65f7e989a1be9dcacc38295a56e27cf278/tools/ci/smoke.py): paper/white/dark layouts at selected 320–1280 CSS-pixel widths, selected 44 CSS-pixel controls and contrast pairs, 200% app text, drawer hierarchy and scroll restoration, fresh state/no sample data, existing state persistence, fuzzy search, backup time, unsafe imported markup/footnotes, damaged file handling, fresh-device restore, forced IndexedDB and localStorage quota failures, text-only/full restore, two-window highlights, and offline service-worker reload of John 1.
- Independent live inspection in desktop cloud browser, approximately 1363 × 936: Home, desktop split Reader/Study, John 3:16 search/direct verse, Plain Notes, Dictionary list/detail and offline settings, Library, Journal, About. Existing synthetic QA records were present in the browser profile; did not delete or modify them. No app-origin error identified in observed console output. Existing browser extension messages are not app errors.
- Independent isolated bounded probes used exact current archive parser and legacy deduplication function, and a mocked service-worker cache/fetch path. These are reproduced code-path findings, not attacks on production or measurements of a specific user's device.
- Not independently re-run end-to-end on physical iOS/Android, VoiceOver/TalkBack, actual low-storage quotas, all offline packs, full large/corrupt/encrypted backups, or real audio streaming/seek. No load benchmark, real-device LCP/INP/CLS, CPU/memory profiling, penetration test or exhaustive permission/license review. CI simulated quotas are not equivalent to device eviction/crashes.

## Current library inventory

Data manifest indicates all 66 book files for each of BSB, KJV, WEB, ADB, ASD, CEB, ILO and HIL; this is file coverage, not an independent verse-by-verse text validation. Catalog entries (31): eight Bibles, eleven commentaries, five dictionary records, five classics, two research editions. Additional study tools sit outside that count. Original-language views are separate. Current live offline manager displayed 11 saved packs, ~50 MB local, and ~153 MB additional to Save everything. These values are browser-profile dependent and estimates, not device measurements.

- Bibles: BSB, KJV, WEB, Ang Dating Biblia, Ang Salita ng Diyos, Cebuano Ang Pulong sa Dios, Ilocano Ti Biblia, Hiligaynon Ang Pulong sang Dios.
- Commentaries: Matthew Henry Complete/Concise, Jamieson-Fausset-Brown, Adam Clarke, Calvin (48 books), Keil and Delitzsch OT, Barnes NT, Catena Aurea Gospels, Scofield (1917), Spurgeon's Treasury of David (Psalms), SIL-derived Plain Notes (36 books).
- Dictionaries: Strong's, Easton's, Tyndale Open Bible Dictionary, Smith's, ISBE (1915, described as 9,300 articles). Dictionary of Bible Themes appears in offline manager/source notices but not the five-entry Library dictionary list; taxonomy requires harmonization.
- Classics: Pilgrim's Progress, Augustine's Confessions, Morning and Evening, Josephus Antiquities and Wars. Ephesians and Deuteronomy research editions also listed in catalog. Study tools include cross-references, interlinear, Noah's ark 3D and verse trivia. Full Spurgeon sermon corpus, TSK, MACULA and full patristic/systematic theology collections were not verified. Do not equate a catalog listing with a completed download.
- Source notices include SIL and Perseus CC BY-SA 4.0, historical editions, attribution; this audit did not clear every edition, asset, adaptation or territory for redistribution. Ensure each pack has edition, origin, rights, attribution and provenance; historical cautions must remain. Original source rights and accompanying media can differ.

## Prior findings follow-up (PR #312)

|Previous finding|Status at v294|Evidence / remaining work|
|---|---|---|
|01 Offline Save handler|Resolved in checked scope|Live manager exposes Save controls; current code wires them. No full-pack download exercised.|
|02 Bible breadth|Improved|8 translations now listed; 66 manifest paths each.|
|03 Cached pack counting|Partial|Checking state introduced; inconsistent KJV partly saved vs not saved labels; reconcile catalog/cache.|
|04 Cache preservation on quota errors|Improved|Safe cache-write behavior retained; storage error tests expanded. Real device eviction not tested.|
|05 Cache fingerprint/version|Partial|1,325 to 1,721 fingerprints; 397 added, 1 removed, unchanged hashes at common paths; data version stays 5. Existing cache-first semantics can retain old bytes in a later update.|
|06 EPUB integrity|Partial|Ordinary damaged/CRC files rejected; zero CRC bypass and unsupported method acceptance reproduced.|
|07 Duplicate imports|Partial|Binary digest improved; missing/unsupported legacy content can still return duplicate.|
|08 Backup restore / quota|Improved, partial|Preview, preflight, sanitization, atomic IDB writes/compensation and simulated quota rollback; text-only still parses and decodes full payload and cross-store crash recovery not covered.|
|09 Responsive desktop|Improved|Sidebar/reader split observed; Library grid oversized.|
|10 Onboarding and navigation|Improved|Single optional Getting started card below Continue; filter discoverability remains.|
|11 Audio range handling|Open/unverified live|Mocked cache replay returns 200 full response for range request; real playback test required.|
|12 Offline ready status|Partial|State still initializes from persisted flag; cache reconciliation on boot required.|
|13 Imported markup safety|Improved|Expanded CI fixtures; no full CSP or penetration verification.|
|14 Backup confidentiality|Partial|Warning and optional encryption exist; encrypted restore/key recovery not independently tested.|
|15 Shell size/performance|Open|Raw index.html +6.4%; no comparable measured runtime.|
|16 CI/quality controls|Improved|Broader failure and accessibility tests; branch API not protected, rulesets unverified.|
|17 Search behavior|Partial|Fuzzy correction now works; transient false empty state while loading.|
|18 Offline extras reachability|Improved|Classics and other optional packs in manager; Save everything covers listed groups. Research packaging warrants separate test.|
|19 Verse text context|Improved|John 3:16 direct search/Study complete; reader visible target and source consistency still need work. Previous exact keyword regression not independently retested.|

## New and remaining findings (actionable backlog)

Severity P1 = high release risk, P2 = meaningful impairment; no confirmed catastrophic production loss or exploited vulnerability. Source findings and isolated probes are separated from physical-device validation.

|ID|Severity|Finding / evidence|Acceptance criteria|
|---|---|---|---|
|A01|P1|Archive validation: stored ZIP entry with declared CRC 0 and altered nonempty data accepted; unsupported declared compression method 12 with valid deflate payload accepted. Stored entries bypass aggregate byte accounting in current ZIP code. Ordinary CRC mutation was correctly rejected. [Parser](https://github.com/iampjgb/verbo/blob/7c09df65f7e989a1be9dcacc38295a56e27cf278/index.html#L2577-L2591).|Always verify CRC, including zero; permit only supported methods and flags; bounds/entry-count/aggregate/per-entry limits for all methods; fail without partial import; test zero CRC, unsupported methods, truncated/oversized/duplicate entries and low-memory fixtures.|
|A02|P1|Text-only restore still materializes backup JSON and decodes/hash-checks media before excluding it. Preflight threshold ~512 MiB; lower-memory devices may fail long before it. [Restore](https://github.com/iampjgb/verbo/blob/7c09df65f7e989a1be9dcacc38295a56e27cf278/index.html#L4455-L4486).|Versioned manifest with streamed or separately selectable entries; skip media decoding in text-only mode; budget by available memory/storage; cancellation and recoverable staging; mobile large backup tests.|
|A03|P1|Quota rollback improved but cross-store crash/power-loss durability not demonstrated. IndexedDB commit and localStorage compensation are not a single durable cross-store transaction.|Durable restore journal/commit marker or consolidate authoritative state; startup recovery after forced termination at every phase; old or new consistent snapshot, no orphaned note media; encrypted restore cases.|
|A04|P1|Legacy import deduplication: missing saved work returns true; unsupported conversion returns true; text-only comparison ignores images/format. Harmless mock missing legacy content reproduced false duplicate. [libSame](https://github.com/iampjgb/verbo/blob/7c09df65f7e989a1be9dcacc38295a56e27cf278/index.html#L8198-L8202).|Unknown is not duplicate; repair stale records or keep distinct imports; verified hash/equivalence only; tests for missing file/work, identical text with different images, old/no hashes.|
|A05|P1|Offline readiness persisted; warm cache presence is not content verification. Live header Ready offline despite most optional resources absent (core vs all ambiguous). Isolated cached old byte case skips network; v265→v294 common hashes unchanged, so no observed actual stale content in that transition. [SW](https://github.com/iampjgb/verbo/blob/7c09df65f7e989a1be9dcacc38295a56e27cf278/sw.js#L26-L47) and [UI](https://github.com/iampjgb/verbo/blob/7c09df65f7e989a1be9dcacc38295a56e27cf278/index.html#L6741-L6751).|Verify essential pack on start; distinguish core ready from N optional packs; migration/version/fingerprint regression gate; retry old files on reconnection; test offline upgrade, partial cache/eviction, interruption, old/new data and SW lifecycle.|
|A06|P2/P1 if audio release-critical|Service-worker opaque audio cache lookup ignores byte range; mocked cache returned 200 full response with no Content-Range for request. Actual source CORS/range/seek not tested. [SW](https://github.com/iampjgb/verbo/blob/7c09df65f7e989a1be9dcacc38295a56e27cf278/sw.js#L40-L47).|Use supported CORS/range behavior or bypass cache for Range requests; if readable, correctly return 206 + Content-Range and 416 as appropriate; test seeking, resume, downloads, background and offline playback on physical devices.|
|A07|P2|Desktop Library 2 oversized covers (about 493 CSS pixels each at 1363 viewport), only about two books visible; category tabs crop/clutter near view toggle.|Responsive auto-fit grid, covers capped ~180–220 CSS pixels desktop; 4–5 columns at 1363 and two on most phones; visible title/actions, accessible filter overflow/menu.|
|A08|P2|Dictionary of Bible Themes and Strong's assigned differently across catalog and offline settings; KJV partial state differs. ISBE detail dismiss focus landed on Tyndale after recent-item reorder.|Single resource registry with ID, type, download state and source; preserve focus using stable resource ID; consistent status in all surfaces.|
|A09|P2|Search prematurely shows No results while indexing other translations; later returns Nicodemus for typo zicodemus. Search→Study John 3:16 drawer opens but reader pane remains at start of chapter; original-word list counts differ (26 vs 25 on sampled verse).|Loading state until relevant searches finish, explicit correction, cancellation of obsolete queries, selected verse brought into view, label source/edition differences and test alignment (not assume word lists are identical editions).|
|A10|P2|Accessibility improvements verified only for sampled desktop and CI selected widths/controls, not assistive technology. Focus bug above.|44 pt/CSS-pixel project target for touch controls; correct dialog focus and restoration, dynamic type, keyboard/screen-reader reading order and labels; real-device VoiceOver/TalkBack, Reduce Motion, high contrast.|
|A11|P2|Unmeasured performance: raw app shell grew 3,177,471→3,380,701 bytes (+203,230, ~6.4%); not observed transfer size or latency.|Capture repeatable cold/warm mobile/desktop/CPU throttled benchmark: LCP, INP, CLS, startup/reader/search/restore timings, memory; optimize code splitting/lazy resources/virtualization based on measurements. Budget regressions, not arbitrary shell bytes alone.|
|A12|P2|No exhaustive security or backup-key review: sanitization tests are valuable but CSP/header enforcement and encrypted restore are unverified; supplied backup digest is conditional on digest availability. Branch API reports unprotected.|Sanitizer regression corpus incl SVG/HTML/links; verify CSP compatibility and security headers; fail closed or explicitly warn on digest verification failures; wrong key, tampered encrypted backup and legacy recovery tests; require CI/review via ruleset or branch protection; validate dependencies.|
|A13|P2|Rights/provenance across resource packs require systematic inventory; some notices present. Missing full corpus of classic sermons etc. are product opportunities, not audit failures.|Per edition manifest, machine-readable license/credit, distribution and adaptation permissions, source checksum and revision; validate before shipping new resources.|

## Release readiness gates

1. P1 remediation: archive, duplicate detection, restore memory/crash, cache reconciliation; audio if promoted as a launch feature. Every fix has a regression test plus safe rollback.
2. Test fresh installs and upgrade from v265/v294 on physical iOS Safari/PWA, Android Chrome/PWA, desktop Safari/Chrome/Firefox and small screens. Include cross-tab and real storage pressure, OS kill, offline cold launch and reconnect, partial download and retry.
3. Accessibility: keyboard and screen reader; dialog entry/return focus; iOS Dynamic Type and zoom, dark/paper/white/high contrast and motion preferences; target sizes. Previous Apple HIG comparison was 74; adaptive layout and CI improved materially, but no new formal HIG certification or full device review performed.
4. Performance: baseline before optimizing; report measured p75 LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 as web vitals goals where applicable; separate offline cold start, search indexing, and import/restore; record device, build, dataset and conditions. These are targets, not current measurements.
5. Stress: bounded synthetic fixture sizes at increasing volume, e.g. 1k/10k notes, bookmarks and highlights; multiple import sizes and optional-pack failure; 10 repeated upgrade/restore cycles; document p95 times and memory/errors. No production stress or user data exposure.
6. Resource QA: compare source verse counts/checksums, source edition labels, search/reference alignment, coverage, download sizes and licenses. Sanity-check all 8 translations; verify SIL 36-book coverage and historical edition notices.
7. Require green CI and reviewer sign-off, deploy release candidate; retest offline, notes and backup on actual devices; capture repeatable before/after evidence. Track remediation via GitHub issues/PRs referencing IDs A01–A13. Proposed next PR: P1 data-integrity + offline regression tests, rather than new features.

## Sources

- Deployed site: https://iampjgb.github.io/verbo/v3/
- Audited tree: https://github.com/iampjgb/verbo/tree/7c09df65f7e989a1be9dcacc38295a56e27cf278
- Prior audit: https://github.com/iampjgb/verbo/pull/312
- Library expansion proposal: https://github.com/iampjgb/verbo/pull/314 (several recommendations implemented independently; proposal itself open at audit time)
- Current merge: https://github.com/iampjgb/verbo/pull/345
- CI: https://github.com/iampjgb/verbo/actions/runs/51909754781
- Catalog: https://github.com/iampjgb/verbo/blob/7c09df65f7e989a1be9dcacc38295a56e27cf278/index.html#L2498-L2525 and #L2761-L2767
- Smoke suite: https://github.com/iampjgb/verbo/blob/7c09df65f7e989a1be9dcacc38295a56e27cf278/tools/ci/smoke.py

Audit conclusions are limited to the pinned commit and observed deployment. Re-audit after remediation; do not represent the proposed gates as already passed.
