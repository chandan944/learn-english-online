import React, { memo } from 'react';
import { Circle, G, Rect } from 'react-native-svg';

const PREFIX_TONES: Record<string, { bg: string; ring: string }> = {
  'c25:': { bg: '#EFF6E3', ring: '#4D7C0F' },
  'c26:': { bg: '#F2EDFD', ring: '#6D28D9' },
  'c27:': { bg: '#E8F3FA', ring: '#0369A1' },
  'c28:': { bg: '#E7F4F2', ring: '#0F766E' },
  'c29:': { bg: '#E7F5EF', ring: '#047857' },
  'c30:': { bg: '#FEF3C7', ring: '#D97706' },
  'c31:': { bg: '#E0F2FE', ring: '#0369A1' },
  'c32:': { bg: '#EDE9FE', ring: '#7C3AED' },
  'c33:': { bg: '#FEF3C7', ring: '#B45309' },
  'c34:': { bg: '#E0E7FF', ring: '#4338CA' },
  'c35:': { bg: '#FCE7F3', ring: '#BE185D' },
  'c36:': { bg: '#D1FAE5', ring: '#047857' },
};

/** Renders a consistent rounded pastel tile backdrop behind SVG icon strokes. */
export const WaveTileBg: React.FC<{ svgKey: string }> = memo(({ svgKey }) => {
  const prefix = svgKey.slice(0, 4);
  const tone = PREFIX_TONES[prefix] ?? { bg: '#F2F0EA', ring: '#736F65' };
  return (
    <G>
      <Rect x="1" y="1" width="62" height="62" rx="16" fill={tone.bg} />
      <Circle cx="32" cy="32" r="23" fill="#FFFFFF" opacity={0.65} />
      <Rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="15.5"
        fill="none"
        stroke={tone.ring}
        strokeWidth="1.2"
        opacity={0.22}
      />
    </G>
  );
});
