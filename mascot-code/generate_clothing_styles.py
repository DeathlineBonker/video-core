#!/usr/bin/env python3
from PIL import Image,ImageDraw,ImageFont
import os
OUT=os.path.expanduser('~/workspace/your_files/sdq-clothing-styles');os.makedirs(OUT,exist_ok=True)
CAP=os.path.expanduser('~/workspace/your_files/sdq-cap-styles/backward-cap-native.png')
HAIR=os.path.expanduser('~/workspace/your_files/sdq-hair-styles/shaggy-panjang-native.png')
SOOT=(28,26,24,255);WHITE=(251,249,245,255);CREAM=(244,240,232,255);CREAMD=(214,204,184,255)
SAGE=(63,82,68,255);SAGED=(43,60,48,255);BLACK=(38,38,42,255);BLACKD=(20,20,24,255)
NAVY=(43,62,92,255);DENIM=(70,96,128,255);DENIMD=(48,70,98,255);RUST=(166,92,62,255);RUSTD=(132,70,46,255)
OLIVE=(104,112,76,255);KHAKI=(190,164,124,255);TAN=(214,196,164,255);GREY=(128,128,124,255)

def sdq(d,x=59,y=76,c=WHITE,s=2):
 for i,ch in enumerate('SDQ'):
  pts={'S':[(1,0),(2,0),(0,1),(1,2),(2,2),(3,3),(0,4),(1,4),(2,4)],'D':[(0,0),(0,4),(1,0),(2,1),(2,3),(1,4)],'Q':[(1,0),(2,0),(0,1),(3,1),(0,3),(3,3),(1,4),(2,4),(3,5)]}[ch]
  for px,py in pts:d.rectangle([x+i*10+px*s,y+py*s,x+i*10+px*s+s-1,y+py*s+s-1],fill=c)

def torso(d,c,cd,sleeve=None):
 sleeve=sleeve or c
 # sleeves over upper arms, torso with wider shoulders
 d.polygon([(46,58),(28,68),(32,94),(48,92)],fill=sleeve,outline=SOOT,width=2)
 d.polygon([(98,58),(116,68),(112,94),(96,92)],fill=sleeve,outline=SOOT,width=2)
 d.polygon([(40,58),(104,58),(104,112),(40,112)],fill=c,outline=SOOT,width=2)
 d.polygon([(90,58),(104,58),(104,112),(90,112)],fill=cd)
 d.arc([62,54,82,70],0,180,fill=SOOT,width=2)

def pants(d,c,cd,cargo=True,short=False):
 y=168 if short else 208
 d.polygon([(46,112),(70,112),(68,y),(48,y)],fill=c,outline=SOOT,width=2)
 d.polygon([(74,112),(98,112),(96,y),(76,y)],fill=c,outline=SOOT,width=2)
 d.polygon([(86,112),(98,112),(96,y),(86,y)],fill=cd)
 d.rectangle([44,110,100,118],fill=cd,outline=SOOT,width=2)
 if cargo:
  for x in (48,78):
   d.rectangle([x,140,x+18,162],fill=cd,outline=SOOT,width=2)
   d.rectangle([x,140,x+18,147],fill=c,outline=SOOT,width=2)
 if short:
  # bare lower legs
  skin=(252,214,176,255)
  d.rectangle([50,168,66,208],fill=skin,outline=SOOT,width=2)
  d.rectangle([78,168,94,208],fill=skin,outline=SOOT,width=2)

def shoes(d,c=BLACK):
 for x in (44,76):
  d.polygon([(x,208),(x+24,208),(x+26,220),(x,220)],fill=c,outline=SOOT,width=2)
  d.rectangle([x,220,x+26,224],fill=CREAM)
  for i in range(3):d.line([(x+6+i*6,212),(x+10+i*6,217)],fill=WHITE,width=2)

def outfit(base,name):
 im=base.copy();d=ImageDraw.Draw(im)
 if name=='sage-tee-cargo':
  torso(d,SAGE,SAGED);sdq(d);pants(d,CREAM,CREAMD);shoes(d)
 elif name=='black-hoodie-jeans':
  torso(d,BLACK,BLACKD)
  d.arc([54,50,90,78],180,360,fill=BLACKD,width=6)
  d.rectangle([58,94,86,110],fill=BLACKD,outline=SOOT,width=2)
  d.line([(66,68),(64,84)],fill=WHITE,width=2);d.line([(78,68),(80,84)],fill=WHITE,width=2)
  pants(d,DENIMD,(34,50,72,255),cargo=False);shoes(d,WHITE)
 elif name=='cream-overshirt':
  torso(d,CREAM,CREAMD)
  d.polygon([(62,58),(82,58),(84,112),(60,112)],fill=WHITE,outline=SOOT,width=2);sdq(d,62,78,SAGE,2)
  for y in range(66,108,10):
   d.ellipse([57,y,60,y+3],fill=SOOT);d.ellipse([85,y,88,y+3],fill=SOOT)
  d.rectangle([46,76,58,90],fill=CREAMD,outline=SOOT,width=2)
  pants(d,OLIVE,(82,90,58,255));shoes(d)
 elif name=='rust-bomber':
  torso(d,RUST,RUSTD)
  d.polygon([(64,58),(80,58),(82,112),(62,112)],fill=BLACK,outline=SOOT,width=2);sdq(d,63,80,WHITE,2)
  d.rectangle([42,104,102,112],fill=RUSTD)
  d.rectangle([46,82,58,96],fill=RUSTD,outline=SOOT,width=2)
  pants(d,TAN,KHAKI);shoes(d,WHITE)
 elif name=='navy-work-shirt':
  torso(d,NAVY,(32,48,72,255))
  d.line([(72,62),(72,112)],fill=SOOT,width=2)
  for y in range(68,108,9):d.ellipse([70,y,74,y+4],fill=WHITE)
  d.rectangle([48,74,62,88],fill=(32,48,72,255),outline=SOOT,width=2)
  d.rectangle([82,74,96,88],fill=(32,48,72,255),outline=SOOT,width=2)
  pants(d,KHAKI,(160,134,98,255),cargo=False);shoes(d)
 elif name=='batik-shirt':
  torso(d,(122,82,58,255),(96,62,44,255))
  for x in range(50,98,14):
   for y in range(68,108,14):
    d.ellipse([x,y,x+8,y+8],outline=CREAM,width=2);d.ellipse([x+3,y+3,x+5,y+5],fill=SAGE)
  d.line([(72,62),(72,112)],fill=SOOT,width=2)
  pants(d,BLACK,BLACKD,cargo=False);shoes(d)
 elif name=='denim-jacket':
  torso(d,DENIM,DENIMD)
  d.polygon([(62,58),(82,58),(84,112),(60,112)],fill=WHITE,outline=SOOT,width=2);sdq(d,62,80,SAGE,2)
  for x in (52,88):d.line([(x,62),(x,110)],fill=CREAM,width=1)
  d.rectangle([46,76,58,90],fill=DENIMD,outline=SOOT,width=2)
  pants(d,BLACK,BLACKD);shoes(d,WHITE)
 elif name=='blazer-formal':
  torso(d,(52,54,58,255),(36,38,42,255))
  d.polygon([(62,58),(82,58),(78,112),(66,112)],fill=WHITE,outline=SOOT,width=2)
  d.polygon([(62,58),(72,78),(66,112),(58,112)],fill=(36,38,42,255),outline=SOOT,width=2)
  d.polygon([(82,58),(72,78),(78,112),(86,112)],fill=(36,38,42,255),outline=SOOT,width=2)
  d.polygon([(70,64),(74,64),(73,92),(71,92)],fill=SAGE)
  pants(d,(52,54,58,255),(36,38,42,255),cargo=False);shoes(d)
 return im

names=['sage-tee-cargo','black-hoodie-jeans','cream-overshirt','rust-bomber','navy-work-shirt','batik-shirt','denim-jacket','blazer-formal']
labels=['1 Sage tee + cargo','2 Hoodie + jeans','3 Overshirt krem','4 Bomber rust','5 Work shirt navy','6 Batik','7 Jaket denim','8 Blazer formal']
cap=Image.open(CAP).convert('RGBA');hair=Image.open(HAIR).convert('RGBA')
rows=[]
for head,base in [('backward-cap',cap),('hair8',hair)]:
 for n in names:
  im=outfit(base,n);rows.append((head,n,im))
  im.save(f'{OUT}/{n}-{head}-native.png');im.resize((432,720),Image.NEAREST).save(f'{OUT}/{n}-{head}.png')
cellw,cellh,lab=324,540,40
sheet=Image.new('RGB',(cellw*4,(cellh+lab)*4),(251,249,245));sd=ImageDraw.Draw(sheet)
for i,(head,n,im) in enumerate(rows):
 x,y=(i%4)*cellw,(i//4)*(cellh+lab);big=im.resize((cellw,cellh),Image.NEAREST)
 sheet.paste(big,(x,y),big)
 label=labels[i%8]+(' · cap' if head=='backward-cap' else ' · rambut 8')
 sd.text((x+cellw//2,y+cellh+lab//2),label,fill=(28,26,24),font=ImageFont.load_default(size=24),anchor='mm')
sheet.save(os.path.expanduser('~/workspace/your_files/sdq-clothing-styles-contact.png'))
print('outfits',len(names),'variants',len(rows),'sheet',sheet.size)
