> **Ilham adalah nama orang/karakter. SDQ adalah brand-nya** (tulisan di kaos tetap SDQ). Registry utama: `ilham`; `sdq` alias deprecated untuk cue lama.

# Standar karakter pixel — semua karakter mengikuti standar SDQ

Satu rig kode, karakter baru = parameter identitas (rambut, kulit, outfit, aksesori), bukan redraw.

Standar minimum per karakter:
- Grid detail 144×240, palet terkunci, `imageRendering:pixelated`, transparan.
- 20 pose tubuh parametrik (idle/talk/wave/point 4 arah/explain/think/celebrate/pull/hold/count/reject/approve/walk/sit/surprised/open/close).
- 13 ekspresi wajah + intensity, 13 viseme mulut (rest/A/E/I/O/U/MBP/FV/SZ/L/R/teeth/tongue), blink, gaze arah pandang.
- Posisi x/y, skala, arah hadap, layer order parameter cue — bisa di atas melirik bawah, kanan ke kiri, dst.
- Lip sync dari words.json: kata aktif → bunyi → viseme per frame, sinkron highlight caption.
- Acceptance: composite vs sprite tersimpan 0 piksel beda untuk pose dasar; kombinasi pose×ekspresi×viseme terdaftar.

Ilham (orangnya; SDQ adalah brand-nya) terkunci (2026-12-26): topi sage backward cap (gaya cap 4) + fringe depan, kaos sage tulisan SDQ, cargo panjang krem, jam tangan, gelang tali. Varian tanpa cap: rambut shaggy panjang (gaya rambut 8), tersimpan `your_files/sdq-variants/sdq-shaggy-panjang.png`. Kode `sdq-code/generate_pixel.py`, rig `library/scripts/generate_sdq_pixel_rig.py`, aktor `library/src/characters/IlhamActor.tsx` (alias lama `SdqActor`).
Karakter berikutnya lahir dari cue nyata (klien/monster/alien/robot), standar sama.
