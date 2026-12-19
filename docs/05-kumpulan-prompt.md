# Kumpulan prompt

## 1. Auto-clipper di Windows (mentor langkah demi langkah)
```text
Halo Claude! Saya sangat awam soal coding, terminal, dan teknis pemrograman, tapi saya ingin menjadikan komputer Windows saya sebagai mesin "auto-clipper" untuk memotong video panjang (podcast, wawancara, dan konten edukasi) menjadi video pendek vertikal (TikTok/Reels/Shorts) lengkap dengan pelacakan wajah pembicara dan subtitle.

Tolong pandu saya menyiapkan semua alat yang dibutuhkan dari nol (seperti Python, FFmpeg, Faster-Whisper, dan library deteksi wajah).

Aturan main selama memandu saya:
1. Jelaskan menggunakan bahasa Indonesia yang sangat sederhana dan mudah dipahami pemula.
2. Berikan instruksi SATU PER SATU secara bertahap.
3. Tunggu konfirmasi dari saya ("Sudah" atau pesan di layar saya) sebelum lanjut.
4. Jika saya mengalami error, bantu saya memperbaikinya dengan sabar.
5. Jika memungkinkan, jalankan pemeriksaan atau instalasi yang aman secara langsung, dan beri tahu apa yang sedang kamu lakukan.

Ayo kita mulai dari langkah pertama. Apa yang harus saya cek atau lakukan sekarang?
```
Belum punya Claude Code? Tempel di claude.ai dan tambahkan: *"Saat ini saya bahkan belum menginstal Claude Code di Windows saya, tolong mulai panduan dari cara menginstalnya."*

## 2. Master Prompt Builder (Gemini Canvas)
Aktifkan **Canvas**, lampirkan gambar "The Anatomy of a Prompt", lalu kirim:
```text
Buatkan saya web app yang fokus membangun prompt sesuai struktur prompt pada gambar. Pengguna cukup mengisi prompt singkat, lalu AI akan menganalisisnya dan menghasilkan master prompt yang mengikuti struktur prompt dalam gambar tersebut.
```
6 anatomi prompt: **Role**, **Task**, **Context**, **Reasoning**, **Stop Conditions**, **Output**.

## 3. Animasi 3D "mahal" (Remotion + three.js) — tempel per tahap
Pola: *skill + ukuran + naskah + suara + gaya*.
```text
/remotion-best-practices Kita bikin video animasi 9:16 (1080x1920, 30 fps) dengan Remotion dan three.js, gaya 2.5D: dunia 3D dengan karakter kartun datar 2D. Pakai @remotion/three (ThreeCanvas), jangan pakai useFrame, semua animasi dihitung dari useCurrentFrame. Suara ada di public/[suara.mp3], naskah ada di [naskah.json]. Tulis kode rapi di folder src.
Tahap 1: buat dunia 3D bertema [warung kopi]: trotoar, jalan beraspal dengan marka putus-putus, pohon dan gedung di kejauhan, langit biru dengan awan.
```
Tahap berikutnya (kirim satu per satu, cek di Studio sebelum lanjut):
- **Tahap 2 – karakter**: karakter datar buatanmu sendiri (garis tebal hitam), pisahkan dari latar, mulut bergerak hanya saat ada suara, mata berkedip.
- **Tahap 3 – pembuka**: kilatan, zoom cepat, label "WAKTU BERHENTI" (semua benda diam melayang).
- **Tahap 4 – suara & subtitle**: suara mulai di detik 1,3; subtitle maks 3 kata, putih tebal garis hitam, kata penting kuning, pop 80%→100% dalam 4 frame; watermark "[namamu]" kecil di atas.
- **Tahap 5 – tiga trik + tombol ON/OFF**: 1/3 CAHAYA (rim light & bayangan), 2/3 FOKUS (blur latar), 3/3 KABUR GERAK (jejak transparan; OFF = posisi dibulatkan tiap 0,15 dtk) — tombol berganti tepat saat narator menyebut kata kuncinya.
- **Tahap 6 – perkenalan & penutup**: kartu "KOMEN [ANIMASI]" + efek suara (bel, whoosh) lebih pelan dari narasi.
- **Tahap 7 – cek**: *"cek tiap adegan, pastikan teks tidak tumpang tindih atau menutupi wajah"*, lalu render dengan `--concurrency=1 --image-format=png`.

## 4. Aplikasi catatan keuangan (proyek terpisah)
```text
Saya ingin membuat aplikasi catatan keuangan pribadi berbasis web menggunakan Next.js dan Tailwind CSS. Sebelum menulis kode, tanyakan dulu kepada saya 5 sampai 7 pertanyaan penting mengenai fitur, kategori, mata uang, grafik, dan tampilan apa saja yang saya butuhkan. Tunggu jawaban saya sebelum mulai membuat aplikasinya.
```
```text
Sekarang sambungkan aplikasi catatan keuangan ini ke database Supabase. Berikan saya kode SQL untuk membuat tabel transaksinya di Supabase SQL Editor, lalu berikan panduan langkah demi langkah cara menghubungkannya di proyek Next.js saya.
```
Deploy: push ke GitHub → vercel.com → Add New Project → isi Environment Variables Supabase → Deploy → di HP *Add to Home Screen*.

## 5. Saat ada error
```text
Muncul error ini saat saya jalankan, tolong perbaiki dan jelaskan bagian mana yang harus diganti.
[tempel seluruh teks error]
```
