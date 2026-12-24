#!/usr/bin/env python3
"""Builds data/triv-facts3.json (one list a book) for the Trivia tab in Study. Run from anywhere: python3 tools/facts/build.py
Row: [chapter, verse, kind, text, ref]  kind: d did you know, w original word, m measure, n name, r repeated word.  {l|x} {v|x} {g|x} in text = cm, litres, grams, shown in the reader's own units.
d: facts.txt, every one checked against the verse that backs it.  w: words.txt lists the Strong's numbers kept after reading them; each must occur once in the interlinear AND once in the KJV concordance.
r (verse 0): the word a chapter uses most compared with every other chapter.  m: numbers read from the BSB text times data/measure.json.  n: data/gen/mean1.json, lexicon meanings only, the three rarest names of a chapter."""
import json,re,os,collections,unicodedata,sys
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'; J=lambda p:json.load(open(R+p))
NM='Genesis,Exodus,Leviticus,Numbers,Deuteronomy,Joshua,Judges,Ruth,1 Samuel,2 Samuel,1 Kings,2 Kings,1 Chronicles,2 Chronicles,Ezra,Nehemiah,Esther,Job,Psalms,Proverbs,Ecclesiastes,Song of Solomon,Isaiah,Jeremiah,Lamentations,Ezekiel,Daniel,Hosea,Joel,Amos,Obadiah,Jonah,Micah,Nahum,Habakkuk,Zephaniah,Haggai,Zechariah,Malachi,Matthew,Mark,Luke,John,Acts,Romans,1 Corinthians,2 Corinthians,Galatians,Ephesians,Philippians,Colossians,1 Thessalonians,2 Thessalonians,1 Timothy,2 Timothy,Titus,Philemon,Hebrews,James,1 Peter,2 Peter,1 John,2 John,3 John,Jude,Revelation'.split(',')
B=[J(f'data/bsb/{b}.json') for b in range(66)]; IL=[J(f'data/ilx/{b}.json') for b in range(66)]
def P(r): b,x=r.rsplit(' ',1); c,v=x.split(':'); return NM.index(b),int(c),int(v)
def T(r): b,c,v=P(r); return B[b][str(c)][v-1]
out=[[] for _ in range(66)]; bad=[]
# d
for l in open(R+'tools/facts/facts.txt',encoding='utf8'):
    if l[0]=='#' or not l.strip(): continue
    a,t,r,m=l.rstrip('\n').split('|'); x=T(r or a).lower(); T(a); miss=[w for w in m.split(';') if w and w.lower() not in x]
    if miss: bad.append((a,miss))
    b,c,v=P(a); out[b].append([c,v,'d',t,r])
# w
cnt=collections.Counter(w[3][:5] for b in IL for ws in b.values() for w in ws if w[3]); LX={'G':J('data/lex/G.json'),'H':J('data/lex/H.json')}
con={}
for f in os.listdir(R+'data/conc/s'):
    for k,v in J('data/conc/s/'+f).items(): con[f[0]+k.zfill(4)]=v[2]
keep={}
for l in open(R+'tools/facts/words.txt',encoding='utf8'):
    if l[0]!='#' and l.strip(): a=l.rstrip('\n').split('\t'); keep[a[0]]=a[1]
seen=set()
for b in range(66):
    for r,ws in IL[b].items():
        hit=[]
        for w in ws:
            s=(w[3] or '')[:5]
            if s in keep:
                if cnt[s]!=1 or con.get(s)!=1: bad.append((s,'not once')); continue
                e=[v for k,v in LX[s[0]].items() if k[:5]==s][0]; hit.append((e[1].split(',')[0].replace('.',''),keep[s],e[2][0])); seen.add(s)
        if not hit: continue
        c,v=map(int,r.split(':')); lang='Greek' if b>38 else 'Aramaic' if hit[0][2]=='A' else 'Hebrew'; tt='New' if b>38 else 'Old'
        if len(hit)==1: t=f'The {lang} word {hit[0][0]} (“{hit[0][1]}”) is found only here in the {tt} Testament.'
        else: x=[f'{h[0]} (“{h[1]}”)' for h in hit]; t=f'These {lang} words are found only here in the {tt} Testament: '+(', '.join(x[:-1])+' and '+x[-1])+'.'
        out[b].append([c,v,'w',t,''])
if set(keep)-seen: bad.append(('unused',sorted(set(keep)-seen)[:9]))
# m
M=J('data/measure.json'); U={}
for k in('l','v'):
    for u in M[k]: U[u[1].lower()]=U[u[2].lower()]=(k,u[3])
for s,g in(('shekel',11.4),('talent',34200),('mina',570)): U[s]=U[s+'s']=('g',g)
for x in('mile','miles','reed','reeds','finger','fingers','sabbath day’s journey'): U.pop(x,None)   # reed and finger are nearly always the plant and the hand
W={w:i for i,w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split())}
W.update({w:(i+2)*10 for i,w in enumerate('twenty thirty forty fifty sixty seventy eighty ninety'.split())}); W.update({'a':1,'an':1})
def num(s):
    s=s.lower().replace(',',''); half=0
    if s=='half a': return .5
    if ' and a half' in s: half=.5; s=s.replace(' and a half','')
    n=tot=0
    for w in re.split(r'[\s-]+',s):
        if w=='and': continue
        if w.isdigit(): n+=int(w)
        elif w=='hundred': n=(n or 1)*100
        elif w=='thousand': tot+=(n or 1)*1000; n=0
        else: n+=W[w]
    return tot+n+half
nw=r'(?:\d[\d,]*|'+'|'.join(sorted(W,key=len,reverse=True))+r'|hundred|thousand)'
RX=re.compile(r'\b((?:half a|'+nw+r'(?:[\s-]+(?:and\s+)?'+nw+r')*(?:\s+and a half)?))\s+(?:(?:long|short|more)\s+)?('+'|'.join(sorted(U,key=len,reverse=True))+r')\b( and a half| and a span)?',re.I)
for b in range(66):
    if b==25: SK={40,41,42,43,45,46,47,48}
    else: SK=set()
    for c,vs in B[b].items():
        if int(c) in SK: continue   # Ezekiel's temple uses the long cubit
        done=set()   # a quantity is explained once a chapter
        for i,t in enumerate(vs):
            got=[]
            for m in RX.finditer(t):
                try: q=num(m[1])
                except KeyError: continue
                k,u=U[m[2].lower()]
                if re.match(r'(hundred|thousand)\b',m[1],re.I): continue
                if m[1].lower() in('a','an') and re.search(r'(\bof|tenths?|third|quarter|fourth|half) $',t[:m.start()],re.I): continue   # a tenth of an ephah
                if b>38 and m[2].lower().startswith('span'): continue
                if b>38 and k=='g' and not(b==65): continue   # in the New Testament talents and minas are money
                x=q*u; tail=m[3] or ''
                if 'half' in tail: x+=u/2
                if 'span' in tail: x+=22.85
                if q<1 and k=='g': continue
                s=m[0]; s=s[0].lower()+s[1:]
                
                if (k,round(x,1)) not in done: done.add((k,round(x,1))); got.append((s,k,round(x,2),q))
            if got:
                got=got[:4]; f=lambda g:'{%s|%s}'%(g[1],g[2])
                one=('weighs' if got[0][3]<=1 else 'weigh') if got[0][1]=='g' else 'is' if got[0][3]<2 else 'are'
                x=got[0][0]; x=x[0].upper()+x[1:]
                out[b].append([int(c),i+1,'m',f'{x} {one} about {f(got[0])}'+''.join(f'; {g[0]}, {f(g)}' for g in got[1:])+'.',''])
# n
mean=J('data/gen/mean1.json')['n']; PR=J('data/prof.json')['p']; NA=J('data/fact.json')['p']; ix=[(b,c,v+1) for b in range(66) for c in range(1,len(B[b])+1) for v in range(len(B[b][str(c)]))]
ch=collections.defaultdict(dict)
for i,p in enumerate(PR):
    m=mean.get(str(i)); 
    if not m or m[4]!='L' or not p: continue
    nm=re.sub(r' \(.*| the (?!Great).*','',NA[i][0]).strip(); a=0; V=p.get('v') or []
    if ' ' in nm: continue
    for k,d in enumerate(V):
        a=d if k==0 else a+d
        if a>=len(ix): break
        b,c,v=ix[a]
        if re.search(r'\b'+re.escape(nm)+r'\b',B[b][str(c)][v-1]) and (nm not in ch[(b,c)] or ch[(b,c)][nm][1]>v): ch[(b,c)][nm]=(len(V),v,m)
NC=0   # rude to read cold, garbled in the lexicon, or at odds with the meaning Genesis itself gives
SKIP=set('Ahisamach Arad Hamor Zeruah Cushi Amorite Hivite Ben-hadad Hoshaiah Immer Anammelech Tubal Ephraim Elihu Asshur Baanah Baana Bigtha Bigthana Parshandatha Gareb Hur Mahlah Merodach-baladan Athaiah On Ur Ishbi-benob'.split())
own={(b,c):' '.join(r[3] for r in out[b] if r[0]==c and r[2]=='d') for b in range(66) for c in range(1,len(B[b])+1)}
for (b,c),d in ch.items():
    for nm,(n,v,m) in sorted(d.items(),key=lambda x:(x[1][0],x[1][1]))[:3]:
        if m[0].lower()==nm.lower() or nm in own[(b,c)] and ('means' in own[(b,c)] or 'sounds' in own[(b,c)]): continue
        g=m[0].split('|')[0].strip().replace("'",'’')
        if nm in SKIP or m[0] in('servant of Nebo','I will overtop') or re.search(r'[(;?/]',g): continue
        out[b].append([c,v,'n',f'The name {nm} means “{g}”.','']); NC+=1
# r: the word a chapter uses more than any other chapter does (BSB text, lower-case words, five times or more, no ties)
ST=set('that with they them their this then have from will were your what when there which into unto upon would shall said also those these been before after because about some such than very over under here where who whom whose only even more must should could being each every other another itself himself themselves yourself yourselves myself ourselves between against through among without within until while toward towards away back down along again nor not and the for you his her him she its our ours out but all are was had has may can did does let one two too any own yet who how why say says saying came come went gone made make give given take taken put set according therefore however like just both many much became become left gave still off cannot saw first second end surely room half going whatever things thing once open choose high forward beyond king’s man’s name whole coming form new man men people hand great off time still better knowledge’ know see speak accept offered received receives performed standing fell respond belongs whoever'.split())
wc={}
for b in range(66):
    for c,vs in B[b].items():
        for w,n in collections.Counter(x for x in re.findall(r"[A-Za-z’-]+",' '.join(vs)) if x.islower() and len(x)>2 and x not in ST).items(): wc.setdefault(w,[]).append((n,b,int(c)))
best={}
for w,L in wc.items():
    L.sort(reverse=True); n,b,c=L[0]
    if n<5 or len(L)>1 and L[1][0]==n or len(L)<3: continue
    sc=n*(1+len(L)**-.5)
    if (b,c) not in best or best[(b,c)][0]<sc: best[(b,c)]=(sc,w,n)
for (b,c),(sc,w,n) in best.items(): out[b].append([c,0,'r',f'This chapter has the word “{w}” {n} times, more than any other chapter in the Bible.',''])
O='rmdwn'
for b in range(66):
    out[b].sort(key=lambda r:(r[0],r[1],O.index(r[2]))); pass
json.dump(out,open(R+'data/triv-facts3.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
A=[(b,)+tuple(r) for b in range(66) for r in out[b]]
print(len(A),'facts',collections.Counter(r[3] for r in A),'chapters',len({r[:2] for r in A}),'verses',len({r[:3] for r in A}),'KB',os.path.getsize(R+'data/triv-facts3.json')//1024)
if bad: print('PROBLEMS',bad); sys.exit(1)
