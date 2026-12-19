---
name: buat-animasi
description: Membuat video animasi tokoh balok yang mulutnya ikut suara plus subtitle kata demi kata (Remotion). Pakai saat diminta bikin video animasi karakter/tokoh dengan narasi.
---

# Buat Animasi Tokoh (7 tahap)

Komposisi `Video` (src/animasi/Video.tsx) dan Still `Sampul` sudah ada. Kerjakan bertahap, cek hasil tiap tahap.

1. **Tokoh** — ubah warna/bentuk di `src/animasi/Tokoh.tsx` sesuai permintaan. Cek: `npm run still:animasi` → `out/tokoh.png`.
2. **Naskah** — tulis ±100 kata di `src/animasi/naskah.txt`: kalimat pendek, satu ide per kalimat, buka dengan rasa penasaran, tutup ajakan komen. Tandai 1–2 kata penting per kalimat dengan `*bintang*`. Hindari singkatan & angka aneh.
3. **Suara → data** — pengguna menaruh `public/suara.mp3` (rekaman/TTS). Jalankan `npm run suara` (opsional `-- 0.35` untuk panjang jeda). Daftar kalimat hasilnya cuma tebakan; cocokkan dengan naskah.
4. **Gerak** — mulut = `amp[frame]`, mata kedip 4 frame tiap 90 frame, kepala goyang (30% saat diam). Sudah ada di `Video.tsx`; sesuaikan bila diminta. Cek frame hening vs keras dengan `remotion still`.
5. **Subtitle** — isi `src/animasi/naskah.ts` dengan `[mulai, selesai, teks]` dari waktu yang sudah dicocokkan. Cek frame tengah kalimat.
6. **Musik & efek** — taruh `public/musik.mp3` / `public/efek.mp3`, lalu nyalakan saklar di `src/animasi/config.ts`.
7. **Sampul & render** — ubah judul `Sampul` di `src/Root.tsx`, render `npx remotion still src/index.ts Sampul out/sampul.png` dan `npm run render:animasi`.

Setelah tiap perubahan kode: `npm run cek`. Jangan pasang paket tambahan tanpa izin.
