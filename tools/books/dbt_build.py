# Dictionary of Bible Themes (Martin H. Manser, CC BY-SA 4.0, github.com/BibleAquifer/DictionaryBibleThemes) -> data/dbt
#   python3 -I tools/books/dbt_build.py REPO/eng/json data/topics/index.json data/conc/vmap.json data/dbt
# ix1.gz  {g: the nine themes, u: [[theme, heading, meaning]], p: [[name, first words, heading, Nave's topic or -1, file, names of its parts, verses, how many parts]]}
# pN-1.gz {page: {d: meaning, s: [[title, meaning, [[group, label, refs, {ref: why}]]]]}}   refs [book, chapter, verse, last verse]
# v/B-1.gz {r: [[page, part, row, label, group]], v: {"c:v": rows, the most telling first}}
# The words are the author's. Left out: remarks about NIV footnotes, the introduction, theme numbers. Titles such as "faith, nature of" are turned to "Nature of faith".
import collections, glob, gzip, html, json, os, re, sys
SRC, NAVE, VM, OUT = sys.argv[1:5]
A = []
for f in sorted(glob.glob(SRC + '/*.json')): A += json.load(open(f))
VMAP = json.load(open(VM)); vmax = lambda b, c: VMAP[b][c - 1]
GR = ['God', 'Jesus Christ', 'Holy Spirit', 'Creation', 'Humanity', 'Sin and salvation', 'God\u2019s people', 'The believer\u2019s life', 'Last things']
def quo(t):
    t = re.sub(r"``|''(?=\w)", '\u201c', t).replace("''", '\u201d').replace('"', '\u201d')
    t = re.sub(r"(^|[\s(\u201c])'", '\\1\u2018', t).replace("'", '\u2019'); return re.sub('(^|[\\s(])\u201d(?=\\w)', '\\1\u201c', t)
def tx(h): return quo(html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', h.replace('<code>', '``').replace('</code>', '``')))).strip()).replace('\u201c \u201d', '')
def tidy(t):  # a stray opening mark where the source's own quotes were broken
    if t.count('\u201c') > t.count('\u201d'): t = re.sub('\u201c(?=[\\s.,;)]|$)', '\u201d', t)
    return re.sub(r'\s+([.,;:])', r'\1', t).strip()
cap = lambda t: t[:1].upper() + t[1:]
ADJ = set("spiritual human divine physical natural false good bad personal eternal legal material political social corporate dry liquid linear idle heathen bronze God's Noah's Solomon's Herod's".split())
THE = {'Holy Spirit','church','world','gospel','law','temple','tabernacle','flood','fall','exile','kingdom','cross','mind','heart','soul','body','human race','Trinity','priesthood','last days','family','conscience','Sabbath','kingdom of God','Lord\u2019s Supper','exodus','earth','Messiah','nations','state'}
PRE = {'and','as','in','to','for','with','through','from','by','against','on','at','before','after','under','over','towards','of','is','before','during','without','within','concerning'}
END = re.compile(r' (of|to|in|for|as|with|on|from|against|by|concerning|about|among|between|towards|over|through|under|at)$')
low = lambda b: b if b[:1].isupper() else b
ADJ2 = {'personal', 'sexual', 'Christian', 'human', 'divine', 'spiritual', 'OT', 'NT', 'moral', 'physical', 'false', 'religious', 'godly', 'ungodly', 'social', 'natural', 'eternal', 'political'}
HT = {('Sinai', 'Mount'): 'Mount Sinai', ('Scripture', 'understanding'): 'Understanding Scripture', ('kingdom of God', 'entry into'): 'Entry into the kingdom of God', ('Holy Spirit', 'resisting'): 'Resisting the Holy Spirit', ('knowledge', 'God\u2019s of humanity'): 'God\u2019s knowledge of humanity', ('power', 'God\u2019s saving'): 'God\u2019s saving power', ('temptation', 'resisting'): 'Resisting temptation', ('temptation', 'avoiding causing'): 'Avoiding causing temptation', ('fathers', 'sin of the'): 'Sin of the fathers', ('shepherd', 'God the'): 'God the shepherd', ('priests', 'types of in NT times'): 'Types of priests in NT times', ('priests', 'tasks in NT times'): 'Tasks of priests in NT times', ('priests', 'institution in OT times'): 'Institution of priests in OT times', ('priests', 'function in OT times'): 'Function of priests in OT times', ('prayer', 'advice for effective'): 'Advice for effective prayer', ('hope', 'results of its absence'): 'Results of the absence of hope', ('covenant', 'the new'): 'The new covenant', ('law', 'Ten Commandments'): 'The Ten Commandments', ('Pharisees', 'attitudes to Jesus Christ'): 'Attitudes of the Pharisees to Jesus Christ', ('life', 'animal and plant'): 'Animal and plant life', ('Mary', 'mother of Jesus Christ'): 'Mary, mother of Jesus Christ', ('attitudes', 'negative to God'): 'Negative attitudes to God', ('attitudes', 'positive to God'): 'Positive attitudes to God', ('attitudes', 'God\u2019s to people'): 'God\u2019s attitudes to people'}
def title(base, rest):
    rest = re.sub(r'(?<=\b(?:of|in|by|to))\s+Holy Spirit', ' the Holy Spirit', re.sub(r'\b(and|with|as) Holy Spirit', r'\1 the Holy Spirit', rest))
    if (base, rest) in HT: return HT[(base, rest)]
    m = re.match(r'God\u2019s (with|at) (.*)', rest)
    if m: return 'God\u2019s ' + base + ' ' + m[1] + ' ' + m[2]
    B = ('the ' if base in THE else '') + base
    if not rest: return cap(base)
    if rest == 'the': return 'The ' + base
    if rest in ADJ or rest.replace('\u2019', "'") in ADJ: return cap(rest) + ' ' + base
    w, z = rest.split()[0], rest.split()[-1]
    if END.search(rest): return cap(rest) + ' ' + B
    if (z in ADJ2 or re.search('(?:\u2019s|s\u2019)$', z)) and (w not in PRE or w == 'the'): return cap(rest) + ' ' + base
    if w in PRE: return cap(B) + ' ' + rest
    if w == 'the': return cap(base) + ' ' + rest if base == 'God' else cap(base) + ': ' + rest
    return cap(base) + ': ' + rest
E0 = []
for a in A:
    if ': ' not in a['title']: continue
    n, t = a['title'].split(': ', 1); t = tidy(quo(t.strip()))
    if n == '0000': continue
    c = a['content']; kids = re.findall(r'<li>.*?data-content-id="(\d+)"', c, re.S)
    c = re.sub(r'<ul>.*?</ul>', '', c, flags=re.S) if kids else c
    d, h2, h3, rows, cur = '', '', '', [], None
    for m in re.finditer(r'<h([2-6])>(.*?)</h\1>|<p>(.*?)</p>', c, re.S):
        if m[1] == '2': h2, h3, cur = tidy(tx(m[2])), '', None; continue
        if m[1]: h3, cur = tidy(tx(m[2])), None; continue
        p = m[3]
        if 'bible-ref' not in p:
            s = tidy(tx(p))
            if 'NIV' in s: s = ' '.join(x for x in re.split(r'(?<=[.!?])\s+', s) if 'NIV' not in x)
            if not s or re.match(r'See also|parallel', s): continue
            if not h2 and not rows: d = (d + ' ' + s).strip()
            continue
        if cur is None: cur = [h2 if h3 else '', h3 or h2 or 'Key verses', [], {}, []]; rows.append(cur)
        last = None
        for q in re.finditer(r'(<strong>)?<data class="bible-ref" data-start-ref="(\d{8})" data-end-ref="(\d{8})">.*?</data>|<em>(.*?)</em>', p, re.S):
            if q[2]:
                s0, e0 = q[2], q[3]; b, c1, v1, b2, c2, v2 = int(s0[:2]) - 1, int(s0[2:5]), int(s0[5:]), int(e0[:2]) - 1, int(e0[2:5]), int(e0[5:])
                if not (0 <= b < 66) or b2 != b or c1 < 1 or c1 > len(VMAP[b]) or c2 > len(VMAP[b]) or c2 < c1: continue
                R = []
                for k in range(c1, c2 + 1):
                    x, y = (v1 if k == c1 else 1), (v2 if k == c2 else vmax(b, k)); y = min(y, vmax(b, k))
                    if 1 <= x <= y: R.append([b, k, x, y])
                for r in R:
                    if r not in cur[2]: cur[2].append(r); cur[4].append(1 if q[1] else 0)
                last = cur[2].index(R[0]) if R else None
            else:
                e = tidy(tx(q[4]))
                if 'NIV' in e: e = ' '.join(x for x in re.split(r'(?<=[.!?])\s+', e) if 'NIV' not in x)
                if last is None or not e or re.fullmatch(r'(See also|parallel|parallels|and|or|with|See|also|cf\.?|Compare|fulfilled at|quoted at)[.;,]?', e, re.I): continue
                e = re.sub(r'\s*See also$', '', e); cur[3][str(last)] = (cur[3].get(str(last), '') + ' ' + cap(e)).strip()
    rows = [r for r in rows if r[2]]
    base, rest = (t.split(', ', 1) + [''])[:2] if ', ' in t else (t, '')
    E0.append({'n': n, 'b': base, 'r': rest, 'd': tidy(d), 'rows': rows, 'kids': kids})
# headings of the tree
par, node = {}, {}
for e in E0:
    if e['kids']: node[e['n']] = e
    for k in e['kids']: par[k] = e['n']
def sub(e):
    n = par.get(e['n'])
    while n and not (n in node and (n.endswith('00') or node[n]['b'][:1].isupper())): n = par.get(n)
    return n
U, uix = [], {}
def uid(e):
    g = int(e['n'][0]) - 1; n = sub(e); k = (g, n if n and not n.endswith('000') else None)
    if k not in uix:
        x = node.get(k[1]) if k[1] else None; uix[k] = len(U); U.append([g, title(x['b'], x['r']) if x else '', x['d'] if x else ''])
    return uix[k]
P, pix = [], {}
for e in E0:
    if e['kids'] and not e['rows'] and (e['n'].endswith('00') or e['b'][:1].isupper() and e['b'] not in ('God', 'Jesus Christ', 'Holy Spirit')): continue
    k = e['b'].lower()
    if k not in pix: pix[k] = len(P); P.append({'b': e['b'], 'u': uid(e), 'd': '', 's': []})
    p = P[pix[k]]
    if e['r'] in ('', 'the') and not p['d']:
        p['d'] = e['d']
        if e['r'] == 'the': p['the'] = 1
        if e['rows']: p['s'].insert(0, ['', '', e['rows']])
        continue
    if e['rows'] or e['d']: p['s'].append([title(e['b'], e['r']), e['d'], e['rows']])
for p in P:
    if not p['d'] and len(p['s']) == 1: p['d'], p['s'][0][1] = p['s'][0][1], ''
P = [p for p in P if p['s'] or p['d']]
P = [p for p in P if any(s[2] for s in p['s'])]
# Nave's topic of the same name
TI = json.load(open(NAVE)); key = lambda t: re.sub(r'[^a-z]', '', t.lower())
NV = {}
for i, x in enumerate(TI):
    if x[1]: NV.setdefault(key(x[0]), i)
NVP = {}
for i, x in enumerate(TI):
    if x[1] and '(' in x[0]: NVP.setdefault(key(re.sub(r'\s*\(.*', '', x[0])), []).append(i)
HAND = {'bronze': 'brass', 'visions': 'vision', 'covenants': 'covenant', 'murder': 'homicide', 'kingdom of god': 'kingdomofheaven', 'image of god': 'image', 'jesus christ': 'jesusthechrist', 'angels': 'angel', 'covenants': 'covenant', 'vision': 'visions', 'yeast': 'leaven', 'colours': 'colors', 'donkey': 'ass', 'neighbours': 'neighbor', 'honour': 'honor', 'saviour': 'saviour'}
def nave(b):
    k = key(b); c = [key(HAND.get(b.lower(), ''))] if b.lower() in HAND else []; c += [k, k + 's', k[:-1] if k.endswith('s') else k, re.sub('our', 'or', k), re.sub('isation', 'ization', k), re.sub('ise$', 'ize', k)]
    for x in c:
        if x in NV: return NV[x]
    for x in c:
        if len(NVP.get(x, [])) == 1: return NVP[x][0]
    return -1
os.makedirs(OUT + '/v', exist_ok=True)
gz = lambda path, o: open(path, 'wb').write(gzip.compress(json.dumps(o, ensure_ascii=False, separators=(',', ':')).encode(), 9, mtime=0))
IX, files, size, used = [], [{}], 0, set()
B = [{'r': [], 'v': collections.defaultdict(list)} for _ in range(66)]; allv = set()
for i, p in enumerate(P):
    nm = ('The ' + p['b']) if p.get('the') and p['b'] in THE else cap(p['b']); nv = nave(p['b'])
    if nv in used: nv = -1
    used.add(nv); vs = set()
    for si, (t, d, rows) in enumerate(p['s']):
        for ri, (g, l, refs, why, key_) in enumerate(rows):
            seen = {}
            for k, (b, c, a, z) in enumerate(refs):
                if b not in seen: seen[b] = len(B[b]['r']); B[b]['r'].append([i, si, ri, l, g])
                sc = (4 if key_[k] else 0) + (3 if a == z else 2 if z - a < 3 else 1 if z - a < 8 else 0) + (1 if str(k) in why else 0) + (1 if k == 0 else 0)
                for v in range(a, z + 1): B[b]['v'][(c, v)].append((-sc, seen[b])); vs.add((b, c, v))
    allv |= vs; o = {'d': p['d'], 's': [[t, d, [[g, l, r, w] if w else [g, l, r] for g, l, r, w, _ in rows]] for t, d, rows in p['s']]}
    L = len(json.dumps(o)); 
    if size and size + L > 260000: files.append({}); size = 0
    size += L; files[-1][str(i)] = o; d = p['d'] or (p['s'][0][1] if p['s'] else ''); sn = d if len(d) <= 92 else re.sub(r'[\s,;:.(\u201c]+$', '', re.sub(r'\s+\S*$', '', d[:90])) + '\u2026'
    IX.append([nm, sn, p['u'], nv, len(files) - 1, [t[0] for t in p['s'] if t[0]], len(vs), len(p['s'])])
for k, f in enumerate(files): gz(f'{OUT}/p{k}-1.gz', f)
for b in range(66):
    v = {}
    for (c, n), L in sorted(B[b]['v'].items()):
        best = {}
        for s, r in L: best[r] = min(s, best.get(r, 0))
        v[f'{c}:{n}'] = [r for r, s in sorted(best.items(), key=lambda x: (x[1], x[0]))]
    gz(f'{OUT}/v/{b}-1.gz', {'r': B[b]['r'], 'v': v})
gz(OUT + '/ix1.gz', {'g': GR, 'u': U, 'p': IX})
print(len(E0), 'entries', len(P), 'pages', len(files), 'files', len(U), 'headings', sum(x[3] >= 0 for x in IX), 'with Nave', len(allv), 'verses')
if os.environ.get('V'): json.dump({'P': [[x[0], x[1], U[x[2]][:2], x[3], [s[0] for s in p['s']]] for x, p in zip(IX, P)]}, open('/tmp/dbt/see.json', 'w'), ensure_ascii=False)
