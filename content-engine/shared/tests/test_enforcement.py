#!/usr/bin/env python3
"""Regression suite E1-E3: safe-zone enforcement holes must stay closed."""
import copy,json,pathlib,subprocess,sys,tempfile
HERE=pathlib.Path(__file__).resolve(); SHARED=HERE.parents[1]
BASE=json.loads((SHARED/'examples/proof-cue.json').read_text()) if (SHARED/'examples/proof-cue.json').exists() else json.loads(pathlib.Path.home().joinpath('workspace/content-engine/shared/examples/proof-cue.json').read_text())
VALIDATOR=SHARED/'tools/validate_parity.py'
def run(cue,target='remotion'):
 with tempfile.NamedTemporaryFile('w',suffix='.json',delete=False) as f: json.dump(cue,f); p=f.name
 x=subprocess.run([sys.executable,str(VALIDATOR),p,'--target',target],text=True,capture_output=True)
 return x.returncode,x.stdout+x.stderr
def case(name,mut,expect):
 cue=copy.deepcopy(BASE); mut(cue)
 for target in ('remotion','bloodshot'):
  code,out=run(cue,target)
  ok=(code==0)==expect
  print(f"{'PASS' if ok else 'FAIL'} {name} [{target}] exit={code} expect={'pass' if expect else 'fail'}")
  if not ok: print(out); return False
 return True
def beat(c): return c['beats'][0]
cases=[
 ('valid proof',lambda c:None,True),
 ('focus 1px outside',lambda c:beat(c)['components'][0].update(x=69),False),
 ('focus edge touching',lambda c:None,True),
 ('supporting red zone',lambda c:None,True),
 ('caption supporting locked',lambda c:beat(c)['caption'].update(safeZoneRole='supporting'),False),
 ('focus rect unknown',lambda c:[beat(c)['components'][0].pop(k) for k in ('x','y','width','height')],False),
 ('caption derived from bubble',lambda c:None,True),
 ('caption derived actor mouth',lambda c:beat(c).update(components=[x for x in beat(c)['components'] if x['type']!='chat-bubble']),True),
 ('scale 3 focus outside',lambda c:beat(c)['components'][1].update(scale=3),False),
 ('negative width',lambda c:beat(c)['components'][0].update(width=-500),False),
 ('zero height',lambda c:beat(c)['components'][0].update(height=0),False),
 ('focus rotation',lambda c:beat(c)['components'][0].update(rotation=15),False),
 ('actor missing position',lambda c:[beat(c)['actor'].pop(k) for k in ('x','y','height')],False),
 ('nested child offset outside',lambda c:beat(c)['components'][0].update(children=[{'type':'label-card','x':900,'y':0,'width':100,'height':100,'safeZoneRole':'focus'}]),False),
 ('nested child offset inside',lambda c:beat(c)['components'][0].update(children=[{'type':'label-card','x':0,'y':0,'width':100,'height':100,'safeZoneRole':'focus'}]),True),
]
if __name__=='__main__':
 results=[case(n,m,e) for n,m,e in cases]
 print(f"RESULT: {'PASS' if all(results) else 'FAIL'} {sum(results)}/{len(results)} cases x2 renderers")
 raise SystemExit(0 if all(results) else 1)
