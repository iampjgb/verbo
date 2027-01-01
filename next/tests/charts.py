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
AXE = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
# every fault is gathered, so one run shows all of them
BAD = []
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

    AT = lambda g, h: (g.evaluate("h => { location.hash = '#library/' + h; dispatchEvent(new PopStateEvent('popstate')) }", h), g.wait_for_timeout(250))
    dr = lambda g: g.locator('dialog[open]').last
    def shut(g): g.keyboard.press('Escape'); g.locator('dialog').first.wait_for(state='detached')
    HEAD = lambda g: g.locator('h1').first.inner_text()
    if part('pages'): # --- the pages themselves, as a person uses them
        c, g = trial(b, '#library', timezone_id='Asia/Manila'); B = lambda n, **k: g.get_by_role('button', name=n, **k); PL = lambda: json.loads(g.evaluate("localStorage.getItem('vnext-place')"))
        # parallel stories: from the list to an event, a moment, the reader and back to the same moment
        AT(g, 'charts'); B(re.compile('^Parallel stories')).click(); B('Read Matthew 1:18', exact=True).wait_for(); g.get_by_label('Search events, places or John 6').fill('john 6'); g.get_by_text(re.compile('events match “john 6”')).wait_for(); B('Clear', exact=True).count(); B(re.compile('Feed', re.I)).first.click(); g.locator('.hvv.on').first.wait_for()
        AT(g, 'charts/event/18'); g.locator('.hvp').nth(3).wait_for(); assert [x.inner_text() for x in g.locator('.hvg').all()] == ['Matthew', 'Mark', 'Luke', 'John'] and g.get_by_text('Moment 1 of 9').count(); B('Next moment').click(); g.get_by_text('Sent as a witness').wait_for(); assert g.locator('.hvp.no').count() == 3 and g.locator('.hvp.no .hvn').first.inner_text() == 'Not in Matthew’s account' and B('Read John 1:7–8').count()
        assert all(g.evaluate("[...document.querySelectorAll('.hvp:not(.no)')].map(p => p.getBoundingClientRect().bottom <= innerHeight && p.offsetHeight > 60)")); B('Next moment').click(); g.wait_for_timeout(400); B('Mark, make bigger').click(); g.locator('.hvp.big').wait_for(); hs = g.evaluate("[...document.querySelectorAll('.hvp')].map(p => p.offsetHeight)"); assert B('Mark, make smaller').get_attribute('aria-expanded') == 'true' and hs[1] > hs[0], hs; B('Mark, make smaller').click(); g.wait_for_timeout(500)
        B('Read Matthew 3:3').click(); g.wait_for_timeout(600); assert PL() == dict(b=39, c=3, v=3); g.go_back(); g.get_by_text('A voice in the wilderness').first.wait_for(); assert g.get_by_text('Moment 3 of 9').count(), 'back at the same moment'
        # one account scrolled by hand takes the others along, and not when that is off
        B('Previous moment').click(); B('Previous moment').click(); g.wait_for_timeout(1000); g.locator('.hvs').nth(2).hover(); [(g.mouse.wheel(0, 90), g.wait_for_timeout(120)) for _ in range(9)]; g.wait_for_timeout(700); s = g.locator('small', has_text='Moment ').inner_text(); assert s != 'Moment 1 of 9', s
        B('Move the accounts together').click(); g.get_by_text('Each account scrolls by itself').wait_for(); assert g.evaluate("localStorage.getItem('vnext-harmlink')") == '0'; [(g.mouse.wheel(0, 200), g.wait_for_timeout(120)) for _ in range(6)]; g.wait_for_timeout(600); assert g.locator('small', has_text='Moment ').inner_text() == s; B('Move the accounts together').click(); assert g.evaluate("localStorage.getItem('vnext-harmlink')") is None
        AT(g, 'charts/event/o0'); g.get_by_text('Matched automatically · 1 of 9').wait_for(); assert [x.inner_text() for x in g.locator('.hvg').all()] == ['Exodus', 'Deuteronomy']; AT(g, 'charts/event/18/41/3/7'); g.reload(); g.get_by_text('Crowds come to be baptized').wait_for(); AT(g, 'charts/event/999'); g.get_by_text('There is no such event.').wait_for()
        # money and measures: the sum follows, the currency and a wage are kept, a coin and its verses
        AT(g, 'charts/money'); g.get_by_text('₱718', exact=True).first.wait_for(); g.get_by_label('Amount').fill('30'); g.get_by_text('30 days’ wages').wait_for(); g.get_by_label('Coin or weight').select_option('talent'); g.get_by_text(re.compile('years of wages')).first.wait_for(); B('Currency: Philippine peso, change').click(); dr(g).get_by_role('button', name=re.compile('^USD')).click(); g.get_by_label('Your own daily wage in USD').fill('100'); shut(g); B('Currency: US dollar, change').wait_for(); assert json.loads(g.evaluate("localStorage.getItem('vnext-money')")) == dict(cur='USD', w=dict(USD=100)); g.get_by_text(re.compile('your figure')).wait_for()
        B(re.compile('^Denarius')).click(); g.get_by_text('In the Bible, 15 verses').wait_for(); assert HEAD(g) == 'Denarius' and g.get_by_text('$100', exact=True).count(); g.get_by_text('But when that servant went out').wait_for(); B('Show 5 more verses').click(); B(re.compile('^Show 4 more cross')).first.click(); B('Matthew 18:28', exact=True).first.click(); dr(g).locator('h2', has_text='Matthew 18:28').wait_for(); shut(g); g.go_back(); B('Length', exact=True).click(); g.get_by_text('45.7 cm', exact=True).first.wait_for(); B('Units: Metric, change').click(); g.get_by_text('18 in', exact=True).first.wait_for(); assert g.evaluate("localStorage.getItem('vnext-units')") == '"im"'
        # the calendar: a day, another month, a feast, its verse, the file for a calendar, a note
        g.clock.set_fixed_time('2026-12-30T05:00:00Z'); AT(g, 'hcal'); g.get_by_text('Tevet 5787').wait_for(); d = B(re.compile('^10 Tevet, Sunday 20 December 2026|^10 Tevet, Sunday, 20 December 2026')); d.click(); assert d.get_attribute('aria-pressed') == 'true' and B(re.compile('Babylon begins the siege')).count() and not B(re.compile('The mountain tops')).count(); B('Whole month').click(); B(re.compile('The mountain tops')).click(); dr(g).locator('h2', has_text='Genesis 8:5').wait_for(); shut(g); B('Next month').click(); g.get_by_text('Shevat 5787').wait_for(); B('Today', exact=True).click(); g.get_by_text('Tevet 5787').wait_for(); B('Year', exact=True).click(); B(re.compile('^1 ?Nisan')).click(); g.get_by_text('Nisan 5786', exact=True).wait_for()
        B('Feasts', exact=True).click(); B(re.compile('^Passover')).click(); assert HEAD(g) == 'Passover'; g.get_by_text('Next: at sunset on Wednesday').wait_for(); g.get_by_text('The Passover to the LORD begins at').wait_for()
        with g.expect_download() as f: B('Remind me').click()
        x = Path(f.value.path()).read_text(); assert f.value.suggested_filename == 'verbo-pass.ics' and x.count('BEGIN:VEVENT') == 5 and 'DTSTART;VALUE=DATE:20270421' in x, x[:400]; B('Write a note').click(); g.wait_for_selector('.ned'); assert g.get_by_label('Title', exact=True).input_value() == 'Passover'; g.locator('.ned').click(); g.keyboard.type('Lamb'); g.get_by_text('Saved', exact=True).wait_for(); g.go_back(); g.get_by_text('Next: at sunset on Wednesday').wait_for(); AT(g, 'hcal/moon'); g.get_by_text('Coming dates').wait_for(); assert not B('Remind me').count(); AT(g, 'hcal/nothing'); g.get_by_text('There is no such feast here.').wait_for()
        # trivia: the question of the day keeps its answer, also after a reload; a round to its end; the score, cleared and brought back
        AT(g, 'trivia'); q = next(x for x in J('trivia')['q'] if x[1] == 'How many fish were in the net after Jesus rose?'); g.get_by_text(q[1]).wait_for(); assert g.get_by_text(J('trivia')['src'], exact=False).count(), 'the credit'; B('Answer it').click(); B('70', exact=True).click(); g.get_by_text('So Simon Peter went aboard').wait_for(); assert g.get_by_role('status').filter(has_text='Not quite. The answer is 153.').count(); B(re.compile('^153')).click(force=True); g.reload(); B(re.compile('^70 ?Your answer')).wait_for(); B(re.compile('^153 ?The answer')).wait_for(); S = lambda: json.loads(g.evaluate("localStorage.getItem('vnext-triv')")); assert S()['n'] == 1 and S()['r'] == 0 and S()['d']['a'] == '70', S(); B('Done').click(); B('See the answer again').wait_for()
        B(re.compile('^Places')).click(); QS = {x[1]: x for x in J('trivia')['q']}
        for k in range(10):
            g.get_by_text(f'Question {k + 1} of 10').wait_for(); x = QS[g.locator('h2').first.inner_text()]; assert x[0] == 'L'; B(x[2] if k != 3 else x[3], exact=True).click(); bad = x if k == 3 else locals().get('bad'); n = B('Next' if k < 9 else 'See how you did', exact=True); n.wait_for(); g.wait_for_timeout(90); assert n.evaluate('e => e === document.activeElement'); n.click()
        g.get_by_text('9 of 10').wait_for(); B(re.compile('^' + re.escape(bad[1]))).click(); dr(g).locator('h2').first.wait_for(); shut(g); B('Play again').click(); g.get_by_text('Question 1 of 10').wait_for(); g.go_back(); B('My score', exact=True).click(); g.get_by_text('9 of 11', exact=True).wait_for(); g.get_by_text('2 questions').wait_for(); was = S(); B('Clear my score').click(); g.get_by_text('You have not played yet.').wait_for(); B('Undo', exact=True).click(); g.get_by_text('9 of 11', exact=True).wait_for(); assert S() == was
        B('Play', exact=True).click(); g.get_by_label('Choose a book').select_option('0'); g.get_by_text('Question 1 of 10').wait_for(); assert HEAD(g) == 'Genesis'; g.reload(); B('Mixed round').wait_for() if B('Mixed round').count() else g.get_by_text('Mixed round').wait_for()
        assert all(k.startswith('vnext-') for k in g.evaluate('Object.keys(localStorage)')); c.close()
        # a file that can't load says so, and Try again brings it
        for path, h in (('harmony.json', 'charts/parallel'), ('money.json', 'charts/money'), ('trivia.json', 'trivia'), ('harmony-moments.json', 'charts/event/18'), ('bsb/39.json', 'charts/event/18')):
            c, g = ctx(b); g.route('**/data/' + path, lambda r: r.abort()); g.goto(NEXT + '#library/' + h); g.get_by_text(re.compile('couldn’t be loaded')).first.wait_for(); g.unroute('**/data/' + path); g.get_by_role('button', name='Try again').click(); g.get_by_text(re.compile('couldn’t be loaded')).wait_for(state='detached'); g.locator('.hvv, li, section').first.wait_for(); c.close()
        print('ok pages')

    if part('look'): # --- nothing too small (seven days in a row are 40 px wide on the narrowest phone with large text), nothing wider than the screen, and axe finds nothing, in two themes, with large text and in Tagalog
        PG = [('charts', None), ('charts/parallel', None), ('charts/parallel/ot', 'The Law'), ('charts/event/18', None), ('charts/event/o0', None), ('charts/money/c', None), ('charts/money/w', None), ('charts/money/v', None), ('charts/money/w:shekel', None), ('charts/money/l:cubit', None), ('hcal', None), ('hcal', 'Feasts'), ('hcal', 'Year'), ('hcal/tab', None), ('hcal/fast', None), ('trivia', None), ('trivia', 'Facts'), ('trivia', 'My score'), ('trivia/day', None)]
        for th, ts, ver, vp in (('eink', 1, 'BSB', (390, 844)), ('dark', 1, 'ASD', (390, 844)), ('eink', 1.5, 'BSB', (360, 740)), ('dark', 1, 'KJV', (1366, 1024))):
            c, g = trial(b, prefs=dict(theme=th, ts=ts, ver=ver), viewport=dict(width=vp[0], height=vp[1])); g.evaluate("localStorage.setItem('vnext-triv', JSON.stringify({ n: 23, r: 17, s: { P: [8, 6] }, miss: ['0.11.26.24'], seen: [], d: null }))")
            for h, tap in PG:
                AT(g, h)
                if tap and tap != 'The Law': g.get_by_role('button', name=tap, exact=True).click()
                g.wait_for_timeout(700); assert not g.get_by_text('Loading…').count(), (h, tap)
                bad = g.evaluate("""() => { const o = [], m = document.querySelector('main'); if (m.scrollWidth > m.clientWidth + 1) o.push('wide');
                  for (const e of m.querySelectorAll('*')) { const r = e.getBoundingClientRect(), s = getComputedStyle(e); if (!r.width || s.position === 'absolute' && s.clip !== 'auto') continue; const own = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (own && parseFloat(s.fontSize) < 10.9 && e.tagName !== 'SUP') o.push('small ' + s.fontSize + ' ' + e.textContent.slice(0, 30)); if (own && s.textTransform === 'uppercase') o.push('capitals');
                    const tapOf = e => { const r = e.getBoundingClientRect(), a = getComputedStyle(e, '::after'), on = a.content !== 'none' && a.position === 'absolute'; return [Math.max(r.width, on ? parseFloat(a.width) || 0 : 0), Math.max(r.height, on ? parseFloat(a.height) || 0 : 0)] }; const [w, h] = tapOf(e); if (/^(BUTTON|INPUT|SELECT)$/.test(e.tagName) && !e.matches('.inline') && s.display !== 'inline' && (h < 43.5 || w < (e.closest('[class*="repeat(7"]') ? 40 : 43))) o.push(e.tagName + ' ' + Math.round(w) + 'x' + Math.round(h) + ' ' + (e.getAttribute('aria-label') || e.textContent).slice(0, 30));
                    let q = e.parentElement; while (q && !/auto|scroll/.test(getComputedStyle(q).overflowX)) q = q.parentElement; // in a row that scrolls sideways a part may wait at the side
                    if (r.right > innerWidth + 1 && !q) o.push('out ' + e.tagName + ' ' + e.textContent.slice(0, 30)); } return [...new Set(o)].slice(0, 6) }""")
                if bad: BAD.append((th, ts, vp, h, tap, bad))
                g.evaluate(AXE + ';0'); v = g.evaluate("async () => (await axe.run(document, { resultTypes: ['violations'] })).violations.map(x => [x.id, x.nodes.slice(0, 2).map(n => n.html.slice(0, 160))])"); BAD.append((th, ts, vp, h, tap, v)) if v else None
            c.close(); print('look', th, ts, ver, vp)
        assert not BAD, '\n'.join(str(x)[:900] for x in BAD); print('ok look')
    b.close()
errs = [e for e in page_errors if not noise(e)]; assert not errs, errs[:3]
print('all good')
