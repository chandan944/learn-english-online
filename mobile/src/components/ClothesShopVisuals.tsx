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

export type ClothingId =
  | 'tshirt'
  | 'blouse'
  | 'shirt'
  | 'dress'
  | 'skirt'
  | 'pants'
  | 'jeans'
  | 'jacket'
  | 'coat'
  | 'raincoat'
  | 'socks'
  | 'boots'
  | 'shoes'
  | 'sandals'
  | 'sneakers'
  | 'scarf'
  | 'hat'
  | 'gloves'
  | 'belt'
  | 'purse';

export type MaterialId =
  | 'plastic'
  | 'wood'
  | 'glass'
  | 'paper'
  | 'wool'
  | 'leather'
  | 'metal'
  | 'fabric';

/** 20 Custom Tintable Clothes & Accessories SVGs (Unit 33–34). */
export const ClothingSvg: React.FC<{ id: ClothingId; tint?: string; size?: number }> = ({
  id,
  tint,
  size = 54,
}) => {
  const c = tint;
  switch (id) {
    case 'tshirt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M22 14h20l8 10-6 6-3-3v23H23V27l-3 3-6-6z" fill={c ?? '#0369A1'} />
        </Svg>
      );
    case 'blouse':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M22 14h20l7 14v22h-6V30l-2 20H23l-2-20v20h-6V28z" fill={c ?? '#FDBA74'} />
          <Line x1="32" y1="22" x2="32" y2="48" stroke="#78350F" strokeWidth="1.5" />
        </Svg>
      );
    case 'shirt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M22 14h20l9 13-5 5-4-4v22H22V28l-4 4-5-5z" fill={c ?? '#4338CA'} />
          <Polygon points="25,14 32,21 39,14" fill="#FFFFFF" />
        </Svg>
      );
    case 'dress':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Polygon points="24,14 40,14 37,29 48,50 16,50 27,29" fill={c ?? '#0F766E'} />
        </Svg>
      );
    case 'skirt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Polygon points="21,18 43,18 49,48 15,48" fill={c ?? '#DC2626'} />
          <Rect x="21" y="16" width="22" height="5" rx="2" fill="#991B1B" />
        </Svg>
      );
    case 'pants':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M20 14h24l2 36h-9l-5-22-5 22h-9z" fill={c ?? '#D4A373'} />
        </Svg>
      );
    case 'jeans':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M20 14h24l2 36h-9l-5-22-5 22h-9z" fill={c ?? '#1D4ED8'} />
          <Rect x="20" y="14" width="24" height="4" fill="#1E3A8A" />
        </Svg>
      );
    case 'jacket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M21 14h22l8 16v18h-7V30l-2 20H22l-2-20v18h-7V30z" fill={c ?? '#0F172A'} />
          <Line x1="32" y1="16" x2="32" y2="49" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'coat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M21 12h22l6 20-5 2-2-10-1 28H23l-1-28-2 10-5-2z" fill={c ?? '#D6C3A5'} />
          <Circle cx="29" cy="30" r="1.8" fill="#535048" />
          <Circle cx="35" cy="30" r="1.8" fill="#535048" />
          <Circle cx="29" cy="39" r="1.8" fill="#535048" />
          <Circle cx="35" cy="39" r="1.8" fill="#535048" />
        </Svg>
      );
    case 'raincoat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Circle cx="32" cy="17" r="7" fill={c ?? '#DC2626'} />
          <Path d="M21 20h22l7 16v14h-8V34l-2 16H24l-2-16v16h-8V36z" fill={c ?? '#DC2626'} />
        </Svg>
      );
    case 'socks':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Path d="M21 16h9v19l8 6a4 4 0 1 1-5 6l-12-9V16z" fill={c ?? '#16A34A'} />
          <Rect x="21" y="16" width="9" height="5" fill="#FDE047" />
        </Svg>
      );
    case 'boots':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M22 14h12v24l10 3v8H22z" fill={c ?? '#78350F'} />
          <Rect x="22" y="47" width="22" height="4" fill="#451A03" />
        </Svg>
      );
    case 'shoes':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Path d="M16 36h10l6-6 18 6v9H16z" fill={c ?? '#475569'} />
        </Svg>
      );
    case 'sandals':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="42" width="36" height="5" rx="2.5" fill="#92400E" />
          <Path d="M20 42c3-8 10-8 13 0M36 42c3-6 8-6 10 0" stroke={c ?? '#B45309'} strokeWidth="4" fill="none" />
        </Svg>
      );
    case 'sneakers':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M14 38h10l6-10 18 10v6H14z" fill={c ?? '#0284C7'} />
          <Rect x="14" y="43" width="34" height="5" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'scarf':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Rect x="16" y="20" width="32" height="10" rx="5" fill={c ?? '#047857'} />
          <Rect x="32" y="28" width="10" height="22" rx="3" fill={c ?? '#065F46'} />
        </Svg>
      );
    case 'hat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M20 34c2-11 22-11 24 0z" fill={c ?? '#78350F'} />
          <Ellipse cx="32" cy="36" rx="20" ry="4.5" fill={c ?? '#92400E'} />
        </Svg>
      );
    case 'gloves':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M22 22c0-4 20-4 20 0v18c0 4-3 7-7 7h-6c-4 0-7-3-7-7z" fill={c ?? '#DC2626'} />
          <Line x1="28" y1="16" x2="28" y2="26" stroke={c ?? '#DC2626'} strokeWidth="4" strokeLinecap="round" />
          <Line x1="36" y1="15" x2="36" y2="26" stroke={c ?? '#DC2626'} strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'belt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="32" rx="18" ry="12" stroke={c ?? '#92400E'} strokeWidth="7" />
          <Rect x="13" y="27" width="8" height="10" rx="2" fill="#94A3B8" />
        </Svg>
      );
    case 'purse':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M24 24c0-7 16-7 16 0" stroke="#78350F" strokeWidth="3" fill="none" />
          <Rect x="16" y="24" width="32" height="24" rx="6" fill={c ?? '#78350F'} />
          <Circle cx="32" cy="32" r="2.2" fill="#FDE047" />
        </Svg>
      );
  }
};

/** Interactive Fit Visualizer for Unit 34 (not big enough / big enough / too big). */
export const FitCheckSvg: React.FC<{ mode: 'small' | 'good' | 'big' }> = ({ mode }) => {
  const w = mode === 'small' ? 40 : mode === 'good' ? 52 : 70;
  const h = mode === 'small' ? 40 : mode === 'good' ? 56 : 70;
  const fill = mode === 'good' ? '#047857' : mode === 'small' ? '#C2410C' : '#6D28D9';
  const msg =
    mode === 'small'
      ? 'No, it is not big enough (too small).'
      : mode === 'good'
      ? 'Yes! It is big enough. It fits.'
      : 'No, it is too big.';

  return (
    <Svg width="100%" height={158} viewBox="0 0 280 158">
      <Rect width="280" height="158" rx="14" fill="#E7F5EF" />
      <Circle cx="140" cy="28" r="11" fill="#EAC3A8" />
      <Rect x="128" y="96" width="9" height="36" rx="3" fill="#1E293B" />
      <Rect x="143" y="96" width="9" height="36" rx="3" fill="#1E293B" />
      <Rect x={140 - w / 2} y="42" width={w} height={h} rx="10" fill={fill} />
      <SvgText x="140" y="149" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#171714">{msg}</SvgText>
    </Svg>
  );
};

/** 8 Bespoke Material Swatches / Objects from Unit 35.7. */
export const MaterialSvg: React.FC<{ id: MaterialId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'plastic':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Polygon points="18,24 46,24 41,50 23,50" fill="#0284C7" />
          <Path d="M22 24c0-7 20-7 20 0" stroke="#0369A1" strokeWidth="2.5" fill="none" />
        </Svg>
      );
    case 'wood':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="24" width="36" height="16" rx="6" fill="#78350F" />
          <Circle cx="18" cy="32" r="7" fill="#D97706" />
        </Svg>
      );
    case 'glass':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="17" y="16" width="30" height="32" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <Line x1="23" y1="22" x2="31" y2="38" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'paper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="18" y="14" width="26" height="34" rx="2" fill="#FFFFFF" stroke="#C8C1B4" strokeWidth="2" />
          <Line x1="23" y1="24" x2="39" y2="24" stroke="#CBD5E1" strokeWidth="2" />
          <Line x1="23" y1="31" x2="36" y2="31" stroke="#CBD5E1" strokeWidth="2" />
        </Svg>
      );
    case 'wool':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="32" cy="31" r="14" fill="#0F766E" />
          <Path d="M22 25c6 6 14 6 20 0M22 36c6-5 14-5 20 0" stroke="#99F6E4" strokeWidth="2" fill="none" />
        </Svg>
      );
    case 'leather':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M16 36h12l7-8 15 8v8H16z" fill="#451A03" />
          <Rect x="16" y="42" width="34" height="4" fill="#78350F" />
        </Svg>
      );
    case 'metal':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Polygon points="14,36 46,20 52,28 20,44" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
        </Svg>
      );
    case 'fabric':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="14" y="20" width="36" height="8" rx="4" fill="#DC2626" />
          <Rect x="14" y="29" width="36" height="8" rx="4" fill="#FACC15" />
          <Rect x="14" y="38" width="36" height="8" rx="4" fill="#047857" />
        </Svg>
      );
  }
};
