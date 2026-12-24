# the whole Greek New Testament and Hebrew Old Testament as plain text, for phrase search; made from data/ilx
import json, os, unicodedata
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')
def plain(w): return unicodedata.normalize('NFC', ''.join(c for c in unicodedata.normalize('NFD', w) if not ('\u0591' <= c <= '\u05af' or c in '\u05bd\u05bf\u05c0\u05c4\u05c5')))
os.makedirs(os.path.join(R, 'orig'), exist_ok=True)
for name, books in (('ot', range(0, 39)), ('nt', range(39, 66))):
    out = {}
    for b in books:
        d = json.load(open(os.path.join(R, 'ilx', str(b) + '.json'), encoding='utf8')); t = out[b] = {}
        for k, ws in d.items(): t[k] = plain(' '.join(x[0] for x in ws if x[0]))
    json.dump(out, open(os.path.join(R, 'orig', name + '.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
