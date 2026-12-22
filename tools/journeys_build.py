"""Builds data/map/atlas2.json: the Atlas maps plus journeys traced by the UBS Bible routes.
python3 tools/journeys_build.py <ubs-bible-routes/GeoJsonRoutes folder>   (from the repository root)
The UBS lines are stored in pieces, some backwards. They are joined as a network, then each step is the shortest way along those lines between its two places."""
import heapq, json, math, os, re, sys
from journeys_list import J, GROUPS, JOIN, NOTE
R = sys.argv[1]; F = json.load(open('data/fact.json'))['pl']; LOC = json.load(open('data/map/places.json')); BK = [b for b in json.load(open('tools/books.json'))]
def hav(a, b):
    p = math.pi / 180; s = math.sin((b[0]-a[0])*p/2)**2 + math.cos(a[0]*p)*math.cos(b[0]*p)*math.sin((b[1]-a[1])*p/2)**2; return 12742*math.asin(s**.5)
def lines(f):
    d = json.load(open(os.path.join(R, f))); fs = d['features'] if 'features' in d else [d]
    return [[(y, x) for x, y, *_ in q['geometry']['coordinates']] for q in fs if q and q.get('geometry') and q['geometry'].get('coordinates')]
FILES = sorted(os.listdir(R)); pool = {}
def getpool(keys):
    out = []
    for k in keys:
        m = [f for f in FILES if f.startswith(k)]; assert m, k
        for f in m[:1] if k != '199b' else m: out += lines(f)
    return out
def geo(i):
    p = F[i]; loc = LOC['loc'].get(str(i)); return (float(loc[0]), float(loc[1])) if loc and not p[5] else (float(p[5]), float(p[6]))
def place(t):
    if '@' in t: n, c = t.split('@'); return n, tuple(map(float, c.split(','))), None
    n, src = t.split('=') if '=' in t else (t.split('#')[0], t); nm, _, ix = src.partition('#')
    if ix: i = int(ix)
    else: i = next(i for i, p in enumerate(F) if p[0] == nm and (p[5] or str(i) in LOC['loc']))
    return n, geo(i), i
LAND = json.load(open('data/map/base3.json'))
def inside(poly, y, x):
    c = False
    for r in poly:
        j = len(r) - 1
        for i in range(len(r)):
            if (r[i][1] > y) != (r[j][1] > y) and x < (r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1]) + r[i][0]: c = not c
            j = i
    return c
BB = [(min(q[0] for q in p[0]), max(q[0] for q in p[0]), min(q[1] for q in p[0]), max(q[1] for q in p[0]), p) for p in LAND['land']]
def island(g): y, x = g; return y < 22.1 or any(a <= x <= b and c <= y <= d and inside(p, y, x) for a, b, c, d, p in BB)
def net(L, lim0=0):
    N = [q for l in L for q in l]; E = [[] for _ in N]; k = 0; ends = []; ln = []
    for li, l in enumerate(L):
        for i in range(len(l)):
            ln.append(li)
            if i: d = hav(l[i-1], l[i]); E[k].append((k-1, d)); E[k-1].append((k, d))
            if i in (0, len(l)-1): ends.append(k)
            k += 1
    tot = max(max(q[0] for q in N)-min(q[0] for q in N), max(q[1] for q in N)-min(q[1] for q in N))*111
    lim = lim0 or max(8, min(60, tot*.06))
    for a in ends:
        for b in range(len(N)):
            if ln[a] != ln[b]:
                d = hav(N[a], N[b])
                if d < lim: E[a].append((b, d*3+.1)); E[b].append((a, d*3+.1))
    return N, E
def way(N, E, a, b):
    near = lambda g: sorted((hav(g, q), i) for i, q in enumerate(N))[:1]
    s, t = near(a)[0], near(b)[0]; D = {s[1]: 0}; P = {}; Q = [(0, s[1])]
    while Q:
        d, u = heapq.heappop(Q)
        if u == t[1]: break
        if d > D[u]: continue
        for v, w in E[u]:
            if d + w < D.get(v, 1e9): D[v] = d + w; P[v] = u; heapq.heappush(Q, (d+w, v))
    if t[1] not in D: return None, s[0], t[0]
    o = [t[1]]
    while o[-1] != s[1]: o.append(P[o[-1]])
    return [N[i] for i in o[::-1]], s[0], t[0]
def simp(l, e):
    if len(l) < 3: return l
    a, b = l[0], l[-1]; dx, dy = b[0]-a[0], b[1]-a[1]; n = math.hypot(dx, dy); m = k = 0
    for i in range(1, len(l)-1):
        d = abs(dy*(l[i][0]-a[0])-dx*(l[i][1]-a[1]))/n if n > 1e-8 else math.dist(l[i], a)
        if d > m: m, k = d, i
    return simp(l[:k+1], e)[:-1] + simp(l[k:], e) if m > e else [a, b]
def parts(p, sea):   # cut a step into land and sea pieces; short hops over water stay on land
    if sea: return [['sea', p]]
    q = [p[0]]
    for a, b in zip(p, p[1:]):
        n = max(1, int(hav(a, b)//4)); q += [(a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n) for i in range(1, n+1)]
    on = [island(((a[0]+b[0])/2, (a[1]+b[1])/2)) for a, b in zip(q, q[1:])]; seg = []
    for i, v in enumerate(on):
        if seg and seg[-1][0] == v: seg[-1][1].append(q[i+1])
        else: seg.append([v, [q[i], q[i+1]]])
    ln = lambda l: sum(hav(a, b) for a, b in zip(l, l[1:]))
    seaT = sum(ln(l) for v, l in seg if not v); 
    if seaT < 25: return [['land', p]]
    for lim, kind in ((18, False), (12, True)):   # drop short bits of the other kind
        o = []
        for v, l in seg:
            w = (not v) if v == kind and ln(l) < lim and len(seg) > 1 else v
            if o and o[-1][0] == w: o[-1][1] += l[1:]
            else: o.append([w, list(l)])
        seg = o
    return [['land' if v else 'sea', l] for v, l in seg]
def ref(r):
    m = re.match(r'((?:\d )?[A-Z][a-z]+) (\d+):(\d+)', r); return [BK.index(m[1]), int(m[2]), int(m[3])]
def chs(r):
    b, c, _ = ref(r); m = re.search(r'– (\d+):', r); return b, c, int(m[1]) if m else c
def main():
    A = json.load(open('tools/atlas_base.json')); out = []; bad = 0
    for id, g, t, y, src, start, steps in J:
        N, E = net(getpool(src), JOIN.get(id, 0)); cur = place(start); S = []; ch = set(); acc = None; sec = next(x[2] for x in GROUPS if x[0] == g)
        for st in steps:
            via = st[0][0] == '~'; b = place(st[0].lstrip('~')); fr = acc[-1] if acc else cur[1]
            p, d0, d1 = way(N, E, fr, b[1])
            if p is None: print('!! NO WAY', id, st[0]); bad += 1; p = [fr, b[1]]
            if max(d0, d1) > 12: print('   far', id, cur[0], '>', b[0], round(d0), round(d1))
            p = [fr] + p + [b[1]]; acc = (acc[:-1] if acc else []) + p
            if via: continue
            p = [q for i, q in enumerate(acc) if not i or q != acc[i-1]]; acc = None
            ext = max(max(q[0] for q in p)-min(q[0] for q in p), max(q[1] for q in p)-min(q[1] for q in p))
            km = sum(hav(a, b) for a, b in zip(p, p[1:])); P = parts(p, id == 'storm'); sk = sum(hav(a, b) for k, l in P for a, b in zip(l, l[1:]) if k == 'sea')
            r = st[1]; v = ref(st[2] if len(st) > 2 else r); bk, c0, c1 = chs(r); ch |= {(bk, c) for c in range(c0, c1+1)}
            S.append({'a': cur[0], 'b': b[0], 'k': b[2], 'g': [round(x, 4) for x in b[1]], 'r': r, 'v': v, 'km': round(km, 1), 'w': 's' if sk > km*.85 else 'l' if sk < km*.1 else 'm', 'p': [[k, [[round(x, 3 if ext > .3 else 4) for x in q] for q in simp(l, max(.0008, ext/260))]] for k, l in P]})
            cur = b
        s0 = place(start); r0, r1 = steps[0][1] or steps[1][1], steps[-1][1]; b0, c0, v0 = ref(r0); b1, c1, _ = ref(r1); tail = re.sub(r'^.*?(\d+:)?(\d+)$', r'\2', r1); m1 = re.findall(r'(\d+):(\d+)', r1)[-1]; endc = int(m1[0]); endv = int(re.search(r'(\d+)$', r1)[1])
        full = f'{BK[b0]} {c0}:{v0}' + ('' if (c0, v0) == (endc, endv) else f'–{endv}' if endc == c0 else f' – {endc}:{endv}')
        if id == 'babylon': full = '2 Kings 25'
        o = {'id': id if id in ('paul1', 'paul2', 'paul3', 'rome') else 'j-' + id, 't': t, 'r': full, 'y': y, 's': sec, 'e': 'ot' if sec == 'ot' else 'nt', 'j': g, 'a': s0[0], 'k': s0[2], 'g': [round(x, 4) for x in s0[1]], 'ch': sorted(map(list, ch)), 'steps': S, **({'note': NOTE[id]} if id in NOTE else {})}
        out.append(o); print(o['id'], '|', full, '|', ' > '.join([s0[0]] + [f"{x['b']} {x['km']:.0f}{x['w']}" for x in S]))
    by = {o['id']: o for o in out}
    A['maps'] = [m for m in A['maps']]
    A['jg'] = [list(g) for g in GROUPS]; A['jy'] = out
    A['jsrc'] = 'Bible Routes, Dr. Leen Ritmeyer, © United Bible Societies 2023, CC BY-SA 4.0; put in order and joined to Verbo’s places.'
    # maps whose hand-drawn lines are replaced by the traced ones
    use = {'abraham': [('land', None, ['ur', 'canaan']), ('back', None, ['egypt', 'gerar', 'moriah'])], 'jacob': [('land', 'Jacob goes to Haran', ['jacob1']), ('back', 'Jacob comes home', ['jacob2']), ('alt', 'Joseph', ['joseph'])],
           'exodus': [('land', 'Southern route (traditional)', ['sinai', 'kadesh', 'moab', 'crossing'])], 'empires': [('alt', 'Israel taken to Assyria, 722 BC', ['assyria']), ('land', 'Judah taken to Babylon, 586 BC', ['babylon'])],
           'return': [('land', 'The way home', ['ezra'])], 'church': [('land', 'Philip', ['philip']), ('alt', 'Saul', ['damascus']), ('back', 'Peter', ['peter'])]}
    for m in A['maps']:
        if m['id'] in use:
            keep = [l for l in m['lines'] if m['id'] == 'exodus' and l['k'] == 'alt']
            m['lines'] = [{'k': k, **({'n': n} if n else {}), 'p': p[1]} for k, n, js in use[m['id']] for j in js for s in by['j-'+j]['steps'][: 1 if (m['id'], j) == ('church', 'damascus') else 99] for p in s['p']] + keep
        rel = [o['id'] for o in out if o['id'] != m['id'] and any(o['s'] == m['s'] and c[0] == r[0] and r[1] <= c[1] <= r[2] for c in o['ch'] for r in m.get('ch', []))]
        if rel and not m.get('plan') and m['id'] not in ('israel_nt',): m['jn'] = rel
    A['maps'] = [m for m in A['maps'] if m['id'] not in ('paul1', 'paul2', 'paul3', 'rome')]
    json.dump(A, open('data/map/atlas2.json', 'w'), ensure_ascii=False, separators=(',', ':')); print(len(out), 'journeys', sum(len(o['steps']) for o in out), 'steps', os.path.getsize('data/map/atlas2.json')//1024, 'KB', 'bad', bad)
if __name__ == '__main__': main()
