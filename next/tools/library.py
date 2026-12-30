"""Takes the Library's own lists (titles, covers, commentaries, classics, short names of Bible books) out of the live app, so both show the same.
Run after a change in app.js:  python3 next/tools/library.py"""
import json, re, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
src = (ROOT / 'app.js').read_text(encoding='utf-8')
def const(name):  # the text of a top level "const NAME = ...;"
    i = src.index(f'\nconst {name} = ') + 1
    return src[i:src.index('\n', i)] if ';' == src[i:src.index('\n', i)].rstrip()[-1] else src[i:re.compile(r'\n[\]}];?', re.M).search(src, i).end()]
js = '\n'.join(const(n) for n in ('CM_R', 'COMMS', 'CM_G', 'LIB', 'COV', 'PRELOAD', 'ABBR', 'ABBR2', 'REF_OLD', 'BK_ORIG', 'LEX_N', 'PL_NOT', 'SRCS'))
js += '''
const pick = n => { const x = SRCS.find(s => s[0].startsWith(n)); if (!x) throw new Error(n); return [x[0], x[1], x[2], x[4] || '']; };
const src = { otn: 'Open Translator', mhc: 'Matthew Henry', mh: 'Matthew Henry', jfb: 'Jamieson', cla: 'Jamieson', bar: 'Jamieson', cal: 'Calvin', kd: 'Calvin', cat: 'Catena', sco: 'Scofield', tdv: 'Spurgeon', strongs: 'Strong', easton: 'Easton', tynd: 'Tyndale Open Bible', smith: 'Smith', intros: 'Tyndale Open Study', nave: 'Nave', step: 'STEPBible', theo: 'Theographic',
  bsb: 'Berean Standard', kjv: 'King James', web: 'World English', adb: 'Ang Dating', asd: 'Biblica\\u00AE Open Ang Salita', ceb: 'Biblica\\u00AE Open Ang Pulong', ilo: 'Ti Biblia', hil: 'Biblica\\u00AE Libre',
  'pre-pilgrims-progress': 'The Pilgrim', 'pre-confessions': 'The Confessions', 'pre-morning-and-evening': 'Morning and Evening', 'pre-antiquities': 'Antiquities', 'pre-wars': 'Wars of the Jews' };
process.stdout.write(JSON.stringify({ lib: LIB.map(({ init, ...x }) => ({ ...x, init })), cov: COV, comms: COMMS, commGroups: CM_G, pre: PRELOAD, orig: BK_ORIG, lexN: LEX_N, plNot: PL_NOT, abbr: ABBR, abbr2: ABBR2, old: REF_OLD, src: Object.fromEntries(Object.entries(src).map(([k, v]) => [k, pick(v)])) }));
'''
out = json.loads(subprocess.run(['node', '-'], input=js, capture_output=True, text=True, check=True).stdout)
(ROOT / 'next/src/library/gen.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
print({k: len(v) for k, v in out.items()})
