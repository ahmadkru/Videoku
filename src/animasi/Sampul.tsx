import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Tokoh} from './Tokoh';

/** Gambar sampul / thumbnail (Still). Ganti judul sesuai videomu. */
export const Sampul: React.FC<{judul: string}> = ({judul}) => (
  <AbsoluteFill style={{background: '#0B1E3F', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{transform: 'scale(1.15)', marginBottom: 380}}>
      <Tokoh mulut={0.6} mata miring={-6} naik={0} />
    </div>
    <div
      style={{
        position: 'absolute',
        bottom: 260,
        left: 60,
        right: 60,
        textAlign: 'center',
        color: '#facc15',
        fontSize: 120,
        fontWeight: 900,
        lineHeight: 1.05,
        fontFamily: 'system-ui, sans-serif',
        textShadow: '0 8px 0 #000',
        textTransform: 'uppercase',
      }}
    >
      {judul}
    </div>
  </AbsoluteFill>
);
