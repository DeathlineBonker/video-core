#!/usr/bin/env python3
"""SDQ volumetric pixel character: ribcage/pelvis boxes, tapered cylinder limbs,
near/far depth, 3/4 hero + front + left + right. Native grid, nearest upscale."""
from PIL import Image, ImageDraw, ImageFont
import os, math
W,H=200,320
SKIN=(232,176,138,255); SKIN_S=(198,134,90,255); SKIN_D=(165,104,66,255)
HAIR=(28,26,24,255); HAIR_L=(74,68,62,255)
SHIRT=(63,82,68,255); SHIRT_L=(90,114,99,255); SHIRT_D=(43,58,48,255)
PANTS=(237,227,204,255); PANTS_S=(216,201,168,255); PANTS_D=(184,166,128,255)
SHOE=(28,26,24,255); WHITE=(251,249,245,255); OUT=(28,26,24,255)

def poly(d,pts,fill,outline=OUT,w=2):
    d.polygon(pts,fill=fill)
    if outline: d.line(pts+[pts[0]],fill=outline,width=w,joint='curve')
def limb(d,a,b,wa,wb,fill):
    ax,ay=a;bx,by=b;dx,dy=bx-ax,by-ay;L=math.hypot(dx,dy) or 1;nx,ny=-dy/L,dx/L
    pts=[(ax+nx*wa,ay+ny*wa),(bx+nx*wb,by+ny*wb),(bx-nx*wb,by-ny*wb),(ax-nx*wa,ay-ny*wa)]
    poly(d,pts,fill)
    # cylinder shading: light stripe along one side, shadow other
    d.line([(ax+nx*wa*.45,ay+ny*wa*.45),(bx+nx*wb*.45,by+ny*wb*.45)],fill=tuple(min(255,c+28) for c in fill[:3])+(255,),width=3)
    d.line([(ax-nx*wa*.6,ay-ny*wa*.6),(bx-nx*wb*.6,by-ny*wb*.6)],fill=tuple(max(0,c-34) for c in fill[:3])+(255,),width=3)
def hand(d,p,s=1):
    x,y=p
    d.ellipse([x-7*s,y-6*s,x+7*s,y+9*s],fill=SKIN,outline=OUT,width=2)
    for i in range(3): d.line([(x-4*s+i*4*s,y+5*s),(x-4*s+i*4*s,y+11*s)],fill=SKIN_D,width=2)
def shoe(d,p,dir=1):
    x,y=p; poly(d,[(x-10,y),(x+16*dir,y),(x+18*dir,y+8),(x-11,y+8)],SHOE)
    d.line([(x-8,y+3),(x+14*dir,y+3)],fill=WHITE,width=2)
def cargo_leg(d,hip,knee,ankle,near=True):
    base=PANTS if near else PANTS_S
    limb(d,hip,knee,17,13,base); limb(d,knee,ankle,13,9,base)
    # cargo pocket on thigh following surface
    mx,my=(hip[0]+knee[0])/2,(hip[1]+knee[1])/2
    poly(d,[(mx-11,my-8),(mx+11,my-11),(mx+12,my+10),(mx-10,my+13)],PANTS_S if near else PANTS_D)
    d.line([(mx-11,my-2),(mx+11,my-5)],fill=PANTS_D,width=2)
    # cuff
    d.line([(ankle[0]-10,ankle[1]-4),(ankle[0]+10,ankle[1]-6)],fill=PANTS_D,width=3)
def torso(d,neck_l,neck_r,waist_r,waist_l,side=False):
    poly(d,[neck_l,neck_r,waist_r,waist_l],SHIRT)
    # side plane shadow (volume)
    mx=(neck_r[0]+waist_r[0])/2
    poly(d,[(neck_r[0]-14,neck_r[1]+4),neck_r,waist_r,(waist_r[0]-16,waist_r[1])],SHIRT_D,outline=None)
    poly(d,[neck_l,(neck_l[0]+13,neck_l[1]+3),(waist_l[0]+15,waist_l[1]),waist_l],SHIRT_L,outline=None)
    # folds following form
    for t in (.35,.55,.75):
        x1=neck_l[0]+(neck_r[0]-neck_l[0])*t; y1=neck_l[1]+18
        x2=waist_l[0]+(waist_r[0]-waist_l[0])*t; y2=waist_l[1]-8
        d.line([(x1,y1),(x2,y2)],fill=SHIRT_D,width=2)
    # collar
    cx=(neck_l[0]+neck_r[0])/2; cy=(neck_l[1]+neck_r[1])/2
    d.arc([cx-16,cy-8,cx+16,cy+14],0,180,fill=SHIRT_D,width=4)
def sdq(d,cx,cy,scale=1):
    try: f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',int(17*scale))
    except: f=ImageFont.load_default()
    d.text((cx,cy),'SDQ',font=f,fill=WHITE,anchor='mm',stroke_width=1,stroke_fill=SHIRT_D)
def head_front(d,cx,cy,turn=0):
    # turn -1 left profile-ish, 0 front, .6 three-quarter right
    # neck cylinder
    poly(d,[(cx-9,cy+30),(cx+11,cy+30),(cx+13,cy+50),(cx-11,cy+50)],SKIN_S)
    # skull volume: cranium + jaw planes
    poly(d,[(cx-27,cy-28),(cx+25,cy-30),(cx+30,cy+2),(cx+18,cy+30),(cx+2,cy+40),(cx-16,cy+34),(cx-29,cy+8)],SKIN)
    # side plane shadow
    poly(d,[(cx+14,cy-28),(cx+25,cy-30),(cx+30,cy+2),(cx+18,cy+30),(cx+10,cy+36),(cx+14,cy+0)],SKIN_S,outline=None)
    # ear near
    d.ellipse([cx-34,cy-2,cx-24,cy+14],fill=SKIN_S,outline=OUT,width=2)
    if turn>.3: d.ellipse([cx+24,cy-4,cx+33,cy+11],fill=SKIN_S,outline=OUT,width=2)
    # hair: textured top, taper fade sides stippled
    poly(d,[(cx-29,cy-24),(cx-20,cy-42),(cx+4,cy-48),(cx+24,cy-40),(cx+30,cy-22),(cx+18,cy-28),(cx-2,cy-24),(cx-18,cy-18)],HAIR)
    for i in range(7):
        x=cx-20+i*7; d.line([(x,cy-40),(x+8,cy-28)],fill=HAIR_L,width=2)
    for yy in range(cy-20,cy+2,4):
        for xx in (cx-28,cx-24,cx+25,cx+28): d.point((xx,yy),fill=HAIR)
    # face centerline shifts with turn
    fx=cx+int(10*turn)
    # brows/eyes gaze toward turn
    for s in (-1,1):
        ex=fx+s*13; d.line([(ex-7,cy-8),(ex+7,cy-10)],fill=HAIR,width=3)
        d.ellipse([ex-5,cy-3,ex+5,cy+5],fill=WHITE,outline=OUT,width=1)
        d.ellipse([ex-2+int(2*turn),cy-1,ex+3+int(2*turn),cy+4],fill=OUT)
    # nose with bridge + tip shadow
    d.line([(fx+2,cy+2),(fx+6,cy+14),(fx,cy+17)],fill=SKIN_D,width=2)
    # mouth smile
    d.arc([fx-10,cy+16,fx+12,cy+32],15,160,fill=(120,60,45,255),width=3)
    # cheek light
    d.ellipse([cx-22,cy+10,cx-10,cy+20],fill=(244,196,158,255))
def head_profile(d,cx,cy,dir=1):
    poly(d,[(cx-8*dir,cy+28),(cx+10*dir,cy+30),(cx+12*dir,cy+52),(cx-10*dir,cy+52)],SKIN_S)
    # skull thickness: back of head to face
    pts=[(cx-26*dir,cy-30),(cx+8*dir,cy-44),(cx+24*dir,cy-30),(cx+26*dir,cy-8),(cx+34*dir,cy+6),(cx+26*dir,cy+12),(cx+28*dir,cy+20),(cx+16*dir,cy+34),(cx-4*dir,cy+38),(cx-22*dir,cy+24),(cx-28*dir,cy-4)]
    poly(d,pts,SKIN)
    poly(d,[(cx-26*dir,cy-28),(cx-8*dir,cy-42),(cx+16*dir,cy-42),(cx+25*dir,cy-28),(cx+12*dir,cy-24),(cx-10*dir,cy-20),(cx-24*dir,cy-14)],HAIR)
    for i in range(5):
        x=cx+(-16+i*8)*dir; d.line([(x,cy-40),(x+7*dir,cy-27)],fill=HAIR_L,width=2)
    for yy in range(cy-18,cy+4,4): d.point((cx-24*dir,yy),fill=HAIR)
    # ear, eye, brow, mouth
    d.ellipse([cx-8,cy-2,cx+2,cy+13],fill=SKIN_S,outline=OUT,width=2)
    ex=cx+15*dir; d.line([(ex-6*dir,cy-9),(ex+7*dir,cy-10)],fill=HAIR,width=3)
    d.ellipse([ex-4,cy-3,ex+5,cy+5],fill=WHITE,outline=OUT,width=1); d.ellipse(sorted([ex,ex+4*dir])[:1]+[cy-1]+sorted([ex,ex+4*dir])[1:]+[cy+4],fill=OUT)
    _xs=sorted([cx+12*dir,cx+30*dir]); d.arc([_xs[0],cy+15,_xs[1],cy+30],15,150,fill=(120,60,45,255),width=3)

def character(view):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    if view in ('hero','front'):
        t=.65 if view=='hero' else 0
        # far leg/arm first (depth)
        cargo_leg(d,(112,198),(122,248),(126,292),near=False)
        limb(d,(132,112),(150,152),12,9,SKIN_S); limb(d,(150,152),(142,190),9,7,SKIN_S); hand(d,(140,196),.9)
        # pelvis box rotated opposite shoulders
        poly(d,[(66,182),(128,176),(132,208),(70,214)],PANTS_S)
        # near leg weight-bearing, far relaxed already; near leg
        cargo_leg(d,(82,202),(76,250),(74,294),near=True)
        shoe(d,(74,296),1); shoe(d,(126,294),1)
        # ribcage box slanted shoulders
        torso(d,(64,104),(134,96),(128,184),(68,190))
        sdq(d,96,142)
        # near arm bent relaxed, sleeve cylinder
        limb(d,(68,110),(48,150),14,11,SHIRT); limb(d,(48,150),(62,188),10,7,SKIN); hand(d,(64,194))
        # watch near wrist, bracelet far
        d.ellipse([54,180,72,194],outline=OUT,width=3); d.ellipse([58,183,68,191],fill=WHITE,outline=OUT,width=1)
        for i in range(4): d.ellipse([134+i*4,184,138+i*4,188],fill=(120,80,50,255))
        head_front(d,100,58,turn=t)
    else:
        dir=1 if view=='right' else -1
        cx=100
        # far limbs smaller/darker behind torso
        cargo_leg(d,(cx-6*dir,200),(cx-20*dir,248),(cx-26*dir,292),near=False)
        limb(d,(cx-4*dir,114),(cx-18*dir,154),11,8,SKIN_S); limb(d,(cx-18*dir,154),(cx-8*dir,190),8,6,SKIN_S); hand(d,(cx-6*dir,196),.85)
        # pelvis thickness
        poly(d,[(cx-24*dir,180),(cx+24*dir,178),(cx+20*dir,210),(cx-20*dir,212)],PANTS_S)
        # near leg stride relaxed
        cargo_leg(d,(cx+8*dir,202),(cx+22*dir,248),(cx+18*dir,294),near=True)
        shoe(d,(cx+18*dir,296),dir); shoe(d,(cx-26*dir,294),dir)
        # torso thickness chest->back
        torso(d,(cx-26*dir,106),(cx+28*dir,104),(cx+22*dir,184),(cx-22*dir,186))
        sdq(d,cx+2*dir,142,.8)
        # near arm bent forward
        limb(d,(cx+18*dir,112),(cx+34*dir,150),13,10,SHIRT); limb(d,(cx+34*dir,150),(cx+24*dir,186),9,7,SKIN); hand(d,(cx+22*dir,192))
        d.ellipse([cx+16*dir-8,178,cx+16*dir+8,192],outline=OUT,width=3)
        head_profile(d,cx,58,dir=dir)
    return im

def main():
    out=os.path.expanduser('~/workspace/your_files/sdq-volumetric'); os.makedirs(out,exist_ok=True)
    views=['hero','front','left','right']; labels=['3/4 HERO','FRONT','LEFT','RIGHT']
    sheet=Image.new('RGBA',(W*4*3,H*3+70),(251,249,245,255)); sd=ImageDraw.Draw(sheet)
    try: f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',30)
    except: f=ImageFont.load_default()
    for i,(v,l) in enumerate(zip(views,labels)):
        im=character(v); im.save(f'{out}/sdq-{v}.png')
        big=im.resize((W*3,H*3),Image.NEAREST); sheet.alpha_composite(big,(i*W*3,0))
        sd.text((i*W*3+W*3//2,H*3+34),l,font=f,fill=(28,26,24,255),anchor='mm')
    sheet.save(os.path.expanduser('~/workspace/your_files/sdq-volumetric-contact.png'))
    print('done',sheet.size)
if __name__=='__main__': main()
