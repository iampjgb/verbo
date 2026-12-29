# Verbo v3 — Comprehensive re-audit of v357
**Date:** December 29, 2026 (Asia/Manila)  
**Live:** https://iampjgb.github.io/verbo/v3/ — confirmed About Version 357 · December 29, 2026 · up to date, with Clearer credits.  
**Audited revision:** 933c2a79aba7ce1391f0948bb4bbb6002fe01232 (merged #422, main).  
**Baseline:** v353 a49a5e40ca378f7d8a9c0f2a9847bcc0fc34894a, audit #415. At audit time the GitHub v3 branch still showed v354 (cb00bd5683681e4d29a7ad65f2fa8ae11b240f9f), while main #420–422 and the live site showed v355–357. Do not use a stale branch as the deployment source. Audit exact commits; no repository writes.

## 1. Weighted assessment
|Area|Weight|v353|v357|Delta|
|---|---:|---:|---:|---:|
|UI/UX|15%|95|96|+1|
|Accessibility|10%|92|92|0|
|Functionality|20%|97|98|+1|
|Offline/data integrity|20%|92|94|+2|
|Security/privacy|15%|91|93|+2|
|Performance|10%|78|79|+1|
|Testing/maintenance|10%|98|99|+1|
|Weighted total|100%|92.50|93.75|+1.25|

Rounded 94 vs 93. Engineering judgment, not formal certification or a measured pass percentage. Controlled alpha recommended; broader release remains conditional on integrity and physical device gates.

## 2. Intervening releases
- [#416 v354](https://github.com/iampjgb/verbo/pull/416): formatting-aware note merges, unique conflict names, erase observer checks all stores, older open window warning, worker generation fence for pre-erase writes, cache version filtering, Checking UI, backup safety-copy fallback IndexedDB, backup local ZIP encryption flag. E03 intentionally retained, E06 disabled.
- [#417](https://github.com/iampjgb/verbo/pull/417): publishing removes v2 and preview while retaining branches per PR. [#418](https://github.com/iampjgb/verbo/pull/418): main address redirect, legacy users' choice, old app moved to old.html; old verse deep links remain in old app because v3 lacks them. These are publishing/legacy changes, not verified independently in live device tests.
- [#420 v355](https://github.com/iampjgb/verbo/pull/420): copies underlying bytes before storing slices on Apple-vendor browsers to address reported picked-file WebKit corruption, repairs whole backup masquerading as an attachment, cross-device conflict handling, WebKit backup job. Newer incoming note preserves distinct local older version when not previously restored; older incoming divergence is disclosed but not added. Equal timestamp divergence is not accounted for.
- [#421 v356](https://github.com/iampjgb/verbo/pull/421): full browser suite in WebKit as well as Chromium (engine-level, not physical iOS), restore result rows simplified, offline data fetch no longer attempts two obsolete prototype paths.
- [#422 v357](https://github.com/iampjgb/verbo/pull/422): About groups and licence links; notices for fonts, emoji, bsb-align, spelling and 3D ark; Biblica adaptation wording, KJV territorial wording and share-alike disclosure; original generated notebook textures, asset checks. Live About confirmed new sources and notices in UI; no independent legal determination of rights for all editions or territories, no blanket approval for commercial redistribution. Keep machine-readable provenance and licence records.

## 3. Evidence and tests
- [Exact v357 PR CI 52523498009](https://github.com/iampjgb/verbo/actions/runs/52523498009): 10/10 browser jobs (5 Chromium; 5 WebKit including backups/offline); files and aggregate release passed. [Merge CI 52525569185](https://github.com/iampjgb/verbo/actions/runs/52525569185): files/release pass, browser skipped; not an independent rerun.
- [Files](https://github.com/iampjgb/verbo/actions/runs/52523498009/job/162498586729): joins/book, backup notes, manifest/core/shell/version checks. [Safari backups/offline](https://github.com/iampjgb/verbo/actions/runs/52523498009/job/162498781458): simulated iPhone→iPad JSON 48KB, locked 65KB, ZIP 27685KB and locked 27686KB, reopens/offline new page all PASS. [Safari app1](https://github.com/iampjgb/verbo/actions/runs/52523498009/job/162498781744): devotion, untrusted book/backup content, erase with second window PASS. [Safari app2](https://github.com/iampjgb/verbo/actions/runs/52523498009/job/162498781792): focus, Escape, tap targets, offline list agreement, licences open, CSP stops injected code/connections PASS.
- Independently ran exact v354 and v357 repository unit.mjs against exact extracted app.js ranges and full erase.js/sw.js in Node 24. v357 PASS joins/book and notes from a backup. v354 unit suite includes 400 random rounds of 4-window edits; v357 retains it. Separate bounded synthetic probes exact v357 ntJoin/bkJoinNotes, erase observer, SW fetch and bkUnmend. No real user data altered or erased.
- Live browser Home/menu/About worked; v357 confirmed (not simply assumed from the v3 branch), credits list visibly expanded. No independent full live browser regression, no physical iPhone/iPad or Android, no VoiceOver/TalkBack, no production backup/erase/recovery, no full stress or independent performance timings. Prior benchmarks from v348–352 are still developer-reported. New CI is valuable but not substitute for device test.

## 4. Previous issue register
|ID|Status / evidence|
|---|---|
|E01|Original concurrent bold/tag passes. G01 repeated-word formatting placement fails.|
|E02|Original three stale editors pass, all left/right/third retained in unique conflict copies. 400 randomized rounds pass. New formatting provenance and metadata equivalence need targeted tests.|
|E03|Open: same-time attachment remap retains old ID; locked read null/catch still counts equal (app.js 3183). v355 partial repair for whole-backup-as-file is useful. Must distinguish proven equal vs unreadable without overwriting good local file; preserve incoming item as separate/quarantined when uncertain.|
|E04|Partial: backup local encryption mismatch now rejected in exact v354 probe; v357 zipLazy and zipOpen functions identical to v354. Book local header filename mismatch and central encryption bit accepted in v354; still present in v357. Duplicate backup path rejects.|
|E05|Partial: fallback DB preimage and fail-before-change if no space, CI tested; capacity estimation with equal-size collisions remains separate issue. G03 fallback recovery marker lifecycle still unsafe.|
|E06|Deferred: FB_FORM empty (app.js 1495), no-cors success issue until activated.|
|F01|Original observer defect fixed: fixture with marker and residual cache shows Not everything was erased and checks storage; empty fixture shows Verbo is erased; direct URL without marker says Nothing was erased. Distinct durable phases desirable.|
|F02|Improved: newer worker who asks other windows, run generation prevents stale fetch puts; CI mixed old window simulated. Residual fail-open/override risk G05.|
|F03|Partial: current shell cache limited to active version; offline older miss returns error. Online fallback G04 remains.|
|F04|Checking label introduced in source; no independent live timing retest.|
|A13|Better credits and licence notices; edition/source/territory and share-alike release packaging still need maintained verification.|
|C04|Physical orientation, tablet install/manifest acceptance pending; test tablet manifest introduced in earlier releases.|
|D03|Old Web Locks fallback risk needs regression with unsupported locks and multiple unsaved drafts.|
|A11|Performance evidence from prior releases; fewer failed offline requests v356, no new independent device metrics.|
|A06|Cached range component previously passes; real iOS playback/seek still untested.|

## 5. Newly reproduced findings
### G01 P1: Positional formatting edits remain invisible with repeated words
app.js 2344–2365 ntFmt normalizes formatting pieces without offsets; both '<p><b>one</b> one</p>' and '<p>one <b>one</b></p>' produce the same piece list for body 'one one'. Exact v357 ntJoin: first note bold on first occurrence, second window moves bold to second, concurrent tag change. Output first bold, tag retained, no conflict. Earlier simple bold test passes. Remedy: compare canonical semantic markup or positional normalized ranges; exclude only proven generated artifacts; test repeated phrases, duplicate list items, nested marks, partial overlaps, link edits and explicit removal. Preserve both if uncertain.

### G02 P1: Equal-time divergent backup notes silently discarded
app.js 2367–2370 bkJoinNotes calls bkJoinMeta (1472) which adopts strictly newer timestamps. If incoming and local have same ID and timestamp with different body, neither > nor < branch triggers. Exact fixture local text t=2, remote text t=2 → output only local, copies=0, older=0. Equal-time attachment remap also remains old. With incoming newer t=3, local t=2, both preserved; when incoming older, older divergence reported but not imported (intentional current policy, recommend offer keep both rather than assume clocks are accurate). Use content fingerprints/ancestry instead of timestamps alone; detect tie/clock skew, repair IDs without incorrect link loss. Tests equal timestamps, reversed order, offline concurrent edits and repeated restore.

### G03 P1: Fallback preimage may disappear before recovery completes
app.js 3243–3244 noP removes vb-rjp and, if spare, asynchronously deletes single bkWas; invoked after failed first transaction before Blob→bytes retry; retry reuses spare flag but does not recreate preimage. Also preimage is prepared outside notes lock, not uniquely scoped per restore. bkUnmend at 3313+ removes marker if P.was missing. Isolated exact v357 method invoked with marker '{"id":"retry","db":1}', no bkWas and a partial setting; returns false, removes marker, retains partial-new. This reproduces recovery behavior, not actual production crash. Remedy: per-restore durable journal, create/update under same lock, keep preimage until retry finishes, fail closed with recovery UI if missing, never erase evidence without confirmed committed/reverted state. Test Blob put failure→retry→interruption, two concurrent restores and deletion rejection, full quota.

### G04 P2: Online wrong-version asset still possible (mock)
sw.js fetch handler chooses exact global cache match for noncurrent query. If none, network fetch(req) returns any 200 response unvalidated. Exact v357 VM with a mocked static server: requested app.js?v=353, no exact cached old asset, server returns v357; offline status 0 as expected, online status 200 containing v357. Not evidence deployed client actually mixed. Use immutable hashed assets and matching shell manifests, or verified response version; fail safe and recover by coherent reload. Test old HTML + new SW online and offline, including update race and missing old asset; scope navigation to coherent shell cache.

### G05 P1 risk: Erasure detection is still fail-open when old worker cannot answer
erase.js others() uses timeout→null and coerces to 0, worker who catch returns 0. After two retries user can choose Erase anyway; generation fence only applies to cooperating worker and old tabs may persist. Risk based on source; not live reproduced. Explicitly distinguish unknown from zero, make no-write phase durable, disable unsafe success for unresolved clients or clearly state partial/uncertain before proceeding, test unsupported prior worker, suspended clients, in-flight audio/storage, and worker restart. Do not destroy test user's real data.

## 6. Test outcomes
|Probe|Outcome|
|---|---|
|Extracted exact v357 unit suite and CI|PASS|
|Three stale editors|PASS, all three payloads retained|
|Bold + tags normal|PASS|
|Repeated-word bold moved + tags|FAIL original formatting retained|
|Cross-device incoming newer divergent|PASS both preserved|
|Equal timestamp divergent|FAIL local only, no notification|
|Equal timestamp attachment remapping|FAIL old link|
|Older incoming divergent|Disclosed not added; design limitation|
|Missing fallback recovery preimage|FAIL marker lost, partial setting remains|
|Erase observer residual/mock cache|PASS correct warning|
|Erase observer empty/no request|PASS|
|Older asset miss offline|PASS fail safe|
|Older asset miss online mocked current response|FAIL 200 newer asset|
|ZIP local header encryption (v354, functions identical v357)|PASS rejected|
|Book local name/central lock flag (same code)|FAIL accepted|
|WebKit round trip and offline tests (CI)|PASS|
|Live About v357|PASS|
|Physical iOS/Android and full stress|Not tested|

## 7. Priority remediation / acceptance criteria
1. P1 G02/E03: note identity, attachment remap, preserve divergent equal-time revisions and explicitly report unknown equality; no loss from clock skew, backup retries or unreadable content.
2. P1 G03/E05: per-restore journal lifecycle and two-window locking; simulate crash, retries, quota, missing preimage; all data checksums match before or after.
3. P1 G01/E01 + D03: positional canonical format comparisons, conflict metadata, multiple draft ownership, no Web Locks fallback; retain both meaningful changes and all versions.
4. P1 G05/F02: safe erasure when old/unknown client and worker cannot cooperate; test suspended windows and in-flight cache writes, preserve unrelated origin data, accurate completion state.
5. P2 G04/F03 and E04: immutable versioned asset paths; central/local archive metadata and unsupported flags, bounded safe rejection.
6. Physical device test plan: actual iPhone/iPad with iOS Safari and Home Screen install, Android Chrome lower-memory device, tablet orientation, offline update/checking state, restart, audio range seek, 25/100/250 MiB restore if device supports, 1k/10k notes, two-pane stress, screen readers and keyboard. Record p50/p95 startup, LCP/INP/CLS/heap, battery/storage, and verified backup content checksums. Keep 10/10 browser jobs green.
7. Keep edition/licence catalogue per source, edition, attribution, licence URL, modification, territory, redistribution permission and notices; audit legacy redirects and deep link continuity. Feedback stays disabled pending verified delivery.

## 8. Conclusion
94/100 rounded. Important improvements to notes, erasure checks, WebKit backup compatibility and provenance. Controlled alpha is reasonable with independent backups; hold unrestricted release until high-priority integrity cases and physical-device validation pass. Latest app code verified at main merge #422, not older v3 branch; future PR should confirm publishing branch before targeting. Audit read-only, no new PR created.

**Source:** [v357 exact tree](https://github.com/iampjgb/verbo/tree/933c2a79aba7ce1391f0948bb4bbb6002fe01232) | [PR #415](https://github.com/iampjgb/verbo/pull/415) | [v357 CI](https://github.com/iampjgb/verbo/actions/runs/52523498009) | [live](https://iampjgb.github.io/verbo/v3/).
