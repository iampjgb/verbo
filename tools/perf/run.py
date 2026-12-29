"""How fast Verbo is, on a computer slowed down 4 times (about a cheap phone): python tools/perf/run.py [folder of the app] [rounds]
Prints the middle, and between brackets the 75th and 95th percentile, of every action; a try without an answer stops the test, and OUT=file.json keeps every single time, so two versions can be compared on the same computer. Run them one after the other, never side by side.
paint = from the tap until the screen changed (what a person feels); show = until what was asked for is there; busy = the longest time the app didn't answer."""
import json,os,statistics as st,sys,tempfile
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
APP=Path(sys.argv[1] if len(sys.argv)>1 else Path(__file__).resolve().parents[2]).resolve();N=int(sys.argv[2]) if len(sys.argv)>2 else 5;NOTES=int(os.environ.get('NOTES','1000'))
class Q(SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
site=tempfile.TemporaryDirectory();(Path(site.name)/'v3').symlink_to(APP,target_is_directory=True);srv=ThreadingHTTPServer(('127.0.0.1',0),partial(Q,directory=site.name));Thread(target=srv.serve_forever,daemon=True).start();URL=f'http://127.0.0.1:{srv.server_port}/v3/'
WATCH="""(()=>{window.__L=[];try{new PerformanceObserver(l=>l.getEntries().forEach(e=>__L.push([e.startTime,e.duration]))).observe({type:'longtask',buffered:true})}catch(e){}
window.__home=0;const t=setInterval(()=>{if(!__home&&document.querySelector('.hqx .hqc')){__home=performance.now()}if(__home&&!document.getElementById('vb-boot')){window.__clear=performance.now();clearInterval(t)}},16);
// run an action and say when the screen changed and when it was there
window.__act=async(go,there)=>{const t0=performance.now();__L.length=0;let paint=0;go();requestAnimationFrame(()=>{const c=new MessageChannel();c.port1.onmessage=()=>paint=performance.now()-t0;c.port2.postMessage(0)});for(;;){await new Promise(r=>requestAnimationFrame(r));let ok=false;try{ok=there()}catch(e){}if(ok&&paint)break;if(performance.now()-t0>30000)return null}const show=performance.now()-t0;await new Promise(r=>setTimeout(r,900));return {paint,show,busy:Math.max(0,...__L.map(x=>x[1]))}}})()"""
SEED="""async n=>{const W='Grace and peace to you from God our Father and the Lord Jesus Christ who loved us and gave himself'.split(' '),now=Date.now(),L=[];for(let i=0;i<n;i++){const w=[];for(let k=0;k<60;k++)w.push(W[(i*7+k*3)%W.length]);const b=w.join(' ');L.push({id:'s'+i,title:'Note '+i,html:'<p>'+b+'</p><p><b>John 3:'+(i%30+1)+'</b></p>',body:b,createdAt:now-i*36e5,updatedAt:now-i*36e5,kind:i%3?'note':'dev',ref:'John 3:'+(i%30+1)})}
const d=await new Promise(r=>{const q=indexedDB.open('verbo-lib',2);q.onsuccess=()=>r(q.result)});await new Promise(r=>{const t=d.transaction('meta','readwrite');t.objectStore('meta').put(L,'notes');t.oncomplete=r});d.close();localStorage.setItem('verbo-welcomed','1')}"""
vis="const V=s=>[...document.querySelectorAll(s)].some(e=>e.offsetParent&&e.getBoundingClientRect().height>0);"
# name: [prepare, action, there]
ACT={
 'Open the Bible':["__vbApp.goTab('home')","__vbApp.goTab('read')","V('.rinf .verse[data-v=\"5\"]')"],
 'Next chapter':["__vbApp.goTab('read');__vbApp.openPassage('Romans',7)","__vbApp.openPassage('Romans',8)","V('[data-chh=\"Romans 8\"]')&&__vbApp.state.ch===8&&V('.rinf .verse[data-v=\"5\"]')"],
 'Tap a verse':["__vbApp.goTab('read')","document.querySelector('.rinf .verse[data-v=\"2\"]').click()","V('.vbar')"],
 'Open Study':["__vbApp.setState({sel:[],overlay:null})","__vbApp.openStudy?__vbApp.openStudy(2):__vbApp.setState({overlay:'study',studyV:2,studyScope:'verse'})","V('.sheet[aria-label=\"Study\"] .tabbar')"],
 'Open Journal':["__vbApp.setState({overlay:null});__vbApp.goTab('home')","__vbApp.goTab('notes')","V('.jnr')||V('.jncl')"],
 'Open Library':["__vbApp.goTab('home')","__vbApp.goTab('library')","V('.xtools')||V('.vgrid')"],
 'Open Search':["__vbApp.goTab('home')","__vbApp.goTab('search')","V('.srtop input')"],
 'Back to Home':["__vbApp.goTab('library')","__vbApp.goTab('home')","V('.hqx .hqc')"]}
def pc(a,q): a=sorted(a);return a[min(len(a)-1,int(round(q*(len(a)-1))))]
def main():
 R={}
 add=lambda k,m,v:R.setdefault(k,{}).setdefault(m,[]).append(v)
 with sync_playwright() as pw:
  c=pw.chromium.launch_persistent_context(tempfile.mkdtemp(),executable_path=os.environ.get('VERBO_TEST_CHROMIUM') or None,viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,args=['--enable-precise-memory-info','--js-flags=--expose-gc'])
  p=c.pages[0];p.set_default_timeout(120000);p.goto(URL);ev=p.evaluate
  def ready():
   for _ in range(2400):
    try:
     if ev("!!(window.__vbApp&&__vbApp.state.notesReady&&window.__clear||0)"): return
    except Exception: pass
    p.wait_for_timeout(50)
   raise SystemExit('not ready')
  c.add_init_script(WATCH);p.reload();ready();ev(SEED,NOTES)
  for _ in range(1200):
   if ev("localStorage.getItem('verbo-offready')==='1'&&!!navigator.serviceWorker.controller"): break
   p.wait_for_timeout(250)
  else: raise SystemExit('FAILED: never ready offline')
  cd=c.new_cdp_session(p);cd.send('Emulation.setCPUThrottlingRate',{'rate':4})
  for i in range(N+1):
   ev("__vbApp.goTab('home')");p.wait_for_timeout(1500);p.goto(URL);ready();p.wait_for_timeout(200);h,k=ev("[__home,__clear]");p.wait_for_timeout(9000);L=ev("__L")
   if i: add('Start','home',h);add('Start','clear',k);add('Start','busy',max(x[1] for x in L));add('After the start, 9 s','busy',max([x[1] for x in L if x[0]>k+100] or [0]));add('After the start, 9 s','sum of tasks over 50 ms',sum(x[1] for x in L if x[0]>k+100))
   if i==N: break
  for k,(pre,act,there) in ACT.items():
   for i in range(N+1):
    ev(pre+';0');p.wait_for_timeout(1300);r=ev("()=>{"+vis+"return __act(()=>{"+act+"},()=>"+there+")}")
    if not r: raise SystemExit(f'FAILED: no answer within 30 s: {k}')
    if i: [add(k,m,v) for m,v in r.items()]
  # typing in Search, letter by letter, as a person does
  for i in range(N+1):
   ev("__vbApp.goTab('search');0");p.wait_for_timeout(600);b=p.locator('.srtop input').first;b.fill('');p.wait_for_timeout(500);b.focus();ev("()=>{__L.length=0;window.__e=[];window.__ev=window.__ev||new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(e.name==='keydown'||e.name==='input'||e.name==='keypress')__e.push(e.duration)}));try{__ev.observe({type:'event',durationThreshold:16})}catch(e){}}")
   for ch in 'grace and': p.keyboard.press('Space' if ch==' ' else ch);p.wait_for_timeout(140)
   t=ev("()=>performance.now()");ev("()=>{"+vis+"return new Promise(r=>{const g=()=>V('.gsgh')||V('.gsug')?r():requestAnimationFrame(g);g()})}");p.keyboard.press('Enter')
   d=ev("()=>new Promise(r=>{const t=performance.now(),g=()=>[...document.querySelectorAll('.gsgh')].some(e=>e.offsetParent&&/Bible/.test(e.textContent))?r(performance.now()-t):performance.now()-t>60000?r(-1):requestAnimationFrame(g);g()})");p.wait_for_timeout(2500);e=ev("()=>[Math.max(0,...__e),Math.max(0,...__L.map(x=>x[1])),__L.reduce((a,x)=>a+x[1],0)]")
   if d<0: raise SystemExit('FAILED: no Bible results within 60 s')
   if i: add('Typing in Search','slowest letter',e[0]);add('Typing in Search','busy',e[1]);add('Typing in Search','sum of tasks over 50 ms',e[2]);add('Typing in Search','results',d)
  cd.send('Emulation.setCPUThrottlingRate',{'rate':1});p.wait_for_timeout(500);ev("window.gc&&gc()");p.wait_for_timeout(300);add('Memory','MB after all this',ev("performance.memory.usedJSHeapSize/1048576"));add('Memory','elements on the page',ev("document.querySelectorAll('*').length"));c.close()
 print(f'{APP.name}: {N} rounds, {NOTES} notes, computer slowed down 4 times');out={}
 for k,m in R.items():
  print(f'{k:22}',' | '.join(f'{a} {st.median(v):.0f} ({pc(v,.75):.0f}, {pc(v,.95):.0f})' for a,v in m.items()));out[k]={a:[round(x,1) for x in v] for a,v in m.items()}
 if os.environ.get('OUT'): Path(os.environ['OUT']).write_text(json.dumps(out))
main();srv.shutdown();site.cleanup()
