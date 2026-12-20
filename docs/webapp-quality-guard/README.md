# Web App Quality Guard — v3 proposal

**Status:** documentation/design proposal; no gate, test, workflow, scanner or hook has been installed or activated.  
**Target:** Verbo `v3`, static local-first PWA.  
**Baseline for planning:** [85f8f255](https://github.com/iampjgb/verbo/commit/85f8f2555ff7f78e87c9926eaefd9f6679aa3bb0), version 99, 20 December 2026 (PHT). Reconcile the actual branch head at implementation time.  
**Related:** [PR #133 — comprehensive v3 audit](https://github.com/iampjgb/verbo/pull/133) is the findings register and remediation proposal. [#44](https://github.com/iampjgb/verbo/issues/44) and #45–#62 retain their own acceptance scopes; v3 results must not automatically satisfy them. This framework complements, not replaces, the audit and the current [project preservation rules](../../CLAUDE.md).

## Purpose and boundaries

Provide an evidence-driven, reusable release-quality process for web apps. For Verbo, protect reading/study workflows and locally stored user materials first, then verify usability, accessibility, reliability, security and deployment. Treat a keyword match as an investigation lead, not conclusive compliance or vulnerability. A green build, a documentation merge, or a successful publication alone is not proof of acceptance.

- Preserve the five bottom destinations (Home, Read, Library, Search, Devotion), tabs square in each header, all existing working functionality and owner design constraints in CLAUDE.md.
- Never test against personal notes, licensed private files or real production storage; use disposable browser profiles, compliant synthetic or authorized fixtures and a separate local/preview origin. No blanket reset, destructive migration, production load tests, force-push or issue closure.
- No production change, third-party installation, credential request, release dispatch or active security probe is authorized by this documentation. Obtain appropriate authorization and review for any later scan/deployment. No automated fixes on scanner findings.
- For a future authenticated/backend app add service-side authorization and API checks; do not invent authentication for the current local-first static app.
- No legal compliance or accessibility certification implied. Undertake actual obligations and manual assessments when applicable.

## Documents

- [Acceptance matrix](acceptance-matrix.md): reusable module checks and specific Verbo page/subpage regression requirements.
- [Release evidence template](release-evidence-template.md): copy for every scoped PR and production verification.
- PR #133: link finding IDs (UI-xx, NUI-xx, SEC-xx) rather than creating duplicate work items. Confirm any still-active issue and latest human edits.

## Quality modules and responsibilities

| ID | Module | Minimum evidence / proposed method |
|---|---|---|
| Q01 | UI/UX | Screenshots and interaction tests across widths, light/dark, all affected subpages, consistency and actual success/error states |
| Q02 | Accessibility | WCAG 2.2 AA target; axe-core plus keyboard, focus, reflow, contrast, screen reader and real-device review; record unmet checks |
| Q03 | Functional | Playwright browser tests of actual user actions; unit/integration fixtures for pure logic, persistence and data boundaries |
| Q04 | Regression | Baseline must-still-work inventory from CLAUDE.md; tests for prior defects, exact head, reviewed changes only |
| Q05 | Security | Applicable OWASP ASVS 5.0 controls; source/DOM sink review, dependency and secret scanning, isolated malicious-document fixtures, passive checks on authorized test host |
| Q06 | Auth/authorization | Inventory identity/data boundaries; if absent, N/A with reason and source evidence; if present, test roles/session/ownership and server enforcement with test accounts |
| Q07 | Privacy | Inventory storage, network destinations, data categories, retention, consent where applicable, export and explicit selective deletion; redact artifacts |
| Q08 | Data integrity | Real disposable localStorage/IndexedDB/Cache Storage upgrade, transaction, quota, conflict and failure fixtures with semantic and byte inventory parity |
| Q09 | Performance | Lighthouse diagnostics and browser traces, cold/warm startup, reading, search, import, device/memory/latency budgets |
| Q10 | PWA | Manifest/install, scope, cache completeness, typed responses, offline availability, update and old/new client behavior |
| Q11 | Stress | Bounded local workload: data volume, large files, long sessions, concurrent tabs, cancellation, cleanup and resource limits |
| Q12 | Edge/rate limits | Invalid inputs, missing/partial responses, interruption, scripted 404/429/5xx, backoff and Retry-After using mocks; no live request flood |
| Q13 | Backup/rollback | Complete export, safe restore, conflict handling and verified rollback drill with disposable data and schema compatibility |
| Q14 | Release | Exact head reviewed, relevant checks passing, actual Pages deployment checkout and deploy job, then live targeted non-destructive acceptance |

The requested debugging, smoke, stress, security/auth, edge/rate-limit and backup/rollback workstreams are explicit in this matrix. UI and non-UI findings are separate but may share evidence. No test framework choice is final before inspecting existing tools and minimal installation risk.

## Severity and status semantics

- **P0 / critical:** credible data loss/corruption, false-success storage/restore, unavailable critical reading or recovery flow, critical security exposure, or unsafe release/rollback. Fail or required untested = do not release. For Verbo, preserve existing originals and full disposable upgrade inventory; do not rely on a mocked-only migration.
- **P1 / high:** major functionality or accessibility regression, incorrect data or navigation, high security risk, significantly broken offline behavior. Block release if core/changed scope or required gate fails or remains unknown; otherwise owner-reviewed disposition must document a bounded impact, workaround and next PR.
- **P2 / normal:** noncritical usability/performance polish. Track and prioritize; deferral must not conceal an actual P0/P1.
- **P3 / low:** optional enhancement, no acceptance impact.

Each test result is **PASS**, **FAIL**, **NOT TESTED**, **BLOCKED**, or **N/A** (explain why and reviewer confirms applicability). Flaky, skipped or timed-out tests are not PASS. Distinguish baseline-known vs introduced regression. A required gate cannot be waived with a false-positive label or a missing tool. Keep test result separate from delivery status: open, in progress (linked PR), merged awaiting publication, deployed awaiting verification, verified complete, blocked/regressed. No issue state changes unless separately authorized.

## Proposed test architecture (future PRs)

Static baseline is `index.html`, `support.js`, `sw.js`, `manifest.webmanifest`, data and existing build scripts. Current project uses a direct static host; do not replace runtime or introduce a bundler for QA. Preserve all `CLAUDE.md` regression requirements and `NOTES-STEP1.md`; run applicable existing quick checks and content integrity checks (e.g., BSB verse checks with local licensed/public source fixtures). Quick checks are supplemental.

```text
tests/
  fixtures/          # generated, licensed, disposable inputs (no personal files)
  unit/              # parsers, normalizers, storage/validation logic
  integration/       # real browser DB, export/restore, cache, migrations
  e2e/               # critical journeys, per-page, history, cross-browser
  accessibility/     # automated plus manual checklist
  performance/       # bounded budgets, local stress and fault replay
  reports/           # generated, redacted artifacts (do not commit raw private data)
```

Use Playwright against an isolated static-server origin in Chromium, Firefox and WebKit, including proper service-worker tests (browser network mocking alone may miss service-worker requests). A lightweight unit runner such as Node's built-in test runner or Vitest may complement it; prefer the simplest verified fit. Use axe-core and Lighthouse as signals, not proof of conformance. Evaluate CodeQL/OSV-Scanner only for actual supported code/dependencies; OWASP ZAP passive assessment only in an authorized isolated environment. Pin and review dev tools and Actions to vetted versions/immutable SHAs, least permissions, no secrets or privileged PR-target execution for untrusted code. Keep fixture license inventory; avoid adding unlicensed translations or copyrighted books. Keep external services stubbed unless explicitly testing bounded authorized requests.

### App Store Compliance adaptation

Reference [mjmirza/app-store-compliance v2.5.7](https://github.com/mjmirza/app-store-compliance/tree/v2.5.7) and its [web privacy rules](https://github.com/mjmirza/app-store-compliance/blob/v2.5.7/agent-os/hooks/app-store-compliance-guard.sh#L8429-L8461) and [scan limitations](https://github.com/mjmirza/app-store-compliance/blob/v2.5.7/docs/WHAT-THE-SCAN-PROVES.md). Independently implement and document useful concepts: readable rule IDs, severity, applicability, pinned rule sources, evidence, explicit incomplete status and gate output. Do not install upstream hooks or reproduce its implementation in this proposal.

- Adapt six keyword categories (personal data processing, cookies, localStorage, sessionStorage, IndexedDB, analytics) into evidence requirements. Determine actual data flow and risk before recommending controls.
- A localStorage preference is not automatically a vulnerability; a cookie consent banner is not automatically required just because the scanner found a cookie; consent is not the sole possible lawful basis. Avoid changes made merely to satisfy regex. The `.pgtag` class can match a naive `gtag` pattern without being analytics; record this with exact source context and rule ID as a reviewed false positive, not a blanket suppression.
- Verify imported document sanitation, untrusted content handling, network destinations, data sensitivity, retention and explicit export/deletion, not just storage keyword presence. Never automatically purge a local library on logout or upgrade. Do not claim encryption protects against script execution unless the threat model and key management actually support it.
- Native App Store/Play Store rules and native accessibility scanners do not cover ordinary browser DOM/PWA behavior; mark N/A unless a native wrapper is later added. Build a separate platform profile if that happens.

## Gate and reporting workflow (proposed, not enforced today)

Current inspected [Publish site workflow](https://github.com/iampjgb/verbo/blob/main/.github/workflows/pages.yml) lives on main, runs on main pushes (docs-only main pushes ignored) or manual dispatch, checks out v3 into the combined Pages artifact, and has extensive v2-specific gates. Those are not v3 acceptance tests. A docs branch/PR is not a production trigger under that workflow. A later publication after merge may copy these v3 Markdown files to the public site; they deliberately contain no private materials. If excluding review docs or future fixtures/reports from Pages is desired, do so with a separate reviewed workflow change before adding sensitive artifacts; never store real user data in repository artifacts.

1. **Reconcile:** inspect current v3 and relevant open/merged PRs; link audit ID, changed surfaces, acceptance and test plan. Start from latest head, dedicated branch, preserve other work, no force-push.
2. **Static/debug gate:** inspect actual diffs, syntax, build/content integrity, dependency/security, privacy and licensing. Confirm readable source and shipped artifacts agree. No unrelated changes.
3. **Pre-merge gate:** run required unit/integration/e2e matrix on isolated exact candidate SHA, all applicable failure/recovery cases, UI and accessibility, measure affected performance. Collect evidence and independent review; fail closed on required missing evidence. Existing P0 blockers in the release scope must be resolved before declaring release-ready. Documentation/test-only PRs can be reviewed separately without claiming production readiness; do not merge/deploy if the normal workflow would publish known unsafe application changes.
4. **Review and normal publish:** require passing reviewed change, compatible migration and tested rollback plan. Owner configures required checks in a later reviewed PR, never bypass protection. Do not dispatch or change workflows during monitoring/docs work.
5. **Deployment proof:** identify the real production Pages workflow and inspect successful deploy job and exact checkout SHA (or prove tested feature commit ancestry and test the actual deployed head). Verify URL and running service-worker/app version; a dispatch/build/merge alone is not deployed.
6. **Production smoke:** live, nondestructive targeted acceptance in clean disposable session where possible; mark what cannot safely be tested. Record UTC and PHT timestamps, browser/viewport/edition/version, artifact links, risk and next priority. If actual real-device or gate evidence is absent leave unverified. A post-deploy failure triggers incident/rollback review, not silent acceptance.
7. **Report:** link PR, CI job(s), test results and production workflow; update master checkboxes only with their own verified criteria. No duplicate comments/no notifications for no meaningful change; preserve human edits and never auto-close issues. No schedule/automation activation here.

Future CI profiles: fast required candidate checks, targeted affected matrix, broader isolated regression/nightly and manual owner-approved release gates. Stress, recovery and security suites must never target production. Set check names, job permissions, artifact retention/redaction, timeouts and applicability only after assessing actual workflow triggers and branch rules. Run a report-only pilot first; mandatory enforcement requires a reviewed pull request and actual branch configuration. Do not claim CI is wired by merging docs.

## Implementation roadmap, separate safe slices

| Phase | Scope and exit evidence | Priority |
|---|---|---|
| 1 | This docs-only proposal and reconcile with #133; review policy and matrix | P0 |
| 2 | Isolated baseline harness, smoke and seeded **synthetic** fixtures, reproducible failing tests for NUI-01–06, 10, 24; redacted baseline report | P0 |
| 3 | Data integrity: atomic import/save, preserve originals, backup export/restore validation, conflict-safe remap, migration, offline truth. One scoped fix/test PR per safe slice; prove real browser persistence and recovery | P0 |
| 4 | Critical history, exact anchors, refs, retry and concurrent state; all five pages and existing features smoke/regression | P0/P1 |
| 5 | Shared adaptive reader and book library per owner direction, accessible responsive UI; EPUB first, faithful PDF fallback; other #133 scope in dependency order | P1 |
| 6 | Security/privacy, full accessibility and stress/offline matrices; earlier critical fixes not deferred; threat model, device budgets, bounded test runs | P0/P1 |
| 7 | Backup/rollback full drills on old/new builds, testable safe release; actual CI report-only then enforcement after review, live acceptance and evidence | P1 |
| 8 | Extract reusable rules and templates into an independent Web App Quality Guard skill/profile for other apps; accounting-specific accuracy/auth/data boundaries separate from Verbo | P2 |

**First implementation target:** use the observed #133 P0 failures as regression tests, not as assumptions about a new head. Validate local library/file save failure, incomplete export/false restore success and ID conflict without overwriting existing fixtures; verify offline counts against actual cache. No fixes or tests are performed by this proposal.

## References

- [OWASP ASVS 5.0](https://asvs.owasp.org/) — applicable technical security requirements.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — accessibility target; manual conformance evaluation still needed.
- [Playwright documentation](https://playwright.dev/docs/intro), [axe-core](https://github.com/dequelabs/axe-core), [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) — candidate tools, not currently installed.
- [Audit PR #133](https://github.com/iampjgb/verbo/pull/133) — snapshot findings, evidence and explicitly untested limitations.
