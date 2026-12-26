"""out/{H,S,G} -> verse starts in tenths of a second, one file per reader and book. A verse with no words in the
Berean text gets the next verse's start. A chapter with no measurement is left out (the app then estimates)."""
import json,glob,os,sys,math
from post import fix
OUT=sys.argv[1] if len(sys.argv)>1 else 'data'
def T(n,i,c):
    f=f'out/{n}/{i}_{c}.json'
    if not os.path.exists(f): return None
    r=json.load(open(f))
    return (fix(r),r) if 'v' in r else None
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    for n in 'HSG':
        miss=[];nv=0;size=0;order=0
        for i in range(66):
            vs=json.load(open(fos.environ.get('VERBO','.')+'/data/bsb/{i}.json'));B={}
            for c in vs:
                a=T(n,i,c)
                if not a: miss.append(f'{i}_{c}');continue
                s=[None if q is None else max(0,math.floor((q[0]-.04)*10)) for q in a[0]];assert len(s)==len(vs[c]),(n,i,c)
                nx=math.floor(a[1]['dur']*10)
                for k in range(len(s)-1,-1,-1):
                    if s[k] is None: s[k]=nx
                    elif s[k]>nx: order+=1;s[k]=nx
                    nx=s[k]
                B[c]=s;nv+=len(s)
            t=json.dumps(B,separators=(',',':'));size+=len(t);open(f'{OUT}/{n.lower()}{i}.json','w').write(t)
        print(n,'verses',nv,'KB',size//1024,'out of order',order,'missing',len(miss),miss[:14])
