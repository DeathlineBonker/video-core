# VideoCore — Roadmap & Progress

Terakhir diperbarui: 2026-12-28. Repo: `DeathlineBonker/video-core` (sinkronisasi ringan via custom GitHub MCP; tanpa raw media/binary berat/node_modules).

## Keputusan terkunci

- **Ilham** adalah nama orang/karakter. **SDQ** adalah brand-nya (tulisan kaos tetap SDQ). Registry utama `ilham`; `sdq` alias deprecated untuk cue lama.
- Content engine berbasis kode untuk landscape 1920×1080 + portrait 1080×1920, Reels + YouTube long-form, konten general. Tiga mode: James saja, karakter saja, berdua.
- Primitif/component = full code file (sumber kebenaran, mudah refine/reuse/replicate). Pengecualian: background tempat/storytelling detail boleh aset binary PNG reusable bila hasilnya lebih detail; manifest/prompt tetap dicatat dan PNG berat tidak disinkronkan ke GitHub.
- **Art direction:** pixel art hanya untuk asset code (karakter dan primitif/properti code); background binary mengikuti style contract v3 hasil audit brand bible vs contoh Henry: minimalist flat gouache, 3–4 objek besar, negative space 40–60%, sage aksen fokal ≤15%, conceptual still life; bukan detailed busy watercolor landscape/woodblock scenery, bukan pixel art. Garis bersih/paper-cut bila keterbacaan/scaling jelas lebih baik: browser, terminal, code editor, chart, diagram, UI banyak teks. Konsistensi dari palet/grid/outline/shadow yang sama. Palet: warm paper `#FBF9F5`, soot `#1C1A18`, sage `#3F5244`, dark plate `#181816`; anti-hype, tanpa purple gradient. Kontrak terkunci: minimalist flat gouache di warm paper, maksimum 3–4 objek besar, satu metafora fisik/still life, negative space 40–60%, sage aksen fokal ≤15%, hampir tanpa outline, tanpa detailed busy landscape/woodblock scenery/pixel art/clutter/teks/logo. Contoh Henry adalah bukti interpretasi brand bible yang benar, bukan komposisi untuk dicopy; pixel art hanya asset code.
- Background tempat detail untuk storytelling; explanation/ilustrasi memakai background agak polos.
- **Layout fleksibel rapi ala JVC/Jack Vancliff:** space dimaksimalkan, tidak ada area kosong kecuali safe zone yang terisi BottomBar. Karakter tidak terkunci di pojok: kecil di tepi bila ilustrasi/component dominan, di tengah bila objek minimal dan karakter fokus.
- Caption maks 5 kata tampil, kata diucapkan di-highlight. Mode `bubble` (ChatBubble) dan `top` (cadangan). Ekspresi/mulut sinkron caption+topik; SFX tepat di beat visual/transcript.

## Status per 2026-12-27

| Area | Status | Bukti/catatan |
|---|---|---|
| Fase 0 setup mesin | Pass teknis | Remotion 4.0.545, Node, Python, FFmpeg di VM Muse; Cinetic + Remotion |
| Fase 1 panggung/layout | Pass teknis, person check pending | Stage, BottomBar, caption, proof portrait/landscape |
| Fase 2 karakter Ilham | Pass teknis, person check pending | Sprite tersimpan tidak digambar ulang; backward cap default, hair8-shaggy varian tanpa cap; 8 outfit × 9 head variant |
| Standarisasi karakter | Pass teknis, person check pending | Ilham/Is/Nara/Kai satu kontrak: 20 pose, 13 ekspresi, 13 viseme, `gaze/blink/intensity/height/style`. Karakter baru = skin di `CharacterEngine`, otomatis dapat standar; tinggal daftar nama di registry |
| Fase 3 dunia/props/background | Pass teknis, person check pending | 34 props `Thing`, 8 background tempat landscape siang, stage polos |
| Fase 4 gerak/transisi/SFX/cue | Pass teknis, person check pending | Motion, transisi, 7 SFX synth, registry + validator cue menolak nama palsu |
| Pareto components | Pass teknis, person check pending | Stage polos, props, motion, transisi, SFX; timing SFX retimed dinilai James akurat (belum eksplisit diterapkan ke source kanonis ParetoProof) |
| Components batch 1 | Pass teknis, person check pending | `BrowserWindow`, `Terminal`, `CodeEditor`, `PhoneFrame`, `VideoFrame`, `Chart`, `DiagramNode`, `Arrow`, `LabelCard`; kontrak bersama `theme/state/width/height/progress/highlight/label/style/children` (bisa container/nesting) |
| ChatBubble subtitle | Pass teknis, person check pending | Satu shape utuh compact minimalist, terikat+sejajar karakter, jarak wajar dari kepala, ekor menunjuk mulut tanpa menyentuh, maks 5 kata + highlight, mode top cadangan |
| Layout presets | Pass teknis, person check pending | `illustration-corner`, `center-minimal`, `side`, `split` via `bubbleSceneLayout()`; validator cue menerima preset valid, menolak palsu |
| Binary background locations | Off-contract, person check pending | `kebun-danau-v2`, `warung`, `jalan-kampung`, `ruang-kerja`, `pantai` detailed watercolor scenery dinilai James berbeda style dari contoh Henry dari brand bible yang sama; jangan jadi patokan generate baru |
| Binary style contract v3 | Sampel teknis selesai 2026-12-28, person check pending | Audit Drive brand bible vs contoh Henry: bible menekankan restraint, negative space 40–50%, sage ≤10–15%, satu metafora. Sampel `ruang-kerja-v3` landscape+portrait minimalist flat gouache, 3 objek, negative space besar; manifest/registry diperbarui, PNG lokal, GitHub manifest/docs/code |
| Audit person-check fix batch | Selesai teknis 2026-12-27, person check pending | Contract audit dieksekusi satu batch kecil: badge LabelCard in-flow (compact: header row, tidak overlap/terpotong), copy bubble proof per preset, ekor bubble dibatasi stub ≤96px (cap komponen 110px), center-minimal slot diperbesar + slot bawah bubble + lingkaran dikecilkan, tangan point Is/Nara/Kai tersambung (lengan di atas torso + outline soot), sheet Ilham utuh 1920×1400 judul Ilham (SDQ brand), ChatBubbleSheet sheet tersendiri (strip/top/flip/close-up ekor, bukan duplikat layout sheet). Sheet dirender ulang + dicek visual, `npm run check` lulus. Tanpa primitif baru, sprite Ilham tidak digambar ulang |
| Fase 5 gate raw nyata | **Blocked** | Menunggu raw James (screen+webcam+audio) atau naskah/TTS pilihan James |
| Fase 6 ekspansi | Setelah Fase 5 | Karakter/component baru hanya dari kekurangan terbukti video nyata (Is/Nara/Kai sudah ada lebih dulu dari Lovable + standarisasi) |

`npm run check` lulus pada audit 2026-12-27.

## Batas jujur

- Engine karakter Is/Nara/Kai masih hadap depan/flat, belum 3/4 realistis.
- `gaze`/`intensity` pada Ilham diterima sebagai props kontrak, belum mengubah sprite terkunci.
- Titik mulut ChatBubble dihitung dari posisi/skala karakter; belum otomatis mengikuti animasi pindah frame-by-frame.
- Background tempat baru landscape siang; portrait + subuh/sore/malam belum lengkap.
- Sinkronisasi caption-mulut-wajah-SFX ke transcript nyata belum terbukti (menunggu Fase 5).

## Struktur

```
content-engine/
  ROADMAP.md                  dokumen status tunggal ini
  primitives/registry.json    nama + parameter resmi semua primitif/component (skema cue)
  primitives/characters/      STANDARD.md + kode/sprite Ilham
  primitives/backgrounds/     8 background tempat (output generator)
  primitives/audio/sfx/       7 SFX
  tools/cues.py               validator cue
  tools/project.py            scaffold + cek project video
  videos/_template/           template 6 stage per video
stage-library/                kode Remotion (characters, components, films/proof, motion, paper)
docs/                         planning component + kontrak Fase 0–6 (di repo)
```

Project video 6 stage: `00_brief → 01_voice → 02_transcript → 03_cues → 04_scene → 05_render`; output stage = input berikutnya.

## Berikutnya

1. **Person check James:** Fase 0–4, Pareto proof, contact sheet Ilham/Is/Nara/Kai, components batch 1, ChatBubble + layout presets. Teknis selesai ≠ pass sebelum dicek.
2. **Fase 5 gate raw nyata:** James upload raw pertama; pipeline jalan 00→05, transcript menggerakkan caption/viseme/ekspresi/SFX.
3. Ekspansi hanya dari kekurangan terbukti di video nyata, bukan spekulatif.
4. Sinkronisasi ke GitHub hanya file kode/konteks ringan via custom MCP `mcp.nulis.in`, bukan GitHub Connector bawaan.
