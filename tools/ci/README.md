# Verbo v3 release checks

The **Verbo v3 validation / v3 release checks** GitHub Actions check runs on PRs
targeting `v3` and on updates to that branch. Run it locally with Node 22 and
Python 3.12:

```sh
python tools/ci/validate.py
python -m pip install -r tools/ci/requirements.txt
python -m playwright install --with-deps chromium
python tools/ci/smoke.py
```

The gate tests the release version and notes, syntax, PWA scope, shell assets,
core data, Home/reader and Devotion navigation, theme contrast, mobile/desktop
layout, 44px controls, saved preferences, reading-plan persistence, storage
failures and an actual service-worker-backed offline chapter. The browser is
Chromium, not native iOS/Android; human UI review and device checks remain
necessary. Intentional UI changes should update the applicable assertions.

The Pages workflow lives on `main`; it should publish only after successful
**push** validation on `v3` (not PR or manual CI runs), or an existing main
push/manual publish. It validates the exact v3 release again before deploying,
checks that it is still the current v3 head and compares the production HTML
and service-worker hashes afterward. Do not publish failed or stale releases.

Repository owner: select **Settings → Branches → Add branch protection rule**
for `v3`. Require a pull request before merging, require the **v3 release
checks** status check after its first run, and require branches to be up to
date before merging. Do not permit force pushes or deletion. Configure approval
requirements according to available reviewers (owners cannot approve their own
PRs). Until branch protection is configured, a failed PR check is visible and
the deployment gate blocks publication, but GitHub may still allow merging.
