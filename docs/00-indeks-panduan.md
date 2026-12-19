# Indeks: 24 file di folder Drive "Ai skill" dan cara penerapannya

Keterangan kolom **Status**:
- **Di repo** — sudah dibuat dan bisa langsung dipakai di repo ini.
- **Siap pasang** — konfigurasi/skrip sudah disiapkan, tinggal dijalankan di komputermu (butuh akun/API key/aplikasi desktop).
- **Panduan** — tidak bisa dijalankan dari repo (aplikasi pihak lain, akun pribadi); diringkas di `docs/`.

| # | File | Isi singkat | Status & lokasi |
|---|------|-------------|-----------------|
| 1 | reel kit claude.zip | Kit Remotion + ElevenLabs untuk Reels motion graphic | **Di repo** — `src/reel/`, `src/projects/5-konektor-claude/`, `scenebank/`, `scripts/generate-voiceover.mjs`, skill `make-reel` |
| 2 | 7 Tahap Bikin Video Animasi.docx | Tokoh balok, mulut ikut suara, subtitle kata demi kata | **Di repo** — `src/animasi/`, `scripts/analisis-suara.mjs`, skill `buat-animasi` |
| 3 | Animasi.pdf | Animasi "mahal" dengan Remotion + three.js, 3 trik (cahaya, fokus, kabur gerak) | **Di repo** (aturan render & three.js di `CLAUDE.md`, `remotion.config.ts`) + prompt per tahap di `docs/05-kumpulan-prompt.md` |
| 4 | otomatisasi-youtube.pdf | Pabrik video otomatis n8n: Sheets → Claude → ElevenLabs → Creatomate → Drive | **Siap pasang** — `automation/n8n/pabrik-youtube-shorts.json`, panduan `docs/04-otomatisasi-youtube-n8n.md` |
| 5 | YouTube_Agent_Skill.pdf | 11 perintah `/yt-...` (riset → naskah → SEO → retensi) | **Siap pasang** — `bash scripts/install-skills.sh youtube`; ringkasan `docs/02-skill-claude.md` |
| 6 | content-skills.pdf | `/reel-builder`, `/carousel-builder`, `/content-factory`, dll. | **Siap pasang** — `bash scripts/install-skills.sh konten` |
| 7 | 3_Skill_Claude_Code-v2.pdf | Superpowers, Caveman, Productivity | **Siap pasang** — `bash scripts/install-skills.sh inti` |
| 8 | Find Skills ... (Windows).pdf | Skill pencari skill dari skills.sh | **Siap pasang** — termasuk di `install-skills.sh inti` |
| 9 | membuat skill claude.pdf | Cara membuat SKILL.md + 4 template | **Di repo** — `.claude/skills/` (caption, notulensi, laporan mingguan, + skill video); template kosong di `docs/02-skill-claude.md` |
| 10 | Pembuatan_3_Agent_OpenCode.pdf | Peneliti → Penulis → Pemeriksa | **Di repo** — `.opencode/agents/` dan versi Claude Code di `.claude/agents/` |
| 11 | CodeGraph.pdf | Peta kode lokal untuk hemat token agen AI | **Siap pasang** — `install-skills.sh codegraph`; `.codegraph/` sudah di `.gitignore` |
| 12 | 5 konektor claude.pdf | Perplexity, Firecrawl, PostHog, Playwright, Composio | Playwright **di repo** (`.mcp.json`); sisanya **siap pasang** di `docs/03-konektor-mcp.md` |
| 13 | MCP-Instagram-Claude.pdf | Porter Metrics MCP + 5 prompt analisis IG | **Panduan** — `docs/03-konektor-mcp.md` |
| 14 | Prompt untuk clipper/panduan-prompt-claude-clipper.md | Prompt mentor setup auto-clipper Windows | **Panduan** — `docs/05-kumpulan-prompt.md` |
| 15 | Panduan_Affiliate.pdf | Affiliate Video Maker (FastAPI + Vue + FFmpeg) | **Panduan** — `docs/06-tools-gratis.md` |
| 16 | FreeLLMAPI.pdf | Gabungan kuota LLM gratis ke satu endpoint lokal | **Panduan** — `docs/06-tools-gratis.md` |
| 17 | OpenJarvis.pdf | Asisten AI lokal (Stanford) | **Panduan** — `docs/06-tools-gratis.md` |
| 18 | Craft-Anything.pdf | Aplikasi desktop pembuat ulang UI | **Panduan** — `docs/06-tools-gratis.md` |
| 19 | Clone skill.pdf | Replica Skill (11 modul) | **Panduan** — `docs/02-skill-claude.md` |
| 20 | Daftar_7_Tools_AI_Gratis...pdf | Jan, Upscayl, Buzz, UVR, Meetily, Chatterbox, ComfyUI | **Panduan** — `docs/06-tools-gratis.md` |
| 21 | Master_Prompt_Gemini.pdf | Master Prompt Builder (6 anatomi prompt) di Gemini Canvas | **Panduan** — `docs/05-kumpulan-prompt.md` |
| 22 | membuat-aplikasi-keuangan.pdf | Aplikasi keuangan Next.js + Supabase + Vercel | **Panduan** — prompt di `docs/05-kumpulan-prompt.md` (proyek terpisah, bukan bagian repo video) |
| 23 | Mulai daftar checlist.pdf | Checklist mulai cari penghasilan dengan AI | **Panduan** — `docs/01-mulai-dari-nol.md` |
| 24 | 3_repo_GitHub.mp4 | Video | Tidak ada transkrip, isinya tidak bisa dibaca |
