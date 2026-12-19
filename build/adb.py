# Builds data/adb/{book}.json, Ang Dating Biblia (Philippine Bible Society, 1905, public domain),
# from scrollmapper/bible_databases sources/tl/TagAngBiblia/TagAngBiblia.json.
# Same layout as data/kjv: {"chapter": ["verse 1 text", ...]}. Book order is the app's (Genesis = 0).
# Usage: python3 -I build/adb.py TagAngBiblia.json data/adb
import sys, os, json
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
books = json.load(open(src, encoding='utf-8'))['books']
assert len(books) == 66
for i, b in enumerate(books):
    o = {}
    for ch in b['chapters']:
        arr = [''] * max(v['verse'] for v in ch['verses'])
        for v in ch['verses']: arr[v['verse'] - 1] = v['text'].strip()
        o[str(ch['chapter'])] = arr
    json.dump(o, open(os.path.join(out, '%d.json' % i), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
