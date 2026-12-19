# Pabrik YouTube Shorts otomatis dengan n8n

File siap impor: [`automation/n8n/pabrik-youtube-shorts.json`](../automation/n8n/pabrik-youtube-shorts.json)
(n8n → Create Workflow → menu ⋯ → **Import from File**).

## Alur (13 node)
Google Sheets (baris diubah) → Filter `Status = Proses` → **Claude** tulis naskah → ambil teks →
**ElevenLabs** jadi mp3 → Drive upload `Audio_Sementara` → Drive share (Anyone with link, Reader) →
**Creatomate** render → Tunggu 25 dtk → cek status render → unduh mp4 → Drive simpan ke `Video_Siap_Tayang` →
Sheets tandai `Status = Selesai` (supaya baris yang sama tidak diproses ulang).

## Persiapan
1. **Google Sheets** `Pabrik_YouTube`, baris 1: `No` | `Judul Video` | `Status`. Isi baris 2: `1`, judul contoh, `Proses`.
2. **Google Drive**: folder `Audio_Sementara` dan `Video_Siap_Tayang`.
3. **Kredensial n8n** (Credentials → Create):
   | Nama di workflow | Jenis | Isi |
   |---|---|---|
   | Claude API (x-api-key) | Header Auth | Name `x-api-key`, Value = API key dari console.anthropic.com |
   | ElevenLabs (xi-api-key) | Header Auth | Name `xi-api-key`, Value = API key ElevenLabs |
   | Creatomate (Authorization: Bearer ...) | Header Auth | Name `Authorization`, Value `Bearer API_KEY_CREATOMATE` |
   | Google Sheets / Drive | OAuth2 | n8n Cloud: Sign in with Google. Self-host: buat OAuth client di console.cloud.google.com (aktifkan Sheets & Drive API, tambahkan emailmu sebagai Test user) |
4. **Ganti placeholder** `GANTI_DENGAN_...` di node: URL Sheets, URL kedua folder, Voice ID ElevenLabs, Template ID Creatomate.
5. **Templat Creatomate** 9:16 harus punya elemen teks `Text-1` dan audio `Audio-1` (nama persis; kalau beda, ubah di node 7).

## Catatan
- Model Claude: `claude-sonnet-5-5` dengan fallback server-side otomatis (`fallbacks: "default"`) jika permintaan ditolak filter keamanan. Node 4 menghentikan workflow dengan pesan jelas bila tetap ditolak.
- Klik **Test step** di tiap node berurutan sebelum menyalakan sakelar **Active**.
- Kalau render belum selesai dalam 25 detik (status bukan `succeeded`), naikkan waktu di node 8.
- **Cek dulu sebelum tayang**: tonton hasilnya, pastikan tidak ada salah baca. Upload & jadwalkan **manual** lewat YouTube Studio agar channel aman dari aturan konten berulang/spam.
