#!/usr/bin/env python3
"""SDQ total posture overhaul: natural relaxed anatomy, Sasuke short hair."""
from PIL import Image, ImageDraw, ImageFont
import os, math
W,H=180,264
P={'soot':(28,26,24,255),'skin':(252,214,176,255),'skin_d':(232,182,140,255),'skin_dd':(205,150,108,255),
'sage':(63,82,68,255),'sage_d':(43,59,48,255),'sage_l':(104,128,108,255),
'cream':(246,241,230,255),'cream_d':(218,208,188,255),'cream_dd':(188,174,150,255),
'paper':(251,249,245,255),'brown':(128,88,52,255),'red':(176,76,60,255),'white':(255,255,255,255)}
HA=(24,26,38,255);HB=(42,48,70,255);HC=(70,82,116,255)
OUT=os.path.expanduser('~/workspace/your_files/sdq-overhaul');os.makedirs(OUT,exist_ok=True)
GL={'S':["01111","10000","10000","01110","00001","00001","11110"],'D':["11110","10001","10001","10001","10001","10001","11110"],'Q':["01110","10001","10001","10001","10101","10010","01101"]}

def limb(d,a,b,w1,w2,fill,outline=True):
    dx,dy=b[0]-a[0],b[1]-a[1];L=max(math.hypot(dx,dy),1);nx,ny=-dy/L,dx/L
    pts=[(a[0]+nx*w1/2,a[1]+ny*w1/2),(b[0]+nx*w2/2,b[1]+ny*w2/2),(b[0]-nx*w2/2,b[1]-ny*w2/2),(a[0]-nx*w1/2,a[1]-ny*w1/2)]
    if outline:d.polygon([(x+ (1 if x>= (a[0]+b[0])/2 else -1),y) for x,y in pts],fill=P['soot'])
    d.polygon(pts,fill=fill)
    # joint caps
    for c,w in [(a,w1),(b,w2)]:
        d.ellipse([c[0]-w/2,c[1]-w/2,c[0]+w/2,c[1]+w/2],fill=fill)

def hand(d,c,flip=1):
    x,y=c
    d.polygon([(x-6,y-6),(x+6,y-6),(x+7,y+3),(x+3,y+10),(x-4,y+9),(x-7,y+2)],fill=P['skin'],outline=P['soot'],width=2)
    for dx in(-3,0,3):d.line([(x+dx,y+3),(x+dx,y+8)],fill=P['skin_dd'],width=1)
    d.polygon([(x+flip*6,y-2),(x+flip*11,y+2),(x+flip*6,y+5)],fill=P['skin'],outline=P['soot'])

def shoe(d,c,flip=1):
    x,y=c
    d.polygon([(x-13,y-8),(x+13,y-8),(x+17,y),(x+17,y+6),(x-14,y+6)],fill=P['soot'])
    d.rectangle([x-14,y+6,x+17,y+10],fill=P['cream_d'])
    for i in range(3):d.line([(x-5+i*6,y-5),(x-2+i*6,y-1)],fill=P['paper'],width=2)

def draw(dirn):
    img=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(img)
    cx=90; lean=dirn*4
    # --- legs first (far leg darker, bent, feet apart, weight shift) ---
    hipL=(cx-16,132);hipR=(cx+16,130)
    kneeL=(cx-20,178);ankL=(cx-24,226)
    kneeR=(cx+18,176);ankR=(cx+28,222)  # relaxed leg, heel slightly raised via shoe offset
    # far/relaxed leg
    limb(d,hipR,kneeR,30,24,P['cream_d']);limb(d,kneeR,ankR,24,19,P['cream_d'])
    limb(d,hipL,kneeL,32,25,P['cream']);limb(d,kneeL,ankL,25,20,P['cream'])
    # cuffs
    for a in (ankL,ankR):d.rectangle([a[0]-11,a[1]-12,a[0]+11,a[1]-4],fill=P['cream_d'],outline=P['soot'],width=2)
    # cargo pockets following thigh angle
    for hip,knee,side in [(hipL,kneeL,-1),(hipR,kneeR,1)]:
        px=(hip[0]+knee[0])//2+side*8;py=(hip[1]+knee[1])//2
        d.polygon([(px-11,py-14),(px+11,py-12),(px+10,py+14),(px-10,py+12)],fill=P['cream_d'],outline=P['soot'],width=2)
        d.polygon([(px-11,py-14),(px+11,py-12),(px+11,py-5),(px-11,py-7)],fill=P['cream'],outline=P['soot'],width=2)
        d.rectangle([px-2,py-11,px+2,py-7],fill=P['soot'])
    shoe(d,(ankL[0]-2,238),-1);shoe(d,(ankR[0]+2,234),1)
    # pelvis / belt, tilted opposite shoulders
    d.polygon([(cx-30,118),(cx+30,116),(cx+28,140),(cx-28,142)],fill=P['cream'],outline=P['soot'],width=2)
    d.polygon([(cx-30,118),(cx+30,116),(cx+30,126),(cx-30,128)],fill=P['cream_d'],outline=P['soot'],width=2)
    for x in(cx-20,cx,cx+20):d.rectangle([x,117,x+5,127],fill=P['cream_dd'],outline=P['soot'])
    d.rectangle([cx-4,118,cx+5,126],fill=P['soot'])
    # pockets hands hint
    d.line([(cx-28,128),(cx-18,140)],fill=P['cream_dd'],width=3);d.line([(cx+28,126),(cx+18,138)],fill=P['cream_dd'],width=3)
    # --- far arm (behind torso) ---
    shF=(cx-34+lean,74);elF=(cx-48,104);wrF=(cx-42,136)
    limb(d,shF,elF,17,14,P['sage_d']);limb(d,elF,wrF,13,11,P['skin_d'])
    d.rectangle([wrF[0]-7,wrF[1]-12,wrF[0]+7,wrF[1]-5],fill=P['paper'],outline=P['soot'],width=2) # watch
    hand(d,wrF,-1)
    # --- torso: tapered, sloped shoulders, slight lean, shirt drape ---
    d.polygon([(cx-36+lean,70),(cx-18+lean,60),(cx+20+lean,59),(cx+38+lean,72),(cx+33,122),(cx+10,128),(cx-24,127),(cx-34,120)],fill=P['sage'],outline=P['soot'],width=2)
    # side plane
    if dirn>=0:d.polygon([(cx+18+lean,60),(cx+38+lean,72),(cx+33,122),(cx+20,126)],fill=P['sage_d'])
    else:d.polygon([(cx-36+lean,70),(cx-18+lean,60),(cx-20,127),(cx-34,120)],fill=P['sage_d'])
    # folds
    for pts in [[(cx-24,96),(cx-18,118)],[(cx+24,94),(cx+20,116)],[(cx-6,112),(cx+8,114)]]:
        d.line(pts,fill=P['sage_d'],width=2)
    d.line([(cx-33,119),(cx+32,121)],fill=P['sage_l'],width=2)
    # collar
    d.arc([cx-16+lean,52,cx+16+lean,74],0,180,fill=P['soot'],width=4)
    d.arc([cx-13+lean,54,cx+13+lean,72],0,180,fill=P['sage_d'],width=3)
    # SDQ following chest
    tx=cx+lean-21
    for li,ch in enumerate('SDQ'):
        for gy,row in enumerate(GL[ch]):
            for gx,b in enumerate(row):
                if b=='1':
                    x=tx+li*15+gx*2;y=82+gy*2+(gx//3)
                    d.rectangle([x,y,x+1,y+1],fill=P['paper'])
    # --- near arm: bent, hand near pocket, relaxed ---
    shN=(cx+36+lean,72);elN=(cx+52,102);wrN=(cx+38,132)
    limb(d,shN,elN,18,15,P['sage']);limb(d,elN,wrN,13,11,P['skin'])
    # sleeve cuff
    d.line([(elN[0]-9,elN[1]-6),(elN[0]+7,elN[1]+4)],fill=P['sage_d'],width=4)
    # bracelet
    bx,by=wrN[0]+4,wrN[1]-10
    d.rectangle([bx-7,by-3,bx+7,by+3],fill=P['brown'],outline=P['soot'])
    for dx,c in[(-5,'red'),(0,'cream'),(4,'sage_l')]:d.rectangle([bx+dx,by-3,bx+dx+3,by+3],fill=P[c])
    hand(d,wrN,1)
    # --- neck + head ---
    hx=cx+lean+dirn*3
    d.polygon([(hx-9,44),(hx+9,44),(hx+11,64),(hx-11,64)],fill=P['skin_d'],outline=P['soot'],width=2)
    d.polygon([(hx-9,52),(hx+9,52),(hx+10,62),(hx-10,62)],fill=P['skin_dd'])
    if dirn<=0:d.ellipse([hx-27,26,hx-19,42],fill=P['skin'],outline=P['soot'],width=2)
    if dirn>=0:d.ellipse([hx+19,26,hx+27,42],fill=P['skin'],outline=P['soot'],width=2)
    # face: jaw tapered, cheeks
    d.polygon([(hx-21,8),(hx+21,8),(hx+23,30),(hx+16,48),(hx+6,54),(hx-7,54),(hx-17,47),(hx-23,29)],fill=P['skin'],outline=P['soot'],width=2)
    if dirn>0:d.polygon([(hx+13,12),(hx+21,12),(hx+23,30),(hx+16,48),(hx+11,52)],fill=P['skin_d'])
    if dirn<0:d.polygon([(hx-21,12),(hx-13,12),(hx-11,52),(hx-17,47),(hx-23,29)],fill=P['skin_d'])
    # Sasuke short hair: center part, layered spikes short, side locks to jaw
    for pts in [[(hx-18,12),(hx-26,6),(hx-12,3)],[(hx-9,5),(hx-13,-2),(hx+1,2)],[(hx+5,3),(hx+8,-3),(hx+16,4)],[(hx+17,9),(hx+26,6),(hx+24,16)]]:
        d.polygon(pts,fill=HA)
    d.polygon([(hx-24,30),(hx-25,15),(hx-19,6),(hx-9,1),(hx+1,0),(hx+12,1),(hx+20,6),(hx+25,15),(hx+24,30),(hx+17,22),(hx+10,27),(hx+3,20),(hx-3,27),(hx-11,21),(hx-18,27)],fill=HA)
    d.polygon([(hx-24,30),(hx-22,13),(hx-9,7),(hx-1,13),(hx-4,23),(hx-9,17),(hx-14,30),(hx-18,22)],fill=HA)
    d.polygon([(hx+24,30),(hx+22,13),(hx+9,7),(hx+1,13),(hx+4,23),(hx+9,17),(hx+14,30),(hx+18,22)],fill=HA)
    for side in(-1,1):
        d.polygon([(hx+side*26,14),(hx+side*17,18),(hx+side*18,36),(hx+side*21,50),(hx+side*26,37)],fill=HA)
        d.polygon([(hx+side*21,20),(hx+side*19,23),(hx+side*20,36),(hx+side*22,45)],fill=HB)
    d.polygon([(hx-17,9),(hx-6,4),(hx-9,11),(hx-18,14)],fill=HB)
    d.polygon([(hx+5,4),(hx+16,7),(hx+11,12),(hx+3,10)],fill=HB)
    d.line([(hx-14,10),(hx-7,6)],fill=HC,width=2);d.line([(hx+7,7),(hx+14,9)],fill=HC,width=2)
    fx=hx+dirn*5
    d.line([(fx-15,30),(fx-6,29)],fill=P['soot'],width=2);d.line([(fx+6,28),(fx+15,29)],fill=P['soot'],width=3)
    for x in(fx-13,fx+8):d.rectangle([x,32,x+4,38],fill=P['soot']);d.rectangle([x,32,x+1,33],fill=P['white'])
    d.line([(fx,35),(fx-2,41),(fx+2,41)],fill=P['skin_dd'],width=2)
    d.arc([fx-7,38,fx+8,49],20,160,fill=P['soot'],width=2)
    d.rectangle([fx-19,39,fx-13,42],fill=P['skin_d']);d.rectangle([fx+13,39,fx+19,42],fill=P['skin_d'])
    out=Image.new('RGBA',(W,H),(0,0,0,0));out.alpha_composite(img,(0,10));return out

names=[(-1,'look-left'),(0,'front'),(1,'look-right')];sprites=[]
for dirn,name in names:
    s=draw(dirn);sprites.append((name,s));s.save(f'{OUT}/sdq-{name}-native.png');s.resize((W*4,H*4),Image.NEAREST).save(f'{OUT}/sdq-{name}.png')
sheet=Image.new('RGB',(W*4*3,H*4+48),P['paper'][:3]);sd=ImageDraw.Draw(sheet)
for i,(name,s) in enumerate(sprites):
    big=s.resize((W*4,H*4),Image.NEAREST);sheet.paste(big,(i*W*4,0),big)
    sd.text((i*W*4+W*2,H*4+24),name,fill=P['soot'][:3],font=ImageFont.load_default(size=28),anchor='mm')
sheet.save(os.path.expanduser('~/workspace/your_files/sdq-overhaul-contact.png'))
print('done',sheet.size)
