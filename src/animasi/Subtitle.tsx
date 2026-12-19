import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {NASKAH} from './naskah';

/** Subtitle kata demi kata. Kata bertanda *bintang* berwarna kuning. */
export const Subtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const baris = NASKAH.find(([mulai, selesai]) => t >= mulai && t <= selesai + 0.25);
  if (!baris) return null;
  const [mulai, selesai, teks] = baris;

  const kata = teks.split(' ').filter(Boolean);
  const bersih = kata.map((k) => k.replace(/\*/g, ''));
  const totalHuruf = bersih.reduce((a, k) => a + k.length, 0) || 1;
  const durasi = selesai - mulai;

  let kumulatif = 0;
  return (
    <div
      style={{
        position: 'absolute',
        top: 1380,
        left: 60,
        right: 60,
        textAlign: 'center',
        fontSize: 68,
        fontWeight: 900,
        lineHeight: 1.25,
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        textShadow: '0 4px 0 #000, 0 0 18px rgba(0,0,0,0.85)',
      }}
    >
      {kata.map((k, i) => {
        const waktuMuncul = mulai + (kumulatif / totalHuruf) * durasi;
        kumulatif += bersih[i].length;
        const penting = k.includes('*');
        return (
          <span
            key={i}
            style={{
              color: penting ? '#facc15' : '#ffffff',
              opacity: t >= waktuMuncul ? 1 : 0,
              marginRight: '0.3em',
              display: 'inline-block',
            }}
          >
            {bersih[i]}
          </span>
        );
      })}
    </div>
  );
};
