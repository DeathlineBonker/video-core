#!/usr/bin/env python3
"""Detailed pixel mascot v2: 144x240 true pixel grid, saved identity =
sage backward cap (cap style 4) with front fringe, SDQ shirt, long cargo
pants, brighter skin. Variant without cap: shaggy panjang (hair style 8),
saved under your_files/sdq-variants/. Poses = joint coordinates."""
from PIL import Image, ImageDraw, ImageFont
import os

W,H=144,240
PAL={
 'soot':(28,26,24,255),'hair':(30,27,25,255),'hair_l':(74,64,56,255),
 'fade1':(105,88,72,255),'fade2':(150,122,96,255),'fade3':(190,156,124,255),
 'skin':(252,214,176,255),'skin_d':(232,182,140,255),'skin_dd':(205,150,108,255),
 'sage':(63,82,68,255),'sage_d':(43,59,48,255),'sage_l':(104,128,108,255),
 'cream':(246,241,230,255),'cream_d':(218,208,188,255),'cream_dd':(188,174,150,255),
 'paper':(251,249,245,255),'brown':(128,88,52,255),'red':(176,76,60,255),
 'white':(255,255,255,255),
}
OUT=os.path.expanduser('~/workspace/your_files/mascot-pixel'); os.makedirs(OUT,exist_ok=True)

def thick(d,p1,p2,w,c):
    steps=max(abs(p2[0]-p1[0]),abs(p2[1]-p1[1]),1); r=w//2
    for i in range(steps+1):
        x=round(p1[0]+(p2[0]-p1[0])*i/steps); y=round(p1[1]+(p2[1]-p1[1])*i/steps)
        d.rectangle([x-r,y-r,x+r,y+r],fill=c)
def dash(d,p1,p2,c):
    steps=max(abs(p2[0]-p1[0]),abs(p2[1]-p1[1]),1)
    for i in range(steps+1):
        if i%6<3:
            x=round(p1[0]+(p2[0]-p1[0])*i/steps); y=round(p1[1]+(p2[1]-p1[1])*i/steps)
            d.rectangle([x,y,x+1,y+1],fill=c)
def hand(d,c):
    x,y=c
    d.rectangle([x-6,y-6,x+6,y+6],fill=PAL['skin'],outline=PAL['soot'],width=2)
    for dx in (-5,-2,1,4): d.rectangle([x+dx,y+5,x+dx+2,y+10],fill=PAL['skin'],outline=PAL['soot'])
    d.rectangle([x-8,y,x-6,y+5],fill=PAL['skin'],outline=PAL['soot'])
def arm(d,sh,el,wr,watch=False,bracelet=False):
    thick(d,sh,el,18,PAL['soot']); thick(d,sh,el,14,PAL['sage'])
    thick(d,(sh[0],sh[1]+4),(el[0],el[1]+4),5,PAL['sage_d'])
    thick(d,el,wr,14,PAL['soot']); thick(d,el,wr,10,PAL['skin'])
    thick(d,(el[0]+3,el[1]),(wr[0]+3,wr[1]),3,PAL['skin_d'])
    import math
    dx,dy=wr[0]-el[0],wr[1]-el[1]; L=max(math.hypot(dx,dy),1)
    ax,ay=round(wr[0]-dx/L*11),round(wr[1]-dy/L*11)
    if watch:
        d.rectangle([ax-6,ay-3,ax+6,ay+3],fill=PAL['soot'])
        d.rectangle([ax-4,ay-5,ax+4,ay+3],fill=PAL['paper'],outline=PAL['soot'],width=2)
        d.point((ax,ay-1),fill=PAL['red'])
    if bracelet:
        d.rectangle([ax-6,ay-2,ax+6,ay+2],fill=PAL['brown'])
        for ddx,c in [(-5,'red'),(-1,'cream'),(3,'sage_l')]:
            d.rectangle([ax+ddx,ay-2,ax+ddx+2,ay+2],fill=PAL[c])
    hand(d,wr)

POSES={
 'idle':((38,92),(36,122),(106,92),(108,122),'smile'),
 'wave':((38,92),(36,122),(114,68),(120,40),'smile'),
 'point':((38,92),(36,122),(116,80),(134,76),'focus'),
 'explain':((32,88),(22,108),(112,88),(122,108),'smile'),
 'think':((38,92),(36,122),(108,96),(92,68),'think'),
 'celebrate':((30,68),(22,40),(114,68),(122,40),'laugh'),
}
# 5x7 pixel glyphs
GLYPH={
'S':["01111","10000","10000","01110","00001","00001","11110"],
'D':["11110","10001","10001","10001","10001","10001","11110"],
'Q':["01110","10001","10001","10001","10101","10010","01101"],
}
def draw(pose):
    le,lw,re,rw,expr=POSES[pose]
    img=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(img)
    # shoes with laces/soles
    for x in (50,80):
        d.rectangle([x,214,x+22,226],fill=PAL['soot'])
        d.rectangle([x,224,x+22,228],fill=PAL['cream_d'])
        for i in range(3): d.line([(x+5+i*5,216),(x+8+i*5,220)],fill=PAL['paper'],width=2)
    arm(d,(46,66),le,lw,watch=True)
    if pose!='think': arm(d,(98,66),re,rw,bracelet=True)
    # long cargo pants
    d.polygon([(46,112),(98,112),(96,214),(76,214),(72,148),(68,214),(48,214)],fill=PAL['cream'],outline=PAL['soot'],width=2)
    d.rectangle([46,112,98,120],fill=PAL['cream_d'],outline=PAL['soot'],width=2)
    for x in (54,68,82): d.rectangle([x,112,x+4,120],fill=PAL['cream_dd'],outline=PAL['soot'])
    d.rectangle([70,114,74,118],fill=PAL['soot'])
    d.line([(72,121),(72,140)],fill=PAL['cream_dd'],width=2)
    for x in (48,84): dash(d,(x,122),(x+8,132),PAL['cream_dd'])
    for x in (46,84): # cargo pockets
        d.rectangle([x,150,x+16,176],fill=PAL['cream_d'],outline=PAL['soot'],width=2)
        d.rectangle([x,150,x+16,158],fill=PAL['cream'],outline=PAL['soot'],width=2)
        dash(d,(x+3,162),(x+13,162),PAL['cream_dd']); dash(d,(x+3,172),(x+13,172),PAL['cream_dd'])
        d.rectangle([x+6,153,x+9,156],fill=PAL['soot'])
    for x in (58,86): d.line([(x,182),(x,204)],fill=PAL['cream_d'],width=2)
    d.rectangle([48,206,68,213],fill=PAL['cream_d'],outline=PAL['soot'],width=2)
    d.rectangle([76,206,96,213],fill=PAL['cream_d'],outline=PAL['soot'],width=2)
    # sage t-shirt, folds, collar, hem
    d.polygon([(44,56),(100,56),(100,114),(44,114)],fill=PAL['sage'],outline=PAL['soot'],width=2)
    d.polygon([(44,56),(58,56),(54,114),(44,114)],fill=PAL['sage_d'])
    d.polygon([(86,56),(100,56),(100,114),(90,114)],fill=PAL['sage_l'])
    d.arc([60,50,84,68],0,180,fill=PAL['soot'],width=3)
    d.line([(45,108),(99,108)],fill=PAL['sage_l'],width=2)
    for x in (54,90): dash(d,(x,96),(x-2,106),PAL['sage_d'])
    # SDQ text, 2px pixels, paper with soot shadow
    tx=72-(3*5*2+2*4)//2
    for li,ch in enumerate("SDQ"):
        for gy,row in enumerate(GLYPH[ch]):
            for gx,bit in enumerate(row):
                if bit=='1':
                    x=tx+li*14+gx*2; y=76+gy*2
                    d.rectangle([x+1,y+1,x+2,y+2],fill=PAL['sage_d'])
                    d.rectangle([x,y,x+1,y+1],fill=PAL['paper'])
    if pose=='think': arm(d,(98,66),re,rw,bracelet=True)
    # neck, ears, face (brighter skin)
    d.rectangle([64,46,80,60],fill=PAL['skin_d'],outline=PAL['soot'],width=2)
    d.rectangle([64,46,80,52],fill=PAL['skin_dd'])
    d.rectangle([46,26,52,40],fill=PAL['skin'],outline=PAL['soot'],width=2)
    d.rectangle([92,26,98,40],fill=PAL['skin'],outline=PAL['soot'],width=2)
    d.rectangle([49,30,50,36],fill=PAL['skin_d']); d.rectangle([94,30,95,36],fill=PAL['skin_d'])
    d.polygon([(52,10),(92,10),(94,34),(88,50),(56,50),(50,34)],fill=PAL['skin'],outline=PAL['soot'],width=2)
    d.polygon([(84,14),(92,14),(94,34),(88,50),(82,50)],fill=PAL['skin_d'])
    # SAVED IDENTITY: sage backward cap (cap style 4) + front fringe.
    # short side hair under cap
    d.rectangle([49,20,55,34],fill=PAL['hair'])
    d.rectangle([89,20,95,34],fill=PAL['hair'])
    # cap dome
    d.pieslice([48,-4,96,32],180,360,fill=PAL['sage'],outline=PAL['soot'],width=2)
    d.rectangle([48,14,96,24],fill=PAL['sage'])
    d.line([(48,24),(96,24)],fill=PAL['soot'],width=2)
    d.polygon([(82,4),(96,14),(96,24),(84,24)],fill=PAL['sage_d'])
    d.line([(72,1),(72,24)],fill=PAL['sage_d'],width=2)
    d.line([(58,6),(56,24)],fill=PAL['sage_d'],width=2)
    d.line([(86,6),(88,24)],fill=PAL['sage_d'],width=2)
    d.ellipse([68,-2,76,6],fill=PAL['sage_d'],outline=PAL['soot'],width=2)
    # rear brim sticking out back-left
    d.polygon([(50,20),(38,24),(34,31),(48,29)],fill=PAL['sage_d'],outline=PAL['soot'],width=2)
    # cream adjustment strap across forehead
    d.rectangle([54,20,90,27],fill=PAL['cream'],outline=PAL['soot'],width=2)
    for x in range(58,88,6): d.rectangle([x,22,x+2,25],fill=PAL['sage_d'])
    # fringe visible under strap
    for x in range(56,88,6):
        d.polygon([(x,27),(x+5,27),(x+2,33)],fill=PAL['hair'])
    # face detail
    d.line([(58,28),(66,27)],fill=PAL['soot'],width=3); d.line([(78,27),(86,28)],fill=PAL['soot'],width=3)
    if expr=='laugh':
        d.arc([58,30,68,38],180,360,fill=PAL['soot'],width=3); d.arc([76,30,86,38],180,360,fill=PAL['soot'],width=3)
        d.polygon([(63,41),(81,41),(77,49),(67,49)],fill=PAL['red'],outline=PAL['soot'],width=2)
        d.rectangle([65,42,79,44],fill=PAL['white'])
    else:
        for x in (60,80):
            d.rectangle([x,31,x+4,37],fill=PAL['soot']); d.rectangle([x,31,x+1,32],fill=PAL['white'])
        if expr=='smile':
            d.arc([65,37,79,47],20,160,fill=PAL['soot'],width=2)
        elif expr=='focus': d.line([(66,44),(78,44)],fill=PAL['soot'],width=3)
        else: d.line([(66,45),(78,43)],fill=PAL['soot'],width=3)
    d.line([(72,34),(70,40),(74,40)],fill=PAL['skin_dd'],width=2)
    d.rectangle([54,38,60,41],fill=PAL['skin_d']); d.rectangle([84,38,90,41],fill=PAL['skin_d'])
    return img

SCALE=4; sprites={}
for pose in POSES:
    s=draw(pose); sprites[pose]=s
    s.save(f'{OUT}/mascot-pixel-{pose}-native.png')
    s.resize((W*SCALE,H*SCALE),Image.NEAREST).save(f'{OUT}/mascot-pixel-{pose}.png')
cell_w,cell_h,lab=W*SCALE,H*SCALE,40
sheet=Image.new('RGBA',(cell_w*3,(cell_h+lab)*2),(0,0,0,0)); sd=ImageDraw.Draw(sheet)
for i,(pose,s) in enumerate(sprites.items()):
    cx,cy=(i%3)*cell_w,(i//3)*(cell_h+lab)
    for y in range(cy,cy+cell_h,28):
        for x in range(cx,cx+cell_w,28):
            c=(238,234,226,255) if ((x//28+y//28)%2==0) else (214,208,196,255)
            sd.rectangle([x,y,x+27,y+27],fill=c)
    sheet.alpha_composite(s.resize((cell_w,cell_h),Image.NEAREST),(cx,cy))
    sd.rectangle([cx,cy+cell_h,cx+cell_w,cy+cell_h+lab],fill=PAL['paper'])
    sd.text((cx+cell_w//2,cy+cell_h+lab//2),pose,fill=PAL['soot'],font=ImageFont.load_default(size=26),anchor='mm')
sheet.convert('RGB').save(os.path.expanduser('~/workspace/your_files/mascot-pixel-contact.png'))
for pose in POSES:
    im=Image.open(f'{OUT}/mascot-pixel-{pose}.png'); nat=Image.open(f'{OUT}/mascot-pixel-{pose}-native.png')
    print(pose,'native',nat.size,'upscale',im.size,'alpha',im.getpixel((0,0))[3],'colors',len(im.getcolors(1000000)))
