import React from 'react';

export type TokohProps = {
  /** 0 = tertutup, 1 = terbuka lebar */
  mulut: number;
  /** true = mata terbuka, false = merem */
  mata: boolean;
  /** derajat kemiringan kepala */
  miring: number;
  /** geser naik-turun (piksel) */
  naik: number;
  warnaBaju?: string;
  warnaKepala?: string;
};

/** Tokoh dari kotak-kotak (SVG). Hanya kepala yang ikut miring. */
export const Tokoh: React.FC<TokohProps> = ({
  mulut,
  mata,
  miring,
  naik,
  warnaBaju = '#3B82F6',
  warnaKepala = '#FACC15',
}) => {
  const m = Math.max(0, Math.min(1, mulut));
  const tinggiMulut = 8 + m * 56;
  const tinggiMata = mata ? 44 : 6;
  const garis = '#141414';

  return (
    <svg width={600} height={900} viewBox="0 0 600 900" style={{overflow: 'visible'}}>
      <g transform={`translate(0 ${naik})`}>
        {/* kaki */}
        <rect x={205} y={690} width={70} height={170} rx={14} fill="#1E293B" stroke={garis} strokeWidth={8} />
        <rect x={325} y={690} width={70} height={170} rx={14} fill="#1E293B" stroke={garis} strokeWidth={8} />
        {/* tangan */}
        <rect x={100} y={440} width={70} height={220} rx={14} fill={warnaBaju} stroke={garis} strokeWidth={8} />
        <rect x={430} y={440} width={70} height={220} rx={14} fill={warnaBaju} stroke={garis} strokeWidth={8} />
        {/* badan */}
        <rect x={170} y={420} width={260} height={290} rx={24} fill={warnaBaju} stroke={garis} strokeWidth={8} />
        {/* kepala (ikut miring, poros di leher) */}
        <g transform={`rotate(${miring} 300 420)`}>
          <rect x={130} y={80} width={340} height={330} rx={48} fill={warnaKepala} stroke={garis} strokeWidth={8} />
          {/* mata */}
          <rect x={205} y={200 + (44 - tinggiMata) / 2} width={44} height={tinggiMata} rx={6} fill={garis} />
          <rect x={351} y={200 + (44 - tinggiMata) / 2} width={44} height={tinggiMata} rx={6} fill={garis} />
          {/* mulut */}
          <rect x={250} y={300 - tinggiMulut / 2 + 20} width={100} height={tinggiMulut} rx={10} fill="#7F1D1D" stroke={garis} strokeWidth={6} />
        </g>
      </g>
    </svg>
  );
};
