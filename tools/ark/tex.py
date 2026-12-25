import numpy as np
from PIL import Image
rng=np.random.default_rng(7)
def fn(h,w,fy,fx,seed,p=1.0):
    """periodic noise, gaussian-ish band; fy,fx = cutoff cycles per tile"""
    r=np.random.default_rng(seed).normal(size=(h,w))
    F=np.fft.rfft2(r); ky=np.fft.fftfreq(h)[:,None]*h; kx=np.fft.rfftfreq(w)[None]*w
    k=np.sqrt((ky/fy)**2+(kx/fx)**2); F*=np.exp(-k**2)/(1+k)**p; F[0,0]=0
    n=np.fft.irfft2(F,(h,w)); return n/n.std()
def samp(a,y,x):
    h,w=a.shape; y=np.mod(y,h);x=np.mod(x,w); y0=y.astype(int);x0=x.astype(int);fy=y-y0;fx=x-x0
    y1=(y0+1)%h;x1=(x0+1)%w; y0%=h;x0%=w
    return (a[y0,x0]*(1-fx)+a[y0,x1]*fx)*(1-fy)+(a[y1,x0]*(1-fx)+a[y1,x1]*fx)*fy
def nrm(H,px_x,px_y,depth):
    dx=(np.roll(H,-1,1)-np.roll(H,1,1))/2*depth*px_x; dy=(np.roll(H,-1,0)-np.roll(H,1,0))/2*depth*px_y
    l=np.sqrt(dx*dx+dy*dy+1); return -dx/l, dy/l   # +v is up (image row down)
def save(name,col,H,mx,my,depth,gloss,q=80):
    h,w=H.shape
    Image.fromarray((np.clip(col,0,1)*255).astype('uint8')).save(f'tex/{name}.webp',quality=q,method=6)
    nx,ny=nrm(H,w/mx,h/my,depth)
    n=np.stack([nx*.5+.5,ny*.5+.5,np.clip(gloss,0,1)],-1)
    Image.fromarray((np.clip(n,0,1)*255).astype('uint8')).save(f'tex/{name}_n.webp',quality=q,method=6)
def wood(S,nplank,mx,my,seed,joints=True):
    # tile mx metres along the grain (x), my across (y)
    y,x=np.mgrid[0:S,0:S].astype(float); ph=S/nplank
    r=np.random.default_rng(seed)
    wob=fn(S,S,nplank*1.0,3,seed+1)*S*0.0012 if nplank>1 else 0
    pid=np.floor(y/ph).astype(int)%nplank; fy=(y%ph)/ph
    jx=(np.arange(nplank)*0.382*S+r.uniform(-.05,.05,nplank)*S)%S   # one butt joint per plank per tile
    if not joints: jx[:]=0
    dj=np.abs((x-jx[pid]+S/2)%S-S/2)
    # rings: long streaks, plus knots bending the grain
    bend=fn(S,S,6,2.2,seed+2)*S*0.008
    K=nplank*2 if nplank>1 else 0
    knot=np.zeros((S,S));kd=np.zeros((S,S))
    for i in range(K):
        kx,ky=r.uniform(0,S),(r.integers(nplank)+r.uniform(.25,.75))*ph; rad=r.uniform(.05,.12)*ph
        dx=(x-kx+S/2)%S-S/2; dy=(y-ky+S/2)%S-S/2; m=(np.floor(ky/ph)==pid)
        d=np.sqrt((dx*mx/my*.45)**2+dy**2); g=np.exp(-(d/(rad*3.2))**2)*m
        bend+=np.sign(dy)*g*rad*2.2; knot=np.maximum(knot,np.clip(1.25-d/rad,0,1)*m); kd=np.maximum(kd,g)
    off=r.uniform(0,S,nplank)[pid]; offx=r.uniform(0,S,nplank)[pid]
    g1=fn(S,S,150,5,seed+3,.6); g2=fn(S,S,46,2.5,seed+4,.5); g3=fn(S,S,380,28,seed+5,.4); blot=fn(S,S,9,5,seed+6)
    yy=y+off+bend; xx=x+offx
    a=samp(g1,yy,xx);b=samp(g2,yy,xx);c=samp(g3,yy,xx); bl=samp(blot,yy,xx)
    ring=np.sin((yy/ph*2*np.pi*(3.0 if nplank>1 else 9.0))+b*1.6)
    tone=r.normal(0,1,nplank)[pid]; hue=r.normal(0,1,nplank)[pid]
    L=.47+.040*a+.034*b+.020*ring+.034*c+.050*tone+.03*bl
    L*=1-.6*knot; L*=1-.18*kd
    cracks=np.clip(samp(fn(S,S,240,3.2,seed+9,.3),yy,xx)-2.1,0,1); L*=1-.55*cracks
    edge=np.minimum(fy,1-fy)*ph; seam=np.clip(1-(edge+wob*.4)/(S*.0032),0,1); sj=np.clip(1-dj/(S*.0016),0,1) if joints else 0
    gap=np.maximum(seam,sj) if nplank>1 else np.zeros((S,S)); soft=np.clip(1-edge/(S*.012),0,1) if nplank>1 else 0
    L*=1-.82*gap; L*=1-.14*soft
    peg=np.zeros((S,S))
    if joints:
        for i in range(nplank):
            for sx in (-1,1):
                for py in (.25,.75):
                    kx=jx[i]+sx*S*.018; ky=(i+py)*ph; dx=((x-kx+S/2)%S-S/2)*mx/my; dy=y-ky
                    d=np.sqrt(dx*dx+dy*dy)/(S*.0075); peg=np.maximum(peg,np.clip(1.3-d,0,1))
    L=np.where(peg>.3,L*.62,L)
    base=np.stack([L*1.13,L*.92+hue*.004,L*.70-hue*.006],-1); base[...,0]+=.02*b
    H=.0011*a+.0012*b+.0009*ring+.0008*c-.004*cracks-.0025*knot; crown=np.sin(np.clip(fy,0,1)*np.pi)**.35 if nplank>1 else 0
    H=H+.006*crown-.010*gap+.0025*(peg>.3)+.0012*tone
    gl=.45+.12*b-.4*gap-.2*cracks
    return base,H,gl
c,H,g=wood(1024,8,4.0,2.4,11); save('planks',c,H,4,2.4,1.0,g,82)
c,H,g=wood(512,1,2.0,.8,31,False); save('beam',c,H,2.0,.8,1.0,g,82)
# straw
S=512; col=np.zeros((S,S,3))+[.30,.21,.10]; H=np.zeros((S,S)); r=np.random.default_rng(5)
from PIL import ImageDraw
im=Image.new('RGB',(S,S),(74,52,24)); hd=Image.new('F',(S,S),0); d=ImageDraw.Draw(im); e=ImageDraw.Draw(hd)
for i in range(5200):
    t=i/5200; x,y=r.uniform(0,S,2); a=r.uniform(0,np.pi); L=r.uniform(14,60); dx,dy=np.cos(a)*L,np.sin(a)*L; v=.45+.55*t*r.uniform(.6,1)
    c=tuple(int(k*v*r.uniform(.88,1.08)) for k in (224,182,104))
    for ox in(-S,0,S):
        for oy in(-S,0,S):
            if -70<x+ox<S+70 and -70<y+oy<S+70:
                d.line([x+ox,y+oy,x+ox+dx,y+oy+dy],fill=c,width=int(r.integers(1,4))); e.line([x+ox,y+oy,x+ox+dx,y+oy+dy],fill=t,width=2)
save('straw',np.asarray(im)/255.,np.asarray(hd)*.02,1.4,1.4,1,np.zeros((S,S))+.2,76)
# misc: clay / cloth / stone - near neutral
S=256; n=fn(S,S,40,40,3,.5); m=fn(S,S,6,6,4); w=(np.sin(np.arange(S)*2*np.pi*32/S)[None]*np.sin(np.arange(S)*2*np.pi*32/S)[:,None])
L=.62+.035*n+.05*m+.03*w; save('misc',np.stack([L,L*.98,L*.95],-1),.0012*n+.0012*w,.6,.6,1,.35+0*L,78)
# ground: sandy earth with small stones
S=1024; big=fn(S,S,5,5,41); mid=fn(S,S,30,30,42,.8); fine=fn(S,S,240,240,43,.5); st=fn(S,S,85,85,44,.2)
peb=np.clip((st-1.5)*2,0,1); L=.50+.04*big+.05*mid+.045*fine; tuft=np.clip(fn(S,S,20,20,45,1)-1.0,0,1)*np.clip(fn(S,S,300,300,46,.2)+.6,0,1)
col=np.stack([L*1.10,L*.92,L*.69],-1); col=col*(1-peb[...,None]*.5)+peb[...,None]*.5*np.array([.62,.56,.48]); col=col*(1-tuft[...,None]*.45)+tuft[...,None]*.45*np.array([.36,.36,.18])
save('ground',col,.012*mid+.004*fine+.016*peb,9,9,1,np.zeros((S,S))+.1,74)
# sky: equirect cloud mask (alpha only as grey), upper hemisphere
h,w=256,1024; yy=np.linspace(1,0,h)[:,None]; el=yy*np.pi/2; az=np.arange(w)/w*2*np.pi
X=np.cos(az)[None]/np.maximum(np.tan(el),.05); Y=np.sin(az)[None]/np.maximum(np.tan(el),.05)
A=fn(1024,1024,7,7,51,1.2);B=fn(1024,1024,40,40,52,1.0)
C=samp(A,Y*55,X*95)+.38*samp(B,Y*55,X*95); C=1/(1+np.exp(-(C-.55)*2.1)); C*=np.clip((el-.05)/.16,0,1)*np.clip(1.15-el*.35,0,1)
Image.fromarray((np.clip(C,0,1)*255).astype('uint8')).save('tex/sky.webp',quality=70,method=6)
