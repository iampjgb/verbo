# Verbo v3 — Speed and offline audit addendum
**22 December 2026 (Asia/Manila) | PR #162 | Read-only runtime audit plus test-only CI coverage**

## 1. Provenance and boundaries
- Live target: https://iampjgb.github.io/verbo/v3/
- Deployed HTML, support.js and service worker retrieved over HTTP and their Git blob hashes matched the release revision `fb44178bee3258b3ffdacd1f1f37d1de511d869b` (Calendar of devotions and notes, PR #161): index.html `1e2eabbd9e36aac37f28816901bfb5a23920fdce`, support.js `0465f443a3554215b361bbfff41567c8eb5a3df8`, sw.js `6f9cee30ec961a74eeefa05cf10cfc5ba1c2c6c8`. Service worker version `v3-proto-123-calendar`. Prior audit score pertains to the older tested revision; no claim that every original finding was reassessed. Calendar introduces a dated note-creation route, so N-10/N-14 should be retested.
- LIVE: Cloud browser observation of Offline and backup, no changes to the user's stored entries or optional resource downloads. HTTP timings are measured via cURL from a proxy-mediated test environment, five sequential requests per resource, maximum two lanes, no production load bombardment. Each request is fresh HTTP/TLS; no browser render, cache storage or mobile network measurement.
- SIM: Exact deployed service-worker event handlers executed in Node with mocked Fetch, Cache and client messages; exact Notes sort/group code measured in Node with synthetic records and no DOM. Not equivalent to real browser caching/IndexedDB or physical-device performance.
- CI: Repository's existing browser test ran successfully on the current v3 push (run [50894176142](https://github.com/iampjgb/verbo/actions/runs/50894176142)). Actual service worker, Chromium, local loopback server, cached John 3 after offline context/reload. Extended PR test uses real browser Cache Storage and IndexedDB and local origin outage in addition to context offline emulation. No product code altered.
- Local Chromium unavailable (installed launcher lacks binary; official headless shell download returned 403 in this environment). CI browser runner is independent. Physical iOS Safari/PWA and Android remain untested.

## 2. Production HTTP delivery speed
20/20 HTTP 200 responses, all four files downloaded five times with compression accepted. Values in ms; medians and sample ranges, not p95. Compressed response bytes are cURL size_download; decoded sizes are actual retrieved source bytes.

| Resource | Samples | Download size | Median TTFB | Median total | Total range | Median TLS handshake time |
|---|---:|---:|---:|---:|---:|---:|
| App HTML | 5/5 | 506,296 B | 2,961 | 3,088 | 2,506–6,163 | 2,944 |
| support.js | 5/5 | 81,294 B | 2,991 | 3,039 | 2,415–6,253 | 2,934 |
| sw.js | 5/5 | 2,877 B | 3,420 | 3,420 | 2,370–4,715 | 3,313 |
| BSB John JSON | 5/5 | 32,076 B | 3,220 | 3,268 | 2,381–4,726 | 3,120 |

App HTML decoded size **1,879,273 bytes**; support.js **232,161 bytes**; worker **7,348 bytes**. HTML and support alone ~2.11 MB decoded / ~588 KB transferred, before fonts, Bible data, etc. Most fresh-request TTFB was connection/TLS through this test path, not proven origin processing latency; after TLS, median TTFB increment was roughly 59–109 ms. No mobile FCP/LCP/INP, cold/warm HTTP cache equivalence or site-wide availability claim. Optimize startup by profiling parse/compile/boot, splitting or deferring feature code and noncritical data, preloading only critical files and measuring real devices/network throttling.

A separate five-request cURL run within a single HTTP connection returned 5/5 HTTP 200 with the same 506,296-byte payload. First request 6,105 ms; subsequent four reused-connection totals 187.5, 34.6, 73.7, 83.7 ms (median 78.7 ms). These are delivery timings, not browser cache or page rendering. Combined HTTP observations: 25/25 successful requests.

## 3. Retest of Notes grouping speed
Exact deployed sorting and groupsOf code (not whole component or paint), Node v24.24.0, 3 samples per case (36 measurements), five book groups; one shared + one unique tag per note, explicit dates. Milliseconds median (min–max).

| Notes | All | By book | Tags |
|---:|---:|---:|---:|
| 100 | 0.12 (0.10–1.05) | 0.24 (0.22–0.27) | 0.88 (0.39–1.70) |
| 1,000 | 0.99 (0.50–2.74) | 1.54 (1.11–3.83) | 30.07 (24.16–30.65) |
| 5,000 | 4.22 (2.31–5.33) | 8.24 (3.01–13.44) | 484.83 (352.15–662.26) |
| 10,000 | 7.87 (4.71–14.16) | 14.82 (6.53–25.56) | 1,544.35 (1,494.82–1,612.44) |

High-cardinality Tags is ~196x slower than All at 10k in this narrower benchmark; 20k placements for 10k records. Confirms N-12 remains open. This is a changed benchmark scope from the earlier full list-building single runs; do not infer improvement or regression from the two absolute timings. Replace repeated tag scans with a one-pass indexed map, paginate groups/rows and memoize; browser p95 follow-up on mid-range mobile.

## 4. Live offline readiness
The live browser showed Ready offline, 32 MB stored on device, Save everything about 47 MB (app estimates), BSB saved, Matthew Henry saved, Scofield saved, Cross-references saved, Strong’s saved. KJV, ADB, Spurgeon and word-by-word displayed Save, not Saved. No full backup shown for the browser test profile. This UI status does not prove real offline availability or persistence.

## 5. Offline service-worker fault injection
17 worker assertions: 16 PASS, 1 FAIL. Separate 2 exact readiness-handler assertions: 1 PASS, 1 FAIL. Total 19 assertions, 17 PASS, 2 FAIL. Mock cache/fetch, no browser compatibility claim.

| Test | Evidence/result |
|---|---|
| Shell install and fonts | PASS: 25 fixture responses cached |
| Core/background warm | PASS: 283 fixture data files; count reached total |
| Cached navigation, support JS, Bible, commentary with network cut | PASS (four checks) |
| Uncached optional Bible resource | PASS: does not falsely return success |
| Uncached static asset | FAIL: returned HTTP 200 HTML shell instead of an asset failure (O-02) |
| What's new fallback | PASS: cached copy served |
| Fully warmed repeated offline warm | PASS: no network requests in simulation |
| Reconnect optional Bible load | PASS: response saved |
| One HTTP 404 + one cache-quota rejection | PASS: 281/283; BSB and commentary failures separately reported |
| Retry after failure | PASS: 283/283 |
| Missing required shell file | PASS: install aborts |
| Missing optional font | PASS: app shell installs; fallback appearance untested |
| Fresh install with no network | PASS expected: cannot install without prior successful connection |
| Post-eviction cached shell with missing data | PASS expected: shell still opens; data unavailable |
| Historical readiness marker + no warm message | FAIL: app reports Ready offline without rechecking cache (O-01) |
| Partial warm event after stale marker | PASS: readiness clears and the marker is removed |

## 6. Actual-browser offline verification and CI timing

[Run 50898182573](https://github.com/iampjgb/verbo/actions/runs/50898182573) tested PR merge candidate `bcd7388` (PR test commit `6896edddf89a1f2b28d857e7acda40b4ed742244` merged against `97f16550b3df1565e8560ea6eecfe519c015f892`, newer devotion-template release #163). The CI server refused all GETs during the outage; Chromium context offline enabled and reload response explicitly verified from service worker. `navigator.onLine` reported true in this runner despite configured offline mode, so it was not treated as proof of network state; local origin outage and service-worker provenance provided the stronger test. All five reloads reached the Home card. Browser Navigation Timing entries were unavailable in this runner; elapsed test wait includes automation overhead.

| Actual browser check | Result |
|---|---|
| Cached John 3, reload and read with unavailable origin | PASS |
| 5 service-worker-backed reloads, Home visible | PASS: 426.4, 427.5, 457.8, 425.2, 813.9 ms; median 427.5 ms (CI VM) |
| Reader quick note created offline; direct committed IndexedDB read; reload and Notes list shows note | PASS |
| Devotion creation and persistence offline | Editor reached; test timed out because concurrent PR #163 renamed the editor completion action to Finish. No offline completion pass claimed from this run; test now resolves either Done or Finish on the actual editor completion control. |
| Existing online Home devotion completion and reload | PASS |

The extended run was red due to the selector timeout following the upstream completion-label change; this does not establish a production devotion defect. Follow the latest PR #162 run for the revised test outcome. Other initial test harness issues (navigator state and unavailable Navigation Timing entries) were handled in test code, not in application code. Physical airplane mode, editing/trash/recovery, media, complete backup and storage eviction in real browsers remain required.

## 7. Findings and follow-up
| ID | Priority | Evidence | Recommendation and acceptance |
|---|---|---|---|
| O-01 | P1 | SIM / SOURCE | Validate actual resource cache on entry, reload and reconnection; degrade Ready offline to Partly ready when a cached required file was removed or evicted, including offline startup. Regression: partially populated cache and previously successful readiness. |
| O-02 | P2 | SIM / SOURCE | Limit app-shell fallback to document navigation; missing non-document resource returns an explicit error or type-appropriate fallback. Regression: offline missing font/JS/image does not receive HTML with misleading HTTP success. |
| O-03 | P2 | LIVE / HTTP | Startup transfer and monolithic parse budget require measurement on real devices. Profile transport and rendering separately; defer noncritical features. Target p75 mobile LCP <=2.5s and INP <=200ms under a defined test network (targets only, not measured). |
| N-12 | P1 existing | SIM benchmark | Indexed Notes tags rather than repeated scans; 10k notes with unique tags accessible; no long main-thread blocking. |
| S-08 | P2 existing | LIVE / SOURCE | Clear persistence/backup status distinction, verified backup and meaningful storage warnings; local storage is not a backup. |

Offline readiness applies to saved resources, not every Bible translation or study tool. Don't advertise first-ever offline launch, guaranteed storage retention, cross-device sync, or complete backup without testing.

## 8. Measurement and release gates
- Browser cold startup (fresh profile/installed PWA): run 20+ samples with defined network and device; capture navigation timing, LCP, INP, long tasks, cache bytes and first-use readiness. Warm and offline launch separate cohorts.
- Journal navigation: first note/devotion list/filter paint <=300ms p95 on physical midrange device, no normal interaction >100ms p95, autosave commit <=1s idle, 10k fixtures; targets only. Test editing/attachment/backup memory separately.
- Real PWA: airplane mode and cached/missing passage, create/edit/delete/restore, tags/search and draft recovery, media and backup round trip, SW update and interrupted download, storage eviction/low quota, reconnection without data loss. Verify on physical iOS and Android. Recheck complete prior audit P0/P1 findings before distributing more broadly.
- **Release decision remains conditional alpha only.** Existing 64/100 score is not recalculated from these limited retests.
