#!/usr/bin/env python3
from PIL import Image, ImageDraw, ImageFont
import os
BASE=os.path.expanduser('~/workspace/your_files/mascot-pixel/mascot-pixel-idle-native.png')
OUT=os.path.expanduser('~/workspace/your_files/sdq-hair-styles-3');os.makedirs(OUT,exist_ok=True)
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
 if name=='pompadour':
  d.rectangle([50,17,56,31],fill=HAIR);d.rectangle([88,17,94,31],fill=HAIR)
  d.rounded_rectangle([52,2,94,22],radius=9,fill=HAIR,outline=SOOT,width=2)
  poly(d,[(54,18),(64,12),(82,12),(92,18),(86,22),(60,22)])
  lines(d,[((58,10),(72,5)),((66,15),(84,9)),((78,17),(90,13))])
 elif name=='bowl-cut':
  d.pieslice([46,-8,98,34],180,360,fill=HAIR,outline=SOOT,width=2)
  d.rectangle([48,13,96,20],fill=HAIR)
  d.line([(48,20),(96,20)],fill=SOOT,width=2)
  lines(d,[((58,8),(66,15)),((76,7),(82,15))],w=1)
 elif name=='two-block':
  d.rectangle([50,18,57,32],fill=(82,72,62,255));d.rectangle([87,18,94,32],fill=(82,72,62,255))
  poly(d,[(52,19),(56,8),(70,5),(86,7),(93,14),(92,21),(84,17),(76,22),(68,16),(60,21)])
  lines(d,[((60,12),(70,10)),((76,11),(86,14))])
 elif name=='anime-curtain':
  poly(d,[(48,38),(50,12),(62,5),(72,14),(82,5),(94,12),(96,38),(89,30),(87,18),(79,13),(72,26),(65,13),(57,18),(55,30)])
  poly(d,[(57,16),(66,14),(64,28),(58,24)]);poly(d,[(78,14),(87,16),(86,24),(80,28)])
  lines(d,[((56,12),(63,17)),((88,12),(81,17))])
 elif name=='ponytail':
  poly(d,[(51,22),(55,10),(68,6),(84,7),(93,13),(93,22),(86,16),(59,16)])
  poly(d,[(90,10),(100,16),(98,54),(92,62),(90,34)])
  d.ellipse([86,7,96,17],fill=(63,82,68,255),outline=SOOT,width=2)
  lines(d,[((58,13),(68,10)),((76,11),(86,14)),((95,22),(94,48))])
 elif name=='afro':
  for x,y,r in [(44,10,20),(52,2,22),(66,0,24),(80,3,20),(86,12,18),(48,18,16),(82,18,16)]:
   d.ellipse([x,y,x+r,y+r],fill=HAIR,outline=SOOT,width=2)
  for x,y in [(54,12),(66,8),(78,11),(88,19),(58,20)]:d.arc([x,y,x+9,y+8],180,360,fill=HL,width=2)
 elif name=='mohawk':
  d.rectangle([50,17,58,31],fill=SKIND);d.rectangle([86,17,94,31],fill=SKIND)
  poly(d,[(64,20),(65,6),(69,12),(72,0),(76,11),(80,4),(81,20),(75,16),(69,16)])
  lines(d,[((69,13),(72,6)),((76,13),(79,8))])
 elif name=='samurai-chonmage':
  poly(d,[(51,23),(55,11),(68,7),(84,8),(93,14),(93,23),(86,17),(59,17)])
  d.rectangle([50,17,56,32],fill=HAIR);d.rectangle([88,17,94,32],fill=HAIR)
  d.rounded_rectangle([66,0,80,10],radius=4,fill=HAIR,outline=SOOT,width=2)
  poly(d,[(68,4),(58,0),(72,1),(84,0),(78,6)])
  lines(d,[((58,14),(68,11)),((78,11),(87,15))])
 return im
names=['pompadour','bowl-cut','two-block','anime-curtain','ponytail','afro','mohawk','samurai-chonmage']
labels=['1 Pompadour','2 Bowl cut','3 Two-block','4 Anime curtain','5 Ponytail','6 Afro','7 Mohawk','8 Samurai chonmage']
imgs=[]
for n in names:
 im=style(n);imgs.append(im);im.save(f'{OUT}/{n}-native.png');im.resize((432,720),Image.NEAREST).save(f'{OUT}/{n}.png')
cellw,cellh,lab=432,720,44
sheet=Image.new('RGB',(cellw*4,(cellh+lab)*2),(251,249,245));sd=ImageDraw.Draw(sheet)
for i,(im,label) in enumerate(zip(imgs,labels)):
 x,y=(i%4)*cellw,(i//4)*(cellh+lab);big=im.resize((cellw,cellh),Image.NEAREST)
 sheet.paste(big,(x,y),big);sd.text((x+cellw//2,y+cellh+lab//2),label,fill=(28,26,24),font=ImageFont.load_default(size=28),anchor='mm')
sheet.save(os.path.expanduser('~/workspace/your_files/sdq-hair-styles-3-contact.png'))
print('styles',len(names),'sheet',sheet.size)
