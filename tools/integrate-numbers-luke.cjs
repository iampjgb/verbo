// Integrate the existing Numbers and Luke research branches without replacing the consolidated app.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const [dir,numbers,luke]=process.argv.slice(2);
const appPath=path.join(dir,'app.js');let app=fs.readFileSync(appPath,'utf8');
const specs=[
 {root:numbers,key:'numbers',name:'Numbers',osis:'Num',index:3,chapters:36,verses:1288,before:'deuteronomy',testament:'Old Testament',search:'wilderness, covenant'},
 {root:luke,key:'luke',name:'Luke',osis:'Luke',index:41,chapters:24,verses:1151,before:'john',testament:'New Testament',search:'kingdom, mercy'}
];
const one=(a,b)=>{assert.equal(app.split(a).length-1,1,'Unique integration marker '+a);app=app.replace(a,()=>b);};
for(const b of specs){
 const source=fs.readFileSync(path.join(b.root,'app.js'),'utf8'), resource='resources/'+b.key+'-context-v5.json';
 const data=JSON.parse(fs.readFileSync(path.join(b.root,resource),'utf8'));
 assert.equal(data.osis,b.osis);assert.equal(data.version,5);assert.equal(data.verses.length,b.verses);
 assert.equal(data.chapterOverviews.length,b.chapters);assert.equal(data.bookContext.length,7);
 assert.equal(new Set(data.verses.map(v=>v.osis_id)).size,b.verses);
 fs.copyFileSync(path.join(b.root,resource),path.join(dir,resource));
 const name='install'+b.name+'Pilot',is='this.exegesisIs'+b.name+'()';
 const start=source.indexOf('async '+name+'()'),end=Math.min(...[source.indexOf('\n  async install',start+10),source.indexOf('\n  exegesisIs',start+10)].filter(x=>x>start));
 assert(start>=0&&Number.isFinite(end));
 if(app.includes('async '+name+'()'))throw Error('Already integrated '+b.name+'; review integration before rerunning');
 one('async installEphesiansPilot()',source.slice(start,end).trim()+'\n  async installEphesiansPilot()');
 one('  exegesisIsJohn(){','  exegesisIs'+b.name+'(){return /^verbo-'+b.key+'-pilot-v\\d+$/.test((this.st().imp||{}).id||\'\');}\n  exegesisIsJohn(){');
 app=app.replace(/ephesians\|john(?:\|[a-z0-9]+)*/g,m=>m.split('|').includes(b.key)?m:m+'|'+b.key);
 app=app.replace(/Eph\|John(?:\|[A-Za-z0-9]+)*/g,m=>m.split('|').includes(b.osis)?m:m+'|'+b.osis);
 // Keep Genesis as first branch for the consolidated release gate.
 one('exegesisBook(){return this.exegesisIsGenesis()?0:','exegesisBook(){return this.exegesisIsGenesis()?0:'+is+'?'+b.index+':');
 one("exegesisTitle(){return this.exegesisIsGenesis()?'Genesis':","exegesisTitle(){return this.exegesisIsGenesis()?'Genesis':"+is+'?'+JSON.stringify(b.name)+':');
 one('this.exegesisIsGenesis()?50:','this.exegesisIsGenesis()?50:'+is+'?'+b.chapters+':');
 const mark="this.exegesisIsGenesis()?'verbo2.genesis.marks.v1':";
 assert.equal(app.split(mark).length-1,2);app=app.split(mark).join(mark+is+"?'verbo2."+b.key+".marks.v1':");
 one("prefix=this.exegesisIsGenesis()?'Gen ':","prefix=this.exegesisIsGenesis()?'Gen ':"+is+'?'+JSON.stringify(b.osis+' ')+':');
 one("input.placeholder=this.exegesisIsGenesis()?'Search Genesis, covenant, creation…':","input.placeholder=this.exegesisIsGenesis()?'Search Genesis, covenant, creation…':"+is+'?'+JSON.stringify('Search '+b.name+', '+b.search+'…')+':');
 one("(l.id.includes('genesis')?'Genesis':","(l.id.includes('genesis')?'Genesis':l.id.includes('"+b.key+"')?"+JSON.stringify(b.name)+':');
 const word=source.split('\n').find(l=>l.includes('if('+is+')Object.assign(words,'));
 assert(word,b.key+' lexical wiring');one('    const entries=Object.assign({},Object.fromEntries(Object.entries(words)',word+'\n    const entries=Object.assign({},Object.fromEntries(Object.entries(words)');
 const row={key:b.key,name:b.name,meta:b.chapters+' chapters · '+b.verses.toLocaleString('en-US')+' indexed verses',edition:'Draft',label:b.key+'Label',testament:b.testament};
 one('{"key":"'+b.before+'",',JSON.stringify(row)+',{"key":"'+b.before+'",');
 one('return{genesis:()=>this.installGenesisPilot(),','return{genesis:()=>this.installGenesisPilot(),'+b.key+':()=>this.'+name+'(),'+b.key+'Label:(t.imports||[]).some(r=>r.id===\'verbo-'+b.key+'-pilot-v5\')?\'Read offline\':\'Install for offline reading\',');
 console.log('Integrated',b.name,b.chapters,'chapters',b.verses,'verse notes');
}
new vm.Script(app);fs.writeFileSync(appPath,app);
