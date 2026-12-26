#!/usr/bin/env python3
"""Key verses on a person page must be about that person. Each one exists, and names them (it is in their own verse list in data/prof.json)
or was read and accepted in tools/people_keys.json. Easton cites verses about other people, towns, measures and laws too, so its lists can't be used unread."""
import json, re
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]; J = lambda p: json.loads((ROOT / p).read_text(encoding='utf-8'))

def run():
    html = (ROOT / 'index.html').read_text(encoding='utf-8'); M = J(re.search(r"dataGet\('(data/people\d+\.json)'\)", html)[1]); P = J('data/prof.json')['p']; own = J('data/fact.json')['p']; K = J('tools/people_keys.json'); BK = J('tools/books.json')
    assert M['k'] == K['fix'], 'tools/people_keys.json and the k part of the people data differ'
    at = [(b, c + 1, v + 1) for b, cs in enumerate(J('data/conc/vmap.json')) for c, n in enumerate(cs) for v in range(n)]; real = set(at); bad = []; n = 0
    for i, q in enumerate(P):
        q = q or {}; kv = M['k'].get(str(i)) or q.get('kv') or M['kv'].get(str(i)) or []; mine = set(); g = 0
        for d in q.get('v') or []: g += d; mine.add(at[g])
        mine = mine or {tuple(map(int, v.split('.'))) for v in own[i][3]}
        for r in kv[:6]:
            m = re.fullmatch(r'(.+) (\d+):(\d+)', r); v = (BK.index(m[1]), int(m[2]), int(m[3])); n += 1
            if v not in real or (v not in mine and r not in K['ok'].get(str(i), [])): bad.append(f'{own[i][0]} (fp{i}) {r}')
    assert not bad, 'Key verses nobody has read against the person. Read them, then correct or accept them in tools/people_keys.json: ' + ', '.join(bad[:10])
    return n

if __name__ == '__main__': print(run(), 'key verses checked')
