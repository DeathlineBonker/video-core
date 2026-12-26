#!/usr/bin/env python3
"""Clean subtle 3/4 SDQ from saved sprite identity. Image preview only."""
from PIL import Image, ImageDraw, ImageFont
import os, math
W,H=160,254
P={'soot':(28,26,24,255),'hair':(30,27,25,255),'hair_l':(74,64,56,255),'fade1':(105,88,72,255),'fade2':(150,122,96,255),'fade3':(190,156,124,255),'skin':(252,214,176,255),'skin_d':(232,182,140,255),'skin_dd':(205,150,108,255),'sage':(63,82,68,255),'sage_d':(43,59,48,255),'sage_l':(104,128,108,255),'cream':(246,241,230,255),'cream_d':(218,208,188,255),'cream_dd':(188,174,150,255),'paper':(251,249,245,255),'brown':(128,88,52,255),'red':(176,76,60,255),'white':(255,255,255,255)}
OUT=os.path.expanduser('~/workspace/your_files/sdq-clean34');os.makedirs(OUT,exist_ok=True)
def thick(d,a,b,w,c):
 s=max(abs(b[0]-a[0]),abs(b[1]-a[1]),1);r=w//2
 for i in range(s+1):
  x=round(a[0]+(b[0]-a[0])*i/s);y=round(a[1]+(b[1]-a[1])*i/s);d.rectangle([x-r,y-r,x+r,y+r],fill=c)
def hand(d,c):
 x,y=c;d.rectangle([x-5,y-5,x+5,y+5],fill=P['skin'],outline=P['soot'],width=2)
 for dx in(-4,-1,2):d.rectangle([x+dx,y+4,x+dx+2,y+9],fill=P['skin'],outline=P['soot'])
def arm(d,sh,el,wr,watch=False,brace=False):
 thick(d,sh,el,17,P['soot']);thick(d,sh,el,13,P['sage']);thick(d,el,wr,13,P['soot']);thick(d,el,wr,9,P['skin'])
 dx,dy=wr[0]-el[0],wr[1]-el[1];L=max(math.hypot(dx,dy),1);ax,ay=round(wr[0]-dx/L*10),round(wr[1]-dy/L*10)
 if watch:d.rectangle([ax-5,ay-4,ax+5,ay+3],fill=P['paper'],outline=P['soot'],width=2);d.point((ax,ay-1),fill=P['red'])
 if brace:
  d.rectangle([ax-5,ay-2,ax+5,ay+2],fill=P['brown'])
  for dx,c in[(-4,'red'),(0,'cream'),(3,'sage_l')]:d.rectangle([ax+dx,ay-2,ax+dx+2,ay+2],fill=P[c])
 hand(d,wr)
GL={'S':["01111","10000","10000","01110","00001","00001","11110"],'D':["11110","10001","10001","10001","10001","10001","11110"],'Q':["01110","10001","10001","10001","10101","10010","01101"]}
def draw(dirn):
 # dirn -1 look left, 0 front, 1 look right; subtle only
 img=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(img);cx=80
 # relaxed asymmetric arms: near arm slightly forward/lower
 if dirn==0: arms=[((54,68),(46,86),(48,124),True,False),((106,68),(114,86),(112,124),False,True)]
 elif dirn>0: arms=[((56,68),(50,88),(54,126),True,False),((104,66),(116,84),(124,118),False,True)]
 else: arms=[((56,66),(44,84),(36,118),True,False),((104,68),(110,88),(106,126),False,True)]
 # shoes, weight leg straight, other relaxed offset
 d.rectangle([56,216,80,228],fill=P['soot']);d.rectangle([56,226,80,230],fill=P['cream_d'])
 d.rectangle([84+dirn*2,216,108+dirn*2,228],fill=P['soot']);d.rectangle([84+dirn*2,226,108+dirn*2,230],fill=P['cream_d'])
 for x in(62,90+dirn*2):
  for i in range(3):d.line([(x+i*5,218),(x+3+i*5,222)],fill=P['paper'],width=2)
 arm(d,*arms[0][:3],watch=arms[0][3],brace=arms[0][4])
 # cargo: slight taper, center seam shifted with turn
 d.polygon([(54,112),(106,112),(104,216),(84,216),(80+dirn*2,150),(76,216),(56,216)],fill=P['cream'],outline=P['soot'],width=2)
 d.polygon([(92,112),(106,112),(104,216),(96,216)],fill=P['cream_d'])
 d.rectangle([54,112,106,121],fill=P['cream_d'],outline=P['soot'],width=2)
 for x in(62,80,96):d.rectangle([x,112,x+4,121],fill=P['cream_dd'],outline=P['soot'])
 for x in(54,90):
  d.rectangle([x,150,x+16,176],fill=P['cream_d'],outline=P['soot'],width=2);d.rectangle([x,150,x+16,158],fill=P['cream'],outline=P['soot'],width=2);d.rectangle([x+6,153,x+9,156],fill=P['soot'])
 d.rectangle([56,206,76,214],fill=P['cream_d'],outline=P['soot'],width=2);d.rectangle([84,206,104,214],fill=P['cream_d'],outline=P['soot'],width=2)
 # shirt with one side plane, shoulders gently uneven
 sy=2 if dirn!=0 else 0
 d.polygon([(56,56+sy),(104,56-sy),(108,114),(52,114)],fill=P['sage'],outline=P['soot'],width=2)
 if dirn>=0:d.polygon([(92,54),(104,56-sy),(108,114),(96,114)],fill=P['sage_d'])
 else:d.polygon([(56,56+sy),(68,54),(64,114),(52,114)],fill=P['sage_d'])
 d.arc([68,50,92,68],0,180,fill=P['soot'],width=3);d.line([(53,108),(107,108)],fill=P['sage_l'],width=2)
 tx=cx+dirn*3-19
 for li,ch in enumerate('SDQ'):
  for gy,row in enumerate(GL[ch]):
   for gx,b in enumerate(row):
    if b=='1':x=tx+li*14+gx*2;y=76+gy*2;d.rectangle([x,y,x+1,y+1],fill=P['paper'])
 arm(d,*arms[1][:3],watch=arms[1][3],brace=arms[1][4])
 # neck/head shifted only 3px for turn; far ear smaller
 hx=cx+dirn*3
 d.rectangle([hx-8,46,hx+8,60],fill=P['skin_d'],outline=P['soot'],width=2)
 if dirn<=0:d.rectangle([hx-26,27,hx-20,40],fill=P['skin'],outline=P['soot'],width=2)
 if dirn>=0:d.rectangle([hx+20,27,hx+26,40],fill=P['skin'],outline=P['soot'],width=2)
 d.polygon([(hx-20,10),(hx+20,10),(hx+22,34),(hx+15,50),(hx-15,50),(hx-22,34)],fill=P['skin'],outline=P['soot'],width=2)
 # side plane shading on turn side
 if dirn>0:d.polygon([(hx+12,14),(hx+20,14),(hx+22,34),(hx+15,50),(hx+10,50)],fill=P['skin_d'])
 if dirn<0:d.polygon([(hx-20,14),(hx-12,14),(hx-10,50),(hx-15,50),(hx-22,34)],fill=P['skin_d'])
 # Sasuke short: sleek crown, center-part fringe, neat side locks, short back spikes
 HA=(24,26,38,255); HB=(42,48,70,255); HC=(70,82,116,255)
 # short back spikes (ducktail) behind crown
 for pts in [[(hx-16,12),(hx-22,8),(hx-10,5)],[(hx-8,6),(hx-11,1),(hx+1,3)],[(hx+4,4),(hx+7,0),(hx+14,5)],[(hx+15,9),(hx+22,7),(hx+21,16)]]:
  d.polygon(pts,fill=HA)
 # smooth crown dome
 d.polygon([(hx-23,28),(hx-24,16),(hx-19,7),(hx-10,2),(hx,1),(hx+11,2),(hx+19,7),(hx+24,16),(hx+23,28),(hx+16,22),(hx+9,26),(hx+2,20),(hx-4,26),(hx-12,21),(hx-18,26)],fill=HA)
 # center-part fringe: two swept curtains, points at temples/center
 d.polygon([(hx-23,28),(hx-21,13),(hx-9,8),(hx-1,13),(hx-4,22),(hx-9,17),(hx-13,28),(hx-17,21)],fill=HA)
 d.polygon([(hx+23,28),(hx+21,13),(hx+9,8),(hx+1,13),(hx+4,22),(hx+9,17),(hx+13,28),(hx+17,21)],fill=HA)
 # neat side locks to jaw, tapered, not blocks
 for side in (-1,1):
  d.polygon([(hx+side*25,15),(hx+side*17,18),(hx+side*18,34),(hx+side*21,47),(hx+side*25,35)],fill=HA)
  d.polygon([(hx+side*21,20),(hx+side*19,22),(hx+side*20,34),(hx+side*22,42)],fill=HB)
 # clean highlight bands (no scratch lines)
 d.polygon([(hx-16,9),(hx-6,5),(hx-9,11),(hx-17,14)],fill=HB)
 d.polygon([(hx+5,5),(hx+15,8),(hx+10,12),(hx+3,10)],fill=HB)
 d.line([(hx-13,10),(hx-7,7)],fill=HC,width=2)
 d.line([(hx+7,8),(hx+13,10)],fill=HC,width=2)
 fx=hx+dirn*4
 d.line([(fx-14,29),(fx-6,28)],fill=P['soot'],width=2);d.line([(fx+6,27),(fx+14,28)],fill=P['soot'],width=3)
 for x in(fx-12,fx+8):d.rectangle([x,31,x+4,37],fill=P['soot']);d.rectangle([x,31,x+1,32],fill=P['white'])
 d.line([(fx,34),(fx-2,40),(fx+2,40)],fill=P['skin_dd'],width=2)
 d.arc([fx-7,37,fx+7,47],20,160,fill=P['soot'],width=2)
 d.rectangle([fx-18,38,fx-12,41],fill=P['skin_d']);d.rectangle([fx+12,38,fx+18,41],fill=P['skin_d'])
 out=Image.new('RGBA',(W,H),(0,0,0,0));out.alpha_composite(img,(0,14));return out
names=[(-1,'look-left'),(0,'front'),(1,'look-right')];sprites=[]
for dirn,name in names:
 s=draw(dirn);sprites.append((name,s));s.save(f'{OUT}/sdq-{name}-native.png');s.resize((W*4,H*4),Image.NEAREST).save(f'{OUT}/sdq-{name}.png')
sheet=Image.new('RGB',(W*4*3,H*4+48),P['paper'][:3]);sd=ImageDraw.Draw(sheet)
for i,(name,s) in enumerate(sprites):
 sheet.paste(s.resize((W*4,H*4),Image.NEAREST),(i*W*4,0),s.resize((W*4,H*4),Image.NEAREST))
 sd.text((i*W*4+W*2,H*4+24),name,fill=P['soot'][:3],font=ImageFont.load_default(size=28),anchor='mm')
sheet.save(os.path.expanduser('~/workspace/your_files/sdq-clean34-contact.png'))
print('done',sheet.size)
