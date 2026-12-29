# Plain notes: SIL's Open Translator's Notes (github.com/BibleAquifer/SILOpenTranslatorsNotes, CC BY-SA 4.0) made into notes for readers -> data/cm/otn2/<book>.gz, in the shape of build.py
#   python3 -I tools/comm/otn.py <clone>/eng/json data/cm/otn2
# Left out: advice on how to translate, wording quoted from other Bible versions, footnotes. No sentence is written here: a sentence is kept or dropped whole ("The Greek word that the BSB translates as X" is shortened to "The Greek word behind X").
# A verse is <h4>phrase</h4><p class="pnw">plain wording</p><p>note</p>...; a section is [first, last, summary, title]
import json, re, glob, gzip, os, sys, collections, html as E
from lxml import html as H
SRC, OUT = sys.argv[1:3]
ADV = re.compile(r"""\b(?:your\ (?:own\ )?(?:language|translation|area|reader|audience|culture|people|church|text|bible)|(?:in|for|to)\ (?:some|many|other|most|certain)\ (?:languages|cultures|areas|places\ of\ the\ world)|(?:some|many|most|other|certain|which|a)\ languages?|languages\ (?:have|may|that|do)
|you\ (?:may|might|should|could|can|will|must|do|also)?\ ?(?:not\ |also\ |still\ |then\ )?(?:need|want|wish|be\ able|(?:have\ )?translat|use|include|make|express|indicat|supply|follow|choose|chose|consider|supplied|connect|refer|state|introduce|begin|combine|change|keep|mention|reorder|divide|add|leave|put|omit|repeat|imply|decide|interpret)\w*\b(?!\s+(?:me|him|God|sacrifice))
|(?:to|not|be|been|is|are|was|were|is\ often|can\ be|may\ be|also|have|has|when|how|first|now|please)\ translated?|translat(?:e|ing|ions?)\ (?:this|it|the|them|these|both|here|as|that|with|in|for|of|issue|option|note)|translators?|translations?|literal(?:ly)?\ translation
|other\ possible|here\ (?:are|is)\ (?:some\ |an?\ |two\ |more\ |the\ )?(?:\w+\ )?(?:other|another|more|ways?|examples?|possibl\w+|suggest\w+|headings?)|here\ (?:are|is)\ (?:some|an\ example)|natural(?:ly)?\ (?:way|in|to|for|sound\w*)|sounds?\ natural|sound(?:s)?\ good|footnote|BDAG|LSJ|HALOT|BDB|key\ (?:biblical\ )?terms?|glossary|general\ (?:information|comment)|section\ headings?|headings?|title\ for\ this|memorize|reorder\w*|NIV-?\d*|local\ (?:word|term|expression)|closest\ (?:word|term)|implied\ information|explicit(?:ly)?|implicit(?:ly)?|rhetorical\ question\ (?:as|in|with)\ a|more\ natural|pronoun\ system|exclusive|inclusive|quotation\ marks?|indirect\ (?:speech|quote|quotation)|direct\ (?:speech|quote|quotation)|punctuation|passive\ (?:clause|verb|voice|phrase|construction)|active\ (?:clause|verb|voice)|textual\ (?:issue|variant)|manuscripts?|interpretation\ \(\d\)|recommend\w*|commentar\w+|scholars\ (?:support|prefer)|(?:text\ )?meaning\ lines?|the\ Notes|(?:in|each|such|this|national|major)\ (?:such\ )?languages?\ (?:has|have|version|it|that)|in\ such\ languages|in\ areas\ (?:that|where)|you\ may\ have|options?|interpretation\ issue|this\ interpretation|interpretations|(?:follow|support|prefer)\w*\ interpretation|versions|SSA|is\ left\ implied|next\ note|translates?|translating|your\ readers|(?:those|different)\ languages|version\ examples|footnotes|may\ or\ may\ not\ want|listed\ below|you\ should\ try|if\ possible|English\ style|new\ paragraph|a\ simile\ to|underlined|bold\ print|in\ bold|italics|examples?\ (?:above|below)|(?:above|below|following|these|previous)\ examples?|(?:mark|treat|group|combin|includ|divid)ed?\ (?:as|with|in|into)\ (?:a\ |the\ |one\ |two\ )?(?:separate|next|previous|preceding|following|same|single)?\ ?(?:paragraphs?|proverb|verses?)|(?:in\ )?these\ versions|(?:English|other|some|many|most|modern|several)\ (?:\w+\ )?versions?|sentences\ should|(?:should|must|may|might|could|can)\ be\ (?:clear|expressed|stated|indicated|included|supplied|rendered|reworded|understood\ from\ your|omitted|left)|render\w*|word\ order|(?:in|with)\ the\ BSB|BSB\ (?:has|uses|does|follows|supplies|adds|puts|places|says|begins|includes)|the\ (?:NIV|BSB))\b""", re.I | re.X)
IMP = re.compile(r"^(?:for example|consider|try to|be sure|make (?:it|sure)|use |emphasi[sz]e|introduce|choose|do not |refer to|see (?:how|the note|also|note|the comments?|if)|for (?:more|a|further) |translate|change the|think about|find |ask |avoid |look |express |indicate |if (?:this|that|so|your|you|it|there|people)|keep |begin |start |combine |supply |repeat |notice |it is (?:recommended|probably best|best|good|important|also possible|possible)|this is the recommended|\(?also|as in|or:|and:|•|other |another )", re.I)
VER = re.compile(r"\b(?:NIV|NET|GNT|GW|NLT|CEV|ESV|NASB|NASU|NRSV|RSV|NCV|NJB|JB|REB|NEB|KJV|NKJV|TEV|ERV|NABRE|NAB|NJPS|JPS|CEB|HCSB|CSB|LEB|TNIV|NirV|NIrV|PHM|JBP|LB|UBS|SBL|KBT|TRT|BRB|BHS|EASY|T4T|NTM|BT)\b\d*")
LIST = re.compile(r"\s*\((?:(?:like |as in |e\.g\., |for example, )?(?:the )?[A-Z][A-Za-z]{1,5}\d*(?:, | and |; |, and | )?)+\)")
LEAK = re.compile(r"\b(?:translat|language|your readers)", re.I)
def take(e, em=True):
    e = H.fromstring(H.tostring(e, encoding='unicode', with_tail=False))
    for x in e.xpath('.//*[@data-bntype="footnote"]|.//sup'): x.drop_tree()
    if em:
        for x in e.xpath('.//em|.//u'): x.text = '\ue001' + (x.text or ''); x.tail = '\ue002' + (x.tail or ''); 
        for x in e.xpath('.//em|.//u'): x.drop_tag()
    t = re.sub(r'\s+', ' ', e.text_content().replace('\u200b', '')).strip()
    while True:
        n = re.sub(r'\ue001([^\ue001\ue002]*)\ue002', lambda m: '\ue001' + m[1].strip() + '\ue002', t); n = re.sub(r'\ue001\ue002', '', n)
        if n == t: return t
        t = n
def bare(t): return re.sub('[\ue001\ue002]', '', t)
LET = lambda t: re.sub(r'\bin (\d+)[a-g]\b', r'in verse \1', re.sub(r'(\d:\d+)[a-g](?:[\u2013-][a-g])?\b', r'\1', t))
def out(t): return LET( re.sub('\ue001([^\ue002]*)\ue002', r'<em>\1</em>', E.escape(t, quote=False)).replace('\ue001', '').replace('\ue002', ''))
BEH = re.compile(r'\b([Tt])he (?:literal )?(Greek|Hebrew|Aramaic) (word|words|phrase|verb|expression|clause|text|noun|adjective|conjunction|term|preposition|idiom|pronoun|name|participle|particle|adverb|question|sentence|title|construction|connector|figure of speech|word pair)s? (?:here )?(?:that|which) (?:the )?BSB (?:usually |often |here |also )?(?:translates|translated|renders|has translated) (?:here )?(?:as |with )')
SONG = 'Song of Songs'  # as Verbo names it
stat = collections.Counter()
LAB = re.compile(r'\s*\((?:Meaning|Pronoun Reference|Logical Relationship|Multiple Senses|Implied Information|Word Order|Figure of Speech|Emphasis|(?:[A-Z][a-z]+ ){0,3}(?:Reference|Relationship|Senses?|Information|Meanings?|Word|Speech|Order|Question|Idiom|Metaphor|Structure|Usage|Style))\)')
def clean(t):
    t = LAB.sub('', t)
    keep = []; last = True
    for q in re.split('(?:(?<=[.?!:])|(?<=[.?!:][\u201d\u2019"\ue002)])|(?<=[.?!][\u2019\u201d][\u2019\u201d]))\\s+(?=[\ue001]?[A-Z\u201c\u2018"(])', t):
        q = BEH.sub(lambda m: f'{m[1]}he {m[2]} {m[3]} behind ', q.strip()); q = LIST.sub('', q); q = re.sub(r'\s*\(?\b[Ss]ee the (?:notes?|comments?)\b[^.()]*(?:\)|$)', '', q) if '(' in q else q; b = bare(q); stat['all'] += 1
        if not b or b.endswith(':') or ADV.search(b) or IMP.search(b) or VER.search(b) or 'BSB' in b or 'Display' in b or re.search(r'nterpretation \(\d\)|\(\d\) (?:gives|is|has|and)', b): last = False; stat['cut'] += 1; continue
        # a sentence that leans on one that was cut goes too
        if not last and re.match(r"(?:However|But|Therefore|So|Then|Also|Instead|In that case|Otherwise|Either way|That is|Both|This (?:may|would|will|can|makes|is because|way|kind)|These|Those|They all|It (?:may|would|will|could)|Another|The (?:first|second|other|same|following|latter|former))\b", b): stat['lean'] += 1; continue
        keep.append(q); last = True
    return ' '.join(keep)
def plain(l):
    t = take(l, False); t = re.sub(r'^[\u00b6\s]+', '', t)
    if VER.search(t): return ''
    t = re.sub(r"([\w\u2019'-]+)(?:/[\w\u2019'-]+)+", r'\1', t); t = re.sub(r'\s*\((?:sing|plur|incl|excl|dual)\.?\)', '', t); t = re.sub(r'[\[\]]', '', t).replace('\u2026', '\u2026')
    t = re.sub(r'[,;:\s]+(?:so|and|but|because|that|then|or|for)?[,\s]*$', '', t) if not re.search(r'[.?!][\u201d\u2019]*$', t) else t
    if t.count('\u201c') > t.count('\u201d'): t = t + '\u201d' if not t.startswith('\u201c') else t[1:] if t.count('\u201c') == 1 else t + '\u201d'
    elif t.count('\u201d') > t.count('\u201c'): t = re.sub(r'\u201d(\W*)$', r'\1', t)
    t = t.strip(); return t[:1].upper() + t[1:] if t else ''
def lists(e):
    L = []
    for l in e.findall('li'):
        l = H.fromstring(H.tostring(l, encoding='unicode', with_tail=False))
        for b in l.xpath('.//blockquote'): b.drop_tree()
        c = clean(take(l)); 
        if c: L.append(c)
    return L
def summ(e, whole):
    h = take(e.find('h3'), False) if e.find('h3') is not None else ''; m = re.match(r'(Section|Paragraph(?: Group)?)[:\s]*([\d:a-z\u2013-]+(?:[\u2013-][\d:a-z]+)?)\s*:?\s*(.*)$', h)
    P = [clean(take(p)) for p in e.findall('p')]; return (m[2] if m else ''), (m[3].strip() if m else ''), [p for p in P if p]
def verse(x):
    d = H.fromstring('<div>' + x['content'] + '</div>'); S = []; G = []; parts = []; cur = None
    for e in d:
        ty = (e.get('data-bntype') or '')[len('OpenTranslatorsNotes'):]
        if ty == 'Section': S.append(summ(e, 1)); continue
        if ty == 'Paragraph': G.append(summ(e, 0)); continue
        if e.tag == 'h4': cur = dict(t='', say='', n=[], comb=False); parts.append(cur); continue
        if cur is None: cur = dict(t='', say='', n=[], comb=False); parts.append(cur)
        if ty == 'TranslationOptions':
            t = ' '.join(take(s, False) for s in e.xpath('.//strong')); o = [q for q in (plain(l) for l in e.xpath('.//li')) if q]
            cur['comb'] = 'combined' in t or 'reordered' in t; cur['t'] = '' if cur['comb'] else re.sub(r'\s+', ' ', t).strip(); o = [q for q in o if len(q.split()) > 1 or len(cur['t'].split()) < 3]; cur['say'] = o[-1] if o else ''; continue
        for p in (e.xpath('.//p[not(ancestor::blockquote)]') if ty == 'GeneralComment' else [e] if e.tag == 'p' else []):
            s = p.find('strong'); hd = ''; full = take(p); b = full
            if s is not None and not (p.text or '').strip():
                h = take(s, False)
                if h.endswith(':') or bare(full)[len(h):].lstrip().startswith(':'): hd = h.rstrip(': '); b = re.sub('^.*?:\\s*', '', full[len(h) - 1:], count=1) if h.endswith(':') else full[len(h):].lstrip(' :')
            c = clean(b)
            if hd: cur['n'].append([LAB.sub('', LIST.sub('', re.sub(r'^\([A-Z]+:?\)\s*', '', hd))).strip(), [c] if c else []])
            elif c: cur['n'][-1][1].append(c) if cur['n'] else cur['n'].append(['', [c]])
        if e.tag in ('ol', 'ul'):
            L = lists(e)
            if e.tag == 'ol' and len(L) > 1:
                if not cur['n']: cur['n'].append(['', []])
                cur['n'][-1][1].append('\ue003' + '\ue004'.join(L))
    return S, G, parts
CUR = ['']; VC = {}
# a bare 3:2 is a verse of the same book; after a book's name, or in a list that started with one, it is left for the app to read
def refs(h):
    def f(m):
        b = h[:m.start()]; w = re.search(r"([A-Za-z\u2019']+) $", b)
        if re.search(r'\d[,;] $', b) or re.search(r'\d (?:and|or) $', b) or (w and w[1][0].isupper() and w[1] not in ('In', 'See', 'Verse', 'Verses', 'Section', 'Compare', 'From', 'Like', 'As', 'Both', 'At')): return m[0]
        sent = re.sub('<[^>]+>', '', re.split(r'(?<=[a-z\d)\u201d][.?!]) (?=[A-Z])', b)[-1]); c, v = map(int, re.match(r'(\d+):(\d+)', m[0]).groups())
        if re.search(r'[A-Z][a-z]+\.? \d+:\d+', sent) or re.search(r'\d[\u2013-]$|\b[A-Z][a-z]{1,5}\. $', b) or v > len(VC.get(str(c), [])): return m[0]
        return f'<a class="uref" data-ref="{CUR[0]} {m[0].replace(chr(8211), "-")}">{m[0]}</a>'
    return re.sub(r'(?<![\d:>/])\d{1,3}:\d{1,3}(?:[\u2013-]\d{1,3}(?![\d:]))?(?![\d:])', f, h)
def para(c):
    return '<p>Ways this has been understood:</p><ol>' + ''.join(f'<li>{refs(out(i))}</li>' for i in map(str, c[1:].split('\ue004'))) + '</ol>' if c[0] == '\ue003' else f'<p>{refs(out(c))}</p>'
def body(parts):
    o = []; full = [p for p in parts if p['t']]
    for p in parts:
        N = [n for n in p['n'] if n[1]]
        if p['comb'] and full: continue
        if not p['t'] and not N: continue
        h = f"<h4>{E.escape(p['t'] or 'About this verse', quote=False)}</h4>" + (f"<p class=\"pnw\">{E.escape(p['say'], quote=False)}</p>" if p['say'] and p['t'] else '')
        for hd, C in N:
            same = not hd or re.sub(r'\W', '', hd).lower() == re.sub(r'\W', '', p['t']).lower()
            if not same: h += f'<p><strong>{E.escape(hd, quote=False)}</strong></p>'
            h += ''.join(para(c) for c in C)
        o.append((h, bool(N) or bool(p['say'])))
    return ''.join(x[0] for x in o) if any(x[1] for x in o) else ''
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); size = 0; nv = 0
    for f in sorted(glob.glob(SRC + '/*.json')):
        bi = int(os.path.basename(f)[:2]) - 1; R = {}; SE = {}; VC.clear(); VC.update(json.load(open(os.path.join(os.path.dirname(OUT.rstrip('/')), '..', 'bsb', f'{bi}.json')))); A0 = json.load(open(f)); CUR[0] = A0[0]['title'].rsplit(' ', 1)[0].replace('Song of Solomon', SONG)
        for x in A0:
            a = x['associations']['passage'][0]; c, v = int(a['start_ref'][2:5]), int(a['start_ref'][5:8]); v2 = int(a['end_ref'][5:8]) if a['end_ref'][2:5] == a['start_ref'][2:5] else v
            S, G, P = verse(x)
            for r, t, ps in S:
                if not t: continue
                k = (c, t); s = SE.setdefault(k, dict(a=v, z=v2, p=ps, g=[])); s['a'] = min(s['a'], v); s['z'] = max(s['z'], v2)
            for r, t, ps in G:
                if S and S[-1][1] and ps:
                    g = SE[(c, S[-1][1])]['g']
                    if not any(q[0] == r for q in g): g.append((r, ps))
            h = body(P)
            if h: R.setdefault(str(c), []).append([v, v2, h, '']); nv += v2 - v + 1
        for (c, t), s in SE.items():
            h = ''.join(f'<p>{refs(out(p))}</p>' for p in s['p']) + ''.join(f'<p><strong>{LET(r)}</strong> ' + ' '.join(refs(out(p)) for p in ps) + '</p>' for r, ps in s['g'])
            if h: R.setdefault(str(c), []).append([s['a'], s['z'], h, t])
        for c in R: R[c].sort(key=lambda x: (x[0], 0 if x[3] else 1, -x[1]))
        b = gzip.compress(json.dumps(R, ensure_ascii=False, separators=(',', ':')).encode(), 9, mtime=0); open(f'{OUT}/{bi}.gz', 'wb').write(b); size += len(b)
    print('verses', nv, 'MB', round(size / 1e6, 2), dict(stat))
