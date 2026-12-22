# opens each public picture page once, slowly, and keeps its title, verses, usage rights and the preview picture the page itself loads
from playwright.sync_api import sync_playwright
import os,json,re,time
px=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy'); t=json.load(open('t.json'))
SK=re.compile(r'8-bit|cartoon|songbook|graphic-novel|vector|sketch|abstract|the-dance|coloring|mosaic|low-poly')
EX='a-man-looks-into-an-open-tomb caiaphas-house-courtyard-jesus-on-trial david-in-ecstatic-worship deborah-judges-israel-under-the-palm-tree divine-serenity-in-the-lions-den elijah-prays-for-death jesus-breaking-bread-at-the-last-supper jesus-contemplating-after-hearing-of-lazarus-s-death jonah-boards-a-ship-at-joppa kcs-passover-and-feast-of-unleavened-bread nehemiah-inspecting-the-ruined-wall-and-gates-of-jerusalem obs-3-6-animals-enter-noah-s-ark paul-and-barnabas-debate-circumcision-in-antioch paul-aquila-and-priscilla-practicing-tentmaking priscilla-and-aquila-explain-the-way-to-apollos solomon-s-majestic-throne the-altar-of-burnt-offering-in-the-tabernacle the-burning-bush the-empty-tomb the-father-runs the-israelite-exile-to-babylon the-post-flood-migration-to-shinar floating-iron-axe-head-in-the-jordan-river-waters an-ephah-of-flour salt shepherds-bag the-good-shepherd-with-his-flock proposed-synagogue-interior-at-capernaum-1st-century-ad-hypothetical-reconstruct inside-the-synagogue-in-nazareth-smaller-synagogue four-drachma-coin m0223-cloak-of-camel-hair phoenician-canaanite-merchant-ship-ship-to-tarshish man-beside-a-broken-cistern earth-s-fragility-and-creation grass-that-withers'.split()
J=[]
for k,v in sorted(t.items()):
    if SK.search(k): continue
    w=[x for x in v if re.search(r'-watercolor-[0-9a-f]{8}$',x)] or [x for x in v if 'watercolor' in x]
    if w: J.append((k,w[0]))
    elif k in EX: J.append((k,([x for x in v if 'historical-realism' in x] or [x for x in v if 'etching' not in x] or v)[0]))
from obi_events import EV,FIRST
P=FIRST+list(EV.values()); J.sort(key=lambda x:P.index(x[0]) if x[0] in P else 999); print('missing',[k for k in P if k not in dict(J)])
print(len(J),flush=True); M=json.load(open('pg.json')) if os.path.exists('pg.json') else {}
with sync_playwright() as pw:
    b=pw.chromium.launch(proxy={'server':px} if px else None); c=b.new_context(viewport={'width':1200,'height':1000}); p=c.new_page(); im=[]
    def on(r):
        if r.status==200 and 'image' in (r.headers.get('content-type') or '') and ('storage/v1' in r.url or 'image-asset' in r.url):
            try: im.append((r.url,r.body()))
            except Exception: pass
    p.on('response',on)
    for k,s in J:
        if k in M: continue
        im.clear()
        try:
            p.goto('https://openbibleimages.org/image/'+s,timeout=60000); p.wait_for_function("document.body.innerText.includes('USAGE RIGHTS')",timeout=30000); p.wait_for_function("[...document.images].some(i=>i.naturalWidth>=500&&i.clientWidth>250)",timeout=25000); p.wait_for_timeout(500)
            x=p.inner_text('body'); g=lambda a,z:(re.search(a+r'\n+(.*?)\n+'+z,x,re.S) or [0,''])[1].strip()
            h=s[-8:]; src=p.evaluate("[...document.images].map(i=>[i.currentSrc,i.naturalWidth,i.clientWidth]).sort((a,b)=>b[2]-a[2])[0]")
            q=[z for z in im if z[0]==src[0]] or sorted([z for z in im if h in z[0]],key=lambda z:-len(z[1]))
            if q: open(f'pg/{k}.img','wb').write(q[0][1])
            M[k]=dict(s=s,title=(re.search(r'Sign In\n+(.*?)\n',x) or [0,''])[1],desc=g('DESCRIPTION','SCRIPTURE'),ref=g('SCRIPTURE','TYPE'),lic=g('USAGE RIGHTS','IMAGE DETAILS'),src=src,got=len(q[0][1]) if q else 0)
            print(k,M[k]['lic'][:60].replace('\n',' | '),src[1],M[k]['got'],flush=True); json.dump(M,open('pg.json','w'))
        except Exception as e: print('no',k,str(e)[:80],flush=True)
        time.sleep(2)
print('end',flush=True)
