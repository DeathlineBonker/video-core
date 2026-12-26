#!/usr/bin/env python3
"""All SDQ outfit x headVariant x pose body layers.
Face layers (13 expressions x 13 visemes + blink = 182) stay shared on top,
so every outfit/cap follows every pose/expression/viseme parametrically.
Sleeves follow the pose arm joints; long-sleeve outfits cover the forearm."""
from PIL import Image, ImageDraw, ImageFont
import os, math, json
W,H=144,240
SOOT=(28,26,24,255);SKIN=(252,214,176,255);SKIND=(232,182,140,255);SKINDD=(205,150,108,255)
HAIR=(30,27,25,255);HAIRL=(74,64,56,255);WHITE=(251,249,245,255);CREAM=(246,241,230,255)
CREAMD=(218,208,188,255);CREAMDD=(188,174,150,255);SAGE=(63,82,68,255);SAGED=(43,59,48,255)
SAGEL=(104,128,108,255);BLACK=(38,38,42,255);BLACKD=(20,20,24,255);NAVY=(43,62,92,255)
NAVYD=(32,48,72,255);DENIM=(70,96,128,255);DENIMD=(48,70,98,255);RUST=(166,92,62,255)
RUSTD=(132,70,46,255);OLIVE=(104,112,76,255);OLIVED=(82,90,58,255);KHAKI=(190,164,124,255)
KHAKID=(160,134,98,255);TAN=(214,196,164,255);BROWN=(128,88,52,255);RED=(176,76,60,255)
OUT=os.path.expanduser('~/workspace/stage-library/public/sdq/variants');os.makedirs(OUT,exist_ok=True)

POSES={
 'idle':((38,92),(36,122),(106,92),(108,122)),'talk':((34,90),(28,112),(110,90),(118,106)),
 'wave':((38,92),(36,122),(114,68),(120,40)),'pointRight':((38,92),(36,122),(116,80),(134,76)),
 'pointLeft':((28,80),(10,76),(106,92),(108,122)),'pointUp':((38,92),(36,122),(112,64),(124,34)),
 'pointDown':((38,92),(36,122),(112,102),(126,126)),'explain':((32,88),(22,108),(112,88),(122,108)),
 'think':((38,92),(36,122),(108,96),(92,68)),'celebrate':((30,68),(22,40),(114,68),(122,40)),
 'pull':((34,92),(24,116),(112,84),(132,92)),'hold':((40,96),(58,104),(104,96),(86,104)),
 'count':((38,92),(36,122),(108,88),(96,66)),'reject':((34,88),(52,76),(110,88),(92,76)),
 'approve':((38,92),(36,122),(110,86),(104,60)),'walk':((34,90),(24,114),(110,90),(120,112)),
 'sit':((38,92),(36,118),(106,92),(108,118)),'surprised':((30,76),(16,58),(114,76),(128,58)),
 'open':((30,84),(14,92),(114,84),(130,92)),'close':((40,94),(62,88),(104,94),(82,88))}

# outfit: torso, torsoDark, torsoLight, pants, pantsDark, cargo, longSleeve, shoe
OUTFITS={
 'sage-tee-cargo':(SAGE,SAGED,SAGEL,CREAM,CREAMD,True,False,SOOT),
 'hoodie-jeans':(BLACK,BLACKD,(62,62,68,255),DENIMD,(34,50,72,255),False,True,WHITE),
 'cream-overshirt':(CREAM,CREAMD,WHITE,OLIVE,OLIVED,True,True,SOOT),
 'rust-bomber':(RUST,RUSTD,(190,116,80,255),TAN,KHAKI,True,True,WHITE),
 'navy-work-shirt':(NAVY,NAVYD,(62,84,116,255),KHAKI,KHAKID,False,False,SOOT),
 'batik':((122,82,58,255),(96,62,44,255),(146,104,76,255),BLACK,BLACKD,False,False,SOOT),
 'denim-jacket':(DENIM,DENIMD,(96,124,156,255),BLACK,BLACKD,True,True,WHITE),
 'blazer-formal':((52,54,58,255),(36,38,42,255),(76,78,84,255),(52,54,58,255),(36,38,42,255),False,True,SOOT)}
HEADS=['sage-baseball-sdq','black-snapback','cream-dad-cap','backward-cap','trucker-cap','five-panel','bucket-hat','rust-corduroy','hair8-shaggy']

def thick(d,p1,p2,w,c):
    steps=max(abs(p2[0]-p1[0]),abs(p2[1]-p1[1]),1);r=w//2
    for i in range(steps+1):
        x=round(p1[0]+(p2[0]-p1[0])*i/steps);y=round(p1[1]+(p2[1]-p1[1])*i/steps)
        d.rectangle([x-r,y-r,x+r,y+r],fill=c)
def dash(d,p1,p2,c):
    steps=max(abs(p2[0]-p1[0]),abs(p2[1]-p1[1]),1)
    for i in range(steps+1):
        if i%6<3:
            x=round(p1[0]+(p2[0]-p1[0])*i/steps);y=round(p1[1]+(p2[1]-p1[1])*i/steps)
            d.rectangle([x,y,x+1,y+1],fill=c)
def hand(d,c):
    x,y=c
    d.rectangle([x-6,y-6,x+6,y+6],fill=SKIN,outline=SOOT,width=2)
    for dx in (-5,-2,1,4):d.rectangle([x+dx,y+5,x+dx+2,y+10],fill=SKIN,outline=SOOT)
    d.rectangle([x-8,y,x-6,y+5],fill=SKIN,outline=SOOT)
def arm(d,sh,el,wr,spec,watch=False,bracelet=False):
    tc,td,tl,pc,pd,cargo,longs,shoe=spec
    thick(d,sh,el,18,SOOT);thick(d,sh,el,14,tc);thick(d,(sh[0],sh[1]+4),(el[0],el[1]+4),5,td)
    fore=tc if longs else SKIN; fored=td if longs else SKIND
    thick(d,el,wr,14,SOOT);thick(d,el,wr,10,fore);thick(d,(el[0]+3,el[1]),(wr[0]+3,wr[1]),3,fored)
    dx,dy=wr[0]-el[0],wr[1]-el[1];L=max(math.hypot(dx,dy),1)
    ax,ay=round(wr[0]-dx/L*11),round(wr[1]-dy/L*11)
    if watch:
        d.rectangle([ax-6,ay-3,ax+6,ay+3],fill=SOOT)
        d.rectangle([ax-4,ay-5,ax+4,ay+3],fill=WHITE,outline=SOOT,width=2);d.point((ax,ay-1),fill=RED)
    if bracelet:
        d.rectangle([ax-6,ay-2,ax+6,ay+2],fill=BROWN)
        for ddx,c in [(-5,RED),(-1,CREAM),(3,SAGEL)]:d.rectangle([ax+ddx,ay-2,ax+ddx+2,ay+2],fill=c)
    hand(d,wr)
GLYPH={'S':["01111","10000","10000","01110","00001","00001","11110"],
'D':["11110","10001","10001","10001","10001","10001","11110"],
'Q':["01110","10001","10001","10001","10101","10010","01101"]}
def sdq_text(d,c=WHITE,y=76,scale=2):
    tx=72-(3*5*scale+2*(7*scale-5*scale))//2
    for li,ch in enumerate("SDQ"):
        for gy,row in enumerate(GLYPH[ch]):
            for gx,bit in enumerate(row):
                if bit=='1':
                    x=tx+li*7*scale+gx*scale;d.rectangle([x,y+gy*scale,x+scale-1,y+gy*scale+scale-1],fill=c)
def torso_details(d,name,spec):
    tc,td,tl,pc,pd,cargo,longs,shoe=spec
    if name=='sage-tee-cargo':sdq_text(d)
    elif name=='hoodie-jeans':
        d.arc([54,50,90,78],180,360,fill=td,width=6)
        d.rectangle([58,94,86,110],fill=td,outline=SOOT,width=2)
        d.line([(66,68),(64,84)],fill=WHITE,width=2);d.line([(78,68),(80,84)],fill=WHITE,width=2)
    elif name in('cream-overshirt','denim-jacket'):
        d.polygon([(62,58),(82,58),(84,112),(60,112)],fill=WHITE,outline=SOOT,width=2);sdq_text(d,SAGE,82,1)
        d.rectangle([46,76,58,90],fill=td,outline=SOOT,width=2)
        if name=='cream-overshirt':
            for y in range(66,108,10):d.ellipse([57,y,60,y+3],fill=SOOT);d.ellipse([85,y,88,y+3],fill=SOOT)
        else:
            for x in (52,88):d.line([(x,62),(x,110)],fill=CREAM,width=1)
    elif name=='rust-bomber':
        d.polygon([(64,58),(80,58),(82,112),(62,112)],fill=BLACK,outline=SOOT,width=2);sdq_text(d,WHITE,84,1)
        d.rectangle([42,104,102,112],fill=td);d.rectangle([46,82,58,96],fill=td,outline=SOOT,width=2)
    elif name=='navy-work-shirt':
        d.line([(72,62),(72,112)],fill=SOOT,width=2)
        for y in range(68,108,9):d.ellipse([70,y,74,y+4],fill=WHITE)
        d.rectangle([48,74,62,88],fill=td,outline=SOOT,width=2);d.rectangle([82,74,96,88],fill=td,outline=SOOT,width=2)
    elif name=='batik':
        for x in range(50,92,14):
            for y in range(68,104,14):
                d.ellipse([x,y,x+8,y+8],outline=CREAM,width=2);d.ellipse([x+3,y+3,x+5,y+5],fill=SAGE)
        d.line([(72,62),(72,112)],fill=SOOT,width=2)
    elif name=='blazer-formal':
        d.polygon([(62,58),(82,58),(78,112),(66,112)],fill=WHITE,outline=SOOT,width=2)
        d.polygon([(62,58),(72,78),(66,112),(58,112)],fill=td,outline=SOOT,width=2)
        d.polygon([(82,58),(72,78),(78,112),(86,112)],fill=td,outline=SOOT,width=2)
        d.polygon([(70,64),(74,64),(73,92),(71,92)],fill=SAGE)

def dome(d,c,cd,y=4,h=20):
    d.pieslice([48,y-8,96,y+h+8],180,360,fill=c,outline=SOOT,width=2)
    d.rectangle([48,y+10,96,y+h],fill=c);d.line([(48,y+h),(96,y+h)],fill=SOOT,width=2)
    d.polygon([(82,y),(96,y+10),(96,y+h),(84,y+h)],fill=cd)
    d.line([(72,y-3),(72,y+h)],fill=cd,width=2);d.line([(58,y+2),(56,y+h)],fill=cd,width=2)
    d.line([(86,y+2),(88,y+h)],fill=cd,width=2);d.ellipse([68,y-6,76,y+2],fill=cd,outline=SOOT,width=2)
def brim(d,c,cd,y=18):
    d.polygon([(52,y),(92,y),(104,y+8),(98,y+13),(46,y+13),(40,y+8)],fill=c,outline=SOOT,width=2)
    d.polygon([(84,y),(92,y),(104,y+8),(98,y+13),(84,y+13)],fill=cd);d.line([(48,y+9),(96,y+9)],fill=cd,width=2)
def cap_text(d,c=WHITE,y=11):
    for i,ch in enumerate('SDQ'):
        x=61+i*9
        pts={'S':[(1,0),(2,0),(0,1),(1,2),(2,2),(3,3),(0,4),(1,4),(2,4)],
             'D':[(0,0),(0,4),(1,0),(2,1),(2,3),(1,4)],
             'Q':[(1,0),(2,0),(0,1),(3,1),(0,3),(3,3),(1,4),(2,4),(3,5)]}[ch]
        for px,py in pts:d.rectangle([x+px*2,y+py*2,x+px*2+1,y+py*2+1],fill=c)
def head_variant(d,name):
    if name!='hair8-shaggy':
        d.rectangle([49,20,55,34],fill=HAIR);d.rectangle([89,20,95,34],fill=HAIR)
    if name=='sage-baseball-sdq':dome(d,SAGE,SAGED);brim(d,SAGED,SAGE);cap_text(d)
    elif name=='black-snapback':
        dome(d,(34,34,36,255),(18,18,20,255),y=2,h=21);brim(d,(34,34,36,255),(18,18,20,255),y=19)
        d.rectangle([64,10,80,18],fill=WHITE,outline=SOOT,width=2);cap_text(d,SAGED,y=10)
    elif name=='cream-dad-cap':
        dome(d,CREAM,CREAMD,y=6,h=18);brim(d,CREAMD,KHAKI,y=20)
        d.ellipse([66,12,78,20],fill=SAGE,outline=SOOT,width=2)
    elif name=='backward-cap':
        dome(d,SAGE,SAGED)
        d.polygon([(50,20),(38,24),(34,31),(48,29)],fill=SAGED,outline=SOOT,width=2)
        d.rectangle([54,20,90,27],fill=CREAM,outline=SOOT,width=2)
        for x in range(58,88,6):d.rectangle([x,22,x+2,25],fill=SAGED)
        for x in range(56,88,6):d.polygon([(x,27),(x+5,27),(x+2,33)],fill=HAIR)
    elif name=='trucker-cap':
        dome(d,WHITE,CREAMD);d.polygon([(48,12),(72,4),(72,24),(48,24)],fill=SAGE)
        d.line([(72,4),(72,24)],fill=SOOT,width=2)
        for x in range(76,94,5):d.line([(x,10),(x,23)],fill=CREAMD,width=1)
        for y in range(12,23,5):d.line([(74,y),(95,y)],fill=CREAMD,width=1)
        brim(d,SAGE,SAGED);cap_text(d)
    elif name=='five-panel':
        d.polygon([(50,22),(54,8),(66,4),(82,4),(92,10),(94,22)],fill=KHAKI,outline=SOOT,width=2)
        d.polygon([(82,4),(92,10),(94,22),(84,22)],fill=KHAKID)
        d.line([(58,7),(58,22)],fill=KHAKID,width=2);d.line([(86,8),(86,22)],fill=KHAKID,width=2)
        d.rectangle([64,11,80,19],fill=SAGE,outline=SOOT,width=2);cap_text(d);brim(d,KHAKI,KHAKID)
    elif name=='bucket-hat':
        d.polygon([(54,20),(58,6),(86,6),(90,20)],fill=SAGE,outline=SOOT,width=2)
        d.polygon([(82,6),(86,6),(90,20),(84,20)],fill=SAGED);d.rectangle([54,15,90,20],fill=SAGED)
        d.polygon([(54,20),(90,20),(102,25),(97,30),(47,30),(42,25)],fill=SAGE,outline=SOOT,width=2)
        d.line([(47,26),(97,26)],fill=SAGED,width=2);cap_text(d,y=8)
    elif name=='rust-corduroy':
        dome(d,RUST,RUSTD)
        for x in range(54,94,6):d.line([(x,6),(x-2,22)],fill=RUSTD,width=1)
        brim(d,RUSTD,RUST);d.ellipse([66,11,78,19],fill=CREAM,outline=SOOT,width=2)
    elif name=='hair8-shaggy':
        d.polygon([(49,38),(51,12),(63,5),(84,6),(94,14),(95,38),(89,43),(87,24),(79,16),(72,23),(65,16),(57,24),(55,43)],fill=HAIR,outline=SOOT,width=2)
        for x in (58,66,74,82):d.polygon([(x,15),(x+7,15),(x+3,25)],fill=HAIR)
        for p1,p2 in [((57,13),(61,22)),((68,11),(70,19)),((79,11),(77,19)),((88,14),(86,24))]:
            d.line([p1,p2],fill=HAIRL,width=2)

def body(pose,outfit,head):
    spec=OUTFITS[outfit];tc,td,tl,pc,pd,cargo,longs,shoe=spec
    le,lw,re,rw=POSES[pose]
    img=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(img)
    for x in (50,80):
        d.rectangle([x,214,x+22,226],fill=shoe,outline=SOOT,width=2)
        d.rectangle([x,224,x+22,228],fill=CREAMD)
        lace=SOOT if shoe==WHITE else WHITE
        for i in range(3):d.line([(x+5+i*5,216),(x+8+i*5,220)],fill=lace,width=2)
    arm(d,(46,66),le,lw,spec,watch=True)
    if pose!='think':arm(d,(98,66),re,rw,spec,bracelet=True)
    if pose=='sit':
        d.polygon([(46,112),(98,112),(104,150),(80,150),(72,132),(64,150),(40,150)],fill=pc,outline=SOOT,width=2)
        d.rectangle([40,150,64,214],fill=pc,outline=SOOT,width=2);d.rectangle([80,150,104,214],fill=pc,outline=SOOT,width=2)
    else:
        d.polygon([(46,112),(98,112),(96,214),(76,214),(72,148),(68,214),(48,214)],fill=pc,outline=SOOT,width=2)
        d.polygon([(84,112),(98,112),(96,214),(84,214)],fill=pd)
    d.rectangle([46,112,98,120],fill=pd,outline=SOOT,width=2)
    for x in (54,68,82):d.rectangle([x,112,x+4,120],fill=pd,outline=SOOT)
    d.rectangle([70,114,74,118],fill=SOOT);d.line([(72,121),(72,140)],fill=pd,width=2)
    if cargo:
        for x in (46,84):
            d.rectangle([x,150,x+16,176],fill=pd,outline=SOOT,width=2)
            d.rectangle([x,150,x+16,158],fill=pc,outline=SOOT,width=2)
            dash(d,(x+3,162),(x+13,162),pd);d.rectangle([x+6,153,x+9,156],fill=SOOT)
    d.rectangle([48,206,68,213],fill=pd,outline=SOOT,width=2);d.rectangle([76,206,96,213],fill=pd,outline=SOOT,width=2)
    d.polygon([(44,56),(100,56),(100,114),(44,114)],fill=tc,outline=SOOT,width=2)
    d.polygon([(44,56),(58,56),(54,114),(44,114)],fill=td);d.polygon([(86,56),(100,56),(100,114),(90,114)],fill=tl)
    d.arc([60,50,84,68],0,180,fill=SOOT,width=3)
    torso_details(d,outfit,spec)
    if pose=='think':arm(d,(98,66),re,rw,spec,bracelet=True)
    d.rectangle([64,46,80,60],fill=SKIND,outline=SOOT,width=2);d.rectangle([64,46,80,52],fill=SKINDD)
    d.rectangle([46,26,52,40],fill=SKIN,outline=SOOT,width=2);d.rectangle([92,26,98,40],fill=SKIN,outline=SOOT,width=2)
    d.polygon([(52,10),(92,10),(94,34),(88,50),(56,50),(50,34)],fill=SKIN,outline=SOOT,width=2)
    d.polygon([(84,14),(92,14),(94,34),(88,50),(82,50)],fill=SKIND)
    head_variant(d,head)
    return img

count=0
for outfit in OUTFITS:
    for head in HEADS:
        for pose in POSES:
            body(pose,outfit,head).save(f'{OUT}/body-{outfit}-{head}-{pose}.png');count+=1
print('body layers',count,'outfits',len(OUTFITS),'heads',len(HEADS),'poses',len(POSES))

# proof: every outfit x a cap, pose, expression, viseme composite with shared face layer
FACE=os.path.expanduser('~/workspace/stage-library/public/sdq')
rows=[('sage-tee-cargo','backward-cap','wave','laugh','A'),('hoodie-jeans','black-snapback','pointRight','confident','E'),
('cream-overshirt','cream-dad-cap','explain','curious','O'),('rust-bomber','trucker-cap','celebrate','proud','U'),
('navy-work-shirt','five-panel','think','focus','rest'),('batik','bucket-hat','hold','smile','I'),
('denim-jacket','rust-corduroy','pull','surprised','SZ'),('blazer-formal','hair8-shaggy','approve','confident','teeth'),
('sage-tee-cargo','sage-baseball-sdq','pointUp','curious','L'),('hoodie-jeans','hair8-shaggy','sit','tired','rest'),
('batik','backward-cap','walk','smile','A'),('blazer-formal','backward-cap','reject','angry','MBP')]
cellw,cellh,lab=288,480,52
sheet=Image.new('RGB',(cellw*4,(cellh+lab)*3),(251,249,245));sd=ImageDraw.Draw(sheet)
for i,(o,h,p,e,v) in enumerate(rows):
    im=Image.open(f'{OUT}/body-{o}-{h}-{p}.png').convert('RGBA')
    im.alpha_composite(Image.open(f'{FACE}/face-{e}-{v}.png').convert('RGBA'))
    x,y=(i%4)*cellw,(i//4)*(cellh+lab);big=im.resize((cellw,cellh),Image.NEAREST)
    sheet.paste(big,(x,y),big)
    sd.text((x+cellw//2,y+cellh+lab//2),f'{o}\n{h} · {p} · {e}/{v}',fill=SOOT,font=ImageFont.load_default(size=15),anchor='mm')
sheet.save(os.path.expanduser('~/workspace/your_files/sdq-outfit-cap-proof.png'))
print('proof',sheet.size)
