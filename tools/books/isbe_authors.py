# Who wrote each ISBE article -> data/isbe/au1.json   python3 -I tools/books/isbe_authors.py data/isbe OUT
# {article: [[paragraph, name, cut]]}: cut 0 = the paragraph is only the name; otherwise the name is the last `cut` characters of it.
# The articles themselves are not changed. Only clear misprints of a known writer are put right (FIX); the rest stay as printed.
import collections, gzip, json, os, re, sys
D, OUT = sys.argv[1:3]
E = []
for c in range(len([f for f in os.listdir(D) if re.fullmatch(r'c\d+-1\.gz', f)])): E += json.load(gzip.open(f'{D}/c{c}-1.gz'))
pl = lambda s: re.sub('\ue001[^\ue002]*\ue002|[\ue000\ue003]', '', s)
W = r"(?:[A-Z][a-z]{1,3}\.|[A-Z]\.|(?:Mc|Mac|O'|De|Van|von|de|Du|La|Le|M')?[A-Z][a-zA-Z\u00e9'\-]+)"
NM = re.compile(r"%s(?: %s){1,4}(?: and %s(?: %s){1,4})?\.?" % (W, W, W, W))
NOT = {'Its Typical Character', "Peter's First Confession", 'I. Israelite Games', 'PART I. INTRODUCTORY', 'His Deity Implied', 'V. Literature', 'Chronological Note', 'The Elephantine Temple'}
FIX = {'Alfred Y. Day': 'Alfred Ely Day', 'Alfred Ely-Day': 'Alfred Ely Day', 'Alfred Ely': 'Alfred Ely Day', 'Henry E. Dosken': 'Henry E. Dosker', 'David Roberts Duncan': 'David Roberts Dungan', 'Buroton Scott Easton': 'Burton Scott Easton', 'Buston Scott Easton': 'Burton Scott Easton', 'G. H. Geberding': 'G. H. Gerberding', 'Gaspar Wistar Hodge': 'Caspar Wistar Hodge', 'J. Hutchinson': 'J. Hutchison', 'John A. Less': 'John A. Lees', "Archibald M'Caig": 'Archibald McCaig', "Archibald M'caig": 'Archibald McCaig', 'E. W. G. Masteran': 'E. W. G. Masterman', 'E. W. G. Mastermin': 'E. W. G. Masterman', 'William Joseph Mcglothlin': 'William Joseph McGlothlin', 'E. Y. Mulhns': 'E. Y. Mullins', 'James Oar': 'James Orr', 'Edward Babgy Pollard': 'Edward Bagby Pollard', 'H. Poster': 'H. Porter', 'T. Ress': 'T. Rees', 'John Richard Samphey': 'John Richard Sampey', 'Louis Matthew Sweet': 'Louis Matthews Sweet', 'J. E. H. Thompson': 'J. E. H. Thomson', 'M. N. Top': 'M. N. Tod', 'William E. Vans': 'William Evans', 'George Frederick Weight': 'George Frederick Wright', 'C. S. Lewis': 'Charles Smith Lewis', 'Arch. C. Dickie': 'A. C. Dickie', 'Alex. Macalister': 'Alexander Macalister', 'B. D. Alexander': 'Arch. B. D. Alexander', 'George. B. Eager': 'George B. Eager', 'Max. L. Margolis': 'Max L. Margolis', 'W. L Walker': 'W. L. Walker'}
def clean(q):
    q = re.sub(r'\.(?=[A-Z])', '. ', re.sub(r'\bW, L\.', 'W. L.', q.strip()))
    q = q[:-1] if q.endswith('.') else q
    return FIX.get(q, q)
nx = lambda p: p[0] in '#*' or re.match(r'(Figurative:|According to the)', p) or p.isupper() or p[:12].isupper() or NM.fullmatch(clean(pl(p)))
end = lambda ps, k: k == len(ps) - 1 or ps[k + 1][0] == '#' or len(ps) - k < 4  # a name stands at the end of a part
A, C = {}, collections.Counter()
for i, e in enumerate(E):
    ps = e[1]
    for k, p in enumerate(ps):
        q = pl(p)
        if k and len(q) < 60 and p[0] not in '#*' and not re.match(r'(See|Compare) ', q):
            n = clean(q) if q != 'C. von Orelli' else q
            if (NM.fullmatch(n) or q == 'C. von Orelli') and n not in NOT and end(ps, k): A.setdefault(i, []).append([k, n, 0]); C[n] += 1
for i, e in enumerate(E):  # inside an article only a writer who also signs at an end counts, and only where a new part begins
    ps, had = e[1], [x[0] for x in A.get(i, [])]
    for k in range(1, len(ps) - 1):
        n = clean(pl(ps[k]))
        if k not in had and len(n) < 40 and C[n] and nx(ps[k + 1]): A.setdefault(i, []).append([k, n, 0])
known = {n for n, c in C.items() if c >= 2} | {'Robert Law', "Archibald M'Caig", 'Alex. Macalister'}
T = re.compile(r'(?<=[.)\u201d"]) (?:- )?(%s)$' % '|'.join(sorted(map(re.escape, known), key=len, reverse=True)))
tail = 0
for i, e in enumerate(E):
    for k, p in enumerate(e[1]):
        m = T.search(p)
        if m and end(e[1], k): A.setdefault(i, []).append([k, clean(m[1]), len(m[0])]); tail += 1
for i, v in A.items(): v.sort()
json.dump({str(i): A[i] for i in sorted(A)}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
tot = sum(len(' '.join(e[1])) for e in E); C = collections.Counter(n for v in A.values() for _, n, _ in v)
print(len(E), 'articles', len(A), 'signed', tail, 'in a last sentence', len(C), 'names', round(sum(len(' '.join(E[i][1])) for i in A) / tot, 3), 'of the text')
print('several', len([1 for v in A.values() if len({n for _, n, _ in v}) > 1]))
if os.environ.get('V'):
    print(sorted(C.items(), key=lambda x: x[0].split()[-1]))
    for i, v in A.items():
        if len({n for _, n, _ in v}) > 1: print(E[i][0], len(E[i][1]), [(k, n) for k, n, _ in v])
    for i, e in enumerate(E):
        for k, p in enumerate(e[1]):
            q = clean(pl(p))
            if q in C and k not in [x[0] for x in A.get(i, [])]: print('MID', e[0], k, len(e[1]), q, '|', pl(e[1][k + 1])[:60] if k + 1 < len(e[1]) else '')
