"""Backups from an iPhone to an iPad in Safari's engine (WebKit): python tools/ci/safari.py
The other browser tests run in Chrome. Safari keeps files differently: before v355 a photo restored from a big backup turned into the whole backup file once Verbo was opened again, and only this engine shows it."""
import base64,re,struct,tempfile,zlib
import testsite as T
from playwright.sync_api import sync_playwright
def png(w,h):
 raw=b''.join(b'\0'+bytes([(x*y)&255 for x in range(w*3)]) for y in range(h));ch=lambda t,d:struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d));return b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2,0,0,0))+ch(b'IDAT',zlib.compress(raw))+ch(b'IEND',b'')
SHARE="""if(/^http/.test(location.protocol)){navigator.canShare=()=>true;navigator.share=async d=>{const f=d.files[0],a=new Uint8Array(await f.arrayBuffer());let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode.apply(null,a.subarray(i,i+32768));window.__sent=[f.name,f.type,btoa(s)]};localStorage.setItem('verbo-welcomed','1')}"""
SEED="""async([pic,big,who])=>{const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib',2);q.onsuccess=()=>r(q.result)});const un=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer;
 const now=Date.now(),N=who==='phone'?[['p1','Grace','<p>Grace and <b>peace</b></p><figure data-file="fpic"></figure>',{}],['p2','Morning devotion','<p>Lead me</p>',{kind:'dev',date:now}],['p3','In a folder','<p>Folder note</p>',{fold:'fo1',kind:'note'}],['p4','Drawn','<p>Look</p><figure data-file="fdr"></figure>',{}],['both','On both','<p>Written on the iPhone</p>',{}]]:[['t1','Only on iPad','<p>iPad writing</p>',{}],['both','On both','<p>Written on the iPad</p>',{}]];
 const notes=N.map(([id,title,html,x],i)=>({id,title,html,body:html.replace(/<[^>]+>/g,''),createdAt:now-9e6+i,updatedAt:now-(who==='phone'?1e6:2e6),...x}));
 await new Promise((ok,no)=>{const t=d.transaction(['meta','files'],'readwrite');t.objectStore('meta').put(notes,'notes');if(who==='phone'){t.objectStore('files').put({buf:un(pic),type:'image/png',name:'photo.png'},'fpic');t.objectStore('files').put({strokes:[{t:'pen',c:'ink',w:2,p:[[1,1],[9,9]]}]},'fdr');if(big){const a=new Uint8Array(27*1048576);for(let i=0;i<a.length;i+=4)a[i]=i>>9;t.objectStore('files').put({buf:a.buffer,type:'video/mp4',name:'film.mp4'},'vdq1')}}
  if(who==='phone')t.objectStore('meta').put({v:1,at:now,lines:[[{s:'In the beginning',y:10,h:30,k:'t',n:1}]],ink:[[{i:'s1',t:'pen',c:'ink',w:2,p:[1,1,5,5,9,9]}]],bl:[0],gone:{}},'mb/BSB/m/0/1');t.oncomplete=ok;t.onabort=()=>no(t.error)});d.close();
 if(who==='phone'){localStorage.setItem('verbo-folders',JSON.stringify([{id:'fo1',n:'Sermons',p:null}]));if(big)localStorage.setItem('verbo-videos',JSON.stringify([{id:'vdq1',k:'file',t:'Film',sz:27*1048576,at:1}]))}
 const A=window.__vbApp,k=who==='phone'?'John':'Romans';A.setState({hl:{...A.state.hl,[k+'.3.16']:'yellow'}})}"""
HAVE="""async()=>{const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib',2);q.onsuccess=()=>r(q.result)}),g=(s,m,k)=>new Promise(r=>{const q=d.transaction(s).objectStore(s)[m](k);q.onsuccess=()=>r(q.result)});const ns=(await g('meta','get','notes'))||[],keys=await g('files','getAllKeys'),F={};for(const k of keys){let f=await g('files','get',k);if(f.strokes){F[k]='drawing '+f.strokes.length;continue}const a=new Uint8Array(f instanceof Blob?await f.arrayBuffer():f.buf);let h=0;for(let i=0;i<a.length;i++)h=(h*31+a[i])|0;F[k]=a.length+' '+h}
 const mb=(await g('meta','getAllKeys')).filter(k=>/^mb\\//.test(k)),mk=[];for(const k of mb)mk.push([k,(await g('meta','get',k)).ink.flat().length]);d.close();return {n:ns.map(x=>[x.id,x.title,(x.html||'').replace(/<[^>]+>/g,''),x.fold||null]).sort(),f:F,mb:mk,fo:JSON.parse(localStorage.getItem('verbo-folders')||'[]').map(x=>x.n),hl:Object.keys(JSON.parse(localStorage.getItem('verbo-read')||'{}').hl||{}),vd:JSON.parse(localStorage.getItem('verbo-videos')||'[]').length}}"""
def go(pw,name,**kw):
 dv={k:v for k,v in pw.devices[name].items() if k!='default_browser_type'};c=pw.webkit.launch_persistent_context(tempfile.mkdtemp(),timezone_id='Asia/Manila',reduced_motion='reduce',service_workers='block',**dv);p=c.pages[0] if c.pages else c.new_page();p.set_default_timeout(20000);p.on('pageerror',lambda e:errs.append(str(e)));p.on('dialog',lambda d:d.accept());p.add_init_script(SHARE);p.goto(T.URL,wait_until='domcontentloaded');p.wait_for_function('window.__vbApp&&__vbApp.state.notesReady');p.wait_for_timeout(800);return c,p
def re_(p): p.wait_for_timeout(1500);p.goto('about:blank');p.goto(T.URL,wait_until='domcontentloaded');p.wait_for_function('window.__vbApp&&__vbApp.state.notesReady');p.wait_for_timeout(1000)
def back(p): p.evaluate("__vbApp.goTab('home')");p.wait_for_timeout(500);p.get_by_role('button',name='Open menu').first.click();p.get_by_role('button',name='Offline and backup').first.click();p.get_by_role('button',name='Restore',exact=True).wait_for()
errs=[]
def restore(t,sent,lock):
 back(t);t.locator('#vb-in-restore').set_input_files({'name':sent[0],'mimeType':sent[1],'buffer':sent[2]})
 if lock: t.locator('#vb-enc-open').fill(PASS);t.get_by_role('dialog',name='This backup is locked').locator('.pill.pri').click()
 t.wait_for_function("document.body.innerText.includes('Restore everything')||document.body.innerText.includes('Nothing on this phone was removed')",timeout=90000)
 e=t.get_by_role('button',name='Restore everything')
 if e.count(): e.click()
 d=t.get_by_role('dialog').filter(has_text='Nothing on this phone was removed');d.wait_for(timeout=90000);tx=d.inner_text();t.get_by_role('button',name='Done',exact=True).click();re_(t);return tx,t.evaluate(HAVE)
PASS='grace and peace to you'
with sync_playwright() as pw:
 for big,lock in ((0,0),(0,1),(1,0),(1,1)):
  c,p=go(pw,'iPhone 15');p.evaluate(SEED,[base64.b64encode(png(300,200)).decode(),big,'phone']);re_(p);back(p)
  if lock:
   p.get_by_role('button',name=re.compile('^Backups are not locked')).first.click();p.locator('#vb-enc-1').fill(PASS);p.locator('#vb-enc-2').fill(PASS);p.get_by_role('dialog',name='Protect your backups').locator('.pill.pri').click();d=p.get_by_role('dialog',name='Save your recovery key');d.get_by_role('checkbox').check(timeout=30000);d.locator('.pill.pri').click();p.get_by_text('Backups are now locked').first.wait_for()
  src=p.evaluate(HAVE);p.get_by_role('button',name='Save a backup',exact=True).click();b=p.get_by_role('button',name='Save or share');b.wait_for(timeout=90000);b.click();p.get_by_text('Backup sent').wait_for(timeout=90000);sent=p.evaluate('window.__sent');sent[2]=base64.b64decode(sent[2]);c.close()
  assert sent[0].endswith('.zip' if big else '.json') and ('locked' in sent[0])==bool(lock),sent[0]
  q,t=go(pw,'iPad Pro 11');t.evaluate(SEED,['',0,'pad']);re_(t)
  tx,now=restore(t,sent,lock);n={x[0]:x for x in now['n']}
  assert now['f']==src['f'],('files',src['f'],now['f']);assert {'p1','p2','p3','p4','t1','both'}<=set(n) and n['p3'][3]=='fo1' and now['fo']==['Sermons'] and now['mb']==src['mb'] and now['vd']==src['vd'] and set(now['hl'])=={'John.3.16','Romans.3.16'},now
  # changed on both devices: the newer writing is in the note, the other one beside it
  cp=[x for x in now['n'] if x[0].startswith('both-c')];assert n['both'][2]=='Written on the iPhone' and [x[2] for x in cp]==['Written on the iPad'] and len(n)==7 and 'Kept both versions of \u201cOn both\u201d' in tx,(now['n'],tx)
  tx,two=restore(t,sent,lock);assert two==now and 'Kept' not in tx,('a second time',two,tx)
  if big and not lock:
   # a device where the fault already happened: the same backup puts the right files back
   t.evaluate("""async b=>{const a=Uint8Array.from(atob(b),c=>c.charCodeAt(0)),d=await new Promise(r=>{const q=indexedDB.open('verbo-lib',2);q.onsuccess=()=>r(q.result)});await new Promise(r=>{const t=d.transaction('files','readwrite'),o=t.objectStore('files');o.put({buf:a.buffer,type:'video/mp4',name:'film.mp4'},'vdq1');o.put({buf:a.buffer,type:'image/png',name:'photo.png'},'fpic');t.oncomplete=r});d.close()}""",base64.b64encode(sent[2]).decode());re_(t)
   assert t.evaluate(HAVE)['f']!=src['f'];tx,now=restore(t,sent,lock);assert now['f']==src['f'],('mended',now['f'])
  q.close();print('iPhone to iPad:',sent[0],len(sent[2])>>10,'KB PASS',flush=True)
assert not errs,errs
# offline with the server really gone: the other tests can't switch the internet off in this engine
with sync_playwright() as pw:
 c=pw.webkit.launch_persistent_context(tempfile.mkdtemp(),viewport={'width':390,'height':844},reduced_motion='reduce');p=c.new_page();p.set_default_timeout(20000);p.add_init_script(SHARE);p.goto(T.URL);p.wait_for_function("localStorage.getItem('verbo-offready')==='1'&&navigator.serviceWorker.controller",timeout=180000)
 T.server.shutdown();T.server.server_close()
 for how in ('reload','a new page'):
  if how=='reload': p.reload(wait_until='domcontentloaded')
  else: p.close();p=c.new_page();p.set_default_timeout(20000);p.goto(T.URL,wait_until='domcontentloaded')
  p.wait_for_function('window.__vbApp&&__vbApp.state.notesReady');assert p.evaluate("""()=>{const v=new URL(document.querySelector('script[src*="app.js?v="]').src).searchParams.get('v');return Promise.all(['./app.js?v='+v,'./app.js?v=1'].map(u=>fetch(u).then(r=>r.ok,()=>false)))}""")==[True,False],'app files of another version'
  p.evaluate("__vbApp.openPassage('Romans',8,28)");p.locator('.rinf button[data-v="28"], .rinf .verse[data-v="28"]',has_text='God works all things together').first.wait_for()
  p.evaluate("__vbApp.goTab('search')");p.locator('input:visible').first.fill('grace and peace');p.keyboard.press('Enter');p.locator('.gsgh',has_text='Bible').first.wait_for();p.wait_for_function("[...document.fonts].some(f=>f.family.includes('Literata')&&f.status==='loaded')");print('Offline after',how,'PASS',flush=True)
 c.close()
T.site.cleanup()
