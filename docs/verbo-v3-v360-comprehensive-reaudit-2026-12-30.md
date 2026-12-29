# Verbo v3 v360 — Comprehensive re-audit
**Audit date:** 2026-12-30 PHT. Live About confirms Version 360, December 29, 2026, up to date, Faster.  
**Exact source:** [2b0e3b152722c6d9ef10292e075df23f96f3d3ce](https://github.com/iampjgb/verbo/commit/2b0e3b152722c6d9ef10292e075df23f96f3d3ce). [v358 comparison](https://github.com/iampjgb/verbo/compare/e856786d5bf9f00d03d7f13c90878616aa3d3865...2b0e3b152722c6d9ef10292e075df23f96f3d3ce): seven commits, nine changed files. PR [426](https://github.com/iampjgb/verbo/pull/426) and [427](https://github.com/iampjgb/verbo/pull/427) merged; audit [425](https://github.com/iampjgb/verbo/pull/425) closed. No app changes made in this re-audit.

## Weighted assessment (provisional engineering judgement, not certification)
|Area|Weight|v358|v360|
|---|---:|---:|---:|
|UI/UX|15%|96|96|
|Accessibility|10%|92|92|
|Functionality|20%|98|98|
|Offline and integrity|20%|95|95|
|Security/privacy|15%|94|94|
|Performance|10%|79|86|
|Testing/maintenance|10%|99|99|
|Weighted total|100%|94.10|94.80|
Rounded 95. Performance +7 is a provisional assessment for the bounded comparator, selective rendering, light list rows, deferred drawer rendering, reduced network duplication and reproducible harness. It is not a measured application timing score. Offline and security scores held due to residual recovery/cache gates. Do not claim performance 90+ absent actual results.

## Evidence and smoke results
- Live Home and menu/About navigation successful; menu says Works offline. No network was disabled in this live test.
- [PR427 CI](https://github.com/iampjgb/verbo/actions/runs/52559609181): 10/10 browser jobs successful (5 Chromium, 5 WebKit), files and release checks successful. [PR426 CI](https://github.com/iampjgb/verbo/actions/runs/52546883777) successful. This is CI evidence, not a new independent full browser run or physical hardware.
- Independently ran exact v360 tools/ci/unit.mjs with relevant exact source ranges extracted from app.js, complete sw.js and erase.js, selected index HTML and all literal app storage key occurrences for the static erase-name assertion. Node 24, PASS: joins and book check; PASS: notes from a backup; PASS: odd notes, restores in a row, settings put back. Includes 20,000 random notes under VM timeout. Extraction is not an entire repository checkout.
- Additional synthetic component probes (no live user data): normalized empty bold note terminates (true inclusion in x); H02 original local(t2), remote(t2), remote revised(t3) retains local and remote revised; H03 same body/time with two titles and tags correctly merges tags and reports title but incoming folder field absent; exact worker install mock with v359 bytes returned for both versioned and fresh app.js accepts them into v360 shell despite v360 HTML.
- No physical device, complete v360 performance suite run, full stress, screen-reader testing or destructive live data test. No current numerical before/after benchmark outputs found in PR body/comments; developer describes about 5 MB duplicate fetch and 205 list combinations, not independently reproduced in full.

## Prior findings closure register
|Finding|v360 status|Evidence / remaining work|
|---|---|---|
|H01/H06 comparator hang|Pass original case|Bounded candidate enumeration and invisible formatting guard; 20k random fixtures and direct probe. Still measure worst-case large repetitive formatting.|
|H02 sequential restore|Pass original case|bkSeenJoin only marks matching content/time; independent cascading test local retained. Timestamp-only identity is not a complete revision hash; metadata conflict semantics remain.|
|H03 tags/title|Partial|Tags merged, title conflict in result; other metadata such as folder not reconciled.|
|H04 failed rollback|Partial|Unit and PR CI cover retry and later recovery; bkOwe false return ignored (J02).|
|H05 mixed versions|Partial|Guard now throws before app logic; tests cover retry and stop; worker may still save mismatched fallback (J01).|
|H07 startup|Partial|Deferred worker registration to first Home/6s maximum, reuses cache, eliminated duplicate root HTML. No code splitting; reasonable to profile benefit vs offline risk.|
|H08 render|Substantially implemented|mkOn gates lists, full row mapping after filter/limit, WeakMap devsOf, only draw drawer tile previews when relevant; new smoke fixture 120 notes and tag filters.|
|H09 search|Partial|Old unused search removed; cheaper general redraw; no evidence worker/index cancellation overhaul or full query latency target met.|
|H10 memory|Partial|Less eager allocation; final desktop heap reading in harness; no retained heap/open-close device stress.|
|H11 offline contention|Partial|Priority low and browser cache reuse; request priority a hint, not a guarantee; worker cache coherence J01.|
|E03/E04/G05|Open carried|Unreadable locked file equality, archive metadata validation, erase multi-window override/uncertainty. No relevant source changes established.|
|A11/A06/C04/D03/A13|Open acceptance|Physical performance/audio seek, installed PWA orientation, fallback concurrency and licence checks. E06 feedback disabled until verified.|

## New/residual findings
### J01 P1 — Worker install accepts mismatched version after checked fetch fails (reproduced mocked exact component)
sw.js lines 19–26. again1 validates app.js contains expected APP_V; catch(() => fresh(u)) fetches unversioned app.js and checks only response.ok. index.html and support.js are not checked for the same version. Synthetic install: both requested v360 and unversioned reload returned APP_V = '359'; v360 index requested app.js?v=360. Install resolved and saved v359 content as ./app.js in v360 shell. Guard in app.js now stops inconsistent startup rather than running wrong logic; however cached old script can prevent offline startup and repeatedly show update notice. No actual deployed cache mismatch observed. Validate all shell assets before cache commit; immutable versioned names or manifest hashes, fetch and validate fallback too, preserve last coherent shell and refuse activation if wrong. Fault-inject stale index, wrong versioned and unversioned responses, missing support, offline update, cache repair and two tabs.

### J02 P1 — Durability of recovery journal not checked on persistent quota/storage failure (source-confirmed)
app.js 1487–1489 bkOwe returns false if neither durable write path succeeds. Caller 3281 awaits but ignores return value, then 3285+ promises next-open repair; bkUnmend 3357 also ignores failure. Initial safety preimage is removed as capacity probe (3280), so a subsequent storage failure can leave no local marker even if staged preimage exists. Need independent fault-injection of concurrent IDB/localStorage failures; keep committed preimage marker from outset, validate persistence and checksum, expose manual recovery/partial state if not durable, and do not promise next-launch recovery until verified. The specific dual-storage failure has not been reproduced end-to-end; original rollback fixture passes.

### J03 P2 — Note metadata outside tags/title still undefined (reproduced component)
app.js 2396–2405. Same text/time tags merge and different title disclosed, but divergent folder field in synthetic test retains only local value with no conflict indication. Specify policies per meaningful note schema field, test folder/other metadata on real fixtures, preserve distinct metadata where valid, and track exact revision identity (not timestamp alone). Synthetic folder key is illustrative; actual persisted field mapping should be verified.

### J04 P2 — Perf harness may conceal failed requests (source-confirmed)
tools/perf/run.py lines 31, 47, 57, 64–65: on missing action result prints 'no answer' and breaks, leaving successful samples, does not fail run; search timeout returns -1 and is included in results, artificially lowering stats; incomplete offline preparation falls through after polling. tools/perf/first.py polls until 150 seconds then records elapsed as Ready offline even if not ready; initial Home polling has no explicit global timeout. Add deadlines, explicit failed samples/status, failure counts, nonzero exit on missing readiness, percentile only on valid runs with separate failure gate. Pin default >=20 samples for acceptance and export raw JSON, environment and commit identifiers.

### J05 P2 — Performance 90+ evidence incomplete (source-confirmed)
run.py defaults 5 rounds, first.py 3; no p75 for all metrics, no real offline navigation mode, INP/CLS, full local query count/cancellation benchmarks, memory 20-cycle retained trend, iOS/Android evidence or dedicated performance CI. First.py measures cold Home and approximate sent bytes on a shared simulated 9 Mbps/85 ms line. run.py simulates 4x CPU and 1000 notes by default; 10000 supported via NOTES. Both useful. Require raw baseline v358 vs candidate v360 or newer, same data and device conditions, at least 20 runs, separate cold/warm offline, actual result completion, latency p50/p75/p95 and no >10% regression; archive traces and report device limitations. Do not split bundle merely to satisfy a recommendation if profiling finds no net value. 

## Performance acceptance targets from PR425 (not measured v360)
|Metric|Target|Current verified status|
|---|---|---|
|Cold Home usable|p75 <=2.5s, p95 <=4s|Optimized; numeric result unverified|
|Warm offline Home|p75 <=1.5s, p95 <=2.5s|Not independently timed|
|Chapter/tap/study/search/journal|p75 <=200ms, p95 <=400ms|Harness exists, numeric result unverified|
|Search input/result|echo p95 <=100ms, first p75 <=500ms, complete p75 <=1.2s|Harness needs timeout/actual result checks|
|Interaction quality|INP p75 <=200ms, CLS <=0.1|Not measured|
|Memory|incremental pane <=30MB comparable desktop; no crash or growth 20 cycles on device|Historical v352 references only; v360 memory not measured|
|Offline contention|no false Ready, no data loss, responsive interaction during download/restore|CI passes normal path; J01/J02/J04 residual|
|Regression|all existing 10 browser jobs + new perf gates|10/10 pass, perf CI not evidenced|

## Recommended next release
1. J01 validate complete shell and reject invalid cache before activation.
2. J02 make durable recovery explicit and test dual storage failure; J03 metadata policy.
3. J04 fix benchmark false pass/timeout and J05 collect reproducible performance results including physical iPhone/iPad/Android and 1000/10000 note datasets; report per-category 25 startup, 25 latency, 20 search, 15 memory, 10 offline, 5 reproducibility, do not retroactively derive 86 from this rubric.
4. Profile actual hot paths before adding complexity: search/indexing, open notes list, memory and background warming under interaction. Only optimize modular loading if measured beneficial.
5. Carry E03/E04/G05 and device acceptance gates. Controlled alpha with independent backups; do not recommend unrestricted release until P1 storage/version gates and physical device checks close.

**Conclusion:** substantial improvement from v358; v360 estimated 94.80 overall and 86 performance, rounded 95 overall. 90+ performance remains unverified (not a failure of an actual full benchmark). No PR created or source modified for this audit.

