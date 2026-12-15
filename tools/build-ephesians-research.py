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
