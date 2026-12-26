#!/usr/bin/env python3
"""SDQ pixel rig generated from the SAVED character code
(~/workspace/your_files/mascot-code/generate_pixel.py) — same 144x240 grid,
palette, proportions, sage backward cap identity, SDQ shirt, long cargo, watch, bracelet.
Variant without cap: shaggy panjang, saved in your_files/sdq-variants/.
Body layer = original drawing minus facial features.
Face layer = pixel-only brows/eyes/nose/cheeks/mouth (expression x viseme).
No SVG, no smoothing, no paper-cut shadow."""
from PIL import Image, ImageDraw
import os, math
W,H=144,240
PAL={'soot':(28,26,24,255),'hair':(30,27,25,255),'hair_l':(74,64,56,255),
 'fade1':(105,88,72,255),'fade2':(150,122,96,255),'fade3':(190,156,124,255),
 'skin':(252,214,176,255),'skin_d':(232,182,140,255),'skin_dd':(205,150,108,255),
 'sage':(63,82,68,255),'sage_d':(43,59,48,255),'sage_l':(104,128,108,255),
 'cream':(246,241,230,255),'cream_d':(218,208,188,255),'cream_dd':(188,174,150,255),
 'paper':(251,249,245,255),'brown':(128,88,52,255),'red':(176,76,60,255),
 'white':(255,255,255,255),'mouth':(122,51,40,255),'tongue':(201,106,90,255),
 'cheek':(232,165,138,255)}
OUT=os.path.expanduser('~/workspace/stage-library/public/sdq'); os.makedirs(OUT,exist_ok=True)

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

# joint coords: original 6 poses verbatim + storytelling extensions
POSES={
 'idle':((38,92),(36,122),(106,92),(108,122)),
 'talk':((34,90),(28,112),(110,90),(118,106)),
 'wave':((38,92),(36,122),(114,68),(120,40)),
 'pointRight':((38,92),(36,122),(116,80),(134,76)),
 'pointLeft':((28,80),(10,76),(106,92),(108,122)),
 'pointUp':((38,92),(36,122),(112,64),(124,34)),
 'pointDown':((38,92),(36,122),(112,102),(126,126)),
 'explain':((32,88),(22,108),(112,88),(122,108)),
 'think':((38,92),(36,122),(108,96),(92,68)),
 'celebrate':((30,68),(22,40),(114,68),(122,40)),
 'pull':((34,92),(24,116),(112,84),(132,92)),
 'hold':((40,96),(58,104),(104,96),(86,104)),
 'count':((38,92),(36,122),(108,88),(96,66)),
 'reject':((34,88),(52,76),(110,88),(92,76)),
 'approve':((38,92),(36,122),(110,86),(104,60)),
 'walk':((34,90),(24,114),(110,90),(120,112)),
 'sit':((38,92),(36,118),(106,92),(108,118)),
 'surprised':((30,76),(16,58),(114,76),(128,58)),
 'open':((30,84),(14,92),(114,84),(130,92)),
 'close':((40,94),(62,88),(104,94),(82,88)),
}
GLYPH={'S':["01111","10000","10000","01110","00001","00001","11110"],
'D':["11110","10001","10001","10001","10001","10001","11110"],
'Q':["01110","10001","10001","10001","10101","10010","01101"]}

def body(pose):
    le,lw,re,rw=POSES[pose]
    img=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(img)
    for x in (50,80):
        d.rectangle([x,214,x+22,226],fill=PAL['soot'])
        d.rectangle([x,224,x+22,228],fill=PAL['cream_d'])
        for i in range(3): d.line([(x+5+i*5,216),(x+8+i*5,220)],fill=PAL['paper'],width=2)
    arm(d,(46,66),le,lw,watch=True)
    if pose!='think': arm(d,(98,66),re,rw,bracelet=True)
    if pose=='sit':
        d.polygon([(46,112),(98,112),(104,150),(80,150),(72,132),(64,150),(40,150)],fill=PAL['cream'],outline=PAL['soot'],width=2)
        d.rectangle([40,150,64,214],fill=PAL['cream'],outline=PAL['soot'],width=2)
        d.rectangle([80,150,104,214],fill=PAL['cream'],outline=PAL['soot'],width=2)
    else:
        d.polygon([(46,112),(98,112),(96,214),(76,214),(72,148),(68,214),(48,214)],fill=PAL['cream'],outline=PAL['soot'],width=2)
    d.rectangle([46,112,98,120],fill=PAL['cream_d'],outline=PAL['soot'],width=2)
    for x in (54,68,82): d.rectangle([x,112,x+4,120],fill=PAL['cream_dd'],outline=PAL['soot'])
    d.rectangle([70,114,74,118],fill=PAL['soot'])
    d.line([(72,121),(72,140)],fill=PAL['cream_dd'],width=2)
    for x in (48,84): dash(d,(x,122),(x+8,132),PAL['cream_dd'])
    for x in (46,84):
        d.rectangle([x,150,x+16,176],fill=PAL['cream_d'],outline=PAL['soot'],width=2)
        d.rectangle([x,150,x+16,158],fill=PAL['cream'],outline=PAL['soot'],width=2)
        dash(d,(x+3,162),(x+13,162),PAL['cream_dd']); dash(d,(x+3,172),(x+13,172),PAL['cream_dd'])
        d.rectangle([x+6,153,x+9,156],fill=PAL['soot'])
    for x in (58,86): d.line([(x,182),(x,204)],fill=PAL['cream_d'],width=2)
    d.rectangle([48,206,68,213],fill=PAL['cream_d'],outline=PAL['soot'],width=2)
    d.rectangle([76,206,96,213],fill=PAL['cream_d'],outline=PAL['soot'],width=2)
    d.polygon([(44,56),(100,56),(100,114),(44,114)],fill=PAL['sage'],outline=PAL['soot'],width=2)
    d.polygon([(44,56),(58,56),(54,114),(44,114)],fill=PAL['sage_d'])
    d.polygon([(86,56),(100,56),(100,114),(90,114)],fill=PAL['sage_l'])
    d.arc([60,50,84,68],0,180,fill=PAL['soot'],width=3)
    d.line([(45,108),(99,108)],fill=PAL['sage_l'],width=2)
    for x in (54,90): dash(d,(x,96),(x-2,106),PAL['sage_d'])
    tx=72-(3*5*2+2*4)//2
    for li,ch in enumerate("SDQ"):
        for gy,row in enumerate(GLYPH[ch]):
            for gx,bit in enumerate(row):
                if bit=='1':
                    x=tx+li*14+gx*2; y=76+gy*2
                    d.rectangle([x+1,y+1,x+2,y+2],fill=PAL['sage_d'])
                    d.rectangle([x,y,x+1,y+1],fill=PAL['paper'])
    if pose=='think': arm(d,(98,66),re,rw,bracelet=True)
    d.rectangle([64,46,80,60],fill=PAL['skin_d'],outline=PAL['soot'],width=2)
    d.rectangle([64,46,80,52],fill=PAL['skin_dd'])
    d.rectangle([46,26,52,40],fill=PAL['skin'],outline=PAL['soot'],width=2)
    d.rectangle([92,26,98,40],fill=PAL['skin'],outline=PAL['soot'],width=2)
    d.rectangle([49,30,50,36],fill=PAL['skin_d']); d.rectangle([94,30,95,36],fill=PAL['skin_d'])
    d.polygon([(52,10),(92,10),(94,34),(88,50),(56,50),(50,34)],fill=PAL['skin'],outline=PAL['soot'],width=2)
    d.polygon([(84,14),(92,14),(94,34),(88,50),(82,50)],fill=PAL['skin_d'])
    # SAVED IDENTITY: sage backward cap (cap style 4) + front fringe
    d.rectangle([49,20,55,34],fill=PAL['hair']); d.rectangle([89,20,95,34],fill=PAL['hair'])
    d.pieslice([48,-4,96,32],180,360,fill=PAL['sage'],outline=PAL['soot'],width=2)
    d.rectangle([48,14,96,24],fill=PAL['sage'])
    d.line([(48,24),(96,24)],fill=PAL['soot'],width=2)
    d.polygon([(82,4),(96,14),(96,24),(84,24)],fill=PAL['sage_d'])
    d.line([(72,1),(72,24)],fill=PAL['sage_d'],width=2)
    d.line([(58,6),(56,24)],fill=PAL['sage_d'],width=2)
    d.line([(86,6),(88,24)],fill=PAL['sage_d'],width=2)
    d.ellipse([68,-2,76,6],fill=PAL['sage_d'],outline=PAL['soot'],width=2)
    d.polygon([(50,20),(38,24),(34,31),(48,29)],fill=PAL['sage_d'],outline=PAL['soot'],width=2)
    d.rectangle([54,20,90,27],fill=PAL['cream'],outline=PAL['soot'],width=2)
    for x in range(58,88,6): d.rectangle([x,22,x+2,25],fill=PAL['sage_d'])
    for x in range(56,88,6): d.polygon([(x,27),(x+5,27),(x+2,33)],fill=PAL['hair'])
    return img

# expression: brow dy, brow tilt (inner dy), eye height, gaze, cheek
EXPR={
 'neutral':(0,0,7,0,0,0),'smile':(0,0,6,0,0,1),'focus':(2,2,5,1,0,0),
 'confused':(-2,4,6,-2,-1,0),'surprised':(-4,0,9,0,-1,0),'sad':(-2,-4,5,0,2,0),
 'angry':(3,5,4,0,0,0),'proud':(-2,0,5,0,-1,1),'tired':(1,0,2,0,2,0),
 'curious':(-3,2,8,2,-1,0),'confident':(-1,1,6,0,0,1),'doubtful':(0,4,5,-2,0,0),
 'laugh':(0,0,2,0,0,1)}
VISEMES=['rest','A','E','I','O','U','MBP','FV','SZ','L','R','teeth','tongue']
def mouth(d,v,expr):
    cx,cy=72,44
    if v=='rest':
        if expr=='laugh':
            d.polygon([(63,41),(81,41),(77,49),(67,49)],fill=PAL['red'],outline=PAL['soot'],width=2)
            d.rectangle([65,42,79,44],fill=PAL['white'])
        elif expr in('smile','proud','confident','curious'):
            d.arc([65,37,79,47],20,160,fill=PAL['soot'],width=2)
        elif expr in('sad','doubtful','angry'):
            d.arc([65,42,79,52],200,340,fill=PAL['soot'],width=2)
        elif expr=='surprised':
            d.rectangle([68,42,76,49],fill=PAL['mouth'],outline=PAL['soot'],width=2)
        else: d.line([(66,44),(78,44)],fill=PAL['soot'],width=3)
        return
    dims={'A':(16,10),'E':(16,6),'I':(18,4),'O':(10,12),'U':(8,8),'MBP':(16,2),
          'FV':(16,6),'SZ':(16,4),'L':(14,8),'R':(10,8),'teeth':(16,6),'tongue':(14,10)}
    w,h=dims[v]; x0,y0=cx-w//2,cy-h//2+2
    d.rectangle([x0,y0,x0+w,y0+h],fill=PAL['mouth'],outline=PAL['soot'],width=2)
    if v in('E','I','SZ','teeth','FV'): d.rectangle([x0+2,y0+2,x0+w-2,y0+2+max(2,h//2-1)],fill=PAL['white'])
    if v in('A','L','tongue'): d.rectangle([cx-5,y0+h-4,cx+5,y0+h-2],fill=PAL['tongue'])
    if v=='L': d.rectangle([cx-2,y0-2,cx+2,y0+3],fill=PAL['tongue'],outline=PAL['soot'])
    if v=='MBP': d.line([(x0,cy+2),(x0+w,cy+2)],fill=PAL['soot'],width=3)

def face(expr,viseme,blink=False):
    img=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(img)
    brow,tilt,eyeH,gx,gy,cheek=EXPR[expr]
    d.line([(58,28+brow),(66,27+brow+tilt)],fill=PAL['soot'],width=3)
    d.line([(78,27+brow+tilt),(86,28+brow)],fill=PAL['soot'],width=3)
    if expr=='laugh' and not blink:
        d.arc([58,30,68,38],180,360,fill=PAL['soot'],width=3)
        d.arc([76,30,86,38],180,360,fill=PAL['soot'],width=3)
    elif blink or eyeH<=2:
        d.line([(59,34),(67,34)],fill=PAL['soot'],width=3)
        d.line([(77,34),(85,34)],fill=PAL['soot'],width=3)
    else:
        for x in (60,80):
            d.rectangle([x+gx,34-eyeH//2+gy,x+4+gx,34-eyeH//2+gy+eyeH],fill=PAL['soot'])
            d.rectangle([x+gx,34-eyeH//2+gy,x+1+gx,35-eyeH//2+gy],fill=PAL['white'])
    mouth(d,viseme,expr)
    d.line([(72,34),(70,40),(74,40)],fill=PAL['skin_dd'],width=2)
    d.rectangle([54,38,60,41],fill=PAL['skin_d']); d.rectangle([84,38,90,41],fill=PAL['skin_d'])
    if cheek>=2: d.rectangle([55,39,59,40],fill=PAL['cheek']); d.rectangle([85,39,89,40],fill=PAL['cheek'])
    return img

for p in POSES: body(p).save(f'{OUT}/body-{p}.png')
for e in EXPR:
    for v in VISEMES: face(e,v).save(f'{OUT}/face-{e}-{v}.png')
    face(e,'rest',blink=True).save(f'{OUT}/face-{e}-blink.png')
print('bodies',len(POSES),'faces',len(EXPR)*(len(VISEMES)+1))
