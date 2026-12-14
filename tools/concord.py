# Builds assets/concord.json: every verse each Strong's number occurs in (Hebrew/Aramaic OT, Greek NT), with its English rendering there.
import json, os, gzip, collections, re
D = '/home/claude/proto/assets/orig'
counts = json.load(open('/home/claude/proto/assets/counts.json')) if os.path.exists('/home/claude/proto/assets/counts.json') else None
occ = collections.defaultdict(list)   # id -> [(b,c,v,gloss)]
for b in range(66):
    j = json.load(open(f'{D}/b{b}.json'))
    for ci, ch in enumerate(j['c']):
        for vi, vs in enumerate(ch):
            if not vs: continue
            seen = {}
            for w in vs:
                sid = w[3] if len(w) > 3 else None
                if not sid: continue
                for s in re.findall(r'[GH]\d+', sid):
                    g = re.sub(r'[<>\[\]]', '', (w[2] or '')).strip()
                    if s in seen: continue
                    seen[s] = 1; occ[s].append((b, ci + 1, vi + 1, g))
# verse ordinal: position in canonical order, from the orig data itself
order = {}; n = 0
for b in range(66):
    j = json.load(open(f'{D}/b{b}.json'))
    for ci, ch in enumerate(j['c']):
        for vi in range(len(ch)): order[(b, ci + 1, vi + 1)] = n; n += 1
LEAD = set('and the to in for of from with on by at as when that so then but or a an obj. obj from'.split())
TAIL = set('his her its your their our my them him me us you it obj. thy thee'.split())
def norm(g):
    w = g.lower().replace('[', '').replace(']', '').split()
    while len(w) > 1 and w[0] in LEAD: w = w[1:]
    while len(w) > 1 and w[-1] in TAIL: w = w[:-1]
    return ' '.join(w)
out = {}
for s, L in occ.items():
    L = [(b, c, v, norm(g)) for b, c, v, g in L]
    gc = collections.Counter(g for *_, g in L if g)
    gl = [g for g, _ in gc.most_common(30)]; gi = {g: k for k, g in enumerate(gl)}
    prev = 0; parts = []
    for b, c, v, g in L:
        o = order[(b, c, v)]; d = o - prev; prev = o
        k = gi.get(g, -1) if g else -1
        parts.append(format(d, 'x') + ('' if k == 0 else '.' + (format(k, 'x') if k >= 0 else '')))
    out[s] = [len(L), [[g, gc[g]] for g in gl], ','.join(parts)]
vlen = [[len(ch) for ch in json.load(open(f'{D}/b{b}.json'))['c']] for b in range(66)]
json.dump({'n': vlen, 'w': out}, open('/home/claude/proto/assets/concord.json', 'w'), ensure_ascii=False, separators=(',', ':'))
s = open('/home/claude/proto/assets/concord.json', 'rb').read(); print('ids', len(out), 'bytes', len(s), 'gz', len(gzip.compress(s)))
top = sorted(out.items(), key=lambda x: -x[1][0])[:8]; print([(k, v[0], v[1][:3]) for k, v in top])
print('G25', out['G25'][0], out['G25'][1][:6]); print('H2617', out.get('H2617', [0, []])[0], out.get('H2617', [0, []])[1][:6])
