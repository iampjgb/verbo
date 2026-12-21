# Verbo v3 — Notes & Devotion comprehensive audit
**Public engineering audit and remediation register • 21 December 2026 (Asia/Manila)**

Published for tracking on 22 December 2026. This is a sanitized version of the owner’s comprehensive private report; unpatched security-sensitive implementation details, reproduction artifacts and exact sensitive code locations are intentionally withheld. Findings remain open pending remediation and retest.

**Release decision:** conditional alpha only; do not promote the journal as reliable for irreplaceable or private entries until P0/P1 blockers are addressed.

## 1. Scope, provenance and confidence

- Live target: https://iampjgb.github.io/verbo/v3/
- GitHub branch: v3, commit [b03f4fefd1f52212e7346bd661526f3585032c6e](https://github.com/iampjgb/verbo/commit/b03f4fefd1f52212e7346bd661526f3585032c6e).
- Exact inspected blobs: index.html 11cd6196fb112f917559e9ca80396d9914cb78f7 (1,856,173 bytes); support.js 0465f443a3554215b361bbfff41567c8eb5a3df8; sw.js 1ce4a2ebdc4683c9bce0fbf6aff32de92c23c85c. Git blob hashes of local retrieved text match repository metadata. Service-worker version in reviewed source: v3-proto-121-plans. Live build hash not independently verified.
- Walkthrough: live Chromium cloud browser, desktop viewport 1363×936 with app constrained to a roughly 540px column. Paper and Dark tested. Used an isolated synthetic devotion; no existing notes were deliberately edited. The synthetic devotion was restored then moved back to recoverable Recently deleted; theme restored to Paper. No permanent deletion, external sharing, camera/microphone access, malicious file execution, or live load bombardment. Live test state may exist in the cloud browser only.
- Isolated source tests: executed exact method bodies extracted from the verified source in Node.js v24 with mocked browser/IndexedDB APIs. Simulated deterministic interleavings, save rejection, delayed attachment processing, and malformed imports. This is evidence of code-path failures, **not** an end-to-end real IndexedDB, Safari, or production exploitation demonstration.
- Stress: ran list-building algorithms from source with synthetic records, not full UI paint, device memory, or deployment load tests. 20 timing measurements across ordinary Notes grouping and Devotions dashboard/history. High tag cardinality intentionally stresses worst case. Single-run times, not percentiles. Real iPhone/iPad Safari, installed PWA, Android Chrome, VoiceOver/TalkBack, real offline cold start, quota and import/export media round trip remain required. Local Chromium launch failed because its binary was unavailable; used cloud browser for live manual smoke and Node for controlled unit-equivalent tests.
- Audit-only publication: no product code or deployment changes. The report is pinned to the tested commit, not a claim of testing subsequent changes. At PR preparation, v3 head was `1b81315f663cf25796ee0f005da4ce11c2d86576` (PR #160, audio lock-screen controls); that later revision was not independently retested. Revalidate open findings against the current head before implementing or closing them.

### Evidence grades
LIVE = verified by direct UI interaction/observation; SIM = exact extracted source executed against test doubles; SOURCE = verified code/architecture; RISK = source-based security or operational concern requiring controlled browser confirmation; PROPOSAL = design recommendation; NOT RUN = explicit future validation.

## 2. Scorecard (equal weights, engineering judgment, not certification)

| Domain | Score/100 | Reason |
|---|---:|---|
| UI design | 82 | Coherent visual language, elegant reading and editor; dark CTA contrast improved; desktop column waste |
| UX | 70 | Notes buried in Library, no independent create CTA, limited search/filter, long creation path |
| Core functionality | 79 | Devotion create/complete/persist/date/link/trash lifecycle passes; ordinary note storage and tool edge failures |
| Accessibility | 65 | Many named interactive elements and status role; focus containment, visible status names, screen-reader/keyboard tests incomplete |
| Performance/scalability | 59 | Devotion pagination works in algorithm test; high-cardinality Tags grouping quadratic; entire list rewrites and memory risks |
| Integrity/recovery | 46 | Reproduced race, resurrection, false save states, unsafe import and attachment target switch |
| Security/privacy | 47 | Local storage + sanitization and file hash checks are a foundation, but active file rendering, incomplete sanitizer, schema, plaintext export risks |
| **Overall** | **64** | Average; independent severity-based release gate supersedes score |

## 3. What is already good

- Clear primary Devotion CTA, current Scripture and translation label, visual status (Completed/Draft). Today's card and history use coherent type hierarchy. History has explicit count, a New devotion action and template filter when multiple methods exist.
- Notes and marks separated into Notes, Everything, Highlights and Bookmarks; source verse can be reopened from saved mark; quick note sheet has Full note and Done options.
- 19 built-in methods available, searchable, preview before apply. SOAP, Inductive, HEAR, Lectio Divina, ACTS, Sermon notes, verse mapping and others support diverse study workflows.
- Rich editor (title, date, template, formatting, undo/redo, checklist, attachment/drawing/link controls) uses familiar vocabulary and source context. Format controls and template list rows generally have reasonable touch height.
- Devotion completion successfully persisted through reload; a write rejection keeps Devotion open in isolated test. Date reassignment reflected in history, and link insertion to John 3:16 passed.
- Recently deleted restore worked for synthetic devotion. Source has 30-day policy, restore/undo, file garbage-collection attempt.
- Privacy architecture: journal data local via IndexedDB; no server journal sync found in reviewed code paths. Backup handles note files, metadata, checksum and partial results. Service worker caches offline shell and Bible resources, attempts persistence. These are useful foundations, but do not guarantee durability or confidentiality.
- Dark theme: settled dark Devotion card and chooser are legible. Sampled exact control foreground/background: selected pink #FF7A90 on #121212 (7.53:1), unselected #F2F2F2 on #1E1E1E (14.89:1), pink link on #1E1E1E (6.70:1). These sampled combinations meet 4.5:1 normal text criterion, not a whole-app accessibility certification.

## 4. Detailed findings register

43 findings: 3 P0, 18 P1, 21 P2, 1 P3. Counts represent audit findings, not independently verified exploits.

Severity: P0 release blocker (loss/exposure possible under plausible sequence); P1 high (material loss, integrity, broken core or serious scalability); P2 medium (meaningful usability/accessibility, constrained workflow); P3 refinement. Security-sensitive evidence is summarized; detailed proofs remain in the owner’s private report until mitigations are verified. Non-sensitive source line anchors use the pinned revision. All findings are open pending remediation/retest unless explicitly marked as passing observations.

| ID | Severity | Evidence | Finding / impact | Corrective action & acceptance |
|---|---|---|---|---|
| N-01 | P0 | SIM RACE-01 | Concurrent journal updates can lose independently saved records; reproduced in isolated source simulation. | Use ID-keyed atomic record transactions, revision checking and durable acknowledgement; test concurrent writes and conflict handling. |
| N-02 | P0 | SIM RACE-02/03 | Cross-context reconciliation can reintroduce a deleted entry; reproduced in isolated simulation. | Explicit deletion tombstones and revision-aware reconciliation. Restore only by intentional action; regression across real browser contexts. |
| N-03 | P1 | SIM DATA-02/03 | [qnSave L4555–4564](https://github.com/iampjgb/verbo/blob/b03f4fefd1f52212e7346bd661526f3585032c6e/index.html#L4555-L4564) and [nedSave L6462–6483](https://github.com/iampjgb/verbo/blob/b03f4fefd1f52212e7346bd661526f3585032c6e/index.html#L6462-L6483) mark ordinary notes Saved before durable transaction completion. Done also leaves editor and removes draft after fixed time (L8117). Devotion correctly awaits storage. | Shared save service for both; only show Saved after transaction completion for exact revision. Persistent Not saved banner, Retry and export emergency copy; do not discard draft until exact confirmed write. |
| N-04 | P1 | SIM DATA-01, SOURCE | Clearing an existing quick note removes it directly from active array, bypassing trash; full editor also removes blank ordinary note under some conditions. Undo/restore unavailable. | Treat existing blank content as edit or explicit soft-delete; never physically discard on empty input. Confirm intent and retain earlier revision. |
| N-05 | P1 | SOURCE | Trash and active notes written independently by saveLib, with no common transaction, error feedback for trash suppressed. A crash between writes may duplicate or lose notes. | Atomic move/restore transaction; delete tombstone, attachment refs, active record and trash in single commit. |
| N-06 | P1 | SIM MEDIA-01 | Asynchronous attachment processing can apply to the wrong journal entry; reproduced in isolated simulation. | Bind each operation to immutable note identity and revision; cancel or retain the original target; collect abandoned blobs. |
| N-07 | P1 | SOURCE | Global single localStorage draft key (L3461, 6399, 6476) can overwrite another tab/note draft and is subject to quota. Title-only changes may be lost before debounce; fixed-time cleanup. | Per-note/per-session IDB draft journal, revision and last commit marker; recovery UI and no full draft removal on unrelated delete. |
| N-08 | P1 | SOURCE | Trash expiry filtered at startup (L3460); cleanup not consistently committed together with blobs, can leave stale records/orphan files; 7-second GC checks only local in-memory state (L6853–6855). | Transactional reference count or periodic mark-and-sweep across active/trash/templates/pending, recheck durably at purge. Validate 30-day semantics and clock rollback. |
| N-09 | P1 | SOURCE | Recoverable delete only saves last committed note from state, not necessarily unsaved typing. Six-second Undo; Delete all and forever have no confirmation in handlers (L7414–7420; L8168–8172). | Flush editor before trash or prompt; irreversible delete confirmation with count; Undo for ordinary delete and persistent trash. Disable while pending save. |
| N-10 | P2 | LIVE & SIM | Library -> Your notes and marks; no New note button in Notes empty state; native Search separate. With only a devotion, Notes noNotes uses total notes count so no empty message (L8112). Freeform note factory also omits explicit kind; isDevN fallback can misclassify it. | First-class Notes creation, explicit kind enum, separate filtered counts, useful empty state. |
| N-11 | P1 | SOURCE | Everything/Highlights/Bookmarks/tag-selected list silently slices to 300 (L7829). Counts reflect all, no visible load-more for those lists. | Unified cursor/virtualized list across all views. Verify record 301 and last of 10k reachable. |
| N-12 | P1 | SIM STRESS | [L7834–7845](https://github.com/iampjgb/verbo/blob/b03f4fefd1f52212e7346bd661526f3585032c6e/index.html#L7834-L7845) tag grouping loops unique tags × notes and constructs all groups before slicing, duplicates multitag notes in count. 10k worst case 2.385s in Node. | Map-based one-pass groups and memoized indexes, paginate groups and rows; unique note vs placements clearly labeled. |
| N-13 | P2 | SOURCE | Seed demo notes are in constructor (L2467–2469). They appeared in Recent after live reload whereas Notes initially indicated zero. Risk of sample data mixing into journal, especially during asynchronous metadata hydration. | Only show explicitly marked demo content in sample mode. Hydrate before writing; first-run/upgrade/restore tests. Live sequence observed; exact causation not established. |
| N-14 | P2 | LIVE/SOURCE | Notes and Devotion different menu/page placement, creation routes, list treatment, trash counts shared. No direct tag edit in full editor exposed; quick note tags versus verse tags ambiguous. | Unified Journal navigation or direct parallel entries; clear personal note tags vs verse annotations; shared Trash filter by type. |
| D-01 | P2 | LIVE/SIM | Any same-date devotion, even No verse, changes today's verse CTA to View today's devotion. History has New devotion but dashboard loses New direct CTA. This implies a relationship to daily Scripture that may not exist. L4610–4618. | Match today's anchored passage & explicit daily association, otherwise label "Continue today's journal"; separate always-visible New devotion. |
| D-02 | P2 | LIVE | New devotion requires New -> passage/template -> preview -> Use; no quick start preference, recents/pinned templates not surfaced in initial popular list. | Primary "Continue" / "New" independent, recent and pinned templates; quick New with default; preview optional, not mandatory. |
| D-03 | P2 | SOURCE | Custom creation supports one verse only; ranges, multi-passage and chapter studies rejected, including methods like Chapter summary. Error conflates unavailable offline Bible book with invalid input. L4574–4584. | Range/chapter support with canonical validation and explicit translation/source; distinct offline unavailable (download/retry) vs invalid. Preserve selected input. |
| D-04 | P1 | SOURCE | Template-generated headings and verse/prefilled fields count as body in non-empty checks, title generated by method. Opening a template then Done may create a completed devotion without user reflection. Completion remains completed even after later edits (no explicit uncomplete). L6468–6471, 7316–7343. | Separate starter content from actual user contribution; draft vs completed semantics; clear Mark complete/Save draft actions; optional reopen as draft. Confirm empirically on UI. |
| D-05 | P2 | SOURCE | Devotion list date uses date/createdAt/updatedAt timestamp; date changing affects "today." No separate creation/edit/date range filters. Future dates supported but no planned-state semantics. | Store journal date as YYYY-MM-DD with timezone policy and timestamps separately; date range, status, method, reference, tag and full-text search. |
| D-06 | P2 | LIVE | Devotion status badge visible, but button accessible name includes title/method/ref/date, not status/snippet (L1001/4619). Devotion editor region label "Note", delete says "Delete note". | Status accessible name/description, contextual labels for entity type; semantic date time tag. |
| D-07 | P2 | LIVE | Today card appears on root, History separate; Home widget continued to say Start after a completed no-verse entry (observed on reload; possibly intentionally daily passage action). | Define consistent daily passage vs independent devotion state across Home, history, and calendar. |
| E-01 | P2 | LIVE/PROPOSAL | Rich tools packed into icon bar, Undo top and Redo bottom; hidden keyboard icon depends on focus; full note opening via verse drawer adds step. | Group Undo/Redo adjacent, visible keyboard-safe toolbar and compact overflow; use text labels via tooltips/long press and accessible keyboard support. |
| E-02 | P1 | SOURCE | Rich text uses contentEditable/execCommand and custom selection history; 200 complete HTML snapshots (L6434–6449). IME, mobile selection, paste undo, large content can be costly. | Browser tests for composition, format, keyboard selection, undo and redo; bounded bytes or operation history, preserve cursor. |
| E-03 | P2 | SOURCE | Template switches carry sections using text equality; attachments/checklist state can be non-text edits and must be protected (L7316–7383). Template names used to determine selected method; duplicate names ambiguous. | Immutable template IDs + version, structured block state (not text only); preview migration and diff; test attachment-only edits, checked lists, duplicates and custom template visibility. |
| E-04 | P2 | SOURCE | Quick note quote lives separately in qnQuote while qnVerse draft lacks quote; Full note path passes base note as-is (L4549–4570). Template Scripture can be a reference without the original verse. | Set canonical source metadata + translation + quote snapshot; open current version explicitly and retain original quote. User verification needed. |
| E-05 | P2 | LIVE/SOURCE | Auto-linking words, verses, person/place/event ambiguity is powerful but can overlink, distract, or expose private text when Home/Search shows excerpts. | Per-note auto-link preferences (never quietly change user's text), disambiguation, hide-all default, manual unlink and clearly distinguish linked verse vs actual external URL. |
| E-06 | P2 | SOURCE | Markdown export intentionally reduces media to labels (L7393–7412), does not convey all rich formatting, dates, mobile links or attachment bytes. Share/copy text can disclose sensitive text. | Share preview with explicit scope/redaction and choose Markdown/text/full archive; export metadata and media manifest; do not label Markdown as full backup. |
| E-07 | P1 | SOURCE | Media object URLs cached in _nedUrls and not visibly revoked on ordinary editor exit (L6875–6881); 100 MB file cap per file, no aggregate cap; recorder format failure and stop lifecycle need handling. | Revoke when no longer needed, aggregate bytes budget, cancellation; createImageBitmap close, permission denial/prompt, onerror cleanup, status. |
| S-01 | P0 | RISK/SOURCE | Attachment preview/origin isolation requires hardening; potential impact on private journal confidentiality and integrity. No exploit executed or verified. | Restrict renderable formats, validate file type and signature, force safe download for unsupported content, isolate preview capabilities, and verify no access to journal storage from a preview. |
| S-02 | P1 | RISK/SOURCE | Rich-text paste and imported content require stronger trust-boundary validation. No exploit executed or verified. | Use a maintained allowlist sanitizer with a strict configuration and safe rendering sinks; restrict resource loading, enforce safe link policy, and validate mutations; add CSP defense in depth. |
| S-03 | P1 | SIM IMPORT-01–04 | Backup restore accepts invalid record structures and can report success before data is usable; reproduced in isolated simulation. | Strict versioned record schema and approved metadata; validate all content before mutation, reject invalid inputs with actionable errors; preserve existing data. |
| S-04 | P1 | SOURCE | Journal backups contain private user content and are not encrypted by the app. | Clear privacy warning, explicit inclusion options, optional authenticated encrypted backup using established libraries, and honest local-storage disclosure. |
| S-05 | P1 | SOURCE | Large backup and media workloads can consume excessive memory and lack sufficient aggregate bounds. | Streaming archive, bounded import, integrity manifest, cancellation, progress, transactional staging and verified acknowledgement. |
| S-06 | P1 | SOURCE | Restore conflict resolution and record/reference integrity require stronger validation and transactional handling. | Version-aware conflict UI, safe keyed structures, identity validation, atomic staging and integrity checks for links. |
| S-07 | P2 | SOURCE | Template import validation and resource/error bounds are incomplete. | Strict schema and bounds; atomic write and verified feedback; duplicate-name conflicts and safe rendering. |
| S-08 | P2 | SOURCE | The browser's durability guarantee is limited and needs clearer user feedback. | Verify persistence permission/status; show backup and storage health, last verified backup, and local-data retention warnings. |
| S-09 | P2 | RISK | Hosting and dependency trust boundaries need review for local journal data. | Document origin and dependency threat model, minimize third-party assets, version pin, apply security policy and consider a dedicated journal origin. |
| A-01 | P1 | LIVE/RISK | AX trees exposed underlying Devotion content while editor or sheet active and focus remained on opener or AXWebArea. Some dialogs have role but not consistent aria-modal; focus trap not verified. | Inert background, modal role/label, focus first field or heading, restore opener; keyboard Tab/Shift-Tab/Escape, nested drawer and screenreader tests. |
| A-02 | P2 | LIVE/SOURCE | Reference and date controls named, most primary targets 44px; some icon/chip controls 32px (L509/535); native scrollbars stand out in Dark. Format choices rely on icons/colors. | Aim 44x44 touch, WCAG AA minimum 24px or spacing exception, clear visible focus and names; high contrast/reduced motion with dark scrollbar styling. |
| A-03 | P2 | SOURCE/RISK | ContentEditable links and file card event handlers depend on tap/selection; keyboard access, IME, focus handling and text scaling not verified. Headers and fixed editor fonts may not follow app text setting. | Semantic buttons/links or keyboard equivalents, aria-current/selected and accessible toolbar roving focus; 200% text and 320 CSS px reflow, dynamic type. |
| U-01 | P2 | LIVE | 540px app column on 1363px desktop leaves much horizontal space, no sidebar/list-detail browsing. | Adaptive 320–599 single pane, 600–1023 tablet, ≥1024 list/detail with editor + references, maintain mobile bottom navigation; respect orientation/safe area. |
| U-02 | P2 | LIVE | Notes list no local search/quick-create/sort; filter rows Everything/Notes/Highlights/Bookmarks plus All/By book/Tags duplicate "All". | Dedicated Notes/Devotions screen search, chips for type; mode All notes/By book/By tag; book, date, type, tag, sort and pinned filters. Empty state CTA, one-tap create. |
| U-03 | P3 | LIVE | History row header uses text links and count; trash appears at bottom, actions inconsistent across Notes vs Devotion. | Consistent navigation bar, overflow, accessible text; shared filterable trash and recovery action; keep destructive actions separate. |

### Security benchmark references
- OWASP Cross-Site Scripting Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html — allowlisting/sanitizing rich text, prefer safe sinks.
- MDN blob URLs: https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/blob — creator origin semantics and object URL lifetime.
- WCAG 2.2: https://www.w3.org/TR/WCAG22/ — contrast, target size, keyboard, reflow and focus criteria.
- Verbo source is primary evidence; these sources inform acceptance criteria, not proof of an actual live exploit.

## 5. Live smoke-test log

| ID | Workflow | Status | Observation |
|---|---|---|---|
| SM-01 | Home menu opens/closes | PASS | Notes absent from menu; Library navigation required |
| SM-02 | Devotion landing | PASS | Today's date/reference/card/new action rendered |
| SM-03 | Template selector | PASS | Default seven, See all 19 templates worked |
| SM-04 | SOAP preview/back/close | PASS | Scripture and hints rendered alongside Use template |
| SM-05 | Invalid custom verse | PASS | John 3:999 rejected with inline error |
| SM-06 | No-verse Blank use | PASS | Editor opened without source reference card |
| SM-07 | Multilingual text and title | PASS | Latin/Tagalog/Greek/Hebrew/emoji and reference retained |
| SM-08 | Done | PASS | Card marked Completed |
| SM-09 | History | PASS | Count, title, date, status rendered; New devotion action |
| SM-10 | Reload + reopen | PASS | Synthetic title/body persisted, status Saved |
| SM-11 | Date picker | PASS | Yesterday choice saved; history date shifted |
| SM-12 | Add attachment surface | PASS (surface only) | Photos, Camera, Video, Voice note, File; 100 MB cue |
| SM-13 | Add a link | PASS | Search John 3:16 returned verse, selection inserted reference |
| SM-14 | Delete synthetic devotion | PASS | Recently deleted count, Undo toast |
| SM-15 | Restore | PASS | Entry returned to history and body retained |
| SM-16 | Dark theme landing | PASS (sample) | CTA/verse card visible and legible |
| SM-17 | Dark theme chooser | PASS (sample) | Settled drawer contrast inspected and measured; transient overlays were animation capture, not a verified opacity defect |
| SM-18 | Library Notes entry | PASS | Your notes and marks card available |
| SM-19 | Notes empty state | PASS initial | Empty message told user to tap verse; no direct create |
| SM-20 | Everything filter | PASS | Existing saved mark displayed |
| SM-21 | Saved mark -> reader | PASS | John 3:16 opened |
| SM-22 | Reader verse tools -> Note | PASS | Quick note sheet opened with quote, tag, full note, Done |
| SM-23 | Full note | PASS (surface) | Title, source, date, template and editor toolbar rendered |
| SM-24 | Format panel and More menu | PASS (surface) | Styles/formatting/list/alignment/highlights, template/share/copy/export/delete visible |
| SM-25 | Notes quick-save rich-text action/retention | NOT RUN live | Source tests reproduce false save/deletion; real browser write round-trip needed |
| SM-26 | Real drawing/attachment and recording | NOT RUN | No privileges granted; source fault injection separate |
| SM-27 | Global search and note/tag filters with large real dataset | NOT RUN | Exact grouping measured in Node |
| SM-28 | Backup actual download and reimport | NOT RUN | Mocked restore source tests done |
| SM-29 | Network disabled, installed PWA reload | NOT RUN | Initial live status Ready offline, not equivalent to offline test |
| SM-30 | Native iOS/Android device & screen readers | NOT RUN | Cloud browser desktop layout only |

## 6. Controlled source assertions

19 assertions: 6 passed, 13 failed; some failing assertions are related observations of a shared underlying defect, not 13 independent vulnerabilities. Exact snapshot code extracted and run in VM with test doubles.

| Test | Result | Observed outcome |
|---|---|---|
| RACE-01 | FAIL | Concurrent independent record writes did not preserve both records. |
| RACE-02 | FAIL | Deleted records remained in another context. |
| RACE-03 | FAIL | Deletion was not preserved during subsequent reconciliation. |
| DATA-01 | FAIL | Clearing quick note removes it without trash record |
| DATA-02 | FAIL | Quick note says Saved with no write/await in method |
| DATA-03 | FAIL | Rich note status immediately Saved even when persistence would reject |
| DATA-04 | PASS | Devotion write rejected: back=false status=Not saved |
| MEDIA-01 | FAIL | Attachment was assigned to an unintended entry in simulation. |
| DATE-29 February 2024 | PASS | parsed=1709136000000 |
| DATE-29 February 2025 | PASS | parsed=null |
| DATE-31 April 2026 | PASS | parsed=null |
| DATE-0 December 2026 | PASS | parsed=null |
| DATE-32 December 2026 | PASS | parsed=null |
| IMPORT-01 | FAIL | Malformed imported records caused list grouping to fail. |
| UI-EMPTY-01 | FAIL | Groups=0; global noNotes flag uses all notes count, so empty Notes view has no empty state |
| IMPORT-02 | FAIL | Invalid record schema was accepted. |
| IMPORT-03 | FAIL | Unexpected metadata was accepted. |
| IMPORT-04 | FAIL | Invalid record import reported success. |
| DEV-TODAY-01 | FAIL | No-passage devotion is promoted to today verse card; View today’s devotion |

## 7. Stress and performance observations

### Source-level algorithm benchmark (ms)
Measured using the exact list generation methods and synthetic notes. Two tags per record: one unique and one shared. This is an adversarial high-cardinality workload to reveal scaling behavior. No browser DOM/network/storage timing included.

| Records | Notes All | By book | Tags | Devotion dashboard | Devotion history |
|---:|---:|---:|---:|---:|---:|
| 100 | 2.2 | 0.4 | 1.6 | 33.2 | 16.3 |
| 1,000 | 5.2 | 3.6 | 40.7 | 5.4 | 18.6 |
| 5,000 | 19 | 11.4 | 723 | 14.3 | 17.9 |
| 10,000 | 36 | 13.5 | 2384.8 | 18.9 | 31.2 |

- 10,000 unique tags used ~2.385 s versus ~36 ms grouping All; ~66× slower in this run. This alone can block the UI thread and does not include browser rendering. Use indexed Map groups and memoized selectors.
- Notes grouping counts placements: 100 records with two tags produced 200 placements and 100 more; multi-tag duplicates need explicit labels.
- Devotion list is limited to 3 on dashboard and 50 on history, good starting approach. Timing warmup noise in 100 entries; repeat in real browsers. Method filtering also scans full arrays. Add indexes for day, method, status, reference.
- Total note array serialization and IndexedDB whole-list write occurs per save: cost scales with corpus size, unlike per-record update. Simulated interleavings show data loss even at 2 records, so fix transactional architecture first.
- Rich editor history: 200 snapshots x 100 KiB hypothetical editor HTML ≈ 19.5 MiB raw HTML, before JS string/DOM/media overhead. 100 MB binary becomes ~133 MB base64, before JSON copies. These are projections, not measured device memory.
- Important: no traffic flood of the public site performed. A static offline-first PWA should be stressed locally with fixtures; production endpoint load test only in dedicated authorized environment.

### Required performance budget (proposed targets)
| Workload | Target |
|---|---|
| 10k Notes + 10k devotions; 10k tag memberships | First list/filter paint < 300 ms p95 on mid-range mobile; interaction < 100 ms p95; no main-thread task > 50 ms on normal editing |
| Autosave 10–100 KiB document | Commit within 1 s of inactivity p95; UI typing uninterrupted and no data loss |
| 50 rapid editor switches / two concurrent tabs / 100 save cycles | No wrong document, duplicate, disappearing content, false success or leaked URL |
| Voice 10 min; 20 photos; 1 near-limit attachment | Explicit progress, cancel and storage error; no OOM, retain existing text |
| Backup 1k/10k notes and 0/5/20 media | No silent truncation; streamed archive, user-visible progress, checksum and verified restore |
| Warm/cold offline startup | Consistent app shell, notes and attachment access; unavailable Bible data clearly identified and recovery retry |

## 8. Security threat model and regression matrix

Protected assets: private prayers/devotions, counseling/sermon content, Bible annotations, dates, tags, source relations, media, local session/drafts, exported backups. Attack surface: pasted rich text, attached documents/media, JSON backup/template files, imported EPUB and links, local storage, shared-device browser, origin sibling code, download/share, SW update.

| Threat/test | Current evidence | Acceptance |
|---|---|---|
| Attachment content isolation | Source risk; no exploit | Active attachment forced download or sandbox; no same-origin storage access |
| Untrusted content sanitization | Source-based risk | Behavior-based safe corpus test; no injected script, external fetch or change to UI styling |
| Crash/invalid JSON/schema or malformed record import | Reproduced | Reject before mutation; clean actionable error; existing data unchanged |
| Huge JSON, nested arrays, corrupted binary/checksum, future/old version | Not fully run | Limits before parsing/materialization, graceful abort and retry; no partial false success |
| Metadata and record identity validation | Unexpected metadata accepted | Strict allowlist and type validation, robust map keys, no pollution |
| Backup exfiltration (user share/download) | Plaintext output verified source | Clear warning, encryption option, inclusion preview, no auto-share |
| Cross-tab overwrite/delete resurrection | Reproduced | Atomic per-record commit with operation revisions & tombstones |
| Quota eviction/denied persistence | Devotion rejection pass; Notes false Saved | Shared confirmed save semantics and durable recovery; test reload/close |
| Permission denial/cancel camera/mic/file | Not run | No stuck UI, no orphan media, revoke streams and URL |
| Read-only/private mode/sibling origins | Not run | No guarantee of permanent storage; isolated origin, warnings |
| Service worker update/cache compatibility | Source review | Test mid-edit update, no auto reload before flush, old schema migration |
| Dependency supply chain | Not run | Inventory/package versions/license, CVE scan, pinned vendor assets, robust CSP policy |

## 9. UX recommendations — cohesive Verbo journal (retain theme and type)

Two alternatives: (A) recommended: rename bottom Devotion to Journal, with Notes / Devotions / Marks segmented navigation and Today module on Devotions; keep library shortcut to Notes and marks. (B) preserve current bottom bar and add direct Notes shortcut in menu and Home. A gives shorter discovery and consistent behavior; B minimizes change. Do not move both personal writing functions under Library or remove the Bible reader's quick note tools. Choose with testers.

### Mobile proposed page anatomy
Header: Journal, magnifier/search, New (+), tabs Notes / Devotions / Marks. Notes list: Search notes, horizontal compact filter chips (All, Book, Tags, Date), sort toggle, row title then source/date then ≤2-line snippet and status. Pinned, Recent and All sections only when useful. Empty CTA New note + From a Bible verse. Devotions: Today’s scripture card and separately Continue today's devotion, if any; dedicated New devotion visible always; recent entries and History button; Draft/Completed filter. Shared trash via overflow with type filters, restore action and sensible irreversible confirmation.

### Editor
Use consistent top bar Back, document type/title, durable save state, Undo/Redo, Done or Mark complete; more menu for lifecycle and export. Source citation compact and clickable with version and date. Title, date, tags, method at beginning; avoid long chrome. Editing tool toolbar above keyboard (Aa, checklist, insert/media/draw/link, undo/redo adjacency). Long-press/keyboard accessible tooltip and 44px desirable targets. Keep keyboard visible while formatting; after drawer closes restore selection and focus, preserve unsaved changes. Desktop: list/source pane + editor + collapsible study references; tablet landscape two pane. Support 320px minimum, orientation, system dynamic font and dramatic zoom without truncation.

### Templates
Quick route default method (one tap) and browse (search, pinned, recent, category, user templates, preview). Separate built-ins from custom with IDs/versioned document migration. Preserve all text, checklist completion, drawings, attachments and links during switching; show what moved and undo. Support no verse, verse, range, chapter, multiple passages and book paragraphs. Never mark a blank template completed silently.

### Search and taxonomy
Unified search over title/body/source/date/method/tags with match highlights, relevance or recent sort, result count and pagination; optional include devotions/notes/marks. Distinguish note tags from verse tags. Filter chips support empty, long names, case-insensitive dedup, Unicode and many tags; hide private snippets on Home or notifications. Support pin/favorite if useful after core safety.

### Professional dark mode
Continue theme tokens and use existing Verbo rose accent, Inter UI and Literata headings; sampled dark colors pass. Extend the contrast audit to error, placeholder, disabled state, active highlight overlapping text, tag dots, media controls, separator, all custom template icons, focus rings, read/hover, and light theme. Do not use only color to indicate status. Use consistent safe-area padding and themed scrollbar; preserve reduced-motion.

## 10. Comprehensive edge-case checklist / acceptance matrix

Legend: PASS = live or source pass as labeled; FAIL = reproduced or source issue as labeled; TODO = not executed in full app. Run in disposable, independently seeded test contexts.

| Category | Cases and expected results | Current status |
|---|---|---|
| New note | Normal verse, chapter, book paragraph, freeform, no source, one-verse and multi-verse reference, duplicate verse notes; kind explicit and linked source survives | Surfaces PASS; freeform/ranges TODO; source kind risk |
| Quick note | Empty, spaces, title-only, tag-only, newline, very long, paste, delete existing, switch to full; no silent removal or loss | FAIL source quick clearing and save status |
| Full note | Create, type, autosave, Done, Back, hard reload, close tab/app, rapid context changes, migrate rich data, title-only, attachment-only; durable exact revision | FAIL source save + auto draft; live full UI surface only |
| Devotion | Today/custom/no verse, invalid verse, choose every 19 templates, blank and partial draft, complete and reopen; history date and count | PASS live basic; template no-input completion TODO |
| Reference | KJV/BSB/ADB switching, missing verse numbering, custom range/multi ref, abbreviations, Tagalog names, offline book missing, source quote remains the original version | Invalid verse PASS; ranges limited; rest TODO |
| Edit | Undo/redo, selection-based bold/italics, nested bullet, numbered/checklist, alignment, indent/outdent, block removal, 200 undo steps, switch templates without losing nontext | UI panel PASS; interactions TODO |
| Entity/link | Valid/missing/cyclic/self links, ambiguous names, nested drawer, note/link target deleted or restored, real book layout changes, link/unlink/auto-link, keyboard | Bible link insert PASS; rest TODO |
| Date | Today/yesterday/future/leap/nonleap/end-of-month/editor timezone switch/DST midnight/device clock rollback/sort/filter | 5 parse cases PASS simulated; yesterday PASS live; rest TODO |
| Locale/text | Greek, Hebrew, Tagalog, emoji, RTL mixing, NBSP, IME composition, combining marks, huge unbroken text; cursor intact | Multilingual persisted PASS; rest TODO |
| Attachment | No file/cancel, zero-byte, 99/100/101 MB, unknown MIME, corrupt image, huge pixel photo, unsupported codec, duplicate name, 20 media, storage full, switch note mid-operation | FAIL simulated attachment switching; limits source; real device TODO |
| Drawing | Pencil/finger, landscape/resizing, undo/redo, erase/export, theme, 1000 strokes, edit/reopen, switch while open | TODO |
| Voice | Denied/allowed permission, interruption/cancel, incoming call, lock screen, cap 10 min, codec unsupported, background/reopen, no active mic after exit | TODO |
| Trash | Delete, undo, restore, delete all confirmation, expiry, attachments retained until purge, two tabs, app load, delete unsaved content | PASS delete/restore live; FAIL cross-tab and quick delete; others TODO |
| Backup | Export, import same data, conflicts equal/newer/older, malformed keys/tags, huge, truncated file, missing attachments, duplicate IDs, cross-version, corrupted checksum, rollback | FAIL malformed schema simulated; actual export/reimport TODO |
| Concurrent | Two tabs create different notes; edit same note; tab A deletes then B saves; reload mid-commit; simultaneous backup, GC, sync | FAIL simulated race + resurrection |
| Offline | Airplane mode cold/warm reload, cached and unavailable verse, add/edit/delete/export, storage unavailable/low, restore online | TODO; displayed Ready offline is not proof |
| A11y | Tab loop, Escape, enter/space, focus restore, screen reader announces save/status, 200% zoom, 320px layout, scroll in drawer, keyboard safe areas | AX labels mostly present; concern underlying content; TODO real assistive tech |
| UI | 320/375/390/430 phones, tablets, desktop, portrait/landscape, dark/paper/white, text size, long note names/methods, loading/error | Desktop constrained column + Paper/Dark PASS sample; remaining TODO |
| Performance | 100–10k records, 10k unique tags, 300+ marks, 10k devotion methods, 100 KiB editor, heavy import/export | Group timing measured; FAIL high cardinality and 300 cap; browser/device TODO |

## 11. Recommended implementation / PR sequence

Do not combine all changes in a single UX PR. Preserve v3 functionality documented in CLAUDE.md and prior note work. Pin latest branch head before changes (and validate live release hashes). Handle security-sensitive reproductions in private until patched. No product changes made by this audit; this PR tracks findings only.

### PR 1 — Journal data integrity (P0/P1)
- Transactional IDB migration to per-note records and separate revisioned drafts; maintain old data as migration backup until verified.
- Durable status for rich/quick/devotion, write acknowledgements, retry, recovery.
- Tombstone and restore/purge atomic cross-tab; conflict resolution, no resurrection.
- Regression: source tests RACE-01/02/03, DATA-01/02/03/04; real multi-tab with actual IndexedDB and force failure.

### PR 2 — Safe input, attachment and export (P0/P1)
- File content-forced downloads/sandbox/allowlist; verify type; strict maintained HTML sanitizer with internal-token schema; CSP.
- Origin-aware threat model, no remote resources loaded from private note markup; no literal HTML loaded unsanitized.
- Bind async attachments/recording/drawing/link operations to note ID; memory and GC lifecycle.
- Confirm privacy warnings, secure optional backup; tests for denied/corrupt/oversize and active documents.

### PR 3 — Backup/restore and migration (P1)
- Store allowlists/versioned schema, bounded imports, manifest, comprehensive conflict report, atomic staging or rollback, media references.
- Actual two-context round-trip with notes, devotions, marks, trash, custom template, attachments, drawn content, dates and links; compare IDs/revisions/content/bytes. Include legacy artifacts and corrupt import.

### PR 4 — Scale and retrieval (P1/P2)
- Map indexing / memoization, incremental search and sorting; eliminate 300 cap; list virtualization/pagination; bound snapshots/object URLs.
- Automated 10k data and high-cardinality fixtures; measure p50/p95, memory and transfer size on devices.

### PR 5 — Notes/Devotion UX and accessibility (P2)
- Parallel direct access or Journal surface, unified dynamic empty states, create/search/filters, explicit completion/draft, range selection, source tags.
- Dark and Paper contrast/accessibility, touch targets, screen reader and keyboard focus, responsive layouts.
- No regression to existing verse tools, home, search, maps, tabs, library or exegesis due to monolithic HTML.

### PR 6 — Release gate and device matrix
- CI with deterministic fixtures and test assertions. Playwright Desktop Chromium + WebKit mobile viewport; physical iPhone Safari installed PWA and Android Chrome; keyboard, VoiceOver/TalkBack; permission denial, private mode, offline, storage and SW updates.
- Record baseline browser/device timings and test artifacts. Build pass alone is not security proof. Post-release smoke after deploy; ensure version/hash and app-cache behavior current.

## 12. Release acceptance criteria

1. P0 zero open: no lost write or deleted note resurrection, no active attachment code capability.
2. P1 zero open for save, destructive actions, media switch, invalid restoration, data migration, scalability. Confirmed save semantics for all journal records. Recovery survives app exit and reload.
3. Real file-backed round trip with byte-equivalent supported attachments, record type, IDs, links, dates, tags and body/HTML preservation. No overwrite without explicit policy.
4. Correct offline creation/edit/search/open/restore in a warmed installed PWA; graceful fresh-install data unavailable errors. Test quota and blocked persistence without false success.
5. Standard mobile touch, keyboard/VoiceOver/TalkBack, documented contrast and text resize; all controls accessible and context clear.
6. 10k notes and 10k devotions fixture reachable via filtering; no silent pagination cap, acceptable p95 targets on midrange device and no major memory pressure.
7. Pass prior features (read, marks, search, library, study tools, tabs, notes linking, exegesis) and verify current production hash after deploy.
8. Alpha policy: backup early/often; label alpha data reliability limitations, do not request sensitive prayer/journal content from testers until risks fixed.

## 13. Appendix: raw source stress measurements

| Test | Status | Result |
|---|---|---|
| STRESS-100-all | MEASURED | 2.2ms, {"groups":1,"shown":100,"more":"Show more notes (0 more)"} |
| STRESS-100-book | MEASURED | 0.4ms, {"groups":1,"shown":100,"more":"Show more notes (0 more)"} |
| STRESS-100-tags | MEASURED | 1.6ms, {"groups":2,"shown":100,"more":"Show more notes (100 more)"} |
| STRESS-1000-all | MEASURED | 5.2ms, {"groups":1,"shown":100,"more":"Show more notes (900 more)"} |
| STRESS-1000-book | MEASURED | 3.6ms, {"groups":1,"shown":100,"more":"Show more notes (900 more)"} |
| STRESS-1000-tags | MEASURED | 40.7ms, {"groups":2,"shown":100,"more":"Show more notes (1900 more)"} |
| STRESS-5000-all | MEASURED | 19ms, {"groups":1,"shown":100,"more":"Show more notes (4900 more)"} |
| STRESS-5000-book | MEASURED | 11.4ms, {"groups":1,"shown":100,"more":"Show more notes (4900 more)"} |
| STRESS-5000-tags | MEASURED | 723ms, {"groups":2,"shown":100,"more":"Show more notes (9900 more)"} |
| STRESS-10000-all | MEASURED | 36ms, {"groups":1,"shown":100,"more":"Show more notes (9900 more)"} |
| STRESS-10000-book | MEASURED | 13.5ms, {"groups":1,"shown":100,"more":"Show more notes (9900 more)"} |
| STRESS-10000-tags | MEASURED | 2384.8ms, {"groups":2,"shown":100,"more":"Show more notes (19900 more)"} |
| DEV-STRESS-100-dashboard | MEASURED | 33.2ms; rendered 3 of 100 |
| DEV-STRESS-100-history | MEASURED | 16.3ms; rendered 50 of 100 |
| DEV-STRESS-1000-dashboard | MEASURED | 5.4ms; rendered 3 of 1000 |
| DEV-STRESS-1000-history | MEASURED | 18.6ms; rendered 50 of 1000 |
| DEV-STRESS-5000-dashboard | MEASURED | 14.3ms; rendered 3 of 5000 |
| DEV-STRESS-5000-history | MEASURED | 17.9ms; rendered 50 of 5000 |
| DEV-STRESS-10000-dashboard | MEASURED | 18.9ms; rendered 3 of 10000 |
| DEV-STRESS-10000-history | MEASURED | 31.2ms; rendered 50 of 10000 |

## 14. Tracking and closure

- [ ] PR 1 — Data integrity and recovery (N-01–N-09)
- [ ] PR 2 — Safe content, media lifecycle and privacy (S-01–S-02, S-04, S-09, N-06, E-07)
- [ ] PR 3 — Backup/import and migration (S-03, S-05–S-08)
- [ ] PR 4 — Scale and retrieval (N-11–N-12, E-02)
- [ ] PR 5 — Journal navigation, notes, devotions, editor UX and accessibility (remaining N/D/E/A/U findings, including D-04)
- [ ] PR 6 — Automated full regression and physical-device release gate

For each remediation PR, reference the finding IDs, attach the relevant regression results, record tested commit/browser/device, and mark closed only after verified behavior. Maintain the private security evidence separately until mitigations are verified. Audit results are not implementation, certification, or deployment approval.
