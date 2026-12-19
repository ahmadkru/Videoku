#!/usr/bin/env bash
# Pasang skill & tool pihak ketiga dari panduan di folder Drive "Ai skill".
# Jalankan di KOMPUTERMU SENDIRI (bukan wajib untuk repo ini berjalan).
# Butuh: Node.js 22+, git, Python 3, dan Claude Code (`claude`).
# Pakai:  bash scripts/install-skills.sh [semua|inti|youtube|konten|codegraph]
# Baca dulu isi tiap repo sebelum memasang — skill bisa menjalankan perintah di komputermu.
set -euo pipefail

PILIHAN="${1:-inti}"
SKILLS_DIR="${HOME}/.claude/skills"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$SKILLS_DIR"

inti() {
  echo ">> Superpowers (perencanaan terstruktur)"
  npx -y skills add obra/superpowers -g -a claude-code
  echo ">> Caveman (hemat token)"
  npx -y skills add JuliusBrussee/caveman -g -a claude-code
  echo ">> find-skills (cari & pasang skill lain dari skills.sh)"
  npx -y skills add vercel-labs/skills --skill find-skills -g -a claude-code
  echo ">> Productivity (plugin resmi Anthropic)"
  claude plugin install productivity@knowledge-work-plugins || \
    echo "   (gagal — di dalam Claude Code jalankan: /plugin install productivity@knowledge-work-plugins)"
}

youtube() {
  echo ">> YouTube Agent Skill (11 perintah /yt-...)"
  git clone --depth 1 https://github.com/Jakeschincariol/youtube-agent-skill.git "$TMP/yt"
  cp -r "$TMP/yt/skills/"* "$SKILLS_DIR/"
  mkdir -p "${HOME}/.claude/youtube"
  [ -f "${HOME}/.claude/youtube/voice.md" ] || cp "$TMP/yt/templates/voice.md" "${HOME}/.claude/youtube/voice.md" 2>/dev/null || true
  echo "   Isi ~/.claude/youtube/voice.md dengan gaya bicaramu (lihat docs/02-skill-claude.md)."
}

konten() {
  echo ">> Claude Content Skills (/reel-builder, /carousel-builder, /content-factory, ...)"
  git clone --depth 1 https://github.com/Ootto-AI/claude-content-skills.git "$TMP/cc"
  bash "$TMP/cc/install.sh"
}

codegraph() {
  echo ">> CodeGraph (peta kode lokal untuk hemat token)"
  npx -y @colbymchenry/codegraph
  echo "   Lalu di folder proyek: codegraph init"
}

case "$PILIHAN" in
  inti) inti ;;
  youtube) youtube ;;
  konten) konten ;;
  codegraph) codegraph ;;
  semua) inti; youtube; konten; codegraph ;;
  *) echo "Pilihan tidak dikenal: $PILIHAN (semua|inti|youtube|konten|codegraph)"; exit 1 ;;
esac

echo "Selesai. Tutup lalu buka ulang Claude Code (/exit lalu 'claude') agar skill baru terbaca."
