#!/usr/bin/env python3
"""Parametric paper-cut mascot: one geometry source -> SVG -> transparent PNG.
Poses/expressions are variables, not redraws. Render: cinetic venv python."""
import math, os
import skia

OUT = os.path.expanduser("~/workspace/your_files/mascot-transparent")
os.makedirs(OUT, exist_ok=True)

# Brand palette (locked)
SKIN="#C68863"; SKIN_D="#A96F4E"; HAIR="#211D1A"; SAGE="#3F5244"; SAGE_D="#32453A"
CREAM="#EFE6D2"; CREAM_D="#DCCBA9"; SOOT="#1C1A18"; PAPER="#FBF9F5"; BLUSH="#D98E6A"

POSES = {  # shoulder->elbow->hand angles (deg, 0=right, 90=down), leg spread
 "idle":      dict(l=(115,100), r=(65,80),   legs=(-6,6),  expr="smile"),
 "wave":      dict(l=(115,100), r=(-35,-82),legs=(-6,6),  expr="smile"),
 "point":     dict(l=(115,100), r=(-8,-8),   legs=(-8,8),  expr="focus"),
 "explain":   dict(l=(150,120), r=(30,60),   legs=(-8,8),  expr="smile"),
 "think":     dict(l=(100,55),  r=(-70,172),  legs=(-4,10), expr="think"),
 "celebrate": dict(l=(-145,-100),r=(-35,-82),legs=(-14,14),expr="laugh"),
}
UPPER, FORE = 62, 58

def pt(p, ang, ln):
    a = math.radians(ang); return (p[0]+ln*math.cos(a), p[1]+ln*math.sin(a))

def arm(side, angles, shadow=False):
    sh = (132,262) if side=="l" else (268,262)
    el = pt(sh, angles[0], UPPER); ha = pt(el, angles[1], FORE)
    off = (7,9) if shadow else (0,0)
    def L(a,b,w,c): return f'<line x1="{a[0]+off[0]:.1f}" y1="{a[1]+off[1]:.1f}" x2="{b[0]+off[0]:.1f}" y2="{b[1]+off[1]:.1f}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
    if shadow:
        return L(sh,el,40,"rgba(28,26,24,0.16)")+L(el,ha,34,"rgba(28,26,24,0.16)")+f'<circle cx="{ha[0]+off[0]:.1f}" cy="{ha[1]+off[1]:.1f}" r="19" fill="rgba(28,26,24,0.16)"/>'
    s = L(sh,el,38,SKIN)+L(el,ha,32,SKIN)
    # sleeve over upper arm (first 55%)
    mid = pt(sh, angles[0], UPPER*0.58)
    s += L(sh,mid,46,SAGE)+L(pt(sh,angles[0],UPPER*0.5),mid,48,SAGE_D) if False else L(sh,mid,46,SAGE)
    c1 = pt(sh, angles[0], UPPER*0.46); c2 = pt(sh, angles[0], UPPER*0.60)
    s += L(c1,c2,47,SAGE_D)
    # hand: palm + thumb bump
    s += f'<circle cx="{ha[0]:.1f}" cy="{ha[1]:.1f}" r="18" fill="{SKIN}"/>'
    th = pt(ha, angles[1]-70, 14)
    s += f'<circle cx="{th[0]:.1f}" cy="{th[1]:.1f}" r="8" fill="{SKIN}"/>'
    # accessories near wrist
    wr = pt(el, angles[1], FORE-14)
    if side=="l":  # watch
        s += f'<circle cx="{wr[0]:.1f}" cy="{wr[1]:.1f}" r="13" fill="{SOOT}"/><circle cx="{wr[0]:.1f}" cy="{wr[1]:.1f}" r="9.5" fill="{PAPER}"/><line x1="{wr[0]:.1f}" y1="{wr[1]:.1f}" x2="{wr[0]:.1f}" y2="{wr[1]-6:.1f}" stroke="{SOOT}" stroke-width="2.4" stroke-linecap="round"/><line x1="{wr[0]:.1f}" y1="{wr[1]:.1f}" x2="{wr[0]+5:.1f}" y2="{wr[1]+2:.1f}" stroke="{SAGE}" stroke-width="2.4" stroke-linecap="round"/>'
    else:  # string bracelet: two loops + beads
        for d,r in ((0,15),(7,14)):
            w2 = pt(el, angles[1], FORE-14-d)
            s += f'<circle cx="{w2[0]:.1f}" cy="{w2[1]:.1f}" r="{r}" fill="none" stroke="#8A5A3B" stroke-width="3"/>'
        for i in range(5):
            a = math.radians(angles[1]+90+i*28-56); bx,by = wr[0]+15*math.cos(a), wr[1]+15*math.sin(a)
            s += f'<circle cx="{bx:.1f}" cy="{by:.1f}" r="3.4" fill="{SAGE if i%2 else CREAM_D}"/>'
    return s

def face(expr):
    eyes = {"laugh": ('<path d="M146 140 Q160 128 174 140" fill="none" stroke="%s" stroke-width="6" stroke-linecap="round"/><path d="M226 140 Q240 128 254 140" fill="none" stroke="%s" stroke-width="6" stroke-linecap="round"/>'%(SOOT,SOOT)),
            }.get(expr)
    if not eyes:
        dy = -4 if expr=="think" else 0; dx = 5 if expr=="think" else 0
        eyes = "".join(f'<ellipse cx="{x+dx}" cy="{140+dy}" rx="8.5" ry="11" fill="{SOOT}"/><circle cx="{x+dx+3}" cy="{136+dy}" r="3" fill="{PAPER}"/>' for x in (160,240))
    brow_y = 116 if expr!="focus" else 120
    brows = f'<path d="M144 {brow_y+4} Q160 {brow_y-4} 176 {brow_y+2}" fill="none" stroke="{HAIR}" stroke-width="6" stroke-linecap="round"/><path d="M224 {brow_y+2} Q240 {brow_y-4} 256 {brow_y+4}" fill="none" stroke="{HAIR}" stroke-width="6" stroke-linecap="round"/>'
    mouth = {
      "smile": f'<path d="M176 178 Q200 196 224 178" fill="none" stroke="{SOOT}" stroke-width="6" stroke-linecap="round"/>',
      "focus": f'<path d="M182 184 Q200 192 218 184" fill="none" stroke="{SOOT}" stroke-width="6" stroke-linecap="round"/>',
      "think": f'<path d="M186 188 Q202 182 216 188" fill="none" stroke="{SOOT}" stroke-width="6" stroke-linecap="round"/>',
      "laugh": f'<path d="M172 174 Q200 214 228 174 Q200 188 172 174Z" fill="#7A3B2E"/><path d="M180 190 Q200 204 220 190 Q200 198 180 190Z" fill="#C96F5A"/>',
      "wow":   f'<ellipse cx="200" cy="188" rx="13" ry="17" fill="#7A3B2E"/>',
    }[expr]
    return (f'<ellipse cx="138" cy="168" rx="15" ry="9" fill="{BLUSH}" opacity="0.55"/>'
            f'<ellipse cx="262" cy="168" rx="15" ry="9" fill="{BLUSH}" opacity="0.55"/>'
            + brows + eyes +
            f'<path d="M200 150 Q206 164 198 170" fill="none" stroke="{SKIN_D}" stroke-width="4.5" stroke-linecap="round"/>' + mouth)

def svg(pose_name):
    p = POSES[pose_name]; expr = p["expr"]
    # legs + shoes
    legs=""
    for side,spread in zip("lr",p["legs"]):
        hip=(168,392) if side=="l" else (232,392)
        ankle=pt(hip,90+spread,78)
        legs+=f'<line x1="{hip[0]}" y1="{hip[1]}" x2="{ankle[0]:.1f}" y2="{ankle[1]:.1f}" stroke="{SKIN}" stroke-width="34" stroke-linecap="round"/>'
        legs+=f'<path d="M{ankle[0]-24:.1f} {ankle[1]+16:.1f} q0-20 22-20 l26 0 q16 2 16 14 q0 8-10 8 l-44 0 q-10 0-10-8Z" fill="{SOOT}"/><rect x="{ankle[0]-24:.1f}" y="{ankle[1]+14:.1f}" width="64" height="7" rx="3.5" fill="{PAPER}"/>'
    body = f'''
    <!-- torso: sage tee, paper-cut layer shadow -->
    <path d="M132 248 Q200 228 268 248 L282 356 Q200 374 118 356 Z" fill="rgba(28,26,24,0.16)" transform="translate(7 9)"/>
    <path d="M132 248 Q200 228 268 248 L282 356 Q200 374 118 356 Z" fill="{SAGE}"/>
    <path d="M168 240 Q200 262 232 240 L224 228 Q200 244 176 228Z" fill="{SAGE_D}"/>
    <g><rect x="182" y="292" width="36" height="36" rx="4" fill="none" stroke="{PAPER}" stroke-width="3.5"/>
    <path d="M190 302 L190 320 M185 302 L195 302 M185 320 L195 320" stroke="{PAPER}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M214 306 Q206 298 202 306 Q200 312 208 314 Q216 316 214 322 Q210 328 202 322" stroke="{PAPER}" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    <!-- cargo shorts -->
    <path d="M120 348 L280 348 L288 424 Q246 436 214 424 L200 386 L186 424 Q154 436 112 424Z" fill="{CREAM}"/>
    <rect x="120" y="348" width="160" height="16" fill="{CREAM_D}"/>
    <circle cx="200" cy="356" r="4.5" fill="{SAGE_D}"/>
    <path d="M200 364 L200 384" stroke="{CREAM_D}" stroke-width="4"/>
    <g fill="none" stroke="{CREAM_D}" stroke-width="3.5" stroke-dasharray="6 5">
      <rect x="128" y="386" width="42" height="34" rx="5"/><rect x="230" y="386" width="42" height="34" rx="5"/></g>
    <path d="M128 386 L170 386 L164 400 L134 400Z" fill="{CREAM_D}"/>
    <path d="M230 386 L272 386 L266 400 L236 400Z" fill="{CREAM_D}"/>'''
    head = f'''
    <circle cx="104" cy="142" r="17" fill="{SKIN}"/><circle cx="296" cy="142" r="17" fill="{SKIN}"/>
    <circle cx="104" cy="142" r="8" fill="{SKIN_D}" opacity="0.5"/><circle cx="296" cy="142" r="8" fill="{SKIN_D}" opacity="0.5"/>
    <rect x="182" y="196" width="36" height="44" rx="14" fill="{SKIN_D}"/>
    <ellipse cx="207" cy="141" rx="96" ry="90" fill="rgba(28,26,24,0.16)"/>
    <ellipse cx="200" cy="132" rx="96" ry="90" fill="{SKIN}"/>
    <!-- short hair, side-swept fringe, paper layer -->
    <path d="M104 138 Q96 44 200 40 Q304 44 296 138 Q292 96 262 84 Q214 104 158 88 Q116 96 104 138Z" fill="{HAIR}"/>
    <path d="M118 96 Q170 62 238 70 Q180 78 132 108Z" fill="#3A342F" opacity="0.8"/>
    <path d="M104 138 L118 138 L114 168 Q104 160 104 138Z" fill="{HAIR}"/>
    <path d="M296 138 L282 138 L286 168 Q296 160 296 138Z" fill="{HAIR}"/>'''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520" width="800" height="1040">
    {arm("l",p["l"],True)}{arm("r",p["r"],True)}{legs}{body}
    {arm("l",p["l"])}{arm("r",p["r"])}{head}{face(expr)}</svg>'''

def render(svg_text, path, w=800, h=1040):
    dom = None
    for _ in range(5):
        stream = skia.MemoryStream(svg_text.encode())
        dom = skia.SVGDOM.MakeFromStream(stream)
        if dom: break
    assert dom, "SVG parse failed"
    surf = skia.Surface(w,h)
    with surf as canvas:
        canvas.clear(skia.ColorTRANSPARENT)
        dom.setContainerSize(skia.Size(w,h)); dom.render(canvas)
    surf.makeImageSnapshot().save(path, skia.kPNG)

if __name__ == "__main__":
    import sys, subprocess
    if len(sys.argv) > 1:  # single pose in fresh process (skia SVGDOM limit)
        name = sys.argv[1]; s = svg(name)
        open(os.path.join(OUT,f"mascot-{name}.svg"),"w").write(s)
        render(s, os.path.join(OUT,f"mascot-{name}.png")); print(name, "ok")
    else:
        for name in POSES:
            subprocess.run([sys.executable, __file__, name], check=True)
