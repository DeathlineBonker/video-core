# Kontrak Fase 4 — Gerak transisi suara cue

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
Evidence 2026-12-26: cues.py OK 1 beat tabel timing 0.0-1.6, menolak unknown thing bendaPalsu exit1; Thread+packet; 5 SFX wav; proof 1920x1080 + 1080x1920 h264+aac 15.019s.

## Tujuan
cue full control akurat

## Input
registry+timing

## Tugas detail
Thread packet, pop slide rise, continuous end=start, SFX, validator cues, scaffold project

## Output wajib
motion, registry, tools, SFX

## Acceptance
| Kriteria | Evidence | Pass/Fail/Unknown |
|---|---|---|
| cue lulus tabel timing, palsu ditolak, packet kata pemicu | cues.py OK 1 beat tabel timing 0.0-1.6, menolak unknown thing bendaPalsu exit1; Thread+packet; 5 SFX wav; proof 1920x1080 + 1080x1920 h264+aac 15.019s | Pass teknis, person check James pending |

## Larangan
dokumen teori, aset luar registry

## Urutan
Fase 4 hanya setelah fase sebelumnya acceptance terbukti/blocked jelas dan James setuju.
