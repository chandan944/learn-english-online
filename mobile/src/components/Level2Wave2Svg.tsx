import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

export type GeoId =
  | 'island'
  | 'cliff'
  | 'cave'
  | 'waterfall'
  | 'valley'
  | 'canyon'
  | 'desert'
  | 'oasis'
  | 'volcano'
  | 'glacier'
  | 'iceberg'
  | 'rainforest';

/** 12 Bespoke Geographical Feature SVGs from LEVEL 2.pdf pp. 62-63. */
export const GeoFeatureSvg: React.FC<{ id: GeoId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'island':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="0" y="42" width="64" height="22" fill="#0284C7" />
          <Ellipse cx="32" cy="42" rx="18" ry="6" fill="#FDE68A" />
          <Rect x="30" y="24" width="4" height="16" fill="#78350F" />
          <Path d="M32 24c-7-4-12 0-12 4M32 24c7-4 12 0 12 4" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'cliff':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Polygon points="8,18 38,18 44,50 8,50" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <Rect x="42" y="42" width="22" height="12" fill="#0284C7" />
        </Svg>
      );
    case 'cave':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M10 50L22 18h20l12 32z" fill="#9A3412" />
          <Path d="M23 50v-14a9 9 0 0 1 18 0v14z" fill="#171714" />
        </Svg>
      );
    case 'waterfall':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="10" y="18" width="44" height="32" rx="4" fill="#78350F" />
          <Rect x="25" y="18" width="14" height="30" fill="#38BDF8" />
          <Ellipse cx="32" cy="49" rx="18" ry="5" fill="#0284C7" />
        </Svg>
      );
    case 'valley':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Polygon points="4,52 20,20 38,52" fill="#4D7C0F" />
          <Polygon points="26,52 46,20 60,52" fill="#15803D" />
          <Path d="M30 38l4 14h-6z" fill="#38BDF8" />
        </Svg>
      );
    case 'canyon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Polygon points="8,16 26,16 28,50 8,50" fill="#C2410C" />
          <Polygon points="38,16 56,16 56,50 36,50" fill="#9A3412" />
          <Rect x="27" y="42" width="10" height="8" fill="#0284C7" />
        </Svg>
      );
    case 'desert':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="46" cy="18" r="6" fill="#EA580C" />
          <Path d="M0 44q22-14 42 0t22-4v24H0z" fill="#D97706" />
        </Svg>
      );
    case 'oasis':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="44" rx="18" ry="7" fill="#0EA5E9" />
          <Rect x="19" y="24" width="3.5" height="16" fill="#78350F" />
          <Circle cx="21" cy="22" r="7" fill="#16A34A" />
        </Svg>
      );
    case 'volcano':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Polygon points="10,50 26,24 38,24 54,50" fill="#535048" />
          <Polygon points="26,24 32,12 38,24" fill="#DC2626" />
        </Svg>
      );
    case 'glacier':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Polygon points="8,50 22,22 36,36 56,50" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <Path d="M24 34l18 16H16z" fill="#7DD3FC" />
        </Svg>
      );
    case 'iceberg':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Polygon points="18,40 32,14 48,40" fill="#FFFFFF" />
          <Rect x="0" y="40" width="64" height="24" fill="#0369A1" />
        </Svg>
      );
    case 'rainforest':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Circle cx="22" cy="28" r="11" fill="#15803D" />
          <Circle cx="41" cy="26" r="12" fill="#047857" />
          <Circle cx="32" cy="36" r="10" fill="#16A34A" />
          <Rect x="20" y="38" width="4" height="14" fill="#78350F" />
          <Rect x="39" y="38" width="4" height="14" fill="#78350F" />
        </Svg>
      );
  }
};

/** Mountain Height Superlative Diagram from LEVEL 2.pdf p. 58 (Annapurna < K2 < Everest). */
export const PeaksCompareSvg: React.FC<{ highlight: 'comp' | 'sup' }> = ({ highlight }) => (
  <Svg width="100%" height={134} viewBox="0 0 300 134">
    <Rect width="300" height="134" rx="14" fill="#E7F5EF" />
    <Polygon points="18,108 56,56 94,108" fill={highlight === 'comp' ? '#D97706' : '#94A3B8'} />
    <SvgText x="56" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#171714">Annapurna</SvgText>

    <Polygon points="104,108 150,38 196,108" fill={highlight === 'comp' ? '#C2410C' : '#64748B'} />
    <SvgText x="150" y="124" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#C2410C">K2 (higher)</SvgText>

    <Polygon points="198,108 248,18 294,108" fill={highlight === 'sup' ? '#047857' : '#0F766E'} />
    <Polygon points="248,18 234,42 262,42" fill="#FFFFFF" />
    <SvgText x="246" y="124" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#047857">Everest (highest)</SvgText>
  </Svg>
);

/** Past -> Now Interactive Timeline SVG (L2 Units 21-27). */
export const PastTimelineSvg: React.FC<{ tense: 'past' | 'present' }> = ({ tense }) => (
  <Svg width="100%" height={92} viewBox="0 0 300 92">
    <Rect width="300" height="92" rx="14" fill="#FCF0E9" />
    <Line x1="28" y1="46" x2="272" y2="46" stroke="#C8C1B4" strokeWidth="4" strokeLinecap="round" />
    <G>
      <Circle cx="78" cy="46" r={tense === 'past' ? 14 : 9} fill={tense === 'past' ? '#C2410C' : '#CBD5E1'} />
      <SvgText x="78" y="76" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#C2410C">YESTERDAY (WAS / DID)</SvgText>
    </G>
    <G>
      <Circle cx="222" cy="46" r={tense === 'present' ? 14 : 9} fill={tense === 'present' ? '#0F766E' : '#CBD5E1'} />
      <SvgText x="222" y="76" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F766E">NOW (IS / DOES)</SvgText>
    </G>
  </Svg>
);
