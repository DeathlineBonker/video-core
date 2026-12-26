#!/usr/bin/env python3
"""SDQ pixel character: front / left / right. Clean identity, no video."""
from PIL import Image, ImageDraw, ImageFont
import os
W,H=144,240
P={'soot':(28,26,24,255),'hair':(30,27,25,255),'hair_l':(74,64,56,255),'fade':(150,122,96,255),
'skin':(252,214,176,255),'skin_d':(232,182,140,255),'skin_dd':(205,150,108,255),
'sage':(63,82,68,255),'sage_d':(43,59,48,255),'sage_l':(104,128,108,255),
'cream':(246,241,230,255),'cream_d':(218,208,188,255),'cream_dd':(188,174,150,255),
'paper':(251,249,245,255),'brown':(128,88,52,255),'red':(176,76,60,255)}
GLYPH={'S':["01111","10000","10000","01110","00001","00001","11110"],
'D':["11110","10001","10001","10001","10001","10001","11110"],
'Q':["01110","10001","10001","10001","10101","10010","01101"]}

def thick(d,a,b,w,c):
    steps=max(abs(b[0]-a[0]),abs(b[1]-a[1]),1); r=w//2
    for i in range(steps+1):
        x=round(a[0]+(b[0]-a[0])*i/steps); y=round(a[1]+(b[1]-a[1])*i/steps)
        d.rectangle([x-r,y-r,x+r,y+r],fill=c)
def hand(d,c):
    x,y=c; d.rectangle([x-5,y-5,x+5,y+5],fill=P['skin'],outline=P['soot'],width=2)
    for dx in (-4,-1,2): d.rectangle([x+dx,y+4,x+dx+2,y+9],fill=P['skin'],outline=P['soot'])
def sdq(d,x,y,s=2):
    for li,ch in enumerate("SDQ"):
        for gy,row in enumerate(GLYPH[ch]):
            for gx,bit in enumerate(row):
                if bit=='1': d.rectangle([x+li*6*s+gx*s,y+gy*s,x+li*6*s+gx*s+s-1,y+gy*s+s-1],fill=P['paper'])
def shoe(d,x,y):
    d.rectangle([x,y,x+24,y+12],fill=P['soot']); d.rectangle([x,y+10,x+24,y+14],fill=P['cream_d'])
    for i in range(3): d.line([(x+5+i*5,y+2),(x+8+i*5,y+6)],fill=P['paper'],width=2)

def front():
    img=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(img)
    shoe(d,44,214); shoe(d,78,211)
    # arms relaxed, elbows slightly out
    for sh,el,wr in [((50,64),(38,90),(36,118)),((94,64),(106,90),(108,118))]:
        thick(d,sh,el,18,P['soot']); thick(d,sh,el,14,P['sage'])
        thick(d,el,wr,14,P['soot']); thick(d,el,wr,10,P['skin']); hand(d,wr)
    d.rectangle([29,106,43,112],fill=P['soot']); d.rectangle([31,103,41,111],fill=P['paper'],outline=P['soot'],width=2); d.point((36,107),fill=P['red'])
    d.rectangle([101,106,115,110],fill=P['brown'])
    for x,c in [(102,'red'),(106,'cream'),(110,'sage_l')]: d.rectangle([x,106,x+2,110],fill=P[c])
    # legs long cargo, right foot relaxed forward
    d.polygon([(46,112),(98,112),(100,160),(95,208),(77,208),(72,148),(67,214),(46,214)],fill=P['cream'],outline=P['soot'],width=2)
    d.rectangle([46,112,98,120],fill=P['cream_d'],outline=P['soot'],width=2)
    for x in (54,68,82): d.rectangle([x,112,x+4,120],fill=P['cream_dd'],outline=P['soot'])
    d.line([(72,121),(72,140)],fill=P['cream_dd'],width=2)
    for x in (46,84):
        d.rectangle([x,150,x+16,176],fill=P['cream_d'],outline=P['soot'],width=2)
        d.rectangle([x,150,x+16,158],fill=P['cream'],outline=P['soot'],width=2)
        d.rectangle([x+6,153,x+9,156],fill=P['soot'])
    d.rectangle([48,206,68,213],fill=P['cream_d'],outline=P['soot'],width=2)
    d.rectangle([76,203,96,210],fill=P['cream_d'],outline=P['soot'],width=2)
    # torso clean, subtle side shade only
    d.polygon([(46,55),(98,55),(100,114),(44,114)],fill=P['sage'],outline=P['soot'],width=2)
    d.polygon([(46,55),(54,55),(52,114),(44,114)],fill=P['sage_d'])
    d.arc([60,50,84,68],0,180,fill=P['soot'],width=3)
    d.line([(45,108),(99,108)],fill=P['sage_l'],width=2); sdq(d,53,76)
    # neck ears head jaw
    d.rectangle([64,46,80,60],fill=P['skin_d'],outline=P['soot'],width=2)
    d.rectangle([46,26,52,40],fill=P['skin'],outline=P['soot'],width=2)
    d.rectangle([92,26,98,40],fill=P['skin'],outline=P['soot'],width=2)
    d.polygon([(52,10),(92,10),(94,34),(88,50),(56,50),(50,34)],fill=P['skin'],outline=P['soot'],width=2)
    d.polygon([(86,14),(92,14),(94,34),(88,50),(84,50)],fill=P['skin_d'])
    # taper fade sides + neat swept top
    for x in (50,90):
        d.rectangle([x,20,x+4,28],fill=P['hair']); d.rectangle([x,28,x+4,36],fill=P['fade']); d.rectangle([x,36,x+4,42],fill=P['skin_d'])
    d.polygon([(50,24),(52,8),(62,3),(84,3),(94,10),(94,24),(88,16),(74,12),(60,14),(54,20)],fill=P['hair'],outline=P['soot'],width=2)
    for i in range(6): d.line([(56+i*6,15),(64+i*6,8)],fill=P['hair_l'],width=2)
    d.line([(54,20),(66,13),(82,13),(90,18)],fill=P['soot'],width=2)
    # face centered
    d.line([(58,27),(66,26)],fill=P['soot'],width=3); d.line([(78,26),(86,27)],fill=P['soot'],width=3)
    for x in (60,80):
        d.rectangle([x,30,x+4,37],fill=P['soot']); d.rectangle([x,30,x+1,31],fill=P['paper'])
    d.line([(72,34),(70,40),(74,40)],fill=P['skin_dd'],width=2)
    d.arc([65,37,79,47],20,160,fill=P['soot'],width=2)
    d.rectangle([54,38,59,40],fill=P['skin_d']); d.rectangle([85,38,90,40],fill=P['skin_d'])
    return img

def side():
    """Facing right, relaxed standing profile."""
    img=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(img)
    shoe(d,44,214); shoe(d,74,211)
    # back leg then front leg
    d.polygon([(58,112),(76,112),(70,160),(66,214),(48,214),(52,160)],fill=P['cream_d'],outline=P['soot'],width=2)
    d.polygon([(72,112),(94,112),(96,158),(94,208),(78,208),(74,150)],fill=P['cream'],outline=P['soot'],width=2)
    d.rectangle([78,148,95,174],fill=P['cream_d'],outline=P['soot'],width=2)
    d.rectangle([78,148,95,156],fill=P['cream'],outline=P['soot'],width=2); d.rectangle([84,151,88,154],fill=P['soot'])
    d.rectangle([76,200,96,208],fill=P['cream_d'],outline=P['soot'],width=2)
    # far arm hint
    thick(d,(64,66),(58,92),13,P['soot']); thick(d,(64,66),(58,92),9,P['sage_d'])
    thick(d,(58,92),(62,114),11,P['soot']); thick(d,(58,92),(62,114),7,P['skin_d']); hand(d,(62,118))
    # torso profile chest right, back left
    d.polygon([(58,56),(84,58),(90,82),(88,114),(56,114),(54,78)],fill=P['sage'],outline=P['soot'],width=2)
    d.polygon([(58,56),(66,57),(64,114),(56,114),(54,78)],fill=P['sage_d'])
    d.line([(56,108),(88,108)],fill=P['sage_l'],width=2); sdq(d,63,78,1)
    d.rectangle([56,112,90,120],fill=P['cream_d'],outline=P['soot'],width=2)
    # near arm relaxed bent
    thick(d,(76,64),(70,92),18,P['soot']); thick(d,(76,64),(70,92),14,P['sage'])
    thick(d,(70,92),(82,116),14,P['soot']); thick(d,(70,92),(82,116),10,P['skin'])
    d.rectangle([74,106,88,110],fill=P['brown'])
    for x,c in [(75,'red'),(79,'cream'),(83,'sage_l')]: d.rectangle([x,106,x+2,110],fill=P[c])
    hand(d,(84,120))
    # neck + profile head: forehead, nose, lips, chin, jaw
    d.rectangle([64,44,78,60],fill=P['skin_d'],outline=P['soot'],width=2)
    d.polygon([(56,12),(82,8),(90,18),(90,28),(96,36),(90,39),(91,43),(87,50),(72,52),(60,46),(54,30)],fill=P['skin'],outline=P['soot'],width=2)
    d.rectangle([63,29,67,37],fill=P['skin_d'],outline=P['soot'],width=2)  # ear
    # hair taper: top swept, back/side fade
    d.polygon([(54,28),(54,12),(64,4),(84,5),(92,14),(90,22),(80,15),(66,15),(60,22),(58,30)],fill=P['hair'],outline=P['soot'],width=2)
    for i in range(5): d.line([(60+i*6,14),(68+i*6,8)],fill=P['hair_l'],width=2)
    d.rectangle([54,28,60,36],fill=P['hair']); d.rectangle([54,36,60,43],fill=P['fade'])
    # one eye/brow, nose already in silhouette, smile
    d.line([(76,26),(86,25)],fill=P['soot'],width=3)
    d.rectangle([80,30,84,37],fill=P['soot']); d.rectangle([80,30,81,31],fill=P['paper'])
    d.arc([80,39,90,47],20,140,fill=P['soot'],width=2)
    d.rectangle([74,38,79,40],fill=P['skin_d'])
    return img

out=os.path.expanduser('~/workspace/your_files/sdq-directions'); os.makedirs(out,exist_ok=True)
f=front(); r=side(); l=r.transpose(Image.FLIP_LEFT_RIGHT)
for name,im in [('front',f),('left',l),('right',r)]:
    im.save(f'{out}/sdq-{name}-native.png')
    im.resize((432,720),Image.NEAREST).save(f'{out}/sdq-{name}.png')
# contact sheet
sheet=Image.new('RGB',(1440,840),(251,249,245)); d=ImageDraw.Draw(sheet)
for x in range(0,1440,36): d.line([(x,0),(x,840)],fill=(232,226,214))
for y in range(0,840,36): d.line([(0,y),(1440,y)],fill=(232,226,214))
try: font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',34)
except: font=ImageFont.load_default()
for i,(label,im) in enumerate([('DEPAN',f),('KIRI',l),('KANAN',r)]):
    big=im.resize((384,640),Image.NEAREST); x=48+i*464
    sheet.paste(big,(x,70),big)
    tw=d.textlength(label,font=font); d.text((x+192-tw/2,740),label,fill=(28,26,24),font=font)
sheet.save(os.path.expanduser('~/workspace/your_files/sdq-directions-contact.png'))
print(out)
