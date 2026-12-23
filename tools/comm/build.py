# Builds data/cm/<id>/<book>.gz for the book reader from the CrossWire SWORD commentary modules (all public domain), keeping tables, italics, lists, links and footnotes.
# Run in a folder that holds the unzipped modules in x/<module>: python3 build.py <out dir>. Each file is gzip JSON {"<chapter>": [[first verse, last verse, html], ...]}; first verse 0 is a chapter introduction, -1 a book introduction
import sys,os,re,html,json,gzip,collections
from raw import entries
OUT=sys.argv[1] if len(sys.argv)>1 else ''; ONLY=sys.argv[2:]
IDS={'cat':'Catena','mhc':'MHC','jfb':'JFB','kd':'KD','bar':'Barnes','cla':'Clarke','cal':'CalvinCommentaries','tdv':'TDavid'}
DIRS={k:k+'2' for k in('cal','kd','jfb','mhc','cla')} # a changed set needs a new folder: phones keep data files for good
BK=[b[0] for b in json.loads(re.search(r'const D = \{"books":(\[\[.*?\]\])',open('/home/claude/v3/index.html').read()).group(1))]
OS='Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split()
OX={k.lower():BK[i] for i,k in enumerate(OS)}
for k,i in {'ge':0,'gn':0,'ex':1,'exo':1,'le':2,'lv':2,'nu':3,'nm':3,'de':4,'dt':4,'deu':4,'jos':5,'jdg':6,'jud':64,'ru':7,'rut':7,'1sa':8,'2sa':9,'1ki':10,'2ki':11,'1kin':10,'2kin':11,'1ch':12,'2ch':13,'1chron':12,'2chron':13,'ezr':14,'ne':15,'es':16,'est':16,'jb':17,'psa':18,'pss':18,'pr':19,'pro':19,'ec':20,'ecc':20,'eccles':20,'so':21,'sos':21,'sng':21,'son':21,'solo':21,'is':22,'je':23,'la':24,'eze':25,'da':26,'ho':27,'joe':28,'am':29,'amo':29,'ob':30,'oba':30,'jon':31,'jnh':31,'mi':32,'na':33,'zep':35,'hg':36,'zec':37,'mt':39,'mat':39,'mk':40,'mar':40,'mr':40,'lk':41,'luk':41,'lu':41,'jn':42,'joh':42,'ac':43,'act':43,'ro':44,'1co':45,'2co':46,'ga':47,'php':49,'phi':49,'1th':51,'2th':52,'1thes':51,'2thes':52,'1ti':53,'2ti':54,'1timm':53,'2timm':54,'tit':55,'tts':55,'phm':56,'phlm':56,'jam':58,'jms':58,'ja':58,'1pe':59,'2pe':60,'1jo':61,'2jo':62,'3jo':63,'1jn':61,'2jn':62,'3jn':63,'re':65,'1joh':61,'2joh':62,'3joh':63,'jde':64,'sol':21,'zac':37,'plm':56,'1cor':45,'2cor':46,'gall':47}.items(): OX.setdefault(k,BK[i])
esc=lambda t:html.escape(html.unescape(t),quote=False)
def ref(q):
    q=q.replace('Bible:','').strip().split(' ')[0]; m=re.match(r'^(\w+)\.(\d+)(?:\.(\d+))?(?:-(\w+)\.(\d+)(?:\.(\d+))?)?$',q)
    if not m: return ''
    b=OX.get(m[1].lower()); 
    if not b: return ''
    r=f'{b} {m[2]}'
    if m[3] and m[3]!='0':
        r+=':'+m[3]
        if m[4] and m[4]==m[1] and m[5]==m[2] and m[6] and m[6]!=m[3]: r+='-'+m[6]
        elif m[4] and m[4]==m[1] and m[5]!=m[2] and m[6]: r+=f'\u2013{m[5]}:{m[6]}'
    return r
def scrip(q):
    m=re.match(r'^\s*(\w+)\.? (\d+):(\d+)(?:-(\d+))?(?:,[\d,-]*)?\s*$',q)
    return ref(f'{m[1]}.{m[2]}.{m[3]}'+(f'-{m[1]}.{m[2]}.{m[4]}' if m[4] else '')) if m else ''
SMALL=set('of the and to in on a an by for from with or at'.split())
# Treasury of David: one entry a psalm, split into its parts (overview, exposition, notes, hints) and at each "Verse 3." in them
def psalm(h):
    out=[];part='';v=0
    for b in re.findall(r'<(?:h4|p|ul|div)\b.*?</(?:h4|p|ul|div)>(?=<|$)',h,re.S):
        m=re.match(r'<h4>(.*?)</h4>$',b)
        if m:
            part=re.sub(r'^Psalm \d+\s*','',m[1]).strip() or 'Overview'; rest=''
            q=re.match(r'(overview|exposition|explanatory notes(?: and quaint sayings)?|hints to (?:the village preachers?|preachers?))\b[.:]?\s*(.*)$',part,re.I|re.S)
            if q: part={'o':'Overview','h':'Hints for preachers'}.get(q[1][0].lower()) or ('Exposition' if q[1][:3].lower()=='exp' and q[1][3].lower()=='o' else 'Explanatory notes'); rest=q[2]
            elif len(re.sub('<[^>]+>','',part))>70: rest=part; part=out[-1][3] if out else 'Overview'
            else: part=re.sub('<[^>]+>','',part).rstrip('.'); part=part[0].upper()+part[1:].lower()
            v=0
            if not rest: continue
            b='<p>'+rest+'</p>'
        m=re.match(r'<p>(?:<(?:em|strong)>)*\s*(?:Verses?|Ver\.)\s*(\d+)',b)
        if m and part!='Overview': v=int(m[1])
        if out and out[-1][3]==part and out[-1][0]==v: out[-1][2]+=b
        else: out.append([v,v,b,part])
    return out
def tcase(t):
    if t.upper()!=t or not re.search('[A-Z]{3}',t): return t
    w=t.lower().split(' ')
    return ' '.join(x if (i and re.sub(r'\W','',x) in SMALL) else re.sub(r'[a-z]',lambda m:m[0].upper(),x,count=1) for i,x in enumerate(w))
HI={'italic':('<em>','</em>'),'bold':('<strong>','</strong>'),'small-caps':('<span class="usc">','</span>'),'super':('<sup>','</sup>'),'underline':('<em>','</em>')}
TOK=re.compile(r'<(/?)([\w:]+)((?:\s+[\w:.-]+="[^"]*")*)\s*(/?)>|([^<]+)|(<)')
UNK=collections.Counter()
def conv(raw,notes,flat=False,nn=None):
    out=[];buf=[];st=[];i=0;ctx=[]   # ctx: open tables and lists, each collecting its own blocks
    def cur(): return ctx[-1]['b'] if ctx else out
    def flush(tag='p',cls=''):
        nonlocal buf
        s=''.join(buf)+''.join(c for _,_,c in reversed(st)); buf=[o for _,o,_ in st]
        s=re.sub(r'<(em|strong|sup|span)(?: class="usc")?>\s*</\1>','',s); s=re.sub(r'\s+',' ',s).strip(); s=re.sub(r'\s+([,;:.!?)])',r'\1',s) ; s=re.sub(r'--+','\u2014',s)
        if not re.sub(r'<[^>]+>|\s','',s): return
        pl=re.sub('<[^>]+>','',s).strip()
        if tag=='p' and not ctx and len(pl)<90 and pl.upper()==pl and len(re.findall('[A-Z]',pl))>5 and '<a' not in s: tag='h4'; s=html.escape(tcase(html.unescape(pl)),quote=False)
        if tag=='h4': s=re.sub(r'</?(?:strong|em)>','',s); s=s if '<' in s else html.escape(tcase(html.unescape(s)),quote=False)
        cur().append(s if tag=='' else f'<{tag}{cls}>{s}</{tag}>')
    toks=list(TOK.finditer(raw)); k=0; line=0; title=None
    while k<len(toks):
        m=toks[k]; k+=1
        if m[5] is not None: buf.append(esc(m[5])); continue
        if m[6]: buf.append('&lt;'); continue
        close,t,at,selfc=m[1],m[2],m[3] or '',m[4]; A=dict(re.findall(r'([\w:.-]+)="([^"]*)"',at)); ty=A.get('type','')
        if t=='note':
            if close or selfc: continue
            d=1;j=k
            while j<len(toks) and d:
                q=toks[j]
                if q[2]=='note': d+= -1 if q[1] else (0 if q[4] else 1)
                j+=1
            body=raw[toks[k].start():toks[j-1].start()] if j-1>k else ''; k=j
            nh=conv(body,[],True); 
            if nh and nn is not None: nn[0]+=1; buf.append(f'<sup><a class="ufn" data-h="{html.escape(nh)}">{nn[0]}</a></sup>')
            continue
        if t=='hi' or t=='i' or t=='b':
            if t!='hi': ty={'i':'italic','b':'bold'}[t]
            if close:
                for x in range(len(st)-1,-1,-1):
                    if st[x][0]==t:
                        tail=st[x+1:]; buf.append(''.join(c for _,_,c in reversed(tail))+st[x][2]+''.join(o for _,o,_ in tail)); del st[x]; break
            elif not selfc: o,c=HI.get(ty,('','')); st.append((t,o,c)); buf.append(o)
            continue
        if t in('reference','scripRef'):
            if close:
                for x in range(len(st)-1,-1,-1):
                    if st[x][0]=='ref': buf.append(''.join(c for _,_,c in reversed(st[x+1:]))+st[x][2]+''.join(o for _,o,_ in st[x+1:])); del st[x]; break
            elif not selfc:
                r=ref(A.get('osisRef','')) if t=='reference' else scrip(A.get('passage','')); o,c=(f'<a class="uref" data-ref="{r}">','</a>') if r else ('',''); st.append(('ref',o,c)); buf.append(o)
            continue
        if t=='br' or t=='lb':
            # Barnes: two breaks part paragraphs, one inside a line is a space
            q=k
            while q<len(toks) and toks[q][5] is not None and not toks[q][5].strip(): q+=1
            if t=='br' and q<len(toks) and toks[q][2]=='br': k=q+1; flush()
            else: buf.append(' ')
            continue
        if t=='div':
            if ty=='x-p' or ty in('section','introduction') or not ty: 
                if ty=='x-p' or close or ty: flush()
            continue
        if t in('p','blockquote'): flush(); continue
        if t in('title','h'):
            if close: flush('h4')
            else: flush()
            continue
        if t in('lg',): flush(); continue
        if t=='l':
            if close or 'eID' in A: flush('p',' class="uln"')
            else: flush()
            continue
        if t=='table':
            if close:
                flush()
                while ctx and ctx[-1]['k']!='t': fin(ctx,out)
                if ctx: fin(ctx,out)
            else: flush(); ctx.append({'k':'t','b':[],'r':[]})
            continue
        if t in('row','cell'):
            T=next((c for c in reversed(ctx) if c['k']=='t'),None)
            if not T: 
                if not close: flush()
                continue
            if t=='row':
                if not close: T['r'].append([])
            elif not close: T['b']=[]; buf=[o for _,o,_ in st]
            else:
                flush(); 
                if not T['r']: T['r'].append([])
                T['r'][-1].append(T['b']); T['b']=[]
            continue
        if t=='list':
            flush()
            if close:
                if ctx and ctx[-1]['k']=='l': fin(ctx,out)
            else: ctx.append({'k':'l','b':[],'r':[]})
            continue
        if t=='item':
            flush(); 
            if ctx and ctx[-1]['k']=='l' and close: ctx[-1]['r'].append(ctx[-1]['b']); ctx[-1]['b']=[]
            continue
        if t in('foreign','a','name','chapter','milestone','figure','seg','q','verse','transChange','w','label','head'): continue
        UNK[t]+=1
    flush()
    while ctx: fin(ctx,out)
    return ' '.join(re.sub(r'</?(?:p|h4)[^>]*>',' ',x) for x in out).strip() if flat else ''.join(out)
one=lambda bl: re.sub(r'^<p>(.*)</p>$',r'\1',bl[0],flags=re.S) if len(bl)==1 and bl[0].count('<p')==1 else ''.join(bl)
def fin(ctx,out):
    c=ctx.pop(); to=ctx[-1]['b'] if ctx else out
    if c['b']: (c['r'][-1].append(c['b']) if c['k']=='t' and c['r'] else c['r'].append([c['b']] if c['k']=='t' else c['b']))
    if c['k']=='l': to.append('<ul>'+''.join('<li>'+one(r)+'</li>' for r in c['r'] if r)+'</ul>') if any(c['r']) else None; return
    rows=[r for r in c['r'] if any(r)]
    if not rows: return
    w=max(len(r) for r in rows)
    if w==1: to.extend(b for r in rows for x in r for b in x); return   # a one-column table is only a frame
    if len(rows)>1 and len([x for x in rows[0] if x])==1: to.append('<h4>'+re.sub(r'</?(?:p|strong|em|h4)[^>]*>','',one(next(x for x in rows[0] if x)))+'</h4>'); rows=rows[1:]
    to.append('<div class="utbl"><div class="utw"><table>'+''.join('<tr>'+''.join(f'<td{" colspan="+chr(34)+str(w)+chr(34) if len(r)==1 else ""}>'+one(x)+'</td>' if x else '<td></td>' for x in r)+'</tr>' for r in rows)+'</table></div><div class="utb"><span>Scroll sideways to see all columns</span><button type="button" data-full="1">Full size</button></div></div>')
if __name__=='__main__':
    for cid,m in IDS.items():
        if ONLY and cid not in ONLY: continue
        d=os.path.join(OUT,DIRS.get(cid,cid)); os.makedirs(d,exist_ok=True); B=collections.defaultdict(lambda:collections.defaultdict(list)); nn={}
        st=collections.Counter()
        for k,b,c,v1,v2,raw in entries(m):
            if k in('mod','tst'): 
                t=re.sub('<[^>]+>','',raw).strip()
                if t: print(cid,k,len(t),t[:90])
                continue
            key=(b,c or 1); n=nn.setdefault(key,[0]); h=conv(raw,None,False,n)
            if cid in('cla','bar'): h=re.sub(r'^<p><strong>Verses? \d+(?:[-,]\d+)?\.?</strong></p>|^(<p>)(?:<strong>)?Verses? \d+(?:[-,]\s?\d+)?\.(?:</strong>)?\s*',lambda m:m[1] or '',h)
            if cid=='cat':
                h=re.sub(r'([a-z][.,:;?!)\u2019"]*)(\d{1,2}\. ?)(?=["\u2018A-Z])',r'\1 \2',h); h=re.sub(r'(?<!<p>)\s*(<strong>[^<]{2,60}:</strong>)',r'</p><p>\1',h)
            if not re.sub('<[^>]+>','',h).strip(): continue
            if cid=='tdv':
                P=psalm(h) if k!='book' else [[-1,0,h]]; B[b][c or 1].extend(P); st['sec']+=len(P); st['ref']+=h.count('class="uref"'); continue
            B[b][c or 1].append([-1 if k=='book' else 0 if k=='chap' else v1,v2,h]); st['sec']+=1; st['tab']+=h.count('<table'); st['ref']+=h.count('class="uref"'); st['fn']+=h.count('class="ufn"')
        if cid=='cal':
            # the module puts a passage's heading and its English and Latin table at the end of the entry before it: move them to the entry they belong to
            TL=re.compile(r'((?:<h4>(?:(?!</h4>).)*</h4>|<p>(?:(?!</p>).){0,60}</p>)*<div class="utbl">(?:(?!<div class="utbl">).)*?</button></div></div>(?:<p>(?:(?!</p>).){0,40}</p>)?)$',re.S); mv=0
            for b,C in B.items():
                L=[(c,x) for c in sorted(C) for x in C[c]]
                for (c0,a),(c1,z) in zip(L,L[1:]):
                    m=TL.search(a[2])
                    if m and m.start()>0:
                        t=m[1]; a[2]=a[2][:m.start()]; mv+=1
                        if c1!=c0: C[c1].insert(0,[0,0,re.sub(r'^<h4>Chapter \d+\.?</h4>','',t),'The passage'])
                        else: z[2]=t+z[2]
            print('  tables moved',mv,'left at an end',sum(1 for C in B.values() for L in C.values() for x in L if TL.search(x[2])))
        for C in B.values():
            for c in C: C[c].sort(key=lambda x:x[0])  # verse order; notes on one verse keep the order of the book
        gz=0;rw=0
        for b,C in B.items():
            j=json.dumps(C,ensure_ascii=False,separators=(',',':')).encode(); z=gzip.compress(j,9,mtime=0); open(f'{d}/{b}.gz','wb').write(z); gz+=len(z); rw+=len(j)
        print(cid,'books',len(B),'chapters',sum(len(C) for C in B.values()),dict(st),'MB',round(rw/1e6,1),'gz',round(gz/1e6,2),'biggest',max((os.path.getsize(f'{d}/{b}.gz')//1000,BK[b]) for b in B))
        if len(B)<66: print('  books:',sorted(B))
    print('unknown tags',UNK)
