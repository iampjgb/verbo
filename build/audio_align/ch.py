from al import *
import glob
AU=re.search(r"const AU_CODE = (\[.*?\]);",open(os.environ.get('VERBO','.')+'/index.html',encoding='utf8').read()).group(1);AU=json.loads(AU.replace("'",'"'))
BK=[x[0] for x in json.loads(re.search(r'const D = (\{.*?"books":\[.*?\]\])',open(os.environ.get('VERBO','.')+'/index.html',encoding='utf8').read()).group(1)[len('{"books":'):])]
DIR={'H':'hays','S':'souer','G':'gilbert'}
def url(i,ch,n): return f"https://openbible.com/audio/{DIR[n]}/BSB_{i+1:02d}_{AU[i]}_{int(ch):03d}{'' if n=='S' else '_'+n}.mp3"
def get(i,ch,n):
    p=f'mp3/{n}_{i}_{ch}_{os.getpid()}.mp3'
    if not os.path.exists(p) or os.path.getsize(p)<20000:
        subprocess.run(['curl','-sSfL','--retry','4','--retry-delay','5','-m','300','-o',p+'.part',url(i,ch,n)],check=True);os.rename(p+'.part',p)
    return p
def name(i):
    b=BK[i].lower();return {'1':'first ','2':'second ','3':'third '}.get(b[0],'')+(b[2:] if b[0] in '123' else b)
def intros(i,ch):
    b=name(i);b='psalm' if b=='psalms' else b;n=num(int(ch));o=[f'{b} chapter {n}',f'{b} {n}',f'chapter {n}',b,'']
    if BK[i][0] in '123': k=num(int(BK[i][0]));o+=[f'{k} {b.split(" ",1)[1]} chapter {n}',f'{k} {b.split(" ",1)[1]} {n}']
    return [words(x) for x in o]
def pauses(x,least=.12):
    h=SR//100;y=x.astype(np.float32)/32768;w=int(SR*.025);c=np.concatenate([[0],np.cumsum(np.pad(y,(w//2,w))**2,dtype=np.float64)]);k=np.arange(len(y)//h)*h
    L=10*np.log10((c[k+w]-c[k])/w+1e-10);hi=np.percentile(L,95);lo=np.percentile(L,5);q=L<max(hi-34,min(lo+9,hi-20))
    e=np.flatnonzero(np.diff(np.concatenate([[0],q.astype(int),[0]])));return [(a/100,b/100) for a,b in zip(e[::2],e[1::2]) if (b-a)/100>=least]
def score(d): return sum(s.ascore for s in d.seg())
def intro(A,x,i,ch,V,extra=()):
    """which opening words the reader says: try each on the first half minute"""
    first=sum(V,[])[:14];best=None;n=min(len(x),int(SR*(16+len(first)*.5+8)))
    P=pauses(x[:n]);cut=n
    for I in intros(i,ch)+[a+list(e) for e in extra for a in intros(i,ch)[:2]]:
        # the piece must end where the words end: use a filler of the next words
        W=I+first
        r=A.run(x[:int(SR*(max(1,len(I)*.5)+5+len(first)*.36+2))],W)
        if r is None: continue
        s=score(A.d);best=max(best,(s,I,r),key=lambda q:q[0]) if best else (s,I,r)
    return best
