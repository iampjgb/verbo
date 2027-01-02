"""Takes the lists for names in the text (other spellings, everyday words that are also names, verses the index lacks) and the names of the first chapter out of the live app.
Run after a change in app.js:  python3 next/tools/extract_reader.py"""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[2]; s = (R / 'app.js').read_text(encoding='utf-8')
get = lambda rx: re.search(rx, s).group(1)
also = {x[:x.index(' ')]: x[x.index(' ') + 1:].split(',') for x in get(r"const BLN = \{\}; '([^']*)'").split(';')}
stop = {n: 1 for n in get(r"const NM_STOP = \{\}; '([^']*)'").split(',')}
own = {k: re.findall(r"'([^']*)'", v) for k, v in re.findall(r"(\w+): \[([^\]]*)\]", get(r'NM_STOP3 = \{(.*?)\};'))}
tl = {n: 1 for n in get(r"NM_STOPT = \{\}; '([^']*)'").split(',')}; assert 'NM_STOPT.Laban = NM_STOPT.Silo = 2' in s; tl.update(Laban=2, Silo=2)
add = {k: {v: t.strip() for v, t in re.findall(r"(\d+): '([^']*)'", x)} for k, x in re.findall(r"'([\d.]+)': \{([^}]*)\}", get(r'const BLX = \{(.*?)\};\n'))}
facts = json.JSONDecoder().raw_decode(s[s.index('"facts":{') + 8:])[0]; now = dict(re.findall(r"(\w+): '(\w+)'", get(r'const ENT_NOW = \{(.*?)\}')))
alias = {'Jesus Christ': ['Jesus Christ', 'Jesus', 'Christ'], 'Holy Spirit': ['Holy Spirit', 'Holy Ghost']}
well = {n: now[i] for i, f in facts.items() if f['name'] != 'God' for n in alias.get(f['name'], [f['name']])}
ot = re.findall(r"'([^']*)'", get(r'const OTPB = \[(.*?)\]'))
out = {'also': also, 'stop': stop, 'own': own, 'tl': tl, 'add': add, 'well': well, 'ot': ot}
(R / 'next/src/read/extras.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
print({k: len(v) for k, v in out.items()}, own, add, well)
