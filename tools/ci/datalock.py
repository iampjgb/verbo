#!/usr/bin/env python3
"""Phones keep a data file for good once they have it, so a data file must never change under the same name.
datalock.json holds a fingerprint of every text data file. Check: python3 tools/ci/datalock.py   Add new files: python3 tools/ci/datalock.py --update
To change a file's content, give it a new name (triv-facts2.json), or raise DATA_V in sw.js, add the file to CHANGED there, and run --update: only files CHANGED covers are accepted."""
import hashlib, json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]; LOCK = ROOT / 'tools/ci/datalock.json'

def run(update=False):
    sw = (ROOT / 'sw.js').read_text(encoding='utf-8'); ver = int(re.search(r'const DATA_V = (\d+)', sw)[1]); rx = re.compile(re.search(r'const CHANGED = /(.*)/;', sw)[1].replace('\\/', '/'))
    now = {str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest()[:12] for p in sorted((ROOT / 'data').rglob('*')) if p.suffix in ('.json', '.gz', '.epub', '.mjs')}
    old = json.loads(LOCK.read_text()) if LOCK.exists() else {'v': ver, 'f': {}}
    diff = [f for f, h in now.items() if f in old['f'] and old['f'][f] != h]
    bad = [f for f in diff if not (ver > old['v'] and rx.search('/' + f))]
    if bad: raise SystemExit('Data changed under the same name, so phones would keep the old copy. Rename, or raise DATA_V and list in CHANGED: ' + ', '.join(bad[:10]))
    if update: LOCK.write_text(json.dumps({'v': ver, 'f': now}, separators=(',', ':')).replace('","data', '",\n"data') + '\n')
    elif diff or set(now) - set(old['f']): raise SystemExit('New data files are not in datalock.json. Run: python3 tools/ci/datalock.py --update')
    return len(now)

if __name__ == '__main__': print(run('--update' in sys.argv), 'data files checked')
