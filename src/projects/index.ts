import type {ReelData} from '../reel/types';
import limaKonektor from './5-konektor-claude/scenes.json';
import hematToken from './hemat-token-claude/scenes.json';

/**
 * Daftar semua proyek Reel. Untuk menambah proyek baru:
 * 1. Buat folder src/projects/<slug>/scenes.json (lihat skill /make-reel)
 * 2. Import di sini dan tambahkan ke objek PROJECTS.
 * Composition otomatis terdaftar dengan id "Reel-<slug>".
 */
export const PROJECTS: Record<string, ReelData> = {
  '5-konektor-claude': limaKonektor as ReelData,
  'hemat-token-claude': hematToken as ReelData,
};
