// Baca public/suara.mp3, hasilkan src/suara-data.json
// (kekerasan suara per frame untuk gerak mulut + tebakan waktu kalimat).
// Pakai: npm run suara   (opsional: npm run suara -- 0.35   untuk mengubah panjang jeda)
import {spawnSync} from 'node:child_process';
import {existsSync, writeFileSync} from 'node:fs';

const FPS = 30;
const INPUT = 'public/suara.mp3';
if (!existsSync(INPUT)) {
  console.error(`File ${INPUT} belum ada. Taruh file suaramu di sana dulu.`);
  process.exit(1);
}

const r = spawnSync(
  'npx',
  ['remotion', 'ffmpeg', '-v', 'error', '-i', INPUT, '-ac', '1', '-ar', '8000', '-f', 'wav', '-acodec', 'pcm_s16le', '-'],
  {maxBuffer: 1024 * 1024 * 512},
);
if (r.status !== 0) {
  console.error(String(r.stderr));
  process.exit(1);
}
const wav = r.stdout;
const awal = wav.indexOf('data') + 8;
const buf = Buffer.from(wav.subarray(awal));
const samples = new Int16Array(buf.buffer, buf.byteOffset, Math.floor(buf.length / 2));
const per = Math.round(8000 / FPS);
const frames = Math.ceil(samples.length / per);

// 1. kekerasan suara tiap frame
const rms = [];
for (let f = 0; f < frames; f++) {
  let s = 0;
  let n = 0;
  for (let i = f * per; i < Math.min((f + 1) * per, samples.length); i++) {
    s += (samples[i] / 32768) ** 2;
    n++;
  }
  rms.push(Math.sqrt(s / Math.max(n, 1)));
}
const sorted = [...rms].sort((a, b) => a - b);
const p95 = sorted[Math.floor(sorted.length * 0.95)] || 1;
const norm = rms.map((v) => Math.min(1, v / p95));
const amp = norm.map((_, i) => {
  const a = norm[i - 1] ?? norm[i];
  const b = norm[i];
  const c = norm[i + 1] ?? norm[i];
  return Math.round(((a + b * 2 + c) / 4) * 100) / 100;
});

// 2. tebak kalimat: bagian bersuara yang dipisah jeda
const JEDA = Math.round(Number(process.argv[2] || 0.35) * FPS);
const AMBANG = 0.08;
const kalimat = [];
let mulai = null;
let sepi = 0;
for (let f = 0; f < frames; f++) {
  if (amp[f] > AMBANG) {
    if (mulai === null) mulai = f;
    sepi = 0;
  } else if (mulai !== null) {
    sepi++;
    if (sepi >= JEDA) {
      kalimat.push([mulai, f - sepi + 1]);
      mulai = null;
    }
  }
}
if (mulai !== null) kalimat.push([mulai, frames]);

writeFileSync('src/suara-data.json', JSON.stringify({fps: FPS, frames, amp, kalimat, audio: true}));
console.log('Durasi:', (frames / FPS).toFixed(1), 'detik,', frames, 'frame');
console.log('Kalimat terdeteksi:', kalimat.length, '(cuma tebakan — cocokkan dengan naskahmu)');
kalimat.forEach(([a, b], i) => console.log(`${i + 1}. ${(a / FPS).toFixed(1)}s - ${(b / FPS).toFixed(1)}s`));
