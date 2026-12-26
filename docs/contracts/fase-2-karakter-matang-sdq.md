# Kontrak Fase 2 — Karakter matang SDQ

Tanggal 2026-12-26. Status: Pass teknis, person check James pending.

## Keputusan terkunci
- Makhluk hidup pixel art detail kode; dunia paper-cut.
- SDQ standar: taper fade, kaos sage SDQ, cargo panjang krem, jam, gelang, grid 144x240, dilarang redraw paper-cut.
- Caption atas maks 5 kata, highlight kata aktif, 3x besar, 2-3 baris, font mudah dibaca.
- Safe zone bawah selalu terisi lantai+BottomBar; karakter di atas safe zone platform.
- Landscape 1920x1080 + portrait 1080x1920; mode A James, B karakter, C berdua.
- JVC workflow, Remotion primitif+render, Cinetic Studio arah+QC, James keputusan+publish.
- Primitif dulu baru cue; aset parametrik reusable; publish hanya instruksi James; unknown dinyatakan unknown.
## Gerbang James
Evidence 2026-12-26: 20 body pose + 182 face layer (13 ekspresi x 13 viseme + blink) di stage-library/public/sdq; SdqActor.tsx sprite pixelated; viseme.ts; npm run check lulus 2026-12-26; kombinasi 3380.

## Tujuan
konsisten dinamis storytelling

## Input
sprite/kode pixel SDQ

## Tugas detail
rig wajah, 13 ekspresi, 13 viseme sinkron, 20 pose, posisi gaze scale parameter

## Output wajib
SdqActor, viseme, sprite, sheet

## Acceptance
| Kriteria | Evidence | Pass/Fail/Unknown |
|---|---|---|
| 0 piksel beda dasar, 3380 kombinasi, lip sync caption | 20 body pose + 182 face layer (13 ekspresi x 13 viseme + blink) di stage-library/public/sdq; SdqActor.tsx sprite pixelated; viseme.ts; npm run check lulus 2026-12-26; kombinasi 3380 | Pass teknis, person check James pending |

## Larangan
ganti identitas/style

## Urutan
Fase 2 hanya setelah fase sebelumnya acceptance terbukti/blocked jelas dan James setuju.
