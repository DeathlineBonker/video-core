# Stage gates — dimensions, safe zone, focus/supporting

One rule set, both renderers. Portrait is exactly 1080x1920; landscape is
exactly 1920x1080; fps 30. Portrait safe zone is James's manual Reels L-shape
(upper x70..1025 y250..1110; lower x70..887 y1110..1500). Landscape title-safe
is x96..1824 y54..1026.

`focus` (caption/chat-bubble locked, main illustration, key text/data/logo/
face) must stay inside. `supporting` (background, props, decorative card/
actor body, transition, bottom bar) may enter the red zone and is not rigidly
clamped. No double padding: focus may touch the safe-zone edge exactly.

| Stage | Enforced | Fail example |
|---|---|---|
| 00 brief | project.json formats/renderer/fps/exact dimensions; brief fields | portrait declared 720x1280 |
| 01 voice | voice.md + non-empty voice.mp3 | missing/empty audio |
| 02 transcript | non-empty ordered word timestamps | plain text, end<start |
| 03 cues | canonical cue.json per format; exact canvas/fps; validate_parity per renderer incl. focus/supporting safe zone | focus 1px outside; caption supporting; unknown primitive |
| 04 scene | structured compliance lines; contact sheet per format at exact canvas | wrong sheet dimensions |
| 05 render | ffprobe exact MP4 dimensions + fps 30; structured qc stage results | 540x960 final claimed portrait; fps != 30 |

Enforcement E1-E3 (2026-12-29): focus without rect FAILs (caption/chat-bubble
geometry is derived from the same-beat bubble component, actor mouth +
ChatBubble spacing, or top strip and then tested — never skipped);
width/height <= 0, scale <= 0 rejected; scale applied before containment;
focus rotation rejected until rotated bounding-box check exists; actor
without x/y/height FAILs (face unverifiable); nested child rects are
parent-offset + child rect. Render paths run render_gate.py first
(Remotion npm render:* and Bloodshot generate_scene.py); no bypass flag.
Regression: `python3 shared/tests/test_enforcement.py` (15 cases x2 renderers).

Run: `python3 shared/tools/stage_gate.py videos/<slug> [--through 03]`.
`tools/project.py check <slug>` delegates to this gate. A FAIL stops the next
stage; do not render around it. Person check remains separate from technical
PASS.
