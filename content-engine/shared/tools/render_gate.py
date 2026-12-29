#!/usr/bin/env python3
"""Pre-render gate: no render without enforcement PASS.
Usage: render_gate.py --format portrait|landscape --renderer remotion|bloodshot [--project DIR] [--cue FILE]
With --project: stage_gate --through 03. Else validates shared proof cue.
"""
import argparse,pathlib,subprocess,sys
HERE=pathlib.Path(__file__).resolve().parent
a=argparse.ArgumentParser();a.add_argument('--format',required=True,choices=['portrait','landscape']);a.add_argument('--renderer',required=True,choices=['remotion','bloodshot']);a.add_argument('--project');a.add_argument('--cue');x=a.parse_args()
if x.project:
 cmd=[sys.executable,str(HERE/'stage_gate.py'),x.project,'--through','03']
else:
 cue=x.cue or str(HERE.parent/'examples'/('proof-cue.json' if x.format=='portrait' else 'proof-cue-landscape.json'))
 cmd=[sys.executable,str(HERE/'validate_parity.py'),cue,'--target',x.renderer]
print('RENDER GATE:', ' '.join(cmd)); r=subprocess.run(cmd)
if r.returncode: print('RENDER BLOCKED: enforcement gate FAIL'); raise SystemExit(r.returncode)
print('RENDER GATE PASS')
