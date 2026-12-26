# Planning Komponen Content Engine — Pareto 20%

Prinsip: 20% komponen yang dipakai di hampir semua video dibangun sempurna dulu. Sisanya hanya dibuat bila cue video nyata membuktikan kebutuhan. Makhluk hidup pixel art; dunia paper-cut; karakter di pinggir, tengah bebas; caption atas maks 5 kata; safe zone bawah terisi.

## Keputusan background

### Storytelling — tersimpan
Latar tempat paper-cut di `content-engine/primitives/backgrounds/`, terdaftar di registry `backgrounds.usage.storytelling`:
`halaman-rumah`, `kebun`, `ruang-kerja`, `jalan-kampung`, `warung`, `kafe`, `pantai`, `pegunungan-desa`.
Dipakai saat cerita butuh tempat. Bukan untuk explanation padat.

### Explanation / ilustrasi — latar agak polos
Registry `backgrounds.usage.explanation`:
| Nama cue | Fungsi | Status |
|---|---|---|
| `plain-warm-paper` | default explanation, primitif paling terbaca | token brand ada, perlu preset Stage |
| `graphpaper` | diagram teknis, langkah, sistem | ada |
| `board` | papan tulis, coretan, brainstorm | ada |
| `sky-plain` | konsep bebas, perjalanan, waktu | ada (sky) |
| `dark-plate` | penekanan, angka besar, CTA | token brand ada, perlu preset Stage |

Aturan: satu latar polos per beat explanation; tempat storytelling hanya bila lokasi adalah isi cerita.

## Pareto 20% — bangun/sempurnakan dulu

### 1. Stage & layout (fondasi semua video)
| Komponen | Parameter cue | Status |
|---|---|---|
| `Stage` | surface/place, time, format | ada |
| `Caption` | kata aktif, maks 5 kata, 2–3 baris | ada |
| `BottomBar` | progress, label | ada |
| `RawLayer` | pip/full/screen, blurZones | ada |
| `SafeZone` | portrait/landscape | ada |
| `TitleCard` kecil | teks, posisi | bangun bila perlu, tanpa teks tak berguna |

### 2. Karakter
| Komponen | Parameter cue | Status |
|---|---|---|
| `SdqActor` | pose 20, ekspresi 13, viseme 13, gaze, posisi pinggir, skala, outfit 8, headVariant 9 | ada, 262.080 kombinasi |
| `Actor` generik | identitas + parameter standar sama | untuk karakter kedua dari cue nyata |

### 3. Props / Thing paper-cut — 12 inti dari 21 yang ada
Paling berdampak: `arrow`, `box/container`, `document`, `screen`, `cloud`, `database`, `lock/key`, `clock`, `chart`, `compare`, `stack/queue`, `change`.
Sudah ada juga: envelope, plug, house, tree, loop, path.
Tambahan Pareto berikutnya (belum ada, urutan dampak):
1. `label-card` — nama benda/langkah, dipakai semua explanation
2. `check` / `cross` — benar/salah, selesai/gagal
3. `question` / `exclaim` — masalah, perhatian
4. `number-badge` — langkah 1-2-3, hitungan
5. `phone` / `laptop` — layar aplikasi selain screen generik
6. `money` / `calendar` / `map-pin` — harga, jadwal, lokasi (hanya fakta nyata)
7. `progress-bar` / `gauge` — proses, persen
Parameter semua Thing: `shape, state, label, position, scale, color`.

### 4. Motion — 8 gerak inti
| Gerak | Fungsi | Status |
|---|---|---|
| `pop` | benda muncul | ada |
| `slide` / `rise` | masuk-keluar rapi | ada |
| `thread-draw` | benang sage menghubungkan | ada |
| `packet-travel` | data/pesan berjalan di benang | ada |
| `highlight-pulse` | fokus ke satu benda | bangun |
| `count-up` | angka naik | bangun |
| `morph-change` | benda berubah bentuk/keadaan | sebagian (change) |
| `camera-pan-zoom` + parallax latar | storytelling hidup | bangun |

### 5. Transitions — 6 inti
`continuous` (benda bertahan antar beat, paling penting), `pop`, `slide-left/right`, `rise`, `paper-wipe`, `zoom-through`. Status: continuous/pop/slide/rise ada; paper-wipe dan zoom-through berikutnya.

### 6. Audio — 5 SFX inti + ambience
Ada: `pop`, `thread`, `packet`, `click`, `done`. Berikutnya: `whoosh` (transisi), `error` (gagal), ambience tempat storytelling (kebun, warung, pantai) volume rendah.

### 7. Sistem cue
Registry = skema resmi; `tools/cues.py` validator; tiap komponen wajib: nama cue, parameter, default, contoh beat. Komponen tanpa nama cue tidak dianggap ada.

## Di luar Pareto — nanti, dari bukti cue nyata
Karakter kedua, latar portrait + subuh/sore/malam untuk 8 tempat, props khusus topik (kendaraan, alat kerja, hewan pixel), cuaca, kerumunan, efek sinematik. Tidak dibangun spekulatif.

## Urutan eksekusi setelah planning disetujui
1. Preset latar polos `plain-warm-paper` + `dark-plate` di Stage.
2. Props inti tambahan: label-card, check/cross, question, number-badge.
3. Motion: highlight-pulse, count-up, camera-pan-zoom/parallax.
4. Transisi paper-wipe + zoom-through; SFX whoosh/error.
5. Proof satu beat explanation + satu beat storytelling, person check James.
6. Gate raw nyata tetap prioritas produksi; ekspansi lain hanya dari kekurangan terbukti.

## Status eksekusi 2026-12-26
Selesai: preset plain-warm-paper/dark-plate/sky-plain; props label-card, check, cross, question, exclaim, number-badge, phone, laptop, money, calendar, map-pin, progress-bar, gauge; motion highlight-pulse, count-up, camera-pan-zoom/parallax; transisi paper-wipe, zoom-through; SFX whoosh, error. Registry terupdate. Proof explanation + storytelling landscape/portrait 12,011 detik H.264+AAC, npm run check lulus. Person check James pending.
