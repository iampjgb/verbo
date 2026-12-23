import json,re,collections,sys,os
R='/home/claude/v3/data/'
V=json.load(open(R+'vix.json'))['v']; FX={i:(n,a) for i,n,a in json.load(open('/tmp/fix/fxn.json'))}
h=open('/home/claude/v3/index.html').read(); t=re.search(r"const BLN = \{\}; '([^']+)'",h).group(1)
BLN={x.split(' ',1)[0]:x.split(' ',1)[1].split(',') for x in t.split(';')}
cl=lambda n:re.sub(r'\s*\(.*\)\s*$','',n).strip()
def names(tg):
    f=FX.get('f'+tg)
    if not f: return []
    l=[f[0]]+([f[1]] if f[1] else [])+(BLN.get(tg[1:],[]) if tg[0]=='p' else [])
    return list(dict.fromkeys(cl(x) for x in l if len(cl(x))>2 and cl(x)[0].isupper()))
ND=collections.defaultdict(list)
for i in FX:
    if i[1] in 'pl' and i not in('fp995','fp1217'):
        for n in names(i[1:]): ND[n].append(i[1:])
L="A-Za-z\u00C0-\u024F"
def run(ver):
    B=[json.load(open(R+f'{ver}/{i}.json')) for i in range(66)]
    low=collections.Counter(w for b in B for c in b.values() for v in c for w in re.findall(r"\b[a-z]{3,}\b",str(v)))
    rx=re.compile(f'(?<![{L}])('+'|'.join(re.escape(n) for n in sorted(ND,key=len,reverse=True))+f')(?![{L}])')
    st=collections.Counter(); ex=collections.defaultdict(collections.Counter); smp=collections.defaultdict(list)
    for b in range(66):
        for c,vs in B[b].items():
            ch=V.get(f'{b}.{c}',{}); T={int(v):[x for x in t.split() if x[0] in 'pl'] for v,t in ch.items()}
            cn=collections.defaultdict(lambda:collections.defaultdict(list))
            for v,l in T.items():
                for tg in l:
                    for n in names(tg): cn[n][tg].append(v)
            for i,tx in enumerate(vs,1):
                for m in rx.finditer(str(tx)):
                    n=m.group(1); here=[x for x in T.get(i,[]) if n in names(x)]
                    if here: k='verse'
                    elif len(cn[n])==1: k='chapter'
                    elif len(cn[n])>1: k='chap-ambig'
                    elif low[n.lower()]>0: k='commonword'
                    elif len(ND[n])==1: k='unique'
                    else: k='ambig'
                    st[k]+=1; ex[k][n]+=1
                    if k in('unique','chapter') and len(smp[k,n])<2: smp[k,n].append(f'{b}.{c}:{i}')
    print(ver,dict(st))
    for k in ('chapter','chap-ambig','unique','ambig','commonword'): print('  ',k,ex[k].most_common(28))
if __name__=='__main__':
    run('bsb'); run('kjv')
