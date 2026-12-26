# Maskot paper-cut parametrik — karakter saja, tanpa background

## File
- `Mascot.tsx` — komponen React/SVG parametrik untuk Remotion/Cinetic.
  Props: `pose`, `expression`, `width`, `armAngles` (override untuk animasi per frame).
- `generate.py` — geometri yang sama dalam Python; render SVG + PNG transparan
  800×1040 per pose memakai skia-python dari venv Cinetic.
- `../mascot-transparent/mascot-{idle,wave,point,explain,think,celebrate}.{png,svg}`
  PNG RGBA, alpha sudut 0 (terverifikasi), tanpa background.
- `../mascot-transparent-contact.png` — contact sheet di atas checkerboard
  (checkerboard hanya bukti transparansi, bukan bagian aset).

## Kenapa gaya sebelumnya terlihat sama
Karena yang diganti hanya filter permukaan (pixel/riso/clay) di atas figur yang
sama. Gaya yang benar-benar berbeda harus mengubah siluet, proporsi, dan cara
bentuk dibangun — bukan tekstur saja.

## Cara membuat karakter bagus pakai kode
1. **Siluet dulu.** Kepala besar (±2,5 kepala tinggi total), bahu sempit, kaki
   pendek: terbaca sebagai maskot mini bahkan sebagai bayangan hitam.
2. **Rig, bukan gambar.** Lengan = dua segmen (lengan atas + lengan bawah)
   dengan sudut sendi sebagai variabel. Pose baru = angka baru, bukan redraw.
   Di Remotion sudut itu diinterpolasi `spring()`/`interpolate()` per frame.
3. **Lapisan paper-cut.** Setiap bentuk punya bayangan offset tipis di
   belakangnya, jadi terasa potongan kertas bertumpuk, bukan flat vector polos.
4. **Detail identitas terkunci.** Rambut pendek belah samping, kaos sage
   monogram IS, celana cargo pendek krem berkantong flap + jahitan dashed,
   jam tangan kiri, gelang tali manik kanan. Detail ini yang membuat karakter
   dikenali di pose apa pun.
5. **Ekspresi sebagai variabel.** Mata/alis/mulut diganti per ekspresi
   (smile/focus/think/laugh/wow) tanpa menyentuh badan.
6. **Palette brand terkunci.** Warm paper, soot, sage, krem — tidak ada warna
   di luar brand, jadi konsisten di semua video.
7. **Refine = ubah angka.** Proporsi kepala, panjang lengan, warna, pose:
   semua variabel di satu file. Perbaikan sekali berlaku ke semua pose.

## Batas jujur
Ini sampel arah visual berbasis kode bentuk dasar: tangan masih mitten,
rambut masih bidang sederhana, belum rig wajah mirip James. Langkah refine
berikutnya: bentuk tangan/jari, tekstur kertas (feTurbulence), outline sobek
kertas, dan pose jalan/duduk.
