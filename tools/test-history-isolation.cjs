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
    [text.includes('}edHistory(){') ? 'edHistory(){' : 'edRecord(){', 'edBlockOf(a){'],
    ['edLoad(a,t,s){', 'edSetBlock(a){'],
    ['edClose(){', 'edDone(){'],
    ['edUndoTpl(a){', 'edNew(a,t){'],
    ['snap(a,t){', 'download(a){']
  ] : [
    ['  setState(p) {', '  delMarks(keys) {'],
    [text.includes('  edHistory() {') ? '  edHistory() {' : '  edRecord() {', '  edBlockOf(node) {'],
    ['  edLoad(html, mode, caret) {', '  edSetBlock(tag) {'],
    ['  edClose() {', '  edDone() {'],
    ['  edUndoTpl(id) {', '  edNew(tpl, ctx) {'],
    ['  snap(sx, yx) {', '  download(id) {']
  ];
  const code = pairs.map(([a,b]) => between(text,a,b)).join('\n');
  const ctx = vm.createContext({setTimeout: () => 1, clearTimeout() {}, clearInterval() {}, console});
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
    new HistoryHarness();
  `,ctx);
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
  console.log(name+': isolated navigation/edit history regression passed');
}
