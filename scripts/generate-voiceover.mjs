// Generate voice over per adegan dengan ElevenLabs, lalu perbarui scenes.json.
// Pakai: npm run tts -- <slug-proyek>        (default: 5-konektor-claude)
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

// Baca .env sederhana (tanpa dependensi tambahan).
const envPath = path.join(ROOT, '.env');
if (existsSync(envPath)) {
  for (const baris of readFileSync(envPath, 'utf-8').split('\n')) {
    const m = baris.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const SLUG = process.argv[2] || '5-konektor-claude';
const API_KEY = process.env.ELEVENLABS_API_KEY;
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID || 'pNInz6obpgDQGcFmaJgB';
const MODEL_ID = process.env.ELEVENLABS_MODEL_ID || 'eleven_multilingual_v2';
const JEDA_SETELAH_SUARA = 0.6; // detik napas setelah narasi selesai

if (!API_KEY || API_KEY.startsWith('isi_')) {
  console.error('Error: ELEVENLABS_API_KEY belum diisi di file .env (salin dari .env.example).');
  process.exit(1);
}

const scenesPath = path.join(ROOT, 'src/projects', SLUG, 'scenes.json');
if (!existsSync(scenesPath)) {
  console.error(`Proyek tidak ditemukan: ${scenesPath}`);
  process.exit(1);
}
const audioDir = path.join(ROOT, 'public/audio', SLUG);
mkdirSync(audioDir, {recursive: true});
const data = JSON.parse(readFileSync(scenesPath, 'utf-8'));

const durasiAudio = (file) => {
  const r = spawnSync('npx', ['remotion', 'ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {
    encoding: 'utf-8',
  });
  const d = parseFloat(r.stdout);
  return Number.isFinite(d) ? d : null;
};

for (const scene of data.scenes) {
  console.log(`Membuat suara adegan ${scene.scene_id} (${scene.section})...`);
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {'xi-api-key': API_KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg'},
    body: JSON.stringify({
      text: scene.voice_over,
      model_id: MODEL_ID,
      voice_settings: {stability: 0.5, similarity_boost: 0.75},
    }),
  });
  if (!res.ok) throw new Error(`ElevenLabs API error ${res.status}: ${await res.text()}`);

  const fileName = `scene-${scene.scene_id}.mp3`;
  const filePath = path.join(audioDir, fileName);
  writeFileSync(filePath, Buffer.from(await res.arrayBuffer()));
  scene.audio_file = `audio/${SLUG}/${fileName}`;

  const d = durasiAudio(filePath);
  if (d) {
    scene.duration_sec = Math.round((d + JEDA_SETELAH_SUARA) * 10) / 10;
    console.log(`  durasi ${d.toFixed(1)} dtk → duration_sec ${scene.duration_sec}`);
  }
}

writeFileSync(scenesPath, JSON.stringify(data, null, 2) + '\n');
console.log('Selesai! Semua audio dibuat dan scenes.json diperbarui.');
