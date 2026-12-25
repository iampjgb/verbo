# The word lists of Check spelling -> data/spell/en1.gz, ph1.gz
#   python3 tools/spell_build.py EXPANDED.json WORDFREQ/data CODESPELL/dictionary.txt data data/spell
# EXPANDED.json: {en, en-gb}: every form in the SCOWL/Hunspell dictionaries (npm dictionary-en, dictionary-en-gb). Word use: wordfreq (CC BY-SA 4.0). Common mistakes: codespell (CC BY-SA 3.0).
# en1: {w: nine strings of words, the most used first, f: {mistake: [corrections]}}   ph1: words of the five Filipino Bibles and common Filipino words, for skipping only
import collections, glob, gzip, json, os, re, sys, msgpack
EXP, WF, CS, DATA, OUT = sys.argv[1:6]
X = json.load(open(EXP)); W = re.compile(r"[A-Za-z\u00c0-\u00ff]+(?:['\u2019-][A-Za-z\u00c0-\u00ff]+)*")
def freq(f):
    L = msgpack.unpackb(gzip.open(f).read(), raw=False); return {w: -i / 100 + 9 for i, b in enumerate(L[1:]) for w in b}   # centibels below 1
FE, FF = freq(WF + '/large_en.msgpack.gz'), freq(WF + '/small_fil.msgpack.gz')
def bible(d):
    c = collections.Counter()
    for f in glob.glob(f'{DATA}/{d}/*.json'): c.update(w.replace('\u2019', "'") for w in W.findall(open(f).read()))
    return c
en = set(x.replace('\u2019', "'") for x in X['en'] + X['en-gb'] if len(x) > 1 or x in 'aAI')
en = {w for w in en if not (w.endswith("'s") and w[:-2] in en)}   # 's is taken off before looking
BE = bible('bsb') + bible('kjv') + bible('web'); 
for w, n in BE.items():
    if w.endswith("'s"): w = w[:-2]
    if w.lower() not in en and w not in en and len(w) > 2: en.add(w if w[0].isupper() and w.lower() not in BE else w.lower())
# words of the study books that no list has: theology, places, peoples. Used three times or more, and not a known mistake
CSB = set(l.split('->')[0].lower() for l in open(CS) if '->' in l); c = collections.Counter(); have = {w.lower() for w in en}
for f in glob.glob(DATA + '/dbt/p*.gz') + glob.glob(DATA + '/tyn/c*.gz') + glob.glob(DATA + '/isbe/c*.gz'): c.update(W.findall(re.sub('[\ue000-\uf8ff]', ' ', gzip.open(f).read().decode().replace('\\n', ' ').replace('\u2019', "'"))))
for w, n in c.items():
    b = w[:-2] if w.endswith("'s") else w
    if '-' in b or len(b) < 5 or b.lower() in have or b.lower() in CSB or not re.fullmatch('[A-Za-z]+', b) or b.isupper(): continue
    if c.get(b, 0) + c.get(b + "'s", 0) + c.get(b.lower(), 0) >= 3 and 'jersua' not in b.lower(): en.add(b if c.get(b.lower(), 0) == 0 else b.lower())
en |= {'churchmate', 'churchmates', 'carpark', 'livestream', 'livestreamed', 'devotionals', 'smartphone', 'WiFi', 'Jollibee', 'GCash', 'Facebook', 'YouTube', 'Messenger', 'groupmate', 'groupmates', 'officemate', 'officemates', 'classmate', 'classmates', 'prayerlist', 'app', 'apps'}
low = {w.lower() for w in en}
T = [[] for _ in range(9)]
for w in en:
    z = FE.get(w.lower(), 0); b = BE.get(w, 0) + BE.get(w.lower(), 0); z = max(z, 4.2 if b > 200 else 3.6 if b > 30 else 3.1 if b > 4 else 0)
    if w[0].isupper() and w.lower() in low and w.lower() in en: continue
    T[max(0, min(8, 8 - int(z)))].append(w)
os.makedirs(OUT, exist_ok=True)
gz = lambda p, o: open(p, 'wb').write(gzip.compress(json.dumps(o, ensure_ascii=False, separators=(',', ':')).encode(), 9, mtime=0))
def front(L):   # each word: how many letters it shares with the one before, then the rest
    L = sorted(L); out, p = [], ''
    for w in L:
        k = 0
        while k < min(len(w), len(p), 35) and w[k] == p[k]: k += 1
        out.append('0123456789abcdefghijklmnopqrstuvwxyz'[k] + w[k:]); p = w
    return ' '.join(out)
fix = {}
KEEP = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'spell_fix.json'))) if os.path.exists('/tmp/sp/keep.json') else None
if KEEP: fix = KEEP
gz(OUT + '/en1.gz', {'w': [front(t) for t in T], 'f': fix})
ph = set()
for d in ('adb', 'asd', 'ceb', 'ilo', 'hil'): ph |= {w.lower() for w in bible(d)}
ph |= {w for w in FF if W.fullmatch(w)}
ph = {w for w in ph if w not in low and len(w) > 1}
bad = set(l.split('->')[0].lower() for l in open(CS) if '->' in l); ph -= {w for w in bad if w in ph and w not in FF}
gz(OUT + '/ph1.gz', front(ph)); print(len(en), [len(t) for t in T], len(ph), len(fix), [os.path.getsize(f'{OUT}/{x}1.gz') // 1024 for x in ('en', 'ph')], 'KB')
