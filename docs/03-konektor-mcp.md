# Konektor (MCP)

## Di repo ini (Claude Code)
`.mcp.json` sudah berisi **Playwright** (Claude bisa membuka browser, mengisi form, menguji website). Tidak butuh API key.
Contoh: *"Buka localhost:3000/daftar, isi form, klik Submit, lalu laporkan hasilnya."*

Tambah konektor lain lewat terminal (kunci disimpan di konfigurasi lokalmu, bukan di repo):
```bash
claude mcp add perplexity -e PERPLEXITY_API_KEY=ISI_KUNCI -- npx -y @perplexity-ai/mcp-server
claude mcp add firecrawl  -e FIRECRAWL_API_KEY=ISI_KUNCI  -- npx -y firecrawl-mcp
```

## Claude Desktop (`claude_desktop_config.json`)
Settings → Developer → Edit Config. Satu tempat `"mcpServers"`, pisahkan dengan koma:
```json
{
  "mcpServers": {
    "perplexity": {"command": "npx", "args": ["-y", "@perplexity-ai/mcp-server"], "env": {"PERPLEXITY_API_KEY": "ISI_KUNCI_KAMU"}},
    "firecrawl":  {"command": "npx", "args": ["-y", "firecrawl-mcp"],            "env": {"FIRECRAWL_API_KEY": "ISI_KUNCI_KAMU"}},
    "playwright": {"command": "npx", "args": ["@playwright/mcp@latest"]}
  }
}
```
Simpan, tutup Claude Desktop sepenuhnya, buka lagi. Ikon palu/colokan = berhasil.

| Konektor | Fungsi | Catatan |
|----------|--------|---------|
| Perplexity | riset internet terbaru + sumber | API berbayar per pemakaian |
| Firecrawl | membaca/scrape website | paket gratis terbatas |
| PostHog | data pengunjung websitemu, error, drop-off | Personal API key; alamat MCP dari dokumentasi PostHog |
| Playwright | mengontrol browser | butuh Node.js |
| Composio | Gmail, Calendar, Notion, Slack, GitHub sekaligus | izinkan per aplikasi di dasbor Composio |

## Instagram Insights via Porter Metrics
Syarat: akun IG Business/Creator yang tertaut ke Facebook Page, akun gratis portermetrics.com.
claude.ai → Customize → Connectors → Add custom connector → URL `https://mcp.portermetrics.com/mcp` → login.

Prompt siap pakai:
1. *"Analisis performa Reels terakhir saya dalam 15 hari terakhir. Bandingkan plays, reach, shares, dan saves dengan rata-rata Reels saya lainnya. Jelaskan kemungkinan penyebab kurang optimal dan berikan 3 poin perbaikan konkret."*
2. *"Tarik data semua postingan dan Reels saya 15 hari terakhir. Urutkan 3 konten dengan save dan share tertinggi, lalu identifikasi pola topik, format, dan gaya hook-nya."*
3. *"Berdasarkan konten dengan performa tertinggi 2 minggu terakhir, buatkan 3 ide konten baru lengkap dengan hook 3 detik pertama, naskah, dan call-to-action."*
4. *"Hitung rasio save-to-reach dan share-to-reach 5 konten terakhir. Mana yang paling disukai audiens dan kenapa?"*
5. *"Bertindaklah sebagai Social Media Strategist. Rangkum performa akun 15 hari terakhir dalam poin singkat, lalu buatkan jadwal jenis konten 7 hari ke depan."*

## CodeGraph (hemat token saat ngoding)
`npx @colbymchenry/codegraph` (pilih Claude Code) → di folder proyek `codegraph init` → restart Claude Code. Cek `codegraph status` (harus Native, bukan WASM). `.codegraph/` sudah di `.gitignore`.

**Keamanan:** jangan bagikan API key; baca izin sebelum klik Allow; jangan aktifkan "Always Allow" untuk perintah instalasi yang belum kamu periksa.
