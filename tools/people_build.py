"""Builds data/people2.json: what data/fact.json, data/prof.json and data/who.json lack about people and events.
r role, t tribe, kv key verses, k corrected key verses (tools/people_keys.json, read by hand; they win over Easton's in data/prof.json), f/m parents, w one-line answers, ev corrected events, n people the lists do not have (tools/people_new.py).
python3 tools/people_build.py <ACAI folder>   (from the repository root). A role or tribe is kept only when Verbo's own text about the person
(summary, one-line answer or Easton) says it too; key verses only when they name the person or are already listed for them.
The data cache is cache-first: after a change, write a NEW file name (people3.json) and change it in index.html and sw.js."""
import collections, glob, json, re, sys
sys.path.insert(0, 'tools')
from things_versif import eng
from people_new import NEW, WHO, EVENTS, SKIP, FAM
F = json.load(open('data/fact.json')); P = F['p']; Q = json.load(open('data/prof.json'))['p']; W = json.load(open('data/who.json')); BK = json.load(open('tools/books.json')); EAS = json.load(open('data/eas.json'))
S = {}
for g in glob.glob('data/sum/*.json'): S.update(json.load(open(g)))
S.update(W['s']); norm = lambda s: re.sub('[^a-z]', '', re.sub(r'\(.*?\)', '', s.lower())); bare = lambda s: re.sub(r'\s*\(.*\)\s*$', '', s)
TX = {}
def text(b, c, v):
    o = []
    for z in ('bsb', 'kjv'):
        d = TX.get((z, b)) or TX.setdefault((z, b), json.load(open(f'data/{z}/{b}.json')))
        try: o.append(d[str(c)][v - 1])
        except (KeyError, IndexError): pass
    return ' '.join(o)
line = lambda i: (W['p'].get(str(i)) or [''])[0]
own = lambda i: ' '.join([line(i), (S.get(f'fp{i}') or [''])[0], P[i][1] or '', ' '.join((EAS.get(f'p{i}') or {}).get('t') or [])])
names = lambda i: [bare(P[i][0])] + [n for n in Q[i].get('a') or [] if n[:1].isupper()]
PV = [{tuple(map(int, v.split('.'))) for v in x[3]} for x in P]
A = {}
for g in glob.glob(sys.argv[1] + '/people/json/*.json'):
    a = json.load(open(g))
    if isinstance(a, dict) and not a.get('only_mentioned_in_apocrypha') and not a.get('non_biblical'): A[a['id']] = a
def ref(r): b, c, v = int(r[:2]) - 1, int(r[2:5]), int(r[5:8]); return tuple(eng(b, c, v)) if b < 39 else (b, c, v)
grp = collections.defaultdict(list)
for k, a in A.items(): grp[a.get('primary_id', k)].append(a)
byv = collections.defaultdict(set)
for i, s in enumerate(PV):
    for v in s: byv[v].add(i)
# one ACAI person for one of ours: same name and the best share of verses, both ways
cand = []
for k, L in grp.items():
    if k not in A: continue
    R = {ref(r) for a in L for r in a.get('references') or []}; nm = {norm(k.split(':')[1].split('.')[0])}
    for a in L: e = a['localizations']['eng']; nm |= {norm(x) for x in [e.get('preferred_label') or ''] + (e.get('alternate_labels') or [])}
    c = collections.Counter(i for v in R for i in byv.get(v, ()))
    for i, n in c.items():
        if nm & {norm(x) for x in names(i)}: cand.append((n / max(1, min(len(R), len(PV[i]))), n, k, i))
A2P, P2A = {}, {}
for sc, n, k, i in sorted(cand, reverse=True):
    if sc >= .5 and k not in A2P and i not in P2A: A2P[k] = i; P2A[i] = k
for k, a in A.items():
    p = a.get('primary_id', k)
    if p in A2P: A2P.setdefault(k, A2P[p])
ROLE = [('High Priest', 'High priest', r'high[- ]priest'), ('King', 'King', r'\bking\b'), ('Queen', 'Queen', r'\bqueen\b'), ('Emperor', 'Emperor', r'\bemperor\b'), ('Judge', 'Judge', r'\bjudge[ds]?\b'), ('Apostle', 'Apostle', r'\bapostle'), ('Prophet', 'Prophet', r'\bproph'), ('Priest', 'Priest', r'\bpriest'), ('Governor', 'Governor', r'\bgovernor'), ('Tetrarch', 'Tetrarch', r'tetrarch'), ('Army Commander', 'Army commander', r'(army|host|commander|captain)'), ('Military Commander', 'Army commander', r'(army|host|commander|captain)'), ('Scribe', 'Scribe', r'\bscribe'), ('Evangelist', 'Evangelist', r'evangelist'), ('Tribal Chief', 'Tribal chief', r'\b(chief|leader|prince)'), ('Spy', 'Spy', r'\bsp(y|ies)\b'), ('Official', 'Official', r'\b(official|officer|chamberlain|steward|eunuch|minister)'), ('Tax Collector', 'Tax collector', r'(tax|toll|publican)'), ('Fisherman', 'Fisherman', r'fisher'), ('Tent Maker', 'Tentmaker', r'tent-?maker'), ('Concubine', 'Concubine', r'concubine'), ('Singer', 'Singer', r'\b(singer|musician|music)')]
START = [(r'^High priest\b', 'High priest'), (r'^(First |Last |Second )?King of', 'King'), (r'^Queen\b', 'Queen'), (r'^(False )?Prophet(ess)?\b', None), (r'^Priest\b', 'Priest'), (r'^Judge\b', 'Judge'), (r'^Scribe\b', 'Scribe'), (r'^Governor\b', 'Governor'), (r'^(Army|Chief) commander|^Commander', 'Army commander'), (r'^Musician|^Singer', 'Singer'), (r'^Gate-?keeper|^Door-?keeper', 'Gatekeeper'), (r'^Eunuch|^Official|^Officer', 'Official')]
TR = ['Judah', 'Levi', 'Benjamin', 'Asher', 'Simeon', 'Manasseh', 'Gad', 'Ephraim', 'Reuben', 'Issachar', 'Naphtali', 'Zebulun', 'Dan']; PEOPLE = {'Levi': r'Levi\b|Levit|priest', 'Benjamin': r'Benjami', 'Ephraim': r'Ephraim', 'Gad': r'\bGad(ite)?', 'Dan': r'\bDan(ite)?\b', 'Asher': r'Asher'}
HEADS = {'judah', 'levi', 'benjamin', 'asher', 'simeon', 'manasseh', 'gad', 'ephraim', 'reuben', 'issachar', 'naphtali', 'zebulun', 'dan'}
o = {'src': 'Roles, tribes, families and key verses: ACAI (Mission Mutual, CC BY-SA 4.0), checked against the verses.', 'r': {}, 't': {}, 'kv': {}, 'f': FAM['f'], 'm': FAM['m'], 'b': {}, 'w': WHO, 'ev': EVENTS, 'n': NEW}
for i in range(len(P)):
    L = grp[P2A[i]] if i in P2A else []; me = own(i); ln = line(i); no = SKIP.get(i, '')
    if 'r' not in no:
        rs = {r for a in L for r in a.get('roles') or []}; r = next((lab for k, lab, rx in ROLE if k in rs and re.search(rx, ln + ' ' + (S.get(f'fp{i}') or [''])[0][:260], re.I)), None)
        if not r:
            for rx, lab in START:
                m = re.search(rx, ln)
                if m: r = lab or m[0]; break
        if r == 'Prophet' and re.search('false prophet', ln, re.I): r = 'False prophet'
        if r: o['r'][i] = 'Prophetess' if r == 'Prophet' and re.search('prophetess', me, re.I) and any(a.get('gender') == 'female' for a in L) else r
    if 't' not in no and norm(P[i][0]) + '' not in HEADS | {'jacob', 'israel'}:
        m = re.search(r'\btribe(?:s)? of (\w+)', ln); t = m[1] if m and m[1] in TR else None
        if not t and re.search(r'\bLevites?\b', ln): t = 'Levi'
        if not t:
            ts = {(a.get('tribe') or '').replace('group:', '') for a in L} & set(TR); t = next((x for x in ts if re.search(PEOPLE.get(x, x), ln + ' ' + (S.get(f'fp{i}') or [''])[0])), None) if len(ts) == 1 else None
        if t: o['t'][i] = t
    if not Q[i].get('kv') and 'k' not in no:
        ks = []; rx = re.compile('|'.join(r'\b' + re.escape(n) for n in names(i)))
        for a in L:
            for r in a.get('key_references') or []:
                r = ref(r)
                if r not in ks and (r in PV[i] and rx.search(text(*r)) or rx.search(text(*r))): ks.append(r)
        if ks: o['kv'][i] = [f'{BK[b]} {c}:{v}' for b, c, v in ks[:6]]
# the BSB spelling of a name, when the lists only have the King James one: the capitalised word that stands in the BSB where the KJV has the name
import difflib
KN = {w.lower() for i in range(len(P)) for n in names(i) for w in re.findall(r"[A-Za-z-]+", n)}
def one(z, b, c, v):
    d = TX.get((z, b)) or TX.setdefault((z, b), json.load(open(f'data/{z}/{b}.json')))
    try: return d[str(c)][v - 1]
    except (KeyError, IndexError): return ''
skel = lambda w: re.sub(r'[aeiouyh-]', '', w.lower().replace('ph', 'f').replace('ck', 'k').replace('c', 'k').replace('z', 's').replace('b', 'v'))
for i in range(len(P)):
    n = bare(P[i][0])
    if ' ' in n or not PV[i]: continue
    vs = sorted(PV[i]); hit = [v for v in vs if re.search(r'\b' + re.escape(n) + r'\b', one('kjv', *v))][:60]
    if not hit or any(re.search(r'\b' + re.escape(n) + r'\b', one('bsb', *v)) for v in hit): continue
    c = collections.Counter()
    for v in hit:
        for w in set(re.findall(r"\b[A-Z][a-z]+(?:-[A-Za-z]+)*", one('bsb', *v))) - set(re.findall(r"\b[A-Z][a-z]+(?:-[A-Za-z]+)*", one('kjv', *v))):
            if difflib.SequenceMatcher(None, n.lower(), w.lower()).ratio() >= .6 and (w[0] == n[0] or {w[0], n[0]} in ({'C', 'K'}, {'E', 'H'}, {'J', 'I'}, {'A', 'O'}, {'S', 'Z'}, {'A', 'H'}, {'Z', 'S'}, {'I', 'E'})): c[w] += 1 + (skel(w) == skel(n))
    if c and c.most_common(1)[0][1] >= max(1, len(hit) * .6):
        w = c.most_common(1)[0][0]
        if w not in names(i) and not n.startswith(w): o['b'][i] = w
    elif n == 'Ahasuerus': o['b'][i] = 'Xerxes'
PE = json.load(open('data/prof.json'))['ev']; NUM = {}
for a, b in zip(F['ev'], PE):
    n = 0
    for v, d in zip(a[2], b['v']): n += d; NUM[v] = n
for e in o['ev'].values():
    if 'v' in e: g = [NUM[v] for v in e['v']]; e['g'] = [g[0]] + [y - x for x, y in zip(g, g[1:])]
o['k'] = json.load(open('tools/people_keys.json'))['fix']
if __name__ == '__main__':
    json.dump(o, open('data/people2.json', 'w'), ensure_ascii=False, separators=(',', ':')); print(len(P2A), 'matched', {k: len(v) for k, v in o.items() if k != 'src'})
