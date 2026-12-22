# Skill Claude

## Skill yang sudah ada di repo (`.claude/skills/`)
| Skill | Kapan dipakai |
|-------|---------------|
| `make-reel` | "bikin reel tentang ..." → scenes.json + render |
| `buat-animasi` | video animasi tokoh balok dengan narasi |
| `naskah-shorts` | naskah voice over 30–60 dtk + 5 hook + judul/thumbnail |
| `caption-media-sosial` | caption IG/TikTok |
| `ringkasan-rapat-kerja` | notulensi + action items |
| `laporan-kerja-mingguan` | laporan progres untuk atasan/klien |

Subagent (`.claude/agents/`, juga `.opencode/agents/` untuk OpenCode): `peneliti` → `penulis` → `pemeriksa`.
Subagent `blender-aset-asdaquapilot3d`: membangun aset 3D game Unity ASDAquapilot3D (kapal ASD tug, kapal kargo, pelabuhan) lewat skrip Python Blender. Contoh: *"Pakai subagent blender-aset-asdaquapilot3d untuk membuat kapal ASD tug pemain."*
Uji coba: *"Panggil peneliti, lalu penulis, lalu pemeriksa, berurutan, untuk topik: kenapa harga cabai naik."*

## Membuat skill sendiri
1. Folder tanpa spasi (mis. `caption-instagram/`) berisi file **`SKILL.md`** (huruf kapital persis).
2. Bagian atas: frontmatter YAML `name` dan `description` (≤ 200 karakter, sebut fungsi + kata pemicu).
3. Untuk claude.ai: ZIP **foldernya** (bukan isinya) → Customize → Skills → Upload. Aktifkan dulu Settings → Capabilities → *Code execution and file creation*.

Template universal:
```markdown
---
name: nama-skill
description: Fungsi skill & kapan dipakai (maks 200 karakter).
---
# Judul Skill
## Peran & Tujuan
Bertindaklah sebagai [peran ahli]. Tugas utama Anda adalah [tugas].
## Langkah Kerja
1. Pahami [input].
2. Susun [output] dengan struktur di bawah.
3. Periksa kembali sebelum menampilkan hasil.
## Struktur Output Wajib
- **Bagian 1:** ...
## Aturan & Batasan
- Gaya bahasa: [santai/formal]. Hindari: [kata terlarang]. Panjang maks: [n kata].
## Contoh Hasil Ideal
[Tempel contoh]
```

## Skill pihak ketiga (pasang dengan `scripts/install-skills.sh`)
| Paket | Perintah pasang | Isi |
|-------|-----------------|-----|
| Superpowers | `npx skills add obra/superpowers` | brainstorming → rencana → eksekusi bertahap |
| Caveman | `npx skills add JuliusBrussee/caveman` | jawaban ringkas, hemat token (ketik `/caveman`) |
| Productivity (Anthropic) | `claude plugin install productivity@knowledge-work-plugins` | to-do, memori proyek |
| find-skills (Vercel) | `npx skills add vercel-labs/skills --skill find-skills -g -a claude-code` | cari skill di skills.sh |
| YouTube Agent Skill | clone `Jakeschincariol/youtube-agent-skill`, salin `skills/` ke `~/.claude/skills/` | `/yt-viral`, `/yt-plan`, `/yt-script`, `/yt-package`, `/yt-edit`, `/yt-seo`, `/yt-chapters`, `/yt-shorts`, `/yt-retention`, `/yt-comment`, `/yt-audit` |
| Claude Content Skills | `/plugin marketplace add Ootto-AI/claude-content-skills` lalu `/plugin install claude-content-skills@ootto-content-skills` | `/reel-builder`, `/carousel-builder`, `/content-factory`, `/viral-hook-writer`, `/humanizer`, ... |
| Replica Skill | `/plugin marketplace add jakeschincariol/replica-skill` | 11 modul `/replica-*` — hanya untuk aplikasi milik sendiri / open-source / berizin |

**voice.md (YouTube Agent Skill):** salin `templates/voice.md` ke `~/.claude/youtube/voice.md`, lalu kirim 3 transkrip video terbaikmu ke Claude: *"Tolong buatkan isi file voice.md berdasarkan gaya bicara, kosakata, dan ritme dari 3 transkrip video saya ini."*

**Alur YouTube lengkap:** `/yt-viral [niche]` → `/yt-plan [jam luang]` → `/yt-script [topik]` → `/yt-package` (kunci judul+thumbnail sebelum rekam) → rekam → `/yt-edit [SRT]` → `/yt-seo`, `/yt-chapters` (mulai 00:00, ≥ 3 chapter, ≥ 10 dtk), `/yt-shorts` → upload manual di YouTube Studio → `/yt-comment` (24 jam pertama) → `/yt-retention` (hari 3–7).

Setelah memasang skill: `/exit` lalu jalankan `claude` lagi. Pasang skill hanya dari sumber yang jelas.
