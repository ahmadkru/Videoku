import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import suaraData from '../suara-data.json';
import {AUDIO, WATERMARK} from './config';
import {NASKAH} from './naskah';
import {Subtitle} from './Subtitle';
import {Tokoh} from './Tokoh';

type SuaraData = {fps: number; frames: number; amp: number[]; kalimat: [number, number][]; audio: boolean};
const data = suaraData as SuaraData;

export const DURASI = Math.max(1, data.frames);
export const FPS = data.fps;

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const mulut = data.amp[frame] ?? 0;
  const bicara = mulut > 0.08;
  const mata = frame % 90 >= 4; // kedip 4 frame tiap 3 detik
  const faktor = bicara ? 1 : 0.3;
  const miring = Math.sin(frame / 12) * 3 * faktor;
  const naik = Math.sin(frame / 7) * 6 * faktor;

  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0B1E3F 0%, #13284f 100%)'}}>
      <div
        style={{
          position: 'absolute',
          top: 70,
          width: '100%',
          textAlign: 'center',
          color: 'rgba(255,255,255,0.55)',
          fontSize: 34,
          fontWeight: 700,
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {WATERMARK}
      </div>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 280}}>
        <Tokoh mulut={mulut} mata={mata} miring={miring} naik={naik} />
      </AbsoluteFill>
      <Subtitle />

      {data.audio ? <Audio src={staticFile('suara.mp3')} /> : null}
      {AUDIO.musik ? <Audio src={staticFile('musik.mp3')} volume={0.12} loop /> : null}
      {AUDIO.efek
        ? NASKAH.map(([mulai], i) => (
            <Sequence key={i} from={Math.round(mulai * FPS)} durationInFrames={FPS}>
              <Audio src={staticFile('efek.mp3')} volume={0.35} />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};
