# Videoku — instruksi untuk Claude Code

Repo ini adalah studio video vertikal 9:16 (Reels/Shorts/TikTok) berbasis **Remotion**.
Kamu berperan sebagai sutradara sekaligus developer motion graphic. Jawab dalam bahasa Indonesia yang santai dan jelas.

## Peta repo
- `src/reel/` — komponen Reel motion graphic (kartu + caption 3 kata). Data per proyek di `src/projects/<slug>/scenes.json`, didaftarkan di `src/projects/index.ts` (otomatis jadi Composition `Reel-<slug>`).
- `src/animasi/` — animasi tokoh balok: mulut ikut suara (`src/suara-data.json`), subtitle kata demi kata (`src/animasi/naskah.ts`), sampul (Still `Sampul`).
- `scenebank/` — aturan tempo (`pacing-rules.json`) dan palet (`styles/print-tech.json`). Selalu ikuti.
- `scripts/generate-voiceover.mjs` — TTS ElevenLabs per adegan (`npm run tts -- <slug>`), mengisi `audio_file` dan `duration_sec`.
- `scripts/analisis-suara.mjs` — `public/suara.mp3` → `src/suara-data.json` (`npm run suara`).
- `automation/n8n/` — workflow n8n pabrik YouTube Shorts. `docs/` — semua panduan & prompt.

## Aturan kerja
- Permintaan "bikin reel tentang ..." → ikuti skill `make-reel`. Permintaan animasi tokoh → skill `buat-animasi`.
- Semua animasi dihitung dari `useCurrentFrame()`; jangan pakai `useFrame()` / CSS animation. Untuk three.js pakai `<ThreeCanvas>` dari `@remotion/three` dan `layout="none"` pada `<Sequence>` di dalamnya.
- Jangan pasang paket baru tanpa alasan jelas. Setelah mengubah kode jalankan `npm run cek` (tsc).
- Cek hasil visual dengan `npx remotion still src/index.ts <Composition> out/cek.png --frame=<n>` sebelum render penuh.
- Render bermasalah (kedip/frame rusak): `--concurrency=1 --image-format=png`. Three.js: `--gl=angle` (atau `--gl=swangle` di server tanpa GPU).
- Riset faktual untuk naskah: pakai alur subagent `peneliti` → `penulis` → `pemeriksa`. Jangan mengarang fakta.
- Hasil AI tidak dipakai mentah: tandai bagian yang perlu dicek manusia sebelum publikasi.
- Jangan pernah menulis API key ke file yang di-commit. Kunci hanya di `.env` (sudah di-.gitignore).
