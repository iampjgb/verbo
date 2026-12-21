# Release evidence — template

Copy and complete for a scoped PR, candidate assessment or deployed release. **All default statuses NOT TESTED; this blank template is not evidence.** Do not include real user notes, imported material, identifying details, tokens or raw storage dumps. Redact attachments and restrict test artifacts; retain sufficient diagnostic evidence using artificial fixture identifiers.

## Scope and reconciliation

- Date/time (PHT / UTC):
- Repository / branch / base SHA:
- Candidate SHA / exact tested ref:
- Linked PR(s), issue(s), #133 finding IDs (and #44 scopes if applicable):
- Changed surfaces / unchanged critical workflows:
- Concurrent work checked / reviewer:
- Test origin / baseline build and schema / fixture version & license:
- Applicable acceptance IDs and release gates / documented N/A rationales:
- Data risk, safe rollback path and limitations:
- Evidence location(s), redaction/retention:

## Findings register

| Finding ID | UI or non-UI | Page / subpage / system | Severity | Observation vs proposed | Expected / actual | Evidence / affected SHA | Owner or linked PR | Delivery status |
|---|---|---|---|---|---|---|---|---|
| | | | P0/P1/P2/P3 | live/fixture/source/proposed | | | | open |

Use one ID per root issue; link related UI/non-UI manifestations rather than inflate counts. Record regressions separately from existing failures; don't claim an untested proposed enhancement is an observed defect.

## Test ledger

| Test ID / gate | Exact tested SHA | Environment / browser / viewport / device / edition | Steps / expected result | Actual result / artifact link | Result | Limit / next action |
|---|---|---|---|---|---|---|
| | | | | | NOT TESTED | |

Result values: PASS / FAIL / NOT TESTED / BLOCKED / N/A (reason, reviewer). No flaky retry counted as proof; disclose skipped/failed runs and repeatability.

## Data protection checklist

| Inventory | Pre-upgrade / pre-restore count + digest or semantic snapshot | Post-operation count + digest or semantic snapshot | Expected transformation / difference | Result |
|---|---|---|---|---|
| Notes, templates, devotions | | | | NOT TESTED |
| Marks, bookmarks, tags, reading positions, tabs | | | | NOT TESTED |
| Local editions and preloaded edition inventory | | | | NOT TESTED |
| Original files, normalized works, metadata and references | | | | NOT TESTED |
| Media, attachments, drawings and research | | | | NOT TESTED |
| Settings, plan progress, cache inventory | | | | NOT TESTED |

- Disposable browser storage/profile confirmed:
- Fault tests D01–D10 and actual result links:
- Backup export manifest/digest, restore validation/conflict policy:
- Tested previous rollback SHA, schema compatibility and recovery time:
- Uncovered data categories/real device limits:
- No production storage reset or real-user fixture used:

## Gate summary (required applicability and evidence)

| Gate | Status | Evidence / reason / approver |
|---|---|---|
| R01 scope and integrity | NOT TESTED | |
| R02 P0 and persistence | NOT TESTED | |
| R03 functional and regression | NOT TESTED | |
| R04 UI/UX and accessibility | NOT TESTED | |
| R05 security/privacy/auth | NOT TESTED | |
| R06 stress/performance/edge | NOT TESTED | |
| R07 offline/backup/rollback | NOT TESTED | |
| R08 exact-head CI + independent review | NOT TESTED | |
| R09 actual Pages deployment | NOT TESTED | |
| R10 live acceptance | NOT TESTED | |

**Pre-release disposition:** NOT READY / READY FOR REVIEWED RELEASE (only when applicable R01–R08 satisfied). A docs-only PR is NOT a production certification. Never treat absence of failures as evidence of a passing test.

## CI and production publication proof (after actual workflow)

- PR candidate exact head:
- CI run/job links and conclusions:
- Independent review and scope:
- Merge commit (if merged):
- Publish trigger run (if applicable; not proof of deployment):
- Actual production Pages workflow run and deploy job:
- Checkout SHA from job (if descendant, prove ancestry and reconcile/test actual deployed head):
- Deployed URL / running version / time PHT:
- Live acceptance IDs and device/viewport/translation evidence:
- Required untested items:
- Status: open / in progress / merged awaiting publication / deployed awaiting verification / verified complete / blocked/regressed.

## Concise status update format (only meaningful changes)

**YYYY-MM-DD HH:mm PHT — Verbo quality guard / v3**  
Changes: linked issues/PRs, commit and changed test outcomes.  
Counts: open __; in progress __; merged awaiting publication __; deployed awaiting verification __; verified complete __; blocked/regressed __ (define scope; avoid double counting).  
Evidence: candidate SHA, CI link, actual production deploy job + checkout SHA when available, tests with environment and limitations.  
Blockers/risks: P0 first, new failures and user-data risks; unresolved owner decisions; untested requirements.  
Next priority: concrete safe PR/test step.

Only mark master checkboxes on actual verified acceptance evidence; preserve human edits. No automatic closure/reopening. If unchanged, no duplicative tracker comment/notification. A missing connector or workflow access is blocked evidence, not inferred deployment.
