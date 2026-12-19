# Mulai dari nol

## Checklist harian (dari "Mulai daftar checklist")
1. **Kunci waktu** 30–60 menit/hari. Jadwal saya: pukul ____ s/d ____.
2. **Pilih satu jalur** selama 30 hari: bikin konten / jasa dibantu AI / produk digital.
3. **Pakai alat gratis dulu**: 1 chatbot AI, 1 aplikasi desain, 1 aplikasi edit video.
4. **Prompt 5 elemen**: Peran, Tugas, Target, Hasil (format & panjang), Batasan.
5. **Jangan dipakai mentah-mentah**: cek fakta, sesuaikan gaya bahasa.
6. **Catat & evaluasi tiap minggu**: waktu kerja dan performa tiap konten.

> AI hanyalah alat bantu, bukan jalan pintas.

## Pasang alat dasar
| Alat | Cek | Pasang |
|------|-----|--------|
| Node.js 22 (LTS) | `node --version` | nodejs.org, atau `nvm install 22` |
| Claude Code | `claude --version` | Windows: `irm https://claude.ai/install.ps1 \| iex` · Mac/Linux: `curl -fsSL https://claude.ai/install.sh \| bash` · atau `winget install Anthropic.ClaudeCode` |
| Python 3 | `python --version` | python.org (untuk skrip YouTube Agent Skill) |
| Git | `git --version` | git-scm.com |

Claude Code butuh akun Pro/Max/Team/Enterprise atau Console. Remotion: macOS 15+, Linux glibc 2.35+ (Ubuntu 22.04+).

## Jalankan repo ini
```bash
npm install
npm start                 # Remotion Studio di browser (biarkan terminal ini terbuka)
npm run render:reel       # render contoh reel → out/5-konektor-claude.mp4
npm run render:animasi    # render animasi tokoh → out/animasi.mp4
```
Di terminal kedua jalankan `claude` di folder repo, lalu minta misalnya: *"bikin reel tentang 3 tips hemat token Claude"*.

## Trik animasi supaya terlihat "mahal" (dari Animasi.pdf)
- **Cahaya**: rim light di tepi karakter + bayangan di tanah, supaya karakter tidak seperti stiker.
- **Fokus**: latar di-blur, karakter tetap tajam (pisahkan jadi dua lapisan).
- **Kabur gerak**: benda cepat diberi jejak transparan di belakangnya.
- **Kamera & waktu**: zoom in/out ke bagian penting, waktu berhenti untuk pembuka, rewind untuk "lihat lagi", kilatan + layar goyang saat benturan.
- Render three.js: `--gl=angle` (atau `--gl=swangle`). Frame rusak: `--concurrency=1 --image-format=png`.
- Lisensi Remotion: gratis untuk perorangan & tim kecil; perusahaan besar perlu lisensi (remotion.dev/docs/license/faq).
