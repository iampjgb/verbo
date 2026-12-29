# Verbo v3 — Follow-up comprehensive re-audit
**Date:** 28 December 2026, Asia/Manila  
**Application:** https://iampjgb.github.io/verbo/v3/  
**Branch:** v3; HEAD 082a7ae0eefdf8355758e2d04f39d4f0c5ee3264 (v343, PR #403)  
**Baseline:** Verbo-v3-v343-Comprehensive-Reaudit-2026-12-28.md (earlier audit today)

## Executive conclusion
The GitHub compare result is identical: 0 ahead, 0 behind, 0 commits, 0 changed files. Live About and sources reports Version 343, December 28, 2026, up to date. No source/deployment changes observed. Score remains 88.7/100 (rounded 89). Controlled alpha using synthetic or independently backed-up data remains reasonable; do not recommend broad rollout or storing irreplaceable content until high-priority persistence and restore issues are fixed. New probes below strengthen the existing concurrency finding, not separate invented score penalties.

|Area|Weight|v308|v343 earlier|Current|
|---|---:|---:|---:|---:|
|UI/UX|15%|90|93|93|
|Accessibility|10%|88|90|90|
|Functionality|20%|95|96|96|
|Offline reliability|20%|88|89|89|
|Security/privacy/integrity|15%|86|85|85|
|Performance|10%|64|64|64|
|Testing/maintenance|10%|95|96|96|
|Weighted|100%|87.7|88.7|88.7|

## Fresh checks performed
- GitHub HEAD and comparison against baseline confirmed identical source; latest merged PR is #403.
- Checked existing PR validation again: all five browser shards, file checks and release check succeeded. Merge file and release checks succeeded, browser shards skipped on identical tree. These checks were re-inspected, not newly run.
- Live desktop: Home loaded (Continue, Getting started, verse of day, devotion, memorization, trivia, recent, chapter context); menu and About opened; v343 confirmed; Privacy page opened. No existing user notes, attachments, backups or highlights modified. No new physical-device or offline test in this follow-up.
- Re-ran extracted-function probes from same commit using bounded synthetic fixtures and mocked browser APIs, then expanded note concurrency cases. All tests are component-level, not end-to-end live demonstrations.
- Inspected fresh source for notesPut, notesListen, saveLib, draft handling, app lock, privacy and initialization. Separate right-pane draft key exists (lines 11–13); independent top-level tabs share one draft key.

## Test results
|Probe|Actual|Status|
|---|---|---|
|Stale A + fresh B saved against newer A|A reverted|FAIL / P1 existing|
|Stale list contains already-deleted A|A returned in stored list|FAIL / P1 new variant|
|Simultaneous independent new B and C without Web Locks|B lost; C survives|FAIL / P1 new variant|
|Serialized save with previously unseen B|B preserved|PASS control|
|Locked backup same-size >25 MiB different byte content|Comparator true, bytes differ|FAIL / P1 existing|
|Locked backup small read/decrypt error|Comparator true|FAIL / P1 existing|
|Equal timestamp attachment remap|Older local reference retained|FAIL / P1 existing|
|Deleted margin stroke, older backup label|Stroke absent; label restored|FAIL / P2 existing|
|ZIP duplicate name (book and backup)|Last entry wins|FAIL / P2 existing|
|Normal synthetic book ZIP|Accepted|PASS|
|Invalid zero CRC, unsupported compression|Rejected|PASS (prior remediation)|
|Cached audio byte Range mock|200 full response, no Content-Range|FAIL / P2 existing|
|Same-path cached data mock|Old response; no network request|Risk / existing; cache policy test, not a demonstrated stale production file|

## New or expanded findings

### D01 — P1: deleted note resurrection (C02 variant)
Source: index.html lines 6635–6660 (notesPut and notesListen), 12592–12599 (nedDelete).
Isolated exact notesPut with a DB containing only note B and a stale caller list containing deleted A and edited B returned true, stored A again. Mock represents save before delayed broadcast reconciliation, or stale active editor. notesPut does not read deletion tombstones. notesListen explicitly does not remove a note being edited. This is a reproducible component failure, not a production account incident.
**Acceptance:** record durable revisioned deletion tombstones, apply note-specific updates inside one IDB transaction, define edit-versus-delete conflict (explicit recovery copy or discard confirmation), prevent silent resurrection, ensure trash and active list are mutually consistent. Run tests for two actual tabs, split panes, delete/undo, late broadcasts and permanent deletion.

### D02 — P1: loss of concurrent additions without Web Locks (C02 variant)
Source: index.html 6635–6654. Web Locks absent fallback directly executes a read/modify/put. Each app instance has its own write promise chain. In mock, both panes read A; one adds B, the other adds C; both writes complete successfully but final list is A+C, with B missing. Under serialization a separate control with previously unseen B passed (it was merged).
**Acceptance:** atomic IndexedDB read/update/write for notes or per-record stores; avoid reliance on Web Locks for correctness. Validate 2/3 independent contexts with and without locks, interleaved saves, failed writes and reload. In stress fixtures verify IDs and byte content rather than UI counts alone. No assertion that a named production browser lacks Web Locks.

### D03 — P2: independent browser tabs share crash-recovery draft slot (source risk)
Source: 11–13 (right pane gets separate draft key), 6602 (single draft read at startup), 11057 and 11394–11399 (draft writes/clear), 12593 (unconditional remove on delete). Separate right iframe is already namespaced, but independent top-level tabs use one shared key. An unsaved draft can overwrite another pending draft; delete also unconditionally removes the key. Not independently forced end-to-end; autosave may persist content before crash.
**Acceptance:** key drafts by note plus editor/session ID; only clear own acknowledged revision; recover all drafts and show conflict choices; synthetic interruption between input/draft write and IDB commit across two tabs.

### D04 — P2: privacy copy should distinguish screen lock from encryption
Live privacy states that Face ID/fingerprint is performed by phone, and encrypted backup is optional. Source line 233 explicitly says app lock hides screen only; stored notes are not encrypted. Unlock code uses locally managed WebAuthn user verification and an overlay. Not a claim of a live bypass or WebAuthn cryptographic vulnerability. Clarify that the local journal is not encrypted by Verbo's screen lock and that OS / browser storage provides separate protections; do not describe the lock as encrypted storage. Verify settings/lock UX and privacy copy together. If pursuing stronger local confidentiality, design and review a local encryption threat model with migration, recovery and device testing before promising it.

### D05 — P2: site-data deletion guidance can affect neighboring app paths
Live privacy instructs clearing website data for iampjgb.github.io. Browser origin storage is generally scoped to scheme/host/port rather than URL path; v2 and v3 share origin. Home Screen removal should not be guaranteed to erase all browser copies in all contexts. Do not clear anything during audit.
**Acceptance:** disclose origin-wide deletion may affect other Verbo versions/sites on that origin; implement a separately reviewed, explicit, scoped reset using known v3 keys/DB/caches and only after verified backup and confirmation; test exact storage behavior on installed iOS, Android and ordinary browser.

## Full outstanding remediation register
|Priority|Baseline ID|Status / required action|
|---|---|---|
|P1|C02/D01/D02|OPEN: transactional note patches, revisions, tombstones, conflict recovery and fallback without locks|
|P1|C01|OPEN: authenticated attachment byte identity, no size-only/read-error equality, text-first then full restore remap|
|P1|A03|PARTIAL: both crash directions between localStorage and IDB restore commits|
|P1|A02/C08|PARTIAL: quota estimation counts collisions, bound memory, physical-device large restores|
|P1|A01/C05|PARTIAL: strict parser structure and cumulative limits; reject duplicate entries|
|P1|A05|PARTIAL: verify persisted ready state, cache version migrations, optional packs; no specific changed production stale file demonstrated|
|P2|C03|OPEN: versioned handwriting labels and deletion semantics through restore|
|P2|C04|OPEN: reconcile app manifests and installed phone orientation|
|P2|A06|OPEN: actual offline audio seeking and Range handling|
|P2|C06|OPEN: isolate three-page QA DB/cache/route; measure device pressure|
|P2|C07|OPEN: responsive split study controls and consent-based alpha feedback|
|P2|A10|PARTIAL: physical VoiceOver/TalkBack, zoom, keyboard, larger text and pen|
|P2|A11|OPEN: profile 3.76 MB raw index; per-frame parse/memory/startup, notes/search stress|
|P2|A12/D04/D05|PARTIAL: explicit local versus backup protection, deletion scope, CSP and dependency review|
|P2|A13|OPEN: resource attribution/provenance and permission registry; separate rights verification|
|P2|D03|NEW: independent-tab crash draft namespace and acknowledgement|
|Resolved in tested scope|A04/A07/A08/A09|Retain regression coverage for lost-book recovery, cover/wide filters, taxonomy/focus, settled exact-verse search; investigate prior transient search race|

## Proposed next release and exit gates
1. Persistence PR: atomic note updates/deletions + draft durability and cross-tab reconciliation; no lost unrelated note, no silent resurrection, no loss of independent additions, no draft overwrites by other editors.
2. Restore PR: locked digest identity, attachment remapping, preflight and crash consistency; test same ID/different byte content and repeated restore with 25/100/250 MiB synthetic fixtures on supported target devices.
3. Offline/archive PR: strict archive parser, verified readiness, data cache migration and real offline downloaded audio seek.
4. UX/privacy/device PR: responsive split actions, orientation, VoiceOver/TalkBack, accessible text, feedback opt-in, screen-lock and deletion disclosures.
5. Performance and governance: profile single and double panes on low-memory iOS/Android, test 1k/10k notes, device memory and app kill recovery. Proposed p75 goals LCP <=2.5s, INP <=200ms, CLS <=0.1; establish actual device-specific memory budgets. No measured speed improvement asserted. Verify resource rights metadata and required release checks.

## Sources and reproducibility
- [Audited commit](https://github.com/iampjgb/verbo/commit/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264), [branch comparison](https://github.com/iampjgb/verbo/compare/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264...v3), [latest PR](https://github.com/iampjgb/verbo/pull/403)
- [PR CI](https://github.com/iampjgb/verbo/actions/runs/52309851874), [merge CI](https://github.com/iampjgb/verbo/actions/runs/52311522172)
- [notesPut/listen](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L6635-L6660), [delete](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L12592-L12599), [draft storage](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L11389-L11401), [app lock](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L233-L285)
- [Backup identity](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L5183-L5196), [merge](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/index.html#L3546-L3548), [SW](https://github.com/iampjgb/verbo/blob/082a7ae0eefdf8355758e2d04f39d4f0c5ee3264/sw.js)
- Reproduced with extracted unchanged functions and mocked storage, not production manipulation. Existing probes plus followup-probes.mjs, with two asynchronous writes using independent caller objects in no-lock mock.

**Limits:** source/CI/live desktop checks only. This run does not establish physical WebKit/Safari/PWA, offline-device stress, accessibility conformance, penetration test, or publisher rights clearance. The earlier full audit contains wider smoke evidence on this same exact source. No changes, new PR or deployment were made.
