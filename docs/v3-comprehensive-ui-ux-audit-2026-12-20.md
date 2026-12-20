# Verbo v3 — Comprehensive UI/UX and technical audit

**Date:** 2026-12-20 (PHT)  
**Snapshot reviewed:** v3 version 99; [`85f8f2555ff7f78e87c9926eaefd9f6679aa3bb0`](https://github.com/iampjgb/verbo/commit/85f8f2555ff7f78e87c9926eaefd9f6679aa3bb0) (#132).  
**Live:** [Verbo v3](https://iampjgb.github.io/verbo/v3/) · [Publish site #255](https://github.com/iampjgb/verbo/actions/runs/50545673623) (successful checkout of the exact v3 SHA and deploy job).  
**Related:** #44 (Unified UX master tracker; v3 audit is separate from the v2 acceptance scopes).  
**Scope:** Documentation-only remediation proposal. No application source, tests, issue state, user data, deployment or workflow changes are proposed by this PR. Do not treat this report as a completed implementation or release certification.

## Executive summary

Retain the current visual identity, five main navigation destinations and existing working Bible study functionality. The mobile-first reading design, typography, book covers, Bible picker, translation comparison, EPUB contents and study tools are strong foundations. V3 is not ready for full production migration: persistence, backup/restore, offline accuracy, navigation and the adaptive resource reader require work before visual refinements.

**Release recommendation: P0 first.** Source inspection and isolated fixtures reproduced incomplete backup exports, false restore success, attachment overwrite on ID collision, false offline readiness, and misleading import state when storage writes fail. A library-save warning occurred on live EPUB reading. Native browser Back lost Search and exegesis origin context. These are evidence of defects or risk, not evidence that any owner's personal data was lost.

### Evidence labels and priorities

- **Live:** observed on published v3 in a 1363×936 desktop Chromium cloud-browser viewport; app constrained to ~540px. No personal records used as test fixtures.
- **Fixture:** extracted actual source methods executed in isolated Node.js with disposable synthetic data and mocked network/database operations; no real production restore, stress or destructive tests.
- **Source:** reviewed implementation; runtime impact not fully established unless separately stated.
- **Proposed:** usability improvement or acceptance test; not a demonstrated defect.
- **P0:** release-blocking data, recovery or migration safety. **P1:** material functionality, accessibility or reliability. **P2:** usability/design refinement.
- All checkboxes remain unchecked until acceptance evidence exists. Do not close/reopen issues automatically; link appropriate future PRs and reconcile with recent human work.

## 1. UI issues — by page and subpage

| ID | Page / subpage | Finding or requested improvement | Priority | Evidence / acceptance |
|---|---|---|---|---|
| UI-01 | Global / desktop | Max width 540px wastes desktop space. | P1 | Live; responsive layout without horizontal overflow. |
| UI-02 | Global / tablet | Larger screens need optional sidebar/study workspace. | P1 | Proposed; use same shared components. |
| UI-03 | Global / navigation | Inconsistent Back, close, tabs and subpage shell. | P1 | Live; consistent route and origin return. |
| UI-04 | Global / accessibility | Underlying page remains in accessibility tree while foreground pages/dialogs are open. | P1 | Live; only active page/modal exposed as applicable. |
| UI-05 | Global / dialogs | Picker/dialog initial focus and modal isolation incomplete. | P1 | Live; focus entry, trapping, Escape and restoration tested. |
| UI-06 | Global / controls | Some icon/select controls are smaller than the 44px touch-target design goal. | P2 | Live; test spacing and hit areas, not a WCAG conformance claim. |
| UI-07 | Global / feedback | Transient save errors lack persistent actionable status. | P1 | Live; error, retry, saved/unsaved states. |
| UI-08 | Home / dashboard | VOTD card dominates first viewport; Continue reading below. | P2 | Live; prioritize most relevant return actions. |
| UI-09 | Home / Continue | Surface recent Bible **or** resource reading, not Bible-only continuation. | P1 | Proposed; exact resource/position. |
| UI-10 | Home / welcome and downloads | “All offline” conflicts with 8% saved progress. | P1 | Live; status derives from verified content. |
| UI-11 | Home / widgets | Improve edit/discover/reorder; small earlier/later buttons. | P2 | Proposed/live geometry; keyboard and touch. |
| UI-12 | Home / memorization, person, word, map | Consistent practice progress, profiles, word study and map destination. | P2 | Proposed; preserve existing interactions. |
| UI-13 | Read / single pane and picker | Crowded toolbar; consistent book/chapter/verse picker with focus behavior. | P1 | Live; keyboard/mobile and 44px design goal. |
| UI-14 | Read / versions | Distinguish full, partial and user-owned editions. | P1 | Live/source; exact coverage and license labels. |
| UI-15 | Read / Compare, Split | Narrow two-column compare; adjustable large-screen study panels. | P1 | Live compare; responsive and linked verse scroll. |
| UI-16 | Read / Margins and verse actions | Align drawing, note, highlight, bookmark, share and save feedback. | P1 | Proposed; test existing functionality. |
| UI-17 | Read / text and display | Share settings with all applicable resources. | P1 | Proposed; theme/font/scale/spacing persistence. |
| UI-18 | Read / Study drawer and cross-references | Preserve verse/chapter study context, selected tab and scroll when opening links. | P1 | Live navigation defect; regression tests. |
| UI-19 | Read / interlinear and word study | Long original-language text, distinguish original usage vs matched translation occurrences. | P1 | Live G26 evidence; test RTL and small screens. |
| UI-20 | Read / Focus/audio | Explicit playback, download and offline availability. | P1 | Proposed; test interruption/download. |
| UI-21 | Library / grid/list | Covers too large on desktop; consistently show author/type/progress/last-read. | P2 | Live; responsive grid and list. |
| UI-22 | Library / filters | Horizontal category overflow obscures filters. | P2 | Live; discoverable categories. |
| UI-23 | Library / covers and details | Unnamed cover buttons, empty details heading; focus lost on reordering. | P1 | Live; one meaningful control, stable focus. |
| UI-24 | Library / saved and Continue | Inconsistent saved counts and progress. | P1 | Live; actual verified availability and resource-specific resume. |
| UI-25 | Library / import | State conversion limits and original-file retention truthfully. | P1 | Live/source; clear progress/error/cancel/retry. |
| UI-26 | Library / research, commentary, lexicon | Different headers, pickers and return behavior; unify read shell while retaining specialized tools. | P1 | Live/source; navigate by resource hierarchy. |
| UI-27 | Library / EPUB | Good TOC/page slider but inconsistent Read controls. | P1 | Live; shared picker/settings and annotations. |
| UI-28 | Library / PDF | External viewer is not integrated adaptive reading. | P1 | Source; original-page fallback within shared shell. |
| UI-29 | Library / notes and marks | Improve grouping, search, tags, filtering and recovery. | P2 | Proposed; preserve all records. |
| UI-30 | Library / Concordance, Topics | Clearly distinguish KJV/Greek/Hebrew search; hierarchical navigation for very large topics. | P2 | Live; Faith has 109 subtopics and 766 references. |
| UI-31 | Library / Harmony, Money & weights | Larger study workspace; selected unit and valid conversion inputs. | P2 | Live; bounds/clear approximation. |
| UI-32 | Library / Maps, profiles, timeline | Crowded map labels and limited keyboard access; consistent profile sections and timeline uncertainty. | P1 | Live map/profile; timeline detail proposed. |
| UI-33 | Search / input and suggestions | Explain supported ref formats; separate recent/suggested/results states. | P2 | Proposed. |
| UI-34 | Search / counts and filters | Global count persists after category filtering; overflow. | P1 | Live; clearly scoped count and accessible categories. |
| UI-35 | Search / invalid ref, original languages | Keep corrective guidance separate; normalize accent/transliteration or explain limitation. | P1 | Live; invalid John query and Greek sample. |
| UI-36 | Search / book result and Back | Resource/chapter/location and restore query, filter and scroll. | P1 | Live Back defect. |
| UI-37 | Devotion / dashboard | History, dates and templates discoverability. | P2 | Proposed. |
| UI-38 | Devotion / templates | “See all 19 templates” opens blank editor beneath template selector unexpectedly. | P1 | Live; preview without creating/saving draft. |
| UI-39 | Devotion / note editor | Explicit save/recovery status; toolbar ergonomics. | P1 | Live/source; keyboard, mobile editing and autosave. |
| UI-40 | Devotion / attachments & drawing | Processing, successful storage, failure and recovery feedback. | P1 | Proposed/source; no false success. |
| UI-41 | Menu / Settings | Distinguish global vs resource-specific settings. | P2 | Live; shared appearance. |
| UI-42 | Menu / reading plans | Separate available plans from real enrollment. | P1 | Live/source; remove unmarked seeded enrollment. |
| UI-43 | Menu / plan detail | Preserve good reminder/completion/day link distinction. | P2 | Live; test state/Back. |
| UI-44 | Menu / Calendar | Suggest actual recent reading rather than default John 3. | P1 | Live; test date/timezone and resume. |
| UI-45 | Menu / offline & backup | Distinct download, storage, export, verification and recovery workflows. | P1 | Live/source; truthful and recoverable states. |
| UI-46 | Menu / Tabs | Duplicated tab buttons under foreground screens; clear active tab. | P1 | Live; keyboard and cross-tab state. |
| UI-47 | Menu / About, tour, Cell groups | Accurate source/coverage/version limitations; tour matches current UI; coming-soon disabled. | P2 | Live/Proposed. |

### Adaptive reader architecture (previously approved design direction)

Reuse the existing Read shell and the Bible book/chapter/verse selector's visual language. Do not replace it with a separate unrelated reader. Use the same typography, tabs, settings, TOC, reader controls, Back/Close behavior, accessibility and saved position where applicable. Hide irrelevant Bible compare/version controls for general books. Preserve the Bible picker and specialized reference features.

| Type | Picker hierarchy |
|---|---|
| Bible | Book → Chapter → Verse |
| Exegesis | Bible book → Chapter → Passage |
| Commentary | Bible book → Chapter → Entry |
| Theology | Part → Chapter → Section |
| Lexicon | Language → Word → Entry |
| EPUB | Part → Chapter → Section |
| PDF | Section → Page |
| Atlas | Region → Map → Location |

Library: embedded cover/metadata when available; generated title-based cover otherwise; author/type/progress/last-read; grid/list and Continue reading. Mobile retains five bottom destinations; tablet optional study sidebar; desktop wider reader and optional study workspace. These are proposed designs, not implemented changes.

## 2. Non-UI issues — by page and system

| ID | Page/system | Finding | Priority | Evidence / required remediation |
|---|---|---|---|---|
| NUI-01 | Library / persistence | Opening The Pilgrim’s Progress displayed “Could not save your library on this phone.” | P0 | Live; IndexedDB library write failure path; surface retry and confirm durability. |
| NUI-02 | Backup / export | Simulated resource-read failures: one note and two library rows exported, zero resource contents, success toast; timestamp set before export. | P0 | Fixture; verify inventory and bytes/hash before success; mark incomplete with retry. |
| NUI-03 | Restore / writes | Failed file and work writes swallowed; “Backup restored. Reloading” still shown. | P0 | Fixture; preflight, stage, verify and commit with clear partial failure recovery. |
| NUI-04 | Restore / conflicts | Incoming backup with same file ID replaced existing synthetic file. | P0 | Fixture; preserve existing bytes, remap conflicts and linked references. |
| NUI-05 | Library / import | Quota fault still adds card saying file stays on phone; warning “not saved.” | P0 | Fixture; durable atomic file+metadata commit, no misleading entry, retry. |
| NUI-06 | Import / originals | EPUB and DOCX conversion stores normalized work; original file not retained as PDF is. | P0 | Source; preserve immutable originals/checksum and fallback. |
| NUI-07 | Storage / notes and marks | Some bookmark, template, trash failures silently ignored. | P1 | Source; verify durable writes and surface actionable failures. |
| NUI-08 | Notes / drawing | Drawing stored as an object while export attachment path expects file-like data. | P1 | Source; roundtrip drawing strokes and metadata with fixtures. |
| NUI-09 | First run / seeded data | Three sample notes, highlight, recent searches and plan enrollment seeded by default. | P1 | Source/live; demo data opt-in/clearly separate. |
| NUI-10 | v2→v3 migration | Separate implementations; retention of prior notes, annotations, positions, licensed files, editions and research unverified. | P0 | Source; non-destructive migration and owner inventory parity. |
| NUI-11 | Search → Read | Native Back after Romans 8:28 returns Home, not Search/query. | P1 | Live; history state restores origin. |
| NUI-12 | Exegesis → Read | Native Back after Ephesians passage returns Home, not exegesis. | P1 | Live; recovery of originating chapter/scroll. |
| NUI-13 | Read / resume anchor | After exact Romans 8:28 jump Continue showed verse 26. | P1 | Live; persistence impact unverified; define exact vs first-visible anchor. |
| NUI-14 | Tabs / concurrent editing | Multiple tabs need durability, closure and restoration tests. | P1 | Source; conflict-safe state. |
| NUI-15 | Global / mounted background | Page layers simultaneously exposed; navigation/accessibility complexity. | P1 | Live; modal/background isolation. |
| NUI-16 | EPUB / images | Image decode failures silently omit image. | P1 | Source; explicit report/placeholders, original retained. |
| NUI-17 | EPUB / chapters | Failed/unsupported sections can become empty silently. | P1 | Source; completeness validation and fallback. |
| NUI-18 | EPUB / image fidelity | Resized/recompressed raster may obscure diagrams/fine text. | P1 | Source; retain original and zoom; test aspect ratio/captions. |
| NUI-19 | EPUB / links and layout | SVG layouts and external links may not be fully preserved. | P1 | Source; test TOC, anchors, footnotes, links and SVG. |
| NUI-20 | DOCX / normalization | Paragraph and basic formatting extraction insufficient for complex images/tables/layout. | P1 | Source; explicit limitations and fallback. |
| NUI-21 | PDF / validation | Incomplete fake PDF with header accepted by metadata validator. | P1 | Fixture; validate structure/protection, safe failure. |
| NUI-22 | PDF / renderer | Source opens browser PDF viewer rather than in-app adaptive shell. | P1 | Source; original page mode for scan/multicolumn/image-rich. |
| NUI-23 | Library / duplicate detection | Filename + size identity can collide. | P1 | Source; content hash/explicit duplicate handling. |
| NUI-24 | Offline / service worker | All 281 mocked requests HTTP 404; 281/281 counted complete, 0 stored. | P0 | Fixture; require successful validated cache writes and inventory. |
| NUI-25 | Offline / updates | Missing asset may receive HTML fallback; stale cached data/failure handling needs verification. | P1 | Source; typed fallback, versioned cache integrity and safe migration. |
| NUI-26 | Search / reference bounds | Invalid ending verse and cross-chapter ranges accepted or truncated. | P1 | Fixture; validate both endpoints, report correction. |
| NUI-27 | Network / 429 | One Bible-wide mocked 429 wave attempted 198 requests; next invocation total 396. No production requests made. | P1 | Fixture; bounded concurrency, backoff and Retry-After. |
| NUI-28 | Calendar / reading plan | Calendar shows default John 3 despite different reader resume. | P1 | Live; shared exact reading state, timezone. |

### Import engine acceptance

Preserve originals before conversion; validate file type, structure, rights, resource limits and integrity; extract metadata, cover, stable anchors, TOC, ordered text, images/captions, tables, footnotes, links and search index. EPUB reflow first. PDF adaptive reflow only when extraction is reliable; otherwise original-page in-app rendering for scanned/complex/image-rich or multicolumn documents. No perfect-reflow promise, destructive conversion, hidden losses or bypass of copy protection. Use only authorized/public-domain synthetic fixtures.

## 3. Technical QA workstreams

### Debugging

- Live library warning traced to `saveLib()` IndexedDB write in [index.html](https://github.com/iampjgb/verbo/blob/85f8f2555ff7f78e87c9926eaefd9f6679aa3bb0/index.html#L2707-L2716).
- Browser Back implementation: [history and hardBack](https://github.com/iampjgb/verbo/blob/85f8f2555ff7f78e87c9926eaefd9f6679aa3bb0/index.html#L4193-L4213).
- Backup/restore: [source](https://github.com/iampjgb/verbo/blob/85f8f2555ff7f78e87c9926eaefd9f6679aa3bb0/index.html#L6366-L6386).
- Import: [source](https://github.com/iampjgb/verbo/blob/85f8f2555ff7f78e87c9926eaefd9f6679aa3bb0/index.html#L4086-L4107).
- Offline readiness: [service worker](https://github.com/iampjgb/verbo/blob/85f8f2555ff7f78e87c9926eaefd9f6679aa3bb0/sw.js).
- Browser extension errors seen in browser logs are not attributed to Verbo.

### Smoke testing (sampled only)

| Scenario | Result |
|---|---|
| Production startup; five main destinations | PASS |
| Bible chapter picker; Romans 8:28 exact search; BSB/KJV compare | PASS |
| Search → Read → native Back, restore query | FAIL |
| Ephesians exegesis open and linked passage | PASS |
| Linked passage → native Back to exegesis | FAIL |
| Preloaded EPUB open and Contents navigation | PASS |
| EPUB library/position storage | ERROR OBSERVED |
| Matthew Henry commentary; G26; concordance, topics, study charts | PASS (entry/screens sampled) |
| Nicodemus profile and map | PASS (entry/screens sampled) |
| Devotion templates, plans/calendar, Settings and backup UI | PASS (entry/screens sampled) |
| Offline-status integrity, backup/restore fault handling | FAIL (isolated fixtures) |

No personal notes were edited or saved. Real-device, full subpage, offline playback, attachment creation, storage recovery and upgrade tests not completed by this audit.

### Stress testing

10,000 synthetic reference parser calls completed in ~147 ms in isolated Node.js. This is parser-only timing, not a device/full-app benchmark. Mocked 429 wave: 198 fallback attempts, two invocations 396. No production stress requests.

Proposed safe isolated test matrix:

- [ ] 500 books and 10,000 notes/highlights: responsive search/scroll, reliable indexed persistence/export.
- [ ] Very large EPUB and image-rich document (~100 MB target subject to platform limits): bounded memory/CPU, progress/cancel/retry, no crash or silent loss.
- [ ] Multiple reader tabs/concurrent edits, lengthy reading sessions and repeated view changes: no corrupted state or progressive resource degradation.
- [ ] Storage quota, interruption, stale cache, offline/weak network and 429 Retry-After: bounded retries, clear errors and previous data preserved.
- [ ] Measure actual startup/search/render/conversion latency and memory on representative mobile/desktop devices, set explicit pass thresholds before rollout.

### Security & authentication audit

Local-first static app; conventional server-side login/authZ not observed. Do not invent an account feature; audit authentication/authorization of future shared/cloud features when introduced.

| ID | Finding / proposed control | Priority |
|---|---|---|
| SEC-01 | Unencrypted JSON backups may contain private notes/materials; explicit disclosure and optional encryption. | P1 |
| SEC-02 | Strict backup schema/version/type/inventory/size validation; staged restore. | P0 |
| SEC-03 | Bound ZIP decompression and image resource usage; reject unsafe/corrupt formats. | P1 |
| SEC-04 | HTML sanitization exists; strengthen and test malicious document, note, backup and link inputs in isolation. | P1 |
| SEC-05 | HTML lacks CSP meta element; HTTP response-header protections not verified. Evaluate policy compatible with app. | P1 |
| SEC-06 | Backup collects local-storage keys with broad `verbo-` prefix; verify namespace isolation across same-origin variants and do not export unrelated storage. | P1 |
| SEC-07 | Storage persistence request is not proof against eviction; disclose and monitor. | P1 |
| SEC-08 | Third-party audio/map requests: privacy, availability, license and offline expectations. | P2 |

No exploit attempts against production, no secret data, no formal penetration test or conformance certification. Validate dependencies/source attribution and resource rights before release.

### Edge-case & rate-limit checks

| Sample | Result |
|---|---|
| Jn3.16; Romans 8:28; Jude 5 | PASS |
| John 99:999; John 3:37 given known verse count | Corrective/rejection PASS |
| John 3:16-999; John 3:16-4:999 | Invalid ending accepted (fixture) |
| John 3:16-99:1 | Range silently truncated (fixture) |
| Accented Greek query ἀγάπη | No results in sampled live search; verify after data load and normalization |
| Invalid ZIP samples | Rejected (fixture) |
| Incomplete PDF with header | Accepted by metadata validator (fixture) |
| Simulated 429 | Excess fallback attempts (fixture) |
| Simulated storage quota | Misleading import/restore state (fixture) |

### Backup & rollback drills

| Drill | Result |
|---|---|
| Backup with resource read failures | FAIL — success despite missing resources |
| Restore with file/work write failures | FAIL — success despite partial restore |
| Restore with conflicting attachment ID | FAIL — original synthetic file overwritten |
| Synthetic note merge | Basic merge observed |
| Full original EPUB/PDF, annotation, media/drawing and research-data roundtrip | NOT VERIFIED |
| Pre-upgrade → post-upgrade and safe rollback | NOT VERIFIED |

Do not restore or clear personal storage in production. Use isolated disposable fixtures and real browser IndexedDB; test whole-resource digest/inventory comparison and restore conflict policy. Create a rollback plan covering application shell, cache/data schema compatibility, originals, reading state and previous working SHA. After normal reviewed deployment, verify actual Pages job checkout, then live non-destructive smoke/regression.

## 4. Dependency-ordered implementation plan

1. **P0 data safety:** NUI-01–06, 10, 24 and SEC-02; validated atomic saves, backup/restore, offline readiness, non-destructive migration and immutable originals. Add failure-injection and real disposable-storage tests.
2. **P1 behavior:** correct browser history, reading anchors and reference bounds; handle retries, validation, cache update, shared state and accessibility. Keep existing working features.
3. **P1 unified reader:** reuse Bible Read shell/picker; normalize resource hierarchy, cover/metadata, TOC/search/marks; EPUB then PDF reliable extraction/original mode; preserve specialized commentary, research, lexicon and maps.
4. **P2/P1 UI refinement:** responsive layouts, consistent controls, dialogs and typography; page/subpage improvements from UI table.
5. **Release certification:** review scoped PRs, test exact head and isolated preview, run regression/real device/failure drills, verify production Pages job and actual live acceptance. Link work to #44 as appropriate, not as an assertion that any corresponding acceptance scope is verified.

## 5. Release checklist (all outstanding until evidenced)

- [ ] No unresolved P0 data-loss or false-success defects.
- [ ] Backup inventory and file contents verified, including originals, notes, marks, media, drawings, settings, research; corrupted/partial exports clearly rejected.
- [ ] Restore handles quota, interruption, conflicting IDs, corrupt inputs, duplicate restoration and schema/version mismatch non-destructively; exact fixtures retained.
- [ ] Pre/post upgrade retains all owner data, bookmarks, annotations, reading positions, licensed files, previously preloaded editions and research resources; no migration by clearing storage.
- [ ] All five navigation destinations; back/forward, tabs, links, query/filter/scroll and exact reader anchors pass.
- [ ] Unified adaptive reader and format-specific navigation verified; originals retained; cross-format figures, captions, tables, footnotes, links and scanned PDF fallback verified.
- [ ] Offline content inventory verified; 404, partial cache, interrupted warm/update and no-network cases tested; no false ready indicators.
- [ ] 320/390/430px mobile widths, tablet and desktop; real iOS Safari/PWA and Android Chrome; keyboard, focus, zoom, contrast, reduced motion, RTL and touch targets checked.
- [ ] Stress/load and rate-limit tests on isolated environment; security hardening reviewed; no unlicensed content.
- [ ] Actual successful production Pages deploy job includes relevant commit; live targeted acceptance/regression documented with viewport/device, version and known limitations.
- [ ] Backup/restore and rollback drills verified with disposable fixtures; safe rollback path documented.
- [ ] Reconcile tracker and issues with verified evidence only; flag discrepancies, preserve human edits; no automatic issue closure.

**Limitations:** No complete real iPhone/Android test, exhaustive mobile-width/subpage acceptance, large-document load benchmark, comprehensive penetration testing or actual production rollback was performed. UI improvement items are recommendations, not all reproducible defects; distinguish live/fixture/source evidence. This is a snapshot: recheck current v3 and overlapping PRs before implementing. A docs-only merge neither fixes nor verifies any defect.
