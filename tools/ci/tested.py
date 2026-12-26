"""Has GitHub already passed the full release checks on exactly these files? Prints run=true or run=false.

A pull request that passes leaves a marker named after its git tree: a fingerprint of every file. When it is merged and
the merged files have the same fingerprint, testing them again would tell nothing new. Any doubt at all means run=true:
other files, a direct push, a missing marker, another workflow, a fork, a run that did not succeed, or an API error."""
import json
import os
import subprocess
import sys
import time

WORKFLOW = '.github/workflows/v3-validation.yml'


def out(*cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout.strip()


def passed(repo, tree, head):
    marks = json.loads(out('gh', 'api', f'repos/{repo}/actions/artifacts?name=tested-{tree}&per_page=30'))['artifacts']
    for m in marks:
        w = m.get('workflow_run') or {}
        if m['expired'] or m['name'] != f'tested-{tree}' or w.get('head_sha') != head:
            continue
        for _ in range(5):  # the run closes a few seconds after its last job
            r = json.loads(out('gh', 'api', f"repos/{repo}/actions/runs/{w['id']}"))
            if r['status'] == 'completed':
                break
            time.sleep(6)
        if (r['conclusion'] == 'success' and r['event'] == 'pull_request' and r['path'].split('@')[0] == WORKFLOW
                and (r.get('head_repository') or {}).get('full_name') == repo and r['head_sha'] == head):
            return r['html_url']
    return None


def main():
    if os.environ.get('GITHUB_EVENT_NAME') != 'push':
        return True, 'not a merge'
    parents = out('git', 'rev-list', '--parents', '-n', '1', 'HEAD').split()[1:]
    if len(parents) != 2:
        return True, 'a direct push'
    url = passed(os.environ['GITHUB_REPOSITORY'], out('git', 'rev-parse', 'HEAD^{tree}'), parents[1])
    return (False, 'these exact files passed in ' + url) if url else (True, 'these files have not been tested yet')


if __name__ == '__main__':
    try:
        run, why = main()
    except Exception as e:
        run, why = True, 'could not find out: ' + str(e)[:200]
    print('Browser tests:', 'run,' if run else 'skipped,', why, file=sys.stderr)
    print('run=' + str(run).lower())
