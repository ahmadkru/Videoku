# Tools AI gratis & open-source

> Gratis bukan berarti tanpa syarat: banyak yang butuh model tambahan, GPU, atau RAM besar. Cek lisensi dan README sebelum memasang.

## Untuk produksi video
| Tool | Fungsi | Link |
|------|--------|------|
| Remotion | video dari kode React (dipakai repo ini) | remotion.dev |
| Buzz | transkripsi audio/video (Whisper, offline) | github.com/chidiwilliams/buzz |
| Ultimate Vocal Remover | pisahkan vokal & musik | github.com/Anjok07/ultimatevocalremovergui |
| Upscayl | perbesar/perjelas gambar | github.com/upscayl/upscayl |
| ComfyUI | workflow generasi gambar/video AI (perlu GPU) | github.com/comfyanonymous/ComfyUI |
| Chatterbox | text-to-speech — **diarsipkan sejak Agustus 2026**, untuk eksperimen saja | github.com/resemble-ai/chatterbox |
| Affiliate Video Maker | naskah hook + voiceover Edge-TTS + subtitle + FFmpeg untuk video affiliate TikTok/Shopee | github.com/falconafk31/affiliate-video-maker |

Affiliate Video Maker (butuh Python 3.10+, Node 18+, FFmpeg dengan libass):
```bash
git clone https://github.com/falconafk31/affiliate-video-maker.git
cd affiliate-video-maker/backend && cp .env.example .env && pip install -r requirements.txt
python -m uvicorn main:app --reload --port 9000
# terminal baru:
cd affiliate-video-maker/frontend && npm install && npm run dev   # buka http://localhost:5173
```
Suara gratis: `id-ID-GadisNeural` (wanita) / `id-ID-ArdiNeural` (pria). Isi fakta produk asli supaya naskah tidak mengada-ada.

## Asisten & LLM lokal
| Tool | Fungsi | Pasang |
|------|--------|--------|
| Jan | chatbot AI offline | github.com/janhq/jan |
| Meetily | transkripsi + ringkasan meeting lokal | github.com/Zackriya-Solutions/meetily |
| OpenJarvis (Stanford) | agen AI pribadi lokal | installer di github.com/open-jarvis/OpenJarvis/releases, lalu `jarvis init` → `jarvis doctor` → `jarvis gui` / `jarvis ask "..."` |
| FreeLLMAPI | gabungkan kuota gratis banyak penyedia ke `http://localhost:3001/v1` (format OpenAI) | installer di github.com/tashfeenahmed/freellmapi/releases atau Docker; tambah key penyedia di dasbor → salin key `freellmapi-...` |

FreeLLMAPI cocok untuk eksperimen/side project, bukan produksi komersial — tiap penyedia tetap punya rate limit dan kebijakan data.

## Lainnya
| Tool | Fungsi | Catatan |
|------|--------|---------|
| Craft Anything | aplikasi desktop (early alpha) yang membangun ulang UI dari deskripsi/URL memakai Claude Code | github.com/storytold/craft-anything/releases — hanya untuk situs milik sendiri / berizin |
| CodeGraph | peta kode lokal, hemat token agen AI | lihat `docs/03-konektor-mcp.md` |
