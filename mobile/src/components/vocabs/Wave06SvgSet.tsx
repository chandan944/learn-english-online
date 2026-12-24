import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

interface Wave06WordSvgProps {
  svgKey: string;
  size?: number;
}

const ColorSwatchTile: React.FC<{
  size: number;
  bg: string;
  swatch: string;
  border: string;
  label: string;
}> = ({ size, bg, swatch, border, label }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    <Circle cx="32" cy="30" r="17" fill={swatch} stroke={border} strokeWidth="2.5" />
    <Rect x="16" y="45" width="32" height="10" rx="5" fill="#FFFFFF" stroke={border} strokeWidth="1.2" />
    <SvgText x="32" y="52.5" textAnchor="middle" fill="#0F172A" fontSize="6.5" fontWeight="800">
      {label}
    </SvgText>
  </Svg>
);

export const Wave06WordSvg: React.FC<Wave06WordSvgProps> = ({
  svgKey,
  size = 56,
}) => {
  switch (svgKey) {
    // =========================================================================
    // CATEGORY 16: CLOTHES & SHOES (50 bespoke vector graphics)
    // =========================================================================
    case 'c16:clothes':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M20 12 L10 20 L14 25 L19 21 V34 H35 V21 L40 25 L44 20 L34 12 Z" fill="#0284C7" />
          <Path d="M30 30 H48 L50 52 H41 L39 40 L37 52 H28 Z" fill="#1E3A8A" />
        </Svg>
      );
    case 'c16:shirt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M22 14 L10 24 L16 30 L21 25 V50 H43 V25 L48 30 L54 24 L42 14 L32 20 Z" fill="#0369A1" />
          <Line x1="32" y1="20" x2="32" y2="50" stroke="#BAE6FD" strokeWidth="2" />
          <Circle cx="35" cy="28" r="1.5" fill="#FFFFFF" />
          <Circle cx="35" cy="36" r="1.5" fill="#FFFFFF" />
        </Svg>
      );
    case 'c16:tshirt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 14 C27 19 37 19 42 14 L54 22 L48 31 L42 27 V50 H22 V27 L16 31 L10 22 Z" fill="#16A34A" />
        </Svg>
      );
    case 'c16:polo':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M22 14 L10 22 L16 30 L22 26 V50 H42 V26 L48 30 L54 22 L42 14 Z" fill="#1D4ED8" />
          <Path d="M26 14 L32 23 L38 14 Z" fill="#FFFFFF" />
          <Line x1="32" y1="23" x2="32" y2="30" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </Svg>
      );
    case 'c16:blouse':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M22 14 L10 28 L16 34 L22 26 V50 H42 V26 L48 34 L54 28 L42 14 Z" fill="#F472B6" />
          <Path d="M26 14 Q32 24 38 14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
        </Svg>
      );
    case 'c16:sweater':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M21 15 L10 38 L17 42 L22 27 V50 H42 V27 L47 42 L54 38 L43 15 Z" fill="#DC2626" />
          <Line x1="22" y1="31" x2="42" y2="31" stroke="#FEF08A" strokeWidth="3" />
          <Line x1="22" y1="39" x2="42" y2="39" stroke="#FFFFFF" strokeWidth="2.5" />
        </Svg>
      );
    case 'c16:cardigan':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M22 14 L11 38 L17 42 L22 26 V50 H42 V26 L47 42 L53 38 L42 14 Z" fill="#D97706" />
          <Path d="M27 14 L32 26 L37 14 Z" fill="#FFFFFF" />
          <Line x1="32" y1="26" x2="32" y2="50" stroke="#78350F" strokeWidth="2.5" />
          <Circle cx="35" cy="34" r="1.8" fill="#FEF3C7" />
          <Circle cx="35" cy="42" r="1.8" fill="#FEF3C7" />
        </Svg>
      );
    case 'c16:hoodie':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="17" r="8" fill="#6D28D9" />
          <Path d="M22 20 L10 38 L17 42 L22 28 V52 H42 V28 L47 42 L54 38 L42 20 Z" fill="#7C3AED" />
          <Rect x="25" y="38" width="14" height="9" rx="3" fill="#5B21B6" />
        </Svg>
      );
    case 'c16:vest':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M22 14 L32 24 L42 14 L46 28 L43 50 L32 45 L21 50 L18 28 Z" fill="#1E293B" />
          <Circle cx="32" cy="30" r="1.8" fill="#FACC15" />
          <Circle cx="32" cy="37" r="1.8" fill="#FACC15" />
        </Svg>
      );
    case 'c16:jacket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M22 14 L10 36 L17 41 L22 26 V50 H42 V26 L47 41 L54 36 L42 14 Z" fill="#EA580C" />
          <Line x1="32" y1="14" x2="32" y2="50" stroke="#7C2D12" strokeWidth="2.5" />
          <Rect x="24" y="13" width="16" height="5" rx="2" fill="#9A3412" />
        </Svg>
      );
    case 'c16:coat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M22 12 L10 38 L17 42 L21 26 V54 H43 V26 L47 42 L54 38 L42 12 Z" fill="#334155" />
          <Line x1="32" y1="22" x2="32" y2="54" stroke="#94A3B8" strokeWidth="2" />
          <Circle cx="28" cy="30" r="2" fill="#CBD5E1" />
          <Circle cx="28" cy="40" r="2" fill="#CBD5E1" />
        </Svg>
      );
    case 'c16:raincoat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Circle cx="32" cy="17" r="7" fill="#EAB308" />
          <Path d="M22 20 L11 40 L18 44 L22 29 V53 H42 V29 L46 44 L53 40 L42 20 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
          <Line x1="32" y1="20" x2="32" y2="53" stroke="#CA8A04" strokeWidth="2" />
        </Svg>
      );
    case 'c16:trench_coat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M22 12 L11 38 L17 41 L21 26 V54 H43 V26 L47 41 L53 38 L42 12 Z" fill="#D97706" />
          <Rect x="21" y="31" width="22" height="5" fill="#78350F" />
          <Rect x="29" y="31" width="6" height="5" fill="#FACC15" />
        </Svg>
      );
    case 'c16:suit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M21 12 L12 36 L17 39 L21 24 V52 H43 V24 L47 39 L52 36 L43 12 Z" fill="#0F172A" />
          <Path d="M27 12 L32 28 L37 12 Z" fill="#FFFFFF" />
          <Path d="M31 15 H33 L34 25 L32 28 L30 25 Z" fill="#DC2626" />
        </Svg>
      );
    case 'c16:blazer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M22 14 L11 38 L17 41 L21 26 V49 H43 V26 L47 41 L53 38 L42 14 Z" fill="#1E40AF" />
          <Path d="M25 14 L32 29 L39 14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <Rect x="24" y="34" width="6" height="2" fill="#93C5FD" />
        </Svg>
      );
    case 'c16:dress':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M24 12 L20 26 L12 52 H52 L44 26 L40 12 L35 17 H29 Z" fill="#DB2777" />
          <Line x1="20" y1="27" x2="44" y2="27" stroke="#FBCFE8" strokeWidth="2.5" />
        </Svg>
      );
    case 'c16:skirt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Rect x="21" y="16" width="22" height="5" rx="2" fill="#9D174D" />
          <Path d="M21 21 H43 L50 48 H14 Z" fill="#EC4899" />
          <Line x1="27" y1="21" x2="22" y2="48" stroke="#FBCFE8" strokeWidth="1.8" />
          <Line x1="37" y1="21" x2="42" y2="48" stroke="#FBCFE8" strokeWidth="1.8" />
        </Svg>
      );
    case 'c16:pants':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M20 12 H44 L47 52 H36 L32 29 L28 52 H17 Z" fill="#0369A1" />
          <Line x1="20" y1="16" x2="44" y2="16" stroke="#BAE6FD" strokeWidth="2" />
        </Svg>
      );
    case 'c16:jeans':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M20 12 H44 L47 52 H36 L32 29 L28 52 H17 Z" fill="#1E3A8A" />
          <Path d="M20 20 Q24 20 25 14" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
          <Path d="M44 20 Q40 20 39 14" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
        </Svg>
      );
    case 'c16:shorts':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M18 18 H46 L50 42 H36 L32 32 L28 42 H14 Z" fill="#EA580C" />
          <Line x1="18" y1="22" x2="46" y2="22" stroke="#FED7AA" strokeWidth="2" />
        </Svg>
      );
    case 'c16:leggings':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M21 12 H43 L44 52 H35 L32 27 L29 52 H20 Z" fill="#5B21B6" />
          <Rect x="21" y="12" width="22" height="5" fill="#7C3AED" />
        </Svg>
      );
    case 'c16:overalls':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Line x1="25" y1="12" x2="25" y2="22" stroke="#1D4ED8" strokeWidth="4" />
          <Line x1="39" y1="12" x2="39" y2="22" stroke="#1D4ED8" strokeWidth="4" />
          <Path d="M22 22 H42 L46 52 H36 L32 36 L28 52 H18 Z" fill="#2563EB" />
          <Rect x="26" y="25" width="12" height="8" rx="1.5" fill="#93C5FD" />
        </Svg>
      );
    case 'c16:tracksuit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 12 L13 24 L18 28 L22 22 V34 H42 V22 L46 28 L51 24 L42 12 Z" fill="#0F766E" />
          <Path d="M22 36 H42 L44 52 H35 L32 42 L29 52 H20 Z" fill="#0F766E" />
          <Line x1="24" y1="36" x2="22" y2="52" stroke="#FFFFFF" strokeWidth="2" />
          <Line x1="40" y1="36" x2="42" y2="52" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c16:swimsuit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Line x1="24" y1="12" x2="24" y2="21" stroke="#0284C7" strokeWidth="3" />
          <Line x1="40" y1="12" x2="40" y2="21" stroke="#0284C7" strokeWidth="3" />
          <Path d="M22 21 H42 L44 40 L32 50 L20 40 Z" fill="#0284C7" />
          <Line x1="21" y1="31" x2="43" y2="31" stroke="#FFFFFF" strokeWidth="2.5" />
        </Svg>
      );
    case 'c16:uniform':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M22 14 L12 24 L17 30 L21 25 V49 H43 V25 L47 30 L52 24 L42 14 Z" fill="#1E3A8A" />
          <Rect x="24" y="25" width="7" height="7" rx="1.5" fill="#FACC15" />
          <Line x1="32" y1="14" x2="32" y2="49" stroke="#93C5FD" strokeWidth="1.8" />
        </Svg>
      );
    case 'c16:underwear':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="20" width="32" height="5" rx="2" fill="#0369A1" />
          <Path d="M16 25 H48 V34 L36 46 H28 L16 34 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
        </Svg>
      );
    case 'c16:socks':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M20 14 H30 V35 L42 42 C45 45 43 51 37 50 L20 42 Z" fill="#E11D48" />
          <Line x1="20" y1="20" x2="30" y2="20" stroke="#FFFFFF" strokeWidth="3" />
          <Path d="M34 14 H44 V30 L52 35 C54 38 52 42 48 41 L34 35 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c16:stockings':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M24 10 H36 V40 L48 47 C51 50 48 54 42 53 L24 46 Z" fill="#DB2777" />
          <Rect x="24" y="10" width="12" height="5" fill="#FBCFE8" />
        </Svg>
      );
    case 'c16:shoes':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M12 38 V26 H24 L36 33 H50 C53 33 54 42 48 42 H12 Z" fill="#78350F" />
          <Rect x="12" y="42" width="40" height="5" rx="2" fill="#1E293B" />
        </Svg>
      );
    case 'c16:sneakers':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M12 38 V24 H23 L36 33 H50 C54 34 54 41 48 41 H12 Z" fill="#2563EB" />
          <Rect x="12" y="41" width="41" height="6" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.5" />
          <Line x1="28" y1="27" x2="32" y2="31" stroke="#FFFFFF" strokeWidth="2.2" />
          <Line x1="33" y1="30" x2="37" y2="34" stroke="#FFFFFF" strokeWidth="2.2" />
        </Svg>
      );
    case 'c16:boots':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M18 14 H34 V34 L50 38 C53 40 53 48 46 48 H18 Z" fill="#92400E" />
          <Rect x="18" y="48" width="32" height="4" rx="1" fill="#1E293B" />
        </Svg>
      );
    case 'c16:rain_boots':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M18 14 H34 V36 L50 40 C53 41 53 48 46 48 H18 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
          <Rect x="18" y="14" width="16" height="5" fill="#DC2626" />
        </Svg>
      );
    case 'c16:sandals':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="12" y="40" width="40" height="7" rx="3.5" fill="#B45309" />
          <Path d="M18 40 V26 H25 V40" fill="none" stroke="#EA580C" strokeWidth="3.5" />
          <Path d="M36 40 V31 H43 V40" fill="none" stroke="#EA580C" strokeWidth="3.5" />
        </Svg>
      );
    case 'c16:flip_flops':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Ellipse cx="23" cy="32" rx="7.5" ry="18" fill="#0284C7" />
          <Path d="M18 28 L23 20 L28 28" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <Ellipse cx="41" cy="32" rx="7.5" ry="18" fill="#0EA5E9" />
          <Path d="M36 28 L41 20 L46 28" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c16:heels':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M16 20 L24 38 H50 C52 43 44 45 34 44 L22 30 V48 H18 V20 Z" fill="#E11D48" />
        </Svg>
      );
    case 'c16:loafers':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M14 40 V28 C20 34 32 32 38 30 L50 36 C53 38 52 43 46 43 H14 Z" fill="#78350F" />
          <Rect x="25" y="31" width="10" height="4" rx="1.5" fill="#FDE68A" />
        </Svg>
      );
    case 'c16:shoelace':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Circle cx="24" cy="22" r="2.5" fill="#1E293B" />
          <Circle cx="40" cy="22" r="2.5" fill="#1E293B" />
          <Circle cx="24" cy="36" r="2.5" fill="#1E293B" />
          <Circle cx="40" cy="36" r="2.5" fill="#1E293B" />
          <Path d="M24 22 L40 36 M40 22 L24 36" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M24 14 Q32 22 40 14" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c16:sole':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="10" y="34" width="44" height="10" rx="4" fill="#1E293B" />
          <Line x1="16" y1="44" x2="16" y2="48" stroke="#1E293B" strokeWidth="4" />
          <Line x1="27" y1="44" x2="27" y2="48" stroke="#1E293B" strokeWidth="4" />
          <Line x1="38" y1="44" x2="38" y2="48" stroke="#1E293B" strokeWidth="4" />
          <Line x1="48" y1="44" x2="48" y2="48" stroke="#1E293B" strokeWidth="4" />
        </Svg>
      );
    case 'c16:collar':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="14" y="20" width="36" height="30" rx="4" fill="#CBD5E1" />
          <Path d="M20 18 L32 32 L22 36 Z" fill="#0369A1" />
          <Path d="M44 18 L32 32 L42 36 Z" fill="#0369A1" />
        </Svg>
      );
    case 'c16:sleeve':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="32" y="14" width="18" height="36" rx="3" fill="#CBD5E1" />
          <Path d="M32 16 L12 36 L19 44 L36 28 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c16:pocket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M18 16 H46 V38 L32 50 L18 38 Z" fill="#1E40AF" />
          <Path d="M21 19 H43 V36 L32 45 L21 36 Z" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" />
        </Svg>
      );
    case 'c16:button':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="32" cy="32" r="18" fill="#DB2777" stroke="#FFFFFF" strokeWidth="2.5" />
          <Circle cx="27" cy="27" r="2.2" fill="#FFFFFF" />
          <Circle cx="37" cy="27" r="2.2" fill="#FFFFFF" />
          <Circle cx="27" cy="37" r="2.2" fill="#FFFFFF" />
          <Circle cx="37" cy="37" r="2.2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c16:zipper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Line x1="32" y1="10" x2="32" y2="54" stroke="#475569" strokeWidth="4" strokeDasharray="3 3" />
          <Rect x="27" y="18" width="10" height="10" rx="2" fill="#0369A1" />
          <Rect x="29" y="28" width="6" height="10" rx="2" fill="#0284C7" />
        </Svg>
      );
    case 'c16:hood':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M16 48 V32 A16 18 0 0 1 48 32 V48 Z" fill="#6D28D9" />
          <Circle cx="32" cy="32" r="9" fill="#FDE6D2" />
        </Svg>
      );
    case 'c16:cuff':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="20" y="12" width="24" height="26" fill="#BAE6FD" />
          <Rect x="18" y="36" width="28" height="12" rx="3" fill="#0369A1" />
          <Circle cx="32" cy="42" r="2.2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c16:hem':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="14" y="14" width="36" height="32" fill="#16A34A" />
          <Line x1="14" y1="40" x2="50" y2="40" stroke="#FDE047" strokeWidth="2.5" strokeDasharray="4 3" />
        </Svg>
      );
    case 'c16:size':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="18" y="14" width="28" height="36" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <Circle cx="32" cy="21" r="2" fill="#0369A1" />
          <SvgText x="32" y="40" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="800">
            M
          </SvgText>
        </Svg>
      );
    case 'c16:fit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="10" y="24" width="44" height="16" rx="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <Line x1="18" y1="24" x2="18" y2="33" stroke="#0F172A" strokeWidth="2" />
          <Line x1="27" y1="24" x2="27" y2="30" stroke="#0F172A" strokeWidth="2" />
          <Line x1="36" y1="24" x2="36" y2="33" stroke="#0F172A" strokeWidth="2" />
          <Line x1="45" y1="24" x2="45" y2="30" stroke="#0F172A" strokeWidth="2" />
        </Svg>
      );
    case 'c16:try_on':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="18" y="12" width="28" height="40" rx="5" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3" />
          <Circle cx="32" cy="25" r="5" fill="#0369A1" />
          <Path d="M24 44 C24 34 40 34 40 44 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c16:wear':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="17" r="6" fill="#FDE6D2" />
          <Path d="M22 25 L15 35 L19 38 L22 31 V46 H42 V31 L45 38 L49 35 L42 25 Z" fill="#0F766E" />
          <Path d="M25 49 L32 43 L39 49" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 17: WEARABLES & CARE (50 bespoke vector graphics)
    // =========================================================================
    case 'c17:hat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M18 36 L22 18 H42 L46 36 Z" fill="#92400E" />
          <Rect x="19" y="30" width="26" height="5" fill="#DC2626" />
          <Ellipse cx="32" cy="38" rx="22" ry="6" fill="#78350F" />
        </Svg>
      );
    case 'c17:cap':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M14 38 C14 20 46 20 46 38 Z" fill="#2563EB" />
          <Path d="M14 38 H54 C54 43 40 43 32 43 H14 Z" fill="#1E40AF" />
          <Circle cx="30" cy="21" r="2.5" fill="#1E40AF" />
        </Svg>
      );
    case 'c17:beanie':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="14" r="4.5" fill="#7C3AED" />
          <Path d="M16 38 C16 20 48 20 48 38 Z" fill="#6D28D9" />
          <Rect x="14" y="38" width="36" height="10" rx="4" fill="#8B5CF6" />
        </Svg>
      );
    case 'c17:sun_hat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M22 34 L25 20 H39 L42 34 Z" fill="#FBBF24" />
          <Rect x="22" y="29" width="20" height="4" fill="#0284C7" />
          <Ellipse cx="32" cy="37" rx="24" ry="7" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
        </Svg>
      );
    case 'c17:helmet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M12 40 C12 18 52 18 52 40 Z" fill="#DC2626" />
          <Rect x="12" y="38" width="40" height="6" rx="3" fill="#991B1B" />
          <Path d="M24 44 L30 52 L38 44" fill="none" stroke="#1E293B" strokeWidth="2.5" />
        </Svg>
      );
    case 'c17:crown':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M12 44 L16 20 L26 32 L32 16 L38 32 L48 20 L52 44 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          <Circle cx="32" cy="36" r="3" fill="#E11D48" />
        </Svg>
      );
    case 'c17:headband':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M16 48 C10 26 20 14 32 14 C44 14 54 26 48 48" fill="none" stroke="#DB2777" strokeWidth="5.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c17:hairpin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M14 28 H44 A6 6 0 0 1 44 38 H14" fill="none" stroke="#1E293B" strokeWidth="3.8" strokeLinecap="round" />
          <Circle cx="16" cy="28" r="3" fill="#EC4899" />
        </Svg>
      );
    case 'c17:hair_tie':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="32" r="15" fill="none" stroke="#7C3AED" strokeWidth="7" />
          <Circle cx="32" cy="32" r="15" fill="none" stroke="#C4B5FD" strokeWidth="2" strokeDasharray="3 4" />
        </Svg>
      );
    case 'c17:glasses':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="21" cy="32" r="9" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <Circle cx="43" cy="32" r="9" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <Line x1="30" y1="31" x2="34" y2="31" stroke="#0F172A" strokeWidth="3" />
        </Svg>
      );
    case 'c17:sunglasses':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M10 26 H28 L26 40 H14 Z" fill="#0F172A" />
          <Path d="M36 26 H54 L50 40 H38 Z" fill="#0F172A" />
          <Line x1="28" y1="28" x2="36" y2="28" stroke="#0F172A" strokeWidth="3" />
        </Svg>
      );
    case 'c17:glass_case':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="12" y="22" width="40" height="20" rx="10" fill="#0369A1" />
          <Line x1="12" y1="32" x2="52" y2="32" stroke="#BAE6FD" strokeWidth="2" />
        </Svg>
      );
    case 'c17:scarf':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="16" y="16" width="32" height="12" rx="6" fill="#DC2626" />
          <Rect x="20" y="24" width="12" height="26" rx="2" fill="#DC2626" />
          <Rect x="34" y="24" width="10" height="18" rx="2" fill="#B91C1C" />
        </Svg>
      );
    case 'c17:necktie':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M26 12 H38 L35 20 H29 Z" fill="#0369A1" />
          <Path d="M29 20 H35 L39 44 L32 52 L25 44 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c17:bow_tie':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M12 20 L30 32 L12 44 Z" fill="#BE123C" />
          <Path d="M52 20 L34 32 L52 44 Z" fill="#BE123C" />
          <Rect x="28" y="26" width="8" height="12" rx="3" fill="#9F1239" />
        </Svg>
      );
    case 'c17:belt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="10" y="26" width="44" height="12" rx="3" fill="#78350F" />
          <Rect x="25" y="24" width="14" height="16" rx="2" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
        </Svg>
      );
    case 'c17:buckle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="14" y="18" width="36" height="28" rx="5" fill="none" stroke="#475569" strokeWidth="5.5" />
          <Line x1="14" y1="32" x2="34" y2="32" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'c17:suspenders':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Line x1="20" y1="14" x2="20" y2="48" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
          <Line x1="44" y1="14" x2="44" y2="48" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
          <Rect x="17" y="45" width="6" height="5" fill="#475569" />
          <Rect x="41" y="45" width="6" height="5" fill="#475569" />
        </Svg>
      );
    case 'c17:mittens':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M16 44 V26 A8 8 0 0 1 32 26 V31 L37 29 C39 32 37 37 32 38 V44 Z" fill="#0284C7" />
          <Path d="M48 44 V26 A8 8 0 0 0 32 26" fill="none" />
          <Rect x="16" y="42" width="16" height="6" rx="2" fill="#FFFFFF" />
          <Path d="M40 20 A7 7 0 0 1 54 20 V44 H40 Z" fill="#0369A1" />
          <Rect x="40" y="42" width="14" height="6" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c17:ear_muffs':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M16 34 C16 14 48 14 48 34" fill="none" stroke="#1E293B" strokeWidth="3.5" />
          <Circle cx="16" cy="37" r="8" fill="#EC4899" />
          <Circle cx="48" cy="37" r="8" fill="#EC4899" />
        </Svg>
      );
    case 'c17:bag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M24 22 A8 8 0 0 1 40 22" fill="none" stroke="#5B21B6" strokeWidth="3.5" />
          <Rect x="16" y="22" width="32" height="28" rx="4" fill="#7C3AED" />
        </Svg>
      );
    case 'c17:handbag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M22 24 C22 14 42 14 42 24" fill="none" stroke="#9D174D" strokeWidth="3.5" />
          <Path d="M16 24 H48 L52 48 H12 Z" fill="#DB2777" />
          <Circle cx="32" cy="32" r="3" fill="#FACC15" />
        </Svg>
      );
    case 'c17:tote_bag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M23 24 V14 A9 9 0 0 1 41 14 V24" fill="none" stroke="#0F766E" strokeWidth="3" />
          <Rect x="16" y="24" width="32" height="28" rx="3" fill="#14B8A6" />
        </Svg>
      );
    case 'c17:backpack':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M25 18 C25 12 39 12 39 18" fill="none" stroke="#1E40AF" strokeWidth="3" />
          <Rect x="16" y="18" width="32" height="34" rx="8" fill="#2563EB" />
          <Rect x="21" y="32" width="22" height="14" rx="4" fill="#1D4ED8" />
        </Svg>
      );
    case 'c17:fanny_pack':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="8" y1="32" x2="56" y2="32" stroke="#1E293B" strokeWidth="4" />
          <Path d="M16 25 H48 L44 41 H20 Z" fill="#EA580C" />
          <Line x1="23" y1="31" x2="41" y2="31" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c17:briefcase':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="24" y="15" width="16" height="6" rx="2" fill="none" stroke="#78350F" strokeWidth="3" />
          <Rect x="12" y="21" width="40" height="28" rx="4" fill="#92400E" />
          <Line x1="12" y1="32" x2="52" y2="32" stroke="#78350F" strokeWidth="2" />
          <Rect x="29" y="29" width="6" height="6" rx="1" fill="#FACC15" />
        </Svg>
      );
    case 'c17:umbrella':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M10 30 A22 19 0 0 1 54 30 Z" fill="#6D28D9" />
          <Path d="M32 30 V48 C32 52 25 52 25 48" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c17:ring':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Circle cx="32" cy="36" r="14" fill="none" stroke="#F59E0B" strokeWidth="4.5" />
          <Path d="M26 20 L32 13 L38 20 L32 25 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
        </Svg>
      );
    case 'c17:necklace':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M16 14 C16 36 48 36 48 14" fill="none" stroke="#F59E0B" strokeWidth="2.8" />
          <Circle cx="32" cy="37" r="6.5" fill="#E11D48" />
        </Svg>
      );
    case 'c17:bracelet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="32" cy="20" r="4" fill="#0284C7" />
          <Circle cx="42" cy="25" r="4" fill="#38BDF8" />
          <Circle cx="44" cy="36" r="4" fill="#0284C7" />
          <Circle cx="32" cy="44" r="4" fill="#F59E0B" />
          <Circle cx="20" cy="36" r="4" fill="#0284C7" />
          <Circle cx="22" cy="25" r="4" fill="#38BDF8" />
        </Svg>
      );
    case 'c17:earrings':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Circle cx="23" cy="20" r="3" fill="#F59E0B" />
          <Path d="M23 23 L17 34 L23 45 L29 34 Z" fill="#EC4899" />
          <Circle cx="41" cy="20" r="3" fill="#F59E0B" />
          <Path d="M41 23 L35 34 L41 45 L47 34 Z" fill="#EC4899" />
        </Svg>
      );
    case 'c17:pin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="36" cy="26" r="10" fill="#DC2626" />
          <Line x1="29" y1="33" x2="14" y2="48" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c17:sunscreen':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M18 14 H46 L41 42 H23 Z" fill="#FACC15" stroke="#EA580C" strokeWidth="2" />
          <Rect x="26" y="42" width="12" height="7" rx="2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
          <Circle cx="32" cy="27" r="6" fill="#EA580C" />
        </Svg>
      );
    case 'c17:lip_balm':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Rect x="24" y="24" width="16" height="28" rx="3" fill="#EC4899" />
          <Rect x="27" y="13" width="10" height="11" rx="2" fill="#FBCFE8" />
        </Svg>
      );
    case 'c17:hand_cream':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M20 14 H44 L40 44 H24 Z" fill="#10B981" />
          <Rect x="26" y="44" width="12" height="7" rx="2" fill="#FFFFFF" stroke="#047857" strokeWidth="1.6" />
          <Circle cx="32" cy="29" r="5" fill="#FFFFFF" />
        </Svg>
      );
    case 'c17:tissue':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="12" y="30" width="40" height="18" rx="4" fill="#0284C7" />
          <Path d="M24 30 Q30 14 40 20 L36 30 Z" fill="#FFFFFF" />
        </Svg>
      );
    case 'c17:handkerchief':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M16 16 L48 20 L44 48 L14 44 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Path d="M20 22 H40" fill="none" stroke="#93C5FD" strokeWidth="2" strokeDasharray="3 3" />
        </Svg>
      );
    case 'c17:shoehorn':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M28 12 C28 24 26 42 18 50 H30 C35 42 36 24 36 12 Z" fill="#B45309" />
          <Circle cx="32" cy="16" r="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c17:shoe_brush':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="20" width="40" height="11" rx="4" fill="#78350F" />
          <Rect x="14" y="31" width="36" height="13" fill="#D97706" />
          <Line x1="20" y1="31" x2="20" y2="44" stroke="#FEF3C7" strokeWidth="1.5" />
          <Line x1="32" y1="31" x2="32" y2="44" stroke="#FEF3C7" strokeWidth="1.5" />
          <Line x1="44" y1="31" x2="44" y2="44" stroke="#FEF3C7" strokeWidth="1.5" />
        </Svg>
      );
    case 'c17:lint_roller':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="18" y="14" width="28" height="14" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Path d="M32 28 V36" fill="none" stroke="#475569" strokeWidth="3" />
          <Rect x="29" y="36" width="6" height="16" rx="3" fill="#0369A1" />
        </Svg>
      );
    case 'c17:needle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Line x1="14" y1="50" x2="48" y2="16" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="46" cy="18" r="2.2" fill="#FFFFFF" />
          <Path d="M46 18 Q54 28 38 40" fill="none" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c17:thread':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="18" y="14" width="28" height="5" rx="2" fill="#92400E" />
          <Rect x="18" y="45" width="28" height="5" rx="2" fill="#92400E" />
          <Rect x="21" y="19" width="22" height="26" fill="#DC2626" />
          <Line x1="21" y1="26" x2="43" y2="26" stroke="#FCA5A5" strokeWidth="2" />
          <Line x1="21" y1="34" x2="43" y2="34" stroke="#FCA5A5" strokeWidth="2" />
        </Svg>
      );
    case 'c17:safety_pin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Ellipse cx="18" cy="36" rx="5" ry="5" fill="none" stroke="#475569" strokeWidth="3" />
          <Line x1="18" y1="31" x2="46" y2="22" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <Line x1="22" y1="39" x2="48" y2="30" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <Rect x="44" y="20" width="8" height="12" rx="3" fill="#475569" />
        </Svg>
      );
    case 'c17:patch':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="16" y="16" width="32" height="32" rx="5" fill="#1E40AF" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 3" />
        </Svg>
      );
    case 'c17:mend':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Line x1="16" y1="32" x2="48" y2="32" stroke="#991B1B" strokeWidth="2.5" />
          <Line x1="24" y1="24" x2="24" y2="40" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          <Line x1="32" y1="24" x2="32" y2="40" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          <Line x1="40" y1="24" x2="40" y2="40" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c17:tailor':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="18" r="8" fill="#FDE6D2" />
          <Path d="M18 50 C18 35 46 35 46 50 Z" fill="#0369A1" />
          <Path d="M23 30 V48 M41 30 V48" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c17:jewelry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Rect x="14" y="26" width="36" height="22" rx="4" fill="#9D174D" />
          <Path d="M14 26 L20 14 H44 L50 26 Z" fill="#DB2777" />
          <Circle cx="32" cy="34" r="5" fill="#FACC15" />
        </Svg>
      );
    case 'c17:accessory':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="24" cy="24" r="8" fill="none" stroke="#0F172A" strokeWidth="2.5" />
          <Circle cx="42" cy="24" r="8" fill="none" stroke="#0F172A" strokeWidth="2.5" />
          <Rect x="22" y="38" width="20" height="12" rx="3" fill="#7C3AED" />
        </Svg>
      );
    case 'c17:badge':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="26" y="10" width="12" height="7" rx="2" fill="#475569" />
          <Rect x="14" y="17" width="36" height="34" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Circle cx="26" cy="31" r="5" fill="#0369A1" />
          <Line x1="35" y1="29" x2="45" y2="29" stroke="#64748B" strokeWidth="2.5" />
          <Line x1="35" y1="36" x2="45" y2="36" stroke="#94A3B8" strokeWidth="2.5" />
        </Svg>
      );
    case 'c17:keychain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="28" cy="22" r="9" fill="none" stroke="#475569" strokeWidth="3.5" />
          <Rect x="34" y="28" width="10" height="22" rx="3" fill="#D97706" />
          <Circle cx="39" cy="34" r="2" fill="#FEF3C7" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 18: COLORS & MATERIALS (50 bespoke vector graphics)
    // =========================================================================
    case 'c18:red':
      return <ColorSwatchTile size={size} bg="#FEE2E2" swatch="#DC2626" border="#991B1B" label="RED" />;
    case 'c18:blue':
      return <ColorSwatchTile size={size} bg="#EFF6FF" swatch="#2563EB" border="#1E40AF" label="BLUE" />;
    case 'c18:green':
      return <ColorSwatchTile size={size} bg="#ECFDF5" swatch="#16A34A" border="#14532D" label="GREEN" />;
    case 'c18:yellow':
      return <ColorSwatchTile size={size} bg="#FEFCE8" swatch="#FACC15" border="#CA8A04" label="YELLOW" />;
    case 'c18:purple':
      return <ColorSwatchTile size={size} bg="#F2EDFD" swatch="#7C3AED" border="#5B21B6" label="PURPLE" />;
    case 'c18:pink':
      return <ColorSwatchTile size={size} bg="#FDF2F8" swatch="#F472B6" border="#BE185D" label="PINK" />;
    case 'c18:brown':
      return <ColorSwatchTile size={size} bg="#FEF3C7" swatch="#92400E" border="#78350F" label="BROWN" />;
    case 'c18:black':
      return <ColorSwatchTile size={size} bg="#F1F5F9" swatch="#0F172A" border="#334155" label="BLACK" />;
    case 'c18:white':
      return <ColorSwatchTile size={size} bg="#E2E8F0" swatch="#FFFFFF" border="#64748B" label="WHITE" />;
    case 'c18:gray':
      return <ColorSwatchTile size={size} bg="#F1F5F9" swatch="#64748B" border="#334155" label="GRAY" />;
    case 'c18:gold':
      return <ColorSwatchTile size={size} bg="#FEFCE8" swatch="#F59E0B" border="#B45309" label="GOLD" />;
    case 'c18:silver':
      return <ColorSwatchTile size={size} bg="#F1F5F9" swatch="#CBD5E1" border="#64748B" label="SILVER" />;
    case 'c18:bronze':
      return <ColorSwatchTile size={size} bg="#FFF7ED" swatch="#B45309" border="#7C2D12" label="BRONZE" />;
    case 'c18:beige':
      return <ColorSwatchTile size={size} bg="#FFFBEB" swatch="#FDE68A" border="#B45309" label="BEIGE" />;
    case 'c18:ivory':
      return <ColorSwatchTile size={size} bg="#F5F5F4" swatch="#FEF9C3" border="#A8A29E" label="IVORY" />;
    case 'c18:navy':
      return <ColorSwatchTile size={size} bg="#EFF6FF" swatch="#1E3A8A" border="#0F172A" label="NAVY" />;
    case 'c18:teal':
      return <ColorSwatchTile size={size} bg="#E7F4F2" swatch="#0F766E" border="#134E4A" label="TEAL" />;
    case 'c18:cyan':
      return <ColorSwatchTile size={size} bg="#E0F2FE" swatch="#06B6D4" border="#0E7490" label="CYAN" />;
    case 'c18:magenta':
      return <ColorSwatchTile size={size} bg="#FDF2F8" swatch="#DB2777" border="#9D174D" label="MAGENTA" />;
    case 'c18:violet':
      return <ColorSwatchTile size={size} bg="#F5F3FF" swatch="#8B5CF6" border="#6D28D9" label="VIOLET" />;
    case 'c18:indigo':
      return <ColorSwatchTile size={size} bg="#EEF2FF" swatch="#4338CA" border="#312E81" label="INDIGO" />;
    case 'c18:maroon':
      return <ColorSwatchTile size={size} bg="#FEF2F2" swatch="#881337" border="#4C0519" label="MAROON" />;
    case 'c18:turquoise':
      return <ColorSwatchTile size={size} bg="#ECFDF5" swatch="#2DD4BF" border="#0F766E" label="TURQUOISE" />;
    case 'c18:rainbow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M10 44 A22 22 0 0 1 54 44" fill="none" stroke="#DC2626" strokeWidth="4" />
          <Path d="M15 44 A17 17 0 0 1 49 44" fill="none" stroke="#FACC15" strokeWidth="4" />
          <Path d="M20 44 A12 12 0 0 1 44 44" fill="none" stroke="#16A34A" strokeWidth="4" />
          <Path d="M25 44 A7 7 0 0 1 39 44" fill="none" stroke="#2563EB" strokeWidth="4" />
        </Svg>
      );
    case 'c18:bright':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Circle cx="32" cy="32" r="11" fill="#FACC15" />
          <Line x1="32" y1="12" x2="32" y2="17" stroke="#EAB308" strokeWidth="3" strokeLinecap="round" />
          <Line x1="32" y1="47" x2="32" y2="52" stroke="#EAB308" strokeWidth="3" strokeLinecap="round" />
          <Line x1="12" y1="32" x2="17" y2="32" stroke="#EAB308" strokeWidth="3" strokeLinecap="round" />
          <Line x1="47" y1="32" x2="52" y2="32" stroke="#EAB308" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c18:dark':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#0F172A" />
          <Circle cx="30" cy="32" r="13" fill="#FACC15" />
          <Circle cx="36" cy="28" r="11" fill="#0F172A" />
        </Svg>
      );
    case 'c18:pale':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F8FAFC" />
          <Circle cx="24" cy="28" r="11" fill="#BAE6FD" />
          <Circle cx="38" cy="28" r="11" fill="#FBCFE8" />
          <Circle cx="31" cy="39" r="11" fill="#DCFCE7" />
        </Svg>
      );
    case 'c18:stripe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFFFFF" />
          <Rect x="12" y="16" width="40" height="8" rx="2" fill="#0369A1" />
          <Rect x="12" y="28" width="40" height="8" rx="2" fill="#DC2626" />
          <Rect x="12" y="40" width="40" height="8" rx="2" fill="#0369A1" />
        </Svg>
      );
    case 'c18:polka_dot':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EC4899" />
          <Circle cx="21" cy="21" r="5" fill="#FFFFFF" />
          <Circle cx="43" cy="21" r="5" fill="#FFFFFF" />
          <Circle cx="32" cy="32" r="5" fill="#FFFFFF" />
          <Circle cx="21" cy="43" r="5" fill="#FFFFFF" />
          <Circle cx="43" cy="43" r="5" fill="#FFFFFF" />
        </Svg>
      );
    case 'c18:plaid':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="18" y="10" width="8" height="44" fill="#DC2626" opacity={0.7} />
          <Rect x="38" y="10" width="8" height="44" fill="#DC2626" opacity={0.7} />
          <Rect x="10" y="18" width="44" height="8" fill="#1E293B" opacity={0.7} />
          <Rect x="10" y="38" width="44" height="8" fill="#1E293B" opacity={0.7} />
        </Svg>
      );
    case 'c18:wood':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="18" width="40" height="28" rx="4" fill="#92400E" />
          <Path d="M14 26 Q32 22 50 26" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
          <Path d="M14 36 Q32 40 50 36" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
          <Ellipse cx="32" cy="32" rx="5" ry="2.5" fill="none" stroke="#FEF3C7" strokeWidth="1.5" />
        </Svg>
      );
    case 'c18:bamboo':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="22" y="12" width="8" height="40" rx="2" fill="#84CC16" />
          <Rect x="35" y="14" width="8" height="38" rx="2" fill="#65A30D" />
          <Line x1="21" y1="25" x2="31" y2="25" stroke="#14532D" strokeWidth="2.5" />
          <Line x1="34" y1="36" x2="44" y2="36" stroke="#14532D" strokeWidth="2.5" />
        </Svg>
      );
    case 'c18:glass':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="14" y="14" width="36" height="36" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <Line x1="21" y1="36" x2="36" y2="21" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="28" y1="42" x2="42" y2="28" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c18:metal':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E2E8F0" />
          <Rect x="14" y="16" width="36" height="32" rx="4" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <Circle cx="20" cy="22" r="2" fill="#1E293B" />
          <Circle cx="44" cy="22" r="2" fill="#1E293B" />
          <Circle cx="20" cy="42" r="2" fill="#1E293B" />
          <Circle cx="44" cy="42" r="2" fill="#1E293B" />
        </Svg>
      );
    case 'c18:steel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="14" y="16" width="36" height="7" rx="1" fill="#475569" />
          <Rect x="27" y="23" width="10" height="18" fill="#64748B" />
          <Rect x="14" y="41" width="36" height="7" rx="1" fill="#475569" />
        </Svg>
      );
    case 'c18:copper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Circle cx="32" cy="32" r="16" fill="none" stroke="#C2410C" strokeWidth="4.5" />
          <Circle cx="32" cy="32" r="10" fill="none" stroke="#EA580C" strokeWidth="3.5" />
        </Svg>
      );
    case 'c18:aluminum':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="14" y="22" width="24" height="22" rx="6" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <Path d="M36 22 H50 V44 H36" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
        </Svg>
      );
    case 'c18:plastic':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="18" y="16" width="12" height="6" rx="1.5" fill="#2563EB" />
          <Rect x="34" y="16" width="12" height="6" rx="1.5" fill="#2563EB" />
          <Rect x="14" y="22" width="36" height="24" rx="3" fill="#3B82F6" />
        </Svg>
      );
    case 'c18:rubber':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="32" rx="19" ry="12" transform="rotate(-25 32 32)" fill="none" stroke="#D97706" strokeWidth="6" />
        </Svg>
      );
    case 'c18:cotton':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="24" cy="32" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <Circle cx="40" cy="32" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <Circle cx="32" cy="24" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <Path d="M22 40 L32 48 L42 40" fill="#15803D" />
        </Svg>
      );
    case 'c18:wool':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="32" cy="30" r="16" fill="#EC4899" />
          <Path d="M20 26 Q32 36 44 26" fill="none" stroke="#FBCFE8" strokeWidth="2.5" />
          <Path d="M18 35 Q32 24 46 35" fill="none" stroke="#FBCFE8" strokeWidth="2.5" />
          <Path d="M36 44 Q48 48 52 42" fill="none" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c18:silk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M12 22 C24 14 40 36 52 24 V42 C40 50 24 30 12 40 Z" fill="#8B5CF6" />
          <Path d="M14 29 C26 22 40 40 50 32" fill="none" stroke="#EDE9FE" strokeWidth="2" />
        </Svg>
      );
    case 'c18:denim':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="14" y="14" width="36" height="36" rx="4" fill="#1E40AF" />
          <Rect x="18" y="18" width="28" height="28" rx="2" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 2" />
        </Svg>
      );
    case 'c18:leather':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M18 14 C24 20 40 20 46 14 L48 28 C44 34 44 40 48 48 C38 52 26 52 16 48 C20 40 20 34 16 28 Z" fill="#78350F" />
        </Svg>
      );
    case 'c18:lace':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="32" cy="32" r="18" fill="#FFFFFF" stroke="#DB2777" strokeWidth="2" strokeDasharray="4 3" />
          <Circle cx="32" cy="32" r="9" fill="none" stroke="#EC4899" strokeWidth="2" />
        </Svg>
      );
    case 'c18:brick':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="12" y="22" width="40" height="22" rx="3" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="2" />
          <Circle cx="23" cy="29" r="3" fill="#7F1D1D" />
          <Circle cx="32" cy="29" r="3" fill="#7F1D1D" />
          <Circle cx="41" cy="29" r="3" fill="#7F1D1D" />
        </Svg>
      );
    case 'c18:clay':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="24" y="14" width="16" height="6" rx="2" fill="#9A3412" />
          <Ellipse cx="32" cy="34" rx="14" ry="15" fill="#C2410C" />
        </Svg>
      );
    case 'c18:marble':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E2E8F0" />
          <Rect x="14" y="16" width="36" height="32" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <Path d="M16 42 Q28 30 34 36 Q42 40 48 20" fill="none" stroke="#94A3B8" strokeWidth="2.2" />
        </Svg>
      );
    case 'c18:ceramic':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="14" y="14" width="36" height="36" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <Path d="M32 20 L36 28 L44 32 L36 36 L32 44 L28 36 L20 32 L28 28 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c18:crystal':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M24 14 L32 10 L40 14 V44 L32 54 L24 44 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <Line x1="32" y1="10" x2="32" y2="54" stroke="#E0F2FE" strokeWidth="2" />
        </Svg>
      );
    default:
      return <ColorSwatchTile size={size} bg="#FEE2E2" swatch="#DC2626" border="#991B1B" label="RED" />;
  }
};
