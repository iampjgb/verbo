# Verbo v3 — Comprehensive re-audit of v353
**Date:** December 29, 2026 (Asia/Manila)  
**Live:** https://iampjgb.github.io/verbo/v3/ — About confirmed v353, December 29, up to date.  
**Commit:** a49a5e40ca378f7d8a9c0f2a9847bcc0fc34894a (v3, merged PR #414).  
**Baseline:** v347 c7263f40bc4cc37467f08ba0bb16f55479462408; compare 17 commits ahead, 25 changed files.  
**Decision:** controlled alpha with independent backups; not unrestricted public release. Audit-only; no source changes, production deletion, or PR created.

## 1. Weighted assessment
Judgmental continuity rubric from prior audits; not formal certification or a measured percentage of tests passed.

|Area|Weight|v347|v353|Delta|
|---|---:|---:|---:|---:|
|UI/UX|15%|94|95|+1|
|Accessibility|10%|92|92|0|
|Functionality|20%|97|97|0|
|Offline and data integrity|20%|92|92|0|
|Security/privacy|15%|89|91|+2|
|Performance|10%|64|78|+14|
|Testing/maintenance|10%|98|98|0|
|Weighted total|100%|90.65|92.50|+1.85|

Rounded progression v265 78; v294 84; v308 88; v343 89; v347 91; v353 93. Priority denotes impact, not proof of production loss. Performance uplift reflects code changes plus developer benchmarks, not independently measured physical-device latency.

## 2. Release changes and performance
- [#409 v348](https://github.com/iampjgb/verbo/pull/409): less CSS recalculation, derived-list caching, lazy template. Developer tests at 4x desktop CPU throttle: all startup 5955→3457 ms; Home drawn 3585→2865; verse tap 250→134; Study open 873→643; close 693→268; Search open 586→210; typing grace 3078→1431; JS memory 92→57 MB.
- [#410 v349](https://github.com/iampjgb/verbo/pull/410): reported median of three under 4x throttle startup all 2468 ms, Home 2178, Study all 483. Relative to v347 5955/3585/873 respectively, approximately 59%/39%/45% reduction. Scenario timing definitions matter; don't equate all timing endpoints with LCP or INP.
- [#411 v350](https://github.com/iampjgb/verbo/pull/411): app.js ~2.6 MB separated from index ~1.2 MB, not a comparable download-size reduction. Offline Home 1688→1170 ms in a separate developer test. CSP script-src self + wasm-unsafe-eval; generic unsafe-eval removed. Retains inline-style allowances as appropriate; version-query fallback flaw F03.
- [#412 v351](https://github.com/iampjgb/verbo/pull/412): tag icon recognition and dark-mode contrast.
- [#413 v352](https://github.com/iampjgb/verbo/pull/413): shared read-only data in panes via WeakRef; reported heap reading 115→89 MB, dual search 175→124 MB, incremental pane 54→27 MB, 41 screens same text and 4 open/close loops. No independent low-memory device verification.
- [#414 v353](https://github.com/iampjgb/verbo/pull/414): separate erase page, backup option, explicit typed confirmation, same-version tab handling, scoped key/cache/IDB cleanup, privacy wording. Ordinary erase path tested by CI. F01/F02 incomplete-state issues below.

## 3. Evidence and smoke testing
- [PR CI 52454561693](https://github.com/iampjgb/verbo/actions/runs/52454561693) (head f96c3d57bea29d2770d8bc9017d50e9d1c6393eb): all five browser shards and file/release checks pass. [Merge CI 52460237196](https://github.com/iampjgb/verbo/actions/runs/52460237196): file/release pass; browser jobs skipped (not an independent rerun).
- Selected actual CI logs: [files](https://github.com/iampjgb/verbo/actions/runs/52454561693/job/162268495861) joins/book, manifest, version, core JSON, shell, support JS; [app 1](https://github.com/iampjgb/verbo/actions/runs/52454561693/job/162268665540) scoped erasure with second window, backup recovery, Home devotion, untrusted book/backup content; [app 2](https://github.com/iampjgb/verbo/actions/runs/52454561693/job/162268665514) focus/Escape/tap areas, CSP rejects injected code/connections, actual SW John 1 offline, missing cache reconciliation; [app 3](https://github.com/iampjgb/verbo/actions/runs/52454561693/job/162268665492) restore preview and cancellation, large backup zip/lock/corruption/repack/no room/retry. Drawers 1/2 and 2/2 pass.
- Independently reran repository unit.mjs with exact function ranges extracted from v353 app.js and exact erase.js and sw.js in Node 24: PASS joins/book. Not a full app build or a repeat of the full browser CI suite. Additional synthetic probes of v353 functions plus actual erase.js and SW fetch handler in isolated VMs. No real user data or network calls used.
- Live desktop About, Home/read navigation, privacy, Offline and backup, first erase dialog and cancel checked. First warning showed count, irreversible warning, save backup first, erase without new backup, cancel. No typed confirmation entered and no erasure invoked. Offline status settled from all "Not saved" to BSB saved, ~53 MB, optional 153 MB, 2/11 commentaries, 4/6 dictionaries; initial status flicker F04.
- Not independently tested: actual destructive erasure, physical iPhone/iPad/Android, VoiceOver/TalkBack, desktop/phone performance repeat, install/orientation, full offline lifecycle/audio seek, large live restore, deep penetration test, complete resource edition license audit.

## 4. Findings — new
### F01 P1: Erasure observer can declare success without verifying storage (reproduced)
Source: erase.js final observer branch: gone() checks vb-gone; some() only enumerates localStorage. Marker created before actual erase in run(). Observer calls done() if marker exists and no local keys, without await left() or checking explicit completion. Isolated Node VM executed exact script with marker and no other keys, simulated verbo-lib and verbo-v3-data-5 still present. Result: "Verbo is erased" and zero IDB/cache inspections. Direct entry with no marker and data present correctly says "Nothing was erased". This is a logical false assurance, not a verified production failure. Remedy: separate durable pending/succeeded/failed state, verify IDB stores and scoped caches on observer and restart, disclose unknown/failed states. Test interruption immediately after localStorage cleanup, blocked DB, cache deletion reject, storage unavailable, observer in another tab.
### F02 P1: Mixed-version writers and unfinished requests may outlive erase (source risk)
Source: index.html 15–16 early guard for current version; erase.js run/once/left; sw.js fetch lines 47–70 and warm cancellation. Older tabs lack new guard, and worker gone handling cancels warmer generation but fetch handler can write caches separately. Repeated sweeps are bounded, not a fence for delayed writers. No actual failure established. Remedy: durable erase epoch with explicit lifecycle, quiesce writers and worker fetch/cache writes, detect unsupported old clients or require closure, protect against stale in-flight puts, test suspended v352 tab, resume after successful v353 erase, pending fetches, offline and update. Verify no v3 records return and v2 keys/cache stay preserved. Consider same-origin scope and legacy naming inventory.
### F03 P2: Versioned shell URL matching ignores query string (reproduced in SW fixture)
Source: sw.js 67 caches.match(req,{ignoreSearch:true}), not exact version query. v350 introduced versioned support URLs. Exact worker handler in isolated VM asked for app.js?v=352, simulated cached v353 response for ignoreSearch; received v353 without network. Browser lifecycle could mix app versions; no actual live deployment corruption observed. Restrict shell match to active release and exact versioned URL for app/support assets; offline miss fails safely or reloads coherent shell. Acceptance: mixed old/new cache fixture with v352→v353 and update during dual panes, cold offline and old tabs.
### F04 P2: Offline status displays unverified Not saved during initialization (live)
Live Offline and backup displayed Ready offline with all translations and commentaries initially Not saved then correct cache data. Use checking/not yet verified state, avoid action errors during reconciliation, retain settled values only when valid, accessibility announce only stable change. Test fast/slow and no network with previous saved resources, cleared caches and unavailable IDB.

## 5. Prior findings retested
|ID|Status|Evidence and acceptance|
|---|---|---|
|E01 P1|Reproduced|app.js ntJoin 2333–2342: concurrent format-only bold update + tags results plain text and tags, formatting silently lost. Preserve formatting or both variants.|
|E02 P1|Reproduced|Three stale editors: first conflict retains right in a-c, third overwrites a-c with left; right disappears. Unique conflict IDs preserving every distinct payload.|
|E03 P1|Reproduced/partial|bkJoinMeta 1465–1467 and remap 3174–3192: equal updatedAt attachment remains old reference. 25 MiB+1 locked identical true, different trailing byte false, corrupt null; app.js 3150 same() still treats null/catch as equal. Require verified equality, remap retained content and checksum links.|
|E04 P2|Reproduced|Duplicate backup rejected (good); book local filename mismatch, backup local encryption bit mismatch and book central encryption bit accepted synthetic hello. Validate local/central names, supported flags, sizes, bounds, preflight and errors.|
|E05 P1|Source-confirmed|app.js 3193 marker write failure swallowed before storage mutation; preflight 3110 equal-size collisions still underestimated. Fail closed before restore, stage and roll back, count worst-case collisions, inject quota and marker exceptions.|
|E06 P2|Deferred|FB_FORM remains empty, feedback disabled; no-cors transport acknowledgment 6424–6425 not actual success. If enabled, verify server receipt and privacy.|
|C04|Open|Portrait manifest/startup lock; confirm tablet orientation and installed native behavior.|
|D03|Partial|Prior Web Locks fallback and multiple active drafts risk remains for dedicated regression.|
|A06|Pass in component scope|Readable cache ranges 206/416; actual playback/seek on iOS outstanding.|
|A12/D04/D05|Improved, incomplete|CSP and scoped reset better; F01/F02 remaining.|
|A13|Partial|Attribution source/fingerprint gate from previous release; edition, redistribution, offline permission/location and source origin still need inventory.|
|A11|Improved|Developer-controlled startup/heap comparisons; physical-device budget tests pending.|

## 6. Independent probe outputs
|Probe|Outcome|
|---|---|
|Repository extracted unit suite|PASS|
|Stale unrelated edit; stale deleted note; independent additions|PASS|
|Format-only edit vs tag concurrently|FAIL — formatting lost|
|Third conflicting edit|FAIL — right conflict copy overwritten|
|Equal-time attachment remap|FAIL — old ID retained|
|25 MiB+1 encrypted identical vs one trailing byte differs|PASS true/false|
|Damaged locked file|Helper null; caller unsafe equality policy|
|Duplicate ZIP backup|PASS rejected|
|Book local name mismatch|FAIL accepted|
|Backup local encryption flag mismatch|FAIL accepted|
|Book central encryption flag|FAIL accepted|
|Range 2–4, suffix -3, unsatisfiable 10-, suffix -0|PASS 206/206/416/416|
|Multi-range|200 full response (feature unsupported, assess clients)|
|Erase observer with marker and residual mock DB/cache|FAIL "Verbo is erased", zero storage checks|
|Erase observer direct address without marker|PASS "Nothing was erased"|
|Versioned request v352 with simulated v353 cached|FAIL v353 response, zero network calls|
|Live first erase confirmation and cancel|PASS; non-destructive only|

## 7. Release gates and recommended PRs
1. P1 privacy erase hardening (F01/F02): persistent pending/completed status, verified storage, fence old writes, tests for partial failure, offline, update, old tabs, and preserving older Verbo. No real-user erase for test.
2. P1 note integrity (E01/E02/D03): rich-text and independent metadata merge, conflict identity, two/three-tab and no-Web-Locks tests, verify all distinct payloads survive and draft ownership respected.
3. P1 backup reliability (E03/E05): fail closed on equality uncertainty, remap even equal timestamps when correct, durable marker before mutations, capacity worst case, interrupted and retry restore, 25/100/250 MiB and low quota; validate checksums. Larger only when device supports.
4. P2 cache/archive (F03/F04/E04): coherent exact versions, offline loading state, invalid archive bounded rejection.
5. Device acceptance: installed and Safari iOS, iPad portrait/landscape, lower-memory Android; first install, warm/cold start/reopen, network dropout, cache eviction, low quota, old tab updater, offline audio seek, 1k/10k notes, two-pane switching. Capture repeatable LCP/INP/CLS and p50/p95 startup/heap, target LCP ≤2.5s/INP ≤200ms/CLS ≤0.1 as suggested budgets not observed results. VoiceOver/TalkBack, Dynamic Type, keyboard, contrast, focus order and hit targets. Maintain licensing inventory per edition and source.
6. Keep 5/5 CI shards and file/release checks passing. E06 disabled until verified delivery. Use named regression IDs and attach exact commit/run evidence.

## Sources
[Exact v353 tree](https://github.com/iampjgb/verbo/tree/a49a5e40ca378f7d8a9c0f2a9847bcc0fc34894a) | [Compare v347…v353](https://github.com/iampjgb/verbo/compare/c7263f40bc4cc37467f08ba0bb16f55479462408...a49a5e40ca378f7d8a9c0f2a9847bcc0fc34894a) | [Live v3](https://iampjgb.github.io/verbo/v3/) | [PR #414](https://github.com/iampjgb/verbo/pull/414). Source code and CI evidence checked at audited revision, not necessarily future HEAD. Prior report: v347 comprehensive re-audit Dec 29 2026.

**Conclusion:** noticeable performance, memory and security progress. Highest residual risk is silent note/restore loss or false erasure assurance. Controlled alpha suitable; hold broader public rollout until P1s and physical-device release gates pass. No PR, code change or actual deletion was performed.
