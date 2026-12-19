/**
 * Saklar file audio di folder public/. Nyalakan setelah file-nya ada,
 * kalau tidak render akan gagal karena file tidak ditemukan.
 *   suara.mp3  → narasi (dipakai juga oleh `npm run suara`)
 *   musik.mp3  → musik latar (volume pelan)
 *   efek.mp3   → efek suara pendek ("ting") di awal tiap kalimat
 */
export const AUDIO = {
  musik: false,
  efek: false,
};

export const WATERMARK = '@videoku';
