"""People before the flood, in the same style as Noah's family. Violence is told by posture only."""
import numpy as np, sys
from life import S,V,mesh,noise,cloth,SKIN,EYE
ROBE=(.66,.58,.46); COAT=(.20,.27,.36); SC=(.48,.24,.16); BR=(.09,.06,.045); WOOD=(.26,.16,.08); SACK=(.52,.40,.24)
def rot(p,o,a): x,y,z=V(*p)-V(*o); c,s=np.cos(a),np.sin(a); return tuple(V(x*c+z*s,y,-x*s+z*c)+V(*o))
def person(lean=0,stride=.0,armL=None,armR=None,extra=None,crouch=0,lo=None,hi=None,head=0,beard=BR):
    """facing +x, 1.72 m; lean bends the body forward from the hips; arms are lists of three joints given for an upright body"""
    s=S(.05); H=(0,0,.86); R=lambda p:rot(p,H,lean) if p[2]>.86 else p; sk=SKIN; hp=lambda p:R(rot(p,(0,0,1.42),head))
    dz=-crouch; D=lambda p:(p[0],p[1],p[2]+(dz if p[2]>.5 else dz*p[2]/.5*.9))
    f=lambda p:D(R(p)); g=lambda p:D(hp(p))
    # skirt: two legs under one robe
    s.path([D((stride*.55,.07,.17)),D((stride*.22,.05,.52)),D((0,0,.95))],[.135,.145,.135],ROBE,k=.09).path([D((-stride*.55,-.07,.17)),D((-stride*.22,-.05,.52)),D((0,0,.95))],[.135,.145,.135],ROBE,k=.09)
    # the cloth between the legs, so it hangs as one robe
    for q in(-.5,-.2,.2,.5): s.c(D((stride*q*.62,.035*np.sign(q),.24)),D((0,0,.95)),.118,.150,ROBE,k=.10)
    s.c(D((-stride*.34,-.03,.22)),D((stride*.34,.03,.22)),.112,.112,ROBE,k=.10)
    s.path([f((0,0,.90)),f((0,0,1.05)),f((0,0,1.28))],[.150,.145,.125],ROBE,k=.07).c(f((0,-.10,1.32)),f((0,.10,1.32)),.105,.105,ROBE,k=.06).c(f((0,-.165,1.33)),f((0,.165,1.33)),.068,.068,ROBE)
    s.c(f((0,0,1.38)),g((.012,0,1.50)),.058,.052,sk,k=.03).e(g((.022,0,1.60)),(.088,.070,.108),sk,k=.02,rot=lean*.6+head).e(g((.035,0,1.545)),(.066,.052,.055),sk,k=.02).c(g((.104,0,1.605)),g((.122,0,1.578)),.012,.016,sk,k=.012)
    for q in(1,-1): s.e(g((.092,q*.027,1.622)),(.009,.012,.007),EYE,k=.004).c(g((.094,q*.014,1.640)),g((.092,q*.042,1.646)),.006,.005,(.10,.07,.05),k=.004)
    if beard: s.e(g((.062,0,1.515)),(.052,.056,.072),beard,k=.018).c(g((.075,0,1.49)),g((.07,0,1.42)),.045,.022,beard,k=.02)
    s.e(g((-.018,0,1.645)),(.099,.085,.092),SC,k=.008,rot=lean*.6+head)
    for q in(1,-1): s.path([g((-.05,q*.03,1.63)),g((-.085,q*.07,1.46)),f((-.09,q*.085,1.32))],[.065,.055,.03],SC,k=.04)
    for A in(armL,armR):
        A=[f(p) for p in A]; s.path(A,[.066,.064,.068],COAT,k=.035); d=V(*A[2])-V(*A[1]); d/=np.linalg.norm(d); s.c(V(*A[2])+d*.045,V(*A[2])+d*.13,.032,.028,sk,k=.008)
    for q in(1,-1): s.c((stride*.55*q-.02,q*.085,.045),(stride*.55*q+.10,q*.09,.035),.046,.036,(.20,.12,.07),k=.012)
    if extra: extra(s,f)
    B=V(.36,.16,.10); C=V(*COAT); Rb=V(*ROBE)
    def pt(v,n,c):
        z=v[:,2]; isr=np.abs(c-Rb).sum(1)<.12; o=c.copy(); top=isr&(z>.62-crouch*.6)&~((np.abs(v[:,1])<.06)&(n[:,0]>.2)); o[top]=C; sash=isr&(np.abs(z-(.98-crouch))<.045); o[sash]=B
        return o*(1+.05*noise(v,55,3)+.05*np.sin(v[:,1]*260)*np.sin(z*260))[:,None]
    lo=lo or (-.62,-.55,0); hi=hi or (.72,.55,2.0)
    return mesh(s,lo,hi,.0145,lambda P,c:cloth(P,.026,3)*np.clip((.98-crouch-P[...,2])*6,0,1)*(np.hypot(P[...,0],P[...,1])<.42),pt)
def club(a,b): return lambda s,f: s.c(a,b,.020,.036,WOOD,k=.006)
def strike(): return person(.20,.34,[(0,.19,1.34),(.16,.30,1.18),(.34,.24,1.30)],[(0,-.19,1.34),(-.10,-.33,1.52),(-.12,-.27,1.78)],lambda s,f:s.c(f((-.02,-.27,1.93)),f((-.52,-.22,2.02)),.018,.036,WOOD,k=.006),lo=(-.62,-.5,0),hi=(.82,.5,2.12))
def ward(): return person(-.30,-.22,[(0,.19,1.34),(.20,.28,1.40),(.30,.10,1.66)],[(0,-.19,1.34),(.20,-.28,1.36),(.30,-.08,1.60)],lo=(-.72,-.48,0),hi=(.56,.48,1.95),head=.15,crouch=.10)
def grab(): return person(.26,.40,[(0,.19,1.34),(.22,.24,1.24),(.45,.15,1.30)],[(0,-.19,1.34),(.22,-.25,1.22),(.45,-.16,1.16)],lo=(-.50,-.46,0),hi=(.98,.46,1.9))
def carry(): return person(.24,.36,[(0,.19,1.34),(.12,.30,1.42),(.02,.26,1.66)],[(0,-.19,1.34),(.06,-.27,1.12),(.22,-.22,.98)],lambda s,f:(s.e(f((-.16,.17,1.60)),(.33,.20,.22),SACK,k=.02,rot=.3),s.c(f((-.40,.16,1.68)),f((-.50,.16,1.74)),.05,.075,SACK,k=.03)),lo=(-.62,-.5,0),hi=(.66,.55,1.98),head=.1)
def cower(): return person(.62,.10,[(0,.19,1.34),(.14,.27,1.50),(.06,.10,1.70)],[(0,-.19,1.34),(.14,-.27,1.50),(.06,-.10,1.70)],crouch=.42,lo=(-.45,-.45,0),hi=(.92,.45,1.35),head=.35)
def point(): return person(.06,.20,[(0,.19,1.34),(.0,.27,1.12),(.10,.26,.92)],[(0,-.19,1.34),(.24,-.23,1.36),(.48,-.20,1.40)],lo=(-.45,-.5,0),hi=(.85,.5,1.9))
MK=dict(strike=strike,ward=ward,grab=grab,carry=carry,cower=cower,point=point)
def go(n):
    v,nn,c,t=MK[n](); np.savez(f'out/life/{n}.npz',v=v.astype('f4'),n=nn.astype('f4'),c=c.astype('f4'),t=t.astype('u4')); return n,len(v),v.min(0).round(2).tolist(),v.max(0).round(2).tolist()
if __name__=='__main__':
    import multiprocessing as mp
    with mp.get_context('fork').Pool(3) as p:
        for o in p.imap(go,sys.argv[1:] or list(MK)): print(*o,flush=True)
