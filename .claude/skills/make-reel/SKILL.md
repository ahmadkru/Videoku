---
name: make-reel
description: Membuat video Reels/Shorts motion graphic 9:16 baru dengan Remotion dari sebuah topik. Pakai saat diminta "bikin reel", "buat video pendek", atau "reel tentang ...".
---

# Make Reel

## Langkah
1. **Baca aturan**: `scenebank/pacing-rules.json` (hook ≤ 4 dtk, adegan ≤ 8 dtk, caption 3 kata) dan palet `scenebank/styles/print-tech.json`.
2. **Susun `src/projects/<slug>/scenes.json`** (slug huruf kecil + tanda hubung) dengan format yang sama seperti `src/projects/5-konektor-claude/scenes.json`:
   - 6–9 adegan: Hook → (Intro) → Poin-poin utama → CTA.
   - `theme` selang-seling `light`/`dark`, CTA pakai `accent`.
   - `voice_over` kalimat lisan santai; `title` maksimal ±4 kata, huruf kapital.
   - Perkiraan `duration_sec` ≈ jumlah kata voice over / 2.5 (dibulatkan, maks 8).
3. **Daftarkan** proyek di `src/projects/index.ts` (import JSON + tambah ke `PROJECTS`).
4. **Cek**: `npm run cek`, lalu `npx remotion still src/index.ts Reel-<slug> out/cek.png --frame=60`.
5. **Suara** (kalau `.env` berisi ELEVENLABS_API_KEY): `npm run tts -- <slug>` — mengisi `audio_file` dan menyesuaikan `duration_sec` dengan panjang audio.
6. **Render**: `npx remotion render src/index.ts Reel-<slug> out/<slug>.mp4`.

## Aturan isi
- Hook 3 detik pertama harus bikin penasaran (angka, kontras, atau janji hasil).
- Satu adegan satu ide. Jangan menulis fakta yang belum diverifikasi; kalau ragu, pakai alur subagent peneliti → penulis → pemeriksa dulu.
- Ganti nama kreator/CTA sesuai pemilik channel, jangan pakai nama orang lain.
