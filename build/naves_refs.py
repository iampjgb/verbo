# Fixes the verse references in data/topics/ against the Nave's source.
# Source: BradyStephenson/bible-data NavesTopicalDictionary.csv (CC BY 4.0), checked at 720a8da.
# The first import skipped Song of Songs ("So") and Jude ("Jude"), filed the chapters after them,
# or after "with BOOK", under the book before, dropped "with" cross-references, and left
# references as plain text on lines whose label ends in capitals. This reparses each line's
# references and keeps every label as it is. "See ..." lines (flag 1) stay as text.
# References to verses that do not exist (5 typos in the source) are left out and printed.
# Then it rebuilds index.json counts and the verse index in v/ (31-verse cap, as before).
# Usage: python3 -I build/naves_refs.py NavesTopicalDictionary.csv data/topics
import sys, os, re, csv, json, glob
csv.field_size_limit(10**9)
src, D = sys.argv[1], sys.argv[2]
B = "GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split()
CODE = {c: i for i, c in enumerate(B)}; CODE.update({'So': 21, 'Jude': 64, '1JHN': 61})
BOOK = r'(?<![A-Za-z0-9-])(' + '|'.join(sorted(map(re.escape, CODE), key=len, reverse=True)) + r')(?=\s+\d)'
REF = r'(?<![\w:,-])(\d+)(?::(\d+(?:-\d+)?(?:,\s*\d+(?:-\d+)?)*))?(?!\w|:\d)'
TOK = re.compile(BOOK + '|' + REF)
def parse(line):
    """References in a line, as [book, ch, v1, v2] (v1 = v2 = 0 for a whole chapter), and where they start."""
    out, book, start, last = [], None, None, None
    for m in TOK.finditer(line):
        if m.group(1):
            book = CODE[m.group(1)]; last = m.end()
            if start is None: start = m.start()
            continue
        if book is None: continue
        gap = line[last:m.start()]
        if not re.fullmatch(r'\s*(?:[;.]\s*)?(?:with\s+)?', gap): book = None; continue
        c = int(m.group(2))
        if not m.group(3): out.append([book, c, 0, 0])
        else:
            for part in re.split(r',\s*', m.group(3)):
                a, _, e = part.partition('-'); out.append([book, c, int(a), int(e) if e else int(a)])
        last = m.end()
    return out, start
KJV = {b: json.load(open(os.path.join(D, '..', 'kjv', '%d.json' % b), encoding='utf-8')) for b in range(66)}
def real(r):
    ch = KJV[r[0]].get(str(r[1])); return bool(ch) and r[3] <= len(ch) and r[2] <= r[3]
rows = list(csv.DictReader(open(src, encoding='utf-8-sig')))
files = {}
for f in sorted(glob.glob(os.path.join(D, '[A-Z].json'))): files[f] = json.load(open(f, encoding='utf-8'))
T = {int(k): v for d in files.values() for k, v in d.items()}
assert len(T) == len(rows)
changed = lines = 0
for i, r in enumerate(rows):
    L = [l for l in r['entry'].split('\n') if l.strip()]
    assert len(L) == len(T[i]), (i, r['subject'])
    for l, e in zip(L, T[i]):
        if e[2] == 1: continue
        refs, start = parse(l)
        bad = [r for r in refs if not real(r)]
        if bad: print('left out, not a real verse:', r['subject'], [[B[x[0]]] + x[1:] for x in bad])
        refs = [x for x in refs if real(x)]
        if refs == e[1]: continue
        lines += 1; changed += 1
        if refs and start is not None:   # references left inside the label
            head = re.match(r'\S+\s+\d+', l[start:]).group(0)
            lab = e[0] if head in e[0] else l.strip().lstrip('-').strip() if not e[1] else e[0]
            cut = lab.find(head)
            if cut > 0: e[0] = lab[:cut].rstrip(' ,;:')
            if e[0] == 'Song of': e[0] = 'Song of Songs'
        e[1] = refs
print('lines changed', lines)
ix = json.load(open(os.path.join(D, 'index.json'), encoding='utf-8'))
for i, e in T.items(): ix[i][1] = sum(1 for x in e if x[1]); ix[i][2] = sum(len(x[1]) for x in e)
V = {b: {} for b in range(66)}
for b in range(66):
    old = json.load(open(os.path.join(D, 'v', '%d.json' % b), encoding='utf-8'))
    for k in old: V[b][k] = []
for t in sorted(T):
    for e in T[t]:
        for b, c, v1, v2 in e[1]:
            for k in ([str(c)] if v1 == 0 else ['%d:%d' % (c, v) for v in range(v1, min(v2, v1 + 30) + 1)]):
                l = V[b].setdefault(k, [])
                if t not in l: l.append(t)
dump = lambda o, p: open(p, 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False, separators=(',', ':')))
for f, d in files.items(): dump(d, f)
dump(ix, os.path.join(D, 'index.json'))
for b in range(66): dump({k: v for k, v in V[b].items() if v}, os.path.join(D, 'v', '%d.json' % b))
