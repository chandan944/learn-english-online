import React from 'react';

/** Dynamic SVG Birthday Cake showing any age number cleanly. */
export const AgeCakeSvg: React.FC<{ age: number; size?: number }> = ({
  age,
  size = 110,
}) => (
  <svg width={size} height={size} viewBox="0 0 120 110" fill="none" aria-hidden="true">
    <rect x="20" y="64" width="80" height="30" rx="8" fill="#FCF0E9" stroke="#C2410C" strokeWidth="2" />
    <path
      d="M20 72c6 6 14 6 20 0 6 6 14 6 20 0 6 6 14 6 20 0 6 6 14 6 20 0"
      stroke="#C2410C"
      strokeWidth="2.4"
      fill="none"
    />
    <rect x="36" y="42" width="48" height="24" rx="6" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2" />
    {/* Candles */}
    <rect x="49" y="24" width="4" height="18" rx="2" fill="#0F766E" />
    <rect x="67" y="24" width="4" height="18" rx="2" fill="#6D28D9" />
    <path d="M51 16c2 2.5 3 4.5 0 7-3-2.5-2-4.5 0-7z" fill="#F59E0B" />
    <path d="M69 16c2 2.5 3 4.5 0 7-3-2.5-2-4.5 0-7z" fill="#F59E0B" />
    {/* Age badge */}
    <text
      x="60"
      y="60"
      textAnchor="middle"
      fill="#C2410C"
      fontSize="16"
      fontWeight="700"
      fontFamily="ui-monospace, Menlo, monospace"
    >
      {age}
    </text>
    <rect x="12" y="94" width="96" height="6" rx="3" fill="#DDD8CE" />
  </svg>
);

/** Visual near-vs-far diagram teaching "this" vs "that" at a glance. */
export const DistanceSvg: React.FC<{ mode: 'this' | 'that' }> = ({ mode }) => (
  <svg viewBox="0 0 280 86" fill="none" className="concept-svg" aria-hidden="true">
    <rect x="1" y="1" width="278" height="84" rx="12" fill="#FAF9F6" stroke="#E8E4DB" />
    {/* Learner silhouette */}
    <circle cx="42" cy="28" r="9" fill="#0F766E" />
    <path d="M28 66c1.5-12 6.5-19 14-19s12.5 7 14 19" fill="#0F766E" />
    {/* Near object */}
    <g opacity={mode === 'this' ? 1 : 0.32}>
      <rect x="86" y="34" width="38" height="32" rx="7" fill="#E7F4F2" stroke="#0F766E" strokeWidth="2" />
      <text x="105" y="54" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="700">
        NEAR
      </text>
    </g>
    {/* Dashed distance line */}
    <path d="M134 50H202" stroke={mode === 'that' ? '#C2410C' : '#C8C1B4'} strokeWidth="2" strokeDasharray="5 5" />
    {/* Far object */}
    <g opacity={mode === 'that' ? 1 : 0.32}>
      <rect x="210" y="34" width="44" height="32" rx="7" fill="#FCF0E9" stroke="#C2410C" strokeWidth="2" />
      <text x="232" y="54" textAnchor="middle" fill="#C2410C" fontSize="10" fontWeight="700">
        FAR
      </text>
    </g>
    {/* Pointer label */}
    <text
      x={mode === 'this' ? 105 : 232}
      y="22"
      textAnchor="middle"
      fill={mode === 'this' ? '#0F766E' : '#C2410C'}
      fontSize="12"
      fontWeight="700"
    >
      {mode === 'this' ? 'THIS' : 'THAT'}
    </text>
  </svg>
);

/** Crisp geometric cover visuals for the 5 playable Unit cards in the Game Hub. */
export const UnitCoverSvg: React.FC<{ unitCode: string }> = ({ unitCode }) => {
  switch (unitCode) {
    case '01':
      return (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#E7F4F2" />
          <rect x="9" y="13" width="22" height="14" rx="5" fill="#0F766E" />
          <rect x="17" y="21" width="22" height="14" rx="5" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.8" />
          <circle cx="24" cy="28" r="1.5" fill="#0F766E" />
          <circle cx="29" cy="28" r="1.5" fill="#0F766E" />
        </svg>
      );
    case '02':
      return (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#E8F3FA" />
          <circle cx="24" cy="24" r="13" stroke="#0369A1" strokeWidth="2" fill="#FFFFFF" />
          <ellipse cx="24" cy="24" rx="6" ry="13" stroke="#0369A1" strokeWidth="1.6" />
          <path d="M11 24h26M14 17h20M14 31h20" stroke="#0369A1" strokeWidth="1.4" />
        </svg>
      );
    case '03':
      return (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#FCF0E9" />
          <rect x="12" y="25" width="24" height="11" rx="4" fill="#C2410C" />
          <rect x="16" y="17" width="16" height="9" rx="3" fill="#FFFFFF" stroke="#C2410C" strokeWidth="1.6" />
          <rect x="23" y="11" width="2" height="6" rx="1" fill="#0F766E" />
          <circle cx="24" cy="9.5" r="2" fill="#F59E0B" />
        </svg>
      );
    case '04':
      return (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#EFF6E3" />
          <circle cx="24" cy="14" r="4.5" fill="#4D7C0F" />
          <path d="M24 18.5V26M15 26h18M15 26v4M33 26v4" stroke="#4D7C0F" strokeWidth="2" strokeLinecap="round" />
          <circle cx="15" cy="34" r="4" fill="#FFFFFF" stroke="#4D7C0F" strokeWidth="1.8" />
          <circle cx="33" cy="34" r="4" fill="#FFFFFF" stroke="#4D7C0F" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#F2EDFD" />
          <rect x="10" y="18" width="11" height="12" rx="3.5" fill="#6D28D9" />
          <path d="M24 24h5" stroke="#6D28D9" strokeWidth="2" strokeDasharray="3 2" />
          <rect x="31" y="18" width="9" height="12" rx="3.5" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.8" />
        </svg>
      );
  }
};
