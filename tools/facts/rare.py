#!/usr/bin/env python3
"""Builds data/triv-rare1.json: Hebrew and Greek words used ten times or fewer, for the Trivia tab in Study. Run: python3 tools/facts/rare.py
Row: [strong, sound, meaning, 'H'|'G', 'b.c.v b.c.v ...'] one place per use, books from 0.
Counts come from the tagged Hebrew and Greek text (data/ilx) and must match data/conc. Strong's letters A to F are different words that look alike and are counted apart;
later letters are senses of one word and are counted together. Left out: names, numbers, small words, meanings that read badly alone, Aramaic (so little of it that most words look rare),
and spellings that only differ a little from a common word with the same meaning."""
import json,re,os,collections,sys,difflib,unicodedata
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'; J=lambda p:json.load(open(R+p))
IL=[J(f'data/ilx/{b}.json') for b in range(66)]; LX=dict(J('data/lex/G.json')); LX.update(J('data/lex/H.json'))
con=collections.Counter()
for f in os.listdir(R+'data/conc/s'):
    for k,v in J('data/conc/s/'+f).items(): con[f[0]+k.zfill(4)]=v[2]
base=collections.Counter(); at=collections.defaultdict(list); tags=collections.defaultdict(collections.Counter); done=set()
for l in open(R+'tools/facts/words.txt',encoding='utf8'):
    if l[0]!='#' and l.strip(): done.add(l.split('\t')[0])
for b in range(66):
    for r,ws in IL[b].items():
        c,v=map(int,re.split('[.:]',r))
        for w in ws:
            s=w[3] or ''
            if not s: continue
            m=re.match(r'([HG]\d{4,5})([A-Z]?)',s); 
            if not m: continue
            g=m[1]+(m[2] if 'A'<=m[2]<='F' and s[0]=='H' else ''); base[m[1]]+=1; at[g].append((b,c,v)); tags[g][s]+=1
OFF=re.compile(r'\b(semen|copulat|intercourse|testicle|penis|vulva|genital|harlot|whore|rape|ravish|dung|excrement|urin|menstru|prostitut|sodomite|bestial|womb|breast|emission|privates|nakedness|fornicat|castrat|male shaft|crushed)\w*',re.I)
SMALL=set('and but or if not no yes the a an to of in on at by for with from who what which where when how why this that these those he she it they we you i me us him her them his their our your my as so then there here now also very all some any each every other another same one two three four five six seven eight nine ten hundred thousand first second third fourth fifth sixth seventh eighth ninth tenth be thus behold certainly whether above below wholly place thing person deed place live go come give make do take put get have say see be good evil many much hundred thousand hither thither lo alas surely truly how long whence therefore because until before after between under upon within without against near far away again only else together acceptable work sit stand set send bring'.split())
bare=lambda x:''.join(c for c in unicodedata.normalize('NFD',x) if c.isalpha()); gl=lambda x:re.sub(r'^(to|be|to be) ','',x.split(':')[0].strip().lower()); COM=collections.defaultdict(list)
for g,L in at.items():
    if len(L)>10:
        e=LX.get(tags[g].most_common(1)[0][0])
        if e: COM[g[0]+gl(e[3])].append(bare(e[0]))
out=[]; why=collections.Counter()
for g,L in at.items():
    if len(L)>10: continue
    k=g[:5]; t=tags[g].most_common(1)[0][0]; e=LX.get(t) or LX.get(g) or LX.get(k+'G')
    if not e: why['no entry']+=1; continue
    if base[k]!=con.get(k): why['counts differ']+=1; continue
    if re.search(r'-[PLTGC]\b|PN|N:|proper',e[2]) or e[3][:1].isupper() : why['name']+=1; continue
    if len({(LX.get(x) or [0]*4)[3] for x in tags[g]})>1: why['senses']+=1; continue
    m=e[3].strip().replace("'",'’'); m=re.sub(r'^to be ','be ',m)
    if ':' in m: m=m.split(':')[0].strip() if m.split(':')[0].strip()!='to' else ''
    if not m or re.search(r'[(\[;/?|<>\d]',m) or OFF.search(m) or OFF.search(e[4][:60]) or m.lower().replace('to ','') in SMALL or len(m)>32: why['meaning']+=1; continue
    if e[2][:1]=='A': why['aramaic']+=1; continue
    if re.search(r'hundred|thousand|times$|fold$|^to acceptable',m): why['number']+=1; continue
    if any(difflib.SequenceMatcher(None,bare(e[0]),x).ratio()>=.6 for x in COM[g[0]+gl(m)]): why['like a common word']+=1; continue
    if k in done: why['already']+=1; continue
    snd=e[1].split(',')[0].replace('.','').strip()
    if not snd or snd.lower()==m.lower(): why['sound']+=1; continue
    out.append([t,snd,m,g[0],' '.join('%d.%d.%d'%x for x in L)])
json.dump(out,open(R+'data/triv-rare1.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
F=J('data/triv-facts3.json'); have={(b,x[0],x[1]) for b,l in enumerate(F) for x in l if x[1]}
new={tuple(map(int,p.split('.'))) for o in out for p in o[4].split()}
print(len(out),dict(why),'verses',len(new),'with facts',len(new|have),collections.Counter(len(o[4].split()) for o in out),collections.Counter(o[3] for o in out))
