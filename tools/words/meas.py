import json,re
from collections import defaultdict
R='/home/claude/v3/'
W={'finger':['H676'],'hand':['H2948','H2947'],'span':['H2239'],'cubit':['H520','H521','G4083'],'reed':['H7070'],'fathom':['G3712'],'stadion':['G4712'],'milion':['G3400'],
 'log':['H3849'],'kab':['H6894'],'omer':['H6016'],'hin':['H1969'],'seah':['H5429','G4568'],'ephah':['H374'],'bath':['H1324','H1325','G943'],'homer':['H2563'],'kor':['H3734','G2884'],'choinix':['G5518'],'metretes':['G3355'],'issaron':['H6241'],'lethek':['H3963'],'sheqts':['H7991'],'xestes':['G3582'],'modios':['G3426']}
inv={k:m for m,l in W.items() for k in l}; V=defaultdict(dict); T={}
def tx(b,c,v):
    if b not in T: T[b]=json.load(open(R+f'data/bsb/{b}.json'))
    return re.sub('<[^>]+>','',T[b][str(c)][v-1])
for b in range(66):
    d=json.load(open(R+f'data/ilx/{b}.json'))
    for ref,ws in d.items():
        for w in ws:
            for m in re.findall(r'[HG]\d+',str(w[3]))[:1]:
                k=m[0]+str(int(m[1:]))
                if k in inv: V[inv[k]].setdefault((b,ref),w)
if __name__=='__main__':
    for m in W:
        print('##',m,len(V[m]))
        for (b,ref),w in list(V[m].items())[:400 if m not in('cubit',) else 0]:
            c,v=map(int,ref.split(':')); print(b,ref,'|',w,'|',tx(b,c,v)[:230])
