# Verbo v3 comprehensive re-audit — 2026-12-25 (PHT)

## Scope and verdict

- Live: https://iampjgb.github.io/verbo/v3/ — About and sources explicitly showed Version 265, December 25, 2026, up to date.
- Repository: v3 at `21eb3bb7e299fb0d20a92b84d685a51280b1e334` (merge PR #310).
- Baseline: v260 at `bc721fd14167305ba280984f561064768ccd3dc3`, prior audit PR #305. 10 commits ahead; 5 releases.
- Exact-commit Actions run [51633964229](https://github.com/iampjgb/verbo/actions/runs/51633964229), job 159599908860, success.
- Scope: deployed Chrome desktop (1363×936), source review, actual CI log examination, bounded isolated Node VM service-worker tests, benign ZIP fixtures. No production load, destructive backup restoration, physical iOS/Android testing, full accessibility audit, actual audio listening or complete corpus verification was performed. User resources and persisted personal data were not deleted or modified; ordinary app navigation/search history changed.
- **78/100** (77.7 weighted, rounded; v260 72/100), suitable for controlled alpha; do not treat as a public-release security certification. No app code changed in this PR.

## Scores

| Area | Weight | v260 | v265 | Rationale |
|---|---:|---:|---:|---|
| UI/UX | 15% | 76 | 78 | More honest resource states, better catalogue and reference navigation; desktop and discovery layout still constrained |
| Accessibility | 10% | 82 | 82 | Selected CI Home contrast cases passed; focus, overlays, screen-reader and device coverage incomplete |
| Functionality | 20% | 84 | 89 | All five translations, useful reference search, dictionary switch and resource catalogue |
| Offline | 20% | 60 | 75 | Real cache writes, quota handling, cache-derived status, versioned data lock; stale URL behavior, readiness, range and comprehensive download gaps remain |
| Security/privacy/data integrity | 15% | 65 | 70 | Better work equality checks, import budgets, but no CRC, backup preflight, atomic restore or security regression suite |
| Performance | 10% | 65 | 64 | App shell grew; no newly measured Core Web Vitals or low-end device performance benchmark |
| QA/maintainability | 10% | 76 | 81 | Data fingerprints and existing CI pass; critical feature regression matrix remains incomplete |

Same weights as v260. Scores are qualitative audit assessments and not measured percentages of test coverage.

## Findings tracked from v260

Status: 3 resolved (within tested scope), 5 partial, 8 open. P1 = address prior to public beta; P2 = next stabilization sprint. Where a result is source-only or mocked, it is explicitly labeled.

| ID | Severity | Status | Evidence | Required acceptance criteria |
|---|---|---|---|---|
| V260-01 | P1 | Resolved in source | index.html 6333–6346, 11229–11232, 11555: list and detail Save now route through OFFS/OFFX actual CacheStorage fetch/put, classics through clsGet; prior timer removed. Live WEB item explicitly differentiates Open online vs Save. No full per-title live save attempted. | Add automatic cover/list/detail save parity tests for all types, failures, reload/offline. |
| V260-02 | P1 | Resolved live | Five Bibles: BSB, KJV, WEB, ADB, ASD. OFFS entries each 66 files. | Test all 66 book routes per translation and exact references, offline download/reopen. |
| V260-03 | P1 | Partial | Library changed 2 on this phone to 11 after scan; BSB saved, KJV partly saved, WEB/ADB/ASD not saved in audit cache. Initial count silently underestimates while scan runs. Imported titles still trust metadata (11229). | Show Checking status before scan; reconcile imported work/file records; compare Library and Offline totals after save/removal/reload/cache eviction. |
| V260-04 | P1 | Resolved in synthetic fetch test | sw.js keep() catches failed cache put and calls event.waitUntil. Network still returned 200 under synthetic quota failure, no uncaught rejection, no false cache hit. | Add CI regression for quota, reported partial state, retry, worker lifecycle, real browser storage pressure. |
| V260-05 | P1 | Partial | Same URL mock still served old cached body despite changed network content (DATA_V=5, CHANGED migration). New tools/ci/datalock.py guards changed filenames and version migration; newly named data is a good defense, not actual cache refresh; version migration can retain stale response when offline. | Verify hash/version manifest, compare previous-release fingerprints in CI rather than trusting updated lock alone, test old client offline then online upgrade, cache only verified current bytes. |
| V260-06 | P1 | Partial | index.html 2464–2475: BIG_IN=300MB, BIG_OUT=600MB for deflated entries; malformed input rejected. Corrupted stored entry returned 'evil' instead of 'good' without CRC check (124 bytes); 2,170-byte deflated fixture expanded to 2,097,152 bytes. Stored entries bypass cumulative accounting; high ceiling not safe on all phones. | Check CRC and ZIP structure/offsets, supported methods, entry counts, per-entry and cumulative stored/deflated budgets; reject invalid archive before write, test low-memory devices with bounded fixtures. |
| V260-07 | P1 | Partial | 4212 compares full serialized sections and sanitized equivalent, no longer only length; 7809 still skips imports with same fname and size regardless of content. bkSha returns null on failure; require verified hash for equality. | SHA-256 content identity plus size; same-name same-size different-content files kept or explicit conflict dialog; fail closed when digest unavailable; test repeated restore. |
| V260-08 | P1 | Open | 4191–4193 reads entire backup with JSON.parse(await f.text()) without a size preflight; BIG_IN applies only to importFiles. Restore separately writes numerous records (4228 onward), reports errors but no all-or-nothing staging/rollback. No full restore tested. | Bound bytes BEFORE read/decrypt; schema, counts and decoded-size budgets; staged transactional restore or recoverable journal plus preview, cancellation, corrupt/locked/wrong-password/quota tests. Preserve current data on failed restore. |
| V260-09 | P2 | Open live | Root max-width 540px (1231); screenshot and nav rect width 540 of 1363 desktop (39.6%). | Tablet 768/1024 and desktop 1366/1920 responsive panes, optional focused Reader, library grid, no horizontal clipping. |
| V260-10 | P2 | Open live | Both optional Home onboarding cards still ahead of Continue; Library chip strip clipped by view toggle (screenshot). | Combine/dismiss onboarding; prioritized Continue and daily actions; accessible scroll affordance / filter menu. |
| V260-11 | P2 | Open synthetic | Cached audio with Range bytes=2-4 returned status 200, null Content-Range and 10-byte full synthetic body. No copyrighted audio fetched or played. | Support 206/416 and seek/resume with authorized/PD media; if opaque response cannot satisfy range, explain limitations and handle fallback; test offline iOS Safari and Android Chrome. |
| V260-12 | P2 | Open source | offWire 4127 sets offReady from prior localStorage before recheck. SW activate calls warm() without awaiting its completion. | Unknown/checking state on startup, reconcile against cache and eviction; keep worker lifetime until warm completion; test missing files/quota/offline launch. |
| V260-13 | P2 | Open source | 85 lines assign innerHTML; no CSP meta. Sanitizers exist; this is defense-in-depth review, not demonstrated XSS. | Audit all trust boundaries including EPUB/backup/link content, centralize sanitization; restrictive CSP compatible with current app, test XSS fixtures and dependency integrity. |
| V260-14 | P2 | Open policy/test gap | Optional locked backup and plain backup warning remain; previous cryptography unit tests passed password/recovery, wrong password and tamper behavior. No new device lock or full encrypted restore test. | Ensure clear encrypted-vs-plain choice, portable verified backup, opt-in protection, test restoration and lost-key UX; never imply local device data itself is encrypted by backup lock. |
| V260-15 | P2 | Open | index.html 3,177,471 UTF-8 bytes (11,934 lines) versus 3,111,219 prior (+2.13%); sw.js 15,336 bytes vs 14,048. No raw-to-transfer-size or Core Web Vitals result inferred. | Capture cold/warm LCP/INP/CLS, parse/compile, memory, long tasks, slow network, CPU throttling and search latency; split lazy modules, shared rendering and worker index. |
| V260-16 | P2 | Partial | Exact-run validate.py and smoke.py success. datalock added; selected Home layout/contrast, Home customization, devotion completion/persistence, storage failure, actual offline John 3 read. No full save/restore/import/range/lexicon regression matrix; branch protection reported false. | Expand CI to every critical flow and stress edge case; enforce checks before merge, lock baseline diff. |

## New findings

| ID | Priority | Evidence and risk | Fix / acceptance |
|---|---|---|---|
| V265-17 | P2 | Live search showed previous Sukkot best match/results under newly entered denarius until debounce; during active suggestions, clicking exposed dictionary result opened Matthew 20:10 instead. Enter dismissed suggestions; dictionary then opened correctly. Another first click during Sukkot result refresh did not open feast until second click. This is observed browser interaction; overlay/race cause to confirm. | Clear or mark old results stale immediately, set search busy state, ignore outdated async generations; suggestions must not obscure actionable current results or make them falsely accessible; keyboard/touch/rapid-query regression. |
| V265-18 | P2 | OFFX (index 2990) includes Tyndale, Smith, Easton and research, but Offline manager groups and Save everything (6366–6368) only enumerate OFFS, not OFFX/classic EPUB downloads. Warm list helps cache some; user cannot reliably manage every resource centrally. | Include all offline-manageable resources with counts/size/category, clearly distinguish mandatory core vs optional packs; consistent Save everything semantics and honest totals. |
| V265-19 | P1 | Live Matthew 20:10 search drawer displayed target verse as “...inal workers came…” (snippet). Source 5786 uses xSegs(t,sr.terms,!sr.whole) for selected verse; copy uses full arr[verse-1] at 5802, not tested live. User may mistake truncated displayed verse for full biblical text. | Snippets only in result rows; drawer shows complete target verse and matching highlight. Assert rendered/copy text matches canonical translation verse exactly, including version switches. |

Additional content quality observations: About lists Biblica Open ASD CC BY-SA 4.0 and Tyndale Open Bible Dictionary/Study Notes CC BY-SA 4.0; the sampled Tyndale Denarius article had author, attribution, modification statement, and license; Smith had edition/source and dated-view note. These are observed source labels, not a comprehensive legal clearance. Maintain resource-level provenance, license URLs and modification records; check source redistribution terms for every imported e-Sword/other work separately. Modern Greek/Hebrew device speech availability and pronunciation labels need device/voice coverage; not played in this audit.

## Exhibit A — current live smoke tests

- About: v265 up to date.
- Home: persisted synthetic prior QA devotion and reading highlight present, both onboarding cards presented.
- Reader: rendered John 3, nav temporarily hid in focus/scroll mode; after reload visible and Home navigation worked. No new destructive user-data changes.
- Library: 25 catalog records (5 Bibles, 10 commentaries, 4 dictionaries, 4 classics, 2 research works); cache scan from 2 to 11 saved. WEB detail has real Open and Save controls. Spurgeon/Josephus classics visible as not saved; no full downloads.
- Search Sukkot: reference best match + eventual 23 results, open Tabernacles detail with OT/NT verse buttons. Date displayed only, not independently validated.
- Search denarius: 19 results; reference, Bible, things, original words and menu; direct dictionary opens after Enter; Tyndale 2023 / Smith 1884 toggle works, attribution visible.
- Desktop screenshot root 540/1363 and clipped chips confirms previous width/design finding.
- Browser console saw one app warning: unresolved root gsStatus rendered empty during startup. Extension metadata error excluded from app findings. Not evidence of a crash.

## Exhibit B — reproducible isolated test observations

Node v24.24.0 VM loaded exact v265 sw.js; mocked Request, Response, caches, fetch, clients and event.waitUntil. No production traffic.
1. One synthetic core 404: 536/537 saved, miss core=1. Retry: 537/537, miss={}.
2. Offline cached resource returned HTTP 200; uncached resource rejected (offline).
3. Existing cache body 'old' same URL vs mock network body 'new': returned 'old' (cache-first).
4. Synthetic quota cache.put rejection: response HTTP 200, one waitUntil, cache absent, zero unhandled rejections.
5. Synthetic cached 10-byte audio Range bytes=2-4: 200, null Content-Range, 10 bytes.
6. Exact zipOpen with harmless fixtures: 124-byte stored archive -> 4 bytes 'good'; modified bytes without matching CRC -> 'evil'; 2,170-byte deflate fixture -> 2 MiB; four-byte malformed archive rejected. No large memory exhaustion test.

Exact Actions logs: validate syntax/shell/core checks; selected paper 390, white 320, dark 390 and dark 1024 layout/contrast; Home customization persisted after reload; Home devotion launch/template/complete/reload passed; storage failure/retry passed; actual service-worker offline reload and read John 3 passed. These are selected tests, not all modules or WCAG certification. Node action dependency deprecation warnings warrant planned upgrade.

## Implementation priority / release gate

1. **P1 reliability first:** backup preflight/atomic recovery, CRC + bounded imports, digest duplicates, exact verse drawer. Implement fresh-profile automated failure/retry tests.
2. **P1 offline integrity:** fingerprint manifest and rollback-safe migration, verify cache content and readiness, align download management.
3. **P2 performance/accessibility:** responsive tablet/desktop layout, filter clear affordances, consolidate onboarding, search stale generations; baseline Web Vitals on representative low-end phones and real devices.
4. **P2 safety and integration:** CSP/security tests, offline audio seeking, complete license/provenance inventory. Branch checks and critical-flow regression suite before release.
5. Target 93/100 after verified remediation; don't raise score based on changelog alone. Continue controlled alpha until P1s closed and physical iOS/Android offline/backup tests pass.

This documentation PR is a new pinned re-audit; keep #305 as historical baseline. No application code fixes are proposed in this PR.

## Post-audit release delta: v266

While this PR was being opened, v3 advanced to `b9dfc645c3dff3ba1119acb3bebc8be55d5cd524` (merge PR #311, v266). Exact push workflow run [51688950524](https://github.com/iampjgb/verbo/actions/runs/51688950524) reports success. The diff from v265 is 2 commits, 4 files: CLAUDE.md, index.html (13 additions/13 deletions), sw.js (VERSION only), and whatsnew.json. Source inspection confirms smaller study reading text, moved Media search/filter controls out of the image grid's scrolling region, and linked-text punctuation adjustment. No material changes to the audited offline, backup, ZIP, import, or search drawer handlers; no closure credit for outstanding findings. Confirm smaller typography and sticky filters in live v266 at 320px/390px and 200% text size, dark mode, and scrolling. This report's live tests, reproducibility and measured score remain pinned to v265; v266 is a source/CI delta review, not a complete live retest. Score carried forward provisionally, 78/100.
