# Applies fixes that Theographic's own issue list (data-quality/issues.yaml at 4886c5a) proposes and
# verifies, but has not yet applied in its export, to data/fact.json, data/prof.json and data/vix.json.
# - DQ-0103: Deuel the Gadite (father of Eliasaph) was merged into Jethro. Adds a Deuel record at the
#   end of the people list, moves Num 1:14, 2:14, 7:42, 7:47 and 10:20 to him, makes him Eliasaph's
#   father, and takes "Deuel" off Jethro's other names.
# - DQ-0099 and DQ-0100: the verses the issues verify as tagged to a namesake are retagged.
# - DQ-0086 and DQ-0088: Canneh and Lud get their own OpenBible points instead of Calneh's and Put's.
# Usage: python3 -I build/theo_fixes.py data
import sys, os, json
D = sys.argv[1]
F = json.load(open(os.path.join(D, 'fact.json'), encoding='utf-8'))
P = json.load(open(os.path.join(D, 'prof.json'), encoding='utf-8'))
X = json.load(open(os.path.join(D, 'vix.json'), encoding='utf-8'))
VM = json.load(open(os.path.join(D, 'conc', 'vmap.json'), encoding='utf-8'))
GID, n = {}, 0
for b, chs in enumerate(VM):
    for c, cnt in enumerate(chs):
        for v in range(1, cnt + 1): GID['%d.%d.%d' % (b, c + 1, v)] = n; n += 1
order = lambda k: GID[k]
def undelta(d):
    out, a = [], 0
    for x in d: a += x; out.append(a)
    return out
def delta(ids):
    out, a = [], 0
    for x in ids: out.append(x - a); a = x
    return out
def ref(r):   # "Num 1:14" style to "3.1.14"
    B = ['Gen','Exod','Lev','Num','Deut','Josh','Judg','Ruth','1Sam','2Sam','1Kgs','2Kgs','1Chr','2Chr','Ezra','Neh','Esth','Job','Ps','Prov','Eccl','Song','Isa','Jer','Lam','Ezek','Dan','Hos','Joel','Amos','Obad','Jonah','Mic','Nah','Hab','Zeph','Hag','Zech','Mal','Matt','Mark','Luke','John','Acts','Rom','1Cor','2Cor','Gal','Eph','Phil','Col','1Thess','2Thess','1Tim','2Tim','Titus','Phlm','Heb','Jas','1Pet','2Pet','1John','2John','3John','Jude','Rev']
    b, cv = r.split(' '); c, v = cv.split(':'); return '%d.%s.%s' % (B.index(b), c, v)
def tags(k):
    b, c, v = k.split('.'); return X['v'].setdefault(b + '.' + c, {}).get(v, '').split()
def settags(k, t):
    b, c, v = k.split('.'); X['v'][b + '.' + c][v] = ' '.join(t)
def sortkey(t):
    return ({'p': 0, 'l': 1, 'e': 2}[t[0]], int(t[1:]))
TOUCHED = set()
def untag(k, i):
    t = tags(k); tg = 'p%d' % i
    if tg not in t: return False
    t.remove(tg); settags(k, t)
    ids = undelta(P['p'][i].get('v', []))
    if GID[k] in ids: ids.remove(GID[k]); P['p'][i]['v'] = delta(ids)
    TOUCHED.add(i); return True
def tag(k, i):
    t = tags(k); tg = 'p%d' % i
    if tg in t: return False
    t.append(tg); t.sort(key=sortkey); settags(k, t)
    ids = sorted(set(undelta(P['p'][i].get('v', [])) + [GID[k]])); P['p'][i]['v'] = delta(ids)
    TOUCHED.add(i); return True
KEYS = sorted(GID, key=order)
def sync(i):   # fact.json keeps the verse count and the first 60 verses, as built
    full = [KEYS[j] for j in undelta(P['p'][i].get('v', []))]
    F['p'][i][2] = len(full); F['p'][i][3] = full[:60]
done = []
# DQ-0103 Deuel
JETHRO, ELIASAPH = 1583, 770
assert F['p'][JETHRO][0] == 'Jethro' and F['p'][ELIASAPH][0] == 'Eliasaph'
if F['p'][-1][0] != 'Deuel':
    DEUEL = len(F['p'])
    F['p'].append(['Deuel', 'A Gadite, the father of Eliasaph, the leader of the tribe of Gad in the wilderness. Numbers 2:14 spells his name Reuel.', 0, [], 'Male', '', ''])
    P['p'].append({'c': [ELIASAPH], 'kv': ['Numbers 1:14', 'Numbers 10:20'], 'v': []})
    for r in ['Num 1:14', 'Num 2:14', 'Num 7:42', 'Num 7:47', 'Num 10:20']:
        k = ref(r); untag(k, JETHRO); tag(k, DEUEL)
    pj, pe = P['p'][JETHRO], P['p'][ELIASAPH]
    pj['a'] = [a for a in pj.get('a', []) if a != 'Deuel']
    pj['c'] = [c for c in pj.get('c', []) if c != ELIASAPH]
    pe['f'] = [DEUEL]
    for sb in pe.get('sib', []):   # Hobab and Zipporah were siblings only through Jethro
        if sb in pj.get('c', []): P['p'][sb]['sib'] = [x for x in P['p'][sb].get('sib', []) if x != ELIASAPH]
    pe['sib'] = [x for x in pe.get('sib', []) if x not in pj.get('c', [])]
    if not pe['sib']: del pe['sib']
    done.append('DQ-0103')
# DQ-0099 and DQ-0100: (verses, from, to, keep the old tag too)
MOVES = [
    (['Gen 37:36', 'Gen 40:7', 'Gen 40:11', 'Gen 40:13', 'Gen 40:20', 'Gen 40:21', 'Gen 47:14', 'Gen 47:20', 'Gen 47:25', 'Gen 47:26'], 2316, 2314, False),
    (['1Kgs 3:1', '1Kgs 7:8', '1Kgs 9:24'], 2316, 2317, False),
    (['Jer 43:9', 'Ezek 30:24'], 2316, 2321, False),
    (['2Kgs 13:10', '2Kgs 14:1', '2Kgs 14:13', '2Kgs 14:17', '2Kgs 14:23', '2Chr 25:23', '2Chr 25:25'], 1618, 1617, True),
    (['2Kgs 1:17', '2Kgs 8:16', '2Kgs 8:25', '2Kgs 8:29', '2Chr 22:6'], 1689, 1477, True),
    (['Luke 4:22'], 1696, 1701, False), (['Jer 39:7'], 2982, 2981, False), (['Jer 38:26'], 1678, 1686, False),
    (['Judg 18:18', 'Judg 18:31'], 2038, 2035, False), (['Judg 11:2'], 988, 989, False), (['1Sam 30:7'], 149, 147, False),
    (['Isa 36:3'], 1191, 1190, False), (['Isa 36:3'], 330, 329, False), (['1Chr 2:46', '1Chr 2:48'], 593, 594, False),
    (['Acts 1:13'], 1391, 1390, True), (['Acts 10:32'], 2735, 2304, True), (['Luke 6:16'], 1801, 1744, True),
    (['Heb 4:8'], 1576, 1712, False),
]
for refs, a, b, keep in MOVES:
    for r in refs:
        k = ref(r)
        if 'p%d' % a not in tags(k): print('skip, not tagged as expected:', r, F['p'][a][0]); continue
        if not keep: untag(k, a)
        tag(k, b)
done.append('DQ-0099, DQ-0100')
# DQ-0086 Canneh, DQ-0088 Lud: OpenBible ae83efa (Canneh), a38776a/a359997 (Lud)
for name, lat, lon in [('Canneh', '36.29257', '37.20553'), ('Lud', '38.48833', '28.04028')]:
    i = [j for j, p in enumerate(F['pl']) if p[0] == name][0]; F['pl'][i][5], F['pl'][i][6] = lat, lon
done.append('DQ-0086, DQ-0088')
for i in TOUCHED: sync(i)
dump = lambda o, p: open(os.path.join(D, p), 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False, separators=(',', ':')))
dump(F, 'fact.json'); dump(P, 'prof.json'); dump(X, 'vix.json')
print('applied', done)
