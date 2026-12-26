#!/usr/bin/env python3
"""Paper-cut background places for SDQ stage. Flat layered shapes, brand palette.
Living character stays pixel art; places/props are paper-cut (saved art direction)."""
import json, math, os, random
from PIL import Image, ImageDraw, ImageFont

W,H=1280,720
PAPER=(251,249,245); LINEN=(244,240,232); SOOT=(28,26,24); GRAPH=(94,89,83)
SAGE=(63,82,68); SAGE_L=(107,130,112); SAGE_XL=(168,186,166); CREAM=(246,241,230)
RUST=(176,92,60); SAND=(232,217,196); SKY=(238,232,216); GOLD=(217,160,91)
TEAL=(92,138,138); NAVY=(52,64,78); WOOD=(150,110,76); WOOD_D=(110,78,52)
SHADOW=(0,0,0,38)

def font(sz,bold=True):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]:
        if os.path.exists(p): return ImageFont.truetype(p,sz)
    return ImageFont.load_default()

class C:
    def __init__(self,bg=SKY):
        self.im=Image.new("RGB",(W,H),bg); self.d=ImageDraw.Draw(self.im,"RGBA")
    def poly(self,pts,fill,shadow=True,off=7):
        if shadow: self.d.polygon([(x+off,y+off) for x,y in pts],fill=SHADOW)
        self.d.polygon(pts,fill=fill)
    def rect(self,x,y,w,h,fill,r=0,shadow=True):
        r=max(0,min(r,int(w/2)-1,int(h/2)-1))
        if shadow: self.d.rounded_rectangle([x+7,y+7,x+w+7,y+h+7],r,fill=SHADOW)
        self.d.rounded_rectangle([x,y,x+w,y+h],r,fill=fill)
    def circ(self,x,y,r,fill,shadow=True):
        if shadow: self.d.ellipse([x-r+6,y-r+6,x+r+6,y+r+6],fill=SHADOW)
        self.d.ellipse([x-r,y-r,x+r,y+r],fill=fill)
    def ell(self,box,fill,shadow=True):
        if shadow: self.d.ellipse([box[0]+6,box[1]+6,box[2]+6,box[3]+6],fill=SHADOW)
        self.d.ellipse(box,fill=fill)
    def line(self,pts,fill,w=6):
        self.d.line(pts,fill=fill,width=w,joint="curve")
    def hill(self,y,fill,amp=40,seed=1):
        rnd=random.Random(seed); pts=[(0,H)]
        for x in range(0,W+81,80): pts.append((x,y+math.sin(x/210+seed)*amp+rnd.uniform(-8,8)))
        pts.append((W,H)); self.poly(pts,fill)
    def cloud(self,x,y,s=1.0,fill=PAPER):
        for dx,dy,r in [(0,0,42),(48,6,34),(-48,8,30),(18,-16,32)]:
            self.circ(x+dx*s,y+dy*s,r*s,fill,shadow=False)
        self.rect(x-72*s,y-2*s,150*s,34*s,fill,r=int(17*s),shadow=False)
    def sun(self,x=1120,y=110,r=58):
        self.circ(x,y,r+22,(228,200,120,90),shadow=False); self.circ(x,y,r,GOLD)
    def tree(self,x,y,s=1.0,leaf=SAGE):
        self.rect(x-10*s,y-120*s,20*s,125*s,WOOD_D,r=int(8*s))
        for dx,dy,r in [(0,-190,78),(-58,-145,54),(58,-145,54),(0,-130,62)]:
            self.circ(x+dx*s,y+dy*s,r*s,leaf)
        self.circ(x-28*s,y-205*s,34*s,SAGE_L,shadow=False)
    def bush(self,x,y,s=1.0,fill=SAGE_L):
        for dx,r in [(-38,30),(0,40),(38,30)]: self.circ(x+dx*s,y,r*s,fill)
    def fence(self,y,x0=0,x1=W,col=CREAM):
        for x in range(x0,x1,64):
            self.poly([(x,y),(x+14,y-18),(x+28,y),(x+28,y+78),(x,y+78)],col)
        self.rect(x0,y+18,x1-x0,10,col,shadow=False); self.rect(x0,y+52,x1-x0,10,col,shadow=False)
    def house(self,x,y,w=430,h=300,wall=CREAM,roof=RUST):
        self.rect(x,y,w,h,wall)
        self.poly([(x-45,y+8),(x+w/2,y-150),(x+w+45,y+8)],roof)
        self.poly([(x-45,y+8),(x+w/2,y-150),(x+w/2,y+8)],tuple(max(0,c-22) for c in roof),shadow=False)
        self.rect(x+w/2-42,y+h-150,84,150,WOOD_D,r=6)  # door
        self.circ(x+w/2+26,y+h-78,6,GOLD,shadow=False)
        for wx in (x+52,x+w-132):
            self.rect(wx,y+62,80,92,SAGE_XL,r=4); self.line([(wx+40,y+62),(wx+40,y+154)],CREAM,6); self.line([(wx,y+108),(wx+80,y+108)],CREAM,6)
        self.rect(x+w-92,y-128,42,86,GRAPH)  # chimney
    def texture(self,seed=7):
        rnd=random.Random(seed)
        for _ in range(2600):
            x,y=rnd.randrange(W),rnd.randrange(H); a=rnd.randrange(6,20)
            self.d.point((x,y),fill=(90,80,60,a))

def halaman():
    c=C(); c.sun(); c.cloud(220,105); c.cloud(760,80,.75)
    c.hill(430,SAGE_XL,26,2); c.hill(520,SAGE_L,20,5)
    c.rect(0,585,W,135,SAGE,shadow=False)
    c.house(500,300,470,300)
    c.poly([(650,720),(735,600),(815,600),(940,720)],SAND)  # path
    c.tree(235,610,1.15); c.tree(1125,625,.85)
    c.fence(560,0,430); c.fence(560,1010,W)
    for x in (120,360,1020,1180): c.bush(x,665,.9)
    for x,y,col in [(180,690,RUST),(300,700,GOLD),(1060,695,RUST),(1160,685,CREAM)]:
        c.circ(x,y,9,col,shadow=False); c.line([(x,y),(x,y+22)],SAGE,4)
    return c

def kebun():
    c=C(); c.sun(150,105); c.cloud(620,90); c.cloud(1050,130,.8)
    c.hill(360,SAGE_XL,34,3); c.hill(470,SAGE_L,24,8)
    c.rect(0,520,W,200,(96,116,78),shadow=False)
    for i in range(6):  # crop rows perspective
        y=545+i*30; c.poly([(0,y+22),(W,y-12),(W,y+4),(0,y+42)],(74,96,62) if i%2 else (122,142,96),shadow=False)
    for row in range(5):
        y=560+row*34
        for x in range(70+row*22,W,105):
            s=.55+row*.16; c.circ(x,y,17*s,SAGE,shadow=False); c.circ(x-13*s,y+5*s,12*s,SAGE_L,shadow=False); c.circ(x+13*s,y+5*s,12*s,SAGE_L,shadow=False)
    c.house(950,355,240,165,wall=(240,230,210),roof=SAGE)  # hut
    c.tree(180,540,1.0); c.fence(492,0,860,col=WOOD)
    return c

def ruang_kerja():
    c=C((240,234,222)); c.rect(0,560,W,160,WOOD,shadow=False)
    for x in range(0,W,160): c.line([(x,560),(x-60,720)],WOOD_D,4)
    c.rect(120,90,360,330,CREAM,r=8); c.rect(145,115,310,280,SKY,shadow=False)  # window
    c.sun(385,185,38); c.poly([(145,395),(145,330),(260,300),(360,340),(455,315),(455,395)],SAGE_XL,shadow=False); c.rect(120,430,360,14,CREAM,shadow=False); c.rect(0,440,W,125,(214,220,205),shadow=False); c.rect(120,90,360,14,CREAM,shadow=False); c.line([(300,115),(300,395)],CREAM,10); c.line([(145,255),(455,255)],CREAM,10)
    c.rect(600,110,300,210,SAGE,r=6)  # board
    for i,(x,y,w) in enumerate([(635,150,150),(635,195,205),(635,240,120)]): c.rect(x,y,w,14,CREAM,r=7,shadow=False)
    c.circ(845,275,26,RUST,shadow=False)
    for i in range(3): c.rect(985,130+i*92,210,12,WOOD_D,shadow=False)  # shelves
    for i,col in enumerate([RUST,SAGE,NAVY,GOLD,TEAL,RUST,SAGE_L,CREAM]):
        x=1000+(i%4)*46; y=62+(i//4)*92; c.rect(x,y,30,68,col,r=3)
    c.rect(430,470,560,26,WOOD_D,r=6); c.rect(465,496,22,105,WOOD_D); c.rect(935,496,22,105,WOOD_D)  # desk
    c.rect(610,360,190,118,SOOT,r=8); c.rect(622,372,166,94,SAGE_XL,shadow=False); c.rect(685,478,40,14,SOOT,shadow=False)
    c.poly([(870,470),(920,390),(950,400),(915,470)],GOLD)  # lamp
    c.rect(250,470,120,18,WOOD_D); c.rect(285,488,16,100,WOOD_D); c.rect(345,488,16,100,WOOD_D)  # chair-ish stool
    c.ell([480,625,980,705],(176,92,60,150),shadow=False)  # rug
    c.rect(1085,500,70,80,RUST,r=6); c.bush(1120,478,1.0)
    return c

def jalan():
    c=C(); c.sun(); c.cloud(300,95); c.cloud(820,75,.7)
    c.hill(400,SAGE_XL,24,6)
    c.house(40,300,330,250,wall=CREAM,roof=NAVY); c.house(905,300,330,250,wall=(240,226,204),roof=RUST)
    c.rect(0,545,W,175,SAGE_L,shadow=False)
    c.poly([(430,720),(590,545),(700,545),(900,720)],GRAPH)  # road
    for i in range(4): c.poly([(632-i*4,565+i*42),(650-i*4,565+i*42),(656-i*2,592+i*42),(626-i*2,592+i*42)],CREAM,shadow=False)
    for x in (430,850):
        c.rect(x,250,12,320,WOOD_D); c.line([(x+6,265),(640,215),(1280 if x>600 else 0,265)],SOOT,3)
    c.tree(455,575,.75); c.tree(835,575,.75); c.bush(150,640); c.bush(1130,640)
    return c

def warung():
    c=C(); c.sun(140,100); c.cloud(760,85)
    c.hill(430,SAGE_XL,22,9); c.rect(0,575,W,145,GRAPH,shadow=False); c.rect(0,575,W,16,SAND,shadow=False)
    c.rect(300,285,680,300,CREAM)  # stall body
    for i in range(8):  # striped awning
        col=RUST if i%2 else CREAM; x=265+i*94
        c.poly([(x,300),(x+94,300),(x+112,205),(x+18,205)],col)
    c.rect(300,430,680,26,WOOD_D); c.rect(320,456,640,105,WOOD)  # counter
    for i,col in enumerate([GOLD,RUST,SAGE_L,TEAL,GOLD,RUST]):
        x=350+i*104; c.rect(x,492,82,58,WOOD_D,r=4)
        for dx in (18,42,66): c.circ(x+dx,492,15,col,shadow=False)
    c.rect(520,320,240,62,SAGE,r=8); c.d.text((640,351),"WARUNG",font=font(34),fill=CREAM,anchor="mm")
    c.tree(150,610,.95); c.tree(1140,610,.95); c.bush(240,665,.8); c.bush(1045,665,.8)
    return c

def kafe():
    c=C((238,230,216)); c.rect(0,565,W,155,WOOD,shadow=False)
    c.rect(90,80,420,360,CREAM,r=8); c.rect(115,105,370,310,SKY,shadow=False); c.sun(410,175,34); c.poly([(115,415),(115,345),(250,315),(370,355),(485,330),(485,415)],SAGE_XL,shadow=False); c.rect(0,445,W,125,(214,220,205),shadow=False)
    c.line([(300,105),(300,415)],CREAM,10)
    c.rect(760,400,430,165,WOOD_D,r=6); c.rect(745,382,460,26,SAGE,r=6)  # counter
    c.rect(820,285,150,98,SOOT,r=8); c.rect(845,310,100,48,SAGE_XL,shadow=False)  # machine/screen
    for x in (640,820,1000):
        c.line([(x,0),(x,105)],SOOT,4); c.poly([(x-42,150),(x+42,150),(x+18,102),(x-18,102)],GOLD); c.circ(x,158,13,(255,225,160),shadow=False)
    for x in (250,520):
        c.ell([x-95,505,x+95,545],CREAM); c.rect(x-9,530,18,95,WOOD_D)
        c.rect(x-70,585,44,14,WOOD_D); c.rect(x+28,585,44,14,WOOD_D)
        c.circ(x+30,500,16,RUST,shadow=False)
    c.rect(1085,120,130,180,SAGE,r=6)
    for i,w in enumerate([80,95,65]): c.rect(1105,155+i*42,w,12,CREAM,r=6,shadow=False)
    c.bush(120,610,.9); c.rect(92,618,56,64,RUST,r=6)
    return c

def pantai():
    c=C((240,234,214)); c.sun(1080,120,66); c.cloud(260,100); c.cloud(700,75,.75)
    c.rect(0,330,W,210,TEAL,shadow=False)
    for i in range(4):
        y=360+i*46
        for x in range(-40,W,190): c.d.arc([x+(i%2)*70,y,x+150+(i%2)*70,y+44],180,360,fill=PAPER,width=7)
    c.poly([(0,520),(W,470),(W,720),(0,720)],SAND)
    c.poly([(0,520),(W,470),(W,505),(0,560)],CREAM,shadow=False)
    # palm
    c.line([(1080,665),(1105,510),(1135,400)],WOOD_D,22)
    for ex,ey in [(985,430),(1015,375),(1085,345),(1185,345),(1255,380),(1270,440)]:
        c.line([(1135,400),((1135+ex)/2,min(ey,400)-42),(ex,ey)],SAGE,16)
    c.circ(1120,412,17,WOOD,shadow=False); c.circ(1152,412,17,WOOD,shadow=False)
    # boat
    c.poly([(820,455),(1010,455),(965,505),(860,505)],RUST); c.line([(915,455),(915,350)],WOOD_D,8)
    c.poly([(925,355),(925,448),(1005,448)],CREAM); c.poly([(905,370),(905,448),(845,448)],SAGE_L)
    c.poly([(520,640),(700,640),(610,520)],RUST)  # umbrella
    c.line([(610,520),(610,675)],WOOD_D,8)
    for x,y in [(420,680),(760,690),(1080,650)]: c.circ(x,y,10,CREAM,shadow=False)
    return c

def pegunungan():
    c=C(); c.sun(150,105); c.cloud(560,85); c.cloud(1010,120,.8)
    c.poly([(0,520),(300,170),(560,520)],(122,142,132))
    c.poly([(230,255),(300,170),(372,255),(330,232),(300,262),(268,232)],PAPER,shadow=False)
    c.poly([(380,540),(720,120),(1060,540)],SAGE_L)
    c.poly([(635,215),(720,120),(805,215),(760,190),(720,225),(680,190)],PAPER,shadow=False)
    c.poly([(820,540),(1080,240),(1280,420),(1280,540)],(96,116,96))
    c.hill(540,SAGE,26,13); c.rect(0,620,W,100,(74,96,62),shadow=False)
    c.house(520,470,270,165,wall=WOOD,roof=SOOT)
    for x,y,s in [(180,640,1),(300,665,.8),(950,650,1),(1080,670,.85),(90,675,.75)]:
        c.rect(x-7*s,y-55*s,14*s,58*s,WOOD_D,shadow=False)
        for i in range(3): c.poly([(x-(58-i*14)*s,y-(45+i*42)*s),(x+(58-i*14)*s,y-(45+i*42)*s),(x,y-(115+i*42)*s)],SAGE)
    c.poly([(600,720),(655,635),(700,635),(790,720)],SAND)
    return c

PLACES=[
 ("halaman-rumah","Halaman depan rumah",halaman),
 ("kebun","Kebun",kebun),
 ("ruang-kerja","Ruang kerja / studio",ruang_kerja),
 ("jalan-kampung","Jalan kampung",jalan),
 ("warung","Warung",warung),
 ("kafe","Kafe",kafe),
 ("pantai","Pantai",pantai),
 ("pegunungan-desa","Pegunungan desa",pegunungan),
]

def main():
    root="/home/hatch/workspace"
    outdir=f"{root}/content-engine/primitives/backgrounds"; os.makedirs(outdir,exist_ok=True)
    os.makedirs(f"{root}/your_files/background-places",exist_ok=True)
    # SDQ sprite for scale proof in contact sheet only
    body=Image.open(f"{root}/stage-library/public/sdq/variants/body-sage-tee-cargo-backward-cap-explain.png").convert("RGBA")
    face=Image.open(f"{root}/stage-library/public/sdq/face-smile-rest.png").convert("RGBA")
    char=Image.alpha_composite(body,face).resize((144*2,240*2),Image.NEAREST)
    tiles=[]
    for name,label,fn in PLACES:
        c=fn(); c.texture(hash(name)%97)
        c.im.save(f"{outdir}/{name}.png"); c.im.save(f"{root}/your_files/background-places/{name}.png")
        t=c.im.copy(); t.paste(char,(28,H-480-58),char)  # edge, center free
        t=t.resize((640,360),Image.LANCZOS)
        d=ImageDraw.Draw(t); d.rounded_rectangle([14,312,14+len(label)*13+24,348],8,fill=SOOT)
        d.text((26,330),label,font=font(21),fill=CREAM,anchor="lm")
        tiles.append(t)
    sheet=Image.new("RGB",(640*2+36,360*4+60),(28,26,24))
    for i,t in enumerate(tiles): sheet.paste(t,(12+(i%2)*652,12+(i//2)*372))
    sheet.save(f"{root}/your_files/background-places-contact.png")
    # registry
    regp=f"{root}/content-engine/primitives/registry.json"; reg=json.load(open(regp))
    reg["backgrounds"]={
      "style":"paper-cut layered, brand palette (warm paper/soot/sage), character pixel art stands at edge, center free for primitives",
      "format":"1280x720 landscape PNG, generator stage-library/scripts/generate_backgrounds.py",
      "parameters":["place","timeOfDay (planned overlay)","format"],
      "places":{name:{"label":label,"file":f"primitives/backgrounds/{name}.png"} for name,label,_ in PLACES},
    }
    if "backgrounds" not in reg["stage"].get("locations",[]):
        reg["stage"]["locations"]=list(dict.fromkeys(reg["stage"]["locations"]+[n for n,_,_ in PLACES]))
    json.dump(reg,open(regp,"w"),indent=2,ensure_ascii=False)
    print("places",len(PLACES),"registry ok")

if __name__=="__main__": main()
