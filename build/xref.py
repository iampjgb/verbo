# Builds data/xref/{book}.json from OpenBible.info cross references (CC BY, 2024-11-04),
# as published at scrollmapper/bible_databases sources/extras/cross_references.txt.
# Each verse keeps its 12 most-voted references with more than 0 votes: {"c:v": [[book, c, v] or [book, c, v, c2, v2], ...]}
# Usage: python3 -I build/xref.py cross_references.txt data/xref
import sys, os, json, collections
OSIS = 'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split()
IX = {b: i for i, b in enumerate(OSIS)}
def ref(t):
    b, c, v = t.split('.'); return IX[b], int(c), int(v)
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
by = collections.defaultdict(lambda: collections.defaultdict(list))
for line in open(src, encoding='utf-8'):
    p = line.rstrip('\n').split('\t')
    if len(p) < 3 or p[0] == 'From Verse': continue
    try: votes = int(p[2]); a = ref(p[0])
    except Exception: continue
    if votes <= 0: continue
    to = p[1].split('-'); b = ref(to[0]); r = list(b)
    if len(to) > 1:
        e = ref(to[1])
        if e[0] == b[0]: r += [e[1], e[2]]
    by[a[0]]['%d:%d' % (a[1], a[2])].append((votes, r))
for bi in range(66):
    d = {k: [r for _, r in sorted(v, key=lambda x: -x[0])[:12]] for k, v in by[bi].items()}
    json.dump(d, open(os.path.join(out, '%d.json' % bi), 'w'), separators=(',', ':'))
