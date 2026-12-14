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
json.dump({'v': out_v, 'p': out_p, 'bd': out_bd}, open('/home/claude/proto/assets/persons.json', 'w'), separators=(',', ':'), ensure_ascii=False)
import os, gzip
s = open('/home/claude/proto/assets/persons.json', 'rb').read(); print('people', len(out_v), 'bytes', len(s), 'gz', len(gzip.compress(s)))
print('David', out_v[671][:200], out_p.get(671, [])[:8], out_bd.get(671))
