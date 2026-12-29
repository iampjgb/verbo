# Builds data/conc/g/{first letter code}.json: a Greek or Hebrew word form, without accents or vowel points, to the transliterations used by data/conc/f.
# Built from data/ilx (STEPBible, CC BY 4.0). Usage: python3 -I build/scr.py data
import json,unicodedata,re,os,collections,sys
D=sys.argv[1] if len(sys.argv) > 1 else 'data'
FIN=str.maketrans('ךםןףץς','כמנפצσ')
def fq(t): return re.sub(r'[^a-z]','',''.join(c for c in unicodedata.normalize('NFD',t.lower()) if not unicodedata.combining(c)))
def fold(t):
    t=unicodedata.normalize('NFD',t)
    t=''.join(c for c in t if not (0x300<=ord(c)<=0x36f or 0x591<=ord(c)<=0x5C7))
    t=t.lower().translate(FIN)
    return re.sub(r'[^\u0370-\u03ff\u1f00-\u1fff\u05d0-\u05ea]','',t)
F={}; M=collections.defaultdict(collections.Counter)
for i in range(66):
    for k,ws in json.load(open(f'{D}/ilx/{i}.json')).items():
        for w in ws:
            g=fold(w[0]); t=fq(w[1] or '')
            if not g or not t: continue
            if t[0] not in F: F[t[0]]=json.load(open(f'{D}/conc/f/{t[0]}.json')) if os.path.exists(f'{D}/conc/f/{t[0]}.json') else {}
            if t in F[t[0]]: M[g][t]+=1
S=collections.defaultdict(dict)
for g,c in M.items(): S['%04x'%ord(g[0])][g]=[t for t,_ in c.most_common()]
for f in os.listdir(f'{D}/conc/g'): os.remove(f'{D}/conc/g/{f}')
tot=0
for h,d in S.items():
    s=json.dumps(d,ensure_ascii=False,separators=(',',':')); tot+=len(s.encode()); open(f'{D}/conc/g/{h}.json','w').write(s)
print(len(M),len(S),tot, M[fold('τετέλεσται')], M[fold('אָהַב')])
