"""Corrects verse links in the commentaries that go to a verse that doesn't exist. Links that differ from their words but do exist are left alone: there the link is usually right and the printed words wrong.
Writes data/cm/fix1.json: { "<folder>/<book>": [[chapter, link, words, right link or 0 for plain text]] }. The app applies it when a commentary is opened (cmFix in app.js).
Run from the root:  python3 tools/comm/fixlinks.py [out file]. A changed list needs a new file name: phones keep data files for good."""
import collections, glob, gzip, json, re, sys
D = lambda p: json.load(open(p, encoding='utf-8'))
BK = [b[0] for b in json.loads(re.search(r'const D = \{"books":(\[\[.*?\]\])', open('app.js', encoding='utf-8').read()).group(1))]; IX = {b: i for i, b in enumerate(BK)}
LEN = [{int(c): len(l) for c, l in D(f'data/kjv/{i}.json').items()} for i in range(66)]; BSB = [{int(c): len(l) for c, l in D(f'data/bsb/{i}.json').items()} for i in range(66)]
has = lambda b, c, v: 0 < v <= max(LEN[b].get(c, 0), BSB[b].get(c, 0))
AB = 'Gen,Exod|Exo|Ex,Lev,Num|Numb,Deut|Deu,Josh|Jos,Judg|Jdg|Jud,Ruth,1 Sam,2 Sam,1 Kings|1Ki,2 Kings|2Ki,1 Chron|1Ch,2 Chron|2Ch,Ezra,Neh,Esth|Est,Job,Ps|Psa|Psalm,Prov|Pro,Eccl|Eccles|Ecc,Cant|Song,Isa,Jer,Lam,Ezek|Eze,Dan,Hos,Joel,Amos,Obad,Jonah|Jon,Mic,Nah,Hab,Zeph,Hag,Zech|Zec,Mal,Matt|Mat,Mark|Mar,Luke|Luk,John|Joh,Acts|Act,Rom,1 Cor|1Co,2 Cor|2Co,Gal,Eph,Phil|Php,Col,1 Thess|1Th,2 Thess|2Th,1 Tim|1Ti,2 Tim|2Ti,Tit,Philem|Phm,Heb,Jam|Jas|James,1 Pet|1Pe,2 Pet|2Pe,1 John|1Jo,2 John|2Jo,3 John|3Jo,Jude,Rev'.split(',')
NAME = {a.replace(' ', '').lower(): i for i, l in enumerate(AB) for a in l.split('|') + [BK[i]]}
def roman(s):
    r = {'i': 1, 'v': 5, 'x': 10, 'l': 50, 'c': 100}; n = [r[c] for c in s.lower()]; return sum(-x if i + 1 < len(n) and n[i + 1] > x else x for i, x in enumerate(n))
num = lambda s: int(s) if s.isdigit() else roman(s)
# placed by reading the sentence around them: { (folder, book, link): right link }
HAND = {('mhc2', 'John', 'John 24:15'): 'Joshua 24:15', ('mhc2', 'Romans', 'Romans 3:38'): 'Romans 3:28', ('mhc2', 'Nehemiah', 'Nehemiah 15:15'): 'Jeremiah 15:15', ('mhc2', 'Nehemiah', 'Nehemiah 17:17'): 'Jeremiah 17:17', ('mhc2', 'Ezekiel', 'Isaiah 89:38-39'): 'Psalms 89:38-39', ('mhc2', '2 Chronicles', '2 Kings 22:41-50'): '1 Kings 22:41-50', ('mhc2', 'Judges', 'Ezra 7:35'): 'Ezra 7:3-5', ('mhc2', 'Jeremiah', 'Jeremiah 3:29-37'): 'Jeremiah 4:1-2', ('mhc2', '1 John', '1 John 1:14'): 'John 1:14', ('mhc2', 'Psalms', 'Psalms 132:118'): 'Psalms 132:1-18', ('mhc2', 'Proverbs', 'Psalms 7:24'): 'Proverbs 6:24', ('bar', '1 John', '2 John 2:1'): '1 John 2:1', ('bar', '1 John', '2 John 2:15'): '1 John 2:15', ('cat', 'Matthew', 'Matthew 8:41'): 'Luke 8:41'}
out = collections.defaultdict(list); said = []
for d in ('mhc2', 'cal2', 'bar', 'cat'):
    for f in sorted(glob.glob(f'data/cm/{d}/*.gz')):
        own = int(f.split('/')[-1][:-3]); seen = set()
        for ch, l in json.loads(gzip.open(f).read()).items():
            for x in l:
                for m in re.finditer(r'<a class="uref" data-ref="([^"]*)">(.*?)</a>', x[2]):
                    r = re.match(r'^(.*?) (\d+):(\d+)', m[1]); t = re.sub('<[^>]+>', '', m[2]).replace('\xa0', ' ').strip()
                    if not r or (ch, m[1], m[2]) in seen: continue
                    b, c, v = IX[r[1]], int(r[2]), int(r[3]); ok = has(b, c, v); to = None; tail = ''
                    q = re.match(r'^((?:[1-3I]+ ?)?[A-Za-z]+\.?|) ?([ivxlc]+|\d+)[.:] ?(\d+)(?:-(\d+)| ?, ?(\d+)(?![.:\d]))?', t, re.I); w = re.match(r'^(?:v|ver|verses?)\.? ?(\d+)(?:-(\d+)| ?, ?(\d+)(?![.:\d]))?', t, re.I)
                    if ok and not (d == 'bar' and own != IX['Jude'] and re.match(r'Jud 1:7$', t)): continue
                    if d == 'bar' and r[1] == 'Jude' and re.match(r'Jud ', t): b = IX['Judges']; to = (b, c, v); tail = m[1][r.end():]
                    elif w:
                        if int(ch) and has(own, int(ch), int(w[1])): to = (own, int(ch), int(w[1])); e = int(w[2] or w[3] or 0); tail = f'-{e}' if e > to[2] and has(own, to[1], e) else ''
                    elif q:
                        nm = q[1].strip('. ').replace(' ', '').lower(); nb = own if nm in ('ch', 'chap', 'chapter') else b if nm in ('', 'and', 'see') else NAME.get(nm)
                        if nb is None: 
                            if ok: continue
                        else:
                            z = (nb, num(q[2]), int(q[3]))
                            if ok and (z == (b, c, v) or len(LEN[nb]) == 1 or not has(*z)): continue
                            if has(*z): to = z; e = int(q[4] or q[5] or 0); tail = f'-{e}' if e > z[2] and has(nb, z[1], e) and (q[4] or e == z[2] + 1) else ''
                            elif ok: continue
                    elif ok: continue
                    new = f'{BK[to[0]]} {to[1]}:{to[2]}{tail}' if to else 0
                    new = HAND.get((d, BK[own], m[1]), new)
                    if new == m[1]: continue
                    seen.add((ch, m[1], m[2])); out[f'{d}/{own}'].append([ch, m[1], m[2], new]); said.append((d, BK[own], ch, x[0], m[1], t, new, 'was missing' if not ok else '', re.sub('<[^>]+>', '', x[2][max(0, m.start() - 200):m.start()])[-60:]))
if __name__ == '__main__':
    p = sys.argv[1] if len(sys.argv) > 1 else 'data/cm/fix1.json'; open(p, 'w', encoding='utf-8').write(json.dumps(out, ensure_ascii=False, separators=(',', ':')) + '\n')
    for s in said: print(*s, sep=' | ')
    print(len(said), 'links;', sum(s[6] == 0 for s in said), 'to plain text')
