#!/usr/bin/env python3
"""The emoji list for Margin Bible and notes, into data/emoji1.json: [[group, [[emoji, "name and other words"], ...]], ...].
Names and groups from Unicode through unicode-emoji-json, other words from emojibase-data (both MIT). Only emojis up to version 14, so older phones can draw them.
  python3 tools/books/emoji_build.py <node_modules>"""
import sys,json,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
M=sys.argv[1]; G=json.load(open(M+'/unicode-emoji-json/data-by-group.json')); T={}
for x in json.load(open(M+'/emojibase-data/en/data.json')): T[x['emoji'].replace('\ufe0f','')]=x.get('tags') or []
N={'Smileys & Emotion':'Faces','People & Body':'People','Animals & Nature':'Nature','Food & Drink':'Food','Travel & Places':'Places','Activities':'Activities','Objects':'Objects','Symbols':'Symbols','Flags':'Flags'}
X={'📖':'bible scripture word of god read','🙏':'amen thanks prayer salamat','✝️':'jesus christ cross','🕊️':'holy spirit peace','🔥':'holy spirit','👑':'king lord','🍞':'communion bread of life','🍷':'communion cup','🐑':'shepherd flock','⚓':'hope','💡':'light insight idea','❓':'ask why','🙌':'praise worship hallelujah','🎵':'worship song','⛪':'church','🌱':'grow seed faith','💧':'baptism living water','📌':'remember important'}
out=[]
for g in G:
    L=[]
    for x in g['emojis']:
        if float(x['emoji_version'])>14: continue
        n=x['name'].lower(); w=[t for t in T.get(x['emoji'].replace('\ufe0f',''),[]) if t.lower() not in n]
        w=X.get(x['emoji'],'').split()+w
        L.append([x['emoji'],n+(' | '+' '.join(w).lower() if w else '')])
    out.append([N[g['name']],L])
json.dump(out,open(R+'data/emoji1.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'));print([(g,len(l)) for g,l in out],os.path.getsize(R+'data/emoji1.json'))
