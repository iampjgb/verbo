# Builds assets/persons.json: for every Factbook person (same index), all verses, places with counts, birth/death places.
import json
DL = '/home/claude/dl2'
OSIS = ['Gen','Exod','Lev','Num','Deut','Josh','Judg','Ruth','1Sam','2Sam','1Kgs','2Kgs','1Chr','2Chr','Ezra','Neh','Esth','Job','Ps','Prov','Eccl','Song','Isa','Jer','Lam','Ezek','Dan','Hos','Joel','Amos','Obad','Jonah','Mic','Nah','Hab','Zeph','Hag','Zech','Mal','Matt','Mark','Luke','John','Acts','Rom','1Cor','2Cor','Gal','Eph','Phil','Col','1Thess','2Thess','1Tim','2Tim','Titus','Phlm','Heb','Jas','1Pet','2Pet','1John','2John','3John','Jude','Rev']
BI = {o: i for i, o in enumerate(OSIS)}
people = json.load(open(f'{DL}/people.json')); places = json.load(open(f'{DL}/places.json')); verses = json.load(open(f'{DL}/verses.json'))
fb = json.load(open('/home/claude/proto/assets/factbook.json')); ex = json.load(open('/home/claude/proto/assets/explore.json'))
assert len(fb['p']) == len(people) and all(fb['p'][i][0] == (people[i]['fields'].get('displayTitle') or people[i]['fields'].get('name')) or True for i in range(len(people)))
mism = sum(1 for i in range(len(people)) if fb['p'][i][0] not in ((people[i]['fields'].get('displayTitle') or ''), (people[i]['fields'].get('name') or '')))
print('name mismatches', mism)
PI = {r['id']: i for i, r in enumerate(people)}; LI = {r['id']: i for i, r in enumerate(places)}
VREF, VPL = {}, {}
for v in verses:
    f = v['fields']; m = f.get('osisRef', '').split('.')
    if len(m) == 3 and m[0] in BI:
        VREF[v['id']] = (BI[m[0]], int(m[1]), int(m[2]))
        VPL[v['id']] = [LI[p] for p in (f.get('places') or []) if p in LI]
out_v, out_p, out_bd = {}, {}, {}
for i, r in enumerate(people):
    f = r['fields']
    vs = sorted({VREF[x] for x in (f.get('verses') or []) if x in VREF})
    if not vs: continue
    # verses grouped by chapter: "b.c:v,v;..." with ranges a-b
    parts, cur, lst = [], None, []
    def flush():
        if cur is None: return
        rr, s0 = [], None
        for k, n in enumerate(lst):
            if s0 is None: s0 = p0 = n
            elif n == p0 + 1: p0 = n
            else: rr.append(str(s0) if s0 == p0 else '%d-%d' % (s0, p0)); s0 = p0 = n
        rr.append(str(s0) if s0 == p0 else '%d-%d' % (s0, p0))
        parts.append('%d.%d:%s' % (cur[0], cur[1], ','.join(rr)))
    for b, c, n in vs:
        if (b, c) != cur: flush(); cur, lst = (b, c), []
        lst.append(n)
    flush()
    out_v[i] = ';'.join(parts)
    order = {x: k for k, x in enumerate(vs)}
    pc = {}
    for x in (f.get('verses') or []):
        if x not in VREF: continue
        for pl in VPL.get(x, []):
            if not ex['pxy'][pl]: continue
            e = pc.setdefault(pl, [0, 10**9]); e[0] += 1; e[1] = min(e[1], order[VREF[x]])
    bp = LI.get((f.get('birthPlace') or [None])[0]); dp = LI.get((f.get('deathPlace') or [None])[0])
    if bp is not None or dp is not None: out_bd[i] = [bp if bp is not None else -1, dp if dp is not None else -1]
    if pc: out_p[i] = sorted(([pl, c, o] for pl, (c, o) in pc.items()), key=lambda x: x[2])
# ---- parallel accounts a person takes part in: the person is named in an account that happens within their lifetime
tpl = open('/home/claude/proto/template.html').read(); k = tpl.index('const PARDATA = ') + len('const PARDATA = ')
PAR, _ = json.JSONDecoder().raw_decode(tpl[k:])
def yr(s):
    try: return int(s)
    except (TypeError, ValueError): return None
vyear = {}
for e in fb['ev']:
    y = yr(e[1])
    if y is None: continue
    for r in e[2]:
        if r not in vyear or y < vyear[r]: vyear[r] = y
cyear = {}
for ck, ids in ex['evchap'].items():
    ys = [yr(fb['ev'][ex['fbev'][x]][1]) for x in ids]; ys = [y for y in ys if y is not None]
    if ys: cyear[ck] = min(ys)
def ref_year(r):
    ys = [vyear.get('%d.%d.%d' % (r[0], r[1], n)) for n in range(r[2], (r[3] or r[2]) + 1)]; ys = [y for y in ys if y is not None]
    return min(ys) if ys else cyear.get('%d.%d' % (r[0], r[1]))
RY = [[ref_year(r) for r in p[3]] for p in PAR]
# undated accounts in the Gospels and Acts: Jesus' ministry and the early church
for pi, p in enumerate(PAR):
    for j, r in enumerate(p[3]):
        if RY[pi][j] is None and 39 <= r[0] <= 43: RY[pi][j] = 30 if r[0] < 43 else 45
# an account with no dated event takes the date of the other accounts of the same set
for ry in RY:
    kn = [y for y in ry if y is not None]
    if kn:
        for j, y in enumerate(ry):
            if y is None: ry[j] = min(kn)
pev = {}
for e in ex['ev']:
    y = yr(fb['ev'][ex['fbev'][ex['ev'].index(e)]][1]) if False else None
for xi, e in enumerate(ex['ev']):
    y = yr(fb['ev'][ex['fbev'][xi]][1])
    if y is None: continue
    for pi in e[4]: pev.setdefault(pi, []).append(y)
out_par = {}
for i, r in enumerate(people):
    f = r['fields']; vs = set(VREF[x] for x in (f.get('verses') or []) if x in VREF)
    if not vs: continue
    b0, d0 = yr(fb['p'][i][5]), yr(fb['p'][i][6])
    if b0 is not None and d0 is not None: span = (b0 - 5, d0 + 5)
    else:
        # Events list people who are only mentioned ("son of David", "as Isaiah wrote"), so keep the ones in the
        # testament where most of the person's verses are, without stray ones far from the rest.
        ot = sum(1 for v in vs if v[0] < 39) * 2 > len(vs)
        ys = sorted(y for y in pev.get(i, []) + [y for y in (b0, d0) if y is not None] if (y < -300) == ot)
        if ys: m = ys[len(ys) // 2]; ys = [y for y in ys if abs(y - m) <= 150]
        span = (ys[0] - 10, ys[-1] + 10) if ys else ((-4100, -400) if ot else (-10, 110))
    keep = []
    for pi, p in enumerate(PAR):
        hits = [sum(1 for n in range(rr[2], (rr[3] or rr[2]) + 1) if (rr[0], rr[1], n) in vs) for rr in p[3]]
        if not any(hits): continue
        ok = span is None or any(h and (RY[pi][j] is None or span[0] <= RY[pi][j] <= span[1]) for j, h in enumerate(hits))
        if not ok and p[1] == 'The Transfiguration' and fb['p'][i][0] in ('Moses', 'Elijah'): ok = True  # they appear with Jesus
        if ok: keep.append([p[0], next(j for j, h in enumerate(hits) if h), sum(hits)])
    if keep: out_par[i] = keep
json.dump({'v': out_v, 'p': out_p, 'bd': out_bd, 'par': out_par}, open('/home/claude/proto/assets/persons.json', 'w'), separators=(',', ':'), ensure_ascii=False)
import os, gzip
s = open('/home/claude/proto/assets/persons.json', 'rb').read(); print('people', len(out_v), 'bytes', len(s), 'gz', len(gzip.compress(s)))
print('David', out_v[671][:200], out_p.get(671, [])[:8], out_bd.get(671))
NM = {p[0]: p[1] for p in PAR}
for i in [671, 1576, 2274, 1661, 1712, 2456]: print(fb['p'][i][0], [NM[x[0]] for x in out_par.get(i, [])][:40])
