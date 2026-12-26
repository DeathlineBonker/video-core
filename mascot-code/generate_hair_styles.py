#!/usr/bin/env python3
from PIL import Image, ImageDraw, ImageFont
import os
BASE=os.path.expanduser('~/workspace/your_files/mascot-pixel/mascot-pixel-idle-native.png')
OUT=os.path.expanduser('~/workspace/your_files/sdq-hair-styles');os.makedirs(OUT,exist_ok=True)
HAIR=(30,27,25,255);SOOT=(28,26,24,255);HL=(92,76,62,255);SKIN=(252,214,176,255);SKIND=(232,182,140,255)
base=Image.open(BASE).convert('RGBA')

def clean():
 im=base.copy();d=ImageDraw.Draw(im)
 # remove existing hair/top and side hair, restore forehead and ears
 d.rectangle([44,0,100,24],fill=(0,0,0,0))
 d.rectangle([50,16,56,35],fill=SKIN);d.rectangle([88,16,94,35],fill=SKIN)
 d.polygon([(52,12),(92,12),(94,34),(88,50),(56,50),(50,34)],fill=SKIN)
 d.polygon([(84,14),(92,14),(94,34),(88,50),(82,50)],fill=SKIND)
 # redraw face features potentially covered at top
 d.line([(58,28),(66,27)],fill=SOOT,width=3);d.line([(78,27),(86,28)],fill=SOOT,width=3)
 for x in (60,80):
  d.rectangle([x,31,x+4,37],fill=SOOT);d.rectangle([x,31,x+1,32],fill=(255,255,255,255))
 d.arc([65,37,79,47],20,160,fill=SOOT,width=2)
 d.line([(72,34),(70,40),(74,40)],fill=(205,150,108,255),width=2)
 d.rectangle([54,38,60,41],fill=SKIND);d.rectangle([84,38,90,41],fill=SKIND)
 # ears
 d.rectangle([46,26,52,40],fill=SKIN,outline=SOOT,width=2);d.rectangle([92,26,98,40],fill=SKIN,outline=SOOT,width=2)
 return im

def poly(d,pts):d.polygon(pts,fill=HAIR,outline=SOOT,width=2)
def strands(d,pts):
 for a,b in pts:d.line([a,b],fill=HL,width=2)

def style(name):
 im=clean();d=ImageDraw.Draw(im)
 if name=='spike-kecil':
  poly(d,[(50,24),(52,11),(58,13),(61,6),(67,11),(72,5),(77,11),(83,6),(87,12),(92,10),(94,24),(88,16),(78,13),(64,13),(55,17)])
  for x in (58,66,74,82):poly(d,[(x,13),(x+6,13),(x+3,20)])
  d.rectangle([50,18,55,32],fill=HAIR);d.rectangle([89,18,94,32],fill=HAIR)
  strands(d,[((60,12),(65,15)),((72,11),(77,14)),((83,12),(87,15))])
 elif name=='belah-samping':
  poly(d,[(50,25),(52,10),(64,5),(86,6),(94,13),(94,25),(86,17),(70,14),(57,18)])
  poly(d,[(55,17),(72,12),(88,17),(80,23),(63,21)])
  d.rectangle([50,18,55,33],fill=HAIR);d.rectangle([89,18,94,33],fill=HAIR)
  strands(d,[((59,11),(76,9)),((62,15),(82,13)),((70,18),(86,18))])
 elif name=='belah-tengah':
  poly(d,[(50,27),(52,10),(66,5),(72,11),(79,5),(92,10),(94,27),(88,34),(86,19),(76,14),(72,20),(67,14),(58,19),(56,34)])
  strands(d,[((58,12),(65,16)),((86,12),(79,16)),((63,9),(69,13)),((82,9),(76,13))])
 elif name=='textured-crop':
  poly(d,[(50,23),(54,9),(61,12),(65,7),(71,11),(77,7),(83,11),(89,8),(94,15),(94,23),(87,18),(80,21),(73,17),(66,21),(58,18)])
  for x in (56,64,72,80,86):poly(d,[(x,18),(x+6,18),(x+3,24)])
  d.rectangle([50,18,55,31],fill=HAIR);d.rectangle([89,18,94,31],fill=HAIR)
  strands(d,[((59,13),(64,16)),((70,12),(75,15)),((82,13),(87,16))])
 elif name=='buzz-cut':
  poly(d,[(52,20),(55,10),(65,7),(82,7),(91,11),(93,20),(86,15),(60,15)])
  d.rectangle([51,17,55,29],fill=HAIR);d.rectangle([89,17,93,29],fill=HAIR)
  for x in range(57,90,6):d.point((x,12),fill=HL)
 elif name=='slick-back':
  poly(d,[(50,25),(54,9),(68,5),(87,7),(94,14),(94,25),(88,19),(72,16),(57,19)])
  d.rectangle([50,18,55,32],fill=HAIR);d.rectangle([89,18,94,32],fill=HAIR)
  strands(d,[((58,15),(66,9)),((68,14),(76,8)),((78,14),(86,10)),((62,18),(72,13)),((76,17),(88,14))])
 elif name=='wavy-fringe':
  poly(d,[(50,25),(53,10),(64,6),(82,6),(93,12),(94,25),(87,18),(80,23),(73,17),(65,23),(58,18)])
  for x,y in [(56,19),(65,21),(74,19),(83,21)]:d.ellipse([x,y,x+10,y+8],fill=HAIR)
  d.rectangle([50,18,55,33],fill=HAIR);d.rectangle([89,18,94,33],fill=HAIR)
  strands(d,[((59,12),(67,10)),((72,11),(80,10)),((61,20),(67,23)),((76,20),(82,23))])
 elif name=='shaggy-panjang':
  poly(d,[(49,38),(51,12),(63,5),(84,6),(94,14),(95,38),(89,43),(87,24),(79,16),(72,23),(65,16),(57,24),(55,43)])
  for x in (58,66,74,82):poly(d,[(x,15),(x+7,15),(x+3,25)])
  strands(d,[((57,13),(61,22)),((68,11),(70,19)),((79,11),(77,19)),((88,14),(86,24))])
 return im

names=['spike-kecil','belah-samping','belah-tengah','textured-crop','buzz-cut','slick-back','wavy-fringe','shaggy-panjang']
labels=['1 Spike kecil','2 Belah samping','3 Belah tengah','4 Textured crop','5 Buzz cut','6 Slick back','7 Wavy fringe','8 Shaggy panjang']
imgs=[]
for n in names:
 im=style(n);imgs.append(im);im.save(f'{OUT}/{n}-native.png');im.resize((432,720),Image.NEAREST).save(f'{OUT}/{n}.png')
cellw,cellh,lab=432,720,44
sheet=Image.new('RGB',(cellw*4,(cellh+lab)*2),(251,249,245));sd=ImageDraw.Draw(sheet)
for i,(im,label) in enumerate(zip(imgs,labels)):
 x,y=(i%4)*cellw,(i//4)*(cellh+lab)
 sheet.paste(im.resize((cellw,cellh),Image.NEAREST),(x,y),im.resize((cellw,cellh),Image.NEAREST))
 sd.text((x+cellw//2,y+cellh+lab//2),label,fill=(28,26,24),font=ImageFont.load_default(size=28),anchor='mm')
sheet.save(os.path.expanduser('~/workspace/your_files/sdq-hair-styles-contact.png'))
print('styles',len(names),'sheet',sheet.size)
