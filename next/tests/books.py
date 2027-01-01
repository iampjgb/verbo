"""Your own books in the trial beside the real live app: the same files are added in both, and sections, text, links, contents and messages must be the same.
VERBO_TEST_ENGINE=webkit for Safari's engine. PART=1 (EPUB, Word, text), 2 (PDF), 3 (screens). SEED=n repeats a random run."""
import base64, io, json, os, random, re, sys, zipfile, zlib
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); PART = os.environ.get('PART', ''); SEED = int(os.environ.get('SEED') or random.randrange(10**6)); rnd = random.Random(SEED); print('seed', SEED)
SWAP['app.js'] = lambda t: t.replace('const RED = {', "setTimeout(() => { window.__b = { WORKS, VDB, badText, scanRefs, wkHtml, books: D.books }; }, 0);\nconst RED = {", 1)

# ---------- files made here ----------
from PIL import Image
def pic(w, h, c, fmt='PNG'): o = io.BytesIO(); Image.new('RGB', (w, h), c).save(o, fmt); return o.getvalue()
XH = '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>x</title>%s</head><body>%s</body></html>'
def epub(parts, title='A Small Book', author='Ann Author', more=(), nav=None, ncx=None, css='', cover=None, enc=None, meta=''):
    o = io.BytesIO(); z = zipfile.ZipFile(o, 'w', zipfile.ZIP_DEFLATED); z.writestr('mimetype', 'application/epub+zip', zipfile.ZIP_STORED)
    z.writestr('META-INF/container.xml', '<container><rootfiles><rootfile full-path="OPS/c.opf"/></rootfiles></container>')
    if enc: z.writestr('META-INF/encryption.xml', f'<encryption><EncryptedData><CipherData><CipherReference URI="{enc}"/></CipherData></EncryptedData></encryption>')
    it, sp = [], []
    for i, (n, x) in enumerate(parts):
        it.append(f'<item id="p{i}" href="{n.replace(" ", "%20")}" media-type="application/xhtml+xml"/>'); sp.append(f'<itemref idref="p{i}"/>')
        if x is not None: z.writestr('OPS/' + n, x if x.startswith('<html') else XH % ('', x))
    for n, t, b in more:
        it.append(f'<item id="{re.sub(chr(92) + "W", "", n)}" href="{n}" media-type="{t}"/>')
        if b is not None: z.writestr('OPS/' + n, b)
    if css: it.append('<item id="css" href="s.css" media-type="text/css"/>'); z.writestr('OPS/s.css', css)
    if nav: it.append('<item id="nav" href="nav.xhtml" properties="nav" media-type="application/xhtml+xml"/>'); z.writestr('OPS/nav.xhtml', XH % ('', f'<nav epub:type="toc">{nav}</nav>'))
    if ncx: it.append('<item id="ncx" href="t.ncx" media-type="application/x-dtbncx+xml"/>'); z.writestr('OPS/t.ncx', ncx)
    if cover: it.append('<item id="cv" properties="cover-image" href="cov.png" media-type="image/png"/>'); z.writestr('OPS/cov.png', cover)
    z.writestr('OPS/c.opf', f'<package xmlns="http://www.idpf.org/2007/opf" xmlns:dc="http://purl.org/dc/elements/1.1/"><metadata><dc:title>{title}</dc:title><dc:creator>{author}</dc:creator>{meta}</metadata><manifest>{"".join(it)}</manifest><spine>{"".join(sp)}</spine></package>')
    z.close(); return o.getvalue()
RICH = epub([
    ('one 1.xhtml', '<section epub:type="chapter" id="top"><h1>The First Day</h1><p class="lead">It began <i>well</i>, see John 3:16 and Romans 8:28, 29; 9:1.</p><p class="it">All slanted</p><p class="ce bo">Middle</p><div>Loose words <b>bold</b><p>inside</p> after 1‐2 and 3−4</div><ol start="4" type="a"><li>four</li><li>five<ul><li>in</li></ul></li></ol><p>A note<a epub:type="noteref" href="#fn1" id="r1">1</a> and one that isn’t here<a epub:type="noteref" href="two.xhtml#n9">2</a>.</p><aside epub:type="footnote" id="fn1"><p>See <em>Genesis 1:1</em> there. <a href="#r1">↩</a></p></aside><aside epub:type="footnote" id="fn2"><p>Nobody points here</p></aside><hr/><p><a href="two.xhtml#deep">Next part</a> <a href="https://example.com/a?b=1&amp;c=2">Web</a> <a href="mailto:a@b.c">Mail</a> <a href="javascript:alert(1)">Bad</a> <a href="nowhere.xhtml">Lost</a></p></section>'),
    ('two.xhtml', '<h2>Second</h2><p id="deep">Deep. <ruby>漢<rt>kan</rt></ruby> x<sup>2</sup><sub>n</sub></p><table><tr><th colspan="2">Head</th></tr><tr><td rowspan="2">a</td><td>b</td></tr><tr><td>c</td></tr></table><p><img src="img/a.png" alt="A &quot;red&quot; box"/></p><figure><img src="img/wide.jpg" alt=""/><figcaption>Wide one</figcaption></figure><p id="n9">Verse 5 says so. Ps 23. Ver. 6</p><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mfrac><mn>1</mn><mi>x</mi></mfrac><semantics><mi>y</mi><annotation>secret</annotation></semantics></math><p>Icon <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><path d="M0 0h9"/><script>alert(1)</script></svg> here</p><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 400 300"><title>Map of it</title><rect width="9" height="9"/><image xlink:href="img/a.png" width="5" height="5"/></svg>'),
    ('three.xhtml', '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><image xlink:href="img/a.png"/></svg>'),
    ('four.xhtml', '<p onclick="alert(1)">Unnamed<script>alert(1)</script> part &lt;b&gt;not bold&lt;/b&gt;</p><iframe src="https://example.com/"></iframe><p style="font-style:italic;text-align:right">Right</p><p align="center">Mid</p><p><small>small</small> <span class="sc">Caps</span> <u>under</u></p><img src="https://example.com/x.png"/><img src="img/v.svg" alt="v"/><dl><dt>t</dt><dd>d</dd></dl><pre>a\n  b</pre>'),
    ('five.xhtml', '<html><body><p>Broken &nbsp; page<br>with <b>old</i> marks & signs</body></html>'), ('six.xhtml', '<div></div>'),
], more=[('img/a.png', 'image/png', pic(30, 20, 'red')), ('img/wide.jpg', 'image/jpeg', pic(1800, 900, 'blue', 'JPEG')), ('img/v.svg', 'image/svg+xml', '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="40"><rect width="80" height="40" fill="green"/></svg>')],
    css='.it,x{font-style:italic} p.ce{text-align:center} .bo{font-weight:700} /* .it{} */ .sc{font-variant:small-caps} .lead{color:red}', cover=pic(60, 90, 'green'),
    nav='<ol><li><a href="one%201.xhtml">Day one</a><ol><li><a href="one%201.xhtml#fn2">Its note</a></li></ol></li><li><span>Group</span><ol><li><a href="two.xhtml#deep">Deep part</a></li></ol></li><li><a href="four.xhtml"> Four </a></li><li><a href="nothing.xhtml">None</a></li></ol>')
NCX = epub([('a.xhtml', '<p>First words here</p>'), ('b.xhtml', '<h3>Heading B</h3><p>More</p>')], title='Old &amp; Older', author='', ncx='<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/"><navMap><navPoint><navLabel><text>Part A</text></navLabel><content src="a.xhtml"/><navPoint><navLabel><text>Part B</text></navLabel><content src="b.xhtml#x"/></navPoint></navPoint></navMap></ncx>', more=[('mycover.png', 'image/png', pic(40, 60, 'navy'))])
def some(d=0):  # a random piece of a page
    W = ['grace', 'and', 'peace', 'John 3:16', 'Gen. 1:1-3', 'chap. 4', 'ver. 7', '1 Cor 13', '&amp;', '12−14', 'the', 'Ps. 119:105', '“word”', 'é', '1:2', 'Rom. viii. 28']; t = lambda n: ' '.join(rnd.choice(W) for _ in range(rnd.randint(1, n)))
    k = rnd.choice(['p', 'p', 'p', 'div', 'h2', 'ul', 'ol', 'blockquote', 'table', 'x', 'section', 'a', 'span', 'br', 'dl'] if d < 4 else ['x']); at = rnd.choice(['', '', ' class="it"', ' class="ce it"', ' style="font-weight:bold"', f' id="i{rnd.randint(1, 40)}"']); ins = lambda n: ''.join(some(d + 1) for _ in range(rnd.randint(1, n)))
    if k == 'x': return rnd.choice([t(6), f'<b>{t(3)}</b>', f'<em{at}>{t(3)}</em>', f'<sup>{t(1)}</sup>', ' ', f'<span{at}>{t(2)}</span>'])
    if k in ('ul', 'ol'): return f'<{k}{at}>' + ''.join(f'<li>{t(5)}{some(d + 1) if rnd.random() < .3 else ""}</li>' for _ in range(rnd.randint(1, 3))) + f'</{k}>'
    if k == 'table': return '<table>' + ''.join('<tr>' + ''.join(f'<td>{t(3)}</td>' for _ in range(2)) + '</tr>' for _ in range(2)) + '</table>'
    if k == 'a': return f'<a href="{rnd.choice(["s1.xhtml", "#i3", "s0.xhtml#i5", "https://example.org/", ""])}">{t(2)}</a>'
    if k == 'br': return '<br/>'
    if k == 'dl': return f'<dl><dt>{t(1)}</dt><dd>{t(4)}</dd></dl>'
    return f'<{k}{at}>{ins(3) if k in ("div", "section", "blockquote", "span") else t(20)}</{k}>'
def raw_zip(files): o = io.BytesIO(); z = zipfile.ZipFile(o, 'w', zipfile.ZIP_DEFLATED); [z.writestr(k, v) for k, v in files.items()]; z.close(); return o.getvalue()
W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"'
wt = lambda t, pr='': f'<w:r>{"<w:rPr>" + pr + "</w:rPr>" if pr else ""}<w:t xml:space="preserve">{t}</w:t></w:r>'; wp = lambda x, pr='': f'<w:p>{"<w:pPr>" + pr + "</w:pPr>" if pr else ""}{x}</w:p>'; st = lambda s: f'<w:pStyle w:val="{s}"/>'; num = lambda n, l=0: f'<w:numPr><w:ilvl w:val="{l}"/><w:numId w:val="{n}"/></w:numPr>'
def word(body, title='Word Work'):
    P = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
    return raw_zip({'word/document.xml': f'<w:document {W}><w:body>{body}</w:body></w:document>', 'docProps/core.xml': f'<c xmlns:dc="d"><dc:title>{title}</dc:title><dc:creator>Paul &amp; Co</dc:creator></c>', 'word/media/a.png': pic(50, 40, 'orange'),
        'word/_rels/document.xml.rels': f'<Relationships><Relationship Id="p1" Target="media/a.png"/><Relationship Id="p2" Target="media/none.png"/><Relationship Id="h1" Target="https://example.com/?a=1&amp;b=2" TargetMode="External"/><Relationship Id="h2" Target="javascript:alert(1)" TargetMode="External"/></Relationships>',
        'word/styles.xml': f'<w:styles {W}><w:style w:styleId="U1"><w:name w:val="heading 1"/></w:style><w:style w:styleId="U2"><w:name w:val="heading 2"/></w:style><w:style w:styleId="Sub"><w:name w:val="mine"/><w:basedOn w:val="U2"/></w:style><w:style w:styleId="Q"><w:name w:val="Quote"/></w:style><w:style w:styleId="T"><w:name w:val="toc 1"/></w:style><w:style w:styleId="Ti"><w:name w:val="Title"/></w:style><w:style w:styleId="L"><w:name w:val="List Number"/><w:pPr><w:numPr><w:numId w:val="2"/></w:numPr></w:pPr></w:style></w:styles>',
        'word/numbering.xml': f'<w:numbering {W}><w:abstractNum w:abstractNumId="7"><w:lvl w:ilvl="0"><w:start w:val="3"/><w:numFmt w:val="decimal"/></w:lvl><w:lvl w:ilvl="1"><w:start w:val="1"/><w:numFmt w:val="lowerRoman"/></w:lvl></w:abstractNum><w:abstractNum w:abstractNumId="8"><w:lvl w:ilvl="0"><w:numFmt w:val="bullet"/></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="8"/></w:num><w:num w:numId="2"><w:abstractNumId w:val="7"/></w:num></w:numbering>',
        'word/footnotes.xml': f'<w:footnotes {W}><w:footnote w:id="3">{wp(wt("See Luke 2:7."))}{wp(wt("Twice.", "<w:i/>"))}</w:footnote></w:footnotes>'})
shot = lambda i: f'<w:r><w:drawing><wp:inline><wp:docPr id="1" descr="An orange box"/><a:graphic><a:blip r:embed="{i}"/></a:graphic></wp:inline></w:drawing></w:r>'
cell = lambda x, pr='': f'<w:tc><w:tcPr>{pr}</w:tcPr>{x}</w:tc>'
DOCX = word(wp(wt('The Whole Title'), st('Ti')) + wp(wt('Contents 3'), st('T')) + wp(wt('Alpha &amp; first'), st('U1')) + wp(wt('Bold', '<w:b/>') + wt(' and ') + wt('both', '<w:b/><w:i/>') + wt('up', '<w:vertAlign w:val="superscript"/>') + wt('gone', '<w:vanish/>') + wt('SC', '<w:smallCaps/>') + '<w:r><w:tab/><w:br/><w:noBreakHyphen/><w:sym w:char="F0B7"/></w:r><w:r><w:footnoteReference w:id="3"/></w:r>') + wp(wt('Middle'), '<w:jc w:val="center"/>') + wp(wt('Sub head'), st('Sub'))
    + wp(wt('three'), st('L')) + wp(wt('i one'), num(2, 1)) + wp(wt('i two'), num(2, 1)) + wp(wt('four'), num(2)) + wp(wt('dot'), num(1)) + wp(wt('Between')) + wp(wt('five'), num(2)) + wp(wt('Quoted Romans 5:8'), st('Q'))
    + f'<w:tbl><w:tr>{cell(wp(wt("H1", "<w:b/>")))}{cell(wp(wt("H2", "<w:b/>")))}</w:tr><w:tr>{cell(wp(wt("tall")), "<w:vMerge w:val=" + chr(34) + "restart" + chr(34) + "/>")}{cell(wp(wt("x")) + wp(wt("y")))}</w:tr><w:tr>{cell(wp(""), "<w:vMerge/>")}{cell(wp(wt("z")))}</w:tr><w:tr>{cell(wp(wt("wide")), "<w:gridSpan w:val=" + chr(34) + "2" + chr(34) + "/>")}</w:tr></w:tbl>'
    + wp(wt('Beta'), st('U1')) + wp(shot('p1')) + wp(wt('Lost picture ') + shot('p2')) + wp(f'<w:hyperlink r:id="h1">{wt("Web")}</w:hyperlink><w:hyperlink r:id="h2">{wt(" Bad")}</w:hyperlink><w:ins>{wt(" added")}</w:ins><w:del>{wt(" deleted")}</w:del>') + wp('<m:oMath><m:f><m:num><m:r><m:t>1</m:t></m:r></m:num><m:den><m:sSup><m:e><m:r><m:t>x</m:t></m:r></m:e><m:sup><m:r><m:t>2</m:t></m:r></m:sup></m:sSup></m:den></m:f><m:r><m:t>&lt;3</m:t></m:r></m:oMath>') + wp('  '))
def words_docx():
    o = ''
    for _ in range(rnd.randint(8, 60)):
        t = ' '.join(rnd.choice(['grace', 'John 1:1', 'peace', 'and &amp;', '1 Kings 8', 'he said']) for _ in range(rnd.randint(1, 60))); o += wp(wt(t, rnd.choice(['', '', '<w:b/>', '<w:i/>'])), rnd.choice(['', '', '', st('U1'), st('U2'), st('Sub'), num(1), num(2), num(2, 1), num(1, 2), st('Q'), st('L'), '<w:jc w:val="right"/>']))
    return word(o)
MD = '# Title *one*\nIntro with **bold**, *it*, `code` & <b>raw</b> [site](https://example.com/?a=1&b=2) [bad](javascript:x)\nsame paragraph John 3:16\n\n## Two\n- a\n- b\n  more b\n3. x\n4) y\n\n> Quoted 1 Peter 5:7\n\n***\n| A | B |\n|---|:-:|\n| 1 | x \\| y |\n| 2 | 3 |\n\n| only | row |\n### Deep\nText\n# Last #\nEnd'
def words_md(): return '\n'.join(rnd.choice(['', '', '# ', '## ', '### ', '- ', '* ', '7. ', '> ', '    ', '| ', '---', '***']) + ' '.join(rnd.choice(['Faith', '**hope**', '*love*', 'Rom 5:8', '`x`', 'a|b |', '<i>', '&', '_u_', '[a](https://b.c/d)']) for _ in range(rnd.randint(0, 14))) for _ in range(rnd.randint(5, 80)))
PLAIN = '\n\n'.join(f'Paragraph {i} about Isaiah {i % 60 + 1}:3 ' + 'and the words go on ' * 30 + '<script>alert(1)</script>' for i in range(40))

def pdf(kind):
    from reportlab.lib.pagesizes import A5; from reportlab.lib.styles import getSampleStyleSheet; from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, Image as RI, PageBreak, ListFlowable, Spacer; from reportlab.pdfgen import canvas
    o = io.BytesIO(); S = getSampleStyleSheet()
    if kind == 'scan':
        c = canvas.Canvas(o, A5, invariant=1); c.setTitle('Three Scans'); from reportlab.lib.utils import ImageReader
        for i in range(3): c.drawImage(ImageReader(io.BytesIO(pic(420, 595, ['red', 'green', 'blue'][i], 'JPEG'))), 0, 0, *A5); c.showPage()
        c.save(); return o.getvalue()
    if kind == 'lock':
        from reportlab.lib.pdfencrypt import StandardEncryption; c = canvas.Canvas(o, A5, encrypt=StandardEncryption('secret')); c.drawString(50, 300, 'Hidden'); c.save(); return o.getvalue()
    class D(SimpleDocTemplate):
        def afterFlowable(self, f):
            if isinstance(f, Paragraph) and f.style.name in ('Heading1', 'Heading2') and kind == 'book': k = 'k%d' % id(f); self.canv.bookmarkPage(k); self.canv.addOutlineEntry(f.getPlainText(), k, 0 if f.style.name == 'Heading1' else 1)
    def foot(c, d): c.setFont('Helvetica', 8); c.drawCentredString(210, 20, f'{d.page + 4}'); c.drawString(50, 575, 'The Running Head')
    F = []; q = random.Random(7)
    for ch in range(4 if kind == 'book' else 3):
        F.append(Paragraph(f'Chapter {ch + 1}: On Grace', S['Heading1']))
        for s in range(3): F.append(Paragraph(f'Part {ch + 1}.{s + 1}', S['Heading2'])); F += [Paragraph(' '.join(q.choice(['grace', '<b>strong</b>', '<i>mercy</i>', 'John 3:16', 'and', 'the', 'was', 'love', 'inter-', 'Psalm 23:1.', 'known.']) for _ in range(q.randint(30, 110))) + '.', S['BodyText']) for _ in range(3)]
        F.append(Table([['Name', 'Verses', 'Book'], ['Adam', '12', 'Genesis'], ['Boaz', '20', 'Ruth'], ['Cyrus', '9', 'Ezra']])); F.append(Spacer(1, 12)); F.append(ListFlowable([Paragraph(x, S['BodyText']) for x in ('one thing', 'another thing')], bulletType='bullet')); F.append(RI(io.BytesIO(pic(200, 100, 'purple')), 200, 100)); F.append(PageBreak())
    D(o, pagesize=A5, title='Microsoft Word - draft.doc' if kind == 'plain' else 'A PDF Book', author='Ann' if kind == 'book' else 'anonymous', invariant=1).build(F, onFirstPage=foot, onLaterPages=foot); return o.getvalue()
def small(n=3):
    z = lambda k: zlib.compress((f'BT /F1 14 Tf 40 300 Td (Page {k} says grace and peace to you all.) Tj ET').encode())
    o = [b'<</Type/Catalog/Pages 2 0 R>>', b'<</Type/Pages/Count %d/Kids[%s]>>' % (n, b' '.join(b'%d 0 R' % (4 + 2 * k) for k in range(n))), b'<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>']
    for k in range(n): o += [b'<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 400]/Resources<</Font<</F1 3 0 R>>>>/Contents %d 0 R>>' % (5 + 2 * k), b'<</Filter/FlateDecode/Length %d>>\nstream\n%s\nendstream' % (len(z(k + 1)), z(k + 1))]
    r = b'%PDF-1.4\n'; at = []
    for i, x in enumerate(o): at.append(len(r)); r += b'%d 0 obj\n%s\nendobj\n' % (i + 1, x)
    return r + b'xref\n0 %d\n0000000000 65535 f \n%s' % (len(o) + 1, b''.join(b'%010d 00000 n \n' % x for x in at)) + b'trailer\n<</Size %d/Root 1 0 R>>\nstartxref\n%d\n%%%%EOF\n' % (len(o) + 1, len(r))

# ---------- both apps ----------
def live(b):
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append('live ' + str(e)))
    g.add_init_script("if (!localStorage.getItem('verbo-read')) { localStorage.setItem('verbo-welcomed', '1'); localStorage.setItem('verbo-read', JSON.stringify({ book: 'John', ch: 3, v: 16, hl: {} })); }")
    g.goto(URL); g.wait_for_function('window.__vbApp && window.__b && __vbApp.state.notesReady')
    g.evaluate("""() => { const B = window.__b, A = __vbApp; A.stLoad();
      B.code = q => { const h = B.scanRefs(q)[0]; return h ? [B.books.findIndex(b => b[0] === h.b), h.c, h.v || '', h.v2 && h.v2 > (h.v || 0) ? h.v2 : ''].join('.') : '?'; };
      B.add = async (name, b64, kind) => { const u = Uint8Array.from(atob(b64), x => x.charCodeAt(0)), said = [], T = A.toast; A.toast = t => { said.push(t); }; A.setState({ libNoSave: null, libUser: [] }); await new Promise(r => setTimeout(r, 60));
        await A.importFiles({ target: { files: [new File([u], name)], value: '' } }, kind); A.toast = T; await new Promise(r => setTimeout(r, 60)); const s = A.state, x = (s.libUser || []).find(q => q.fname === name), w = x && B.WORKS[x.id];
        return { toast: said[said.length - 1], why: s.libNoSave && s.libNoSave.length ? B.badText(s.libNoSave) : '', x: x && { title: x.title, sub: x.sub, desc: x.desc, tag: x.tag, cover: !!x.cover }, w: w && { secs: w.secs.map(q => ({ t: q.title, html: q.e ? null : q.parts.join(''), p0: q.p0 })), toc: w.toc.map(t => [t.t, t.sec, t.id, t.lvl]), author: w.author, pdf: w.pdf && [w.pdf, w.rat, w.scan, w.pgsec] } }; };
      B.page = html => { const e = document.createElement('div'); A.state.ur = { id: 'zz' }; e.innerHTML = B.wkHtml(html); A.urRefs(e, null); return { t: e.textContent, l: [...e.querySelectorAll('a.uref')].map(a => [a.textContent, B.code(a.dataset.ref)]) }; }; }""")
    g.wait_for_function('__vbApp._fx'); return c, g
def trial(b, th='eink', w=390, h=844, **k):
    k.setdefault('service_workers', 'block'); c = b.new_context(viewport={'width': w, 'height': h}, **k); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append('trial ' + str(e)))
    g.add_init_script("window.__bad = 0; window.alert = () => { window.__bad++ }; if (!localStorage.getItem('vnext-prefs')) localStorage.setItem('vnext-prefs', JSON.stringify({ theme: '%s' }))" % th); g.goto(NEXT + '#library'); g.get_by_role('heading', name='Library', exact=True).wait_for(); return c, g
READ = """() => new Promise((ok, no) => { const q = indexedDB.open('vnext-books'); q.onerror = no; q.onsuccess = () => { const d = q.result, t = d.transaction(['books', 'text', 'pics', 'files']), g = r => new Promise(k => { r.onsuccess = () => k(r.result); }); Promise.all([g(t.objectStore('books').getAll()), g(t.objectStore('text').getAll()), g(t.objectStore('pics').getAllKeys()), g(t.objectStore('files').getAllKeys())]).then(x => { d.close(); ok(x); }); }; })"""
def new_file(g): # in the Library it is one of the things of the New button
    g.wait_for_function("!document.documentElement.dataset.mv && !document.querySelector('dialog.gone')"); g.wait_for_timeout(250) # Back from a book slides the shelf in first
    b = g.get_by_role('button', name='Add a book or file')
    if b.count(): return b.first.click()
    g.get_by_role('button', name='New', exact=True).click(); g.get_by_role('menuitem', name='Add a file').click()
def put(g, name, data, kind='Books', wait=True):
    new_file(g); g.locator(f'input[data-pick={kind}]').set_input_files({'name': name, 'mimeType': 'application/octet-stream', 'buffer': data})
    if not wait: return
    g.wait_for_function("() => { const t = document.querySelector('p.bg-bar')?.textContent || ''; return t && !/^Adding/.test(t) && !document.querySelector('[role=status].card'); }", timeout=60000); return g.evaluate("document.querySelector('p.bg-bar').textContent")
def drop_all(g):  # by hand, one after the other, on the page of all your books
    g.evaluate("location.hash = '#library/own'"); m = g.get_by_role('button', name=re.compile('^More about'))
    for _ in g.evaluate(READ)[0]: m.first.click(); d = g.locator('dialog'); d.get_by_role('button', name='Remove from library').click(); g.get_by_role('heading', name='Remove this book?').wait_for(); d.get_by_role('button', name='Remove from library').click(); d.wait_for(state='detached')
    g.evaluate("location.hash = '#library'"); g.get_by_role('heading', name='Library', exact=True).wait_for()
def norm(h):  # the same page, however its attributes are written
    def tag(m):
        a = [(k, v) for k, v in re.findall(r'([\w-]+)="([^"]*)"', m.group(2)) if k not in ('src', 'data-pic', 'target', 'rel') and (k, v) not in (('href', '#'), ('class', 'uext'))]; return '<' + m.group(1) + ''.join(f' {k}="{"gone" if v == "muted" else v}"' for k, v in sorted(a)) + '>'
    return re.sub(r'<([a-z][\w]*)((?:\s+[\w-]+="[^"]*")*)\s*>', tag, h or '')
def both(g, h, name, data, kind='Books', keep=False):
    """adds one file in both apps; what they say and what they made must be the same"""
    a = g.evaluate('([n, d, k]) => window.__b.add(n, d, k)', [name, base64.b64encode(data).decode(), kind]); t = put(h, name, data, kind); B, T, P, F = h.evaluate(READ); z = B[0] if B else None
    assert t == a['toast'], (name, a['toast'], t); note = h.locator('section[role=alert]'); why = note.locator('p').nth(1).inner_text() if note.count() else ''; assert re.sub(r'\s+', ' ', why) == re.sub(r'\s+', ' ', a['why']), (name, a['why'], why)
    assert bool(z) == bool(a['x']), (name, a['x'], z)
    if note.count(): note.get_by_role('button', name='Dismiss').click(); note.wait_for(state='detached')
    if not z: assert not T and not P and not F; return a, None
    for k in ('title', 'sub', 'tag'): assert z[k] == a['x'][k], (name, k, a['x'][k], z[k])
    assert bool(z['cover']) == a['x']['cover'], (name, 'cover')
    w = a['w']; s = T[0]['secs']; assert len(s) == len(w['secs']), (name, len(w['secs']), len(s))
    for i, (x, y) in enumerate(zip(w['secs'], s)):
        A, Z = norm(x['html']), norm(y['html']); k = next((j for j, (p, q) in enumerate(zip(A, Z)) if p != q), min(len(A), len(Z))); assert A == Z, (name, i, A[max(0, k - 200):k + 200], Z[max(0, k - 200):k + 200]); assert (x['html'] is None) == (y['html'] is None) and (x['html'] is None or x['t'] == y['t']) and x.get('p0') == y.get('p0'), (name, i, x['t'], y['t'])
    assert [list(x) for x in w['toc']] == [[x['t'], x['sec'], x['id'], x['lvl']] for x in T[0]['toc']], (name, w['toc'], T[0]['toc'])
    if w['pdf']: assert w['pdf'] == [z['pdf']['n'], z['pdf']['rat'], z['pdf']['scan'], z['pdf']['sec']], (name, w['pdf'], z['pdf'])
    assert len(P) == len(set(re.findall(r'data-pic="(\d+)"', ''.join(x['html'] or '' for x in s)))) or name == 'rich.epub', (name, P); assert F == [z['id']]
    if not keep: drop_all(h); assert h.evaluate(READ) == [[], [], [], []], 'removed for good'
    return a, z
def shown(g, h, a, z, secs):
    """what stands on the page: the same words and the same verse links as in the live app"""
    h.evaluate(f"location.hash = '#library/own/{z['id']}'")
    for i in secs:
        if a['w']['secs'][i]['html'] is None: continue
        x = g.evaluate('h => window.__b.page(h)', a['w']['secs'][i]['html']); h.evaluate("location.hash = '#library'"); h.evaluate(f"location.hash = '#library/own/{z['id']}/{i}'"); h.wait_for_selector(f'.uhtml[data-sec="{i}"]'); h.wait_for_timeout(250)
        y = h.evaluate("n => { const s = document.querySelector(`.uhtml[data-sec=\"${n}\"]`); return { t: s.textContent, l: [...s.querySelectorAll('[data-r]')].map(a => [a.textContent, a.dataset.r]) }; }", i); assert x['t'] == y['t'], (i, x['t'][:300], y['t'][:300]); assert [q for q in x['l'] if q[1] != '?'] == y['l'], (i, x['l'], y['l'])
    h.evaluate("location.hash = '#library'"); h.get_by_role('heading', name='Library', exact=True).wait_for()
def hid(raw, name, at, v): i = raw.rindex(name) - 46; assert raw[i:i + 4] == b'PK\x01\x02'; return raw[:i + at] + v + raw[i + at + len(v):]
def spoil(raw, name):  # one changed letter inside a packed part
    z = zipfile.ZipFile(io.BytesIO(raw)); x = z.getinfo(name); i = x.header_offset + 30 + len(x.filename.encode()) + x.compress_size // 2; return raw[:i] + bytes([raw[i] ^ 8]) + raw[i + 1:]

with sync_playwright() as p:
    b = launch(p)
    if PART in ('', '1'):
        c, g = live(b); t, h = trial(b)
        a, z = both(g, h, 'rich.epub', RICH, keep=True); shown(g, h, a, z, range(6)); assert not h.evaluate('window.__bad'); drop_all(h); both(g, h, 'old.epub', NCX)
        for f in ('morning-and-evening', 'confessions', 'pilgrims-progress', 'wars'):
            q = [x for x in (R / 'data/books').glob('*.epub') if f in x.name]
            if q: a, z = both(g, h, q[0].name, q[0].read_bytes(), keep=True); shown(g, h, a, z, rnd.sample(range(len(a['w']['secs'])), 4)); drop_all(h)
        for i in range(12): both(g, h, f'r{i}.epub', epub([(f's{k}.xhtml', ''.join(some() for _ in range(rnd.randint(1, 14)))) for k in range(3)] + [('end.xhtml', '<p>The end</p>')], title=f'Random {i}', css='.it{font-style:italic}.ce{text-align:center}'))
        print('ok EPUB: the same sections, text, links, contents and pictures')
        one = epub([('a.xhtml', '<h1>One</h1><p>In the beginning was the Word.</p>'), ('b.xhtml', '<p>And more</p>')])
        both(g, h, 'hurt.epub', spoil(one, 'OPS/a.xhtml')); both(g, h, 'crc.epub', hid(one, b'OPS/a.xhtml', 16, bytes(4))); both(g, h, 'pack.epub', hid(one, b'OPS/a.xhtml', 10, b'\x0c\x00')); both(g, h, 'cut.epub', one[:len(one) // 2]); both(g, h, 'page.epub', b'<!doctype html><p>Sign in</p>' * 9); both(g, h, 'none.epub', b''); both(g, h, 'zip.epub', raw_zip({'a.txt': 'x'}))
        both(g, h, 'locked.epub', epub([('a.xhtml', '<p>x</p>')], enc='OPS/a.xhtml')); both(g, h, 'fonts.epub', epub([('a.xhtml', '<p>only a font is locked</p>')], enc='OPS/f.otf')); both(g, h, 'part.epub', epub([('a.xhtml', '<p>here</p>'), ('b.xhtml', None)])); both(g, h, 'void.epub', epub([('a.xhtml', '<div/>')])); both(g, h, 'lost.epub', epub([('a.xhtml', None)]))
        both(g, h, 'pic.epub', spoil(epub([('a.xhtml', '<p>Words <img src="i.jpg"/></p>')], more=[('i.jpg', 'image/jpeg', pic(90, 90, 'red', 'JPEG'))]), 'OPS/i.jpg')); both(g, h, 'music.mp3', b'ID3')
        print('ok damaged and locked books: the same words as the live app')
        a, z = both(g, h, 'word.docx', DOCX, 'Documents', keep=True); shown(g, h, a, z, range(len(a['w']['secs']))); drop_all(h)
        for i in range(12): both(g, h, f'w{i}.docx', words_docx(), 'Documents')
        import docx as D; d = D.Document(); d.add_heading('Python Word', 0); d.add_heading('One', 1); d.add_paragraph('Text'); d.add_paragraph('n1', style='List Number'); d.add_paragraph('n2', style='List Number'); d.add_paragraph('b', style='List Bullet'); q = d.add_table(2, 2); q.cell(0, 0).text = 'a'; d.add_heading('Two', 1); d.add_picture(io.BytesIO(pic(40, 40, 'red'))); o = io.BytesIO(); d.save(o); both(g, h, 'real.docx', o.getvalue(), 'Documents')
        both(g, h, 'hurt.docx', spoil(DOCX, 'word/document.xml'), 'Documents'); both(g, h, 'none.docx', word(''), 'Documents'); both(g, h, 'old.docx', b'\xd0\xcf\x11\xe0' + bytes(600), 'Documents'); both(g, h, 'page.docx', b'<p>no</p>' * 9, 'Documents'); both(g, h, 'x.docx', raw_zip({'a': 'b'}), 'Documents')
        print('ok Word: the same')
        both(g, h, 'notes.md', MD.encode(), 'Documents'); a, z = both(g, h, 'plain.txt', PLAIN.encode(), 'Documents', keep=True); shown(g, h, a, z, (0, 1)); assert not h.evaluate('window.__bad'); drop_all(h); both(g, h, 'short.txt', 'Alpha\r\nand Omega'.encode(), 'Documents')
        for i in range(20): x = words_md(); both(g, h, f'm{i}.{"md" if i % 4 else "txt"}', (x + '\n\nend').encode(), 'Documents')
        print('ok text and Markdown: the same'); c.close(); t.close()
    if PART in ('', '2'):
        c, g = live(b); t, h = trial(b)
        a, z = both(g, h, 'book.pdf', pdf('book'), keep=True); h.evaluate("async id => { const q = indexedDB.open('vnext-books'), d = await new Promise(k => { q.onsuccess = () => k(q.result); }), s = d.transaction('books', 'readwrite').objectStore('books'), r = s.get(id); await new Promise(k => { r.onsuccess = () => { s.put({ ...r.result, view: 'text' }).onsuccess = k; }; }); d.close(); }", z['id']); h.reload(); h.get_by_role('heading', name='Library', exact=True).wait_for(); shown(g, h, a, z, range(len(a['w']['secs']))); drop_all(h)
        both(g, h, 'scan.pdf', pdf('scan')); both(g, h, 'lock.pdf', pdf('lock'))
        k = pdf('plain'); x = put(h, 'Letter to Ann.pdf', k); assert x == 'Letter to Ann was added.', x; drop_all(h)  # its title is only the name of a Word file (the live app shows that name)
        m = small(); q = m.rindex(b'endstream') - 20; w = m.index(b'8 0 obj'); e = m.index(b'endobj', w) + 6
        for n, d in (('good.pdf', m), ('cut.pdf', m[:len(m) // 2]), ('page.pdf', b'<!doctype html><p>Sign in</p>' * 9), ('empty.pdf', b''), ('letter.pdf', m[:q] + bytes([m[q] ^ 4]) + m[q + 1:]), ('gone.pdf', m[:w] + b' ' * (e - w) + m[e:]), ('odd.pdf', b'junk\n' + m.replace(b'startxref\n', b'startxref\n7') + b'\0' * 50), ('long.pdf', small(23))): both(g, h, n, d)
        print('ok PDF: the same text, tables, pictures, pages and words about damage'); c.close(); t.close()
    if PART in ('', '3'):
        t, h = trial(b); out = []; h.on('request', lambda r: out.append(r.url) if not r.url.startswith(('data:', 'blob:', URL[:-4])) else None)
        note = h.locator('section[role=alert]'); SC = '[role=region]:has(> .uhtml)'; TOP = "() => { const t = document.querySelector('.uhtml'), y = t.parentElement.getBoundingClientRect().top + 19; for (const b of t.children) { const r = b.getBoundingClientRect(); if (r.bottom > y + 2 && r.height > 2) return [t.dataset.sec, b.textContent.slice(0, 50), Math.round(r.top - y)]; } }"
        def contents(): h.get_by_role('button', name=re.compile('^Contents')).click(); h.locator('dialog').get_by_role('button', name='Close', exact=True).wait_for(); h.wait_for_timeout(400)
        # nothing here yet, then a book; adding it twice, and losing its text
        h.evaluate("location.hash = '#library/own'"); h.get_by_text('No books of your own yet').wait_for(); assert put(h, 'rich.epub', RICH) == 'A Small Book was added.'; h.get_by_text(re.compile('^1 file uses .* on this phone')).wait_for(); assert put(h, 'other name.epub', RICH) == 'A Small Book is already in your library.'
        LOSE = "() => new Promise(ok => { const q = indexedDB.open('vnext-books'); q.onsuccess = () => { const t = q.result.transaction('text', 'readwrite'); t.objectStore('text').clear(); t.oncomplete = () => { q.result.close(); ok(); }; }; })"
        h.evaluate(LOSE); h.get_by_role('button', name=re.compile('^A Small Book')).click(); h.get_by_text('is not on this phone any more').wait_for(); h.go_back(); assert put(h, 'rich.epub', RICH) == 'A Small Book is back in your library.'; assert len(h.evaluate(READ)[0]) == 1
        # reading: contents, links, notes, tables, the place
        h.get_by_role('button', name=re.compile('^A Small Book')).click(); h.wait_for_selector('.uhtml[data-sec="0"]'); h.get_by_role('button', name='Note 1', exact=True).click(); d = h.locator('dialog'); d.get_by_text('See Genesis 1:1 there.').wait_for(); d.get_by_role('button', name='Genesis 1:1').click(); h.get_by_text(re.compile('In the beginning God created')).first.wait_for(); [h.keyboard.press('Escape') or h.wait_for_timeout(500) for _ in range(2)]; h.wait_for_function("!document.querySelector('dialog')")
        contents(); h.get_by_role('button', name=re.compile('^Deep part')).click(); h.wait_for_timeout(700); assert h.evaluate(TOP)[1].startswith('Deep.'), h.evaluate(TOP); h.get_by_role('button', name='Open full screen').first.click(); q = h.get_by_role('dialog', name='Table'); q.wait_for(); assert q.locator('td').count() == 3; h.keyboard.press('Escape'); q.wait_for(state='detached')
        assert h.evaluate("() => [...document.querySelectorAll('.uhtml img')].every(i => i.complete && i.naturalWidth > 0)"), 'every picture shows'; assert h.evaluate("() => !document.querySelector('.uhtml :is(script, iframe, svg, [onclick], :not(ol)[style], a[href^=java])')") and not h.evaluate('window.__bad')
        h.get_by_role('button', name='Back', exact=True).click()
        big = epub([(f'c{i}.xhtml', f'<h1>Chapter {i + 1}</h1>' + ''.join(f'<p>Line {i + 1}.{k} ' + 'of the long road home ' * (k % 9 + 3) + '</p>' for k in range(60))) for i in range(6)] + [('long.xhtml', '<h1>Very long</h1>' + ''.join(f'<p id="q{k}">Row {k} Psalm {k % 150 + 1}:1 ' + 'word after word ' * 12 + '</p>' for k in range(4000)))], title='The Long Road')
        put(h, 'big.epub', big); h.get_by_role('button', name=re.compile('^The Long Road')).click(); h.wait_for_selector('.uhtml[data-sec="0"]'); h.wait_for_timeout(600); [h.keyboard.press('ArrowRight') or h.wait_for_timeout(260) for _ in range(rnd.randint(18, 28))]; h.wait_for_timeout(900); w = h.evaluate(TOP); assert int(w[0]) >= 1, w
        h.reload(); h.wait_for_selector('.uhtml[data-sec]'); h.wait_for_timeout(1500); assert h.evaluate(TOP)[:2] == w[:2], (w, h.evaluate(TOP)); h.get_by_role('button', name='Back', exact=True).click(); h.get_by_text(re.compile('^2 files use')).wait_for(); h.evaluate("location.hash = '#library'"); r = (h.get_by_role('button', name='My study', exact=True).click(), h.get_by_role('region', name='Continue'))[1].get_by_role('button', name=re.compile('^The Long Road')); r.wait_for(); r.click(); h.wait_for_selector('.uhtml[data-sec]'); h.wait_for_timeout(1500); assert h.evaluate(TOP)[:2] == w[:2], (w, h.evaluate(TOP))
        h.evaluate("""() => { window.__gap = 0; let t = performance.now(); (function f() { const n = performance.now(); window.__gap = Math.max(window.__gap, n - t); t = n; window.__raf = requestAnimationFrame(f); })(); }"""); contents(); h.get_by_role('button', name=re.compile('^Very long')).click(); h.wait_for_function("document.querySelectorAll('.uhtml[data-sec=\"6\"] > p').length === 4000"); print('   a section of 4,000 paragraphs: longest pause', round(h.evaluate('window.__gap')), 'ms'); assert h.evaluate(TOP)[1] == 'Very long'
        x = h.evaluate("() => { const s = document.querySelector('.uhtml').parentElement; s.dispatchEvent(new WheelEvent('wheel')); s.scrollTop += 200000; }"); h.wait_for_timeout(1200); w = h.evaluate(TOP); h.reload(); h.wait_for_function("document.querySelectorAll('.uhtml[data-sec=\"6\"] > p').length === 4000"); h.wait_for_timeout(900); assert h.evaluate(TOP)[:2] == w[:2], ('deep in a long section', w, h.evaluate(TOP))
        h.get_by_role('button', name='Back', exact=True).click(); h.get_by_role('heading', name='Library', exact=True).wait_for(); print('ok reading: contents, notes, tables, pictures, and the place is kept')
        # a PDF: pages, text at the same page, and the page again
        put(h, 'book.pdf', pdf('book')); h.get_by_role('button', name='All', exact=True).click(); h.locator('main li button', has_text='A PDF Book').first.click(); h.locator('dialog').get_by_role('button', name='Open').click()
        INK = "n => { const c = document.querySelectorAll('.pdfp')[n - 1]?.querySelector('canvas'); if (!c || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0; for (let i = 0; i < d.length; i += 40) if (d[i] < 120) k++; return k > 40; }"
        h.wait_for_function(INK, arg=1, timeout=30000); h.evaluate("() => { const s = document.querySelector('[role=region]'), d = s.querySelectorAll('.pdfp')[4]; s.scrollTop = d.offsetTop - 8; }"); h.wait_for_function(INK, arg=5); h.get_by_text('Page 5 of').wait_for(); assert h.evaluate("document.querySelectorAll('.pdfp canvas').length") < 8, 'only near pages are drawn'; h.wait_for_timeout(700)
        h.get_by_role('button', name='Zoom in').click(); h.wait_for_function("() => { const s = document.querySelector('[role=region]'); return s.scrollWidth > s.clientWidth + 50; }"); h.get_by_text('Page 5 of').wait_for(); h.get_by_role('button', name='Zoom out').click(); h.wait_for_timeout(500)
        h.get_by_role('button', name='Text', exact=True).click(); h.wait_for_selector('.uhtml[data-sec]'); h.wait_for_timeout(1500); assert h.evaluate("() => { const y = document.querySelector('.uhtml').parentElement.getBoundingClientRect().top, r = document.querySelector('[id$=-p5]').getBoundingClientRect().top - y; return r > -5 && r < 60; }"), 'the text opens at the same page'
        h.get_by_role('button', name='Pages', exact=True).click(); h.get_by_text('Page 5 of').wait_for(); h.wait_for_timeout(700); h.reload(); h.get_by_text('Page 5 of').wait_for(); h.wait_for_function(INK, arg=5, timeout=30000); h.get_by_role('button', name='Back', exact=True).click(); (h.get_by_role('button', name='My study', exact=True).click(), h.get_by_role('region', name='Continue'))[1].get_by_role('button', name=re.compile('^A PDF Book.*Page 5')).wait_for(); print('ok PDF pages')
        # removing asks first
        h.get_by_role('button', name='All', exact=True).click(); h.locator('main li button', has_text='A PDF Book').first.click(); d.get_by_role('button', name='Remove from library').click(); h.get_by_role('heading', name='Remove this book?').wait_for(); d.get_by_role('button', name='Keep it').click(); assert len(h.evaluate(READ)[0]) == 3; h.keyboard.press('Escape'); h.wait_for_function("!document.querySelector('dialog')"); drop_all(h); assert h.evaluate(READ) == [[], [], [], []] and h.evaluate("Object.keys(JSON.parse(localStorage.getItem('vnext-shelf')).places).length") == 0
        # a phone that is full, one that can't store a file as it is, and one that stops half way
        FAIL = """k => { const P = window.__put ||= IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = function (v, key) { const blob = v instanceof Blob; if (k === 'full' && this.name === 'files') throw new DOMException('no', 'QuotaExceededError'); if (k === 'blob' && blob) throw new DOMException('no', 'DataCloneError'); if (k === 'stop' && this.name === 'books') { const r = P.call(this, v, key); this.transaction.abort(); return r; } return P.call(this, v, key); }; }"""
        h.evaluate(FAIL, 'full'); assert put(h, 'rich.epub', RICH) == 'rich.epub wasn’t added. This phone is out of space.'; note.get_by_text('This phone is out of space, so the file isn’t in your library').wait_for(); assert h.evaluate(READ) == [[], [], [], []]
        h.evaluate(FAIL, 'stop'); assert put(h, 'rich.epub', RICH) == 'rich.epub wasn’t added. This phone wouldn’t save it.'; assert h.evaluate(READ) == [[], [], [], []], 'all or nothing'
        h.evaluate(FAIL, 'blob'); assert put(h, 'rich.epub', RICH) == 'A Small Book was added.'; note.wait_for(state='detached'); h.evaluate(FAIL, ''); h.reload(); h.locator('main li button', has_text='A Small Book').first.click(); d.get_by_role('button', name='Open').click(); h.wait_for_selector('.uhtml[data-sec="0"]'); contents(); h.get_by_role('button', name=re.compile('^Deep part')).click(); h.wait_for_function("() => { const l = [...document.querySelectorAll('.uhtml[data-sec=\"1\"] img')]; return l.length > 2 && l.every(i => i.complete && i.naturalWidth > 0); }")
        # a record that was changed by someone else still passes the check on its way to the page
        h.evaluate("""() => new Promise(ok => { const q = indexedDB.open('vnext-books'); q.onsuccess = () => { const s = q.result.transaction('text', 'readwrite').objectStore('text'), g = s.getAll(); g.onsuccess = () => { const x = g.result[0]; x.secs[0].html = '<p id="ok">Fine</p><img src=x onerror="alert(1)"><img data-pic="0" onload="alert(1)"><svg onload="alert(1)"><a href="javascript:alert(1)">s</a></svg><a href="javascript:alert(1)">b</a><math><mtext><img src=x onerror=alert(1)></mtext><maction href="javascript:alert(1)">m</maction></math><form><input></form><p style="position:fixed" class="sheet">x</p><img src="https://example.com/a.png"><a class="ufn" data-h="&lt;img src=x onerror=alert(1)&gt;Note words">9</a>'; s.put(x).onsuccess = () => { q.result.close(); ok(); }; }; }; })""")
        i = h.evaluate(READ)[0][0]['id']; h.evaluate(f"location.hash = '#library/own/{i}/0'"); h.reload(); h.locator('.uhtml').first.get_by_text('Fine').wait_for(); h.get_by_role('button', name='Note 9').click(); d.get_by_text('Note words').wait_for(); h.wait_for_timeout(500); assert not h.evaluate('window.__bad'), 'code ran'; assert h.evaluate("() => { const s = document.querySelector('.uhtml'); return !s.querySelector('svg, form, input, :not(ol)[style], .sheet, [onerror], [onload], a[href]') && s.querySelectorAll('img').length === 1; }"); assert not out, out[:3]
        h.keyboard.press('Escape'); print('ok saving and safety')
        h.evaluate("location.hash = '#'"); h.get_by_role('button', name='Trial', exact=True).click(); h.get_by_role('button', name='Erase the trial from this device').click(); h.get_by_role('button', name=re.compile('^Yes, erase')).click(); h.wait_for_timeout(1500); h.evaluate("location.hash = '#library'"); h.get_by_role('heading', name='Library', exact=True).wait_for(); h.wait_for_timeout(500); assert h.evaluate(READ) == [[], [], [], []]; t.close()
        # without internet: every kind of file can still be added and read, once the trial and its PDF reader were used with internet
        u, h = trial(b, service_workers='allow'); h.wait_for_function("navigator.serviceWorker.ready.then(() => true)"); h.reload(); h.wait_for_function('!!navigator.serviceWorker.controller'); h.get_by_role('heading', name='Library', exact=True).wait_for(); put(h, 'book.pdf', pdf('book')); put(h, 'rich.epub', RICH); h.evaluate("location.hash = '#library/own'"); h.get_by_role('button', name=re.compile('^A Small Book')).click(); h.wait_for_selector('.uhtml'); h.evaluate("location.hash = '#library'")
        put(h, 'word.docx', DOCX, 'Documents'); put(h, 'plain.txt', PLAIN.encode(), 'Documents'); drop_all(h); before = len(page_errors); stop = server.RequestHandlerClass; server.RequestHandlerClass = lambda *a, **k: a[0].close(); h.reload(); h.get_by_role('heading', name='Library', exact=True).wait_for()
        for n, d, s in (('rich.epub', RICH, 'A Small Book'), ('word.docx', DOCX, 'Word Work'), ('plain.txt', PLAIN.encode(), 'plain'), ('book.pdf', pdf('book'), 'A PDF Book')): x = put(h, n, d); assert x == s + ' was added.', x
        h.evaluate("location.hash = '#library/own'"); h.get_by_role('button', name=re.compile('^A PDF Book')).click(); h.wait_for_function(INK, arg=1, timeout=30000); server.RequestHandlerClass = stop; del page_errors[before:]; print('ok without internet')
        u.close()
        # contrast, names and roles, on a phone and on a wide screen
        import glob; AXE = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
        for th, W, H in (('eink', 390, 844), ('dark', 390, 844), ('eink', 1366, 1024)):
            t, h = trial(b, th, W, H, bypass_csp=True)
            def look(n):
                h.wait_for_timeout(500)
                if os.environ.get('SHOT'): h.screenshot(path=f"{os.environ['SHOT']}/{th}-{W}-{n}.png")
                if not h.evaluate('!!window.axe'): h.evaluate(AXE)
                v = h.evaluate("async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 160) + ' ' + (n.any[0]?.message || ''))])"); assert not v, (th, W, n, v)
            new_file(h); look('add'); h.keyboard.press('Escape'); h.wait_for_function("!document.querySelector('dialog')"); put(h, 'rich.epub', RICH); put(h, 'word.docx', DOCX, 'Documents'); put(h, 'book.pdf', pdf('book')); put(h, 'bad.epub', b'<p>'); h.wait_for_timeout(3000); look('shelf'); h.get_by_role('button', name='Dismiss').click()
            h.locator('main li button', has_text='A Small Book').first.click(); look('book'); h.locator('dialog').get_by_role('button', name='Remove from library').click(); look('remove'); h.keyboard.press('Escape'); h.wait_for_function("!document.querySelector('dialog')"); h.evaluate("location.hash = '#library/own'"); h.get_by_text('3 files use').wait_for(); look('own')
            B = {x['title']: x['id'] for x in h.evaluate(READ)[0]}; h.evaluate(f"location.hash = '#library/own/{B['A Small Book']}/1'"); h.wait_for_selector('.uhtml[data-sec="1"]'); look('read'); h.evaluate(f"location.hash = '#library/own/{B['Word Work']}/0'"); h.wait_for_selector('.uhtml[data-sec="0"]'); look('word'); h.evaluate(f"location.hash = '#library/own/{B['A PDF Book']}'"); h.wait_for_selector('.pdfp canvas', timeout=30000); look('pages'); h.get_by_role('button', name='Text', exact=True).click(); h.wait_for_selector('.uhtml[data-sec]'); look('text'); t.close()
        print('ok axe')
    finish(b)
