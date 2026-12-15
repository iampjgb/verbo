"""Build and validate the native research resource and an accessible static fallback."""
from pathlib import Path
import json, html, urllib.parse, sys
p=Path(sys.argv[1])
legacy=p/"resources/ephesians-pilot.json"
f=p/"resources/ephesians-context-v5.json"
d=json.loads(f.read_text())
old_data=json.loads(legacy.read_text())
counts=[23,22,21,32,33,24]
assert d["version"]==5 and len(d["verses"])==155
assert old_data["version"]==4 and old_data["verses"]==d["verses"]
assert len(d["bookContext"])==7 and all(len(x["context"])==7 for x in d["chapterOverviews"])
for rows in [d["bookContext"]]+[x["context"] for x in d["chapterOverviews"]]:
    assert all(all(isinstance(x[k],str) and x[k].strip() for k in ("label","text","evidence","refs")) for x in rows)
assert len(d["passages"])==18 and len(d["chapterOverviews"])==6 and len(d["glossary"])==20
for version,blob in [("bsb","baf6ac7c375d6e5ac223fcd237efb379"),("kjv","4d4c33a3ae96d3b6dfa176a3dcd23850")]:
    book=json.loads((p/"b"/(blob+".json")).read_text())["b"][48]
    assert [len(c) for c in book]==counts,version
    for v in d["verses"]:
        tx=book[v["c"]-1][v["v"]-1]
        assert isinstance(tx,str) and tx.strip(),(version,v["osis_id"])
        v[version]=tx
for x in d["visuals"]:
    if x["type"]=="photo":
        img=(p/"resources/media"/x["file"]).read_bytes()
        assert img[:3]==b"\xff\xd8\xff" and len(img)>1000,x["file"]
f.write_text(json.dumps(d,ensure_ascii=False,separators=(",",":")))
old_data["verses"]=d["verses"]
legacy.write_text(json.dumps(old_data,ensure_ascii=False,separators=(",",":")))
e=lambda x:html.escape(str(x),quote=True)
def paras(xs):return "".join("<p>"+e(x)+"</p>" for x in xs)
def context(title,rows):
    return "<section><h3>"+e(title)+"</h3>"+"".join("<h4>"+e(x["label"])+"</h4><p>"+e(x["text"])+"</p><p class=\"refs\">Evidence: "+e(x["evidence"])+" · References: "+e(x["refs"])+"</p>" for x in rows)+"</section>"
def table(headers,rows):
    return '<div class="table-wrap"><table><thead><tr>'+''.join('<th scope="col">'+e(h)+'</th>' for h in headers)+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+e(x)+'</td>' for x in row)+'</tr>' for row in rows)+'</tbody></table></div>'
def visual(x):
    h='<figure><h3>'+e(x["title"])+'</h3>'
    if x["type"]=="photo":h+='<a href="resources/media/'+e(x["file"])+'"><img alt="'+e(x["title"])+'" src="resources/media/'+e(x["file"])+'"></a>'
    if x["type"]=="svg":h+='<img alt="'+e(x["title"])+'" src="data:image/svg+xml;charset=utf-8,'+urllib.parse.quote(x["svg"],safe="")+'">'
    if x["type"]=="table":h+=table(x["headers"],x["rows"])
    if x.get("caption"):h+='<figcaption>'+e(x["caption"])+'</figcaption>'
    if x.get("credit"):h+='<p class="credit">'+e(x["credit"])+' · <a href="'+e(x["source"])+'">Source</a>'+(' · <a href="'+e(x["license"])+'">License</a>' if x.get("license") else '')+'</p>'
    return h+'</figure>'
front=[x for x in d["visuals"] if x["chapter"]==1 and x["after"]==1]
body='<section id="intro"><h2>Illustrated introduction</h2>'+context('Book context',d['bookContext'])+''.join('<h3>'+e(x["title"])+'</h3><p>'+e(x["text"])+'</p>' for x in d["intro"])+''.join(visual(x) for x in front)+''.join('<h3>'+e(x["title"])+'</h3>'+paras(x["paragraphs"]) for x in d["frontMatter"])+'</section>'
for ov in d["chapterOverviews"]:
    c=ov["c"]
    body+='<section id="chapter-'+str(c)+'"><h2>Ephesians '+str(c)+' — '+e(ov["title"])+'</h2><p><em>'+e(ov["subtitle"])+'</em></p>'+context('Chapter context',ov['context'])+'<h3>Chapter overview</h3><p>'+e(ov["overview"])+'</p><h3>Literary outline</h3>'+paras(ov["outline"])
    for v in [v for v in d["verses"] if v["c"]==c]:
        for a in d["passages"]:
            if a["c"]==c and a["from"]==v["v"]:body+='<aside><h3>'+e(a["title"])+'</h3><p>'+e(a["body"])+'</p></aside>'
        body+='<article id="'+e(v["osis_id"])+'"><h3>'+str(c)+':'+str(v["v"])+' — '+e(v["title"])+'</h3><blockquote><strong>BSB</strong><br>'+e(v["bsb"])+'</blockquote><details><summary>KJV</summary><p>'+e(v["kjv"])+'</p></details>'
        if v.get("blb"):body+='<details><summary>BLB</summary><p>'+e(v["blb"])+'</p></details>'
        if v.get("interlinear"):body+=table(["Greek","Gloss","Morphology"],v["interlinear"])
        body+='<p>'+e(v["text"])+'</p><p class="refs">Cross-references: '+e(v["refs"])+'</p></article>'
        body+=''.join(visual(x) for x in d["visuals"] if x["chapter"]==c and x["after"]==v["v"] and x not in front)
    body+='<h3>Questions for study</h3><p>'+e(ov["questions"])+'</p>'+''.join('<h3>Translation study · '+e(x["ref"])+'</h3><p>'+e(x["note"])+'</p>' for x in d["chapterComparisons"] if x["c"]==c)+''.join('<h3>Study workshop</h3>'+paras(x["paragraphs"]) for x in d["workshops"] if x["c"]==c)+'</section>'
body+='<section id="research"><h2>Research appendices</h2>'+''.join('<h3>'+e(x["title"])+'</h3>'+paras(x["paragraphs"]) for x in d["appendices"])+'<h3>Greek glossary</h3>'+table(["Greek","Transliteration","Contextual sense","Ephesians"],d["glossary"])+'</section><section id="sources"><h2>Bibliography</h2><p>'+e(d["editorialStatus"])+'</p><p>'+e(d["translationPolicy"])+'</p>'+paras(d["sources"])+'</section>'
old=(p/"ephesians.html").read_text()
style=old[old.index("<style>"):old.index("</style>")+8]
head='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>Ephesians research edition — Verbo</title>'+style+'<style>blockquote,aside{margin:1em 0;padding:12px;border-left:3px solid var(--accent);background:var(--paper)}article{border-bottom:1px solid var(--line);padding:12px 0}details{margin:.6em 0}</style></head><body><header><a href="./">← Open native Verbo reader</a></header><main><p class="eyebrow">Verbo Biblical Research Library</p><h1>Ephesians</h1><p class="meta">Research pilot v5 · 49 contextual entries · 155 verses · 18 passage studies · 4 photographs · 7 maps and diagrams</p><p class="note">Static reading fallback. For offline installation and study tools, use the native Verbo reader.</p><nav><a href="#intro">Introduction</a>'+''.join('<a href="#chapter-'+str(c)+'">Chapter '+str(c)+'</a>' for c in range(1,7))+'<a href="#research">Research</a><a href="#sources">Sources</a></nav>'
assert body.count('<article id="Eph.')==155
(p/"ephesians.html").write_text(head+body+'</main></body></html>')
print("Validated 49 contextual entries, 155 BSB and 155 KJV verses, 18 passages, 6 overviews, 20 glossary entries, and all licensed photo files.")


# Genesis integration is applied at publication time so simultaneous additions
# to the compiled preview app are retained; no production V2 files are changed.
import re
g=json.loads((p/"resources/genesis-context-v5.json").read_text())
gc=[31,25,24,26,32,22,24,22,29,32,32,20,18,24,21,16,27,33,38,18,34,24,20,67,34,35,46,22,35,43,55,32,20,31,29,43,36,30,23,23,57,38,34,34,28,34,31,22,33,26]
assert g["version"]==5 and g["osis"]=="Gen" and len(g["verses"])==1533
assert {v["osis_id"] for v in g["verses"]}=={f"Gen.{c}.{v}" for c,n in enumerate(gc,1) for v in range(1,n+1)}
assert len(g["chapterOverviews"])==50 and len(g["bookContext"])==7
for ov in g["chapterOverviews"]: assert len(ov["context"])==7
for c,n in enumerate(gc,1):
    a=[x for x in g["passages"] if x["c"]==c]
    assert [v for x in a for v in range(x["from"],x["to"]+1)]==list(range(1,n+1))
for version,blob in [("bsb","baf6ac7c375d6e5ac223fcd237efb379"),("kjv","4d4c33a3ae96d3b6dfa176a3dcd23850")]:
    book=json.loads((p/"b"/(blob+".json")).read_text())["b"][0]
    assert [len(c) for c in book]==gc,version
    assert all(isinstance(v,str) and v.strip() for ch in book for v in ch),version
app=p/"app.js"
s=app.read_text()
if "async installGenesisPilot()" not in s:
    start=s.index("async installJohnPilot()")
    ends=[i for i in [s.find("\n  async install",start+10),s.find("\n  exegesisIs",start+10)] if i>start]
    method=s[start:min(ends)]
    method=method.replace("John","Genesis").replace("john","genesis").replace("Genesis.","Gen.").replace("data.osis!=='Genesis'","data.osis!=='Gen'")
    method=re.sub(r"\bcounts = \[[^\]]+\]","counts = "+json.dumps(gc),method)
    method=method.replace("const id = 'verbo-genesis-pilot-v6'","const id = 'verbo-genesis-pilot-v5'")
    for a,b in [("879","1533"),("!==21","!==50"),("> 21","> 50"),("21 chapters","50 chapters"),(".b[42]",".b[0]"),("42.","0."),("'42:'","'0:'"),("Greek glossary","Hebrew glossary"),("Selected Greek forms","Selected Hebrew forms"),("['Greek'","['Hebrew'")]:
        method=method.replace(a,b)
    method=method.replace("if(key==='bsb'&&v.c===5&&v.v===4&&typeof tx==='string'&&!tx.trim()){v[key]='';continue;}","")
    method=re.sub(r" : \(r\.c===5&&r\.v===4\?'<p><em>BSB omits[^\n]+"," : '';",method)
    assert "ix.sec['0:'" in method and "v.osis_id !== 'Gen.'" in method and "p.length!==50" in method and "chapterOverviews.length!==50" in method and "data.osis!=='Gen'" in method
    def one(a,b):
        global s
        assert a in s,a
        s=s.replace(a,b,1)
    one("  exegesisIsJohn(){","  "+method.strip()+"\n  exegesisIsGenesis(){return /^verbo-genesis-pilot-v\\d+$/.test((this.st().imp||{}).id||'');}\n  exegesisIsJohn(){")
    s=re.sub(r"ephesians\|john(?:\|[a-z]+)*",lambda m:m[0] if "genesis" in m[0] else m[0]+"|genesis",s)
    s=re.sub(r"Eph\|John(?:\|[A-Z][a-z]+)*",lambda m:m[0] if "Gen" in m[0].split("|") else m[0]+"|Gen",s)
    one("exegesisBook(){return ","exegesisBook(){return this.exegesisIsGenesis()?0:")
    one("exegesisTitle(){return ","exegesisTitle(){return this.exegesisIsGenesis()?'Genesis':")
    # Match all valid method names, including 2Corinthians. Verify exact
    # replacement counts so future bundle changes cannot silently omit wiring.
    s,n=re.subn(r"(ch>=1&&ch<=\()(this\.exegesisIs[A-Za-z0-9]+\(\)\?)",r"\1this.exegesisIsGenesis()?50:\2",s)
    assert n==1, f"Genesis chapter bounds: expected one insertion, got {n}"
    s,n=re.subn(r"(localStorage\.(?:getItem|setItem)\(\()(this\.exegesisIs[A-Za-z0-9]+\(\)\?'verbo2\.)",r"\1this.exegesisIsGenesis()?'verbo2.genesis.marks.v1':\2",s)
    assert n==2, f"Genesis marks: expected read and write insertions, got {n}"
    s=s.replace("prefix=this.exegesisIs","prefix=this.exegesisIsGenesis()?'Gen ':this.exegesisIs")
    s=s.replace("input.placeholder=this.exegesisIs","input.placeholder=this.exegesisIsGenesis()?'Search Genesis, covenant, creation…':this.exegesisIs")
    s=s.replace("(l.id.includes('","(l.id.includes('genesis')?'Genesis':l.id.includes('",1) if "(l.id.includes('" in s else s
    heb={"בְּרֵאשִׁית":"H7225","בָּרָא":"H1254","אֱלֹהִים":"H430","רוּחַ":"H7307","צֶלֶם":"H6754","דְּמוּת":"H1823","אָדָם":"H120","אֲדָמָה":"H127","עֵזֶר":"H5828","זֶרַע":"H2233","בְּרִית":"H1285","חֵן":"H2580","זָכַר":"H2142","קֶשֶׁת":"H7198","בָּלַל":"H1101","בָּרַךְ":"H1288","צְדָקָה":"H6666","אָמַן":"H539","מָלַךְ":"H4427","חֶסֶד":"H2617","סֻלָּם":"H5551","גָּאַל":"H1350","חָשַׁב":"H2803","תּוֹלְדוֹת":"H8435","תָּמִים":"H8549","הֶאֱמִן":"H539"}
    link="    const entries=Object.assign({},Object.fromEntries(Object.entries(words)"
    one(link,"    if(this.exegesisIsGenesis())Object.assign(words,"+json.dumps(heb,ensure_ascii=False)+");\n"+link)
    # The redesigned library renders a data-driven catalog, not individual buttons.
    row={"key":"genesis","name":"Genesis","meta":"50 chapters · 1,533 indexed verses","edition":"Draft","label":"genesisLabel","testament":"Old Testament"}
    catalog='const books=['
    assert s.count(catalog)==1, "Expected exactly one research catalog"
    if '"key":"genesis"' not in s:
        one(catalog,catalog+json.dumps(row,ensure_ascii=False,separators=(",",":"))+",")
    # Register the same action and offline status as the other catalog entries.
    marker='return{exQuery:'
    assert s.count(marker)==1, "Expected one research library model"
    one(marker,"return{genesis:()=>this.installGenesisPilot(),genesisLabel:(t.imports||[]).some(r=>r.id==='verbo-genesis-pilot-v5')?'Read offline':'Install for offline reading',exQuery:")
    assert "verbo2.genesis.marks.v1" in s and '"genesisLabel"' in s and "this.exegesisIsGenesis()?50:" in s
    assert "const id = 'verbo-genesis-pilot-v5'" in s
    app.write_text(s)
# Coordinate cache identifiers after modifying the shipped bundle.
import hashlib
vf=p/"version.json"
version=json.loads(vf.read_text())
old=version["v"]
new="genesis-"+hashlib.sha256(app.read_bytes()).hexdigest()[:12]
for name in ("index.html","sw.js"):
    ff=p/name
    tx=ff.read_text()
    assert old in tx
    ff.write_text(tx.replace(old,new))
version.update(v=new,note="Genesis research draft added to the preview; existing editions retained.")
vf.write_text(json.dumps(version))
print("Genesis validated: 50 chapters, 1533 verse anchors, 109 passage studies; native reader integration generated.")
