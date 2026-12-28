# Audit style brand bible — Henry vs hasil James/Muse, 28 Des 2026

Masalahnya bukan kualitas. Masalahnya perbedaan interpretasi style dari sumber kebenaran yang sama.

## Yang sebenarnya dikatakan brand bible Drive

Dibaca langsung 28 Des 2026: `00 - Master Brand Bible (Ilham Safari)`, `Design.md`, dan `CHIEF VISUAL ART DIRECTOR & PROMPT ARCHITECT`.

- Master Bible: palet warm paper `#FBF9F5`, linen `#F4F0E8`, soot `#1C1A18`, graphite `#5E5953`, dried sage `#3F5244`; anti-hype; Japanese bookmaking; contemplative, disciplined, grounded. Ia hampir tidak mendeskripsikan medium ilustrasi tempat secara spesifik.
- Chief Visual Art Director: ini dokumen visual paling spesifik. Hukumnya: 40–50% negative space bersih; sage hanya satu focal element, tidak boleh lebih 10–15% canvas; komposisi centered specimen / asymmetric thirds / isometric; satu metafora fisik; medium pilihan risograph, layered paper cutout, patent blueprint, atau shin-hanga/linocut; anti-slop, anti-clutter.
- Design.md: whitespace adalah material struktural, asimetri editorial, hairline, tanpa shadow berat.

Kesimpulan audit: brand bible tidak memerintahkan "background tempat watercolor detail penuh". Itu tafsir kami yang keliru.

## Henry benar di mana

Contoh Henry (lampu+buku, kolam+gear, bata+sendok semen):

- Flat gouache minimalist di kertas hangat bertekstur, bentuk besar sederhana, outline hampir tidak ada.
- Objek sangat sedikit: 2–4 benda, satu metafora konseptual.
- Negative space 50–70%, memang didesain untuk teks/karakter.
- Sage muted jadi aksen fokal terbatas, sisanya cream/linen/graphite.
- Terasa editorial/still life, bukan pemandangan.

Catatan jujur: contoh kolam+gear Henry lebih line-art/diagram dan gear-nya ramai di tepi, jadi tidak semua contoh Henry sama persis satu medium. Tapi lampu/buku dan bata adalah patokan paling bersih.

## Kami salah di mana

`kebun-danau-v2`, `warung`, `jalan-kampung`, `ruang-kerja`, `pantai` versi kami:

- Detailed busy watercolor landscape: rumah, pohon, jalan, tiang listrik, rak, tanaman, perahu, detail kecil di mana-mana.
- Sage/hijau menyebar ke seluruh frame, jauh di atas batas 10–15%.
- Negative space sering cuma langit pucat sisa, bukan ruang yang didesain.
- Membaca "archival watercolor/Japanese woodblock" sebagai scenery, padahal bible menekankan restraint, satu metafora, dan ruang kosong.

Hasil kami bukan jelek sebagai gambar, tapi off-contract sebagai brand.

## Klarifikasi James

Tidak harus mengikuti gambar Henry. Targetnya style yang sama karena sama-sama berangkat dari brand bible. Contoh Henry adalah bukti interpretasi yang lebih tepat, bukan template komposisi untuk ditiru. Sampel v3 dibuat dari deskripsi bible: restraint, negative space, sage terbatas, satu metafora.

## Kenapa prompt kami meleset

Prompt lama kami sendiri yang mengarahkan model ke scenery: kami menulis "detailed", "archival watercolor/Japanese woodblock", lalu mendaftar banyak objek tempat (rumah, pohon, tiang listrik, rak, tanaman, perahu). Model patuh pada prompt itu. Kami tidak menulis batas keras bible: negative space 40–50%, sage ≤10–15%, maksimum objek, satu metafora. Jadi perbedaan style bukan karena bible ambigu saja, tapi karena prompt kami memilih tafsir scenery dan menghilangkan hukum komposisinya.

## Style contract v3 (mengikat generate berikutnya)

Binary background/ilustrasi:

1. Medium: minimalist flat gouache, tekstur kertas hangat halus, bentuk flat lembut, modeling tonal tipis, outline hampir tidak ada.
2. Komposisi: maksimum 3–4 objek besar; satu metafora/still life; 40–60% negative space tenang untuk karakter/caption/tipografi.
3. Palet: `#FBF9F5` base, `#F4F0E8` linen, graphite/soot hanya tepi kecil, sage `#3F5244/#7C9282` satu aksen fokal ≤15% canvas.
4. Dilarang: detailed busy landscape, scenery penuh rumah/pohon/properti, woodblock scenery sebagai default, pixel art, fotorealisme, glossy 3D, neon/gradient, clutter, teks/logo.
5. Landscape dan portrait komposisi terpisah, bukan crop. Tanpa teks/karakter supaya reusable.

Pixel art tetap hanya asset code. UI banyak teks tetap garis bersih/paper-cut.

## Sampel pembuktian

`ruang-kerja-v3` landscape 1920×1080 + portrait 1080×1920: lampu sage, notebook, ranting kecil, meja kayu pucat, negative space besar. Generate baru berdasarkan deskripsi brand bible; contoh Henry hanya bukti interpretasi, bukan template komposisi. Percobaan landscape pertama ditolak sendiri karena terlalu mirip komposisi lampu/buku Henry; versi final objek dikelompokkan di sepertiga kanan.

Status: teknis selesai, person check James pending. Background lama tidak dihapus, tapi ditandai off-contract untuk generate baru sampai James memutuskan lain.
