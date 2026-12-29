#!/usr/bin/env python3
"""Enforce dimension/safe-zone standards at every production stage.

Usage: stage_gate.py PROJECT_DIR [--through 00|01|02|03|04|05]
Canonical project metadata: 00_brief/project.json
{"formats":["portrait"],"renderer":"remotion|bloodshot|both","fps":30}
Dimensions are fixed: portrait 1080x1920, landscape 1920x1080.
Focus must be inside safe zone; supporting may enter red zone; edge-touching
focus passes (no double padding). Stage 03 delegates geometry/roles to
validate_parity.py for each declared format and renderer.
"""
import argparse,json,pathlib,struct,subprocess,sys
CANVAS={'portrait':(1080,1920),'landscape':(1920,1080)}
STAGES=['00','01','02','03','04','05']
class Gate:
 def __init__(self,root): self.root=pathlib.Path(root); self.errors=[]; self.meta={}
 def err(self,s,m): self.errors.append(f'{s}: {m}')
 def file(self,s,rel,nonempty=True):
  p=self.root/rel
  if not p.is_file(): self.err(s,f'missing {rel}'); return None
  if nonempty and p.stat().st_size==0: self.err(s,f'empty {rel}'); return None
  return p
 def s00(self):
  brief=self.file('00','00_brief/brief.md'); p=self.file('00','00_brief/project.json')
  if brief:
   t=brief.read_text(errors='ignore').lower()
   for k in ['judul:','tujuan:','mode:','format:','renderer:']:
    if k not in t:self.err('00',f'brief.md missing field {k}')
  if not p:return
  try:self.meta=json.loads(p.read_text())
  except Exception as e:self.err('00',f'project.json invalid JSON: {e}');return
  formats=self.meta.get('formats'); renderer=self.meta.get('renderer')
  if not isinstance(formats,list) or not formats or any(f not in CANVAS for f in formats):self.err('00','project.json formats must be non-empty subset of [portrait, landscape]')
  if renderer not in ('remotion','bloodshot','both'):self.err('00','project.json renderer must be remotion|bloodshot|both')
  if self.meta.get('fps')!=30:self.err('00','project.json fps must be 30')
  dims=self.meta.get('dimensions',{})
  for f in formats or []:
   if f in CANVAS and dims.get(f)!=list(CANVAS[f]):self.err('00',f'dimensions.{f} must be exactly {list(CANVAS[f])}, got {dims.get(f)!r}')
 def s01(self):
  self.file('01','01_voice/voice.md'); self.file('01','01_voice/voice.mp3')
 def s02(self):
  self.file('02','02_transcript/transcript.md'); p=self.file('02','02_transcript/words.json')
  if not p:return
  try:d=json.loads(p.read_text()); words=d.get('words',d) if isinstance(d,dict) else d
  except Exception as e:self.err('02',f'words.json invalid: {e}');return
  if not isinstance(words,list) or not words:self.err('02','words.json must contain non-empty word timestamps');return
  prev=-1
  for i,w in enumerate(words):
   text=w.get('word',w.get('text')); a=w.get('start'); b=w.get('end')
   if not text or not isinstance(a,(int,float)) or not isinstance(b,(int,float)) or b<a or a<prev:self.err('02',f'word {i} invalid/order/timestamp: {w!r}');break
   prev=a
 def s03(self):
  self.file('03','03_cues/cues.md'); p=self.file('03','03_cues/cue.json')
  if not p:
   self.err('03','canonical cue.json required; cues.md alone cannot enforce dimensions/safe-zone roles');return
  try:cue=json.loads(p.read_text())
  except Exception as e:self.err('03',f'cue.json invalid: {e}');return
  # cue may be one object or {"cues":[...]} one per format
  cues=cue.get('cues',[cue]) if isinstance(cue,dict) else []
  by={c.get('format'):c for c in cues if isinstance(c,dict)}
  renderers=['remotion','bloodshot'] if self.meta.get('renderer')=='both' else [self.meta.get('renderer')]
  validator=pathlib.Path(__file__).with_name('validate_parity.py')
  for f in self.meta.get('formats',[]):
   c=by.get(f)
   if not c:self.err('03',f'missing cue for declared format {f}');continue
   if (c.get('width'),c.get('height'))!=CANVAS[f]:self.err('03',f'{f} cue dimensions must be {CANVAS[f]}, got {(c.get("width"),c.get("height"))}')
   if c.get('fps',30)!=30:self.err('03',f'{f} cue fps must be 30')
   tmp=self.root/'03_cues'/f'.gate-{f}.json';tmp.write_text(json.dumps(c))
   try:
    for r in renderers:
     if not r:continue
     x=subprocess.run([sys.executable,str(validator),str(tmp),'--target',r],text=True,capture_output=True)
     if x.returncode:self.err('03',f'{f}/{r} parity+safe-zone FAIL:\n{x.stdout}{x.stderr}')
   finally:tmp.unlink(missing_ok=True)
 def png_size(self,p):
  b=p.read_bytes()[:24]
  return struct.unpack('>II',b[16:24]) if len(b)==24 and b[:8]==b'\x89PNG\r\n\x1a\n' else None
 def s04(self):
  scene=self.file('04','04_scene/scene.md')
  if scene:
   t=scene.read_text(errors='ignore').lower()
   for k in ['cue: 03_cues/cue.json','focus: inside safe zone','supporting: red zone allowed','no double padding: edge-touching allowed']:
    if k not in t:self.err('04',f'scene.md missing structured compliance line {k!r}')
  for f in self.meta.get('formats',[]):
   p=self.file('04',f'04_scene/contact-sheet-{f}.png')
   if p and self.png_size(p)!=CANVAS[f]:self.err('04',f'contact-sheet-{f}.png dimensions must be {CANVAS[f]}, got {self.png_size(p)}')
 def s05(self):
  qc=self.file('05','05_render/qc.md')
  if qc:
   t=qc.read_text(errors='ignore').lower()
   for k in ['stage 00: pass','stage 01: pass','stage 02: pass','stage 03: pass','stage 04: pass','dimensions: pass','safe zone: pass','focus: pass','supporting: pass','fps: 30','person check:']:
    if k not in t:self.err('05',f'qc.md missing structured result {k!r}')
  for f in self.meta.get('formats',[]):
   p=self.file('05',f'05_render/{f}.mp4')
   if not p:continue
   x=subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height,r_frame_rate','-of','json',str(p)],text=True,capture_output=True)
   try:s=json.loads(x.stdout)['streams'][0]; dims=(s['width'],s['height']); fps=eval(s.get('r_frame_rate','0/1')) if '/' in str(s.get('r_frame_rate')) else float(s.get('r_frame_rate',0))
   except Exception:self.err('05',f'{f}.mp4 ffprobe failed: {x.stderr.strip()}');continue
   if dims!=CANVAS[f]:self.err('05',f'{f}.mp4 dimensions must be {CANVAS[f]}, got {dims}')
   if abs(fps-30)>0.01:self.err('05',f'{f}.mp4 fps must be 30, got {fps:g}')
def main():
 a=argparse.ArgumentParser();a.add_argument('project');a.add_argument('--through',choices=STAGES,default='05');x=a.parse_args()
 g=Gate(x.project)
 for s in STAGES[:STAGES.index(x.through)+1]:
  before=len(g.errors);getattr(g,'s'+s)();print(f"{s}: {'PASS' if len(g.errors)==before else 'FAIL'}")
 if g.errors:
  print('\nERRORS:');[print('-',e) for e in g.errors];return 1
 print('RESULT: PASS — dimensions/safe-zone/focus-supporting/no-double-padding enforced through stage '+x.through);return 0
if __name__=='__main__':raise SystemExit(main())
