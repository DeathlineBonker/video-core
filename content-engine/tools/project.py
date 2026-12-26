#!/usr/bin/env python3
"""Scaffold/check video project: 6 stages, output stage = input next.
Usage: project.py new <slug> | project.py check <slug-or-path>"""
import pathlib, shutil, sys
ROOT=pathlib.Path(__file__).parent.parent
STAGES={"00_brief":["brief.md"],"01_voice":["voice.mp3"],"02_transcript":["words.json","transcript.md"],"03_cues":["cues.md"],"04_scene":["contact-sheet.png"],"05_render":["landscape.mp4","portrait.mp4","qc.md"]}
def main():
 if len(sys.argv)<3: print(__doc__); return 2
 cmd,slug=sys.argv[1],sys.argv[2]
 dest=pathlib.Path(slug) if '/' in slug else ROOT/'videos'/slug
 if cmd=='new':
  if dest.exists(): print(f'exists: {dest}'); return 1
  shutil.copytree(ROOT/'videos/_template',dest); print(f'created {dest}'); return 0
 if cmd=='check':
  ok=True
  for stage,outs in STAGES.items():
   missing=[o for o in outs if not (dest/stage/o).exists()]
   print(f"{stage}: {'OK' if not missing else 'missing '+', '.join(missing)}")
   ok=ok and not missing
  return 0 if ok else 1
 print(__doc__); return 2
if __name__=='__main__': raise SystemExit(main())
