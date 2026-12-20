#!/usr/bin/env python3
"""Build data/map/atlas.json: the Atlas of Bible maps.

Each map has a view, an era, the chapters it belongs to, numbered stops
(Bible places from data/fact.json), route lines, tinted areas and marks.
Routes, borders and areas are drawn by hand from the Bible text and are
approximate. Run from the v3 folder: python3 build/atlas.py
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FACT = json.load(open(os.path.join(ROOT, 'data', 'fact.json'), encoding='utf8'))
PL = FACT['pl']

BOOKS = ['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalms','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation']

def place(n):
    """'Name' or 'Name#index' -> (index, lat, lon)."""
    if '#' in n:
        i = int(n.split('#')[1])
    else:
        c = [i for i, x in enumerate(PL) if x[0] == n and x[5]]
        if not c:
            raise SystemExit('no place: ' + n)
        i = c[0]
    x = PL[i]
    return i, round(float(x[5]), 4), round(float(x[6]), 4)

def pt(p):
    if isinstance(p, str):
        _, la, lo = place(p)
        return [la, lo]
    return [round(p[0], 4), round(p[1], 4)]

def chs(spec):
    out = []
    for b, a, z in spec:
        out.append([BOOKS.index(b), a, z])
    return out

C = ['#C9D8B0', '#E7C9A6', '#D9B9C9', '#BFD3D6', '#E3D49E', '#CFC0DD', '#E8B8A8', '#B9CFE6', '#EAD9A0', '#D8C3A3', '#C7D6B8', '#E3C3B3']

TRIBES = [
 ('Asher', 0, [(33.35,35.08),(33.35,35.3),(33.0,35.3),(32.85,35.2),(32.78,35.05),(32.82,34.95),(33.0,35.08)], (33.08,35.17)),
 ('Naphtali', 1, [(33.35,35.3),(33.2,35.62),(32.88,35.62),(32.72,35.55),(32.72,35.4),(32.9,35.3)], (33.03,35.45)),
 ('Dan', 2, [(33.3,35.55),(33.3,35.75),(33.18,35.75),(33.17,35.62)], (33.27,35.66)),
 ('Zebulun', 3, [(32.85,35.2),(32.9,35.3),(32.72,35.4),(32.65,35.35),(32.68,35.15)], (32.76,35.27)),
 ('Issachar', 4, [(32.65,35.35),(32.72,35.4),(32.72,35.55),(32.45,35.58),(32.48,35.35)], (32.6,35.46)),
 ('Manasseh', 5, [(32.6,34.88),(32.78,35.05),(32.68,35.15),(32.65,35.35),(32.48,35.35),(32.45,35.58),(32.17,35.55),(32.17,34.85)], (32.36,35.15)),
 ('Ephraim', 6, [(32.17,34.85),(32.17,35.55),(31.95,35.5),(31.93,35.25),(31.98,35.05),(32.05,34.82)], (32.07,35.2)),
 ('Dan', 2, [(32.05,34.65),(32.05,34.82),(31.98,35.05),(31.78,35.05),(31.75,34.78),(31.85,34.6)], (31.9,34.86)),
 ('Benjamin', 7, [(31.98,35.05),(31.93,35.25),(31.95,35.5),(31.78,35.5),(31.76,35.15),(31.78,35.05)], (31.86,35.3)),
 ('Judah', 8, [(31.6,34.45),(31.85,34.6),(31.75,34.78),(31.78,35.05),(31.76,35.15),(31.78,35.5),(31.2,35.47),(31.0,35.1),(31.1,34.75),(31.35,34.95),(31.4,34.7)], (31.5,35.15)),
 ('Simeon', 9, [(31.3,34.45),(31.4,34.7),(31.35,34.95),(31.1,34.75),(31.05,34.45)], (31.22,34.66)),
 ('Reuben', 10, [(31.85,35.58),(31.85,35.95),(31.45,35.95),(31.45,35.6)], (31.65,35.78)),
 ('Gad', 11, [(32.45,35.55),(32.5,35.85),(31.85,35.95),(31.85,35.58)], (32.15,35.75)),
 ('Manasseh', 5, [(32.88,35.62),(33.17,35.62),(33.1,36.2),(32.6,36.35),(32.5,35.85),(32.62,35.55)], (32.85,35.98)),
]
NT_REG = [
 ('Galilee', 0, [(33.08,35.08),(33.12,35.6),(32.88,35.65),(32.7,35.55),(32.55,35.5),(32.55,35.2),(32.72,35.05)], (32.85,35.33)),
 ('Samaria', 1, [(32.55,34.9),(32.55,35.5),(32.2,35.55),(32.0,35.5),(32.0,34.95),(32.3,34.85)], (32.27,35.2)),
 ('Judea', 8, [(32.0,34.7),(32.0,35.5),(31.75,35.45),(31.3,35.4),(31.3,34.9),(31.6,34.55)], (31.58,35.05)),
 ('Idumea', 9, [(31.6,34.55),(31.3,34.9),(31.3,35.4),(31.0,35.35),(31.0,34.6),(31.25,34.4)], (31.13,34.95)),
 ('Perea', 11, [(32.45,35.55),(32.45,35.85),(31.95,35.85),(31.45,35.75),(31.45,35.57),(32.0,35.55)], (31.95,35.7)),
 ('Decapolis', 5, [(32.88,35.65),(32.85,36.2),(32.4,36.3),(32.2,35.9),(32.45,35.85),(32.55,35.55),(32.75,35.6)], (32.6,35.98)),
 ('Gaulanitis', 3, [(33.12,35.6),(33.25,35.85),(32.95,35.95),(32.88,35.65)], (33.05,35.78)),
]

def areas(rows, faint=False):
    return [{'n': n, 'c': C[ci], 'p': [list(p) for p in pts], 'l': list(l), **({'f': 1} if faint else {})} for n, ci, pts, l in rows]

def poly(n, ci, pts, l):
    return {'n': n, 'c': C[ci], 'p': [list(p) for p in pts], 'l': list(l)}

def stops(rows):
    out = []
    for r in rows:
        nm, ref = r[0], r[1]
        label = r[2] if len(r) > 2 else None
        if isinstance(nm, (list, tuple)):
            out.append({'n': label or '', 'g': [nm[0], nm[1]], 'r': ref})
            continue
        i, la, lo = place(nm)
        s = {'k': i, 'g': [la, lo], 'r': ref}
        if label:
            s['n'] = label
        out.append(s)
    return out

def line(kind, pts, name=None):
    d = {'k': kind, 'p': [pt(p) for p in pts]}
    if name:
        d['n'] = name
    return d

M = []

M.append({'id': 'ane', 't': 'The Ancient Near East', 'r': 'Genesis 10–11', 'y': 'Before 2000 BC', 's': 'ot', 'e': 'ot',
  'v': [32.6, 39.8, 22], 'ch': chs([('Genesis', 10, 11)]), 'nonum': 1,
  'stops': stops([('Babel', 'Genesis 11:9'), ('Ur of the Chaldees', 'Genesis 11:28'), ('Haran', 'Genesis 11:31'), ('Nineveh', 'Genesis 10:11'), ('Ararat', 'Genesis 8:4'), ('Egypt', 'Genesis 10:6'), ('Damascus', 'Genesis 14:15')]),
  'areas': [poly('Mesopotamia', 4, [(37.2,38.5),(37.6,42.5),(33.5,45.5),(30.3,48.2),(30.6,46.6),(33.0,43.6),(35.6,40.0)], (34.6,42.6)),
            poly('Egypt', 8, [(31.4,29.8),(31.3,32.4),(30.0,32.4),(27.0,31.6),(27.0,30.6),(30.0,30.8)], (29.6,31.2)),
            poly('Canaan', 0, [(33.4,35.1),(33.3,35.9),(31.2,35.6),(31.0,34.4),(32.0,34.7)], (32.1,35.2))],
  'note': 'Areas are approximate. Genesis 10 lists the nations by family, not by border.'})

M.append({'id': 'abraham', 't': 'Abraham’s journeys', 'r': 'Genesis 11–25', 'y': 'About 2000 BC', 's': 'ot', 'e': 'ot',
  'v': [32.4, 39.6, 18], 'ch': chs([('Genesis', 11, 25)]),
  'stops': stops([('Ur of the Chaldees', 'Genesis 11:31'), ('Haran', 'Genesis 12:4'), ('Shechem', 'Genesis 12:6'), ('Bethel (of Palestine)', 'Genesis 12:8'), ('Egypt', 'Genesis 12:10'), ('Hebron', 'Genesis 13:18'), ('Gerar', 'Genesis 20:1'), ('Beersheba', 'Genesis 21:31'), ('Moriah', 'Genesis 22:2')]),
  'lines': [line('land', ['Ur of the Chaldees', [32.0, 45.4], [33.4, 43.4], [34.5, 40.9], [35.9, 39.1], 'Haran']),
            line('land', ['Haran', [36.2, 37.2], [34.8, 36.8], [33.5, 36.3], [32.8, 35.6], 'Shechem', 'Bethel (of Palestine)', [31.0, 34.7], [30.6, 33.3], 'Egypt']),
            line('back', ['Egypt', [30.7, 33.4], [31.2, 34.6], 'Bethel (of Palestine)', 'Hebron', 'Gerar', 'Beersheba', 'Moriah'])],
  'note': 'The route is approximate. Genesis names the places, not the roads.'})

M.append({'id': 'jacob', 't': 'Jacob and Joseph', 'r': 'Genesis 28–50', 'y': 'About 1900–1800 BC', 's': 'ot', 'e': 'ot',
  'v': [32.9, 35.6, 9], 'ch': chs([('Genesis', 26, 50)]),
  'stops': stops([('Beersheba', 'Genesis 28:10'), ('Bethel (of Palestine)', 'Genesis 28:19'), ('Haran', 'Genesis 29:4'), ('Mahanaim', 'Genesis 32:2'), ('Penuel', 'Genesis 32:30'), ('Shechem', 'Genesis 33:18'), ('Bethlehem', 'Genesis 35:19'), ('Hebron', 'Genesis 37:14'), ('Dothan', 'Genesis 37:17'), ('Goshen', 'Genesis 47:27')]),
  'lines': [line('land', ['Beersheba', 'Bethel (of Palestine)', [32.8, 35.7], [33.5, 36.3], [34.8, 36.8], [36.2, 37.2], 'Haran'], 'Jacob'),
            line('back', ['Haran', [34.8, 36.9], [33.0, 36.0], 'Mahanaim', 'Shechem', 'Bethel (of Palestine)', 'Bethlehem', 'Hebron'], 'Jacob returns'),
            line('alt', ['Hebron', 'Shechem', 'Dothan', [31.6, 34.6], [31.0, 33.4], 'Goshen'], 'Joseph')],
  'note': 'Routes are approximate.'})

M.append({'id': 'exodus', 't': 'The Exodus', 'r': 'Exodus 12 – Numbers 33', 'y': '1400s or 1200s BC', 's': 'ot', 'e': 'ot',
  'v': [29.9, 34.0, 6.6], 'ch': chs([('Exodus', 12, 40), ('Numbers', 10, 36), ('Deuteronomy', 1, 3)]),
  'stops': stops([('Rameses', 'Exodus 12:37'), ('Succoth#1137', 'Exodus 12:37'), ('Etham', 'Exodus 13:20'), ('Pi-hahiroth', 'Exodus 14:2'), ('Marah', 'Exodus 15:23'), ('Elim', 'Exodus 15:27'), ('Rephidim', 'Exodus 17:1'), ('Mount Sinai', 'Exodus 19:2'), ('Kadesh-barnea', 'Numbers 32:8'), ('Ezion-geber', 'Numbers 33:35'), ('Mount Nebo', 'Deuteronomy 34:1'), ('Jericho', 'Joshua 3:16')]),
  'lines': [line('land', ['Rameses', 'Succoth#1137', 'Etham', 'Pi-hahiroth', [29.75, 32.62], 'Marah', 'Elim', [28.95, 33.25], 'Rephidim', 'Mount Sinai', [29.3, 34.4], 'Kadesh-barnea', 'Ezion-geber', [30.0, 35.75], [30.9, 35.95], 'Mount Nebo', 'Jericho'], 'Southern route (traditional)'),
            line('alt', ['Rameses', 'Succoth#1137', 'Etham', [30.9, 32.75], [31.05, 33.2], [30.85, 33.85], 'Kadesh-barnea'], 'Northern route')],
  'marks': [{'n': 'Jebel Musa?', 'g': [28.54, 33.973], 'k': 'mount'}, {'n': 'Jebel al-Lawz?', 'g': [28.65, 35.3], 'k': 'mount'}, {'n': 'Har Karkom?', 'g': [30.32, 34.75], 'k': 'mount'}],
  'note': 'Approximate. Scholars differ on the crossing and on where Mount Sinai is, so the map shows the main views side by side.'})

M.append({'id': 'conquest', 't': 'Into the land', 'r': 'Joshua 1–12', 'y': 'After the Exodus', 's': 'ot', 'e': 'ot',
  'v': [32.2, 35.25, 2.9], 'ch': chs([('Joshua', 1, 12)]),
  'stops': stops([('Abel-shittim', 'Joshua 2:1'), ('Gilgal#490', 'Joshua 4:19'), ('Jericho', 'Joshua 6:20'), ('Ai', 'Joshua 8:28'), ('Gibeon', 'Joshua 10:10'), ('Makkedah', 'Joshua 10:28'), ('Libnah#738', 'Joshua 10:29'), ('Lachish', 'Joshua 10:32'), ('Eglon', 'Joshua 10:35'), ('Hebron', 'Joshua 10:37'), ('Debir#328', 'Joshua 10:39'), ('Hazor#555', 'Joshua 11:10')]),
  'lines': [line('land', ['Abel-shittim', 'Gilgal#490', 'Jericho', 'Ai', 'Gibeon'], 'Central campaign'),
            line('back', ['Gibeon', 'Makkedah', 'Libnah#738', 'Lachish', 'Eglon', 'Hebron', 'Debir#328', [31.6, 35.25], 'Gilgal#490'], 'Southern campaign'),
            line('alt', ['Gilgal#490', [32.4, 35.5], [32.9, 35.55], 'Hazor#555'], 'Northern campaign')],
  'note': 'Routes are approximate.'})

M.append({'id': 'tribes', 't': 'The twelve tribes', 'r': 'Joshua 13–21', 'y': 'After the Exodus', 's': 'ot', 'e': 'ot',
  'v': [32.1, 35.35, 3.0], 'ch': chs([('Joshua', 13, 24)]), 'nonum': 1,
  'stops': stops([('Shiloh', 'Joshua 18:1'), ('Shechem', 'Joshua 24:1'), ('Hebron', 'Joshua 14:13'), ('Kedesh#689', 'Joshua 20:7')]),
  'areas': areas(TRIBES),
  'note': 'Borders are approximate, drawn from Joshua 13–19.'})

M.append({'id': 'judges', 't': 'The judges', 'r': 'Judges 1–21', 'y': 'About 1350–1050 BC', 's': 'ot', 'e': 'ot',
  'v': [32.1, 35.3, 2.8], 'ch': chs([('Judges', 1, 21), ('Ruth', 1, 4)]), 'nonum': 1,
  'stops': stops([('Debir#328', 'Judges 1:11', 'Debir · Othniel'), ('Gilgal#490', 'Judges 3:19', 'Gilgal · Ehud'), ('Mount Tabor', 'Judges 4:6', 'Mount Tabor · Deborah'), ('Ophrah#924', 'Judges 6:11', 'Ophrah · Gideon'), ('Mizpah#820', 'Judges 11:11', 'Mizpah · Jephthah'), ('Zorah', 'Judges 13:2', 'Zorah · Samson'), ('Gaza', 'Judges 16:21'), ('Shiloh', 'Judges 21:19')]),
  'areas': areas(TRIBES, True),
  'note': 'Places linked to each judge. Tribal borders are approximate.'})

M.append({'id': 'david', 't': 'Saul and David', 'r': '1 Samuel – 2 Samuel', 'y': 'About 1050–970 BC', 's': 'ot', 'e': 'ot',
  'v': [32.0, 35.3, 2.6], 'ch': chs([('1 Samuel', 9, 31), ('2 Samuel', 1, 24), ('1 Chronicles', 10, 29)]), 'nonum': 1,
  'stops': stops([('Gibeah#480', '1 Samuel 10:26', 'Gibeah · Saul’s home'), ('Bethlehem', '1 Samuel 16:4'), ('Gath', '1 Samuel 21:10'), ('Adullam', '1 Samuel 22:1'), ('Ziklag', '1 Samuel 27:6'), ('Mount Gilboa', '1 Samuel 31:1'), ('Hebron', '2 Samuel 2:11'), ('Jerusalem', '2 Samuel 5:7'), ('Mahanaim', '2 Samuel 17:24')]),
  'areas': [poly('Philistia', 2, [(31.9,34.6),(31.95,34.78),(31.7,34.9),(31.45,34.75),(31.25,34.3),(31.45,34.35)], (31.62,34.62))],
  'note': 'Areas are approximate.'})

M.append({'id': 'solomon', 't': 'Solomon’s kingdom', 'r': '1 Kings 1–11', 'y': 'About 970–930 BC', 's': 'ot', 'e': 'ot',
  'v': [32.4, 36.4, 8.5], 'ch': chs([('1 Kings', 1, 11), ('2 Chronicles', 1, 9)]), 'nonum': 1,
  'stops': stops([('Jerusalem', '1 Kings 6:1'), ('Gezer', '1 Kings 9:15'), ('Hazor#555', '1 Kings 9:15'), ('Megiddo', '1 Kings 9:15'), ('Tadmor', '2 Chronicles 8:4'), ('Ezion-geber', '1 Kings 9:26'), ('Tyre', '1 Kings 5:1'), ('Tiphsah#1189', '1 Kings 4:24')]),
  'areas': [poly('Israel and Judah', 8, [(33.3,35.1),(33.35,35.8),(32.4,36.1),(31.2,35.6),(31.0,34.3),(31.9,34.6)], (32.2,35.2)),
            {'n': 'Under Solomon’s rule', 'c': C[4], 'p': [[36.0,38.0],[35.0,39.5],[33.5,38.5],[31.0,36.5],[29.5,35.0],[30.5,34.4],[31.3,34.3],[33.3,35.1],[34.6,35.9]], 'l': [34.3, 37.4], 'f': 1}],
  'note': 'Areas are approximate. 1 Kings 4:21–24 describes his rule from the Euphrates to Philistia and Egypt’s border.'})

M.append({'id': 'divided', 't': 'The divided kingdom', 'r': '1 Kings 12 – 2 Kings 17', 'y': 'About 930–722 BC', 's': 'ot', 'e': 'ot',
  'v': [32.0, 35.5, 3.4], 'ch': chs([('1 Kings', 12, 22), ('2 Kings', 1, 17), ('2 Chronicles', 10, 28)]), 'nonum': 1,
  'stops': stops([('Samaria', '1 Kings 16:24'), ('Shechem', '1 Kings 12:25'), ('Tirzah', '1 Kings 14:17'), ('Dan#325', '1 Kings 12:29'), ('Bethel (of Palestine)', '1 Kings 12:29'), ('Jerusalem', '1 Kings 12:21'), ('Beersheba', '2 Kings 12:1')]),
  'areas': [poly('Israel', 5, [(33.3,35.1),(33.35,35.8),(32.5,36.2),(31.8,35.9),(31.85,35.5),(31.95,35.05),(32.05,34.75)], (32.55,35.35)),
            poly('Judah', 8, [(31.95,35.05),(31.85,35.5),(31.2,35.45),(30.6,35.0),(31.0,34.6),(31.7,34.8)], (31.4,35.05)),
            poly('Philistia', 2, [(31.9,34.6),(31.95,34.78),(31.7,34.9),(31.45,34.75),(31.25,34.3),(31.45,34.35)], (31.62,34.55)),
            poly('Moab', 9, [(31.75,35.6),(31.75,36.1),(31.0,36.1),(30.95,35.6)], (31.35,35.85)),
            poly('Edom', 6, [(30.95,35.4),(30.95,36.0),(29.9,35.7),(29.9,35.1)], (30.45,35.55))],
  'note': 'Borders are approximate and changed during these years.'})

M.append({'id': 'prophets', 't': 'Elijah and Elisha', 'r': '1 Kings 17 – 2 Kings 13', 'y': 'About 870–800 BC', 's': 'ot', 'e': 'ot',
  'v': [32.3, 35.4, 2.7], 'ch': chs([('1 Kings', 17, 22), ('2 Kings', 1, 13)]), 'nonum': 1,
  'stops': stops([('Tishbe', '1 Kings 17:1'), ('Zarephath', '1 Kings 17:9'), ('Mount Carmel', '1 Kings 18:19'), ('Jezreel#654', '1 Kings 18:45'), ('Beersheba', '1 Kings 19:3'), ('Abel-meholah', '1 Kings 19:16'), ('Jericho', '2 Kings 2:4'), ('Shunem', '2 Kings 4:8'), ('Dothan', '2 Kings 6:13'), ('Samaria', '2 Kings 6:24'), ('Damascus', '2 Kings 8:7')]),
  'note': 'Places in the stories of Elijah and Elisha.'})

M.append({'id': 'empires', 't': 'Assyria and Babylon', 'r': '2 Kings 17–25', 'y': 'About 740–586 BC', 's': 'ot', 'e': 'ot',
  'v': [33.6, 40.0, 16], 'ch': chs([('2 Kings', 17, 25), ('2 Chronicles', 29, 36), ('Jeremiah', 39, 52)]),
  'stops': stops([('Samaria', '2 Kings 17:6'), ('Nineveh', '2 Kings 19:36'), ('Lachish', '2 Kings 18:14'), ('Carchemish', 'Jeremiah 46:2'), ('Riblah#1018', '2 Kings 25:6'), ('Jerusalem', '2 Kings 25:9'), ('Babylon', '2 Kings 25:11')]),
  'lines': [line('alt', ['Samaria', [33.5, 36.3], [35.1, 36.75], [36.6, 38.0], [36.9, 40.5], 'Nineveh'], 'Israel taken to Assyria, 722 BC'),
            line('land', ['Jerusalem', [33.5, 36.3], 'Riblah#1018', [35.9, 38.2], [35.0, 40.4], [33.4, 43.3], 'Babylon'], 'Judah taken to Babylon, 586 BC')],
  'areas': [poly('Assyria', 5, [(37.4,42.0),(37.2,44.6),(35.3,45.2),(34.8,43.4),(35.9,41.6)], (36.2,43.4)),
            poly('Babylonia', 4, [(33.6,43.4),(33.3,45.0),(31.0,47.6),(30.3,47.6),(31.4,45.0),(32.6,43.6)], (32.2,45.2))],
  'note': 'Routes follow the usual way around the desert and are approximate.'})

M.append({'id': 'return', 't': 'Exile and return', 'r': 'Ezra, Nehemiah, Esther', 'y': 'About 586–430 BC', 's': 'ot', 'e': 'ot',
  'v': [33.0, 41.5, 18], 'ch': chs([('Ezra', 1, 10), ('Nehemiah', 1, 13), ('Esther', 1, 10), ('Daniel', 1, 12)]),
  'stops': stops([('Babylon', 'Ezra 1:11'), ('Ahava', 'Ezra 8:15'), ('Jerusalem', 'Ezra 2:1'), ('Susa', 'Nehemiah 1:1'), ('Ecbatana', 'Ezra 6:2')]),
  'lines': [line('land', ['Babylon', 'Ahava', [34.4, 40.9], [35.0, 39.0], [34.6, 37.6], [33.5, 36.3], 'Jerusalem'], 'The way home')],
  'areas': [{'n': 'Persian Empire', 'c': C[5], 'p': [[40.0,30.0],[41.0,40.0],[39.0,48.0],[37.0,52.0],[29.0,52.0],[29.5,48.0],[30.5,40.0],[29.5,34.5],[31.0,31.5],[34.0,35.5],[36.5,30.0]], 'l': [36.0, 45.5], 'f': 1}],
  'note': 'The route is approximate. The empire reached far beyond this map.'})

M.append({'id': 'jerusalem_ot', 't': 'Jerusalem in David’s day', 'r': '2 Samuel 5; Nehemiah 3', 'y': 'About 1000–440 BC', 's': 'ot', 'e': 'ot',
  'v': [31.7755, 35.2335, 0.03], 'ch': chs([('2 Samuel', 5, 6), ('1 Kings', 6, 8), ('2 Chronicles', 3, 7), ('Nehemiah', 2, 4), ('Nehemiah', 12, 12)]), 'nonum': 1, 'plan': 1,
  'stops': stops([('Gihon#487', '1 Kings 1:33'), ('Siloam', 'Nehemiah 3:15'), ('Kidron', '2 Samuel 15:23'), ('Mount Moriah', '2 Chronicles 3:1'), ('Ophel', 'Nehemiah 3:26')]),
  'areas': [poly('City of David', 8, [(31.7765,35.2350),(31.7762,35.2364),(31.7735,35.2368),(31.7712,35.2358),(31.7716,35.2346),(31.7745,35.2344)], (31.7738,35.2356)),
            poly('Temple', 4, [(31.7797,35.2343),(31.7796,35.2362),(31.7768,35.2362),(31.7768,35.2346)], (31.7783,35.2353)),
            {'n': 'Hezekiah’s wall', 'c': C[1], 'p': [[31.7775,35.2280],[31.7770,35.2345],[31.7716,35.2346],[31.7708,35.2300]], 'l': [31.7742, 35.2310], 'f': 1}],
  'note': 'A city plan with approximate walls. Archaeologists still debate several lines.'})

M.append({'id': 'israel_nt', 't': 'Israel in Jesus’ day', 'r': 'Matthew – John', 'y': 'About 6 BC – AD 30', 's': 'gospels', 'e': 'nt',
  'v': [32.1, 35.35, 2.6], 'ch': chs([('Matthew', 1, 3), ('Luke', 1, 3), ('John', 1, 11)]), 'nonum': 1,
  'stops': stops([('Bethlehem', 'Luke 2:4'), ('Nazareth', 'Luke 2:39'), ('Capernaum', 'Matthew 4:13'), ('Jordan', 'Matthew 3:13'), ('Jericho', 'Luke 19:1'), ('Jerusalem', 'Luke 2:22'), ('Caesarea', 'Acts 10:1')]),
  'areas': areas(NT_REG),
  'note': 'Areas of Jesus’ day are approximate.'})

M.append({'id': 'galilee', 't': 'Jesus’ ministry in Galilee', 'r': 'Mark 1–9', 'y': 'About AD 28–30', 's': 'gospels', 'e': 'nt',
  'v': [32.95, 35.5, 0.9], 'ch': chs([('Mark', 1, 9), ('Matthew', 4, 18), ('Luke', 4, 9)]), 'nonum': 1,
  'stops': stops([('Nazareth', 'Mark 1:9'), ('Capernaum', 'Mark 1:21'), ('Cana', 'John 2:1'), ('Bethsaida', 'Mark 8:22'), ('Gennesaret', 'Mark 6:53'), ('Chorazin', 'Matthew 11:21'), ('Nain', 'Luke 7:11'), ('Caesarea Philippi', 'Mark 8:27'), ('Mount Tabor', 'Mark 9:2', 'Mount Tabor · traditional Transfiguration')]),
  'note': 'Places Jesus visited in Galilee. Some sites are uncertain.'})

M.append({'id': 'jerusalem_nt', 't': 'Jerusalem in Jesus’ day', 'r': 'Matthew 21–28', 'y': 'About AD 30', 's': 'gospels', 'e': 'nt',
  'v': [31.7765, 35.2335, 0.03], 'ch': chs([('Matthew', 21, 28), ('Mark', 11, 16), ('Luke', 19, 24), ('John', 12, 21), ('Acts', 1, 7)]), 'nonum': 1, 'plan': 1,
  'stops': stops([('Golgotha', 'John 19:17'), ('Gethsemane', 'Matthew 26:36'), ('Bethesda', 'John 5:2'), ('Siloam', 'John 9:7'), ('Mount of Olives', 'Matthew 24:3'), ('Kidron', 'John 18:1')]),
  'areas': [poly('Temple courts', 4, [(31.7812,35.2340),(31.7808,35.2366),(31.7762,35.2363),(31.7763,35.2345)], (31.7787,35.2354)),
            {'n': 'City walls', 'c': C[1], 'p': [[31.7810,35.2282],[31.7815,35.2340],[31.7762,35.2345],[31.7705,35.2355],[31.7700,35.2292],[31.7745,35.2270]], 'l': [31.7745, 35.2300], 'f': 1}],
  'marks': [{'n': 'Antonia Fortress', 'g': [31.7809, 35.2336], 'k': 'site'}, {'n': 'Herod’s palace', 'g': [31.7765, 35.2287], 'k': 'site'}, {'n': 'Garden Tomb?', 'g': [31.7838, 35.2300], 'k': 'site'}],
  'note': 'A city plan with approximate walls. Golgotha is shown at its traditional site; some place it at the Garden Tomb.'})

M.append({'id': 'church', 't': 'The church spreads', 'r': 'Acts 1–12', 'y': 'About AD 30–45', 's': 'acts', 'e': 'nt',
  'v': [33.1, 35.6, 5], 'ch': chs([('Acts', 8, 12)]),
  'stops': stops([('Jerusalem', 'Acts 2:5'), ('Samaria', 'Acts 8:5'), ('Azotus', 'Acts 8:40'), ('Caesarea', 'Acts 8:40'), ('Damascus', 'Acts 9:3'), ('Lydda', 'Acts 9:32'), ('Joppa', 'Acts 9:36'), ('Antioch (Syria)', 'Acts 11:26')]),
  'lines': [line('land', ['Jerusalem', 'Samaria'], 'Philip'), line('land', ['Jerusalem', [31.55, 34.55], 'Azotus', 'Joppa', 'Caesarea'], 'Philip'),
            line('alt', ['Jerusalem', [32.6, 35.6], [33.1, 35.95], 'Damascus'], 'Saul'),
            line('back', ['Jerusalem', 'Lydda', 'Joppa', 'Caesarea'], 'Peter'),
            line('land', ['Jerusalem', 'Caesarea', 'Tyre', 'Sidon#1116', 'Antioch (Syria)'], 'To Antioch')],
  'note': 'Routes are approximate.'})

M.append({'id': 'paul1', 't': 'Paul’s first journey', 'r': 'Acts 13–14', 'y': 'About AD 46–48', 's': 'acts', 'e': 'nt',
  'v': [36.6, 33.45, 6.5], 'ch': chs([('Acts', 13, 14)]), 'sib': 'paul',
  'stops': stops([('Antioch (Syria)', 'Acts 13:1–3'), ('Seleucia', 'Acts 13:4'), ('Salamis', 'Acts 13:5'), ('Paphos', 'Acts 13:6–12'), ('Perga', 'Acts 13:13'), ('Antioch (Pisidia)', 'Acts 13:14–50'), ('Iconium', 'Acts 13:51 – 14:5'), ('Lystra', 'Acts 14:6–20'), ('Derbe', 'Acts 14:20–21'), ('Attalia', 'Acts 14:25–26')]),
  'lines': [line('land', ['Antioch (Syria)', 'Seleucia']), line('sea', ['Seleucia', 'Salamis']), line('land', ['Salamis', 'Paphos']),
            line('sea', ['Paphos', 'Perga']), line('land', ['Perga', 'Antioch (Pisidia)', 'Iconium', 'Lystra', 'Derbe']),
            line('back', ['Derbe', 'Lystra', 'Iconium', 'Antioch (Pisidia)', 'Perga', 'Attalia']), line('sea', ['Attalia', 'Antioch (Syria)'])],
  'note': 'The route is approximate: Acts names the towns, not the roads.'})

M.append({'id': 'paul2', 't': 'Paul’s second journey', 'r': 'Acts 15:36 – 18:22', 'y': 'About AD 49–52', 's': 'acts', 'e': 'nt',
  'v': [38.3, 29.0, 10], 'ch': chs([('Acts', 15, 18)]), 'sib': 'paul',
  'stops': stops([('Antioch (Syria)', 'Acts 15:35'), ('Tarsus', 'Acts 15:41'), ('Derbe', 'Acts 16:1'), ('Lystra', 'Acts 16:1'), ('Troas', 'Acts 16:8'), ('Samothrace', 'Acts 16:11'), ('Neapolis', 'Acts 16:11'), ('Philippi', 'Acts 16:12'), ('Amphipolis', 'Acts 17:1'), ('Apollonia', 'Acts 17:1'), ('Thessalonica', 'Acts 17:1'), ('Berea', 'Acts 17:10'), ('Athens', 'Acts 17:15'), ('Corinth', 'Acts 18:1'), ('Cenchreae', 'Acts 18:18'), ('Ephesus', 'Acts 18:19'), ('Caesarea', 'Acts 18:22')]),
  'lines': [line('land', ['Antioch (Syria)', 'Tarsus', [37.3, 34.6], 'Derbe', 'Lystra', 'Iconium', 'Antioch (Pisidia)', [39.0, 30.5], [39.6, 28.0], 'Troas']),
            line('sea', ['Troas', 'Samothrace', 'Neapolis']), line('land', ['Neapolis', 'Philippi', 'Amphipolis', 'Apollonia', 'Thessalonica', 'Berea']),
            line('sea', ['Berea', [40.0, 22.9], 'Athens']), line('land', ['Athens', 'Corinth', 'Cenchreae']),
            line('sea', ['Cenchreae', 'Ephesus']), line('sea', ['Ephesus', [36.4, 28.0], [35.0, 31.5], 'Caesarea']), line('back', ['Caesarea', 'Jerusalem', [33.5, 36.3], 'Antioch (Syria)'])],
  'note': 'The route is approximate: Acts names the towns, not the roads.'})

M.append({'id': 'paul3', 't': 'Paul’s third journey', 'r': 'Acts 18:23 – 21:16', 'y': 'About AD 53–57', 's': 'acts', 'e': 'nt',
  'v': [37.8, 29.5, 10], 'ch': chs([('Acts', 18, 21)]), 'sib': 'paul',
  'stops': stops([('Antioch (Syria)', 'Acts 18:23'), ('Galatia', 'Acts 18:23'), ('Phrygia', 'Acts 18:23'), ('Ephesus', 'Acts 19:1'), ('Troas', 'Acts 20:6'), ('Philippi', 'Acts 20:6'), ('Corinth', 'Acts 20:2'), ('Assos', 'Acts 20:13'), ('Mitylene', 'Acts 20:14'), ('Miletus', 'Acts 20:15'), ('Rhodes', 'Acts 21:1'), ('Patara', 'Acts 21:1'), ('Tyre', 'Acts 21:3'), ('Ptolemais', 'Acts 21:7'), ('Caesarea', 'Acts 21:8'), ('Jerusalem', 'Acts 21:15')]),
  'lines': [line('land', ['Antioch (Syria)', 'Tarsus', [37.3, 34.6], 'Derbe', 'Galatia', 'Phrygia', [38.3, 29.5], 'Ephesus', [38.9, 27.2], 'Troas']),
            line('sea', ['Troas', 'Neapolis']), line('land', ['Neapolis', 'Philippi', 'Thessalonica', 'Berea', 'Athens', 'Corinth']),
            line('back', ['Corinth', 'Athens', 'Berea', 'Thessalonica', 'Philippi', 'Neapolis']), line('sea', ['Neapolis', 'Troas']),
            line('land', ['Troas', 'Assos']), line('sea', ['Assos', 'Mitylene', 'Chios', 'Samos', 'Miletus', [36.9, 27.3], 'Rhodes', 'Patara', [34.6, 32.0], 'Tyre']),
            line('land', ['Tyre', 'Ptolemais', 'Caesarea', 'Jerusalem'])],
  'note': 'The route is approximate: Acts names the towns, not the roads.'})

M.append({'id': 'rome', 't': 'Paul’s voyage to Rome', 'r': 'Acts 27–28', 'y': 'About AD 59–60', 's': 'acts', 'e': 'nt',
  'v': [37.0, 24.0, 13], 'ch': chs([('Acts', 27, 28)]), 'sib': 'paul',
  'stops': stops([('Caesarea', 'Acts 27:1'), ('Sidon#1116', 'Acts 27:3'), ('Myra', 'Acts 27:5'), ('Cnidus', 'Acts 27:7'), ('Fair Havens', 'Acts 27:8'), ('Melita', 'Acts 28:1', 'Malta'), ('Syracuse', 'Acts 28:12'), ('Rhegium', 'Acts 28:13'), ('Puteoli', 'Acts 28:13'), ('Three Taverns', 'Acts 28:15'), ('Rome', 'Acts 28:16')]),
  'lines': [line('sea', ['Caesarea', 'Sidon#1116', [34.9, 34.0], [35.9, 31.0], 'Myra', [36.5, 28.6], 'Cnidus', [35.4, 26.3], 'Fair Havens']),
            line('alt', ['Fair Havens', [34.6, 22.0], [35.0, 18.0], 'Melita'], 'Storm, about two weeks'),
            line('sea', ['Melita', 'Syracuse', 'Rhegium', 'Puteoli']), line('land', ['Puteoli', 'Three Taverns', 'Rome'])],
  'note': 'The route is approximate. Relief shading isn’t saved for Italy, so the west of this map is plain.'})

M.append({'id': 'churches', 't': 'The seven churches', 'r': 'Revelation 1–3', 'y': 'About AD 95', 's': 'acts', 'e': 'nt',
  'v': [38.45, 27.8, 2.4], 'ch': chs([('Revelation', 1, 3)]),
  'stops': stops([('Patmos', 'Revelation 1:9'), ('Ephesus', 'Revelation 2:1'), ('Smyrna', 'Revelation 2:8'), ('Pergamum', 'Revelation 2:12'), ('Thyatira', 'Revelation 2:18'), ('Sardis', 'Revelation 3:1'), ('Philadelphia', 'Revelation 3:7'), ('Laodicea', 'Revelation 3:14')]),
  'lines': [line('sea', ['Patmos', 'Ephesus']), line('land', ['Ephesus', 'Smyrna', 'Pergamum', 'Thyatira', 'Sardis', 'Philadelphia', 'Laodicea'])],
  'note': 'The letters follow a circuit a messenger could ride. The road line is approximate.'})

OUT = {'src': 'Verbo atlas. Places: OpenBible.info and Theographic (via fact.json). Routes, borders and areas drawn by hand from the Bible text; all approximate.',
       'sec': [['ot', 'Old Testament'], ['gospels', 'Gospels'], ['acts', 'Acts, letters and Revelation']],
       'era': {'nt': 'israel_nt', 'ot': 'tribes'},
       'maps': M}
path = os.path.join(ROOT, 'data', 'map', 'atlas.json')
json.dump(OUT, open(path, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(len(M), 'maps', os.path.getsize(path), 'bytes')
