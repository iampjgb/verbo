"""Small mesh kit: parts are collected as indexed quad/tri grids with metres-based UVs."""
import numpy as np, zlib
C=0.4572
UVS={'planks':(4.0,2.4),'pitch':(4.0,2.4),'weather':(4.0,2.4),'beam':(2.0,.8),'pbeam':(2.0,.8),'straw':(1.4,1.4),'misc':(.6,.6),'flame':(1,1)}
class Geo:
    def __init__(s,seed=1): s.p=[]; s.r=np.random.default_rng(seed); s.grp='ext'; s.part='hull'
    def add(s,P,F,UV,mat,tint=(1,1,1),part=None,N=None,zone=None):
        """P (n,3), F (m,3) or (m,4), UV metres (n,2)"""
        P=np.asarray(P,float);F=np.asarray(F,int);UV=np.asarray(UV,float)
        T=F if F.shape[1]==3 else np.vstack([F[:,[0,1,2]],F[:,[0,2,3]]])
        fn=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
        if N is None:
            N=np.zeros_like(P)
            for k in range(3): np.add.at(N,T[:,k],fn)
        N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
        ok=np.linalg.norm(fn,axis=1)>1e-9; T=T[ok]
        if len(T)==0:return
        t=np.asarray(tint,float); t=np.broadcast_to(t,(len(P),3)).copy()
        s.p.append(dict(P=P,T=T,N=N,UV=UV/np.array(UVS[mat]),mat=mat,tint=t,part=part or s.part,grp=s.grp,zone=zone))
    def vtint(s,v=.12,base=(1,1,1)):
        k=1+s.r.normal(0,v); return np.clip(np.array(base)*k*(1+s.r.normal(0,.02,3)),.25,1.9)
    def grid(s,P,UV,mat,flip=False,holes=None,**k):
        """P (a,b,3); face normal = d/da x d/db unless flip; holes: bool (a-1,b-1) True=skip"""
        a,b=P.shape[:2]; i=np.arange(a*b).reshape(a,b)
        F=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1)
        F=F.reshape(-1,4) if holes is None else F[~holes]
        if flip:F=F[:,::-1]
        s.add(P.reshape(-1,3),F,UV.reshape(-1,2),mat,**k)
    def quad(s,o,u,v,mat,step=.8,grain='u',uvo=None,flip=False,**k):
        """plane from o spanned by vectors u,v; normal u x v"""
        o,u,v=map(lambda q:np.asarray(q,float),(o,u,v)); lu,lv=np.linalg.norm(u),np.linalg.norm(v)
        nu,nv=max(1,int(round(lu/step))),max(1,int(round(lv/step)))
        A,B=np.meshgrid(np.linspace(0,1,nu+1),np.linspace(0,1,nv+1),indexing='ij')
        P=o+A[...,None]*u+B[...,None]*v; q=s.r.uniform(0,4,2) if uvo is None else uvo
        UV=np.stack([A*lu+q[0],B*lv+q[1]],-1) if grain=='u' else np.stack([B*lv+q[0],A*lu+q[1]],-1)
        s.grid(P,UV,mat,flip=flip,**k)
    def beam(s,a,b,w,h,mat='beam',up=(0,0,1),step=1.2,ends=True,skip=(),tint=None,v=.12,**k):
        """box from a to b (centre line), width w (sideways), height h (up)"""
        a,b=np.asarray(a,float),np.asarray(b,float); d=b-a; L=np.linalg.norm(d); d/=L
        up=np.asarray(up,float); 
        if abs(d@up)>.98: up=np.array([1.,0,0])
        x=np.cross(d,up); x/=np.linalg.norm(x); z=np.cross(x,d)
        t=s.vtint(v) if tint is None else s.vtint(v,tint); n=max(1,int(round(L/step))); o=s.r.uniform(0,2,2)
        X,Z=x*w/2,z*h/2; D=d*L
        # each face: origin, across vector, normal
        for nm,o0,c in(('top',a+Z-X,2*X),('bot',a-Z+X,-2*X),('r',a+X+Z,-2*Z),('l',a-X-Z,2*Z)):
            if nm in skip: continue
            wd=np.linalg.norm(c); i=np.linspace(0,1,n+1)
            P=np.stack([o0+i[:,None]*D,o0+c+i[:,None]*D],1); UV=np.stack([np.stack([i*L+o[0],0*i+o[1]],-1),np.stack([i*L+o[0],0*i+o[1]+min(wd,.75)],-1)],1)
            s.grid(P,UV,mat,flip=True,tint=t,**k); o[1]+=.37
        if ends:
            for q,sg in((a,-1),(b,1)):
                P=np.array([[q-X-Z,q-X+Z],[q+X-Z,q+X+Z]]); UV=np.array([[[0,0],[.12,0]],[[0,w],[.12,w]]],float)
                s.grid(P,UV,mat,flip=(sg>0),tint=t*.8,**k)
    def lathe(s,c,prof,seg,mat='misc',tint=(1,1,1),sq=1.0,rot=0,R=None,**k):
        """profile [(r,z)...] bottom->top round z"""
        prof=np.asarray(prof,float); a=np.linspace(0,2*np.pi,seg+1)+rot
        P=np.stack([prof[:,0:1]*np.cos(a),prof[:,0:1]*np.sin(a)*sq,np.repeat(prof[:,1:2],seg+1,1)],-1)
        if R is not None:P=P@np.asarray(R).T
        l=np.r_[0,np.cumsum(np.hypot(*np.diff(prof,axis=0).T))]; rm=prof[:,0].max()
        UV=np.stack([np.repeat((a*rm)[None],len(prof),0),np.repeat(l[:,None],seg+1,1)],-1)
        n0=len(s.p); s.grid(P+np.asarray(c,float),UV,mat,flip=True,tint=tint,**k)
        # weld normals across the seam
        if len(s.p)>n0:
            q=s.p[-1];N=q['N'].reshape(len(prof),seg+1,3);m=N[:,0]+N[:,-1];N[:,0]=N[:,-1]=m/np.maximum(np.linalg.norm(m,axis=1,keepdims=True),1e-9);q['N']=N.reshape(-1,3)
JAR=np.array([(.10,.0),(.215,.22),(.25,.45),(.19,.65),(.095,.76),(.125,.83),(.07,.78)])
def jar(g,x,y,z,s=1,**k):
    t=np.array([(1.10,.62,.40),(1.0,.70,.50),(.85,.52,.36),(1.12,.80,.58)][g.r.integers(4)])
    g.lathe((x,y,z),JAR*s,9,tint=g.vtint(.1,t),rot=g.r.uniform(0,6),**k)
def sack(g,x,y,z,s=1,**k):
    pr=np.array([(.25,.0),(.31,.14),(.27,.38),(.07,.55),(.11,.64),(.0,.65)])*s
    g.lathe((x,y,z),pr,8,tint=g.vtint(.08,(1.18,1.0,.74)),sq=.8,rot=g.r.uniform(0,6),**k)
def basket(g,x,y,z,s=1,lid=True,**k):
    pr=[(.22,0),(.30,.2),(.27,.44)]; pr+=[(.31,.45),(.30,.49),(0,.56)] if lid else [(.24,.44),(.23,.32),(0,.31)]
    g.lathe((x,y,z),np.array(pr)*s,9,mat='straw',tint=g.vtint(.1,(.95,.78,.60)),rot=g.r.uniform(0,6),**k)
def mound(g,x,y,z,rx,ry,h,**k):
    n=9;m=14;r=np.linspace(0,1,n)[:,None];a=np.linspace(0,2*np.pi,m+1)[None]
    w=1+.12*np.sin(3*a+g.r.uniform(0,6))+.08*np.sin(5*a+g.r.uniform(0,6))
    X=x+rx*r*np.cos(a)*w;Y=y+ry*r*np.sin(a)*w;H=h*np.cos(r*np.pi/2)**.8*(1+.12*np.sin(4*a+6*r)*r)+.0*a
    P=np.stack([X,Y,z+H+.0*a],-1); g.grid(P,np.stack([X,Y],-1),'straw',tint=g.vtint(.06,(1.05,1.02,.95)),**k)
def rock(g,x,y,z,s,**k):
    n=6;m=9;t=np.linspace(0,np.pi*.62,n)[:,None];a=np.linspace(0,2*np.pi,m+1)[None];ph=g.r.uniform(0,6,4)
    R=s*(1+.22*np.sin(2*a+ph[0])*np.sin(t)+.16*np.sin(3*a+ph[1]+2*t)*np.sin(t)+.1*np.sin(5*a+ph[2])*np.sin(t))
    P=np.stack([x+R*np.sin(t)*np.cos(a),y+R*np.sin(t)*np.sin(a)*.8,z+R*np.cos(t)*.62-.1*s],-1)
    g.grid(P,np.stack([R*a,R*t],-1),'misc',tint=g.vtint(.1,(.95,.88,.76)),**k)
