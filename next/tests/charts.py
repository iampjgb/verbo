"""Study charts, money and measures, the Hebrew calendar and trivia, beside the real live app: the same lists, dates, figures and words, and the pages themselves.  VERBO_TEST_ENGINE=webkit for Safari's engine.
Give a name to run one part:  python3 next/tests/charts.py calendar | money | parallel | trivia | pages | look.   SEED= repeats the same samples"""
import json, os, random, re, subprocess, sys, tempfile
from datetime import datetime, timedelta
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); ONLY = sys.argv[1] if len(sys.argv) > 1 else ''
seed = int(os.environ.get('SEED') or random.randrange(10 ** 6)); rnd = random.Random(seed); print('seed', seed)
J = lambda n: json.loads((R / f'data/{n}.json').read_text()); BK = [x[0] for x in json.loads((R / 'next/src/gen/app.json').read_text())['books']]
part = lambda k: not ONLY or ONLY == k

def lib():  # the workings on their own, so hundreds of days and searches can be compared
    tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix(); (tmp / 'all.ts').write_text(''.join(f"export * as {n} from '{S}/charts/{n}'\n" for n in ('cal', 'money', 'harmony', 'triv')))
    subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
    return (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')
def ctx(b, **k): c = b.new_context(**{'viewport': {'width': 390, 'height': 844}, 'service_workers': 'block', 'bypass_csp': True, 'accept_downloads': True, **k}); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e))); return c, g
def live(b, **k):
    c, g = ctx(b, **k); g.add_init_script("localStorage.setItem('verbo-welcomed','1')"); g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
    # what a page of the live app would show with this state: its own functions, asked directly
    g.evaluate("() => { window.ask = (fn, page, st) => { const a = __vbApp, was = {}, o = {}; for (const k in st) { was[k] = a.state[k]; a.state[k] = st[k]; } try { a[fn](k => k === page, o); } finally { Object.assign(a.state, was); } return JSON.parse(JSON.stringify(o)); } }"); return c, g
def trial(b, hash='', prefs=None, place=None, **k): c, g = ctx(b, **k); g.add_init_script(f"if(!localStorage.getItem('vnext-place')){{localStorage.setItem('vnext-prefs','{json.dumps(prefs or {})}');localStorage.setItem('vnext-place','{json.dumps(place or dict(b=42, c=3, v=16))}')}}"); g.goto(NEXT + hash); return c, g
def eq(a, z, what): assert a == z, (what, 'live', a, 'trial', z)
def pickd(o, *ks): return [o.get(k) for k in ks]

with sync_playwright() as pw:
    b = launch(pw)
    if part('calendar'): # --- every view of the calendar on hundreds of days between 1900 and 2150, in two time zones
        LIB = lib(); n = 0
        for tz in ('Asia/Manila', 'America/Los_Angeles'):
            c, L = live(b, timezone_id=tz); c2, M = trial(b, timezone_id=tz); M.evaluate(LIB + ';window.S = S'); FE = M.evaluate("[S.cal.FEASTS.map(f => f.id), S.cal.ROUNDS.map(f => f.id)]")
            days = [datetime(1900, 1, 1) + timedelta(days=rnd.randrange(91000)) for _ in range(150)] + [datetime(y, m, d) for y, m, d in ((2024, 2, 29), (2024, 10, 2), (2024, 10, 3), (2026, 12, 30), (2027, 1, 1), (2027, 4, 21), (2027, 4, 22), (2027, 10, 1), (2027, 10, 2), (2022, 9, 25), (2022, 9, 26), (1900, 1, 1))]
            for d in days:
                at = d + timedelta(minutes=rnd.choice([1, 700, 1438])); L.clock.set_fixed_time(at.strftime('%Y-%m-%dT%H:%M:00') + ('+08:00' if tz == 'Asia/Manila' else L.evaluate("s => { const o = new Intl.DateTimeFormat('en', { timeZoneName: 'longOffset' }).formatToParts(new Date(s)).find(x => x.type === 'timeZoneName').value.slice(3); return o || '+00:00' }", at.strftime('%Y-%m-%dT%H:%M:00') + 'Z')[:6]))
                td = L.evaluate("(() => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 })()"); k = td + rnd.randrange(-900, 900); sel = rnd.choice([None, rnd.randint(1, 29)])
                l = L.evaluate("s => ask('hcVals', 'hcal', { hc: s })", dict(v='m', k=k, d=sel)); t = M.evaluate("([k, s, t]) => S.cal.month(k, s, t)", [k, sel, td]); n += 1
                eq(pickd(l, 'hcT', 'hcS', 'hcS2', 'hcTd', 'hcLh', 'hcNo', 'hcNote'), [t['t'], t['s'], t['s2'], t['away'], t['head'], t['none'], t['note']], (tz, str(d), k))
                eq([[x['n'], str(x['g']), ' fe' in x['c'], ' ev' in x['c'], ' now' in x['c'], x['st'], x['a']] for x in l['hcDs']], [[x['n'], x['g'], x['feast'], x['event'], x['now'], f"grid-column:{x['col']}" if x['col'] else '', x['label']] for x in t['days']], (tz, str(d), k))
                CARD = lambda x: [x['t'], x['s'], x['w'], x['i']]; eq([CARD(x) for x in l['hcFe']], [CARD(x) for x in t['feasts']], (str(d), k)); eq([[x['d'], x['t'], x['r']] for x in l['hcEv']], [[x['d'], x['t'], x['s']] for x in t['events']], (str(d), k, sel))
                l = L.evaluate("ask('hcVals', 'hcal', { hc: { v: 'f' } })"); t = M.evaluate("t => S.cal.feasts(t)", td); eq([[CARD(x) for x in l[a]] for a in ('hcN', 'hcL', 'hcO')] + [[[x['t'], x['s']] for x in l['hcT2']], l['hcNote']], [[CARD(t['next'])], [CARD(x) for x in t['law']], [CARD(x) for x in t['other']], [[x['t'], x['s']] for x in t['rounds']], t['note']], str(d))
                y = rnd.choice([None, rnd.randint(5600, 5950)]); l = L.evaluate("y => ask('hcVals', 'hcal', { hc: { v: 'y', y } })", y); t = M.evaluate("([y, t]) => S.cal.year(y ?? S.cal.yearNow(t), t)", [y, td])
                eq(pickd(l, 'hcYt', 'hcYs', 'hcNote') + [[[' on' in x['c'], str(x['n']), x['t'], x['s'], x['f']] for x in l['hcMs']]], [t['t'], t['s'], t['note'], [[x['now'], x['n'], x['t'], x['s'], x['f']] for x in t['months']]], (str(d), y))
                for f in rnd.sample(FE[0], 3) + rnd.sample(FE[1], 2):
                    l = L.evaluate("f => ask('hcVals', 'hcalF', { hcF: f })", f); t = M.evaluate("([f, t]) => S.cal.page(f, t)", [f, td])
                    eq(pickd(l, 'hfT', 'hfA', 'hfR', 'hfX', 'hfW', 'hfY') + [[[g['h'], [x['r'] for x in g['l']]] for g in l['hfG']], l['hfDs'], l['hfRm']], [t['t'], t['a'], t['r'], t['x'], t['w'], t['years'], [[g['h'], g['l']] for g in t['groups']], t['dates'], bool(t['feast'])], (str(d), f))
                    if t['feast']: eq(L.evaluate("([f, w]) => __vbApp.hcIcs(f, w)", [t['feast'], t['whens']]), M.evaluate("([f, w, n]) => S.cal.ics(f, w, new Date(n))", [t['feast'], t['whens'], L.evaluate('Date.now()')]), f)
            c.close(); c2.close()
        print('ok', n, 'days: the month, a day, the feasts, the year, five pages of feasts and the calendar files are the same')

    if part('money'): # --- every coin, weight and measure in every currency and both systems, with every verse and its amounts
        c, L = live(b); c2, M = trial(b); M.evaluate(lib() + ';window.S = S'); MO, ME = J('money'), J('measure')
        M.evaluate("([a, b]) => { window.MO = a; window.ME = b }", [MO, ME]); L.evaluate("(async () => { for (const p of ['money', 'moneyT']) for (const k of ['c', 'l']) ask('mnVals', p, { mnK: k, mnT: k + ':x' }); })()"); L.wait_for_function("ask('mnVals', 'money', { mnK: 'c' }).mnOn && ask('mnVals', 'money', { mnK: 'l' }).mnOn"); n = 0
        owns = [None] + [dict(cur=x[0]) for x in MO['cur']] + [dict(cur='PHP', w=dict(PHP=500.5)), dict(cur='JPY', w=dict(JPY=12000, PHP=3)), dict(cur='XXX')]
        for own in owns:
            L.evaluate("o => o ? localStorage.setItem('verbo-money', JSON.stringify(o)) : localStorage.removeItem('verbo-money')", own)
            for k in 'cw':
                for u in [None] + [x[0] for x in MO[k]]:
                    for a in ['1', '0', '', '2,500', '0.5', '30', '1e'] + [str(rnd.choice([rnd.randint(1, 60), rnd.randint(60, 9999), round(rnd.random() * 900, 2), 10 ** rnd.randint(5, 10)])) for _ in range(2)]:
                        m = rnd.choice('SG'); l = L.evaluate("s => ask('mnVals', 'money', s)", dict(mnK=k, mnU=u, mnAmt=a, mnMt=m)); t = M.evaluate("([o, k, u, a, m]) => ({ ...S.money.moneySum(MO, o, k, u, a, m), foot: S.money.moneyFoot(MO, o), cur: S.money.currency(MO, o) })", [own, k, u, a, m]); n += 1
                        eq(pickd(l, 'mnBig', 'mnSub', 'mnG', 'mnLh', 'mnFoot', 'mnCur', 'mnCurA') + [[[x['k'], x['n'], x['sel']] for x in l['mnUs']], [[x['n'], x['d'], x['v']] for x in l['mnRows']]], [t['big'], t['sub'], t['gram'], t['head'], t['foot'], t['cur']['k'], t['cur']['n'], [[*x, x[0] == t['unit']] for x in t['units']], [[x['n'], x['d'], x['v']] for x in t['rows']]], (own, k, u, a, m))
                for x in MO[k]:
                    i = f'{k}:{x[0]}'; l = L.evaluate("s => ask('mnVals', 'moneyT', s)", dict(mnT=i, mnLim=999)); t = M.evaluate("([o, i]) => S.money.moneyTerm(MO, o, i)", [own, i]); n += 1
                    eq(pickd(l, 'mtN', 'mtV', 'mtD', 'mtOl', 'mtO', 'mtB', 'mtK', 'mtF', 'mtT', 'mtH') + [[[v['r'], [a['t'] for a in v['a']]] for v in l['mtVs']]], [t[q] for q in ('n', 'v', 'd', 'lang', 'word', 'bsb', 'kjv', 'from', 'note', 'head')] + [[[v['ref'], v['a']] for v in t['verses']]], (own, i))
        for im in (False, True):
            L.evaluate("i => localStorage.setItem('verbo-units', JSON.stringify(i ? 'im' : 'm'))", im)
            for k in 'lv':
                for u in [None] + [x[0] for x in ME[k]]:
                    for a in ['1', '0', '', '2', '300', '0.5', '7.25', '1,000'] + [str(rnd.choice([rnd.randint(1, 60), rnd.randint(60, 99999), round(rnd.random() * 90, 2)])) for _ in range(6)]:
                        l = L.evaluate("s => ask('mnVals', 'money', s)", dict(mnK=k, mnU=u, mnAmt=a)); t = M.evaluate("([k, u, a, im]) => ({ ...S.money.measureSum(ME, k, u, a, im), foot: S.money.measureFoot(k) })", [k, u, a, im]); n += 1
                        eq(pickd(l, 'mnBig', 'mnSub', 'mnLh', 'mnFoot') + [[[x['k'], x['n'], x['sel']] for x in l['mnUs']], [[x['n'], x['d'], x['v']] for x in l['mnRows']], [[x['t'], x['r'], x['d'], x['v']] for x in l['mnEx']]], [t['big'], t['sub'], t['head'], t['foot'], [[*x, x[0] == t['unit']] for x in t['units']], [[x['n'], x['d'], x['v']] for x in t['rows']], [[x['t'], x['r'], x['d'], x['v']] for x in t['seen']]], (im, k, u, a))
                for x in ME[k]:
                    i = f'{k}:{x[0]}'; l = L.evaluate("s => ask('mnVals', 'moneyT', s)", dict(mnT=i, mnLim=999)); t = M.evaluate("([i, im]) => S.money.measureTerm(ME, i, im)", [i, im]); n += 1
                    eq(pickd(l, 'mtN', 'mtV', 'mtD', 'mtOl', 'mtO', 'mtB', 'mtK', 'mtF', 'mtT', 'mtH') + [[[v['r'], [a['t'] for a in v['a']]] for v in l['mtVs']]], [t[q] for q in ('n', 'v', 'd', 'lang', 'word', 'bsb', 'kjv', 'from', 'note', 'head')] + [[[v['ref'], v['a']] for v in t['verses']]], (im, i))
        # the cross-references under a verse
        WV = "ask('mnVals', 'moneyT', { mnT: 'c:denarius', mnLim: 999, mnX: Object.fromEntries((" + json.dumps(MO['v']['c:denarius']) + ").map(v => [v[0] + v[1], 1])) }).mtVs.map(v => [v.r, v.x.map(x => x.r)])"; L.evaluate(WV); L.wait_for_timeout(2500)
        want = [[f"{BK[v[0]]} {v[1]}", [x['t'] for x in M.evaluate("([x, c]) => S.money.seeAlso(x, c)", [J(f'xref/{v[0]}'), v[1]])]] for v in MO['v']['c:denarius']]; eq(L.evaluate(WV), want, 'cross-references'); assert sum(len(x[1]) for x in want) > 30
        c.close(); c2.close(); print('ok', n, 'sums and pages of money and measures are the same')

    if part('parallel'): # --- both lists with every filter and with searches; every event and every moment of it
        c, L = live(b); c2, M = trial(b); M.evaluate(lib() + ';window.S = S'); H, MM, OT, VM = J('harmony'), J('harmony-moments'), J('ot-parallels'), J('conc/vmap'); M.evaluate("([a, b, c, d]) => Object.assign(window, { H: a, MM: b, OT: c, VM: d })", [H, MM, OT, VM])
        L.evaluate("__vbApp.setState({ tab: 'library', stack: ['harmony'], harmT: 'go', harmF: 'tl', harmQ: '' })"); L.wait_for_function("(__vbApp.renderVals().hmSecs || []).length > 3"); L.evaluate("__vbApp.setState({ harmT: 'ot' })"); L.wait_for_function("(__vbApp.renderVals().hmOt || []).length > 1"); L.evaluate("fetch('data/conc/vmap.json')")
        RV = "s => { const a = __vbApp, was = {}; for (const k in s) { was[k] = a.state[k]; a.state[k] = s[k]; } let o; try { o = a.renderVals(); } finally { Object.assign(a.state, was); } return JSON.parse(JSON.stringify({ chips: o.hmChips, secs: s.harmT === 'ot' ? o.hmOt : o.hmSecs, count: o.hmCount, none: o.hmNone })); }"
        words = [w for e in H for w in re.findall(r"[A-Za-z']+", e['n'])]; ow = [w for e in OT for w in re.findall(r"[A-Za-z']+", e['n'] + ' ' + e['g'])]; n = 0
        refs = lambda bs: [f'{x} {rnd.randint(1, z)}' + (f':{rnd.randint(1, 40)}' if rnd.random() < .5 else '') for x, z in rnd.choices(bs, k=14)]
        for q in ['', 'jn 6', 'John 6', 'mt 5:3', 'galilee', 'parable', 'luke 15:11', 'zzz', 'john', '  Baptism ', 'nazareth joseph'] + rnd.sample(words, 14) + refs([('Matthew', 28), ('Mark', 16), ('Luke', 24), ('John', 21)]):
            for f in ('tl', 'two', 'four', 'miracle', 'parable', 'teaching', 'encounter', 'journey') if not q else [rnd.choice(['tl', 'tl', 'two', 'four', 'miracle', 'teaching'])]:
                l = L.evaluate(RV, dict(harmT='go', harmF=f, harmQ=q)); t = M.evaluate("([f, q]) => S.harmony.gospels(H, f, q, VM)", [f, q]); n += 1
                eq([[x['name'] for x in l['chips']], l['count'] or '', l['none'], [[s['h'], s['sub'], [[r['name'], [x.get('t') and [x['t'], x['a']] for x in r['cells']]] for r in s['rows']]] for s in l['secs']]], [[x[1] for x in t['chips']], t['count'], t['none'], [[s['h'], s['sub'], [[r['name'], [x and [x['t'], x['label']] for x in r['cells']]] for r in s['rows']]] for s in t['secs']]], (f, q))
        for q in ['', '2 Kings 20', '2 kgs 20', 'isaiah', 'david', 'zzz', 'the law'] + rnd.sample(ow, 14) + refs([('2 Samuel', 24), ('1 Chronicles', 29), ('2 Kings', 25), ('Deuteronomy', 34), ('Psalms', 150)]):
            l = L.evaluate(RV, dict(harmT='ot', harmQ=q)); t = M.evaluate("q => S.harmony.oldStories(OT, q, VM)", q); n += 1
            eq([l['count'] or '', l['none'], [[s['h'], s['sub'], [[r['name'], [[x['b'], x['t'], x['a']] for x in r['cells']]] for r in s['rows']]] for s in l['secs']]], [t['count'], t['none'], [[s['h'], s['sub'], [[r['name'], [[x['s'], x['t'], x['label']] for x in r['cells']]] for r in s['rows']]] for s in t['secs']]], q)
        L.evaluate("__vbApp.hvOpen(18)"); L.wait_for_function("(__vbApp.hvModel(18) || {}).full")
        for i in list(range(len(H))) + [f'o{k}' for k in range(len(OT))]:
            l = L.evaluate("i => { const a = __vbApp; a._hvMo = null; const x = a.hvModel(i); return JSON.parse(JSON.stringify(x)) }", i); t = M.evaluate("i => S.harmony.model(i, H, MM, OT)", str(i)); n += 1
            eq([l['n'], bool(l['chk']), l['ms'], l['acc']], [t['n'], t['checked'], t['ms'], t['acc']], i)
            for a in l['acc']: # opened at a verse: the moment it lands on
                q = rnd.choice(a['r']); v = [a['b'], q[0], rnd.randint(q[1], max(q[1], q[3] if q[2] == q[0] else q[1] + 5))]
                eq(L.evaluate("([i, v]) => { const a = __vbApp; a._hvMo = null; ask('hvVals', '', { harmE: i, harmM: null, harmAt: v }); return a._hvM }", [i, v]), M.evaluate("([i, b, c, v]) => { const X = S.harmony.model(i, H, MM, OT); return Math.min(S.harmony.momentAt(X, b, c, v), Math.max(0, X.ms.length - 1)) }", [str(i), *v]), (i, v))
        c.close(); c2.close(); print('ok', n, 'lists and events are the same')

    if part('trivia'): # --- the question of the day for years, the score after a hundred answers, and what a round picks
        c, L = live(b); c2, M = trial(b); M.evaluate(lib() + ';window.S = S'); T = J('trivia'); M.evaluate("t => { window.T = t }", T); L.evaluate("__vbApp.tvData()"); L.wait_for_function("__vbApp.tvData()"); days = [datetime(2026, 12, 19) + timedelta(days=k) for k in range(-40, 365)]
        ld = []
        for d in days[::3]: L.clock.set_fixed_time(d.strftime('%Y-%m-%dT12:00:00Z')); ld.append(L.evaluate("__vbApp.tvDay().i"))
        eq(ld, M.evaluate("ds => ds.map(d => S.triv.ofDay(T, new Date(d)))", [d.strftime('%Y-%m-%dT12:00:00Z') for d in days[::3]]), 'the question of the day'); assert len(set(ld)) > 100
        L.clock.set_fixed_time('2026-12-30T05:00:00Z'); M.clock.set_fixed_time('2026-12-30T05:00:00Z')
        for k in range(110):
            i = rnd.randrange(len(T['q'])); day = k in (20, 40); 
            if day: i = L.evaluate("__vbApp.tvDay().i")
            a = rnd.choice(T['q'][i][2:6]); o = L.evaluate("([i, d, a]) => { const x = __vbApp; x.tvStart([i], 't', d); if (x.state.tq.pick == null) x.tvAns(a); return x.state.tq.o }", [i, int(day), a]); L.wait_for_function("__vbApp.state.tq && __vbApp.state.tq.pick != null")
            z = M.evaluate("([i, d, a, o]) => { const g = S.triv.start(T, [i], 't', null, d ? S.triv.dayKey() : ''); if (g.pick === null) g.o = o; const z = S.triv.answer(T, g, a); return [z.pick, z.res, z.o] }", [i, day, a, o]); eq(L.evaluate("[__vbApp.state.tq.pick, __vbApp.state.tq.res, __vbApp.state.tq.o]"), z, (k, i, a))
        l = L.evaluate("JSON.parse(localStorage.getItem('verbo-triv'))"); t = M.evaluate("JSON.parse(localStorage.getItem('vnext-triv'))"); eq(l, t, 'the score'); assert l['n'] == 109 and l['d']['k'] == '2026-12-30', l['n']
        for w, f in (({'all': True}, lambda q: True), ({'s': 'K'}, lambda q: q[0] == 'K'), ({'b': 0}, lambda q: q[6] == 0), ({'miss': True}, lambda q: f"{q[6]}.{q[7]}.{q[8]}.{len(q[1])}" in l['miss'])):
            for _ in range(20):
                p = M.evaluate("w => S.triv.pick(T, w)", w); own = [i for i, q in enumerate(T['q']) if f(q)]; assert len(p) == min(10, len(own)) == len(set(p)) and set(p) <= set(own), (w, p)
                new = [i for i in own if f"{T['q'][i][6]}.{T['q'][i][7]}.{T['q'][i][8]}.{len(T['q'][i][1])}" not in l['seen']]
                if 'miss' not in w: assert len(set(p) & set(new)) == min(10, len(new)), 'questions not seen lately come first'
        for q in T['q']: # each question has four different answers
            assert len(set(q[2:6])) == 4, q
        o = M.evaluate("T.q.map(q => S.triv.answers(q))"); num = lambda x: re.fullmatch(r'[\d,]+', x); assert all(sorted(a) == sorted(q[2:6]) and (not all(map(num, a)) or [int(x.replace(',', '')) for x in a] == sorted(int(x.replace(',', '')) for x in a)) for a, q in zip(o, T['q']))
        eq(L.evaluate("ask('tvVals', 'triv', { tv: 'f' }).tvFs.map(x => [x.t, x.r])"), M.evaluate('S.triv.FACTS'), 'facts'); eq(L.evaluate("ask('tvVals', 'triv', { tv: 'p' }).tvSu.map(x => [x.t, x.s])"), M.evaluate('S.triv.SUBJECTS.map(x => x.slice(1))'), 'subjects')
        c.close(); c2.close(); print('ok trivia: the question of', len(ld), 'days, the score after 110 answers, what a round picks')
