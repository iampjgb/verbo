"""Builds data/who.json: a one-line answer to "who or what is this?" for the people and places of data/fact.json (+ data/map/places.json),
and the summaries that data/sum lacks (tools/who_extra.py).
python3 tools/who_build.py <ubs-open-license folder> <ACAI folder>   (from the repository root)
Order: UBS dictionaries (Hebrew v0.9.4, Greek v1.1) -> ACAI -> Verbo's own family facts -> nothing (the app shows the verse).
A line is kept only if the entry shares its verses with the person or place; ACAI lines must also name only people and places found in those chapters."""
import collections, glob, json, re, sys
sys.path.insert(0, 'tools')
from things_versif import eng
from who_extra import SUM, ALIAS, LINE, DROP, RANGE
UBS, ACAI = sys.argv[1], sys.argv[2]; REPORT = len(sys.argv) > 3
F = json.load(open('data/fact.json')); PX = json.load(open('data/map/places.json')); PR = json.load(open('data/prof.json')); BK = json.load(open('tools/books.json'))
L = {'p': F['p'], 'l': F['pl'] + PX['x']}
norm = lambda s: re.sub(r'[^a-z]', '', re.sub(r'\(.*?\)', '', s.lower()))
bare = lambda s: re.sub(r'\s*\(.*?\)\s*$', '', s)
BIB = {}
def chap(b, c):
    if (b, c) not in BIB: BIB[(b, c)] = ''
    return BIB[(b, c)]
import os
for v in ('bsb', 'kjv'):
    for b in range(66):
        for c, t in json.load(open(f'data/{v}/{b}.json')).items(): BIB[(b, int(c))] = BIB.get((b, int(c)), '') + ' ' + ' '.join(t)
def refs(r, heb):
    b, c, v = int(r[:3]) - 1, int(r[3:6]), int(r[6:9]); return tuple(eng(b, c, v)) if heb else (b, c, v)
N = []
for f, heb in (('hebrew/JSON/UBSHebrewDic-v0.9.4-en.JSON', 1), ('greek/JSON/UBSGreekNTDic-v1.1-en.JSON', 0)):
    for e in json.load(open(f'{UBS}/dictionaries/{f}')):
        for b in e.get('BaseForms') or []:
            for m in b.get('LEXMeanings') or []:
                dm = [d if isinstance(d, str) else d.get('Domain', '') for d in m.get('LEXDomains') or []]
                if not any('Name' in d for d in dm): continue
                s = (m.get('LEXSenses') or [{}])[0]
                N.append({'dm': dm, 'd': s.get('DefinitionShort') or s.get('DefinitionLong') or '', 'g': s.get('Glosses') or [], 'R': {refs(r, heb) for r in m.get('LEXReferences') or []}})
byref = collections.defaultdict(list)
for i, n in enumerate(N):
    for r in n['R']: byref[r].append(i)
def say(d):
    unsure = bool(re.match(r'\W*(Meaning unsure|Text uncertain|Uncertain)', d)); d = re.sub(r'\{[A-Z]:([^<}]*)(?:<[^>]*>)?\}', r'\1', d); d = re.sub('[\u034f\u200b]', '', d)
    d = re.sub(r'\s*\(derivative of[^)]*\)\s*', '', d); d = re.sub('≈.*$', '', d); d = re.sub(r'\s+', ' ', d)
    if '=' in d[:60]:
        d = d[d.index('=') + 1:]; o = []
        for x in [x.strip(' ;,') for x in re.split('[◄►;]', d) if x.strip(' ;,')]:
            for a, b in ((r'^(tribe|clan|descendants?) of', r'of the \1 of'), (r'^of the descendants? of', 'descendant of'), (r'^time of (?=[A-Z])', 'in the time of '), (r'^time of king', 'in the time of King'), (r'^time of prophet', 'in the time of the prophet'), (r'^time of', 'in the time of'), (r'^time (after|before|during)', r'\1'),
                         (r'\b(after|before|during) exile\b', r'\1 the exile'), (r'^territory of', 'in the territory of'), (r'\bking (?=[A-Z][a-z]+)', 'King '), (r'\bwall of J', 'the wall of J'), (r'\bprophet (?=[A-Z])', 'the prophet '), (r'\bthe the\b', 'the')): x = re.sub(a, b, x)
            o.append(x)
        if len(o) > 1 and re.fullmatch(r'(man|woman|person|location|name of location|name of man|name of woman)', o[0]): o = o[1:]
        elif o[0] == 'man of God': o[0] = 'prophet'
        t = ', '.join(o)
    else: t = re.sub(r'^(the|an?) ', '', d.strip())
    for a, b in ((r'^man,? (?=also|whose|son|father)', ''), (r'of the tribe of Levi, (Levites?|priests?|high priest)', r'\1'), (r'^(town|city|village|mountain|valley|river|region|place|fortress|district|hill|plain|spring|well), (located )?(?=in |on |near |at |of |between |east|west|north|south|along|close)', r'\1 '),
                 (r'\blocated in\b', 'in'), (r'\bin in\b', 'in'), (r'[=◄►]', ''), (r'\s*,(\s*,)+', ','), (r'\s+', ' '), (r'\s+([,.;])', r'\1')): t = re.sub(a, b, t)
    for a, b in ((r'^also known as [\w’\'-]+,? ?', ''), (r'(?i)^(man|woman), (?=\w)', ''), (r'high-priest', 'high priest'), (r' or \(?:', ' or')): t = re.sub(a, b, t.strip(' .,;:'))
    t = re.sub(r',? ?(generally regarded as being the same as|; see|but see|see)( also)? [^A-Za-z(]*[\u0370-\u1fff\u0590-\u05ff].*$', '', t); t = re.sub(r' ?[\u0590-\u05ff]+', '', t); t = re.sub(r'^(Son|Daughter) of ((?:King )?[A-Z][\w’\'-]+), (?:son|daughter) of (?=[A-Z])', lambda m: f'{m[1]} of {m[2]}, grand{m[1].lower()} of ', t); t = re.sub(r'[Dd]ecend', lambda m: m[0][0] + 'escend', t)
    if re.search('[\u0370-\u03ff\u1f00-\u1fff]', t): return ''
    t = t.strip(' .,;:'); return (t[:1].upper() + t[1:] + (' (uncertain)' if unsure else '')) if t else ''
def short(t):
    t = re.sub(r'\s*[,;]?\s*\(?\bapparatus\b\)?', '', t); t = re.sub(r'\s*\((?=[^)]*\d{14})[^)]*\)?|\s*\([^)]*[\u0370-\u03ff\u1f00-\u1fff][^)]*\)', '', t)
    t = re.sub(r'\b(\d{3})(\d{3})(\d{3})\d{5}\b', lambda m: f'{BK[int(m[1]) - 1]} {int(m[2])}:{int(m[3])}', t); t = re.sub(r'^\((?:[^)]*)\) ?', '', t)
    t = re.sub(r'^(Man and |Man, |Man \([^)]*\), )?[Tt]ribe, and territory, ', '', t); t = re.sub(r'^Man and tribe, ', '', t); t = re.sub(r'^And [A-Z][\w’-]+, ', '', t); t = re.sub(r'^Name or title of man, ', '', t); t = re.sub(r',? ?(or, )?according to \d{10,}( of \w+)?', '', t); t = re.sub(r'^(?:[A-Z]\w+ (?:[A-Z]\w+ )?(?:the )?[A-Z]\w+), (?=son |the |one )', '', t)
    t = re.sub(r' ?\[\w\]', '', t); t = re.sub(r' ?\(ABD\)| ?\(Edom of the OT\)', '', t); t = re.sub(r'^Of the (tribe|clan) of', r'From the \1 of', t); t = re.sub(r'^Along (the )?route of (the )?exodus', 'Stop on the route of the exodus', t); t = re.sub(r'\bsea of G', 'Sea of G', t)
    t = re.sub(r'^(An?|The) (?=[a-z])', '', t); t = re.sub(r'^[Ww]hose ', 'His ', t); t = re.sub(r', repairer of', ', who repaired', t); t = re.sub(r'^Literally: [^,]*, ', '', t)
    t = t.replace('fives cities', 'five cities').replace('decendants', 'descendants').replace("'", '’')
    while len(t) > 150 and ', ' in t[40:]: t = t[:t.rindex(', ')]
    if len(t) > 170: t = t[:165].rsplit(' ', 1)[0] + '…'
    return t[:1].upper() + t[1:]
PEOPLE = lambda dm: any('People' in d or 'Person' in d or 'Deit' in d or 'Supernatural' in d for d in dm)
PLACE = lambda dm: any(w in d for d in dm for w in ('Location', 'Landform', 'Construction', 'Waterbod', 'Persons and Places', 'Groups'))
def refset(x): return {tuple(map(int, r.split('.'))) for r in x[3]}
MATCH = {}
def ubs(k, i):
    x = L[k][i]; R = refset(x); al = {norm(x[0])} | ({norm(a) for a in PR['p'][i].get('a') or []} if k == 'p' else set()); best = []
    for n in {j for r in R for j in byref[r]}:
        e = N[n]
        if not (PEOPLE if k == 'p' else PLACE)(e['dm']): continue
        g = {norm(a) for a in e['g']}; same = 2 if norm(x[0]) in g else 1 if al & g or any(a[:4] == b[:4] for a in al for b in g if len(a) > 3 and len(b) > 3) else 0
        if not same: continue
        o = len(R & e['R']); best.append((same, o / len(R | e['R']), o / min(len(R), len(e['R'])), o, n))
    best.sort(reverse=True); return best
def names(t): return [w for w in re.findall(r"[A-Z][a-z’'\-]{2,}(?:-[a-zA-Z]+)?", t)]
OK = set('After Before During From Son Sons Daughter Father Mother Brother Sister Wife King Kings Queen Levite Levites Israelite Israelites Israel Judah Jerusalem God Jesus Christ Paul David Solomon Bible Testament New Old Hebrew Greek Jewish Jew Jews Roman Babylon Babylonian Persia Persian Egypt Egyptian Assyria Assyrian Canaan Canaanite Christian Apostle Priest The His Her One Also Head Family Man Woman Name Prophet Town City Village Place Region Mountain River Descendant Ancestor Leader Official Time Lord Exodus Book Dead Sea Jordan Sinai Negev Galilee Asia Minor Syria Moses Joshua'.split())
OK |= set('Benjamite Benjaminite Baptist Ammonite Egyptians Judean Chronicles Romans Proverbs Isaiah Genesis Moabite Edomite Philistine Philistines Midianite Ezra Nehemiah Esther Ephraim Benjamin Manasseh Mysia Tigris Euphrates Naphtali Zebulun Dan Gad Asher Reuben Simeon Issachar Bethel Edom Moab Ammon Philistia Phoenicia Lebanon Aram Arabia Samaria Judea Transjordan Shephelah Israelites Hebron Damascus Euphrates Mesopotamia Italy Greece Macedonia Achaia Cyprus Crete Gilead Bashan Arabah Jezreel Persians Jehoiachin Ahasuerus Sea Galilee Valley Gaza Bethlehem Jericho'.split())
def strange(k, i, t):
    ch = {(b, c) for b, c, v in refset(L[k][i])}; tx = ' '.join(BIB.get(q, '') for q in ch).lower(); me = {norm(L[k][i][0])}
    return [w for w in names(t)[0:] if w not in OK and w.lower().rstrip('’\'s') not in tx and w.lower() not in tx and norm(w) not in me and norm(w)[:4] != next(iter(me))[:4] and t.index(w) > 0]
A = {'p': collections.defaultdict(list), 'l': collections.defaultdict(list)}
for k, d in (('p', 'people'), ('l', 'places'), ('p', 'deities'), ('l', 'groups')):
    for f in glob.glob(f'{ACAI}/{d}/json/*.json'):
        a = json.load(open(f)); e = a['localizations'].get('eng', {}); t = ((e.get('descriptions') or [{}])[0].get('description') or '').strip()
        R = {(int(r[:2]) - 1, int(r[2:5]), int(r[5:8])) for r in (a.get('references') or []) + (a.get('key_references') or []) if r[:8].isdigit() and int(r[:2]) < 67}
        X = {'roles': [q for q in a.get('roles') or []], 'tribe': (a.get('tribe') or '')}
        for n in {norm(q) for q in [e.get('preferred_label') or ''] + (e.get('alternate_labels') or []) if q}: A[k][n].append((R, t, X))
def acai(k, i):
    R = refset(L[k][i]); b = []
    for r, t, X in A[k].get(norm(L[k][i][0]), []):
        o = len(R & r)
        if o and t: b.append((o / min(len(R), len(r)), o / len(R | r), t, X))
    b.sort(key=lambda z: z[:3], reverse=True); return b[0] if b and b[0][0] >= .5 else None
def tidy(k, i, t):   # ACAI: drop the repeated name and "mentioned in ..." so it reads like the other lines
    n = re.escape(bare(L[k][i][0])); t = re.sub(r'\s*\([^)]*\)', '', t).strip(' .')
    if k == 'p':   # other spellings, book names and guesses about the period add nothing; ACAI's periods for the lists in 1 Chronicles are not safe
        t = re.sub(r",? (?:also )?(?:called|known as) [A-Z][\w'’-]+(?:(?: or|,|, or| and) [A-Z][\w'’-]+)*,?(?= (?:was|is)|$)", '', t); t = re.sub(r"^[A-Z][\w'’-]+,? (?:was|is|,) ?(?:an? |the )?(?:an unnamed )?", '', t)
        t = re.sub(r",? (?:inferred|mentioned|referenced|noted|first mentioned)[^,]*? in (?:\d )?[A-Z][a-z]+(?: \d+:\d+)?,?", '', t); t = re.sub(r" according to (?:Luke|Matthew)['’]s gospel", '', t)
        if L[k][i][3][0].split('.')[0] in ('12', '13'): t = re.sub(r",? (?:who )?(?:lived |living |lives )?(?:at |during |in |before |from )(?:the )?(?:time of )?(?:the )?(?:Israel['’]s )?(?:divided kingdom|united kingdom|Monarchy|exile and return|Egypt and the wilderness)", '', t)
    t = re.split(r'(?<=[a-z])\. (?=[A-Z])|; ', t)[0]
    t = re.sub(rf"^{n}(,? (?:was|is)|,(?= )) ?(?:an? |the )?", '', t); t = re.sub(r"^(?:An? |The )", '', t)
    t = re.sub(r",? (?:and is |and |who is |is )?(?:only |first )?(?:mentioned|referenced|named|listed)(?: only)? in (?:the book of )?(?:\d )?[A-Z][a-z]+(?: \d+(?::\d+)?)?(?:–\d+)?", '', t); t = t.strip(' .,;'); return t[:1].upper() + t[1:]
def fam(k, i):
    if k == 'l': return ''
    p = PR['p'][i]; nm = lambda j: bare(L['p'][j][0]); w = L['p'][i][4] == 'Female'; o = []
    if p.get('f'): o.append(('Daughter' if w else 'Son') + ' of ' + nm(p['f'][0]))
    elif p.get('m'): o.append(('Daughter' if w else 'Son') + ' of ' + nm(p['m'][0]))
    if w and p.get('hs'): o.append('wife of ' + nm(p['hs'][0]))
    if len(o) < 2 and p.get('c'): c = [nm(j) for j in p['c'][:2]]; o.append(('mother' if w else 'father') + ' of ' + ' and '.join(c))
    if not o and p.get('sib'): o.append(('sister' if w else 'brother') + ' of ' + nm(p['sib'][0]))
    t = ', '.join(o); return t[:1].upper() + t[1:]
out = {'src': 'u: UBS Dictionary of Biblical Hebrew v0.9.4 and UBS Greek New Testament Dictionary v1.1, © United Bible Societies, CC BY-SA 4.0, reworded. a: ACAI, © Mission Mutual, CC BY-SA 4.0, shortened. f: Theographic Bible Metadata, CC BY-SA 4.0. v: written for Verbo.', 'p': {}, 'l': {}, 's': {}}
cnt = collections.Counter(); rep = []
for k in 'pl':
    for i, x in enumerate(L[k]):
        key = f'f{k}{i}'
        if key in LINE: out[k][i] = [LINE[key], 'v']; cnt[k, 'v'] += 1; continue
        t = src = ''; b = ubs(k, i)
        if b and key not in DROP:
            s, jac, con, o, n = b[0]; u = say(N[n]['d']); sure = (con >= .8 or jac >= .5) and (s == 2 or con >= .8) or (s == 2 and con >= .19 and not any(z[4] != n and z[0] == 2 and z[3] >= o for z in b[1:]))
            vague = re.match(r'(?i)(name of various|after the exile$|various|several|different) |(man|woman|person|location|town|city|place|name)$', u) or len(u) < 4
            if sure and not vague and '{' not in u: t, src = u, 'u'
            elif REPORT and not sure: rep.append(('weak', key, x[0], x[3][:2], f'{jac:.2f} {con:.2f}', u))
        if not t:
            a = acai(k, i)
            ff = fam(k, i)
            if k == 'l' and a and key not in DROP: t, src = tidy(k, i, a[2]), 'a'
            elif k == 'p' and key not in DROP:
                y = tidy(k, i, a[2]) if a else ''; X = a[3] if a else {'roles': [], 'tribe': ''}
                tr = re.sub(r'.*:|\.\d+$', '', X['tribe'] if isinstance(X['tribe'], str) else (X['tribe'] or [''])[0]); tr = tr if tr in ('Reuben', 'Simeon', 'Levi', 'Judah', 'Dan', 'Naphtali', 'Gad', 'Asher', 'Issachar', 'Zebulun', 'Joseph', 'Ephraim', 'Manasseh', 'Benjamin') else ''; ro = [q for q in X['roles'] if q not in ('Leader', 'Patriarch', 'Matriarch', 'Relative of Jesus', 'Royal Family Member', 'Disciple')][:1]
                fact = ', '.join(([ro[0].capitalize()] if ro else ['Levite'] if tr == 'Levi' else []) + ([ff[0].lower() + ff[1:] if (ro or tr == 'Levi') else ff] if ff else []) + ([f'from the tribe of {tr}'] if tr and tr != 'Levi' else []))
                fact = fact[:1].upper() + fact[1:]
                clean = y and 12 < len(y) <= 120 and not strange(k, i, y) and not re.search(r"(?i)\b(is|was|were|as the|and$|living|lived|only|noted|during|time of|called|known|unnamed)\b|(is|and|as|for)$|^Man |^Woman ", y)
                if clean and len(y) > len(fact): t, src = y, 'a'
                elif fact: t, src = fact, 'f' if not (ro or tr) else 'a'
                elif y and REPORT: rep.append(('acai?', key, x[0], x[3][:2], x[2], y))
        if k == 'p' and not (src == 'u') and x[3] and x[2] < 4:
            b0, c0, v0 = map(int, x[3][0].split('.')); q = [z[4] for z in RANGE if z[0] == b0 and z[1] == c0 and z[2] <= v0 <= z[3]]
            if q and (not t or len(t) < 9): t, src = q[0], 'v'
        t = short(t); cnt[k, src or '-'] += 1
        if t: out[k][i] = [t, src]
        if REPORT and src == 'u':
            st = strange(k, i, t)
            if st: rep.append(('ubs-names', key, x[0], x[3][:2], st, t))
out['s'] = {k: [v, []] for k, v in SUM.items()}
S = {}
for f in glob.glob('data/sum/*.json'): S.update(json.load(open(f)))
for a, b in ALIAS.items(): out['s'][a] = S[b]; out[a[1]][int(a[2:])] = out[b[1]][int(b[2:])]
json.dump(out, open('data/who.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(dict(cnt), 'extra summaries', len(out['s']), os.path.getsize('data/who.json') // 1024, 'KB')
if REPORT: json.dump(rep, open(sys.argv[3], 'w'), ensure_ascii=False)
