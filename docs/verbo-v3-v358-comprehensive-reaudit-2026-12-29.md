# Verbo v3 — Comprehensive re-audit of v358
**Date:** December 29, 2026 (Asia/Manila)  
**Live:** https://iampjgb.github.io/verbo/v3/ — About confirmed Version 358 · December 29, 2026 · up to date, "Safer notes and restores".  
**Audited commit:** e856786d5bf9f00d03d7f13c90878616aa3d3865 (main, merged [#424](https://github.com/iampjgb/verbo/pull/424)).  
**Baseline:** v357 933c2a79aba7ce1391f0948bb4bbb6002fe01232 / audit [#423](https://github.com/iampjgb/verbo/pull/423). Compare two commits ahead, nine changed files. No source changes or new PR made during audit.

## 1. Weighted assessment
|Area|Weight|v357|v358|Delta|
|---|---:|---:|---:|---:|
|UI/UX|15%|96|96|0|
|Accessibility|10%|92|92|0|
|Functionality|20%|98|98|0|
|Offline/data integrity|20%|94|95|+1|
|Security/privacy|15%|93|94|+1|
|Performance|10%|79|79|0|
|Testing/maintenance|10%|99|99|0|
|Weighted total|100%|93.75|94.10|+0.35|

Rounded 94 remains. Judgmental engineering rubric, not certification or percentage of tests passed. No change to independent performance evidence; fixes are valuable but remaining P1 integrity risks hold broad public release. Controlled alpha with independent backup copies is reasonable.

## 2. Changes / evidence
PR #424 adds position-aware formatting, equal-time divergent backup copying, per-attempt named recovery preimages under the restore lock, explicit warning for missing recovery preimage, explicit unknown other-window state, and a version guard that reloads once per minute when script/HTML versions disagree. ZIP book validation and locked-file unknown equality intentionally not changed per PR. New named unit/browser tests.

- Exact [PR CI 52535286450](https://github.com/iampjgb/verbo/actions/runs/52535286450): 10/10 browser jobs (5 Chromium, 5 WebKit), files and aggregate release check all passed. [Merge CI 52542312379](https://github.com/iampjgb/verbo/actions/runs/52542312379): file/release pass, browser skipped; not independent rerun.
- Actual logs: [files](https://github.com/iampjgb/verbo/actions/runs/52535286450/job/162538884191) joins, notes from backup, manifest/version, shell/core; [Chromium app1](https://github.com/iampjgb/verbo/actions/runs/52535286450/job/162539144831) and [WebKit app1](https://github.com/iampjgb/verbo/actions/runs/52535286450/job/162539144878) no room for safety copy, second try has its own, scoped erase with second window, all pass; [WebKit backups/offline](https://github.com/iampjgb/verbo/actions/runs/52535286450/job/162539144920) 48KB JSON, 65KB locked JSON, 27685KB ZIP, 27686KB locked ZIP, offline reload/new page all pass. Engine emulation, not physical iOS hardware.
- Independently ran exact v358 repository unit.mjs with exact source ranges extracted from app.js and full erase.js/sw.js (Node 24): PASS joins and book check, PASS notes from a backup. Includes existing 400 random rounds, repeated word/tick, same timestamp, figure collision, repeated restore. Additional bounded isolated component probes of ntPos/ntIn/bkJoinNotes/bkLocal/bkUnmend, service-worker fetch, version guard, erase observer. One intentionally capped subprocess timed out after 1 second; no real user data touched. Not a full independently rerun Playwright pipeline.
- Live Home, menu, About navigation and version confirmed. No real destructive erasure, backup mutation, or production exploitation. No independent physical iPhone/iPad/Android, VoiceOver/TalkBack, full stress, real playback seek, or repeatable performance/device benchmarks.

## 3. Prior findings
|ID|v358 result and remaining gate|
|---|---|
|G01/E01|Original repeated word bold move + tag retains move and tag, exact test passes. New H01 boundary nontermination.|
|G02|Original divergent equal timestamp text now preserves both; actual figure data-file collision same-time also preserves two versions, repeated restore test passed. H02 later restore lineage and H03 metadata remain.|
|G03/E05|Named recovery preimage for each attempt under lock, re-created for retry; missing preimage fixture displays "A restore didn't finish", not silent. Still removes marker with warning and partial persisted setting. H04 failed undo; recovery write errors require fault injection. Capacity estimation equal-size collision remains separate prior finding.|
|G04/F03|New script guard attempts reload for mismatched requested version. Worker exact fetch still returns newer asset on online cache miss in mock; H05 guard bypass conditions, immutable asset names advised.|
|G05/F02|Unknown/no response now distinct null; old worker who error returns null. Prompts close windows; intentional Erase anyway override after further attempts gives warning. No absolute guarantee if user overrides; test worker restart/deferred writers and make completion conditional.|
|E02|Three stale editors distinct copies preserved (independent pass).|
|E03|Unreadable locked file is still considered same (app.js 3190, true on null/catch); distinguish unverifiable without replacing good local file. Naked img equal-time fixture still retains old link; figure-format attachment fixture passes, so do not claim all attachment remapping fails.|
|E04|Book ZIP local/central metadata/flag validation declined; checksums protect bytes but not all archive metadata. Prior bounded findings remain; backup local flag rejection fixed v354.|
|F01|Exact observer fixture cache remains -> warning; no cache -> erased; direct no marker -> nothing erased, pass.|
|F04|Checking offline state remains in source; no independent live loading timing replay.|
|E06|Feedback disabled; verify receipt before activation.|
|A11/A06/C04/D03/A13|Repeatable real device performance, audio seek, orientation/install, no-Web-Locks draft fallback, edition-specific licence/provenance remain device/acceptance gates.|

## 4. New findings
### H01 P1 — Nontermination in positional formatting comparator (reproduced component)
app.js 2348–2354 ntPos strips numeric NBSP entities from normalized positional text but retains them in formatted pieces; ntIn loops searching A.t without rejecting empty strings. With synthetic note body empty and html '<p><b>&#160;</b></p>', ntPos returns t='' and f=[{at:0,p:'<b>&#160;</>'}]. Other note body x, html '<p>x</p>' has t='x', f=[]. ntIn calls indexOf('', i+1); JS clamps start to length, so final index repeats. Exact component in isolated process hit a 1-second timeout with exit 124; no live user app hang tested. Input reachability through note/backup normalization must be verified. Remedy: canonicalize empty/whitespace entities consistently; guard zero-length input, bound iteration count and advance strictly past last position; include empty, numeric entities, zero-width, figures-only, whitespace and long repeated text tests. Ensure browser worker/offline UI not frozen.

### H02 P1 — Second cross-device restore loses previously preserved local revision (reproduced)
app.js 2374–2377 bkJoinNotes and 3233 bkSeen stores incoming timestamp by original ID even when equal-time restore left local original untouched and put incoming in a copy. Fixture: local 'local' at t=2, incoming 'remote' t=2 -> main local, copy remote, correct. Next incoming 'remote revised' t=3 with seen={a:2} (as persisted by bkSeen) -> main remote revised, copy remote; local disappears with no new copy. Timestamp alone is not lineage. Remedy: persist content hash/revision ID and resulting local/incoming identity, track applied backups only, preserve divergence unless exact applied content proven. Tests equal-time followed by newer, older restore followed by newer, reordered backups, multiple devices, idempotent repeated restore, metadata and attachment IDs.

### H03 P2 — Equal-time identical text with divergent metadata is silently treated as same (reproduced)
ntIn compares body, figures and formatting, not titles/tags/folders/other meaningful metadata. Exact bkJoinNotes fixture same text/time with Local title + local tag vs Remote title + remote tag yields only Local and local tag, no notice/copy. May be intended local preference, but violates broader preservation expectations when backed-up metadata is meaningful. Specify field-level merge semantics and conflicts; preserve independent tag additions, disclose competing titles/folders, never infer equality solely from body. Test metadata-only edits and twice restored copies.

### H04 P1 — Failed settings rollback discards journal, yet restore can report nothing changed (reproduced primitive)
app.js 1470–1473 bkLocal.undo splices entire journal before attempting writes and catches every exception. Exact mocked storage old->new, then reject put during undo: returns undefined, state remains new, kept journal [] (lost). Caller at 3252 invokes undo then noP, removing durable marker and fallback copy; on failed restore UI at 3257 says Nothing was changed. This is a reproduced component fault, not an actual live restore failure. Remedy: verify every recovery write, preserve durable journal for unresolved keys, retry or show partial state; abort retry if rollback incomplete; retain conflict evidence if concurrent changes; add fault injection after successful local write and failure during reversal. Do not promise nothing changed without verification.

### H05 P2 — Version mismatch reload guard is advisory and fail-open (reproduced component)
app.js 1–6 version guard IIFE reloads when document.currentScript v differs, but execution continues after IIFE. Exact guard fixture v357 requested, v358 code: fresh reload 1; recent vb-mix marker reload 0; sessionStorage denied reload 0; code after guard reached in each. sw.js 72 online miss returns whatever server answers (mock v358 from v353 URL, status 200). Improvement from v357 but guard doesn't block app init when correction cannot occur or throttled. Remedy: immutable versioned asset names and coherent shell; reject mismatched logic before initialization, safe reload/recovery UI, avoid endless reload. Test same/old/new worker, denied session storage, recent marker, offline and update in two panes. No actual deployed mixed-code failure observed.

## 5. Independent probe register
|Test|Result|
|---|---|
|Exact extracted v358 unit suite|PASS|
|Three stale editors; ordinary bold/tag|PASS|
|G01 repeated word move + tag|PASS|
|G02 equal-time divergent text|PASS|
|Equal-time figure attachment ID collision|PASS both retained|
|G03 missing recovery preimage|Warning shown, partial setting remains; marker removed|
|F01 observer residual cache|PASS warning|
|Older asset miss offline|PASS error rather than incompatible cached response|
|H01 normalized empty formatting|FAIL timeout 1 s|
|H02 next restore with timestamp-only seen|FAIL local revision absent|
|H03 same content/time metadata differs|FAIL incoming metadata omitted without notice|
|H04 undo write exception|FAIL partial write retained, journal empty|
|H05 recent marker / storage denied|FAIL no reload and continuation, guard scope|
|WebKit & Chromium CI|10/10 PASS|
|Physical devices, real stress|Pending|

## 6. Remediation order / release gates
1. H01 immediately: terminate comparator for all inputs, budget complexity, regression tests with HTML entities and notes without body; test normalized import route, no app hang.
2. H02/E03: revision identity and known/equal/unknown comparison, preserve local distinct text/attachment and do not assume timestamp ancestry. H03 metadata merge semantics.
3. H04/G03/E05: verified rollback; per-restore journal must not be cleared on failure; explicit recovery UX and fault tests at each mutation/retry boundary, multi-window and low quota.
4. H05/G04/F03: immutable and validated shell assets; block initialization on incompatible code.
5. F02/G05: record override and uncertainty, fence deferred workers and old tabs; verify scoped stores with users' permission, never execute destructive production test. E04 complete archive validation.
6. Physical release gates unchanged: actual iPhone Safari + installed PWA, iPad landscape/portrait, lower-end Android, install/restart/update, offline cache eviction, audio seeking, 1k/10k notes, two panes, memory and latency p50/p95, 25/100/250 MiB restore if device supports, screen readers and focus. Track licence editions and sources. Keep all 10 browser shards passing; E06 disabled until verified.

**Conclusion:** v358 is materially safer in original cases, but cascading restores and normalized-empty formatting demand high-priority remediation. Score remains rounded 94. Controlled alpha with independent backups, hold unrestricted release pending P1s and hardware validation. Audit only; no PR or source changes.

**References:** [v358 tree](https://github.com/iampjgb/verbo/tree/e856786d5bf9f00d03d7f13c90878616aa3d3865) | [compare v357–v358](https://github.com/iampjgb/verbo/compare/933c2a79aba7ce1391f0948bb4bbb6002fe01232...e856786d5bf9f00d03d7f13c90878616aa3d3865) | [PR #424](https://github.com/iampjgb/verbo/pull/424) | [CI](https://github.com/iampjgb/verbo/actions/runs/52535286450) | [Live Verbo](https://iampjgb.github.io/verbo/v3/).


## 7. Performance improvement programme — target 90+/100 (P2, H06–H11)
**Current performance subscore: 79/100. Target: at least 90/100, earned by reproducible measurements, not asserted merely when code is merged.** At the same other-category scores, attaining 90 would increase the overall weighted score from 94.10 to 95.20 (rounded 95). No new timings were independently measured in v358. Prior developer-reported benchmarks: v347→v349 all startup 5955→2468 ms, Home drawn 3585→2178 ms, Study open 873→483 ms (4× throttled desktop); v347→v348 search open 586→210 ms, typing grace 3078→1431 ms; v352 shared reading heap 115→89 MB, dual search 175→124 MB, incremental pane 54→27 MB. These are reference scenarios, not v358 physical-device baselines.

### Root-cause candidates (source observations; profile before implementation)
|ID|Priority|Issue / observation|Proposed work|
|---|---|---|---|
|H06|P1|ntIn nontermination (H01) is a performance and reliability blocker; repeated text comparisons may be expensive.|Guarantee bounded progress, early empty/degenerate cases, cache normalized positional representation per revision, linear/bounded comparison, tests for repeated/long text and adversarial inputs.|
|H07|P2|App.js remains approx. 2.61 million characters; index.html approx. 1.19 million characters. Large initial parse/compile and template work is a plausible startup cost, not a measured bottleneck.|Trace parse/compile, network compression and critical rendering. Split Home/reader essentials from on-demand research, maps, PDF, dictionaries, audio, notebook tools. Precache version-coherent essential assets; prefetch optional chunks after first render or on explicit download. Verify offline startup and module loading.|
|H08|P2|componentDidMount (app.js 3019) wires many handlers and schedules warm lexicon at 5s; componentDidUpdate (3024 onward) runs multiple watchers, fixSrcs, rdSave and image/use DOM scans.|Measure per-action traces and call counts; gate watchers on relevant state/key, batch writes, coalesce DOM scans using dirty regions, debounce nonessential persistence only with safe flush on lifecycle, prevent timer/event leaks. Preserve focus, scroll, save durability.|
|H09|P2|lexLoad (2874+) has 10 ms yielding already; dataNet (266+) parses JSON/gzip in main app, search first triggers loadAllWorks.|Profile input delay, index/parse cost; move costly index/query/decompression to worker if profiling justifies it, use per-book/lazy indices, cache validated prepared indices versioned by source, cancel outdated queries, virtualize long result lists. Keep cross-reference ordering, exact counts and offline query support.|
|H10|P2|Shared data via WeakRef (258+) improved dual panes, but low-memory physical results are missing. Libraries, audio, maps, large backups and opened panes may jointly pressure memory.|Profile single/dual pane, retained heap after close/GC, revoke object URLs, terminate workers and remove listeners, cap optional caches/decoded assets (never user data), stream restore and previews, avoid unnecessary full Blob copies. Use device-specific metrics, not unsupported cross-engine heap comparisons.|
|H11|P2|Background offline warming, optional downloads and update caches may contend with active reading/search and create quota pressure.|Prioritize interactive work, pause/yield warm downloads under interaction, cap concurrent requests, deduplicate network, show progress/cancel/retry, verify coherent versioned shell and offline resources, add low-storage tests. Never sacrifice offline coverage, data integrity or privacy for speed.|

### Measurable acceptance targets (proposed engineering budgets, not observed values)
Use the same seeded dataset, selected versions, theme and viewport for baseline v358 and candidate; include empty profile, 1,000/10,000 notes, 2/11 commentary and full downloaded lists, single/dual pane, 25/100/250 MiB backup where device capacity permits. Measure ≥20 runs per primary scenario/device (warmups excluded) and p50/p75/p95, report cold and warm separately. Test physical iPhone (Safari + installed PWA), iPad (including dual-pane), budget/mid-tier Android Chrome and repeatable 4× desktop throttling with documented network. Cold online is fresh cache/profile; warm online/offline is fully installed with required assets present. Record app commit, device/OS, browser, CPU throttle, connection and resource state.
|Metric|Proposed target / acceptance|
|---|---|
|Cold Home usable (regular 4G, baseline devices)|p75 ≤ 2.5s, p95 ≤ 4s; report LCP and time-to-first-usable separately, not just splash removal|
|Warm installed, offline Home usable|p75 ≤ 1.5s, p95 ≤ 2.5s; verified complete first usable Bible view without network|
|Chapter navigation, verse tap, open Study/Search/Journal|p75 input-to-visible result ≤ 200ms, p95 ≤ 400ms for ready local data; cold resource fetch tracked separately|
|Search typing and local results|input echo p95 ≤ 100ms; first meaningful results p75 ≤ 500ms with ready index; full local corpus p75 ≤ 1.2s or documented staged progress; stale requests canceled|
|Interaction stability|p75 INP ≤ 200ms where supported, CLS ≤ 0.1; equivalent measured interaction latency where INP unavailable. No unexplained long task >100ms in common interactions on baseline devices; list main-thread tasks >50ms and reduce them.|
|Memory/dual panes|4× desktop reference incremental pane ≤ 30MB measured comparably to v352; dual pane reading/search total no regression >10% vs fresh v358 measured baseline; on iOS/Android no forced reload, tab crash or persistent upward trend after 20 open-close loops. Report actual device memory tools/limitations.|
|Offline and resource contention|100% planned reader/offline smoke coverage; stable input latency during background warming, restore and download progress; no redundant requests, no false Ready state, no storage loss.|
|Regression gate|No >10% regression in p75 or p95 comparable critical flows without explicit justified approval; 10/10 existing Chromium/WebKit jobs green; H01/H02/H04 and other P1 data gates pass. Archive traces and baseline/candidate tables with commit IDs.|

### Performance scoring rubric and PR acceptance
Use a separate 100-point performance rubric to justify the 90+ target: startup 25, interactive latency 25, search 20, memory/stress 15, offline/contention 10, reproducible performance regression tests 5. Award each subcategory proportionally to its documented target checks (startup cold/warm; interaction latency/stability; search typing/results/cancel; memory dual-pane/no growth; offline coverage/contention; reproducible baselines/regression). Mark unmeasured targets as unverified, not automatically passed. Score ≥90 only after device evidence and regression gates; no P1 freeze/data-loss or offline correctness regression regardless of score. Report score before/after separately from the audit's current 79. This is a proposed acceptance rubric for new metrics, not a retroactive derivation of 79.

### Recommended implementation sequence
1. H01/H06 correctness and bound long operations; add deterministic timeout regressions.
2. Instrument marks and traces for startup, read, Study, search, Journal, two panes and backup; record baseline v358 on the above devices. Add a performance job/reproducible harness (do not pretend ordinary functional smoke tests establish performance).
3. Profile-first startup and rendering H07/H08; retain same offline UX and no new persistence regression.
4. Search/index H09; verify against golden results and query cancellation tests.
5. Memory/resource warming H10/H11, device stress and repeatable before/after report. Keep user data and optional download controls intact.
6. Confirm target 90+ only from measured acceptance; document remaining bottlenecks and prioritize further optimization if target not reached.

**Performance PR scope:** This section is an actionable implementation/measurement plan, not a claim of completed optimization or a score already achieved.
