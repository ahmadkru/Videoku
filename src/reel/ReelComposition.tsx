import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import palette from '../../scenebank/styles/print-tech.json';
import pacing from '../../scenebank/pacing-rules.json';
import type {ReelData, Scene} from './types';

const C = palette.palette;
const KATA_PER_CAPTION = pacing.rules.caption_words_per_chunk;

/** Pecah voice over menjadi potongan maksimal N kata (aturan pacing: 3 kata). */
const potongCaption = (teks: string, n: number) => {
  const kata = teks.split(/\s+/).filter(Boolean);
  const hasil: string[] = [];
  for (let i = 0; i < kata.length; i += n) hasil.push(kata.slice(i, i + n).join(' '));
  return hasil;
};

const Caption: React.FC<{teks: string; durasiFrame: number}> = ({teks, durasiFrame}) => {
  const frame = useCurrentFrame();
  const potongan = potongCaption(teks, KATA_PER_CAPTION);
  // Bobot tiap potongan = jumlah huruf, supaya kata panjang tampil lebih lama.
  const bobot = potongan.map((p) => p.length);
  const total = bobot.reduce((a, b) => a + b, 0) || 1;
  let mulai = 0;
  let aktif = 0;
  let mulaiAktif = 0;
  for (let i = 0; i < potongan.length; i++) {
    const panjang = (bobot[i] / total) * durasiFrame;
    if (frame >= mulai) {
      aktif = i;
      mulaiAktif = mulai;
    }
    mulai += panjang;
  }
  // Efek "pop" 80% → 100% dalam 4 frame.
  const skala = interpolate(frame - mulaiAktif, [0, 4], [0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 160,
        left: 60,
        right: 60,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          transform: `scale(${skala})`,
          backgroundColor: 'rgba(20, 20, 20, 0.92)',
          color: C.card_white,
          padding: '22px 36px',
          borderRadius: 18,
          fontSize: 56,
          fontWeight: 900,
          textAlign: 'center',
          textTransform: 'uppercase',
          letterSpacing: 1,
        }}
      >
        {potongan[aktif]}
      </div>
    </div>
  );
};

const SceneCard: React.FC<{scene: Scene; durasiFrame: number}> = ({scene, durasiFrame}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const masuk = spring({frame, fps, config: {damping: 14, stiffness: 120}});
  const judulNaik = interpolate(masuk, [0, 1], [60, 0]);
  const keluar = interpolate(frame, [durasiFrame - 6, durasiFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isDark = scene.theme === 'dark';
  const isAccent = scene.theme === 'accent';
  const bgColor = isAccent ? C.accent_orange : isDark ? C.dark_bg : C.light_bg;
  const cardBg = isDark ? '#242424' : C.card_white;
  const titleColor = isDark ? C.card_white : C.ink_black;
  const subColor = isAccent ? '#333333' : isDark ? '#CCCCCC' : '#444444';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 60,
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <div
        style={{
          opacity: keluar,
          transform: `scale(${masuk})`,
          backgroundColor: cardBg,
          border: `4px solid ${C.ink_black}`,
          borderRadius: 28,
          padding: 56,
          width: '100%',
          boxShadow: `14px 14px 0px ${C.ink_black}`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: C.accent_orange,
            color: C.card_white,
            padding: '10px 20px',
            borderRadius: 10,
            fontSize: 26,
            fontWeight: 800,
            marginBottom: 28,
          }}
        >
          {scene.badge}
        </div>
        <h1
          style={{
            fontSize: 74,
            fontWeight: 900,
            color: titleColor,
            margin: '0 0 20px 0',
            lineHeight: 1.1,
            transform: `translateY(${judulNaik}px)`,
          }}
        >
          {scene.title}
        </h1>
        <p style={{fontSize: 38, fontWeight: 600, color: subColor, margin: 0, lineHeight: 1.4}}>
          {scene.subtitle}
        </p>
      </div>

      <Caption teks={scene.voice_over} durasiFrame={durasiFrame} />

      {scene.audio_file ? <Audio src={staticFile(scene.audio_file)} /> : null}
    </AbsoluteFill>
  );
};

export const ReelComposition: React.FC<{data: ReelData}> = ({data}) => {
  const {fps} = useVideoConfig();
  let from = 0;
  return (
    <AbsoluteFill>
      {data.scenes.map((scene) => {
        const durationInFrames = Math.round(scene.duration_sec * fps);
        const start = from;
        from += durationInFrames;
        return (
          <Sequence key={scene.scene_id} from={start} durationInFrames={durationInFrames}>
            <SceneCard scene={scene} durasiFrame={durationInFrames} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
