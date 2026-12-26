#!/usr/bin/env python3
"""Validate cues.md against registry + words.json; print Leica timing table.
Usage: cues.py cues.md words.json [--registry primitives/registry.json]
Cue grammar: ## section.beat "quote 3-6 words" [sfx: pop]
then lines actor:/thing:/component:/thread:/stage:/caption:/transition:
"""
import json,re,sys,pathlib
def norm(s): return re.sub(r'[^a-z0-9 ]','',s.lower()).split()
def main():
 if len(sys.argv)<3: print(__doc__); return 2
 cues=pathlib.Path(sys.argv[1]).read_text(); words=json.loads(pathlib.Path(sys.argv[2]).read_text())
 if isinstance(words,dict): words=words.get('words',[])
 regp=pathlib.Path(sys.argv[sys.argv.index('--registry')+1]) if '--registry' in sys.argv else pathlib.Path(__file__).parent.parent/'primitives/registry.json'
 reg=json.loads(regp.read_text()); errors=[]; rows=[]
 beats=re.split(r'(?m)^##\s+',cues)[1:]
 if not beats: errors.append('no beats')
 wnorm=[norm(w.get('word',''))[0] if norm(w.get('word','')) else '' for w in words]
 for b in beats:
  head=b.splitlines()[0]; m=re.match(r'([\w.]+)\s+"([^"]+)"(?:\s*\[sfx:\s*(\w+)\])?',head)
  if not m: errors.append(f'bad beat header: {head}'); continue
  name,quote,sfx=m.groups(); q=norm(quote)
  if not 2<=len(q)<=8: errors.append(f'{name}: quote {len(q)} words')
  idx=next((i for i in range(len(wnorm)-len(q)+1) if wnorm[i:i+len(q)]==q),None)
  if idx is None: errors.append(f'{name}: quote not in transcript: {quote}'); start=end='?'
  else: start=words[idx].get('start',0); end=words[idx+len(q)-1].get('end',0)
  if sfx and sfx not in reg['sfx']: errors.append(f'{name}: unknown sfx {sfx}')
  for line in b.splitlines()[1:]:
   for comp,rest in re.findall(r'component:\s*([\w-]+)([^\n]*)',line):
    if comp not in reg.get('components',{}): errors.append(f'{name}: unknown component {comp}')
    else:
     spec=reg['components'][comp]
     for key,val in re.findall(r'(\w+)=([\w-]+)',rest):
      if key not in spec['parameters']: errors.append(f'{name}: unknown parameter {key} for {comp}')
      elif key=='theme' and val not in spec['themes']: errors.append(f'{name}: unknown theme {val}')
      elif key=='state' and val not in spec['states']: errors.append(f'{name}: unknown state {val}')
      elif key in ('preset','layoutPreset') and val not in spec.get('layoutPresets',{}): errors.append(f'{name}: unknown layout preset {val}')
   for cmode in re.findall(r'caption:\s*(\w+)',line):
    if cmode not in reg.get('caption',{}).get('modes',['top']): errors.append(f'{name}: unknown caption mode {cmode}')
   for actor in re.findall(r'actor:\s*([\w-]+)',line):
    if actor not in reg['characters']: errors.append(f'{name}: unknown actor {actor}')
   for shape in re.findall(r'thing:\s*(\w+)',line):
    if shape not in reg['things']: errors.append(f'{name}: unknown thing {shape}')
   for pose in re.findall(r'pose=(\w+)',line):
    if pose not in reg['characters'].get('ilham',reg['characters']['sdq'])['poses']: errors.append(f'{name}: unknown pose {pose}')
   for ex in re.findall(r'expression=(\w+)',line):
    if ex not in reg['characters'].get('ilham',reg['characters']['sdq'])['expressions']: errors.append(f'{name}: unknown expression {ex}')
   for loc in re.findall(r'location=(\w+)',line):
    if loc not in reg['stage']['locations']: errors.append(f'{name}: unknown location {loc}')
   for tm in re.findall(r'time=(\w+)',line):
    if tm not in reg['stage']['times']: errors.append(f'{name}: unknown time {tm}')
  rows.append((name,start,end,quote))
 print('| Beat | Start | End | Quote |'); print('|---|---:|---:|---|')
 for r in rows: print(f'| {r[0]} | {r[1]} | {r[2]} | {r[3]} |')
 if errors:
  print('\nERRORS:'); [print('-',e) for e in errors]; return 1
 print(f'\nOK {len(rows)} beats'); return 0
if __name__=='__main__': raise SystemExit(main())
