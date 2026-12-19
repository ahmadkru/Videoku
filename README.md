# Videoku

Studio video vertikal 9:16 (Reels / Shorts / TikTok) dengan **Claude Code + Remotion + ElevenLabs**,
dirakit dari semua panduan di folder Drive "Ai skill". Indeks lengkap file → [`docs/00-indeks-panduan.md`](docs/00-indeks-panduan.md).

## Isi
| Bagian | Lokasi |
|--------|--------|
| Reel motion graphic (kartu + caption 3 kata, palet Print Tech) | `src/reel/`, `src/projects/<slug>/scenes.json` |
| Animasi tokoh balok: mulut ikut suara, kedip, subtitle kata demi kata, sampul | `src/animasi/` |
| Voice over ElevenLabs per adegan | `npm run tts -- <slug>` |
| Analisis suara → data gerak mulut | `npm run suara` |
| Skill Claude Code (`make-reel`, `buat-animasi`, `naskah-shorts`, caption, notulensi, laporan) | `.claude/skills/` |
| Subagent Peneliti → Penulis → Pemeriksa (Claude Code & OpenCode) | `.claude/agents/`, `.opencode/agents/` |
| MCP Playwright | `.mcp.json` |
| Workflow n8n pabrik YouTube Shorts | `automation/n8n/` |
| Pemasang skill pihak ketiga (Superpowers, Caveman, YouTube Agent, Content Skills, CodeGraph, ...) | `scripts/install-skills.sh` |
| Panduan & kumpulan prompt | `docs/` |

## Mulai cepat
```bash
npm install
cp .env.example .env          # isi ELEVENLABS_API_KEY kalau mau suara otomatis
npm start                     # Remotion Studio
npm run render:reel           # → out/5-konektor-claude.mp4
npm run render:animasi        # → out/animasi.mp4
```
Lalu buka `claude` di folder ini dan minta: *"bikin reel tentang ..."* atau *"bikin animasi tokoh tentang ..."*.

### Animasi dengan suaramu sendiri
1. Taruh rekaman di `public/suara.mp3`, lalu `npm run suara`.
2. Cocokkan waktu kalimat ke `src/animasi/naskah.ts` (kata `*bintang*` jadi kuning).
3. `npm run render:animasi`.

### Reel baru
Buat `src/projects/<slug>/scenes.json`, daftarkan di `src/projects/index.ts`, lalu `npm run tts -- <slug>` dan
`npx remotion render src/index.ts Reel-<slug> out/<slug>.mp4`.

> Proyek contoh `5-konektor-claude` berasal dari reel kit dan masih memakai nama kreator aslinya — ganti nama & CTA sebelum dipublikasikan.
