# Notes & Devotions re-audit — 22 December 2026 (PHT)

## Scope, disposition and evidence

**Concurrent release note:** While this audit was running, [PR #184](https://github.com/iampjgb/verbo/pull/184) merged as v144 (Home one-column redesign). Its diff was reviewed and concerns Home layout/widget logic, version and Home smoke expectations, not the journal save, backup, note creation type, tag grouping, or worker fallback logic assessed here. The browser and timed tests remain v143 results; v144 was not independently deployed/retested in this audit.

Audited live Verbo v3 Version 143, revision `a4811ea375638ea75b7e4210efd19510d8c644b2` ([#183](https://github.com/iampjgb/verbo/pull/183)). Downloaded live index.html, support.js and sw.js matched Git blob IDs 86be0432b29d55c17b2e8ecfa25c381d1af03672, 0465f443a3554215b361bbfff41567c8eb5a3df8 and b3ca7ced6c8d60bcef29d33b9b9ec8a45712ec87 respectively. SW version v3-proto-143-install-steps. Baseline [audit PR #162](https://github.com/iampjgb/verbo/pull/162) (21 Dec audit, 22 Dec speed/offline addendum), still open and not currently mergeable at review time. This report does not supersede unverified outstanding findings or merge the old test suite.

**Provisional engineering rating: 76/100, up from 64/100 (+12). Conditional alpha only; P0 journal integrity blockers remain.** Seven categories equally weighted, rounded. Ratings are judgments, not pass percentages, formal certification, or Lighthouse scores. Scores only consider this module's scope. Offline/error and stress test results listed separately so they are not double-counted.

| Domain | Before | After | Change | Proposed target | Evidence / next improvement |
|---|---:|---:|---:|---:|---|
| UI design | 82 | 88 | +6 | 95 | Cleaner journal lists, pinned editor bar, title/date and CTA. Layout for desktop/tablet, meaningful empty state, consistent tool hierarchy. |
| UX | 70 | 79 | +9 | 92 | Direct My notes link, calendar, grouping and pagination. Correct note type, preserve navigation context, one-tap creation, local search/filter, independent new/continue. |
| Core functionality | 79 | 84 | +5 | 95 | Online journal persistence and trash restore verified; broader editor tools present, new type regression. Explicit entity kind, range/chapter links, device tests for media/formatting/import. |
| Accessibility | 65 | 73 | +8 | 92 | Dialog focus management added; live AX background exposed while editor open, focus remained on opener on reopen; real AT not tested. Inert backgrounds, labels, keyboard/screen-reader/zoom targets. |
| Performance | 59 | 77 | +18 | 92 | 10k tag group 1544.35 to 9.89 ms; date sort grew; shell larger; benchmark budgets and render profiling needed. |
| Integrity | 46 | 58 | +12 | 98 | Acknowledgment, serialized writes, recoverable delete, better backups, but cross-context conflict, atomicity and drafts remain risks. ID-scoped transactional saves/tombstones, safe conflict recovery. |
| Security/privacy | 47 | 72 | +25 | 95 | Encryption and recovery tests pass, safer preview, app-lock UI; remaining isolation, import validation, same-origin and at-rest issues. Strict schema, independent security review and encryption boundary. |

## Live smoke and regression verification

A real cloud Chrome browser operated the deployed version with synthetic entries only. Existing entries were not modified; the new synthetic entry was moved to recoverable trash after verification. No personal data, permanent deletion, device credential setup, traffic flooding or active exploitation. A distinct browser-session test does not prove physical-device behavior.

| Test | Outcome | Evidence |
|---|---|---|
| Open live app/About | PASS | Version 143, up to date |
| Devotion dashboard + recent history | PASS | Today, New devotion, history, My notes, Recently deleted visible |
| My notes shortcut | PASS with UX concern | Opens Library Notes; back/bottom navigation changes entry context |
| New note from Notes filter | FAIL | New entry opened editor titled Devotion, then persisted in devotion collection; Notes count unchanged |
| Input text/title and finish | PASS for persistence, not classification | Synthetic entry written and editor closed |
| Reload, reopen entry | PASS | Exact synthetic title/body retained, Saved shown |
| Delete note via editor | PASS | Recoverable trash and Undo action visible |
| Restore synthetic entry | PASS | Returned to devotion history with text unchanged |
| Notes empty state | FAIL | With existing non-note records, filtered Notes screen blank apart from controls |
| Editor accessibility | PARTIAL | Tool labels accessible; underlying page remained in AX tree, focus remained on opener on re-open |
| Permanent delete confirm | SOURCE | Explicit confirmation configured; no irreversible UI action executed |
| Dark/mobile/desktop regression | CI PASS | Exact current revision's browser checks passed; journal-specific theme/accessibility coverage remains incomplete |

[Current v3 CI run 50995389960](https://github.com/iampjgb/verbo/actions/runs/50995389960): JavaScript, versions, manifest, offline assets, mobile/desktop/contrast/persistence/offline browser checks all successful. Current source suite covers Home theme/layout/contrast, Home and plan flow, online devotion creation/reload, Home/plan quota guards, and cached John 3 offline. This green CI is **not** coverage of every journal workflow. Earlier PR #162 extended suite [50899114702](https://github.com/iampjgb/verbo/actions/runs/50899114702) passed offline note/devotion writes, cached reader reload and reconnect under an earlier merge candidate, not current v143. Rebase/port those tests into v3 without overwriting newer smoke coverage.

## Exact-source regression simulations

Mocked durable storage and asynchronous operations, real Node Web Crypto for crypto tests. 20 assertions: 14 pass, 6 fail. Unit-level evidence, not a proof of browser interleavings or exploitation. Related failures are not unique vulnerabilities. Sensitive reproduction details intentionally withheld from public repository.

| Area | Test count | Pass | Fail | Result |
|---|---:|---:|---:|---|
| Journal writes / reconciliation / trash / asynchronous media | 9 | 5 | 4 | Ordinary serial creation/reconciliation with Web Locks, negative acknowledgment, nonempty note trash, media target identity pass. Conflict/unsupported-lock and title-only trash cases fail. |
| Backup encryption | 7 | 7 | 0 | Passphrase, normalized recovery key, unique IV/ciphertext, no plaintext in envelope, wrong secret rejection, corrupted payload rejection, KDF limit pass. |
| Input shape / drawing validation | 4 | 2 | 2 | Unknown metadata stripped, text/tag normalization and unknown drawing tool rejection pass; full structural validation and drawing bounds incomplete. |

Data integrity remains the top priority. Do not treat write serialization as prevention of lost edits or restored deletions. Acceptance: record-scoped transaction, durable update/delete revision and version conflicts, all writes acknowledged before closing, independent per-note drafts, storage failure injection, and two real tabs/unsupported-lock platforms.

## Speed & stress

20/20 live HTTP fresh-request responses HTTP 200 across root, support.js, sw.js, and John BSB data (five each). Same request method as preceding addendum, proxy-mediated network connection; these are transfer times, not TTI/FCP/INP, mobile or end-user speed. TLS/proxy negotiation dominated. No DDoS/load test.

| Resource | Before median | Current median | Current range |
|---|---:|---:|---:|
| Main HTML (compressed) | 3.088 s | 3.602 s | 1.667–6.053 s |
| support.js | 3.039 s | 3.510 s | 1.745–5.818 s |
| SW | 3.420 s | 2.032 s | 1.506–2.810 s |
| John BSB data | 3.268 s | 2.024 s | 1.501–2.967 s |

Raw HTML 1,879,273 -> 1,940,633 bytes (+3.27% since prior speed audit); compressed 506,296 -> 523,647 bytes (+3.43%). support.js 232,161 bytes. Network variability precludes causal timing claims.

36 source-level group/sort samples (3 repetitions x 4 fixture sizes x 3 modes; K=5 canonical book groups, 1 unique tag + shared tag per record). Adapted existing harness for current canonical book ordering. Same synthetic record fixture, no rendering/IDB/I/O included. Descriptive medians, tiny sample count.

| Records | Newest before -> now (ms) | By book before -> now (ms) | Tags before -> now (ms) |
|---:|---:|---:|---:|
| 100 | 0.12 -> 0.53 | 0.24 -> 0.44 | 0.88 -> 0.35 |
| 1000 | 0.99 -> 4.49 | 1.54 -> 3.86 | 30.07 -> 0.65 |
| 5000 | 4.22 -> 21.01 | 8.24 -> 2.56 | 484.83 -> 6.00 |
| 10000 | 7.87 -> 31.48 | 14.82 -> 6.74 | 1544.35 -> 9.89 |

Tags 10k approx 156x faster (99.36% reduction), confirming N-12 algorithm improvement. Newest grouping is slower in this run; date grouping repeatedly computes day keys. Actual low-end iPhone result unknown. All 20,000 tag placements retained across 10,000 multi-tag notes; count/scroll pagination may be misleading when counting placements. Index/cache dates, memoize by revision, build tags/book/date indexes once, virtualize visible rows, limit editor history bytes and attachment/backup aggregate storage. Budget: 10k group/filter p95 < 50ms on target device; tap-to-list p95 < 200ms warm; typing INP < 200ms; PWA warm Home < 1s; target cold 4G LCP < 2.5s. Measure 10+ runs, app updates, 10k actual persisted notes, images/audio, 100KB and 1MB documents, memory and disk failure. Prior earlier-CI warm offline Home 357.1ms, Devotion 41.2ms, Library Notes 107.6ms not carried forward as current-device timing.

## Offline

17/17 worker simulations pass (previous 16/17), plus readiness startup/recovery 1/2 (unchanged), total 18/19 vs 17/19. 283 warm core fixture data resources and 25 shell/font fixtures counted, not a claim that every production Bible/commentary was downloaded.

- PASS cached navigation/JS/book/commentary, optional missing Bible fails honestly, missing static asset returns network error rather than HTML (O-02), cached what's-new, offline warm count, retry and reconnect, quota/404 not marked cached in warm result, failed critical shell aborts install, optional font fallback, never-cached offline limitation, evicted data missing correctly.
- FAIL O-01 persisted offline-ready flag can outlive actual availability; startup has no current-cache verification. Partial warm result correctly invalidates flag. Recheck shell+manifest+required book/commentary assets on startup, resume, cache eviction and SW update. Distinguish partially downloaded, ready, offline not ready, and no storage.
- Current Chromium CI cached scripture reload pass. Current real-device offline note/devotion creation, editing, deletion, restore, backup, attachment recording, app lock persistence and reconnection not rerun in current CI. Earlier merge-candidate tests not substitutes. Test installed Safari iOS and Android PWA with airplane mode and real process kill/low quota, then reconnect; fresh offline installation cannot be guaranteed.

## Previous finding register re-disposition

F = observed/source-sim fix for tested scope, P = partially addressed (verification or another defect remains), O = open, U = not retested/inconclusive. Closure is not inferred from PR titles. Reference [original #162](https://github.com/iampjgb/verbo/pull/162) for original priority and remediation context. P0 remains a release gate; do not close until all acceptance criteria met.

| ID | Status | Current assessment and acceptance |
|---|---|---|
| N-01 | P | Queue and optional browser lock help; record conflicts still fail. Atomic ID-scoped updates and two-tab tests. |
| N-02 | P | Listener recognizes ordinary trash, but stale active records can reappear. Durable tombstones, restore-only transitions. |
| N-03 | P | Draft/acknowledgment improved; ordinary note Done/Back and quick-note close can still navigate before durable save. Await success for all paths, retry/export. |
| N-04 | P | Nonempty cleared note enters trash in simulation; title-only entry can disappear. Preserve all meaningful fields, require explicit removal. |
| N-05 | O | Active/trash/derived records still separate writes. Atomic transaction and crash-injection checks. |
| N-06 | F | Immutable target observed in delayed-file simulation; ensure recorder/drawing/abort on real mobile. |
| N-07 | P | Successful save removes matching draft only; shared draft key remains. Per-ID/per-session durable drafts, reopen recovery. |
| N-08 | O | Expiry/GC still depends on local state/time; durable reference-aware cleanup required. |
| N-09 | P | Explicit forever/delete-all confirmations, current editor flush and undo; await durable move, handle failures; not destructive-tested live. |
| N-10 | P | New note CTA added; new note misclassification confirmed; empty message incorrect. Explicit note kind and filtered empty state. |
| N-11 | P | Show more introduced for marks and notes. Verify item 301 and last of 10k on device and filters. |
| N-12 | F | One-pass tags 156x benchmark improvement; count placement semantics and all-group date sort remain. |
| N-13 | P | Home waits for note load, yet boot AX still showed demo Recent items during synthetic session reload. Verify clean-start hydration and sample isolation. |
| N-14 | P | My notes shortcut/calendar/filter controls better; back target, tag editor, unified navigation and type-filtered trash needed. |
| D-01 | P | Today action now checks daily verse association; independent new remains needed even after daily devotion exists. |
| D-02 | P | Plain templates improved; optional preview / quick New preference and pinned/recents not verified. |
| D-03 | O | Custom passage still only single verse. Range and chapter support, offline-specific errors. |
| D-04 | P | Unwritten devotion checks and Save draft added; actual blank/attachment-only/template-only/cancel tests still required. |
| D-05 | P | Calendar added; date model, timezone/DST/future status and date ranges remain. |
| D-06 | P | Better titles/status handling; AX/editor still says Note actions/Delete note for devotion. Announce type, state and timestamp. |
| D-07 | U | Daily association improved in source; Home/Devotion state parity needs explicit test. |
| E-01 | P | Sticky header and reduced toolbar whitespace; Undo/Redo separation and keyboard toolbar still need validation. |
| E-02 | O | ContentEditable/complete snapshots and IME/long-note tests outstanding. |
| E-03 | U | Templates improved; structured migration including attachment/checklist-only edits and same-name templates pending. |
| E-04 | U | Quote snapshot/translation provenance and full-note transfer not revalidated. |
| E-05 | P | Show/hide cards improved; manual linking, ambiguity/privacy and opt-out checks remain. |
| E-06 | O | Markdown is not complete archive; share scope and redaction preview still needed. |
| E-07 | O | Aggregate cap/revocation/permission/stop lifecycle not verified. |
| S-01 | P | Safer file open policy and unsupported download, no exploit run; validate signature, sandbox isolation and independent audit. Priority security gate remains until verified. |
| S-02 | P | Sanitization strengthened but still custom; strict allowlist, resource policy and CSP. |
| S-03 | P | Known keys and text normalization, malformed record combinations still accepted. Reject invalid and never partially mutate on invalid. |
| S-04 | F | Optional locked backups pass seven crypto assertions; plaintext backup disclosed; actual device backup/restore and key lifecycle tests pending. |
| S-05 | O | Full-file JSON/base64 memory, no aggregate import caps; stage bounded streaming and progress/cancel. |
| S-06 | P | File collision handling and partial results better, yet writes not atomic and record/schema checks incomplete. |
| S-07 | O | Template import schema/size/duplicates not retested; apply strict versioned validation. |
| S-08 | P | Keep notes safe, backup status and app lock controls improved; actual permission and storage durability verification. |
| S-09 | O | Origin/dependency threat model, resource restrictions and dedicated origin remain. |
| A-01 | P | Modal focus/inert helper exists; AX editor background and focus remained exposed on reopen. Full keyboard/AT tests. |
| A-02 | P | Labeled controls and target sizing improved; test 320px, theme contrast, 44px targets, scrollbar and reduced motion. |
| A-03 | U | Content/link keyboard, composition, dynamic type and 200% reflow not tested. |
| U-01 | O | 540px desktop app width persisted; responsive sidebar/list-detail. |
| U-02 | P | New note, groups, pagination added; local search, context and empty state still needed. |
| U-03 | P | Trash shortcut/history improved; unify recoverable actions and entity-specific labels. |
| O-01 | O | Ready flag stale failure reproduced. |
| O-02 | F | Worker simulation corrected missing non-document fallback. |
| O-03 | O | Main shell size grew; optimize payload and device profiling. |

New re-audit entries:
- R-01 P1 — Notes New note creates devotion (live confirmed); explicit kind at each factory, legacy inference only during migration. Add type and count regression.
- R-02 P2 — Empty filtered Notes area is blank (live), show contextual CTA and zero state; use filtered count.
- R-03 P1 — New app lock is UI-only privacy protection, not a cryptographic journal vault. Clearly disclose scope, independently test lock lifecycle, consider encryption at rest with safe KDF/key management/credential recovery. WebAuthn authentication assertion verification should include cryptographic signature, challenge and origin; no actual authenticator test in this review.
- R-04 P1 — Drawing import validation incomplete (source simulation): versioned bounds, point/dimension/count and file sizes, reject invalid before writing.
- R-05 P2 — Title-only note recoverability (source sim); preserve title and metadata even if body blank.
- R-06 P2 — Hydrating Recent briefly displays seed content; prevent demonstration records from ordinary user screens.
- R-07 P2 — Date grouping slower at 10k; cache date keys/recompute only on actual record changes.

## Remediation sequence and release gates

1. **Integrity P0, highest priority:** Replace whole-array updates with ID-keyed transactional storage; revision/tombstone conflict semantics and migration; all Done/Back/media/delete writes acknowledged, persistent per-note drafts, explicit retry. Two real tabs, independent records, same-record conflict, deleted record, unsupported Web Locks, quotas, process-kill and old-version migration. No silent loss or resurrection.
2. **Security P0/P1:** Restrict previews/sanitization/remote-fetch and dependencies; strict complete import schema, validate cryptographic metadata and sizes, atomic staging with backup/rollback, handle drawings/file collisions. App lock is screen privacy unless live records encrypted; threat model and independent review. Test with synthetic inputs only; sensitive reproduction specifics withheld.
3. **Journal UX/function P1/P2:** explicit kind for each entry point, Notes/Devotions direct entries, consistent header and back return; search/filter/sort/pinning/tags; empty state and templates, separate draft/complete, passage ranges. All entry paths create correct types.
4. **Offline & responsiveness P1/P2:** verify required caches before Ready, show partial/offline state, real PWA platform lifecycle and airplane-mode tests, restore old extended suite, 10k persisted records/page virtualization, measure FCP/LCP/INP and memory.
5. **Accessibility/QA P1/P2:** complete modal and page focus management, WCAG 2.2 AA checks, VoiceOver/TalkBack, 320px and 200% text, touch targets, safe-area and keyboard, contrast in three themes. Physical iOS/Android + desktop browser matrix. Include export/import maps, notes, media, checklist, formatting, Unicode/IME, large files, null/invalid dates/ID, canceled share, failed auth, quota errors, repeated saves, backup/restore/uninstall.

Release target: >=90 overall, no open P0, no unresolved critical security/data-loss P1, every entry route correct, zero known loss/false-saved/false-ready cases, real-device and offline gates passed, verified round-trip backup (notes, devotion, highlights, tags, images, drawings, audio, templates). Green CI is necessary, not sufficient.

References: [OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) (PBKDF2-HMAC-SHA256 600k baseline in specified context); [MDN WebAuthn](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API) (signed challenge verification). Implementation uses AES-GCM and PBKDF2 with 600k rounds; actual device security and complete restore are not certified. This is a documentation-only audit, no patched app or deployment, no full penetration test, no browser load flood. 
