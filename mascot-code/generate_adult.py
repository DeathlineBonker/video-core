#!/usr/bin/env python3
"""Adult-proportion paper-cut mascot, parametric code -> transparent PNG/SVG.
Proportion system: total height 860 units, head 150 units = 5.7 heads.
Long neck/torso/legs, tapered limbs, natural elongated hands. Pose = joint angles.
Render: ~/workspace/cinetic/.venv/bin/python generate_adult.py
"""
import math, os, subprocess, sys
try:
    import skia
except Exception:
    skia=None

OUT = os.path.expanduser("~/workspace/your_files/mascot-adult")
os.makedirs(OUT, exist_ok=True)
SKIN="#EFC39B"; SKIN_D="#D8A173"; SKIN_L="#F7D7B4"; HAIR="#211D1A"; HAIR_L="#3A342F"
SAGE="#3F5244"; SAGE_D="#32453A"; SAGE_L="#4C6353"; CREAM="#EFE6D2"; CREAM_D="#DCCBA9"
SOOT="#1C1A18"; PAPER="#FBF9F5"; BLUSH="#E8A37C"; SHADOW="rgba(28,26,24,0.15)"

# angles deg: 0=right, 90=down. upper/fore lengths allow foreshortening (think).
POSES={
 "idle":     dict(l=(102,94),  r=(78,86),   legs=(7,-7),   expr="smile"),
 "wave":     dict(l=(102,94),  r=(-48,-96), legs=(7,-7),   expr="smile"),
 "point":    dict(l=(102,94),  r=(-6,-6),   legs=(10,-10), expr="focus"),
 "explain":  dict(l=(138,112), r=(42,68),   legs=(10,-10), expr="smile"),
 "think":    dict(l=(96,70),   r=(82,-104), legs=(5,-12),  expr="think", rlen=(72,112)),
 "celebrate":dict(l=(-132,-96),r=(-48,-84), legs=(15,-15), expr="laugh"),
}
UPPER, FORE = 128, 116
SHOULDER={"l":(172,242),"r":(308,242)}

def pt(p,ang,ln):
    a=math.radians(ang); return (p[0]+ln*math.cos(a),p[1]+ln*math.sin(a))
def perp(ang): a=math.radians(ang+90); return (math.cos(a),math.sin(a))
def taper(a,b,wa,wb,fill,extra=""):
    px,py=perp(math.degrees(math.atan2(b[1]-a[1],b[0]-a[0])))
    pts=[(a[0]+px*wa/2,a[1]+py*wa/2),(b[0]+px*wb/2,b[1]+py*wb/2),
         (b[0]-px*wb/2,b[1]-py*wb/2),(a[0]-px*wa/2,a[1]-py*wa/2)]
    d="M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in pts)+"Z"
    return f'<path d="{d}" fill="{fill}" {extra}/>'
def limb(a,b,c,wa,wb,wc,fill):
    # two tapered segments + round joints, paper-cut flat shapes (not sticks)
    return (taper(a,b,wa,wb,fill)+taper(b,c,wb,wc,fill)
      +f'<circle cx="{b[0]:.1f}" cy="{b[1]:.1f}" r="{wb/2:.1f}" fill="{fill}"/>')

def hand(ha,ang,side,fill=SKIN):
    # elongated palm + 4 fingers + thumb, rotated along forearm direction
    rot=ang-90
    fingers="".join(
      f'<rect x="{-13+i*7}" y="{-34-(4 if i in (1,2) else 0)}" width="6" height="{22+(5 if i in (1,2) else 0)}" rx="3" fill="{fill}"/>'
      for i in range(4))
    thumb_x=14 if side=="l" else -20
    return (f'<g transform="translate({ha[0]:.1f} {ha[1]:.1f}) rotate({rot:.1f}) scale(1.25)">'
      f'{fingers}<path d="M-14 -16 Q-16 12 0 18 Q16 12 14 -16 Q0 -22 -14 -16Z" fill="{fill}"/>'
      f'<rect x="{thumb_x}" y="-8" width="7" height="20" rx="3.5" fill="{fill}" transform="rotate({-28 if side=="l" else 28} {thumb_x+3} 0)"/></g>')

def arm(side,angles,lens=None,shadow=False):
    upper,fore=lens or (UPPER,FORE)
    sh=SHOULDER[side]; el=pt(sh,angles[0],upper); ha=pt(el,angles[1],fore)
    if shadow:
        s=limb(sh,el,ha,40,34,26,SHADOW)+hand(ha,angles[1],side,SHADOW)
        return f'<g transform="translate(7 9)">{s}</g>'
    s=limb(sh,el,ha,38,32,24,SKIN)
    s+=f'<path d="M{el[0]-14:.1f} {el[1]:.1f} Q{el[0]:.1f} {el[1]+7:.1f} {el[0]+14:.1f} {el[1]:.1f}" fill="none" stroke="{SKIN_D}" stroke-width="3" opacity="0.55"/>'
    # tee sleeve: tapered paper layer over first half of upper arm + cuff band
    s1=pt(sh,angles[0],upper*0.52); s0=pt(sh,angles[0],-6)
    s+=f'<circle cx="{sh[0]:.1f}" cy="{sh[1]:.1f}" r="23" fill="{SAGE}"/>'+taper(s0,s1,48,44,SAGE)
    c1=pt(sh,angles[0],upper*0.44); c2=pt(sh,angles[0],upper*0.54)
    s+=taper(c1,c2,48,46,SAGE_D)
    s+=hand(ha,angles[1],side)
    wr=pt(el,angles[1],fore-16)
    if side=="l": # watch, viewer-left wrist
        s+=f'<circle cx="{wr[0]:.1f}" cy="{wr[1]:.1f}" r="14" fill="{SOOT}"/><circle cx="{wr[0]:.1f}" cy="{wr[1]:.1f}" r="10" fill="{PAPER}"/><path d="M{wr[0]:.1f} {wr[1]:.1f} L{wr[0]:.1f} {wr[1]-6:.1f} M{wr[0]:.1f} {wr[1]:.1f} L{wr[0]+5:.1f} {wr[1]+2:.1f}" stroke="{SOOT}" stroke-width="2.4" stroke-linecap="round"/>'
    else: # string bracelet + beads
        for d in (0,8):
            w2=pt(el,angles[1],fore-16-d)
            s+=f'<circle cx="{w2[0]:.1f}" cy="{w2[1]:.1f}" r="15" fill="none" stroke="#8A5A3B" stroke-width="3"/>'
        for i in range(5):
            a=math.radians(angles[1]+90+i*30-60)
            s+=f'<circle cx="{wr[0]+15*math.cos(a):.1f}" cy="{wr[1]+15*math.sin(a):.1f}" r="3.4" fill="{SAGE if i%2 else CREAM_D}"/>'
    return s

def legs(spreads,shadow=False):
    s=""
    for side,spread in zip("lr",spreads):
        hip=(208,470) if side=="l" else (272,470)
        knee=pt(hip,90+spread*0.55,168); ankle=pt(knee,90+spread,162)
        if shadow:
            s+=f'<g transform="translate(7 9)">{limb(hip,knee,ankle,64,46,32,SHADOW)}</g>'; continue
        s+=limb(hip,knee,ankle,66,50,38,CREAM)
        # calf shading layer
        s+=taper(pt(knee,90+spread,18),pt(knee,90+spread,130),40,30,CREAM_D,'opacity="0.45"')
        s+=taper(pt(knee,90+spread,138),pt(knee,90+spread,158),42,40,CREAM_D)
        # shoe: long adult foot
        ax,ay=ankle; d=1 if side=="r" else -1
        s+=(f'<path d="M{ax-16*d:.1f} {ay+8:.1f} Q{ax-15*d:.1f} {ay-14:.1f} {ax+2*d:.1f} {ay-13:.1f} '
            f'L{ax+40*d:.1f} {ay+2:.1f} Q{ax+54*d:.1f} {ay+8:.1f} {ax+50*d:.1f} {ay+18:.1f} '
            f'L{ax-12*d:.1f} {ay+18:.1f} Q{ax-18*d:.1f} {ay+16:.1f} {ax-16*d:.1f} {ay+8:.1f}Z" fill="{SOOT}"/>'
            f'<rect x="{min(ax-17,ax+50*d):.1f}" y="{ay+16:.1f}" width="68" height="8" rx="4" fill="{PAPER}"/>')
    return s

def face(expr):
    if expr=="laugh":
        eyes=(f'<path d="M196 118 Q208 108 220 118" fill="none" stroke="{SOOT}" stroke-width="5" stroke-linecap="round"/>'
              f'<path d="M260 118 Q272 108 284 118" fill="none" stroke="{SOOT}" stroke-width="5" stroke-linecap="round"/>')
    else:
        dx=4 if expr=="think" else 0; dy=-3 if expr=="think" else 0
        eyes="".join(f'<ellipse cx="{x+dx}" cy="{118+dy}" rx="6.5" ry="8.5" fill="{SOOT}"/><circle cx="{x+dx+2}" cy="{115+dy}" r="2.2" fill="{PAPER}"/>' for x in (208,272))
    by=98 if expr!="focus" else 103
    brows=(f'<path d="M194 {by+3} Q208 {by-4} 222 {by+1}" fill="none" stroke="{HAIR}" stroke-width="5.5" stroke-linecap="round"/>'
           f'<path d="M258 {by+1} Q272 {by-4} 286 {by+3}" fill="none" stroke="{HAIR}" stroke-width="5.5" stroke-linecap="round"/>')
    mouth={"smile":f'<path d="M220 158 Q240 172 260 158" fill="none" stroke="{SOOT}" stroke-width="5" stroke-linecap="round"/>',
           "focus":f'<path d="M226 162 Q240 168 254 162" fill="none" stroke="{SOOT}" stroke-width="5" stroke-linecap="round"/>',
           "think":f'<path d="M228 166 Q242 160 254 165" fill="none" stroke="{SOOT}" stroke-width="5" stroke-linecap="round"/>',
           "laugh":f'<path d="M216 152 Q240 186 264 152 Q240 164 216 152Z" fill="#7A3B2E"/><path d="M226 166 Q240 176 254 166 Q240 171 226 166Z" fill="#C96F5A"/>'}[expr]
    return (f'<ellipse cx="196" cy="146" rx="11" ry="7" fill="{BLUSH}" opacity="0.45"/>'
            f'<ellipse cx="284" cy="146" rx="11" ry="7" fill="{BLUSH}" opacity="0.45"/>'
            +brows+eyes
            +f'<path d="M240 124 Q246 140 238 147" fill="none" stroke="{SKIN_D}" stroke-width="4" stroke-linecap="round"/>'+mouth)

def svg(name):
    p=POSES[name]
    torso=f'''
    <g transform="translate(7 9)"><path d="M168 228 Q240 208 312 228 L300 408 Q240 422 180 408Z" fill="{SHADOW}"/></g>
    <path d="M168 228 Q240 208 312 228 L300 408 Q240 422 180 408Z" fill="{SAGE}"/>
    <path d="M168 228 Q240 208 312 228 L308 258 Q240 240 172 258Z" fill="{SAGE_L}" opacity="0.55"/>
    <path d="M214 212 Q240 236 266 212 Q240 224 214 212Z" fill="{SAGE_D}"/>
    <path d="M186 392 Q240 404 294 392 L300 408 Q240 422 180 408Z" fill="{SAGE_D}"/>
    <g><rect x="222" y="300" width="36" height="36" rx="4" fill="none" stroke="{PAPER}" stroke-width="3.5"/>
    <path d="M230 310 L230 328 M225 310 L235 310 M225 328 L235 328" stroke="{PAPER}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M254 314 Q246 306 242 314 Q240 320 248 322 Q256 324 254 330 Q250 336 242 330" stroke="{PAPER}" stroke-width="3" fill="none" stroke-linecap="round"/></g>'''
    shorts=f'''
    <g transform="translate(7 9)"><path d="M180 402 L300 402 L308 548 Q262 562 248 546 L240 478 L232 546 Q218 562 172 548Z" fill="{SHADOW}"/></g>
    <path d="M180 402 L300 402 L308 548 Q262 562 248 546 L240 478 L232 546 Q218 562 172 548Z" fill="{CREAM}"/>
    <rect x="180" y="402" width="120" height="20" fill="{CREAM_D}"/>
    <circle cx="240" cy="412" r="5" fill="{SAGE_D}"/><path d="M240 422 L240 452" stroke="{CREAM_D}" stroke-width="4"/>
    <path d="M184 430 Q206 452 224 448 M296 430 Q274 452 256 448" fill="none" stroke="{CREAM_D}" stroke-width="4"/>
    <g fill="none" stroke="{CREAM_D}" stroke-width="3.5" stroke-dasharray="6 5">
      <rect x="186" y="482" width="46" height="44" rx="6"/><rect x="248" y="482" width="46" height="44" rx="6"/></g>
    <path d="M186 482 L232 482 L226 500 L192 500Z" fill="{CREAM_D}"/>
    <path d="M248 482 L294 482 L288 500 L254 500Z" fill="{CREAM_D}"/>
    <path d="M172 548 Q218 562 232 546 L234 532 Q206 544 174 534Z" fill="{CREAM_D}"/>
    <path d="M308 548 Q262 562 248 546 L246 532 Q274 544 306 534Z" fill="{CREAM_D}"/>'''
    head=f'''
    <path d="M172 90 Q168 20 240 18 Q312 20 308 90 L314 268 Q286 286 272 250 L208 250 Q194 286 166 268Z" fill="{HAIR}"/>
    <rect x="223" y="168" width="34" height="56" rx="13" fill="{SKIN_D}"/>
    <ellipse cx="176" cy="116" rx="11" ry="17" fill="{SKIN}"/><ellipse cx="304" cy="116" rx="11" ry="17" fill="{SKIN}"/>
    <g transform="translate(6 8)"><path d="M178 96 Q180 34 240 30 Q300 34 302 96 Q300 148 274 176 Q240 194 206 176 Q180 148 178 96Z" fill="{SHADOW}"/></g>
    <path d="M178 96 Q180 34 240 30 Q300 34 302 96 Q300 148 274 176 Q240 194 206 176 Q180 148 178 96Z" fill="{SKIN}"/>
    <path d="M206 176 Q240 194 274 176 Q262 188 240 190 Q218 188 206 176Z" fill="{SKIN_D}" opacity="0.35"/>
    <path d="M176 104 Q170 28 240 24 Q310 28 304 104 Q300 66 272 56 Q224 76 196 62 Q180 74 176 104Z" fill="{HAIR}"/>
    <path d="M190 58 Q228 36 272 44 Q226 50 198 72Z" fill="{HAIR_L}"/>
    <path d="M176 104 L190 100 L188 252 Q174 240 172 190Z" fill="{HAIR}"/>
    <path d="M304 104 L290 100 L292 252 Q306 240 308 190Z" fill="{HAIR}"/>'''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 920" width="720" height="1380">
    {legs(p["legs"],True)}{arm("l",p["l"],p.get("llen"),True)}{arm("r",p["r"],p.get("rlen"),True)}
    {legs(p["legs"])}{torso}{shorts}
    {arm("l",p["l"],p.get("llen"))}{arm("r",p["r"],p.get("rlen"))}{head}{face(p["expr"])}</svg>'''

def render(s,path,w=720,h=1380):
    if skia is None:
        import resvg_py
        png=resvg_py.svg_to_bytes(svg_string=s,width=w,height=h)
        open(path,'wb').write(bytes(png)); return
    dom=None
    for _ in range(5):
        dom=skia.SVGDOM.MakeFromStream(skia.MemoryStream(s.encode()))
        if dom: break
    assert dom
    surf=skia.Surface(w,h)
    with surf as c:
        c.clear(skia.ColorTRANSPARENT); dom.setContainerSize(skia.Size(w,h)); dom.render(c)
    surf.makeImageSnapshot().save(path,skia.kPNG)

if __name__=="__main__":
    if len(sys.argv)>1:
        n=sys.argv[1]; s=svg(n)
        open(os.path.join(OUT,f"mascot-{n}.svg"),"w").write(s)
        render(s,os.path.join(OUT,f"mascot-{n}.png")); print(n,"ok")
    else:
        for n in POSES: subprocess.run([sys.executable,__file__,n],check=True)
