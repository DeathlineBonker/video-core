# Roadmap Content Engine — 2026-12-26

Keputusan terkunci: makhluk hidup pixel art detail kode; dunia paper-cut; SDQ standar karakter (20 pose × 13 ekspresi × 13 viseme); caption atas maks 5 kata highlight, 3× besar 2–3 baris font mudah dibaca; safe zone bawah terisi; landscape 1920×1080 + portrait 1080×1920; konten bebas; mode A James / B karakter / C berdua.
Penyelarasan: JVC workflow stage, Remotion primitif+render, Cinetic Studio arah+QC, James keputusan+publish.

## Folder
```
content-engine/
  ROADMAP.md                 satu-satunya dokumen
  primitives/registry.json   primitif + parameter resmi (skema cue)
  primitives/characters/     standar SDQ + kode
  primitives/audio/sfx/      5 SFX
  library -> stage-library   kode Remotion
  tools/cues.py              validator cue + tabel timing
  tools/project.py           scaffold + cek output stage
  videos/_template/          template project 6 stage
  videos/<slug>/             satu folder per video
```
Dokumen teori (docs/, README, CONTEXT, alignment, cue-schema) dihapus 2026-12-26: tidak dipakai cue, tidak berdampak.

## Project video: 6 stage, output = input stage berikutnya
| Stage | Output wajib |
|---|---|
| 00_brief | brief.md + raw/ (naskah performance / raw screen-webcam-audio / musik) |
| 01_voice | voice.mp3 utuh |
| 02_transcript | words.json + transcript.md (caption/viseme/timing sinkron dari sini) |
| 03_cues | cues.md lulus tools/cues.py + tabel timing |
| 04_scene | scene Remotion + contact-sheet.png, person check |
| 05_render | landscape.mp4 + portrait.mp4 + qc.md, publish atas instruksi James |

Buat project: `tools/project.py new <slug>` · Cek kelengkapan: `tools/project.py check <slug>`

## Progress
| Item | Status | Evidence |
|---|---|---|
| Setup Cinetic+Remotion VM | Selesai | Remotion 4.0.545, Python 3.12.3, FFmpeg 9.1 |
| Panggung/layout fondasi | Selesai | caption atas 5 kata, BottomBar, proof 15s 2 format |
| Karakter SDQ | Selesai | 20×13×13, sprite tersimpan 0 piksel beda |
| Primitif paper-cut/gerak/suara | v1 selesai | Thing 21, Thread+packet, Stage lokasi×waktu, 5 SFX |
| Registry + validator | Selesai | registry v2; cues.py OK 1 beat, menolak thing tak dikenal (teruji 2026-12-26) |
| Organisasi + template 6 stage | Selesai | dokumen teori dihapus; project.py scaffold+check teruji |
| Fase 2 karakter Ilham (brand SDQ) | Pass teknis | 20 pose, 182 face layer, npm check lulus; person check pending |
| Fase 3 dunia paper-cut | Pass teknis | Thing 21, Stage lokasi/waktu, primitives-sheet |
| Fase 4 gerak/suara/cue | Pass teknis | cues.py OK + menolak palsu, 5 SFX, proof 2 format 15.019s |
| Fase 6 karakter kedua | Blocked setelah Fase 5 | dari cue gate nyata |
| Gate video raw nyata | Blocked | menunggu raw James |

## Berikutnya — inisiatif, urutan tetap
1. **Gate raw nyata (prioritas 1):** James upload satu raw screen+webcam+audio (atau naskah performance untuk TTS). Muse jalan 00→05 tanpa tanya per langkah: voice → transcript words.json → cues.md person check James → scene contact sheet → render landscape+portrait+QC. Gate lulus = pipeline terbukti; gagal = perbaiki primitif, bukan tambah fitur.
2. **Karakter kedua standar SDQ:** dibuat dari kebutuhan cue video gate itu, parameter identitas saja (20 pose × 13 ekspresi × 13 viseme sama), bukan sebelum ada cue nyata.
3. Ekspansi primitif hanya dari kekurangan yang terbukti di gate.

Menunggu James: raw pertama. Tanpa raw, tidak ada ekspansi baru.
