from playwright.sync_api import sync_playwright
from pathlib import Path
from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from tempfile import TemporaryDirectory
from threading import Thread
import os
import re

# Serve the real application at its production subpath, with an ephemeral
# loopback-only port; no external services or test user accounts.
ROOT = Path(__file__).resolve().parents[2]
class QuietHandler(SimpleHTTPRequestHandler):
    outage = False
    def do_GET(self):
        if type(self).outage:
            self.send_response(503)
            self.send_header('Cache-Control','no-store')
            self.end_headers()
            return
        super().do_GET()
    def log_message(self, *_args):
        pass

site = TemporaryDirectory()
(Path(site.name) / 'v3').symlink_to(ROOT, target_is_directory=True)
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=site.name))
Thread(target=server.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{server.server_port}/v3/'
FIXED_DATE = datetime(2026, 12, 21, 8, tzinfo=timezone.utc)
page_errors=[]
def rgb(v):
 nums=re.findall(r'[\d.]+',v)
 if v.startswith('#'):return tuple(int(v[i:i+2],16) for i in (1,3,5))
 return tuple(map(float,nums[:3]))
def lum(color):
 vs=[x/255 for x in rgb(color)];return sum(w*(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x,w in zip(vs,(.2126,.7152,.0722)))
def ratio(a,b):
 x,y=sorted((lum(a),lum(b)));return (y+.05)/(x+.05)
def init(b,theme='dark',width=390):
 c=b.new_context(viewport={'width':width,'height':844},timezone_id='Asia/Manila',reduced_motion='reduce',service_workers='block')
 p=c.new_page();p.set_default_timeout(12000)
 p.on('pageerror',lambda e:page_errors.append(str(e)))
 p.clock.set_fixed_time(FIXED_DATE)
 p.add_init_script(f"localStorage.setItem('verbo-theme','{theme}');localStorage.setItem('verbo-welcomed','1');")
 p.goto(URL,wait_until='domcontentloaded');p.locator('.hqx .hqc').wait_for();p.locator('.hqmap').wait_for();p.evaluate('document.fonts.ready')
 return c,p
def reloadhome(p):
 p.reload(wait_until='domcontentloaded');p.locator('.hqx .hqc').wait_for();p.locator('.hqmap').wait_for()
def dimensions(p,sel):
 return p.locator(sel).evaluate_all("es=>es.map(e=>({label:e.getAttribute('aria-label')||e.innerText||e.className,w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})).filter(e=>e.w<43.9||e.h<43.9)")
def dialog(p):
 p.locator('[role=dialog]:visible').first.wait_for()
 return p.locator('[role=dialog]:visible').evaluate_all("es=>es.map(e=>[e.getAttribute('aria-label'),e.innerText.slice(0,120)])")
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('VERBO_TEST_CHROMIUM') or None)
 for theme,width in [('paper',390),('white',320),('dark',390),('dark',1024)]:
  c,p=init(b,theme,width)
  tok=p.locator('.vb').evaluate("e=>Object.fromEntries(['bg','surface','chip','ink','ink2','muted','primary','on-primary','control','tint','ok','ok-tint','ref','ent','word'].map(k=>[k,getComputedStyle(e).getPropertyValue('--'+k).trim()]))")
  pairs=[('ink','bg',4.5),('ink','surface',4.5),('ink2','surface',4.5),('muted','surface',4.5),('muted','chip',4.5),('primary','surface',4.5),('primary','tint',4.5),('on-primary','primary',4.5),('control','surface',3),('control','chip',3),('ok','ok-tint',4.5),('ent','ok-tint',4.5),('ref','surface',4.5),('word','surface',4.5)]
  vals=[(a+'/'+z,round(ratio(tok[a],tok[z]),2),minimum) for a,z,minimum in pairs]
  assert all(v>=m for _,v,m in vals),vals
  assert not dimensions(p,'.hqx button:visible'),dimensions(p,'.hqx button:visible')
  assert not p.locator('.hqx').evaluate("e=>e.scrollWidth>e.clientWidth")
  assert p.locator('.hqvq').evaluate("e=>e.scrollHeight<=e.clientHeight+1"),'verse truncated'
  assert p.locator('.hqmap text[data-k]').all_text_contents()
  labels=p.locator('.hqmap text[data-k]').evaluate_all("es=>es.map(e=>({name:e.textContent,x:e.getBBox().x,y:e.getBBox().y,w:e.getBBox().width,h:e.getBBox().height}))")
  assert all(not(a['x']<z['x']+z['w'] and a['x']+a['w']>z['x'] and a['y']<z['y']+z['h'] and a['y']+a['h']>z['y']) for i,a in enumerate(labels) for z in labels[i+1:]),labels
  p.get_by_role('button',name='Edit Home',exact=True).click()
  e=p.get_by_role('dialog',name='Edit Home');e.wait_for()
  assert not dimensions(p,'.hqedsh button:visible'),dimensions(p,'.hqedsh button:visible')
  print('LAYOUT/CONTRAST',theme,width,vals,'all touched button targets >=44px; labels separated',flush=True)
  c.close()
 # Home navigation and interactions on the final candidate.
 c,p=init(b)
 p.locator('.hqc').get_by_role('button',name='Continue',exact=True).click()
 p.locator('.rtop').wait_for();print('Continue opens reader',flush=True)
 reloadhome(p)
 p.locator('.hqc').get_by_role('button',name='Mark read',exact=True).click()
 p.locator('.hqdone').wait_for();print('Mark read updates status',flush=True)
 reloadhome(p);p.locator('.hqdone').wait_for();print('Plan read persists',flush=True)
 p.locator('.hqvq').click();print('Daily verse drawer',dialog(p),flush=True)
 reloadhome(p)
 p.get_by_role('button',name='More for the verse of the day').click()
 e=p.get_by_role('dialog',name='Verse of the day');e.wait_for();print('Daily verse More sheet',e.inner_text(),flush=True)
 e.get_by_role('button',name=re.compile('Background')).click();print('Background chooser',dialog(p),flush=True)
 reloadhome(p)
 p.locator('.hqchip').filter(has_text='Nicodemus').click();print('Person drawer',dialog(p),flush=True)
 reloadhome(p)
 p.locator('.hqchip').filter(has_text='Aenon').click();print('Place drawer',dialog(p),flush=True)
 reloadhome(p)
 p.locator('.hqmap').click();print('Map study drawer',dialog(p),flush=True)
 reloadhome(p)
 p.locator('.hqchip').filter(has_text='Salvation').click();print('Topic drawer',dialog(p),flush=True)
 reloadhome(p)
 p.get_by_role('button',name='Edit Home',exact=True).click();e=p.get_by_role('dialog',name='Edit Home')
 e.get_by_role('switch',name='Show Recent').click()
 assert e.get_by_role('switch',name='Show Recent').get_attribute('aria-checked')=='false'
 e.get_by_role('button',name='Memorize',exact=True).click()
 assert e.get_by_role('button',name='Memorize',exact=True).get_attribute('aria-pressed')=='false'
 grip=e.get_by_role('button',name=re.compile('Move Today'))
 grip.focus();grip.press('ArrowUp')
 assert e.locator('.hqedr').first.locator('.t').inner_text()=='Today'
 e.get_by_role('button',name='Done',exact=True).click()
 assert p.locator('.hqsec').filter(has=p.get_by_role('heading',name='Recent',exact=True)).count()==0
 assert p.locator('.hqs').filter(has_text='Memorize').count()==0
 reloadhome(p)
 assert p.locator('.hqsec').filter(has=p.get_by_role('heading',name='Recent',exact=True)).count()==0
 assert p.locator('.hqs').filter(has_text='Memorize').count()==0
 conf=p.evaluate("JSON.parse(localStorage.getItem('verbo-home'))")
 assert conf['order'][0]=='today' and conf['off']['recent']==1 and 'mem' not in conf['today']
 print('Home settings hide, reorder, picks persist after reload',conf,flush=True)
 p.get_by_role('button',name='Edit Home',exact=True).click()
 p.get_by_role('button',name='Reset Home to the usual layout').click()
 p.get_by_role('dialog',name='Edit Home').get_by_role('button',name='Done',exact=True).click()
 assert p.locator('.hqs').filter(has_text='Memorize').count()==1
 assert p.locator('.hqsec').filter(has=p.get_by_role('heading',name='Recent',exact=True)).count()==1
 print('Reset restored order and items',flush=True)
 p.locator('.hqs').filter(has_text='Devotion').click()
 p.locator('.dvnew').wait_for()
 p.locator('.dvnew').get_by_role('button',name=re.compile('SOAP')).click()
 p.get_by_role('button',name='Use template',exact=True).click()
 p.locator('.ned-title').fill('QA Home devotion')
 p.locator('.ned[contenteditable=true]').evaluate("e=>{const q=document.createElement('p');q.textContent='QA reflection only';e.append(q);e.dispatchEvent(new InputEvent('input',{bubbles:true}));}")
 p.wait_for_timeout(1700)
 p.get_by_role('button',name='Finish',exact=True).click();p.wait_for_timeout(500)
 reloadhome(p)
 assert p.locator('.hqs').filter(has_text='QA Home devotion').count()==1
 assert p.locator('.hqs').filter(has_text='Done for today').count()==1
 print('Home Devotion launch -> template -> complete -> reload -> completed card PASS',flush=True)
 c.close()
 # Quota failure must not silently claim a save. Repeat after restoring storage.
 c,p=init(b)
 p.evaluate("""() => { window.__qaQuota=true; const originalSet=Storage.prototype.setItem;
 Storage.prototype.setItem=function(k,v){if(window.__qaQuota && ['verbo-reading-plans','verbo-home'].includes(k))throw new DOMException('QA quota','QuotaExceededError');return originalSet.call(this,k,v)}; }""")
 p.locator('.hqc').get_by_role('button',name='Mark read',exact=True).click()
 assert p.get_by_text('Could not save the reading plan. Try again.',exact=True).count()==1
 assert p.locator('.hqc').get_by_role('button',name='Mark read',exact=True).count()==1
 p.evaluate('window.__qaQuota=false')
 p.locator('.hqc').get_by_role('button',name='Mark read',exact=True).click()
 p.locator('.hqdone').wait_for()
 p.get_by_role('button',name='Edit Home',exact=True).click()
 e=p.get_by_role('dialog',name='Edit Home')
 p.evaluate('window.__qaQuota=true')
 e.get_by_role('switch',name='Show Recent').click()
 assert e.get_by_role('switch',name='Show Recent').get_attribute('aria-checked')=='true'
 assert p.get_by_text('Could not save Home settings. Try again.',exact=True).count()==1
 p.evaluate('window.__qaQuota=false')
 e.get_by_role('switch',name='Show Recent').click()
 assert e.get_by_role('switch',name='Show Recent').get_attribute('aria-checked')=='false'
 print('Storage failures do not claim success; retries work',flush=True)
 c.close()
 # Run with the real service worker, not an interception or mock. Read an
 # actual locally-cached chapter after going offline and reload the app.
 c=b.new_context(viewport={'width':390,'height':844},timezone_id='Asia/Manila',service_workers='allow')
 p=c.new_page()
 p.clock.set_fixed_time(FIXED_DATE)
 p.add_init_script("localStorage.setItem('verbo-theme','dark');localStorage.setItem('verbo-welcomed','1');")
 p.goto(URL,wait_until='domcontentloaded'); p.locator('.hqc').wait_for()
 p.wait_for_function("navigator.serviceWorker.controller !== null",timeout=60000)
 p.wait_for_function("""async () => Boolean(await caches.match(new URL('data/bsb/42.json', location.href)))""",timeout=90000)
 # Choose a real, not-yet-cached optional book. In addition to context
 # network emulation, the local test origin refuses every GET during outage.
 # This prevents a worker-side network fallback from invalidating the test.
 missing_path=p.evaluate("""async () => {for(let i=0;i<66;i++){const u='data/kjv/'+i+'.json';if(!(await caches.match(new URL(u,location.href))))return u;}return null;}""")
 assert missing_path, 'Need an uncached optional book for the offline test'
 QuietHandler.outage=True
 c.set_offline(True)
 navigation=p.reload(wait_until='domcontentloaded')
 assert navigation and navigation.from_service_worker, 'Offline reload did not come from a service worker'
 p.locator('.hqc').get_by_role('button',name='Continue',exact=True).click()
 p.locator('.rtop').wait_for(timeout=15000)
 p.get_by_text('Nicodemus',exact=False).first.wait_for(timeout=15000)
 print('Actual service-worker cache: reload and read John 3 offline PASS',flush=True)
 # Journal-specific speed and offline checks. This context is disposable and
 # has a real service worker, real IndexedDB and a simulated network cut.
 from time import perf_counter
 from statistics import median
 import json
 print('QA OFFLINE navigator.onLine=',p.evaluate('navigator.onLine'),'; local origin GET disabled and browser context offline',flush=True)
 def durable_note(token, key='notes'):
  p.wait_for_function("""async ({token,key}) => {
    const rows = await new Promise((resolve,reject)=>{
      const open=indexedDB.open('verbo-lib',2);
      open.onerror=()=>reject(open.error);
      open.onsuccess=()=>{const db=open.result;const tx=db.transaction('meta','readonly');const req=tx.objectStore('meta').get(key);let value;req.onsuccess=()=>{value=req.result};tx.oncomplete=()=>{db.close();resolve(value)};tx.onerror=()=>{db.close();reject(tx.error)}};
    });
    return Array.isArray(rows) && rows.some(n => String(n.body||'').includes(token));
  }""",arg={'token':token,'key':key},timeout=15000)
 def time_ui(label, fn):
  start=perf_counter()
  fn()
  return round((perf_counter()-start)*1000,1)
 def offline_home():
  response=p.reload(wait_until='domcontentloaded')
  assert response and response.from_service_worker, 'Reload did not come from real service worker'
  p.locator('.hqc').wait_for(timeout=30000)
 # Timings include browser automation wait overhead; this runs on a CI VM,
 # not a mid-range physical device or the public host.
 nav_results=[]
 for _ in range(5):
  elapsed=time_ui('offline reload to home',offline_home)
  nav=p.evaluate("""() => {
   const n=performance.getEntriesByType('navigation')[0];
   const f=performance.getEntriesByName('first-contentful-paint')[0];
   return {dom_ms:n?Math.round(n.domContentLoadedEventEnd):null,ttfb_ms:n?Math.round(n.responseStart):null,fcp_ms:f?Math.round(f.startTime):null,worker_ms:n?Math.round(n.workerStart):null};
  }""")
  nav_results.append(dict(nav,home_visible_ms=elapsed))
  print('QA SPEED OFFLINE RELOAD SINGLE ' + json.dumps(nav_results[-1]),flush=True)
 print('QA SPEED OFFLINE RELOAD ' + json.dumps(nav_results),flush=True)
 # Create a new reader note offline after opening a cached chapter.
 p.locator('.hqc').get_by_role('button',name='Continue',exact=True).click()
 p.locator('.rscroll .verse[data-v="16"]').first.wait_for(timeout=15000)
 p.locator('.rscroll .verse[data-v="16"]').first.click()
 p.get_by_role('toolbar',name='Verse tools').get_by_role('button',name='Note',exact=True).click()
 quick='QA offline note John 3 Unicode Ελληνικά עברית'
 p.get_by_role('textbox',name='Your note').fill(quick)
 p.locator('.qnsh').get_by_role('button',name='Done',exact=True).click()
 durable_note(quick)
 offline_home()
 p.get_by_role('navigation',name='Main').get_by_role('button',name='Library',exact=True).click()
 p.locator('.nmrow').click()
 p.get_by_role('heading',name='Your notes and marks',exact=True).wait_for()
 p.get_by_text(quick,exact=False).first.wait_for(timeout=15000)
 print('QA OFFLINE create reader note, durable IndexedDB and reload list PASS',flush=True)
 # Create and complete an independent devotion offline.
 offline_home()
 p.locator('.hqs').filter(has_text='Devotion').click()
 p.locator('.dvnew').wait_for()
 p.locator('.dvnew').get_by_role('button',name='No verse',exact=True).click()
 p.locator('.dvnew').get_by_role('button',name=re.compile('SOAP')).click()
 p.get_by_role('button',name='Use template',exact=True).click()
 p.locator('.ned-title').fill('QA Offline devotion')
 reflection='QA offline reflection only Ελληνικά עברית'
 p.locator('.ned[contenteditable=true]').evaluate("""(e,t)=>{const q=document.createElement('p');q.textContent=t;e.append(q);e.dispatchEvent(new InputEvent('input',{bubbles:true}));}""",reflection)
 p.wait_for_timeout(1700) # same editor autosave settling interval as baseline smoke
 # The concurrent devotion-template release renamed Done to Finish; target the
 # actual editor completion control while accepting either supported label.
 complete=p.locator('.ned-done')
 assert complete.inner_text().strip() in ('Done','Finish')
 complete.click()
 durable_note(reflection)
 offline_home()
 dev_times=[]; notes_times=[]
 for _ in range(5):
  dev_times.append(time_ui('devotion opened',lambda: (p.get_by_role('navigation',name='Main').get_by_role('button',name='Devotion',exact=True).click(), p.locator('.dvrow').filter(has_text='QA Offline devotion').wait_for())))
  notes_times.append(time_ui('notes opened',lambda: (p.get_by_role('navigation',name='Main').get_by_role('button',name='Library',exact=True).click(),p.locator('.nmrow').click(),p.get_by_role('heading',name='Your notes and marks',exact=True).wait_for(),p.get_by_text(quick,exact=False).first.wait_for())))
  p.get_by_role('navigation',name='Main').get_by_role('button',name='Home',exact=True).click()
  p.locator('.hqc').wait_for()
 print('QA SPEED JOURNAL ' + json.dumps({'devotion_ms':dev_times,'notes_two_click_ms':notes_times}),flush=True)
 print('QA OFFLINE devotion completed, durable IndexedDB and reloaded history/list PASS',flush=True)
 # Verify genuine loss of connectivity rather than trusting the readiness badge.
 missed=p.evaluate("""async (path) => {
    const u=new URL(path,location.href);
    try { const r=await fetch(u); return !r.ok; } catch (_) { return true; }
 }""",missing_path)
 assert missed,'Unexpected successful response for an uncached data resource'
 assert p.evaluate("""async () => {
   const r=await fetch(new URL('data/bsb/42.json',location.href));
   return r.ok && !!(await r.json());
 }"""),'Known cached Bible resource unavailable offline'
 QuietHandler.outage=False
 c.set_offline(False)
 recovered=p.evaluate("""async (path) => {
    const r=await fetch(new URL(path,location.href));return r.ok&&!!(await r.json());
 }""",missing_path)
 assert recovered,'Could not fetch a Bible resource after reconnect'
 print('QA OFFLINE cached resource, uncached failure and reconnect PASS',flush=True)
 c.close()
 assert not page_errors, page_errors
 b.close()
server.shutdown()
site.cleanup()
print('All browser release checks passed',flush=True)
