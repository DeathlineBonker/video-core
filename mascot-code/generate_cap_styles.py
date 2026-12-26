#!/usr/bin/env python3
from PIL import Image, ImageDraw, ImageFont
import os
BASE=os.path.expanduser('~/workspace/your_files/mascot-pixel/mascot-pixel-idle-native.png')
OUT=os.path.expanduser('~/workspace/your_files/sdq-cap-styles');os.makedirs(OUT,exist_ok=True)
SOOT=(28,26,24,255);SKIN=(252,214,176,255);SKIND=(232,182,140,255);HAIR=(30,27,25,255)
SAGE=(63,82,68,255);SAGED=(43,60,48,255);CREAM=(244,240,232,255);CREAMD=(214,204,184,255)
BLACK=(34,34,36,255);BLACKD=(18,18,20,255);WHITE=(251,249,245,255);TAN=(190,164,124,255);RUST=(166,92,62,255)
base=Image.open(BASE).convert('RGBA')
def clean():
 im=base.copy();d=ImageDraw.Draw(im)
 d.rectangle([38,0,106,26],fill=(0,0,0,0))
 d.polygon([(52,12),(92,12),(94,34),(88,50),(56,50),(50,34)],fill=SKIN)
 d.polygon([(84,14),(92,14),(94,34),(88,50),(82,50)],fill=SKIND)
 # short side hair under cap
 d.rectangle([49,20,55,34],fill=HAIR);d.rectangle([89,20,95,34],fill=HAIR)
 d.line([(58,28),(66,27)],fill=SOOT,width=3);d.line([(78,27),(86,28)],fill=SOOT,width=3)
 for x in (60,80):
  d.rectangle([x,31,x+4,37],fill=SOOT);d.rectangle([x,31,x+1,32],fill=(255,255,255,255))
 d.arc([65,37,79,47],20,160,fill=SOOT,width=2)
 d.line([(72,34),(70,40),(74,40)],fill=(205,150,108,255),width=2)
 d.rectangle([54,38,60,41],fill=SKIND);d.rectangle([84,38,90,41],fill=SKIND)
 d.rectangle([46,26,52,40],fill=SKIN,outline=SOOT,width=2);d.rectangle([92,26,98,40],fill=SKIN,outline=SOOT,width=2)
 return im
def dome(d,c,cd,y=4,h=20):
 d.pieslice([48,y-8,96,y+h+8],180,360,fill=c,outline=SOOT,width=2)
 d.rectangle([48,y+10,96,y+h],fill=c)
 d.line([(48,y+h),(96,y+h)],fill=SOOT,width=2)
 d.polygon([(82,y),(96,y+10),(96,y+h),(84,y+h)],fill=cd)
 d.line([(72,y-3),(72,y+h)],fill=cd,width=2)
 d.line([(58,y+2),(56,y+h)],fill=cd,width=2);d.line([(86,y+2),(88,y+h)],fill=cd,width=2)
 d.ellipse([68,y-6,76,y+2],fill=cd,outline=SOOT,width=2)
def brim(d,c,cd,y=18):
 d.polygon([(52,y),(92,y),(104,y+8),(98,y+13),(46,y+13),(40,y+8)],fill=c,outline=SOOT,width=2)
 d.polygon([(84,y),(92,y),(104,y+8),(98,y+13),(84,y+13)],fill=cd)
 d.line([(48,y+9),(96,y+9)],fill=cd,width=2)
def text_sdq(d,c=WHITE,y=11):
 # tiny pixel letters
 for i,ch in enumerate('SDQ'):
  x=61+i*9
  pts={'S':[(1,0),(2,0),(0,1),(1,2),(2,2),(3,3),(0,4),(1,4),(2,4)],'D':[(0,0),(0,4),(1,0),(2,1),(2,3),(1,4)],'Q':[(1,0),(2,0),(0,1),(3,1),(0,3),(3,3),(1,4),(2,4),(3,5)]}[ch]
  for px,py in pts:d.rectangle([x+px*2,y+py*2,x+px*2+1,y+py*2+1],fill=c)
def style(name):
 im=clean();d=ImageDraw.Draw(im)
 if name=='sage-baseball-sdq':
  dome(d,SAGE,SAGED);brim(d,SAGED,SAGE);text_sdq(d)
 elif name=='black-snapback':
  dome(d,BLACK,BLACKD,y=2,h=21);brim(d,BLACK,BLACKD,y=19)
  d.rectangle([64,10,80,18],fill=WHITE,outline=SOOT,width=2);text_sdq(d,SAGED,y=10)
 elif name=='cream-dad-cap':
  dome(d,CREAM,CREAMD,y=6,h=18);brim(d,CREAMD,TAN,y=20)
  d.ellipse([66,12,78,20],fill=SAGE,outline=SOOT,width=2)
 elif name=='backward-cap':
  dome(d,SAGE,SAGED)
  d.polygon([(50,20),(38,24),(34,31),(48,29)],fill=SAGED,outline=SOOT,width=2)
  d.rectangle([54,20,90,27],fill=CREAM,outline=SOOT,width=2)
  for x in range(58,88,6):d.rectangle([x,22,x+2,25],fill=SAGED)
  # fringe visible front
  for x in range(56,88,6):d.polygon([(x,27),(x+5,27),(x+2,33)],fill=HAIR)
 elif name=='trucker-cap':
  dome(d,WHITE,CREAMD);d.polygon([(48,12),(72,4),(72,24),(48,24)],fill=SAGE)
  d.line([(72,4),(72,24)],fill=SOOT,width=2)
  for x in range(76,94,5):d.line([(x,10),(x,23)],fill=CREAMD,width=1)
  for y in range(12,23,5):d.line([(74,y),(95,y)],fill=CREAMD,width=1)
  brim(d,SAGE,SAGED);text_sdq(d,y=11)
 elif name=='five-panel':
  d.polygon([(50,22),(54,8),(66,4),(82,4),(92,10),(94,22)],fill=TAN,outline=SOOT,width=2)
  d.polygon([(82,4),(92,10),(94,22),(84,22)],fill=(160,134,98,255))
  d.line([(58,7),(58,22)],fill=(160,134,98,255),width=2);d.line([(86,8),(86,22)],fill=(160,134,98,255),width=2)
  d.rectangle([64,11,80,19],fill=SAGE,outline=SOOT,width=2);text_sdq(d,y=11)
  brim(d,TAN,(160,134,98,255))
 elif name=='bucket-hat':
  d.polygon([(54,20),(58,6),(86,6),(90,20)],fill=SAGE,outline=SOOT,width=2)
  d.polygon([(82,6),(86,6),(90,20),(84,20)],fill=SAGED)
  d.rectangle([54,15,90,20],fill=SAGED)
  d.polygon([(54,20),(90,20),(102,25),(97,30),(47,30),(42,25)],fill=SAGE,outline=SOOT,width=2)
  d.line([(47,26),(97,26)],fill=SAGED,width=2);text_sdq(d,y=8)
 elif name=='rust-corduroy':
  dome(d,RUST,(132,70,46,255))
  for x in range(54,94,6):d.line([(x,6),(x-2,22)],fill=(132,70,46,255),width=1)
  brim(d,(132,70,46,255),RUST)
  d.ellipse([66,11,78,19],fill=CREAM,outline=SOOT,width=2)
 return im
names=['sage-baseball-sdq','black-snapback','cream-dad-cap','backward-cap','trucker-cap','five-panel','bucket-hat','rust-corduroy']
labels=['1 Sage baseball SDQ','2 Black snapback','3 Cream dad cap','4 Backward cap','5 Trucker cap','6 Five panel','7 Bucket hat','8 Rust corduroy']
imgs=[]
for n in names:
 im=style(n);imgs.append(im);im.save(f'{OUT}/{n}-native.png');im.resize((432,720),Image.NEAREST).save(f'{OUT}/{n}.png')
cellw,cellh,lab=432,720,44
sheet=Image.new('RGB',(cellw*4,(cellh+lab)*2),(251,249,245));sd=ImageDraw.Draw(sheet)
for i,(im,label) in enumerate(zip(imgs,labels)):
 x,y=(i%4)*cellw,(i//4)*(cellh+lab);big=im.resize((cellw,cellh),Image.NEAREST)
 sheet.paste(big,(x,y),big);sd.text((x+cellw//2,y+cellh+lab//2),label,fill=(28,26,24),font=ImageFont.load_default(size=28),anchor='mm')
sheet.save(os.path.expanduser('~/workspace/your_files/sdq-cap-styles-contact.png'))
print('styles',len(names),'sheet',sheet.size)
