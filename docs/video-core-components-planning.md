# VideoCore — Planning Component Reusable

Status: **batch 1 dieksekusi teknis, person check James pending**. BrowserWindow, Terminal, CodeEditor, PhoneFrame, VideoFrame, Chart, DiagramNode, Arrow, LabelCard + registry/validator + contact/proof portrait-landscape selesai; npm check lulus.

## 1. Keputusan arah

- **Pixel art adalah default** untuk karakter, makhluk hidup, properti storytelling, aksen background, dan ilustrasi fokus.
- **Garis bersih / paper-cut** dipakai bila keterbacaan dan scaling jelas lebih baik: jendela browser, terminal, code editor, chart, diagram, tabel, dan UI banyak teks.
- Konsistensi datang dari **palet, grid, outline, dan shadow yang sama**, bukan memaksa semua benda berpiksel.
- Palet brand: warm paper `#FBF9F5`, soot `#1C1A18`, sage `#3F5244`, dark plate `#181816`. Anti-hype, tanpa purple gradient.
- Background explanation/illustration: agak polos. Background tempat detail: storytelling.
- Semua primitive/component adalah **full code file**; PNG/MP4/contact sheet hanya preview/output.
- Karakter: Ilham adalah nama orang, SDQ adalah brand. Ilham/Is/Nara/Kai sudah satu standar 20 pose, 13 ekspresi, 13 viseme.

## 2. Inventaris yang sudah ada

| Kategori | Sudah ada | Catatan/gap |
|---|---|---|
| Karakter | `ilham` (+ alias `sdq`), `is`, `nara`, `kai`; 20 pose, 13 ekspresi, 13 viseme, gaze/blink/intensity | Engine masih hadap depan/flat; outfit/cap lengkap baru Ilham |
| Stage polos | `plain-warm-paper`, `graphpaper`, `board`, `sky-plain`, `sky`, `dark-plate`; waktu subuh/siang/sore/malam | Belum satu komponen `Background` parametrik |
| Background tempat | `halaman-rumah`, `kebun`, `ruang-kerja`, `jalan-kampung`, `warung`, `kafe`, `pantai`, `pegunungan-desa` | Landscape siang; portrait + waktu belum lengkap |
| Props (`Thing`) | envelope, cloud, box, container, stack, queue, compare, clock, plug, database, arrow, change, document, screen, house, tree, key, lock, chart, loop, path, label-card, check, cross, question, exclaim, number-badge, phone, laptop, money, calendar, map-pin, progress-bar, gauge | Bentuk ikon ada; window/UI interaktif belum ada |
| Motion | pop, slide, rise, thread-draw, packet-travel, highlight-pulse, count-up, morph-change, camera-pan-zoom, parallax | Perlu kontrak timing bersama |
| Transisi | continuous, pop, slide-left/right, rise, paper-wipe, zoom-through, none | Sudah cukup untuk batch 1 |
| Caption | atas, maks 5 kata, highlight kata aktif, 2–3 baris, font terbaca, ukuran besar | Timing harus dari transcript |
| Raw/bottom | `RawLayer` pip/full/screen + blurZones; `BottomBar` selalu terisi + progress | `VideoFrame` formal belum ada |
| Audio/SFX | pop, thread, packet, click, done, whoosh, error | Transient wajib tepat di beat visual/transcript |

Kesimpulan: fondasi explanation sudah ada. Yang kurang adalah **component UI reusable** yang bisa menampung isi berubah-ubah: browser, terminal, editor, frame device/video, chart data, node diagram, dan label yang lebih kaya.

## 3. Kontrak bersama semua component

Setiap component baru wajib menerima pola props yang sama, seperti karakter:

```ts
export type ComponentTheme = 'paper' | 'dark' | 'sage' | 'board';
export type ComponentState = 'idle' | 'active' | 'success' | 'warning' | 'error' | 'disabled';

export interface VideoComponentProps {
  theme?: ComponentTheme;      // default 'paper'
  state?: ComponentState;      // default 'idle'
  width?: number;              // px di canvas Remotion
  height?: number;
  progress?: number;           // 0..1, untuk animasi masuk/isi
  highlight?: string | number; // id/index bagian yang disorot
  label?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
```

Aturan kontrak:

1. `progress` selalu 0–1 dan deterministik dari frame/cue, bukan timer internal.
2. `state` mengubah warna/ikon status, bukan layout.
3. `highlight` tidak boleh menggeser isi lain.
4. Teks di dalam component harus terbaca di portrait 1080×1920 dan landscape 1920×1080.
5. Component tidak mengatur caption, safe zone, atau posisi karakter; itu tugas Stage/scene.
6. Setiap component terdaftar di registry dengan nama cue kebab-case dan daftar parameter.
7. Preview wajib: contact sheet semua state + satu scene proof bersama karakter di pinggir, caption di atas, bottom bar terisi.

## 4. Pareto batch 1 — 20% paling berdampak

Urutan bangun setelah planning disetujui:

### 4.1 `BrowserWindow` — cue `browser-window`
- Style: garis bersih, frame paper/dark, aksen pixel kecil boleh di ikon.
- Props khusus: `url`, `title`, `tabs?: string[]`, `activeTab`, `loading?: boolean`, `children`.
- State: idle/active/success/warning/error; highlight tab atau area isi.
- Acceptance: URL terbaca, isi bisa diganti children, tidak overflow di portrait.

### 4.2 `Terminal` — cue `terminal`
- Style: dark plate, JetBrains Mono, garis bersih.
- Props khusus: `lines: {text, kind?: 'cmd'|'out'|'ok'|'err'}[]`, `visibleLines`, `cursor?: boolean`, `title`.
- Animasi: baris muncul mengikuti `progress`/transcript; highlight baris aktif.
- Acceptance: teks tidak wrap rusak, prompt jelas, error/success terbaca tanpa warna saja.

### 4.3 `CodeEditor` — cue `code-editor`
- Style: garis bersih, syntax color hemat dari palet brand.
- Props khusus: `filename`, `language`, `code: string[]`, `highlightLines?: number[]`, `visibleLines`.
- Acceptance: nomor baris, highlight baris, dan potongan kode tetap terbaca; bukan screenshot.

### 4.4 `PhoneFrame` — cue `phone-frame`
- Style: frame garis bersih + isi bebas; aksen pixel di status/icon.
- Props khusus: `children`, `statusBar?: boolean`, `notch?: boolean`.
- Acceptance: rasio ponsel benar, isi aman dari notch/status, cocok untuk Reels/app demo.

### 4.5 `VideoFrame` — cue `video-frame`
- Style: frame bersih; menampung raw video/screen record.
- Props khusus: `src`, `treatment: 'pip'|'full'|'screen'`, `label`, `blurZones`, `progress`.
- Hubungan: formalisasi `RawLayer` yang sudah ada, bukan sistem baru yang tumpang tindih.
- Acceptance: PiP tidak menutup caption/karakter, blur zone tepat, bottom safe zone tetap terisi.

### 4.6 `Chart` — cue `chart`
- Style: garis bersih; ikon/aksen pixel seperlunya.
- Props khusus: `kind: 'bar'|'line'|'donut'`, `data: {label, value}[]`, `unit`, `highlight`.
- Animasi: nilai tumbuh dengan `progress`, angka sinkron count-up.
- Acceptance: label dan nilai terbaca, highlight satu data tidak menggeser chart.

### 4.7 `DiagramNode` + `Arrow` — cue `diagram-node`, `arrow`
- Style: node paper-cut/garis bersih, ikon pixel di dalam node.
- Props node: `icon`, `title`, `subtitle`, `state`, `highlight`.
- Props arrow: `from`, `to`, `label`, `progress`, `packet?: boolean`.
- Hubungan: memakai Thread/packet yang sudah ada untuk aliran data.
- Acceptance: node bisa dirangkai 2–5 langkah, arrow/packet tiba tepat di beat SFX.

### 4.8 `LabelCard` — cue `label-card`
- Style: paper-cut, aksen pixel.
- Props khusus: `title`, `body`, `icon`, `badge`, `state`.
- Hubungan: naik kelas dari `label-card` di `Thing` menjadi component berisi teks.
- Acceptance: judul/isi/badge terbaca, varian success/warning/error jelas.

## 5. Kategori pendukung

- **Backgrounds:** satukan jadi `Background` dengan `place`, `surface`, `timeOfDay`, `format`. Explanation polos; storytelling tempat. Portrait dan waktu dibuat dari parameter, bukan file terpisah satu-satu.
- **Props:** `Thing` tetap untuk ikon/benda kecil pixel/paper-cut. Component baru hanya bila isi/state berubah; jangan buat component untuk ikon statis.
- **Motion:** semua component memakai `progress`; motion bersama: pop, rise, slide, highlight-pulse, count-up, thread-draw, packet-travel, camera-pan-zoom/parallax.
- **Transitions:** continuous sebagai default; paper-wipe untuk ganti dunia, zoom-through untuk masuk ke UI, slide/rise untuk langkah.
- **Caption:** tetap di atas, maks 5 kata, highlight kata yang diucapkan, sinkron transcript + mulut/ekspresi karakter.
- **Audio:** SFX synth yang ada dipetakan ke beat: pop saat muncul, click saat highlight, packet saat berangkat, done saat tiba/sukses, error saat gagal, whoosh saat transisi.

## 6. Registry dan penamaan cue

- Nama component React: PascalCase (`BrowserWindow`).
- Nama cue/registry: kebab-case (`browser-window`).
- Registry tiap component berisi: `component`, `parameters`, `states`, `themes`, `style` (`pixel`/`clean`/`hybrid`), dan `proof` contact sheet.
- Contoh cue:

```json
{"beat":"buka-browser","component":"browser-window","theme":"paper","state":"active","url":"example.com","highlight":"cta","motion":"rise","sfx":"pop"}
```

Cue belum siap render bila tidak bisa menyebut component, isi, state/highlight, motion, dan SFX-nya.

## 7. Fase dan gerbang cek James

| Fase | Isi | Output bukti | Gerbang |
|---|---|---|---|
| C0 | Kontrak bersama + token theme/state | `types` component + contact sheet token | James cek arah style |
| C1 | BrowserWindow, Terminal, CodeEditor | Contact sheet state + scene proof portrait/landscape | James cek keterbacaan |
| C2 | PhoneFrame, VideoFrame | Proof raw/PiP/screen tanpa overlap | James cek safe zone |
| C3 | Chart, DiagramNode, Arrow, LabelCard | Proof diagram/aliran + SFX tepat beat | James cek explanation |
| C4 | Background parametrik + registry/cue validator | Registry lengkap + cue contoh valid | James cek nama/parameter |
| C5 | Integrasi scene nyata dari raw/naskah | Proof video pendek transcript-sinkron | Person check final |

Eksekusi berurutan. Status teknis selesai dan person check James adalah dua hal berbeda; fase tidak disebut pass sebelum James mengecek.

## 8. Acceptance umum

- `npm run check` lulus.
- Contact sheet tiap component: semua theme/state yang relevan, portrait dan landscape.
- Satu scene proof: karakter 30% lebih kecil di pinggir, tengah untuk component, caption atas maks 5 kata, bottom bar terisi, tidak ada overlap/safe-zone violation.
- Teks terbaca di ukuran ponsel; highlight dan state terlihat tanpa bergantung warna saja.
- SFX transient tepat di beat visual; pada video nyata tepat di timing transcript.
- Registry dan cue contoh diperbarui; validator menolak nama/parameter yang tidak terdaftar.
- Code ringan disinkronkan ke `DeathlineBonker/video-core`; raw media/binary berat tidak ikut.

## 9. Di luar scope batch ini

- Component spekulatif yang belum terbukti dibutuhkan video nyata.
- Menggambar ulang karakter Ilham tersimpan atau mengganti brand SDQ.
- Background tempat baru sebelum Background parametrik beres.
- Publish/upload apa pun tanpa instruksi James.

## 10. Layout fleksibel ala JVC (keputusan 2026-12-27)

Penggunaan space harus rapi seperti video Jack Vancliff: **fleksibel, karakter tidak terkunci di pojok**. Preset dipilih dari kebutuhan fokus scene, bukan satu posisi tetap:

| Preset | Kapan dipakai | Komposisi |
|---|---|---|
| `illustration-corner` | Ilustrasi/component dominan | Panel ilustrasi besar, karakter kecil di tepi/pojok, bubble strip rendah di bawah ilustrasi |
| `center-minimal` | Objek minimal, karakter fokus | Karakter besar dekat tengah, 1–2 `objectSlots`, bubble terikat di samping/atas karakter |
| `side` | Karakter dan ilustrasi sama penting | Karakter satu sisi skala sedang, ilustrasi sisi lain, bubble strip terikat karakter |
| `split` | Dua zona sejajar | Ilustrasi vs karakter+bubble terbagi kolom (landscape) / baris (portrait) |

Aturan semua preset: stage memenuhi frame, tidak ada space kosong kecuali safe zone bawah yang terisi BottomBar; ChatBubble satu shape utuh, terikat dan sejajar karakter, jarak wajar dari kepala, ekor menunjuk mulut tanpa menyentuh. Helper: `bubbleSceneLayout({sceneWidth, sceneHeight, format, preset, side})` → `{illustration, objectSlots, character, mouth, bubble, tailLength, safeZone}`. Bukti: `LayoutPresetsSheet`, `ChatBubbleLandscape/Portrait`, `LayoutCenterLandscape/Portrait`.
