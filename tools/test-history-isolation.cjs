'use strict';
// Regression for UX #45. Run: node tools/test-history-isolation.cjs
// Test the actual methods in the readable source AND committed app bundle.
// A lightweight stubbing of UI, timers and persistence isolates the history
// bug. Real browser/reference-parser and persisted-data checks remain separate.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const base = path.resolve(__dirname, '..');

function between(s, start, end) {
  let i = s.indexOf(start), j = s.indexOf(end, i + start.length);
  assert(i >= 0 && j > i, 'method anchor missing: ' + start + ' / ' + end);
  return s.slice(i, j);
}
function instance(text, min) {
  const pairs = min ? [
    ['setState(a){let t=this.st()', 'delMarks(a){'],
    ['marksSnapshot(n, imports', 'registerImport(rec) {'],
    [text.includes('}edHistory(){') ? 'edHistory(){' : 'edRecord(){', 'edBlockOf(a){'],
    ['edLoad(a,t,s){', 'edSetBlock(a){'],
    ['edClose(){', text.includes('edDone(){') ? 'edDone(){' : 'edDone() {'],
    ['edUndoTpl(a){', 'edNew(a,t){'],
    ['navContext(s){', 'download(a){'],
    ['searchRef(raw,ver){','runSearch(a){'],
    ['resumeScripture(){','cycleVer(a,t){'],
    ['loadTab(a,t,s,n){','addTab(a,t){']
  ] : [
    ['  setState(p) {', '  delMarks(keys) {'],
    ['  marksSnapshot(n, imports', '  registerImport(rec) {'],
    [text.includes('  edHistory() {') ? '  edHistory() {' : '  edRecord() {', '  edBlockOf(node) {'],
    ['  edLoad(html, mode, caret) {', '  edSetBlock(tag) {'],
    ['  edClose() {', '  edDone() {'],
    ['  edUndoTpl(id) {', '  edNew(tpl, ctx) {'],
    ['  navContext(s){', '  download(id) {'],
    ['  searchRef(raw,ver){','  runSearch(s) {'],
    ['  resumeScripture(){','  cycleVer(field, dir) {'],
    ['  loadTab(list, i, flashV, quiet) {','  addTab(tb, msg) {']
  ];
  const code = pairs.map(([a,b]) => between(text,a,b)).join('\n');
  // Model same-document history without serializing app data. Actual Chromium
  // coverage is a separate UI regression test.
  let pos=1;const entries=[null,null],listeners={};
  const history={
    get state(){return entries[pos]},
    get length(){return entries.length},
    replaceState(s){entries[pos]=JSON.parse(JSON.stringify(s))},
    pushState(s){entries.splice(pos+1);entries.push(JSON.parse(JSON.stringify(s)));pos++},
    go(d){const next=pos+d;if(next<0||next>=entries.length)return;pos=next;listeners.popstate?.({state:entries[pos]})}
  };
  const window={history,addEventListener(type,fn){listeners[type]=fn}};
  const ctx = vm.createContext({window,setTimeout: () => 1, clearTimeout() {}, clearInterval() {}, console});
  return vm.runInContext(`
    class Base { setState(p) { this.state = Object.assign({}, this.state, p); } }
    class HistoryHarness extends Base {
      constructor() {
        super();
        this.state = {tab:'home',book:42,chap:3,ver:'BSB',nl:[],hl:{},bm:{},imports:[]};
        this._hReady = true;
        this.edEl = {innerHTML:'',blur(){},focus(){}};
        this.scroller = {scrollTop:80,querySelector(){return null}};
      }
      st(){return this.state}
      D(){return this.books}
      tabList(){return this.st().tabs.slice()}
      centerTab(){}
      finishSearch(){}
      loadPack(){}
      chRows(v,b,c){const row=this.P?.[v]?.b?.[b]?.[c-1];return row?row.map((x,i)=>[i+1,x]):null}
      saveTabs(list,i){this.persistedTabs={list,i}}

      syKeys(){return []}
      edGetPos(){return null}
      edSetPos(){}
      edSetOff(){}
      edLinkify(){}
      fHydrate(){}
      edEntLoad(){}
      edDirty(){}
      edSaveNow(){}
      bkDirty(){}
      marksSave(x){this.saved = x}
      say(){}
      ${code}
    }
    const app=new HistoryHarness(); app.testHistory=window.history; app;
  `,ctx);
}
function navigationRegression(x,books,code,min){
  x.books=books;
  // Canonical references, short forms, numbered books, range punctuation.
  const parse=(q)=>JSON.parse(JSON.stringify(x.searchRef(q,'bsb')));
  assert.deepEqual(parse('Rom 8:28'),{b:44,c:8,v:28,end:null});
  for(const q of ['John 3:16–18','John 3:16-18','Jn 3:16 — 18','Jhn. 3:16-18'])
    assert.deepEqual(parse(q),{b:42,c:3,v:16,end:18},q);
  assert.deepEqual(parse('1 Cor 13'),{b:45,c:13,v:null,end:null});
  assert.deepEqual(parse('Ps 23:1'),{b:18,c:23,v:1,end:null});
  assert.deepEqual(parse('1Jn 1:1'),{b:61,c:1,v:1,end:null});
  for(const q of ['John 0:16','John 99:16','John 3:0','John 3:18–16','J 3:16','John 3:16–4:2'])
    assert.equal(x.searchRef(q,'bsb'),null,q);
  x.P={bsb:{b:[]}};x.P.bsb.b[42]=[];x.P.bsb.b[42][2]=Array(36).fill('placeholder');
  assert.equal(x.searchRef('John 3:37','bsb'),null);
  assert.equal(x.searchRef('John 3:16–37','bsb'),null);
  // Programmatic jumps must preserve the search query and restore its screen.
  x.setState({tab:'search',q:'John 3:16–18',compare:true,ver:'nasb',ver2:'esv'});
  // Exercise the actual search result callback in both builds, not a rewritten equivalent.
  const searchBlock = min
    ? between(code,'Z=this.searchRef(t,h),re=[];', 'if(L("go","Go to",re)')
    : between(code,'    const direct = this.searchRef(raw, prim), go = [];',"    add('go', 'Go to', go);");
  const go = min
    ? new Function('t','h','w','d','R','let '+searchBlock+';return re;').call(x,x.st().q,'bsb',books.names,{bsbh:{}},(b,c,v)=>books.names[b]+' '+c+(v?':'+v:''))
    : new Function('raw','prim','NAMES','P','ref3',searchBlock+';return go;').call(x,x.st().q,'bsb',books.names,{bsbh:{}},(b,c,v)=>books.names[b]+' '+c+(v?':'+v:''));
  assert.equal(go[0].title,'Go to John 3:16–18');go[0].go();
  assert.equal(x.st().book,42);assert.equal(x.st().chap,3);
  assert.deepEqual(Array.from(x.st().flash),[16,18]);
  x._hBusy=false;x.navBack();
  assert.equal(x.st().tab,'search');assert.equal(x.st().q,'John 3:16–18');
  assert.equal(x.st().compare,true);assert.equal(x.st().ver2,'esv');

  // Start from a resource, including the case where its tab is not first.
  const tabs=[{id:'bible',kind:'passage',book:44,chap:8,last:1},{id:'guide',kind:'res',key:'guide.0.50',title:'Genesis Guide'}];
  x.setState({tab:'read',tabs,tabIdx:1,book:0,chap:50,ver:'nasb',compare:true,sheet:null});
  x.resScroller={scrollTop:380};x._navHist=[];
  x.jump(42,3,16,null,'Guide');
  assert.equal(x.st().tabs[x.st().tabIdx].id,'bible');
  assert.equal(x.hStack().length,1,'one navigation entry per jump');
  x._hBusy=false;x.navBack();
  assert.equal(x.st().tabs[x.st().tabIdx].id,'guide');
  assert.equal(x.st().tabs[x.st().tabIdx].key,'guide.0.50');
  assert.equal(x.st().book,0);assert.equal(x.st().chap,50);assert.equal(x.st().compare,true);
  assert.equal(x.persistedTabs.i,1);
  x._navHist=[];
  x.jump(44,8,28,null,'Guide');x._hBusy=false;x.goBack();
  assert.equal(x.st().tabs[x.st().tabIdx].id,'guide');
  assert.equal(x.hStack().length,0,'labeled return consumes matching history');
}
function publicationReturnRegression(x,code,min) {
  // Invoke the actual publication header callback in each representation.
  const closeMarker = min ? 'close:()=>this.impClose()' : 'close: () => this.impClose()';
  assert(code.includes(closeMarker),'publication header must invoke the context-aware close');
  assert(code.includes('Back to previous view'),'publication header must identify the actual action');
  const close = new Function('return ({'+closeMarker+'}).close;').call(x);
  const imports = [{id:'verbo-john-pilot-v6',last:2},{id:'local-book',last:1}];
  const tabs = [{id:'bible',kind:'passage',book:42,chap:3},{id:'guide',kind:'res',key:'guide.42.3',title:'John guide'}];
  x.setState({tab:'read',tabs,tabIdx:1,book:42,chap:3,ver:'bsb',imports,hl:{'42.3.16':'yellow'},sheet:null});
  x._navHist=[]; x.resScroller={scrollTop:200};
  x.setState({imp:{id:imports[0].id,ch:2},sheet:null});
  x.setState({impToc:true});
  // Nested publication panel adds an in-publication history entry.
  x.setState({sheet:'study'});
  assert.equal(x.hStack().length,2);
  close();
  assert.equal(x.st().imp,null); assert.equal(x.st().impToc,false);
  assert.equal(x.st().sheet,null); assert.equal(x.st().tab,'read');
  assert.equal(x.st().tabs[x.st().tabIdx].id,'guide');
  assert.equal(x.st().tabs[x.st().tabIdx].key,'guide.42.3');
  assert.equal(x.hStack().length,0,'close consumes only publication return entries');
  assert.equal(x.st().imports[1].id,'local-book');
  assert.equal(x.st().hl['42.3.16'],'yellow');
  // Library and imported EPUB origins work without forcing a different screen.
  x.setState({tab:'lib',sheet:null}); x._navHist=[];
  x.setState({imp:{id:'local-book',ch:1},sheet:null,impToc:true});
  close(); assert.equal(x.st().tab,'lib'); assert.equal(x.st().imp,null); assert.equal(x.st().impToc,false);
  x.setState({tab:'search',q:'test publication',sheet:null});x._navHist=[];
  x.setState({imp:{id:'local-book',ch:1},sheet:null,impToc:true});
  close();assert.equal(x.st().tab,'search');assert.equal(x.st().q,'test publication');
  // A history-less open should simply close the overlay and not manufacture a Back entry.
  x.setState({tab:'lib',imp:{id:'local-book',ch:1},impToc:true});
  x._navHist=[];close();assert.equal(x.st().tab,'lib');assert.equal(x.st().imp,null);
  assert.equal(x.st().impToc,false);assert.equal(x.hStack().length,0);
}
function primaryNavigationRegression(x,books){
  x.books=books;
  const th={ink:'black',sub:'gray',muted:'silver',line:'gray'},accent='blue',ink='white';
  const p=()=>x.passagePicker(x.st(),th,accent,ink);
  const normal=[{id:'older',kind:'passage',book:0,chap:1,ver:'esv',last:10,pinned:true},{id:'recent',kind:'passage',book:44,chap:8,ver:'nasb',ver2:'esv',compare:true,y:280,last:20},{id:'lex',kind:'res',key:'lex:H430',title:'Lexicon',last:30,pinned:true}];
  x.setState({tab:'home',tabs:normal,tabIdx:2,book:44,chap:8,ver:'bsb',compare:false});
  x.resumeScripture();
  assert.equal(x.st().tab,'read');assert.equal(x.st().tabs[x.st().tabIdx].id,'recent');
  assert.equal(x.st().tabs.length,3);assert.equal(x.st().tabs[2].id,'lex');
  assert.equal(x.st().ver,'nasb');assert.equal(x.st().ver2,'esv');assert.equal(x.st().compare,true);
  assert.equal(x.persistedTabs.i,1);
  x.setState({tab:'home',tabs:[normal[2]],tabIdx:0,book:44,chap:8});
  x.resumeScripture();
  assert.equal(x.st().tabs.length,2);assert.equal(x.st().tabs[0].id,'lex');
  assert.equal(x.st().tabs[x.st().tabIdx].kind,'passage');assert.equal(x.st().book,44);
  x.openPassagePicker();assert.equal(x.st().sheet,'chapters');assert.equal(p().showBook,true);
  assert.equal(p().books.length,66);p().testaments.find(z=>z.label==='Old Testament').go();
  assert.equal(p().books.length,39);p().testaments.find(z=>z.label==='New Testament').go();
  assert.equal(p().books.length,27);p().books.find(z=>z.label==='John').go();
  assert.equal(p().showChap,true);assert.equal(p().chaps.length,21);p().chaps.find(z=>z.label==='3').go();
  assert.equal(x.st().sheet,null);assert.equal(x.st().book,42);assert.equal(x.st().chap,3);
  x._hBusy=false;x.openPassagePicker();p().onQ({target:{value:'Rom 8:28'}});
  assert.equal(p().directLabel,'Go to Romans 8:28');p().directGo();
  assert.equal(x.st().book,44);assert.equal(x.st().chap,8);assert.equal(x.st().flash,28);
  x._hBusy=false;x.openPassagePicker();p().onQ({target:{value:'John'}});
  assert(p().books.some(z=>z.label==='John'));p().books.find(z=>z.label==='John').go();
  p().modes.find(z=>z.label==='Verse').go();x.P={bsb:{b:[]}};x.P.bsb.b[42]=[];x.P.bsb.b[42][2]=Array(36).fill('placeholder');
  p().chaps.find(z=>z.label==='3').go();assert.equal(p().showVerse,true);assert.equal(p().verses.length,36);
  p().verses.find(z=>z.label==='16').go();assert.equal(x.st().book,42);assert.equal(x.st().chap,3);assert.equal(x.st().flash,16);
  x._hBusy=false;x.openPassagePicker();p().quickBook();assert.equal(p().showChap,true);assert.equal(p().bookLabel,'John');
  p().backBooks();assert.equal(p().showBook,true);p().nextChapter();assert.equal(x.st().chap,4);
}
function nativeHistoryRegression(x) {
  const note={id:'keep',title:'Existing',text:'Never restore a stale copy'};
  const imports=[{id:'personal-file',title:'Personal resource'}];
  x.setState({nl:[note],imports,hl:{'44.8.28':'yellow'},bm:{'44.8.28':true}});
  x.hBrowserStart();
  const h=x.testHistory;
  assert.equal(h.length,2);
  x.setState({tab:'search',q:'Rom'});x.setState({q:'Rom 8:28'});
  assert.equal(h.length,3,'query keystrokes must not create visits');
  x.jump(44,8,28);x._hBusy=false;
  assert.equal(h.length,4,'one history entry for the exact jump');
  assert.equal(x.st().tab,'read');assert.equal(x.st().book,44);
  assert.deepEqual(Object.keys(h.state).sort(),['verboNav','verboPos']);
  x.scroller.scrollTop=277;
  h.go(-1);assert.equal(x.st().tab,'search');assert.equal(x.st().q,'Rom 8:28');
  h.go(1);assert.equal(x.st().tab,'read');assert.equal(x.st().book,44);assert.equal(x.st().chap,8);
  // App Back must use the same browser visit after forward navigation.
  x.navBack();assert.equal(x.st().tab,'search');assert.equal(h.state.verboPos,1);
  assert.equal(h.length,4,'Back must not add another history entry');
  x.setState({q:'John 3:16–18'});x.jump(42,3,[16,18]);x._hBusy=false;
  assert.equal(h.length,4,'new navigation truncates old forward history');
  assert.equal(x.st().book,42);h.go(-1);assert.equal(x.st().q,'John 3:16–18');
  assert.equal(x.st().tab,'search');h.go(-1);assert.equal(x.st().tab,'home');
  h.go(-1);assert.equal(h.state,null,'at root browser Back is not trapped');
  assert.equal(x.st().nl[0].text,note.text);assert.equal(x.st().imports[0].id,'personal-file');
  assert.equal(x.st().hl['44.8.28'],'yellow');assert.equal(x.st().bm['44.8.28'],true);
}
function nativePublicationRegression(x) {
  const tabs=[{id:'bible',kind:'passage',book:42,chap:3},{id:'guide',kind:'res',key:'guide.42.3'}];
  x.hBrowserStart();x.setState({tab:'read',tabs,tabIdx:1,sheet:null});
  const h=x.testHistory;
  x.setState({imp:{id:'book',ch:2}});x.setState({sheet:'study'});x.impClose();
  assert.equal(x.st().imp,null);assert.equal(x.st().sheet,null);
  assert.equal(x.st().tabs[x.st().tabIdx].id,'guide');assert.equal(h.state.verboPos,1);
  x.navBack();assert.equal(x.st().tab,'home');
}
function regression(x) {
  // canBack is called during initial render; verify it before any interaction.
  assert.equal(x.canBack(),false,'Home startup must render without errors');
  // Original repro: visit Notes, open a blank draft, discard it, then
  // Search -> jump to Romans 8:28. A note used to replace the nav array.
  x.setState({tab:'notes',edId:'blank',nl:[{id:'blank',fresh:true}]});
  assert.equal(x.canBack(),true);
  x.edLoad('', 'edit');
  x.edClose();
  assert.equal(x.st().nl.length,0);
  x.setState({tab:'search',q:'Romans 8:28'});
  x.jump(44,8,28);
  assert.equal(x.st().tab,'read');
  assert.equal(x.st().book,44);
  assert.equal(x.st().chap,8);
  assert.equal(x.st().flash,28);
  x._hBusy=false; // deterministic equivalent of the next event-loop tick
  x.navBack();
  assert.equal(x.st().tab,'search');
  assert.equal(x.st().q,'Romans 8:28');

  const existing={id:'keep',title:'Saved note',text:'Preserve this note'};
  const imports=[{id:'user-file',title:'Personal book'}];
  x.setState({tab:'notes',edId:'keep',nl:[existing],imports,hl:{'44.8.28':'yellow'}});
  x.edLoad('<p>First</p>','edit');
  const before=x.hStack().length;
  x.edEl.innerHTML='<p>Second</p>';
  x.edRecord();
  assert.equal(x.st().edCanUndo,true);
  x.edUndo();
  assert.equal(x.edEl.innerHTML,'<p>First</p>');
  assert.equal(x.st().edCanRedo,true);
  x.edRedo();
  assert.equal(x.edEl.innerHTML,'<p>Second</p>');
  assert.equal(x.hStack().length,before,'editor edits must not mutate nav stack');

  // Template toast Undo uses the same isolated stack and metadata.
  x._edHist={list:[{html:'<p><br></p>',pos:null,meta:{title:'',tplName:'',blank:true}},{html:'<h2>Observation</h2>',pos:null,meta:{title:'SOAP',tplName:'SOAP'}}],i:1};
  x.edEl.innerHTML='<h2>Observation</h2>';
  x.edUndoTpl('keep');
  assert.equal(x.edEl.innerHTML,'<p><br></p>');
  assert.equal(x.hStack().length,before);
  // Restore a saved note (different editor lifecycle resets undo history).
  x.setState({edId:'keep',nl:[existing]});
  x.edLoad('<p>Saved note</p>','view');
  assert.equal(x.st().edCanUndo,false);
  assert.equal(x.st().edCanRedo,false);
  x.edClose();
  x.setState({tab:'library'});
  x.setState({tab:'read',book:42,chap:3});
  assert.equal(x.st().nl[0].id,'keep');
  assert.equal(x.st().nl[0].text,'Preserve this note');
  assert.equal(x.st().imports[0].id,'user-file');
  assert.equal(x.st().hl['44.8.28'],'yellow');

  // Invalid in-memory shape must not crash either stack.
  x._navHist={list:[],i:0};
  assert(Array.isArray(x.hStack()));
  x._edHist=[];
  x.edHistState();
  assert.equal(x.st().edCanUndo,false);
  assert.equal(x.st().edCanRedo,false);
}
for (const [name,min] of [['src/Verbo.dc.html',false],['app.js',true]]) {
  const text=fs.readFileSync(path.join(base,name),'utf8');
  assert(!/\b_hist\b/.test(text),name+' still has ambiguous history identifier');
  regression(instance(text,min));
  const readable=fs.readFileSync(path.join(base,'src/Verbo.dc.html'),'utf8');
  const names=JSON.parse(readable.match(/"names":\s*(\[[^\]]+\])/)[1]);
  const counts=JSON.parse(readable.match(/"counts":\s*(\[[^\]]+\])/)[1]);
  navigationRegression(instance(text,min),{names,counts},text,min);
  primaryNavigationRegression(instance(text,min),{names,counts});
  publicationReturnRegression(instance(text,min),text,min);
  nativeHistoryRegression(instance(text,min));
  nativePublicationRegression(instance(text,min));
  console.log(name+': navigation, Scripture references, picker, Read resume, context return, publication close, native browser traversal and edit history regression passed');
}
