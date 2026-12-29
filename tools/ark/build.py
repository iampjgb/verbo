"""Builds one ark (box | ship) as indexed parts, writes out/<shape>.npz + nav json."""
import numpy as np, json, sys
from geo import *
SH=sys.argv[1]; BOX=SH=='box'
HL,HB,H=150*C,25*C,30*C             # half length, half beam, height
F=[.5 if BOX else .9,4.6,8.7]; TH=.16  # deck floors, deck thickness
GAP0,GAP1=26*C,27*C                  # the one-cubit opening 11.89..12.34
EAVE=27*C; BAY=10*C; W=.42; AIS=3.2; GR=-.9
DX,DZ=2.2,(4.6,8.05)                 # door
WX,WZ=(30.6,31.7),((10.05,11.15) if BOX else (10.74,11.64))      # window
g=Geo(3 if BOX else 4); r=g.r
def st(x,k,y):x=np.clip(x,0,1);return x
_r=np.random.default_rng(9);_k=_r.normal(0,1,(9,2));_f=_r.uniform(0,6.28,9)
def vn(a,b,am=.13):   # slow uneven wear so repeats don't show
    n=sum(np.sin(a*k[0]*.55+b*k[1]*.9+f) for k,f in zip(_k,_f))/3; t=1+am*n; return np.repeat(np.clip(t,.6,1.5).reshape(-1,1),3,1)
# ---- hull shape -------------------------------------------------------------
def xe(z): 
    z=np.asarray(z,float)
    return np.full_like(z,HL) if BOX else 52+(HL-52)*np.clip(z/12.6,0,1)**.8
def hb(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float))
    if BOX: return np.full(x.shape,HB)
    q=np.clip(np.abs(x)/xe(z),0,1); plan=(1-q**4.2)**.82; fb=.6*(1-q**2)
    sec=(1-(1-np.clip(z/4.4,0,1))**2.3)**(1/2.3); return HB*plan*(fb+(1-fb)*sec)
def gun(x): return np.full(np.shape(x),GAP0) if BOX else 10.35+2.5*np.clip((np.abs(x)-22)/(HL-22),0,1)**2.2
HX=[HL-.45]*3 if BOX else [45.6,50.0,50.0]    # inner end walls
def hbi(x,z,deck=None):
    if BOX: return hb(x,z)-W
    if deck==2 or np.ndim(z)==0 and z>10.3: return house(x)-.18
    return np.minimum(hb(x,z)-W, 99)
def house(x): return hb(np.clip(np.abs(x),0,50.3),10.35)-.62
XM=30.   # middle part keeps an upright grid
def smap(s,z):   # s in [-1,1] -> x
    xn=np.abs(s)*HL; e=xe(z); return np.sign(s)*np.where(xn<XM,xn,XM+(xn-XM)*(e-XM)/(HL-XM))
def bp(a,b,step,extra=()):
    e=sorted({a,b,*[q for q in extra if a<q<b]}); o=[]
    for u,v in zip(e,e[1:]):
        n=max(1,int(round((v-u)/step))); o+=list(np.linspace(u,v,n+1)[:-1])
    return np.array(o+[b])
EXT=dict(grp='ext')
sx=bp(-HL,HL,.62,(-DX,DX,*WX,*(k*BAY for k in range(-14,15))))/HL
zr=bp(0,1,.045,()) if not BOX else None
# ---- outer hull -------------------------------------------------------------
g.grp='ext'
def girth(z,x0=0):
    zz=np.linspace(0,13.8,400); y=hb(np.full(400,float(x0)),zz); l=np.r_[0,np.cumsum(np.hypot(np.diff(zz),np.diff(y)))]; return np.interp(z,zz,l)
zlev=bp(0,GAP0 if BOX else 10.35,.5,(DZ[0],DZ[1],WZ[0],*( [WZ[1]] if BOX else [] ),.4,1.1,2.0))
if not BOX: zlev=np.unique(np.r_[0,.12,.3,.6,1.0,1.5,2.1,2.8,3.6,zlev[zlev>=4.59]])
def sheet(side,off,mat,tint,zl,flip,s=sx,part='hull',holes=True,uvshift=0):
    S,Z0=np.meshgrid(s,zl,indexing='ij'); Z=Z0 if BOX else Z0*gun(S*HL)/10.35
    X=smap(S,Z); Y=side*(np.maximum(hb(X,Z)-off,0.0))
    P=np.stack([X,Y,Z],-1); UV=np.stack([X+uvshift,girth(Z)],-1)
    h=None
    if holes and side<0:
        xc=(X[:-1,:-1]+X[1:,1:])/2; zc=(Z[:-1,:-1]+Z[1:,1:])/2
        h=(np.abs(xc)<DX)&(zc>DZ[0])&(zc<DZ[1])
        if BOX: h|=(xc>WX[0])&(xc<WX[1])&(zc>WZ[0])&(zc<WZ[1])
    g.grid(P,UV,mat,flip=flip,holes=h,tint=vn(X,Z*1.6,.17)*np.array(tint)*np.clip(.78+Z.reshape(-1,1)*.03,0,1.1),part=part)
for side in(-1,1): sheet(side,0,'pitch',(1,1,1),zlev,side>0)
# bottom
if BOX: g.quad((-HL,-HB,0),(0,2*HB,0),(2*HL,0,0),'pitch',2.2,grain='v')
else:
    s=np.linspace(-1,1,60)[:,None]; t=np.linspace(-1,1,9)[None]; X=smap(s,np.zeros_like(s))*np.ones_like(t); Y=t*hb(X,0*X)
    g.grid(np.stack([X,Y,0*X],-1),np.stack([X,Y],-1),'pitch',flip=True)
if BOX:
    for e in(-1,1):
        o=(e*HL,-HB*e,0); g.quad(o,(0,2*HB*e,0),(0,0,GAP0),'pitch',.6,uvo=(0,0))
        for y in np.arange(-HB,HB+.1,HB/2.5): g.beam((e*(HL+.09),y*.985,.0),(e*(HL+.09),y*.985,GAP0),.42,.24,'pbeam',up=(1,0,0),step=.8)
        for z in(.3,4.45,8.55,GAP0-.18): g.beam((e*(HL+.12),-HB-.2,z),(e*(HL+.12),HB+.2,z),.32,.42,'pbeam',step=1)
    for side in(-1,1):
        for k in range(-15,16):
            x=np.clip(k*BAY,-HL+.2,HL-.2)
            if side<0 and k==0: 
                continue
            g.beam((x,side*(HB+.09),0),(x,side*(HB+.09),GAP0),.42,.24,'pbeam',up=(0,1,0),step=.8)
        for z in(.3,4.42,8.55,GAP0-.18):
            segs=[(-HL-.2,HL+.2)]
            for a,b in segs: g.beam((a,side*(HB+.12),z),(b,side*(HB+.12),z),.34,.42,'pbeam',step=1.2)
else:
    # wales: long bands that follow the hull
    def band(side,za,zb,off,s=sx[::2]):
        a=np.array([za,zb]); S,Z0=np.meshgrid(s,a,indexing='ij'); Z=Z0*gun(S*HL)/10.35; X=smap(S,Z); y=hb(X,Z)
        t=g.vtint(.05,(.95,.95,.95)); yo=y+off*np.clip(y/1.2,0,1)
        P=np.stack([X,side*yo,Z],-1); UV=np.stack([X,Z],-1); g.grid(P,UV,'pbeam',flip=side>0,tint=t)
        for j,fl in((1,side>0),(0,side<0)):
            Q=np.stack([np.stack([X[:,j],side*yo[:,j],Z[:,j]],-1),np.stack([X[:,j],side*(y[:,j]-.02),Z[:,j]],-1)],1)
            g.grid(Q,np.stack([np.stack([X[:,j],0*X[:,j]],-1),np.stack([X[:,j],0*X[:,j]+off],-1)],1),'pbeam',flip=fl,tint=t)
    for side in(-1,1):
        for a,b,o in((3.05,3.4,.16),(4.2,4.56,.22),(8.3,8.62,.2),(9.95,10.4,.26)):
            if side<0 and False: pass
            band(side,a,b,o)
        # rows of through-beam ends (deck beams showing outside)
        for k in range(-9,10):
            x=k*BAY
            for z in(4.02,8.12):
                y=float(hb(x,z)); 
                if side<0 and abs(x)<DX+.3 and z>4.5: continue
                g.beam((x,side*(y-.1),z),(x,side*(y+.34),z),.34,.34,'pbeam',step=2)
    # stem, stern, keel
    zz=np.linspace(-.25,13.55,20)
    for e in(-1,1):
        ps=[(e*(float(xe(max(z,0)))+.12+(.55*max(0,(z-11.5)/2)**1.5)),0,z) for z in zz]
        for a,b in zip(ps,ps[1:]): g.beam(a,(np.array(b)+(np.array(b)-a)*.04),.62,.62,'pbeam',up=(e,0,.3),ends=b is ps[-1],tint=(.95,.95,.95),v=.02)
    g.beam((-52.3,0,-.18),(52.3,0,-.18),.6,.5,'pbeam',step=2)
    # cap rail along the gunwale + side deck between rail and house
    s=sx[::1]; X=s*HL; Z=gun(X); 
    for side in(-1,1):
        x=smap(s,Z); y=hb(x,Z); 
        for a,b,z,fl in((.30,-.5,.10,0),):
            P=np.stack([np.stack([x,side*(y+a*np.clip(y,0,1)),Z+z],-1),np.stack([x,side*np.maximum(y+b,0),Z+z],-1)],1)
            g.grid(P,np.stack([np.stack([x,0*x],-1),np.stack([x,0*x+.7],-1)],1),'beam',flip=side>0,tint=(.8,.78,.75))
            for q,fl in((a,side>0),(b,side<0)):
                yy=side*np.maximum(y+q*(np.clip(y,0,1) if q>0 else 1),0); P=np.stack([np.stack([x,yy,Z-.12],-1),np.stack([x,yy,Z+z],-1)],1)
                g.grid(P,np.stack([np.stack([x,0*x],-1),np.stack([x,0*x+.22],-1)],1),'beam',flip=fl,tint=(.7,.68,.66))
        # inner face of the bulwark at the open ends
        for e in(-1,1):
            si=e*np.linspace(50.0/HL,1,26)[:,None]; zt=gun(si*HL); Zz=np.concatenate([0*zt+9.9,zt],1); xx=smap(np.repeat(si,2,1),Zz); yy=np.maximum(hb(xx,Zz)-.3,0)
            g.grid(np.stack([xx,side*yy,Zz],-1),np.stack([xx,Zz],-1),'planks',flip=(side*e<0),tint=(.7,.66,.62))
    for e in(-1,1):  # open end decks
        si=np.linspace(50.0/HL,.99,24)[:,None]*e; t=np.linspace(-1,1,17)[None]; x=smap(si,9.9)*np.ones_like(t); y=t*np.maximum(hb(x,0*x+9.9)-.2,0)
        g.grid(np.stack([x,y,0*x+9.9],-1),np.stack([x,y],-1),'planks',flip=e<0,tint=(.92,.88,.82),part='decks')
        g.beam((e*56,-3.4,10.15),(e*56,3.4,10.15),.3,.3); 
        for y0 in(-1.2,1.2): g.beam((e*59.5,y0,9.9),(e*59.5,y0,11.1),.3,.3)
        g.lathe((e*59.5,0,9.9),[(0,0),(.62,0),(.72,.1),(.72,.2),(.62,.3),(.66,.4),(.62,.52),(.3,.56),(.24,.3),(0,.3)],14,'straw',(.85,.7,.52),part='stores')
    # house walls above the hull, with window
    zl=bp(9.95,GAP0,.4,(WZ[0],WZ[1])); xs=bp(-50.3,50.3,.62,(*WX,*(k*BAY for k in range(-10,11))))
    for side in(-1,1):
        X,Z=np.meshgrid(xs,zl,indexing='ij'); Y=side*house(X); xc=(X[:-1,:-1]+X[1:,1:])/2;zc=(Z[:-1,:-1]+Z[1:,1:])/2
        h=((xc>WX[0])&(xc<WX[1])&(zc>WZ[0])&(zc<WZ[1])) if side<0 else None
        g.grid(np.stack([X,Y,Z],-1),np.stack([X,Z],-1),'pitch',flip=side>0,holes=h)
        for k in range(-11,12):
            x=k*BAY; y=side*float(house(x))
            if abs(x)<=50.3: g.beam((x,y+side*.05,9.95),(x,y+side*.05,GAP0),.32,.2,'pbeam',up=(0,1,0),step=.9)
    for e in(-1,1):
        y=float(house(50.3)); g.quad((e*50.3,-y*e,8.7),(0,2*y*e,0),(0,0,GAP0-8.7),'pitch',.6,uvo=(0,0))
        for yy in np.linspace(-y,y,6): g.beam((e*50.36,yy*.98,9.9),(e*50.36,yy*.98,GAP0),.32,.2,'pbeam',up=(1,0,0))
RX=HL if BOX else 50.3
wy=(lambda x:np.full(np.shape(x),HB)) if BOX else house
# ---- opening posts, plates, roof ---------------------------------------------
for side in(-1,1):
    xs=np.linspace(-RX,RX,2*int(RX/BAY*1.5)+1)
    for x in xs: 
        y=side*(float(wy(x))-.2); g.beam((x,y,GAP0-.02),(x,y,GAP1+.02),.26,.3,'beam',step=1,part='opening',tint=(.8,.76,.72))
    xs=np.linspace(-RX,RX,46)
    for a,b in zip(xs,xs[1:]):
        ya,yb=side*(float(wy(a))-.2),side*(float(wy(b))-.2)
        g.beam((a,ya,GAP1+.1),(b,yb,GAP1+.1),.34,.24,'beam',step=1.6,ends=False,part='roof',tint=(.75,.72,.68),v=.02)
        g.beam((a,ya,GAP0-.04),(b,yb,GAP0-.04),.5,.14,'beam',step=1.0,ends=False,part='opening',tint=(.85,.8,.74),v=.02)
for e in(-1,1):
    y=float(wy(RX))
    for yy in np.linspace(-y+.2,y-.2,9): g.beam((e*(RX-.2),yy,GAP0),(e*(RX-.2),yy,GAP1),.26,.26,'beam',part='opening',tint=(.8,.76,.72))
    g.beam((e*(RX-.2),-y,GAP1+.1),(e*(RX-.2),y,GAP1+.1),.34,.24,'beam',part='roof',tint=(.75,.72,.68))
OV=.85; RZ=H-.1
def zroof(x,y): # top surface
    b=wy(x)+OV; return RZ-(RZ-(GAP1+.17))*np.abs(y)/b
xs=bp(-RX-OV,RX+OV,.6); t=np.linspace(0,1,17)
for side in(-1,1):
    X,T=np.meshgrid(xs,t,indexing='ij'); B=wy(np.clip(X,-RX,RX))+OV; Y=side*T*B; Z=zroof(np.clip(X,-RX,RX),Y); L=T*B
    g.grid(np.stack([X,Y,Z],-1),np.stack([L,X],-1),'weather',flip=side<0,part='roof',tint=vn(X*1.3,Y,.16))     # boards run down the slope
    g.grid(np.stack([X[::2,::2],Y[::2,::2],Z[::2,::2]-.14],-1),np.stack([L,X],-1)[::2,::2],'planks',flip=side>0,part='roof',tint=(.8,.75,.7))
    P=np.stack([np.stack([X[:,-1],Y[:,-1],Z[:,-1]-.14],-1),np.stack([X[:,-1],Y[:,-1],Z[:,-1]],-1)],1)
    g.grid(P,np.stack([np.stack([xs,0*xs],-1),np.stack([xs,0*xs+.14],-1)],1),'weather',flip=side>0,part='roof',tint=(.7,.7,.7))
    # battens over the board joints
    for x in np.arange(-RX-OV+.35,RX+OV,1.143):
        b=float(wy(np.clip(x,-RX,RX)))+OV; g.beam((x,side*.1,float(zroof(np.clip(x,-RX,RX),.1))+.03),(x,side*b,float(zroof(np.clip(x,-RX,RX),b))+.03),.14,.09,'weather' if 0 else 'beam',step=2.2,skip=('bot',),ends=False,part='roof',tint=(.62,.60,.58))
    for e in(-1,1):
        x=e*(RX+OV); b=float(wy(RX))+OV; a=np.array([x,0,RZ-.02]);c=np.array([x,side*b,GAP1+.15]); g.beam(a,c,.1,.34,'beam',part='roof',tint=(.7,.67,.64))
        yv=np.linspace(0,float(wy(RX)),9); zt=zroof(RX,yv)-.14
        P=np.stack([np.stack([0*yv+e*RX,side*yv,0*yv+GAP1+.2],-1),np.stack([0*yv+e*RX,side*yv,np.maximum(zt,GAP1+.2)],-1)],1)
        g.grid(P,np.stack([np.stack([yv,0*yv],-1),np.stack([yv,zt-GAP1],-1)],1),'pitch',flip=(side*e<0),part='roof')
g.beam((-RX-OV-.1,0,H-.06),(RX+OV+.1,0,H-.06),.5,.12,'beam',part='roof',step=1.6,tint=(.62,.6,.58))
# ---- door --------------------------------------------------------------------
yd=-HB; fr=dict(part='door',tint=(.9,.84,.78))
for sx_ in(-1,1): g.beam((sx_*(DX+.18),yd-.06,DZ[0]-.1),(sx_*(DX+.18),yd-.06,DZ[1]+.35),.4,.4,'beam',up=(0,1,0),**fr); 
g.beam((-DX-.45,yd-.08,DZ[1]+.2),(DX+.45,yd-.08,DZ[1]+.2),.5,.42,'beam',**fr); g.beam((-DX-.3,yd-.1,DZ[0]-.1),(DX+.3,yd-.1,DZ[0]-.1),.5,.2,'beam',**fr)
for sx_ in(-1,1):   # jamb
    o=(sx_*DX,yd,DZ[0]); g.quad(o,(0,W+.1,0),(0,0,DZ[1]-DZ[0]),'planks',.5,flip=sx_>0,part='door',tint=(.6,.56,.52),grain='v')
g.quad((-DX,yd,DZ[1]),(2*DX,0,0),(0,W+.1,0),'planks',.5,flip=True,part='door',tint=(.6,.56,.52))
g.quad((-DX,yd,DZ[0]),(2*DX,0,0),(0,W+.1,0),'planks',.5,part='door',tint=(.95,.9,.85))
for sx_ in(-1,1):   # two leaves folded back against the hull
    x0=sx_*(DX+.42); x1=sx_*(DX+.42+DX); y=yd-.24
    a,b=min(x0,x1),max(x0,x1); z0,z1=DZ[0]+.05,DZ[1]-.02
    g.quad((a,y-.08,z0),(b-a,0,0),(0,0,z1-z0),'planks',.45,grain='v',part='door',tint=(.95,.88,.8)); g.quad((a,y+.08,z0),(b-a,0,0),(0,0,z1-z0),'planks',.9,grain='v',flip=True,part='door')
    for z in(z0+.35,(z0+z1)/2,z1-.35): g.beam((a,y-.13,z),(b,y-.13,z),.12,.24,'beam',part='door',tint=(.8,.74,.68))
    g.beam((a+.1,y-.13,z0+.45),(b-.1,y-.13,(z0+z1)/2-.1),.1,.2,'beam',part='door',tint=(.8,.74,.68)); g.beam((a+.1,y-.13,(z0+z1)/2+.1),(b-.1,y-.13,z1-.45),.1,.2,'beam',part='door',tint=(.8,.74,.68))
    for xx in(a,b): g.beam((xx,y,z0),(xx,y,z1),.17,.05,'beam',up=(1,0,0),part='door')
# ---- window (Genesis 8:6) -----------------------------------------------------
wyy=-float(wy(31.1)); a,b=WX; z0,z1=WZ
for x in(a-.06,b+.06): g.beam((x,wyy-.05,z0-.15),(x,wyy-.05,z1+.15),.16,.3,'beam',up=(0,1,0),part='window',tint=(1,.94,.86))
for z in(z0-.06,z1+.06): g.beam((a-.15,wyy-.05,z),(b+.15,wyy-.05,z),.3,.16,'beam',part='window',tint=(1,.94,.86))
for x,fl in((a,0),(b,1)): g.quad((x,wyy,z0),(0,W,0),(0,0,z1-z0),'planks',.6,part='window',flip=bool(fl),tint=(.7,.66,.6))
for z,fl in((z0,0),(z1,1)): g.quad((a,wyy,z),(b-a,0,0),(0,W,0),'planks',.6,part='window',flip=bool(fl),tint=(.7,.66,.6))
g.quad((b+.12,wyy-.16,z0),(b-a,-.35,0),(0,0,z1-z0),'planks',.5,grain='v',part='window'); g.quad((b+.12,wyy-.12,z0),(b-a,-.35,0),(0,0,z1-z0),'planks',.5,grain='v',flip=True,part='window')
# ---- outside ramp, blocks, yard -----------------------------------------------
RL=26.; y0,y1=yd-.1,yd-.1-RL; RW=2.5; sl=(GR-DZ[0])/(y1-y0)
zz=lambda y:DZ[0]+(y-y0)*sl
g.quad((-RW,y1,GR),(2*RW,0,0),(0,RL,DZ[0]-GR),'planks',.6,part='ramp',tint=(1.05,1,.93),uvo=(0,0)); g.quad((-RW,y1,GR-.14),(2*RW,0,0),(0,RL,DZ[0]-GR),'planks',1.2,flip=True,part='ramp')
for x in(-RW,0,RW): g.beam((x,y0,DZ[0]-.32),(x,y1+1.2,GR+.0),.28,.4,'beam',part='ramp')
for x in(-RW+.08,RW-.08): g.beam((x,y0,DZ[0]+.12),(x,y1,GR+.12),.18,.22,'beam',part='ramp')
for y in np.arange(y1+.7,y0,.9): g.beam((-RW+.2,y,zz(y)+.03),(RW-.2,y,zz(y)+.03),.12,.07,'beam',skip=('bot',),part='ramp',step=2)
for y in np.arange(y0-2.2,y1+4,-4.4):
    z=zz(y)-.5
    for x in(-RW,0,RW): g.beam((x,y,GR-.1),(x,y,z),.3,.3,'beam',part='ramp')
    g.beam((-RW-.3,y,z),(RW+.3,y,z),.32,.32,'beam',part='ramp')
    if z-GR>1.6:
        g.beam((-RW,y+.2,GR+.3),(0,y+.2,z-.2),.1,.2,'beam',part='ramp'); g.beam((RW,y+.2,GR+.3),(0,y+.2,z-.2),.1,.2,'beam',part='ramp')
for k in range(-14 if BOX else -11,15 if BOX else 12):  # blocks under the hull
    for y in(-8.6,-3.6,3.6,8.6):
        if BOX or abs(k)<8 or abs(y)<5: g.beam((k*BAY-1.1,y,GR+.42),(k*BAY+1.1,y,GR+.42),.6,.84,'beam',part='ground',step=1.2,tint=(.8,.78,.74))
g.part='ground'
def pile(x,y,n,L,ang):
    c,s=np.cos(ang),np.sin(ang)
    for i in range(n):
        for j in range(n-i):
            o=(j-(n-i)/2)*.62; x0=x-s*o;y0_=y+c*o; z=GR+.28+i*.52
            w=.27+r.uniform(-.03,.03); d=np.array([c,s,0])*L/2
            if i%2 or n<4: g.beam(np.array([x0,y0_,z])-d,np.array([x0,y0_,z])+d*r.uniform(.9,1.05),.5,.46,'beam',step=1.6)
            else: log(np.array([x0,y0_,z])-d,np.array([x0,y0_,z])+d*r.uniform(.92,1.04),w)
def log(a,b,rad):
    d=b-a;L=np.linalg.norm(d);d/=L;u=np.cross(d,[0,0,1.]);u/=np.linalg.norm(u);v=np.cross(u,d);R=np.stack([u,v,d],1)
    if np.linalg.det(R)<0:R[:,0]*=-1
    g.lathe(a,[(0,0),(rad,.0),(rad*1.02,.01),(rad*.98,L*.33),(rad*.95,L*.66),(rad*.92,L),(0,L)],9,'beam',g.vtint(.1,(.78,.68,.58)),R=R)
pile(-24,-30,5,9,.12); pile(22,-34,4,7.5,-.3); pile(38,-24,4,8,1.2); pile(-52,-27,5,9,-.15); pile(-30,31,5,9,.2)
for x,y in((-11,-34),(-9.6,-35.1),(-10.2,-33.2),(12,-37),(13,-36.2),(30,-28),(31,-29)): jar(g,x,y,GR,1.25)
for i in range(46):
    a=r.uniform(0,2*np.pi); R=r.uniform(1,1.9); rock(g,np.cos(a)*78*R*.95,np.sin(a)*30*R,GR,r.uniform(.25,1.3))
for i in range(16):
    x,y=r.uniform(-60,60),r.choice([-1,1])*r.uniform(24,44)
    if abs(x)>6: log(np.array([x,y,GR-.1]),np.array([x+r.normal(0,.05),y,GR+r.uniform(.3,.6)]),r.uniform(.3,.5))
def person(x,y,z,rot,c1,c2):
    k=dict(part='scale'); R=np.array([[np.cos(rot),-np.sin(rot),0],[np.sin(rot),np.cos(rot),0],[0,0,1.]])
    g.lathe((x,y,z),[(.25,.02),(.23,.35),(.185,.85),(.175,1.02),(.215,1.28),(.20,1.40),(.09,1.47),(.06,1.52)],14,tint=c1,sq=.68,R=R,**k)
    g.lathe((x,y,z),[(.188,.96),(.192,1.0),(.19,1.05)],14,tint=c2,sq=.70,R=R,**k)
    g.lathe((x,y,z),[(.055,1.46),(.055,1.52),(.082,1.56),(.095,1.63),(.088,1.70),(.05,1.745),(0,1.75)],12,tint=(.95,.68,.52),R=R,**k)
    g.lathe((x+.018*np.cos(rot+np.pi),y+.018*np.sin(rot+np.pi),z),[(.14,1.42),(.115,1.52),(.108,1.64),(.10,1.715),(.055,1.765),(0,1.77)],12,tint=c2,R=R,**k)
    for q in(-1,1):
        s=R@np.array([0,q*.21,0]); h=R@np.array([.10,q*.25,0]); p=np.array([x,y,z]); g.beam(p+s+[0,0,1.36],p+h+[0,0,.86],.10,.12,'misc',tint=c1,v=.02,**k)
person(-5.2,-33.5,GR,1.2,(1.15,1.0,.78),(.75,.42,.32)); person(-4.1,-33.0,GR,2.3,(.62,.55,.60),(1.1,1.0,.85)); person(5.5,-15.0,GR,1.9,(1.1,.85,.55),(.5,.5,.62))
np.random.seed(1)
# ================= INSIDE =====================================================
holes={1:[(-7*BAY,-3*BAY)],2:[(3*BAY,7*BAY)]}   # stair openings on the +y side: x range
RY=(3.4,6.5)
K=[int(np.ceil(h/BAY-1e-6)) for h in HX]
lamps=[]; obst=[[],[],[]]; hotspots={}
bays=lambda d:[k for k in range(-K[d],K[d]) if (k+1)*BAY>-HX[d]+1.2 and k*BAY<HX[d]-1.2]
cx=lambda d,k:(max(k*BAY,-HX[d]),min((k+1)*BAY,HX[d]))
for d in range(3):
    g.grp=f'd{d+1}'; fz=F[d]; X0=HX[d]; top=(F[d+1]-TH if d<2 else None)
    # floor (top) and, for decks 2 and 3, its underside belongs to the deck below
    xs=bp(-X0,X0,.76,[k*BAY for k in range(-K[d],K[d]+1)]+[WX[0],WX[1]])
    inner=bp(-RY[1]-.1,RY[1]+.1,.8,(-AIS,AIS,-RY[0]+.1,RY[0]-.1)); 
    def floorgrid(z,flip,grp,part,mat,tint,hol,xs=xs,X0=X0):
        yi=hbi(xs,np.full_like(xs,fz),d) if not flip else hbi(xs,np.full_like(xs,z-.05),d-1); n=6
        cols=[]; 
        for x,w in zip(xs,yi): 
            w=float(w)+.03; b=min(RY[1]+.1,w-.02); m=inner if w>RY[1]+.4 else np.linspace(-b,b,len(inner)) if w<RY[1]+.12 else inner
            t=np.linspace(0,1,n+1)[1:]; cols.append(np.r_[-(m[-1]+(w-m[-1])*t[::-1]),m,m[-1]+(w-m[-1])*t])
        Y=np.array(cols); X=np.repeat(xs[:,None],Y.shape[1],1); P=np.stack([X,Y,0*X+z],-1)
        xc=(X[:-1,:-1]+X[1:,1:])/2;yc=(Y[:-1,:-1]+Y[1:,1:])/2; h=np.zeros(xc.shape,bool)
        for a,b in hol: h|=(xc>a)&(xc<b)&(yc>RY[0]-.1)&(yc<RY[1]+.1)
        g0=g.grp; g.grp=grp; g.grid(P,np.stack([X,Y],-1),mat,flip=flip,holes=h,part=part,tint=vn(X,Y,.10)*np.array(tint)); g.grp=g0
    floorgrid(fz,False,g.grp,'decks','planks',(1.02,.97,.90),holes.get(d,[]))
    if d>0:
        floorgrid(fz-TH,True,f'd{d}','decks','planks',(.8,.76,.7),holes.get(d,[]))
        for a,b in holes[d]:   # edges of the opening + guard rail
            for y in RY: 
                yy=y-.1 if y==RY[0] else y+.1
                g.beam((a,yy,fz-.13),(b,yy,fz-.13),.14,.3,'beam',part='rampin')
            low=a if True else b; hi=b if d==1 else b
            g.beam((a,RY[0]-.1,fz-.13),(a,RY[1]+.1,fz-.13),.14,.3,'beam',part='rampin'); g.beam((b,RY[0]-.1,fz-.13),(b,RY[1]+.1,fz-.13),.14,.3,'beam',part='rampin')
            for z in(.5,.95):
                g.beam((a,RY[0]-.12,fz+z),(b,RY[0]-.12,fz+z),.07,.12,'beam',part='rampin'); g.beam((a,RY[1]+.12,fz+z),(b,RY[1]+.12,fz+z),.07,.12,'beam',part='rampin'); g.beam((a,RY[0]-.12,fz+z),(a,RY[1]+.12,fz+z),.07,.12,'beam',part='rampin')
            for x in np.arange(a,b+.1,BAY/2):
                for y in(RY[0]-.12,RY[1]+.12): g.beam((x,y,fz),(x,y,fz+1.05),.12,.12,'beam',part='rampin')
            obst[d]+= [(a-.05,RY[0]-.2,b,RY[0]),(a-.1,RY[0]-.2,a+.05,RY[1]+.2),(a,RY[1],b,RY[1]+.2)]
    # inner hull wall (pitch inside too) and ribs
    zt=top if d<2 else GAP0-.1; zl=bp(fz,zt,.55 if d else .42,(DZ[0],DZ[1]) if d==1 else (WZ if d==2 else ()))
    xs2=bp(-X0,X0,.76,(-DX,DX,*WX))
    for side in(-1,1):
        X,Z=np.meshgrid(xs2,zl,indexing='ij'); Y=side*hbi(X,Z,d); h=None
        if side<0:
            xc=(X[:-1,:-1]+X[1:,1:])/2;zc=(Z[:-1,:-1]+Z[1:,1:])/2
            if d==1:h=np.abs(xc)<DX; h&=(zc<DZ[1])
            if d==2:h=(xc>WX[0])&(xc<WX[1])&(zc>WZ[0])&(zc<WZ[1])
        g.grid(np.stack([X,Y,Z],-1),np.stack([X,Z],-1),'pitch',flip=side<0,holes=h,tint=vn(X,Z,.12)*np.array((1.35,1.2,1.05)),part='hullin')
        for x in np.arange(-X0+.25,X0,BAY/2):
            if side<0 and d==1 and abs(x)<DX+.2: continue
            if side<0 and d==2 and WX[0]-.2<x<WX[1]+.2: continue
            zs=[fz,zt] if (BOX or d>0) else list(np.linspace(fz,zt,5))
            pts=[(x,side*(float(hbi(x,np.array(z),d))-.08),z) for z in zs]
            for p,q in zip(pts,pts[1:]): g.beam(p,q,.26,.2,'beam',up=(0,1,0),step=.9,ends=False,part='hullin',tint=(.62,.56,.5))
    for e in(-1,1):  # end walls
        zl2=bp(fz,zt,.55); yv=np.linspace(-1,1,25); Tt,Z=np.meshgrid(yv,zl2,indexing='ij'); Y=Tt*hbi(np.full_like(Z,X0),Z,d)
        g.grid(np.stack([0*Y+e*X0,Y,Z],-1),np.stack([Y,Z],-1),'pitch',flip=e>0,tint=(1.35,1.2,1.05),part='hullin')
    # beams, girders, posts
    ceil=lambda x,y:(top if d<2 else float(zroof(np.clip(x,-RX,RX),y))-.16)
    pk=[k*BAY for k in range(-K[d]+1,K[d])]
    for x in pk:
        w=float(hbi(x,np.array(zt-.2),d))
        if d<2:
            spans=[(-w,w)]
            for a,b in holes.get(d+1,[]):
                if a+.1<x<b-.1: spans=[(-w,RY[0]-.05),(RY[1]+.05,w)]
            for a,b in spans: g.beam((x,a,top-.17),(x,b,top-.17),.3,.34,'beam',skip=('top',),part='posts',tint=(.9,.84,.76))
        else:
            for s in(-1,1): g.beam((x,0,ceil(x,0)-.16),(x,s*w,ceil(x,w)-.10),.26,.3,'beam',skip=('top',),part='roof',tint=(.9,.84,.76))
            g.beam((x,-w,GAP0-.2),(x,w,GAP0-.2),.26,.28,'beam',part='roof',tint=(.9,.84,.76))
        for s in(-1,1):
            if d==1 and s<0 and x==0: continue   # keep the way in from the door clear
            ztop=(top-.55) if d<2 else GAP0-.33
            g.beam((x,s*AIS,fz),(x,s*AIS,ztop),.34,.34,'beam',step=.7,part='posts',ends=False,tint=(1,.92,.82)); obst[d].append((x-.2,s*AIS-.2,x+.2,s*AIS+.2))
            g.beam((x,s*(AIS-.04),fz+.14),(x,s*(AIS+.04),fz+.14),.46,.28,'beam',up=(0,0,1),part='posts',tint=(.8,.74,.66))
            for e in(-1,1): g.beam((x+e*.1,s*AIS,ztop-.85),(x+e*.85,s*AIS,ztop-.05),.16,.2,'beam',part='posts',ends=False)
            if d==2: g.beam((x,s*AIS,GAP0-.05),(x,s*AIS,ceil(x,AIS)-.3),.24,.24,'beam',part='roof')
    for s in(-1,1):
        z=(top-.45) if d<2 else GAP0-.42
        for k in range(-K[d],K[d]): 
            a,b=cx(d,k); g.beam((a,s*AIS,z),(b,s*AIS,z),.32,.24,'beam',part='posts',ends=False,tint=(.92,.86,.78))
    if d==2:
        for s in(-1,1):
            for f in(.38,.72):
                xs3=np.linspace(-X0,X0,24)
                for a,b in zip(xs3,xs3[1:]):
                    ya,yb=s*f*float(wy(a)),s*f*float(wy(b)); g.beam((a,ya,ceil(a,abs(ya))-.08),(b,yb,ceil(b,abs(yb))-.08),.2,.22,'beam',part='roof',ends=False,tint=(.85,.8,.72),v=.03)
    # lamps down the middle
    for k in range(-K[d]+1,K[d],2):
        x=k*BAY+BAY/2; zc=(top-.02) if d<2 else GAP0-.35
        if abs(x)>X0-1: continue
        if d<2: g.beam((x-BAY/2-.0,0,zc-.12),(x+BAY/2,0,zc-.12),.12,.12,'beam',part='lamps')
        else: g.beam((x-BAY/2,0,zc-.02),(x+BAY/2,0,zc-.02),.12,.12,'beam',part='lamps')
        zl_=zc-1.05
        for a in(0,2.09,4.19): g.beam((x,0,zc-.15),(x+.13*np.cos(a),.13*np.sin(a),zl_+.1),.018,.018,'misc',ends=False,part='lamps',tint=(.3,.25,.2),step=3)
        g.lathe((x,0,zl_),[(0,0),(.07,0),(.15,.05),(.17,.11),(.145,.12),(.11,.07),(0,.07)],10,tint=(1.1,.62,.4),part='lamps')
        g.lathe((x,0,zl_+.08),[(0,0),(.028,.03),(.034,.07),(.018,.13),(0,.19)],6,'flame',part='lamps')
        lamps.append((x,0,zl_+.2,d))
# ---- ramps between decks -------------------------------------------------------
ramps=[]
for d,(a,b) in((0,holes[1][0]),(1,holes[2][0])):
    g.grp=f'd{d+1}'; z0,z1=F[d],F[d+1]; L=b-a; k_=dict(part='rampin')
    g.quad((a,RY[0],z0),(L,0,z1-z0),(0,RY[1]-RY[0],0),'planks',.7,grain='v',tint=(1.05,1,.92),**k_); g.quad((a,RY[0],z0-.12),(L,0,z1-z0),(0,RY[1]-RY[0],0),'planks',1.2,grain='v',flip=True,**k_)
    for y in RY: g.beam((a,y,z0-.05),(b,y,z1-.05),.16,.34,'beam',**k_)
    for x in np.arange(a+.6,b-.2,.8): z=z0+(x-a)/L*(z1-z0); g.beam((x,RY[0]+.12,z+.03),(x,RY[1]-.12,z+.03),.1,.06,'beam',skip=('bot',),step=2,**k_)
    for x in np.arange(a+BAY,b-.1,BAY):
        z=z0+(x-a)/L*(z1-z0)
        for y in RY: g.beam((x,y,z0),(x,y,z-.15),.24,.24,'beam',**k_)
    y=RY[0]-.02
    for h in(.55,1.0): g.beam((a+.1,y,z0+h),(b,y,z1+h),.07,.12,'beam',**k_)
    for x in np.arange(a+.1,b+.1,BAY/2): z=z0+(x-a)/L*(z1-z0); g.beam((x,y,z),(x,y,z+1.05),.12,.12,'beam',**k_)
    ramps.append(dict(x0=a,x1=b,y0=RY[0]+.1,y1=RY[1]-.1,z0=z0,z1=z1)); obst[d]+=[(a+1.2,RY[0]-.12,b,RY[0]+.06),(a+1.2,RY[1]-.06,b,RY[1]+.12),(b-.1,RY[0],b+.1,RY[1])]
# ---- rooms -----------------------------------------------------------------------
def back(d,x,z): return float(hbi(x,np.array(float(z)),d))
def partition(d,x,s,h,kind):
    fz=F[d]
    if kind=='solid':
        zl=bp(fz,fz+h,.55); t=np.linspace(0,1,10); Tt,Z=np.meshgrid(t,zl,indexing='ij'); Yb=hbi(np.full_like(Z,x),Z,d)-.02; Y=s*(AIS+Tt*(Yb-AIS))
        tt=g.vtint(.06,(1.0,.93,.84))
        for o,fl in((-.05,s>0),(.05,s<0)): g.grid(np.stack([0*Y+x+o,Y,Z],-1),np.stack([Y,Z],-1),'planks',flip=fl,part='rooms',tint=tt)
        g.beam((x,s*AIS,fz+h),(x,s*back(d,x,fz+h),fz+h),.16,.14,'beam',part='rooms')
    else:
        n=int(h/.36)
        for i in range(n):
            z=fz+.3+i*(h-.35)/max(n-1,1); g.beam((x,s*AIS,z),(x,s*back(d,x,z),z),.08,.15,'beam',part='rooms',step=1.6,ends=False)
        for f in(.36,.7): y=s*(AIS+f*(back(d,x,fz+.5)-AIS)); g.beam((x,y,fz),(x,y,fz+h),.16,.16,'beam',part='rooms',step=1)
    obst[d].append(tuple(sorted((x-.08,x+.08))[:1])+(min(s*AIS,s*12),)+(x+.08,)+(max(s*AIS,s*12),))
def front(d,a,b,s,h,kind,gate):
    """rails or lattice across the aisle side, with an open gate"""
    fz=F[d]; y=s*AIS; gw=1.35; gx=(a+b)/2 if gate=='mid' else a+.35; ga,gb=(gx-gw/2,gx+gw/2) if gate=='mid' else (gx,gx+gw)
    segs=[(a+.17,ga),(gb,b-.17)]; n=int(h/.36)
    for u,v in segs:
        if v-u<.25: continue
        for i in range(n): z=fz+.3+i*(h-.35)/max(n-1,1); g.beam((u,y,z),(v,y,z),.08,.15,'beam',part='rooms',ends=False,step=1.5)
        if kind=='lattice':
            for x in np.arange(u+.3,v,.42): g.beam((x,y-s*.05,fz+.1),(x,y-s*.05,fz+h),.06,.05,'beam',up=(0,1,0),part='rooms',ends=False,step=1.4)
        obst[d].append((u,y-.1,v,y+.1))
    for x in(ga,gb): g.beam((x,y,fz),(x,y,fz+h+.1),.16,.16,'beam',part='rooms',step=.8); obst[d].append((x-.09,y-.1,x+.09,y+.1))
    # the gate, swung into the room
    y2=y+s*gw; 
    for i in range(n): z=fz+.3+i*(h-.45)/max(n-1,1); g.beam((ga+.1,y+s*.1,z),(ga+.1,y2,z),.06,.13,'beam',part='rooms',ends=False,step=2)
    for yy in(y+s*.12,y2): g.beam((ga+.1,yy,fz+.12),(ga+.1,yy,fz+h-.1),.09,.1,'beam',part='rooms',step=2)
    obst[d].append((ga+.03,min(y,y2),ga+.17,max(y,y2)))
def bed(d,a,b,s,frac=1,y0=None):
    fz=F[d]; ya=AIS+.25; n=8;m=int((b-a)/.6)
    X,Tt=np.meshgrid(np.linspace(a+.15,b-.15,m+1),np.linspace(0,1,n+1),indexing='ij'); Yb=hbi(X,0*X+fz+.1,d)-.12
    Y=s*(ya+Tt*frac*(Yb-ya)); ed=np.minimum(np.minimum(Tt,1-Tt)*n,1)*np.minimum(np.minimum(X-X.min(),X.max()-X)/.6,1)
    Z=fz+.012+.10*np.clip(ed,0,1)*(1+.5*np.sin(X*2.1+Y*1.3)*np.cos(Y*2.2-X)); g.grid(np.stack([X,Y,Z],-1),np.stack([X,Y],-1),'straw',flip=s<0,part='pens',tint=(.98,.95,.88))
def trough(d,x,y,z,ax=1,L=1.8):
    v=np.array([1,0,0.]) if ax==0 else np.array([0,1,0.]); u=np.array([v[1],v[0],0]); o=np.array([x,y,z])
    for q in(-1,1): g.beam(o+u*q*.24-v*L/2+[0,0,.34],o+u*q*.24+v*L/2+[0,0,.34],.07,.34,'beam',up=(0,0,1),part='stores')
    g.beam(o-v*L/2+[0,0,.2],o+v*L/2+[0,0,.2],.44,.06,'beam',part='stores')
    for q in(-1,1): g.beam(o+v*q*L/2+[0,0,.0],o+v*q*L/2+[0,0,.5],.5,.08,'beam',up=v,part='stores')
def shelf(d,x0,x1,y,s,levels,fill):
    fz=F[d]; dp=.55
    for x in(x0,x1): 
        for q in(0,1): g.beam((x,y-s*q*dp,fz),(x,y-s*q*dp,fz+levels[-1]+.5),.1,.1,'beam',part='stores',step=1)
    for l in levels:
        g.beam((x0,y-s*dp/2,fz+l),(x1,y-s*dp/2,fz+l),dp+.05,.06,'beam',part='stores',step=.9)
        for x in np.arange(x0+.35,x1-.2,.78): fill(x,y-s*dp/2,fz+l+.03)
def cage(x,y,z,w,dp,h,s):
    kk=dict(part='cages',ends=False,step=3)
    for i in range(int(w/.13)+1): xx=x+i*w/int(w/.13); g.beam((xx,y,z),(xx,y,z+h),.028,.028,'beam',skip=('r',),**kk)
    for xx in(x,x+w): 
        for i in range(4): yy=y+s*i*dp/3; g.beam((xx,yy,z),(xx,yy,z+h),.03,.03,'beam',skip=('r',),**kk)
    for zz in(z+.03,z+h): g.beam((x,y,zz),(x+w,y,zz),.06,.06,'beam',**kk); g.beam((x,y+s*dp,zz),(x+w,y+s*dp,zz),.06,.06,'beam',**kk); g.beam((x,y,zz),(x,y+s*dp,zz),.06,.06,'beam',**kk); g.beam((x+w,y,zz),(x+w,y+s*dp,zz),.06,.06,'beam',**kk)
    g.quad((x,min(y,y+s*dp),z+h+.03),(w,0,0),(0,dp,0),'planks',.7,part='cages',tint=(.9,.84,.76)); g.quad((x,min(y,y+s*dp),z+.03),(w,0,0),(0,dp,0),'straw',.7,part='cages')
hallo={0:{1:{-8,-7,-6,-5,-4,-3},-1:set()},1:{1:{-7,-6,-5,-4,-3,2,3,4,5,6,7-1},-1:{-1,0}},2:{1:{2,3,4,5,6,7},-1:set()}}
for d in range(3):
    g.grp=f'd{d+1}'; fz=F[d]; ks=bays(d)
    for s in(-1,1):
        res=hallo[d][s]; free=[k for k in ks if k not in res]
        kind={}
        for k in free:
            j=k+20
            if d==0: kind[k]='stall'
            elif d==1: kind[k]=['pen','jars','pen','cages','sacks','pen','hay'][(j*3+(s>0)*2)%7]
            else: kind[k]='fam' if -8<=k<=-5 else ['birds','grain','jars','birds','sacks'][(j+(s>0)*2)%5]
        if d==2 and s<0:
            kind[6]='open'
        for k in ks+[ks[-1]+1]:
            x=k*BAY
            if k==ks[0] or k>ks[-1]: continue
            l,m=kind.get(k-1),kind.get(k)
            if d==1 and s<0 and k==0 : continue
            if l is None and m is None: continue
            if d==0 and l=='stall' and m=='stall' and (k%2): continue
            if l=='fam' and m=='fam' and k!=-6: continue
            if d==2 and 'open' in(l,m) and False: continue
            partition(d,x,s,(1.75 if d==0 else 2.2 if 'fam' not in(l,m) else 2.6),'solid' if (l in('fam','jars','sacks','grain') or m in('fam','jars','sacks','grain') or d==0 and k%4==0) else 'rail')
        done=set()
        for k in free:
            if k in done: continue
            a,b=cx(d,k); t=kind[k]
            if t=='stall':
                if (k%2)==0 and kind.get(k+1)=='stall': done.add(k+1); b=cx(d,k+1)[1]
                front(d,a,min(b,a+BAY),s,1.65,'rail','mid')
                if b>a+BAY+.1: front(d,a+BAY,b,s,1.65,'rail','none') if False else [g.beam((a+BAY+.17,s*AIS,fz+.3+i*.433),(b-.17,s*AIS,fz+.3+i*.433),.08,.15,'beam',part='rooms',ends=False,step=1.5) for i in range(4)] and obst[d].append((a+BAY,s*AIS-.1,b,s*AIS+.1))
                bed(d,a,b,s,.94); xx=b-1.2; bk=back(d,xx,fz+.3)
                if bk>5.6: trough(d,xx,s*(bk-1.4),fz,0); mound(g,a+1.3,s*(bk-1.7),fz,1.0,.9,.6,part='pens')
                if b-a>5: jar(g,a+BAY+.55,s*(AIS+.55),fz,1.2,part='stores')
            elif t=='pen':
                front(d,a,b,s,2.0,'rail','mid'); bed(d,a,b,s,.94); bk=back(d,(a+b)/2,fz+.3); trough(d,b-.7,s*(bk-1.6),fz,1); mound(g,a+1.1,s*(bk-1.2),fz,.8,.8,.5,part='pens')
            elif t in('jars','sacks','grain'):
                front(d,a,b,s,2.0,'lattice','mid'); bk=min(back(d,a+.3,fz+.3),back(d,b-.3,fz+.3))-.3
                fn=jar if t!='sacks' else sack
                shelf(d,a+.3,b-.3,s*bk,s,[.9,1.75],lambda x,y,z:(basket if r.random()<.45 else jar)(g,x,y,z,.62,part='stores'))
                for x in np.arange(a+.5,b-.3,.8): fn(g,x,s*(bk-.25),fz,.95,part='stores')
                for y in np.arange(AIS+1.7,bk-1,.85):
                    fn(g,b-.5,s*y,fz,1.05,part='stores')
                    if r.random()<.7: (sack if t!='jars' else basket)(g,b-1.1,s*(y+.1),fz,1,part='stores')
                obst[d].append((b-1.45,min(s*(AIS+1.4),s*bk),b,max(s*(AIS+1.4),s*bk))); obst[d].append((a,min(s*(bk-.7),s*12),b,max(s*(bk-.7),s*12)))
            elif t in('cages','birds'):
                front(d,a,b,s,2.0,'lattice','mid'); bk=min(back(d,a+.3,fz+.3),back(d,b-.3,fz+.3))-.25
                for i in range(3):
                    for q in range(3): cage(a+.35+i*1.3,s*(bk-.85),fz+.25+q*.72,1.2,.75,.62,s)
                for x in(a+.3,b-.35): 
                    for y in(bk-.88,bk-.05): g.beam((x,s*y,fz),(x,s*y,fz+2.45),.09,.09,'beam',part='cages',step=1.3)
                if bk>6.5: basket(g,b-.7,s*(AIS+1.8),fz,1.1,False,part='stores'); jar(g,b-.7,s*(AIS+2.6),fz,1.1,part='stores')
                obst[d].append((a,min(s*(bk-1),s*12),b,max(s*(bk-1),s*12)))
            elif t=='hay':
                front(d,a,b,s,2.0,'rail','mid'); bk=back(d,(a+b)/2,fz+.3); mound(g,(a+b)/2+.3,s*(bk-1.9),fz,1.7,1.7,1.7,part='pens'); mound(g,a+1.0,s*(AIS+2.9),fz,.8,.8,.5,part='pens')
                obst[d].append(((a+b)/2-1,min(s*(bk-3),s*12),b,max(s*(bk-3),s*12)))
            elif t=='open':
                bk=back(d,31,fz+.3); g.beam((30.4,-bk+.55,fz+.42),(31.9,-bk+.55,fz+.42),.4,.08,'beam',part='window')
                for x in(30.6,31.7): g.beam((x,-bk+.55,fz),(x,-bk+.55,fz+.4),.34,.08,'beam',up=(1,0,0),part='window')
                cage(28.0,-bk+.2,fz+.9,.8,.6,.6,1); g.beam((27.8,-bk+.5,fz+.45),(29.0,-bk+.5,fz+.45),.7,.9,'beam',part='cages'); front(d,a,b,s,1.1,'rail','mid')
        # family rooms: two rooms of two bays on each side
        if d==2:
            for q,(k0,k1) in enumerate(((-8,-7),(-6,-5))):
                if k0*BAY<-HX[2]: pass
                a,b=k0*BAY,(k1+1)*BAY; bk=min(back(d,a+.2,fz+.3),back(d,b-.2,fz+.3)); P=dict(part='family')
                # plank front with a doorway
                y=s*AIS; dw=(a+b)/2
                for u,v in((a+.17,dw-.6),(dw+.6,b-.17)):
                    for o,fl in((-.04,True),(.04,False)):
                        g.quad((u,y+o,fz),(v-u,0,0),(0,0,2.5),'planks',.6,grain='v',flip=not fl,tint=(1.08,1,.9),**P)
                    obst[d].append((u,y-.1,v,y+.1))
                for x in(dw-.6,dw+.6): g.beam((x,y,fz),(x,y,fz+2.5),.16,.16,'beam',**P)
                g.beam((a,y,fz+2.5),(b,y,fz+2.5),.16,.18,'beam',**P)
                cl=[(1.25,.55,.42),(.55,.68,1.0),(1.2,.95,.55),(.72,.85,.6)]
                for i in range(2):   # sleeping mats with folded blankets
                    x=a+1.0+i*1.5; y1_=s*(bk-1.35)
                    g.beam((x,y1_-1.0,fz+.14),(x,y1_+1.0,fz+.14),1.05,.24,'straw',step=.7,tint=(.95,.88,.76),**P)
                    c=cl[(i+q*2+(s>0))%4]; g.beam((x,y1_-s*1.0,fz+.3),(x,y1_+s*.25,fz+.3),1.1,.09,'misc',step=.6,tint=c,**P); g.beam((x-.3,y1_+s*.75,fz+.35),(x+.3,y1_+s*.75,fz+.35),.34,.16,'misc',tint=(1.2,1.12,.98),**P)
                    obst[d].append((x-.6,min(y1_-1.1,y1_+1.1),x+.6,max(y1_-1.1,y1_+1.1)))
                tx,ty=b-2.4,s*(AIS+2.6)
                g.beam((tx-.8,ty,fz+.5),(tx+.8,ty,fz+.5),.95,.08,'beam',tint=(1.1,1,.88),**P)
                for i in(-.65,.65):
                    for j in(-.35,.35): g.beam((tx+i,ty+j,fz),(tx+i,ty+j,fz+.46),.1,.1,'beam',**P)
                jar(g,tx-.2,ty+.1,fz+.54,.4,**P); basket(g,tx+.4,ty-.1,fz+.54,.55,False,**P); g.lathe((tx,ty-.28,fz+.54),[(0,0),(.06,0),(.13,.06),(.14,.08),(.1,.05),(0,.03)],9,tint=(1.1,.7,.5),**P)
                for i,j in((-1.2,0),(1.2,.1),(0,-.95),(.1,.95)): g.lathe((tx+i,ty+j,fz),[(.17,0),(.15,.05),(.16,.3),(.2,.34),(.2,.38),(0,.39)],9,'beam',(1,.92,.8),**P)
                obst[d].append((tx-.9,ty-.55,tx+.9,ty+.55))
                shelf(d,b-3.6,b-.5,s*(bk-.12),s,[.5,1.15,1.8],lambda x,y,z:(basket if r.random()<.5 else jar)(g,x,y,z,.5,part='family'))
                obst[d].append((b-3.7,min(s*(bk-.75),s*12),b,max(s*(bk-.75),s*12)))
                g.quad((dw-1.1,s*(AIS+1.0)-.0 if s>0 else s*(AIS+3.4),fz+.015),(2.2,0,0),(0,2.4,0),'misc',.6,tint=(1.15,.62,.48),**P)
                x=dw; zc=GAP0-.35; zl_=zc-.95; y=s*(AIS+2.6)
                for a_ in(0,2.09,4.19): g.beam((x,y,zc-.1),(x+.13*np.cos(a_),y+.13*np.sin(a_),zl_+.1),.018,.018,'misc',ends=False,part='lamps',tint=(.3,.25,.2),step=3)
                g.lathe((x,y,zl_),[(0,0),(.07,0),(.15,.05),(.17,.11),(.145,.12),(.11,.07),(0,.07)],10,tint=(1.1,.62,.4),part='lamps'); g.lathe((x,y,zl_+.08),[(0,0),(.028,.03),(.034,.07),(.018,.13),(0,.19)],6,'flame',part='lamps'); lamps.append((x,y,zl_+.2,d))
# loose things along the aisles and beside the ramps
g.grp='d1'
for x in np.arange(-6.6*BAY,-4*BAY,.7):
    if hbi(x,np.array(F[0]+.3),0)>8.2: jar(g,x,7.4+r.uniform(-.1,.1),F[0],1.15,part='stores')
g.grp='d2'
for x in np.arange(-6.8*BAY,-3.2*BAY,.75): sack(g,x,8.6+r.uniform(-.2,.2),F[1],1,part='stores')
for x in np.arange(3.2*BAY,6.8*BAY,.7): (jar if r.random()<.5 else basket)(g,x,8.3+r.uniform(-.2,.2),F[1],1.1,part='stores')
for x,y in((3.2,-9.9),(3.9,-10.1),(3.5,-9.3),(-3.4,-10.0),(-4.0,-9.6)): jar(g,x,y,F[1],1.1,part='stores')
obst[1]+=[(2.9,-10.8,4.4,-8.9),(-4.4,-10.8,-3,-9.2)]
g.grp='d3'
for x in np.arange(3.4*BAY,6.8*BAY,.8): basket(g,x,8.2+r.uniform(-.2,.2),F[2],1.1,part='stores')
# ================= pack ==========================================================
ZL=6*BAY
P=[];N=[];U=[];T=[];I=[];key=[];off=0
import collections
B=collections.OrderedDict()
for q in g.p:
    c=q['P'][q['T']].mean(1)[:,0]; zn=np.floor((c+ZL/2)/ZL).astype(int) if q['grp']!='x' else 0*c.astype(int)
    if q['part']=='ground' : zn[:]=0
    for z in np.unique(zn):
        t=q['T'][zn==z]; u,inv=np.unique(t,return_inverse=True)
        B.setdefault((q['grp'],q['part'],q['mat'],int(z)),[]).append((q['P'][u],q['N'][u],q['UV'][u],q['tint'][u],inv.reshape(-1,3)))
out={};meta=[]
P=[];N=[];U=[];T=[];I=[];off=0;ioff=0
for k,l in B.items():
    v0,i0=off,ioff
    for p,n,u,t,i in l: P.append(p);N.append(n);U.append(u);T.append(t);I.append(i+off);off+=len(p);ioff+=len(i)
    meta.append(dict(grp=k[0],part=k[1],mat=k[2],zone=k[3],v0=v0,v1=off,i0=i0,i1=ioff))
P,N,U,T,I=map(np.concatenate,(P,N,U,T,I))
np.savez(f'out/{SH}.npz',P=P,N=N,U=U,T=T,I=I,lamps=np.array(lamps)); json.dump(meta,open(f'out/{SH}.meta.json','w'))
xs=np.linspace(-HL,HL,121)
nav=dict(shape=SH,F=F,HX=HX,GR=GR,ramps=ramps,out=dict(x0=-RW+.25,x1=RW-.25,y0=y1,y1=y0,z0=GR,z1=DZ[0]),door=dict(x=DX-.3,y0=-HB-.3,y1=-HB+W+.5),
 holes=[[]]+[[(a,RY[0]-.1,b,RY[1]+.1) for a,b in holes[d]] for d in(1,2)],
 hb=[[round(float(v),2) for v in np.maximum(hbi(np.clip(xs,-HX[d],HX[d]),np.full_like(xs,F[d]+.3),d),0)] for d in range(3)],
 hull=[round(float(v),2) for v in (hb(xs,0*xs+1.2))],obst=[[[round(float(v),2) for v in o] for o in l] for l in obst],lamps=[[round(float(v),2) for v in l] for l in lamps],
 win=[WX,WZ,float(wyy)],H=H,HL=HL,HB=HB)
json.dump(nav,open(f'out/{SH}.nav.json','w'),separators=(',',':'))
print(SH,'verts',len(P),'tris',len(I),'meshes',len(meta),'lamps',len(lamps),'z',P[:,2].max(),'x',P[:,0].min(),P[:,0].max())
c=collections.Counter()
for m in meta:c[m['grp']+' '+m['part']]+=m['i1']-m['i0']
print(c.most_common(30))
