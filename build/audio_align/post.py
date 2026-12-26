import json,glob,sys,re
def fix(r):
    """verse starts: a first word that runs over a pause really starts after it"""
    P=r.get('p',[]);o=[]
    for q,w in zip(r['v'],iter_w(r)):
        if q is None: o.append(None);continue
        c=q[0];n=w[1] if len(w)>1 else q[1]
        k=[p for p in P if p[0]>=w[0]-.35 and p[1]<=n-.06 and p[1]>c+.05]
        if k: c=max(p[1] for p in k)
        o.append((c,q[2],q[3],q[4]))
    return o
def iter_w(r):
    k=0
    for q in r['v']:
        if q is None: yield None
        else: yield r['w'][k];k+=1
if __name__=='__main__':
    sys.path.insert(0,'/tmp');import measure as M
    D=[];bad=[];fail=[];T=0;app=[];low=[]
    for f in glob.glob('out/H/*.json'):
        i,ch=f.split('/')[-1][:-5].split('_');i=int(i);r=json.load(open(f))
        if 'v' not in r: fail.append((M.C[i],ch,r.get('err'),r.get('open')));continue
        t,au=M.book(i);vs=t[ch];X=M.chapter(M.load(i,ch),vs);S=fix(r);p=-1
        for v,q in enumerate(S):
            if q is None: continue
            T+=1;app.append(abs(au[ch][v]/10-q[0]))
            if q[0]<=p: low.append(('order',M.C[i],ch,v+1))
            p=q[0]
            if q[2]<-58: low.append(('fit',M.C[i],ch,v+1,q))
            j=X['first'][v]
            if X['good'][j]:
                e=q[0]-X['a'][X['M'][j]][1];D.append(abs(e))
                if abs(e)>.7: bad.append((round(e,2),M.C[i],ch,v+1,q,X['a'][X['M'][j]][3]))
    D.sort();n=len(D);print('verses',T,'checked',n,'median',round(D[n//2],3),'95%',round(D[int(.95*n)],2),'99%',round(D[int(.99*n)],2),'>.5',sum(x>.5 for x in D),'>1',sum(x>1 for x in D))
    m=len(app);print('app off >1s',f'{100*sum(x>1 for x in app)/m:.1f}%','>3',f'{100*sum(x>3 for x in app)/m:.1f}%','>10',sum(x>10 for x in app));print('FAIL',fail);print('low',len(low),low[:14])
    bad.sort(key=lambda b:-abs(b[0]));print(len(bad));[print(b) for b in bad[:45]]
