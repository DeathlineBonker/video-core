#!/usr/bin/env python3
from PIL import Image, ImageDraw, ImageFont
import os
BASE=os.path.expanduser('~/workspace/your_files/mascot-pixel/mascot-pixel-idle-native.png')
OUT=os.path.expanduser('~/workspace/your_files/sdq-hair-styles-2');os.makedirs(OUT,exist_ok=True)
HAIR=(30,27,25,255);SOOT=(28,26,24,255);HL=(112,92,72,255);SKIN=(252,214,176,255);SKIND=(232,182,140,255)
base=Image.open(BASE).convert('RGBA')
def clean():
 im=base.copy();d=ImageDraw.Draw(im)
 d.rectangle([40,0,104,24],fill=(0,0,0,0))
 d.polygon([(52,12),(92,12),(94,34),(88,50),(56,50),(50,34)],fill=SKIN)
 d.polygon([(84,14),(92,14),(94,34),(88,50),(82,50)],fill=SKIND)
 d.line([(58,28),(66,27)],fill=SOOT,width=3);d.line([(78,27),(86,28)],fill=SOOT,width=3)
 for x in (60,80):
  d.rectangle([x,31,x+4,37],fill=SOOT);d.rectangle([x,31,x+1,32],fill=(255,255,255,255))
 d.arc([65,37,79,47],20,160,fill=SOOT,width=2)
 d.line([(72,34),(70,40),(74,40)],fill=(205,150,108,255),width=2)
 d.rectangle([54,38,60,41],fill=SKIND);d.rectangle([84,38,90,41],fill=SKIND)
 d.rectangle([46,26,52,40],fill=SKIN,outline=SOOT,width=2);d.rectangle([92,26,98,40],fill=SKIN,outline=SOOT,width=2)
 return im
def poly(d,pts,c=HAIR):d.polygon(pts,fill=c,outline=SOOT,width=2)
def lines(d,pts,c=HL,w=2):
 for a,b in pts:d.line([a,b],fill=c,width=w)
def style(name):
 im=clean();d=ImageDraw.Draw(im)
 if name=='faux-hawk':
  d.rectangle([50,16,57,31],fill=HAIR);d.rectangle([87,16,94,31],fill=HAIR)
  poly(d,[(58,20),(60,8),(66,12),(70,2),(75,10),(80,3),(84,11),(88,7),(87,20),(80,15),(65,15)])
  lines(d,[((66,13),(70,7)),((75,12),(79,7))])
 elif name=='top-knot':
  poly(d,[(51,24),(54,11),(66,7),(84,8),(93,14),(93,24),(86,17),(60,17)])
  d.ellipse([63,0,82,14],fill=HAIR,outline=SOOT,width=2)
  lines(d,[((67,4),(78,3)),((66,9),(79,8)),((58,15),(67,11)),((86,15),(78,11))])
  d.rectangle([51,18,55,31],fill=HAIR);d.rectangle([89,18,93,31],fill=HAIR)
 elif name=='curly-perm':
  for x,y,r in [(50,14,13),(58,7,15),(70,5,16),(82,8,14),(88,16,12),(54,19,11),(82,19,11)]:
   d.ellipse([x,y,x+r,y+r],fill=HAIR,outline=SOOT,width=2)
  for x,y in [(57,13),(67,10),(78,12),(86,18),(61,20)]:d.arc([x,y,x+8,y+7],180,360,fill=HL,width=2)
 elif name=='dreadlocks':
  poly(d,[(50,22),(54,9),(68,5),(86,7),(94,14),(94,22),(86,16),(58,16)])
  for x in [48,54,84,90]:
   d.rounded_rectangle([x,16,x+6,48 if x in(49,91) else 42],radius=3,fill=HAIR,outline=SOOT,width=1)
   lines(d,[((x+3,20),(x+3,38))],w=1)
 elif name=='mullet':
  poly(d,[(50,24),(53,10),(65,6),(84,7),(93,13),(94,24),(87,17),(80,21),(72,16),(64,21),(57,17)])
  poly(d,[(49,20),(56,20),(55,52),(48,46)]);poly(d,[(88,20),(95,20),(96,52),(89,46)])
  lines(d,[((59,12),(67,10)),((75,11),(84,13)),((52,28),(52,43)),((92,28),(92,43))])
 elif name=='wolf-cut':
  poly(d,[(48,40),(50,13),(61,5),(72,12),(84,5),(95,14),(96,40),(89,34),(87,20),(79,15),(72,24),(65,15),(57,20),(55,34)])
  for x in [52,60,76,84]:poly(d,[(x,18),(x+8,18),(x+3,31)])
  lines(d,[((57,12),(63,18)),((87,12),(81,18))])
 elif name=='quiff-undercut':
  d.rectangle([50,18,56,31],fill=(82,72,62,255));d.rectangle([88,18,94,31],fill=(82,72,62,255))
  poly(d,[(54,20),(58,7),(72,2),(88,6),(92,15),(86,20),(74,15),(61,17)])
  poly(d,[(62,14),(78,8),(90,14),(82,20),(68,19)])
  lines(d,[((62,12),(76,7)),((70,16),(84,12))])
 elif name=='cornrows':
  poly(d,[(51,23),(54,10),(66,6),(84,7),(93,13),(93,23),(86,17),(59,17)])
  for x in [56,63,70,77,84]:
   d.line([(x,17),(72+(x-70)//3,7)],fill=HL,width=3)
   d.line([(x,17),(72+(x-70)//3,7)],fill=SOOT,width=1)
  d.rectangle([50,18,55,32],fill=HAIR);d.rectangle([89,18,94,32],fill=HAIR)
 return im
names=['faux-hawk','top-knot','curly-perm','dreadlocks','mullet','wolf-cut','quiff-undercut','cornrows']
labels=['1 Faux hawk','2 Top knot','3 Curly perm','4 Dreadlocks','5 Mullet','6 Wolf cut','7 Quiff undercut','8 Cornrows']
imgs=[]
for n in names:
 im=style(n);imgs.append(im);im.save(f'{OUT}/{n}-native.png');im.resize((432,720),Image.NEAREST).save(f'{OUT}/{n}.png')
cellw,cellh,lab=432,720,44
sheet=Image.new('RGB',(cellw*4,(cellh+lab)*2),(251,249,245));sd=ImageDraw.Draw(sheet)
for i,(im,label) in enumerate(zip(imgs,labels)):
 x,y=(i%4)*cellw,(i//4)*(cellh+lab);big=im.resize((cellw,cellh),Image.NEAREST)
 sheet.paste(big,(x,y),big);sd.text((x+cellw//2,y+cellh+lab//2),label,fill=(28,26,24),font=ImageFont.load_default(size=28),anchor='mm')
sheet.save(os.path.expanduser('~/workspace/your_files/sdq-hair-styles-2-contact.png'))
print('styles',len(names),'sheet',sheet.size)
