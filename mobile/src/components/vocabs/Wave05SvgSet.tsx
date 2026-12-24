import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Rect,
} from 'react-native-svg';

interface Wave05WordSvgProps {
  svgKey: string;
  size?: number;
}

/** Shared herb leaf spray helper differentiating botanical shapes & colors accurately. */
const HerbLeafTile: React.FC<{
  size: number;
  bg: string;
  leaf: string;
  vein: string;
  styleType: 'broad' | 'triple' | 'needle' | 'paired' | 'feathery';
}> = ({ size, bg, leaf, vein, styleType }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    {styleType === 'broad' && (
      <>
        <Line x1="32" y1="50" x2="32" y2="28" stroke={vein} strokeWidth="3" strokeLinecap="round" />
        <Ellipse cx="24" cy="28" rx="11" ry="8" transform="rotate(-25 24 28)" fill={leaf} />
        <Ellipse cx="40" cy="26" rx="11" ry="8" transform="rotate(25 40 26)" fill={leaf} />
      </>
    )}
    {styleType === 'triple' && (
      <>
        <Line x1="32" y1="52" x2="32" y2="24" stroke={vein} strokeWidth="2.8" strokeLinecap="round" />
        <Circle cx="32" cy="18" r="8" fill={leaf} />
        <Circle cx="21" cy="28" r="7.5" fill={leaf} />
        <Circle cx="43" cy="28" r="7.5" fill={leaf} />
      </>
    )}
    {styleType === 'needle' && (
      <>
        <Line x1="32" y1="52" x2="32" y2="12" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        <Line x1="32" y1="42" x2="20" y2="34" stroke={leaf} strokeWidth="2.6" strokeLinecap="round" />
        <Line x1="32" y1="42" x2="44" y2="34" stroke={leaf} strokeWidth="2.6" strokeLinecap="round" />
        <Line x1="32" y1="32" x2="18" y2="23" stroke={leaf} strokeWidth="2.6" strokeLinecap="round" />
        <Line x1="32" y1="32" x2="46" y2="23" stroke={leaf} strokeWidth="2.6" strokeLinecap="round" />
        <Line x1="32" y1="22" x2="21" y2="14" stroke={leaf} strokeWidth="2.6" strokeLinecap="round" />
        <Line x1="32" y1="22" x2="43" y2="14" stroke={leaf} strokeWidth="2.6" strokeLinecap="round" />
      </>
    )}
    {styleType === 'paired' && (
      <>
        <Line x1="32" y1="52" x2="32" y2="14" stroke={vein} strokeWidth="2.5" strokeLinecap="round" />
        <Ellipse cx="24" cy="40" rx="6" ry="4" transform="rotate(-20 24 40)" fill={leaf} />
        <Ellipse cx="40" cy="40" rx="6" ry="4" transform="rotate(20 40 40)" fill={leaf} />
        <Ellipse cx="24" cy="28" rx="6" ry="4" transform="rotate(-20 24 28)" fill={leaf} />
        <Ellipse cx="40" cy="28" rx="6" ry="4" transform="rotate(20 40 28)" fill={leaf} />
        <Circle cx="32" cy="15" r="4.5" fill={leaf} />
      </>
    )}
    {styleType === 'feathery' && (
      <>
        <Line x1="32" y1="52" x2="32" y2="16" stroke={vein} strokeWidth="2.4" strokeLinecap="round" />
        <Path d="M32 42 L16 32 M32 42 L48 32" fill="none" stroke={leaf} strokeWidth="2.2" strokeLinecap="round" />
        <Path d="M32 32 L14 22 M32 32 L50 22" fill="none" stroke={leaf} strokeWidth="2.2" strokeLinecap="round" />
        <Path d="M32 22 L20 12 M32 22 L44 12" fill="none" stroke={leaf} strokeWidth="2.2" strokeLinecap="round" />
      </>
    )}
  </Svg>
);

export const Wave05WordSvg: React.FC<Wave05WordSvgProps> = ({
  svgKey,
  size = 56,
}) => {
  switch (svgKey) {
    // =========================================================================
    // CATEGORY 13: FRUITS & NUTS (50 bespoke vector graphics)
    // =========================================================================
    case 'c13:apple':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Line x1="32" y1="12" x2="32" y2="21" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <Ellipse cx="39" cy="15" rx="6" ry="3.2" transform="rotate(-20 39 15)" fill="#16A34A" />
          <Path d="M22 20 C14 20 12 36 20 48 C25 54 30 50 32 49 C34 50 39 54 44 48 C52 36 50 20 42 20 C37 20 35 23 32 23 C29 23 27 20 22 20 Z" fill="#DC2626" />
          <Circle cx="23" cy="29" r="3" fill="#FCA5A5" opacity={0.6} />
        </Svg>
      );
    case 'c13:banana':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M46 13 C52 34 36 52 14 48 C24 44 37 32 40 16 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <Rect x="42" y="10" width="5" height="5" rx="1.5" fill="#78350F" />
        </Svg>
      );
    case 'c13:orange':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Circle cx="32" cy="34" r="17" fill="#F97316" />
          <Ellipse cx="37" cy="15" rx="6" ry="3" transform="rotate(-20 37 15)" fill="#16A34A" />
          <Circle cx="25" cy="28" r="2.2" fill="#FED7AA" />
        </Svg>
      );
    case 'c13:lemon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M12 32 C16 18 48 18 52 32 C48 46 16 46 12 32 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <Ellipse cx="38" cy="19" rx="5" ry="2.8" transform="rotate(-25 38 19)" fill="#16A34A" />
        </Svg>
      );
    case 'c13:lime':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Ellipse cx="32" cy="33" rx="18" ry="14" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <Circle cx="32" cy="33" r="8" fill="#86EFAC" />
        </Svg>
      );
    case 'c13:mango':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M36 14 C48 16 50 38 38 48 C27 56 14 48 18 36 C21 26 26 13 36 14 Z" fill="#F59E0B" />
          <Path d="M36 14 C45 16 47 26 42 31 C33 31 28 24 36 14 Z" fill="#EF4444" opacity={0.7} />
          <Ellipse cx="41" cy="13" rx="5" ry="2.8" transform="rotate(20 41 13)" fill="#16A34A" />
        </Svg>
      );
    case 'c13:grapes':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Line x1="32" y1="10" x2="32" y2="18" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <Circle cx="24" cy="23" r="6" fill="#7C3AED" />
          <Circle cx="34" cy="23" r="6" fill="#6D28D9" />
          <Circle cx="42" cy="25" r="6" fill="#7C3AED" />
          <Circle cx="27" cy="34" r="6" fill="#6D28D9" />
          <Circle cx="37" cy="34" r="6" fill="#7C3AED" />
          <Circle cx="32" cy="45" r="6" fill="#5B21B6" />
        </Svg>
      );
    case 'c13:strawberry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M16 26 C16 18 48 18 48 26 C48 40 36 52 32 52 C28 52 16 40 16 26 Z" fill="#E11D48" />
          <Path d="M22 18 L32 23 L42 18 L36 14 L28 14 Z" fill="#16A34A" />
          <Circle cx="27" cy="31" r="1.4" fill="#FEF08A" />
          <Circle cx="37" cy="31" r="1.4" fill="#FEF08A" />
          <Circle cx="32" cy="39" r="1.4" fill="#FEF08A" />
        </Svg>
      );
    case 'c13:blueberry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Circle cx="25" cy="34" r="12" fill="#1D4ED8" />
          <Circle cx="40" cy="30" r="11" fill="#2563EB" />
          <Path d="M36 19 L40 22 L44 19" fill="none" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
          <Path d="M21 22 L25 25 L29 22" fill="none" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c13:raspberry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M24 14 L32 20 L40 14 Z" fill="#16A34A" />
          <Circle cx="26" cy="26" r="6" fill="#DB2777" />
          <Circle cx="38" cy="26" r="6" fill="#BE185D" />
          <Circle cx="24" cy="36" r="6" fill="#BE185D" />
          <Circle cx="32" cy="34" r="6.5" fill="#EC4899" />
          <Circle cx="40" cy="36" r="6" fill="#BE185D" />
          <Circle cx="32" cy="45" r="6" fill="#DB2777" />
        </Svg>
      );
    case 'c13:blackberry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M25 14 L32 20 L39 14 Z" fill="#15803D" />
          <Circle cx="26" cy="27" r="6" fill="#1E293B" />
          <Circle cx="38" cy="27" r="6" fill="#334155" />
          <Circle cx="26" cy="37" r="6" fill="#0F172A" />
          <Circle cx="38" cy="37" r="6" fill="#1E293B" />
          <Circle cx="32" cy="45" r="6" fill="#0F172A" />
        </Svg>
      );
    case 'c13:cherry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M22 36 Q26 20 34 14 Q39 22 42 36" fill="none" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
          <Circle cx="21" cy="43" r="9.5" fill="#BE123C" />
          <Circle cx="43" cy="43" r="9.5" fill="#E11D48" />
          <Circle cx="18" cy="40" r="2.2" fill="#FDA4AF" />
          <Circle cx="40" cy="40" r="2.2" fill="#FDA4AF" />
        </Svg>
      );
    case 'c13:watermelon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M12 24 H52 A20 20 0 0 1 12 24 Z" fill="#16A34A" />
          <Path d="M16 24 H48 A16 16 0 0 1 16 24 Z" fill="#E11D48" />
          <Circle cx="26" cy="30" r="1.8" fill="#0F172A" />
          <Circle cx="34" cy="33" r="1.8" fill="#0F172A" />
          <Circle cx="39" cy="29" r="1.8" fill="#0F172A" />
        </Svg>
      );
    case 'c13:melon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M12 26 A20 20 0 0 0 52 26 Z" fill="#84CC16" />
          <Path d="M16 26 A16 16 0 0 0 48 26 Z" fill="#FB923C" />
          <Path d="M24 26 A8 8 0 0 0 40 26 Z" fill="#FEF3C7" />
        </Svg>
      );
    case 'c13:pineapple':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M24 24 L20 12 L29 18 L32 10 L35 18 L44 12 L40 24 Z" fill="#16A34A" />
          <Ellipse cx="32" cy="39" rx="13" ry="15" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <Line x1="22" y1="32" x2="42" y2="46" stroke="#B45309" strokeWidth="1.6" />
          <Line x1="42" y1="32" x2="22" y2="46" stroke="#B45309" strokeWidth="1.6" />
        </Svg>
      );
    case 'c13:pear':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Line x1="32" y1="11" x2="32" y2="18" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <Path d="M32 17 C26 17 25 25 22 30 C16 39 20 51 32 51 C44 51 48 39 42 30 C39 25 38 17 32 17 Z" fill="#84CC16" stroke="#4D7C0F" strokeWidth="2" />
        </Svg>
      );
    case 'c13:peach':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Circle cx="32" cy="34" r="16" fill="#FB7185" />
          <Path d="M32 18 Q36 33 32 50" fill="none" stroke="#FFF1F2" strokeWidth="2" />
          <Ellipse cx="38" cy="15" rx="6" ry="3.2" transform="rotate(-25 38 15)" fill="#16A34A" />
        </Svg>
      );
    case 'c13:plum':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Line x1="32" y1="12" x2="32" y2="19" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          <Ellipse cx="32" cy="35" rx="14" ry="16" fill="#6D28D9" />
          <Path d="M32 19 Q36 35 32 51" fill="none" stroke="#A78BFA" strokeWidth="1.8" />
        </Svg>
      );
    case 'c13:apricot':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Circle cx="32" cy="34" r="14" fill="#FB923C" stroke="#EA580C" strokeWidth="2" />
          <Ellipse cx="36" cy="16" rx="5" ry="2.8" transform="rotate(-20 36 16)" fill="#16A34A" />
        </Svg>
      );
    case 'c13:kiwi':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="32" r="18" fill="#84CC16" stroke="#78350F" strokeWidth="4" />
          <Circle cx="32" cy="32" r="5" fill="#FEF9C3" />
          <Circle cx="23" cy="27" r="1.4" fill="#0F172A" />
          <Circle cx="41" cy="27" r="1.4" fill="#0F172A" />
          <Circle cx="24" cy="37" r="1.4" fill="#0F172A" />
          <Circle cx="40" cy="37" r="1.4" fill="#0F172A" />
        </Svg>
      );
    case 'c13:papaya':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Ellipse cx="32" cy="32" rx="14" ry="20" fill="#FB923C" stroke="#16A34A" strokeWidth="3" />
          <Ellipse cx="32" cy="33" rx="6" ry="11" fill="#FED7AA" />
          <Circle cx="30" cy="30" r="1.8" fill="#1E293B" />
          <Circle cx="34" cy="33" r="1.8" fill="#1E293B" />
          <Circle cx="31" cy="37" r="1.8" fill="#1E293B" />
        </Svg>
      );
    case 'c13:coconut':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="26" cy="35" r="14" fill="#78350F" />
          <Circle cx="40" cy="35" r="13" fill="#FFFFFF" stroke="#78350F" strokeWidth="3.5" />
          <Circle cx="40" cy="35" r="6" fill="#E0F2FE" />
        </Svg>
      );
    case 'c13:avocado':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M32 12 C23 12 20 26 19 36 C18 46 24 52 32 52 C40 52 46 46 45 36 C44 26 41 12 32 12 Z" fill="#84CC16" stroke="#14532D" strokeWidth="3.5" />
          <Circle cx="32" cy="38" r="7.5" fill="#78350F" />
        </Svg>
      );
    case 'c13:fig':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M32 14 C35 22 44 28 44 38 A12 12 0 0 1 20 38 C20 28 29 22 32 14 Z" fill="#6D28D9" />
          <Circle cx="32" cy="39" r="7" fill="#FB7185" />
        </Svg>
      );
    case 'c13:pomegranate':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M26 18 L28 12 L32 16 L36 12 L38 18 Z" fill="#9F1239" />
          <Circle cx="32" cy="35" r="16" fill="#BE123C" />
          <Circle cx="28" cy="32" r="2.2" fill="#FDA4AF" />
          <Circle cx="36" cy="33" r="2.2" fill="#FDA4AF" />
          <Circle cx="32" cy="40" r="2.2" fill="#FDA4AF" />
        </Svg>
      );
    case 'c13:guava':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="33" r="17" fill="#FB7185" stroke="#16A34A" strokeWidth="4.5" />
          <Circle cx="28" cy="31" r="1.4" fill="#FEF08A" />
          <Circle cx="36" cy="31" r="1.4" fill="#FEF08A" />
          <Circle cx="32" cy="37" r="1.4" fill="#FEF08A" />
        </Svg>
      );
    case 'c13:lychee':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Circle cx="25" cy="34" r="12" fill="#E11D48" />
          <Circle cx="40" cy="34" r="12" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.8" />
          <Circle cx="40" cy="34" r="5" fill="#451A03" />
        </Svg>
      );
    case 'c13:grapefruit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Circle cx="32" cy="32" r="18" fill="#FB7185" stroke="#F59E0B" strokeWidth="3.5" />
          <Line x1="32" y1="16" x2="32" y2="48" stroke="#FFFFFF" strokeWidth="2" />
          <Line x1="16" y1="32" x2="48" y2="32" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c13:tangerine':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Ellipse cx="32" cy="35" rx="17" ry="13" fill="#EA580C" />
          <Ellipse cx="32" cy="18" rx="7" ry="3.2" fill="#16A34A" />
        </Svg>
      );
    case 'c13:cranberry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="24" cy="38" r="8" fill="#B91C1C" />
          <Circle cx="40" cy="38" r="8" fill="#991B1B" />
          <Circle cx="32" cy="24" r="8" fill="#DC2626" />
        </Svg>
      );
    case 'c13:dragon_fruit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Ellipse cx="32" cy="33" rx="15" ry="18" fill="#FFFFFF" stroke="#DB2777" strokeWidth="4.5" />
          <Path d="M19 20 L13 15 L23 16" fill="#16A34A" />
          <Path d="M45 20 L51 15 L41 16" fill="#16A34A" />
          <Circle cx="28" cy="28" r="1.6" fill="#0F172A" />
          <Circle cx="36" cy="30" r="1.6" fill="#0F172A" />
          <Circle cx="31" cy="38" r="1.6" fill="#0F172A" />
        </Svg>
      );
    case 'c13:passion_fruit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="32" r="17" fill="#FACC15" stroke="#5B21B6" strokeWidth="4" />
          <Circle cx="27" cy="29" r="2" fill="#1E293B" />
          <Circle cx="36" cy="31" r="2" fill="#1E293B" />
          <Circle cx="30" cy="38" r="2" fill="#1E293B" />
        </Svg>
      );
    case 'c13:jackfruit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Ellipse cx="32" cy="34" rx="16" ry="18" fill="#84CC16" stroke="#4D7C0F" strokeWidth="2.5" />
          <Circle cx="27" cy="28" r="2" fill="#4D7C0F" />
          <Circle cx="36" cy="30" r="2" fill="#4D7C0F" />
          <Circle cx="29" cy="40" r="2" fill="#4D7C0F" />
          <Circle cx="37" cy="40" r="2" fill="#4D7C0F" />
        </Svg>
      );
    case 'c13:persimmon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Ellipse cx="32" cy="36" rx="18" ry="14" fill="#EA580C" />
          <Path d="M22 23 L32 20 L42 23 L37 27 L27 27 Z" fill="#15803D" />
        </Svg>
      );
    case 'c13:raisin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Ellipse cx="24" cy="36" rx="7" ry="9" fill="#3B0764" />
          <Ellipse cx="40" cy="38" rx="7" ry="9" fill="#4C1D95" />
          <Ellipse cx="33" cy="23" rx="6.5" ry="8" fill="#3B0764" />
        </Svg>
      );
    case 'c13:prune':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Ellipse cx="32" cy="32" rx="13" ry="17" fill="#312E81" />
          <Path d="M26 24 Q32 28 38 24" fill="none" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" />
          <Path d="M25 36 Q32 40 39 36" fill="none" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c13:olive':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Ellipse cx="32" cy="32" rx="13" ry="17" transform="rotate(20 32 32)" fill="#4D7C0F" />
          <Circle cx="36" cy="22" r="4.5" fill="#DC2626" />
        </Svg>
      );
    case 'c13:peel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="29" y="13" width="6" height="8" rx="2" fill="#78350F" />
          <Path d="M32 20 C24 34 12 42 12 46 C20 46 28 40 32 30" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
          <Path d="M32 20 C40 34 52 42 52 46 C44 46 36 40 32 30" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
        </Svg>
      );
    case 'c13:berry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="24" cy="38" r="9" fill="#E11D48" />
          <Circle cx="41" cy="38" r="9" fill="#1D4ED8" />
          <Circle cx="32" cy="23" r="9" fill="#7C3AED" />
        </Svg>
      );
    case 'c13:orchard':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="29" y="34" width="6" height="18" fill="#78350F" />
          <Circle cx="32" cy="25" r="15" fill="#16A34A" />
          <Circle cx="26" cy="24" r="3" fill="#DC2626" />
          <Circle cx="37" cy="21" r="3" fill="#DC2626" />
          <Circle cx="33" cy="31" r="3" fill="#DC2626" />
        </Svg>
      );
    case 'c13:almond':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M32 12 C42 22 44 42 32 52 C20 42 22 22 32 12 Z" fill="#B45309" />
          <Line x1="32" y1="18" x2="32" y2="46" stroke="#92400E" strokeWidth="1.8" />
        </Svg>
      );
    case 'c13:walnut':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="32" rx="16" ry="18" fill="#92400E" />
          <Line x1="32" y1="14" x2="32" y2="50" stroke="#78350F" strokeWidth="2.5" />
          <Path d="M22 26 Q26 24 27 29 M37 26 Q42 24 41 29" fill="none" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c13:peanut':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M24 14 C16 14 14 25 22 32 C14 39 16 50 24 50 C31 50 32 41 32 32 C32 23 31 14 24 14 Z" transform="rotate(35 32 32)" fill="#FBBF24" stroke="#B45309" strokeWidth="2.2" />
        </Svg>
      );
    case 'c13:cashew':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M40 16 C22 14 16 38 28 48 C34 52 44 46 38 40 C30 34 33 24 40 24 C45 24 46 17 40 16 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2.2" />
        </Svg>
      );
    case 'c13:pistachio':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Ellipse cx="24" cy="34" rx="9" ry="16" transform="rotate(-15 24 34)" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <Ellipse cx="40" cy="34" rx="9" ry="16" transform="rotate(15 40 34)" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <Ellipse cx="32" cy="32" rx="7" ry="12" fill="#84CC16" />
        </Svg>
      );
    case 'c13:hazelnut':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M18 32 A14 16 0 0 0 46 32 Z" fill="#92400E" />
          <Path d="M17 32 C17 20 47 20 47 32 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
        </Svg>
      );
    case 'c13:pecan':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="32" rx="13" ry="19" fill="#78350F" />
          <Line x1="27" y1="18" x2="27" y2="46" stroke="#B45309" strokeWidth="2.5" />
          <Line x1="37" y1="18" x2="37" y2="46" stroke="#B45309" strokeWidth="2.5" />
        </Svg>
      );
    case 'c13:chestnut':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M32 14 C22 22 14 34 18 44 C22 50 42 50 46 44 C50 34 42 22 32 14 Z" fill="#7C2D12" />
          <Ellipse cx="32" cy="46" rx="11" ry="4" fill="#FDE68A" />
        </Svg>
      );
    case 'c13:acorn':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="32" y1="10" x2="32" y2="17" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M20 28 V36 C20 46 32 52 32 52 C32 52 44 46 44 36 V28 Z" fill="#D97706" />
          <Path d="M16 28 C16 17 48 17 48 28 Z" fill="#78350F" />
        </Svg>
      );
    case 'c13:nut':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="24" cy="36" r="10" fill="#92400E" />
          <Circle cx="40" cy="34" r="10" fill="#B45309" />
          <Circle cx="32" cy="22" r="9" fill="#D97706" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 14: VEGETABLES & HERBS (50 bespoke vector graphics)
    // =========================================================================
    case 'c14:carrot':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M32 10 L32 22 M26 13 L32 22 M38 13 L32 22" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <Path d="M22 22 H42 L32 54 Z" fill="#EA580C" />
          <Line x1="27" y1="30" x2="33" y2="30" stroke="#FED7AA" strokeWidth="2" strokeLinecap="round" />
          <Line x1="30" y1="39" x2="35" y2="39" stroke="#FED7AA" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c14:tomato':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="32" cy="35" r="17" fill="#DC2626" />
          <Path d="M24 19 L32 23 L40 19 L34 15 L30 15 Z" fill="#16A34A" />
        </Svg>
      );
    case 'c14:potato':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="33" rx="19" ry="13" transform="rotate(-15 32 33)" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <Circle cx="24" cy="31" r="1.6" fill="#78350F" />
          <Circle cx="37" cy="27" r="1.6" fill="#78350F" />
          <Circle cx="39" cy="37" r="1.6" fill="#78350F" />
        </Svg>
      );
    case 'c14:sweet_potato':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M12 36 C18 22 44 18 52 26 C46 42 20 46 12 36 Z" fill="#C2410C" />
          <Line x1="25" y1="30" x2="36" y2="27" stroke="#FDBA74" strokeWidth="1.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c14:onion':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Line x1="32" y1="10" x2="32" y2="17" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <Path d="M32 16 C40 24 47 28 47 38 A15 15 0 0 1 17 38 C17 28 24 24 32 16 Z" fill="#A855F7" />
          <Path d="M32 18 Q26 35 32 51" fill="none" stroke="#E9D5FF" strokeWidth="1.8" />
        </Svg>
      );
    case 'c14:garlic':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M32 12 L35 22 C44 25 48 34 46 43 C44 49 20 49 18 43 C16 34 20 25 29 22 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.2" />
          <Line x1="32" y1="22" x2="32" y2="48" stroke="#CBD5E1" strokeWidth="1.8" />
        </Svg>
      );
    case 'c14:corn':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Ellipse cx="32" cy="27" rx="9" ry="15" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
          <Path d="M16 32 C16 46 28 52 32 52 C24 44 22 36 16 32 Z" fill="#16A34A" />
          <Path d="M48 32 C48 46 36 52 32 52 C40 44 42 36 48 32 Z" fill="#15803D" />
        </Svg>
      );
    case 'c14:cucumber':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="10" y="25" width="44" height="14" rx="7" transform="rotate(-35 32 32)" fill="#15803D" />
          <Circle cx="26" cy="34" r="1.4" fill="#86EFAC" />
          <Circle cx="36" cy="26" r="1.4" fill="#86EFAC" />
        </Svg>
      );
    case 'c14:bell_pepper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Line x1="32" y1="12" x2="32" y2="20" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <Rect x="16" y="20" width="32" height="30" rx="10" fill="#DC2626" />
          <Line x1="27" y1="22" x2="27" y2="48" stroke="#F87171" strokeWidth="2" />
          <Line x1="37" y1="22" x2="37" y2="48" stroke="#F87171" strokeWidth="2" />
        </Svg>
      );
    case 'c14:chili':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Line x1="40" y1="12" x2="37" y2="20" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <Path d="M36 18 C46 22 40 46 18 50 C28 42 30 30 28 22 Z" fill="#DC2626" />
        </Svg>
      );
    case 'c14:broccoli':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="27" y="34" width="10" height="18" rx="3" fill="#84CC16" />
          <Circle cx="22" cy="26" r="9" fill="#15803D" />
          <Circle cx="42" cy="26" r="9" fill="#15803D" />
          <Circle cx="32" cy="20" r="10" fill="#16A34A" />
        </Svg>
      );
    case 'c14:cauliflower':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M14 36 C16 48 48 48 50 36 Z" fill="#16A34A" />
          <Circle cx="23" cy="28" r="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <Circle cx="41" cy="28" r="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <Circle cx="32" cy="22" r="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        </Svg>
      );
    case 'c14:cabbage':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="32" r="18" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
          <Path d="M22 24 Q32 34 42 22" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <Path d="M20 38 Q32 42 44 36" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c14:lettuce':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M16 42 C12 28 20 14 32 16 C44 14 52 28 48 42 C42 50 22 50 16 42 Z" fill="#22C55E" />
          <Path d="M32 46 V24 M32 35 L22 28 M32 31 L42 25" fill="none" stroke="#DCFCE7" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c14:spinach':
      return <HerbLeafTile size={size} bg="#ECFDF5" leaf="#15803D" vein="#14532D" styleType="broad" />;
    case 'c14:kale':
      return <HerbLeafTile size={size} bg="#ECFDF5" leaf="#047857" vein="#064E3B" styleType="triple" />;
    case 'c14:celery':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="23" y="22" width="5" height="30" rx="2.5" fill="#84CC16" />
          <Rect x="30" y="20" width="5" height="32" rx="2.5" fill="#65A30D" />
          <Rect x="37" y="22" width="5" height="30" rx="2.5" fill="#84CC16" />
          <Circle cx="26" cy="18" r="5" fill="#16A34A" />
          <Circle cx="36" cy="17" r="5" fill="#16A34A" />
        </Svg>
      );
    case 'c14:asparagus':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Line x1="22" y1="18" x2="22" y2="50" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <Path d="M19 20 L22 12 L25 20 Z" fill="#14532D" />
          <Line x1="32" y1="16" x2="32" y2="50" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <Path d="M29 18 L32 10 L35 18 Z" fill="#14532D" />
          <Line x1="42" y1="20" x2="42" y2="50" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <Path d="M39 22 L42 14 L45 22 Z" fill="#14532D" />
        </Svg>
      );
    case 'c14:eggplant':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M28 15 H36 L34 22 H30 Z" fill="#16A34A" />
          <Path d="M24 22 C18 32 18 52 32 52 C46 52 46 32 40 22 Z" fill="#5B21B6" />
          <Ellipse cx="27" cy="34" rx="2.5" ry="6" fill="#A78BFA" opacity={0.5} />
        </Svg>
      );
    case 'c14:zucchini':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="10" y="25" width="44" height="14" rx="7" transform="rotate(-25 32 32)" fill="#166534" />
          <Rect x="12" y="23" width="6" height="4" rx="1" transform="rotate(-25 15 25)" fill="#84CC16" />
        </Svg>
      );
    case 'c14:pumpkin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="29" y="13" width="6" height="9" rx="2" fill="#15803D" />
          <Ellipse cx="22" cy="35" rx="11" ry="15" fill="#EA580C" />
          <Ellipse cx="42" cy="35" rx="11" ry="15" fill="#EA580C" />
          <Ellipse cx="32" cy="35" rx="10" ry="16" fill="#F97316" />
        </Svg>
      );
    case 'c14:squash':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="29" y="11" width="6" height="6" rx="1" fill="#78350F" />
          <Path d="M24 17 H40 L42 32 C46 36 46 52 32 52 C18 52 18 36 22 32 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
        </Svg>
      );
    case 'c14:radish':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M26 22 L21 12 M32 21 V10 M38 22 L43 12" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <Circle cx="32" cy="34" r="13" fill="#E11D48" />
          <Path d="M24 44 L32 54 L40 44 Z" fill="#FFFFFF" />
        </Svg>
      );
    case 'c14:beet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Line x1="28" y1="22" x2="24" y2="11" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          <Line x1="36" y1="22" x2="40" y2="11" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          <Circle cx="32" cy="35" r="13" fill="#9D174D" />
          <Line x1="32" y1="48" x2="32" y2="54" stroke="#9D174D" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c14:turnip':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Line x1="29" y1="22" x2="26" y2="12" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <Line x1="35" y1="22" x2="38" y2="12" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <Circle cx="32" cy="36" r="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <Path d="M18 35 A14 14 0 0 1 46 35 Z" fill="#7C3AED" />
        </Svg>
      );
    case 'c14:peas':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M12 42 C18 22 40 16 52 22 C44 42 24 48 12 42 Z" fill="#15803D" />
          <Circle cx="24" cy="36" r="4" fill="#86EFAC" />
          <Circle cx="33" cy="31" r="4" fill="#86EFAC" />
          <Circle cx="42" cy="26" r="4" fill="#86EFAC" />
        </Svg>
      );
    case 'c14:green_beans':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M14 44 Q28 34 38 14" fill="none" stroke="#16A34A" strokeWidth="5.5" strokeLinecap="round" />
          <Path d="M24 48 Q38 38 48 18" fill="none" stroke="#15803D" strokeWidth="5.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c14:bean':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M40 16 C22 14 14 38 26 48 C34 52 44 46 39 39 C32 33 34 25 40 24 C45 24 46 17 40 16 Z" fill="#991B1B" />
        </Svg>
      );
    case 'c14:lentils':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="22" cy="26" r="6" fill="#EA580C" />
          <Circle cx="39" cy="24" r="6" fill="#B45309" />
          <Circle cx="30" cy="39" r="6" fill="#D97706" />
          <Circle cx="44" cy="41" r="5" fill="#EA580C" />
        </Svg>
      );
    case 'c14:chickpea':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Circle cx="24" cy="38" r="8" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <Circle cx="40" cy="36" r="8" fill="#FCD34D" stroke="#D97706" strokeWidth="2" />
          <Circle cx="32" cy="23" r="8" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
        </Svg>
      );
    case 'c14:mushroom':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="27" y="34" width="10" height="17" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <Path d="M14 34 C14 14 50 14 50 34 Z" fill="#C2410C" />
          <Circle cx="25" cy="26" r="2.5" fill="#FEF3C7" />
          <Circle cx="37" cy="24" r="2.5" fill="#FEF3C7" />
        </Svg>
      );
    case 'c14:okra':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M26 16 H38 L35 50 C34 53 30 53 29 50 Z" fill="#16A34A" />
          <Line x1="32" y1="16" x2="32" y2="50" stroke="#14532D" strokeWidth="1.8" />
        </Svg>
      );
    case 'c14:artichoke':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="29" y="42" width="6" height="10" fill="#4D7C0F" />
          <Path d="M32 14 L46 32 L40 44 H24 L18 32 Z" fill="#65A30D" stroke="#3F6212" strokeWidth="2" />
          <Path d="M24 30 L32 20 L40 30 Z" fill="#84CC16" />
        </Svg>
      );
    case 'c14:leek':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="27" y="30" width="10" height="22" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <Path d="M27 32 L18 12 L29 20 L32 10 L35 20 L46 12 L37 32 Z" fill="#16A34A" />
        </Svg>
      );
    case 'c14:green_onion':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="26" cy="46" r="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <Circle cx="38" cy="46" r="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <Line x1="26" y1="42" x2="22" y2="14" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="38" y1="42" x2="42" y2="14" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c14:ginger':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M16 40 C16 32 24 30 28 32 C28 20 34 14 40 18 C42 22 38 26 42 28 C48 28 50 38 42 44 C34 48 16 48 16 40 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
        </Svg>
      );
    case 'c14:turmeric':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M14 38 L42 18 L50 26 L22 46 Z" fill="#EA580C" />
          <Circle cx="46" cy="42" r="7" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        </Svg>
      );
    case 'c14:basil':
      return <HerbLeafTile size={size} bg="#ECFDF5" leaf="#16A34A" vein="#14532D" styleType="broad" />;
    case 'c14:parsley':
      return <HerbLeafTile size={size} bg="#EFF6E3" leaf="#22C55E" vein="#15803D" styleType="triple" />;
    case 'c14:cilantro':
      return <HerbLeafTile size={size} bg="#ECFDF5" leaf="#10B981" vein="#047857" styleType="feathery" />;
    case 'c14:rosemary':
      return <HerbLeafTile size={size} bg="#ECFDF5" leaf="#047857" vein="#065F46" styleType="needle" />;
    case 'c14:thyme':
      return <HerbLeafTile size={size} bg="#EFF6E3" leaf="#4D7C0F" vein="#3F6212" styleType="paired" />;
    case 'c14:oregano':
      return <HerbLeafTile size={size} bg="#ECFDF5" leaf="#15803D" vein="#166534" styleType="paired" />;
    case 'c14:dill':
      return <HerbLeafTile size={size} bg="#ECFDF5" leaf="#16A34A" vein="#14532D" styleType="feathery" />;
    case 'c14:sage':
      return <HerbLeafTile size={size} bg="#F1F5F9" leaf="#0D9488" vein="#0F766E" styleType="broad" />;
    case 'c14:chives':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Line x1="22" y1="50" x2="18" y2="14" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <Line x1="29" y1="50" x2="29" y2="12" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
          <Line x1="36" y1="50" x2="36" y2="12" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <Line x1="43" y1="50" x2="47" y2="14" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c14:bay_leaf':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Ellipse cx="32" cy="32" rx="11" ry="20" transform="rotate(30 32 32)" fill="#4D7C0F" />
          <Line x1="22" y1="48" x2="42" y2="16" stroke="#BEF264" strokeWidth="2.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c14:cinnamon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="16" y="20" width="12" height="28" rx="4" transform="rotate(-15 22 34)" fill="#78350F" />
          <Rect x="32" y="16" width="12" height="28" rx="4" transform="rotate(15 38 30)" fill="#92400E" />
        </Svg>
      );
    case 'c14:herb':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 36 H42 L39 50 H25 Z" fill="#B45309" />
          <Ellipse cx="26" cy="26" rx="7" ry="4" transform="rotate(-30 26 26)" fill="#16A34A" />
          <Ellipse cx="38" cy="26" rx="7" ry="4" transform="rotate(30 38 26)" fill="#22C55E" />
          <Ellipse cx="32" cy="20" rx="5" ry="7" fill="#15803D" />
        </Svg>
      );
    case 'c14:vegetable':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Circle cx="24" cy="26" r="6" fill="#DC2626" />
          <Circle cx="36" cy="24" r="6" fill="#16A34A" />
          <Path d="M14 30 H50 L45 48 H19 Z" fill="#D97706" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 15: MEAT, FISH & DAIRY (50 bespoke vector graphics)
    // =========================================================================
    case 'c15:milk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M24 12 H40 L44 22 V50 H20 V22 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.4" />
          <Rect x="20" y="30" width="24" height="12" fill="#0284C7" />
        </Svg>
      );
    case 'c15:butter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="14" y="24" width="36" height="14" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <Rect x="10" y="38" width="44" height="6" rx="3" fill="#CBD5E1" />
        </Svg>
      );
    case 'c15:cheese':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M12 28 L48 16 L50 44 H12 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          <Circle cx="24" cy="36" r="3.5" fill="#B45309" />
          <Circle cx="39" cy="31" r="3" fill="#B45309" />
          <Circle cx="41" cy="40" r="2.2" fill="#B45309" />
        </Svg>
      );
    case 'c15:cheddar':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="14" y="22" width="36" height="24" rx="4" fill="#F97316" />
          <Path d="M14 22 L24 14 H50 L50 22 Z" fill="#FBBF24" />
        </Svg>
      );
    case 'c15:mozzarella':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="24" cy="36" r="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <Circle cx="40" cy="34" r="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <Circle cx="32" cy="23" r="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
        </Svg>
      );
    case 'c15:cream_cheese':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="14" y="20" width="36" height="7" rx="3" fill="#1D4ED8" />
          <Path d="M16 27 H48 L44 48 H20 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
        </Svg>
      );
    case 'c15:sour_cream':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M16 28 H48 L44 48 H20 Z" fill="#0F766E" />
          <Ellipse cx="32" cy="27" rx="14" ry="5" fill="#FFFFFF" />
          <Circle cx="32" cy="25" r="3" fill="#16A34A" />
        </Svg>
      );
    case 'c15:whipped_cream':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M18 44 C18 36 46 36 46 44 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <Path d="M22 36 C22 28 42 28 42 36 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <Path d="M28 28 C28 18 36 18 36 28 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        </Svg>
      );
    case 'c15:yogurt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Rect x="16" y="18" width="32" height="5" rx="2" fill="#EC4899" />
          <Path d="M18 23 H46 L42 50 H22 Z" fill="#FFFFFF" stroke="#DB2777" strokeWidth="2" />
          <Circle cx="32" cy="36" r="5" fill="#F472B6" />
        </Svg>
      );
    case 'c15:soy_milk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M24 12 H40 L44 22 V50 H20 V22 Z" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2.4" />
          <Ellipse cx="32" cy="36" rx="5" ry="7" fill="#16A34A" />
        </Svg>
      );
    case 'c15:oat_milk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M24 12 H40 L44 22 V50 H20 V22 Z" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.4" />
          <Ellipse cx="32" cy="36" rx="7" ry="4" fill="#F59E0B" />
        </Svg>
      );
    case 'c15:margarine':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="14" y="22" width="36" height="7" rx="3" fill="#CA8A04" />
          <Path d="M16 29 H48 L44 48 H20 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
        </Svg>
      );
    case 'c15:egg_white':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M16 32 C12 22 26 12 38 18 C50 18 52 34 44 44 C36 52 16 48 16 32 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <Circle cx="33" cy="32" r="7" fill="none" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="3 3" />
        </Svg>
      );
    case 'c15:egg_yolk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Ellipse cx="32" cy="32" rx="18" ry="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <Circle cx="32" cy="32" r="10" fill="#F59E0B" />
          <Circle cx="28" cy="28" r="2.5" fill="#FEF9C3" />
        </Svg>
      );
    case 'c15:meat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Ellipse cx="32" cy="32" rx="19" ry="14" fill="#B91C1C" />
          <Circle cx="25" cy="30" r="4.5" fill="#FFFFFF" />
        </Svg>
      );
    case 'c15:beef':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M14 26 C18 16 46 16 50 28 C50 42 40 48 26 48 C14 48 12 36 14 26 Z" fill="#991B1B" />
          <Path d="M22 26 Q32 34 42 26" fill="none" stroke="#FECACA" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c15:steak':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M14 26 C18 16 46 16 50 28 C50 42 40 48 26 48 C14 48 12 36 14 26 Z" fill="#78350F" />
          <Line x1="22" y1="22" x2="30" y2="42" stroke="#451A03" strokeWidth="2.5" />
          <Line x1="34" y1="22" x2="42" y2="42" stroke="#451A03" strokeWidth="2.5" />
        </Svg>
      );
    case 'c15:ground_beef':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="12" y="20" width="40" height="24" rx="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <Rect x="16" y="24" width="32" height="16" rx="4" fill="#DC2626" />
          <Circle cx="24" cy="30" r="1.5" fill="#7F1D1D" />
          <Circle cx="34" cy="34" r="1.5" fill="#7F1D1D" />
          <Circle cx="40" cy="29" r="1.5" fill="#7F1D1D" />
        </Svg>
      );
    case 'c15:roast':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="34" rx="19" ry="13" fill="#92400E" />
          <Line x1="24" y1="22" x2="24" y2="46" stroke="#FEF3C7" strokeWidth="2" />
          <Line x1="32" y1="21" x2="32" y2="47" stroke="#FEF3C7" strokeWidth="2" />
          <Line x1="40" y1="22" x2="40" y2="46" stroke="#FEF3C7" strokeWidth="2" />
        </Svg>
      );
    case 'c15:pork':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Rect x="14" y="20" width="36" height="24" rx="8" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
          <Rect x="18" y="24" width="28" height="4" rx="2" fill="#FFF1F2" />
        </Svg>
      );
    case 'c15:bacon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M12 22 Q24 14 34 22 Q44 30 52 22 V32 Q44 40 34 32 Q24 24 12 32 Z" fill="#DC2626" />
          <Path d="M12 26 Q24 18 34 26 Q44 34 52 26" fill="none" stroke="#FEE2E2" strokeWidth="3" />
          <Path d="M12 38 Q24 30 34 38 Q44 46 52 38 V46 Q44 54 34 46 Q24 38 12 46 Z" fill="#B91C1C" />
        </Svg>
      );
    case 'c15:ham':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="28" cy="36" r="14" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
          <Circle cx="36" cy="28" r="14" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
        </Svg>
      );
    case 'c15:sausage':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M14 40 C20 22 44 18 50 26 C46 38 24 48 14 40 Z" fill="#B91C1C" />
          <Line x1="28" y1="25" x2="32" y2="33" stroke="#7F1D1D" strokeWidth="2" />
          <Line x1="36" y1="23" x2="40" y2="31" stroke="#7F1D1D" strokeWidth="2" />
        </Svg>
      );
    case 'c15:pork_chop':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M18 22 C30 14 48 22 46 36 C44 46 28 50 20 42 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
          <Line x1="18" y1="22" x2="14" y2="48" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        </Svg>
      );
    case 'c15:rib':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="14" y="20" width="36" height="24" rx="5" fill="#7F1D1D" />
          <Line x1="23" y1="20" x2="23" y2="44" stroke="#F8FAFC" strokeWidth="3" />
          <Line x1="32" y1="20" x2="32" y2="44" stroke="#F8FAFC" strokeWidth="3" />
          <Line x1="41" y1="20" x2="41" y2="44" stroke="#F8FAFC" strokeWidth="3" />
        </Svg>
      );
    case 'c15:lamb':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Line x1="32" y1="12" x2="32" y2="30" stroke="#F8FAFC" strokeWidth="6" strokeLinecap="round" />
          <Circle cx="32" cy="39" r="13" fill="#B91C1C" />
        </Svg>
      );
    case 'c15:veal':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Ellipse cx="32" cy="33" rx="18" ry="12" fill="#FDA4AF" stroke="#E11D48" strokeWidth="2" />
          <Ellipse cx="32" cy="33" rx="9" ry="5" fill="#FFE4E6" />
        </Svg>
      );
    case 'c15:chicken':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Ellipse cx="28" cy="36" rx="15" ry="11" fill="#D97706" />
          <Line x1="40" y1="32" x2="50" y2="24" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <Ellipse cx="32" cy="49" rx="20" ry="4" fill="#CBD5E1" />
        </Svg>
      );
    case 'c15:chicken_breast':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M16 32 C16 20 34 16 46 24 C52 30 46 46 30 46 C18 46 16 40 16 32 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2.2" />
        </Svg>
      );
    case 'c15:chicken_wing':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M14 40 L28 22 L50 26 C46 38 30 46 14 40 Z" fill="#EA580C" />
        </Svg>
      );
    case 'c15:drumstick':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="34" y1="30" x2="48" y2="16" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          <Circle cx="48" cy="16" r="4" fill="#FFFFFF" />
          <Circle cx="26" cy="38" r="13" fill="#B45309" />
        </Svg>
      );
    case 'c15:turkey':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="30" cy="34" rx="17" ry="13" fill="#92400E" />
          <Circle cx="18" cy="28" r="5" fill="#78350F" />
          <Line x1="42" y1="30" x2="52" y2="20" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <Ellipse cx="32" cy="49" rx="22" ry="4" fill="#94A3B8" />
        </Svg>
      );
    case 'c15:meatball':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Circle cx="24" cy="38" r="9" fill="#78350F" />
          <Circle cx="40" cy="38" r="9" fill="#92400E" />
          <Circle cx="32" cy="23" r="9" fill="#78350F" />
        </Svg>
      );
    case 'c15:kebab':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Line x1="12" y1="52" x2="52" y2="12" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <Circle cx="23" cy="41" r="6" fill="#92400E" />
          <Circle cx="32" cy="32" r="5" fill="#16A34A" />
          <Circle cx="41" cy="23" r="6" fill="#92400E" />
        </Svg>
      );
    case 'c15:nugget':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="16" y="20" width="16" height="14" rx="6" fill="#F59E0B" />
          <Rect x="34" y="22" width="14" height="14" rx="6" fill="#D97706" />
          <Rect x="24" y="34" width="18" height="14" rx="6" fill="#FBBF24" />
        </Svg>
      );
    case 'c15:salami':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="32" cy="32" r="18" fill="#991B1B" />
          <Circle cx="25" cy="26" r="2.2" fill="#FFFFFF" />
          <Circle cx="38" cy="28" r="2.2" fill="#FFFFFF" />
          <Circle cx="28" cy="38" r="2.2" fill="#FFFFFF" />
          <Circle cx="39" cy="38" r="2.2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c15:tofu':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="16" y="26" width="18" height="18" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <Rect x="30" y="18" width="18" height="18" rx="3" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
        </Svg>
      );
    case 'c15:fish':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M44 32 L54 22 V42 Z" fill="#0369A1" />
          <Ellipse cx="29" cy="32" rx="17" ry="11" fill="#0284C7" />
          <Circle cx="19" cy="30" r="2.5" fill="#FFFFFF" />
          <Circle cx="19" cy="30" r="1.2" fill="#0F172A" />
        </Svg>
      );
    case 'c15:salmon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M12 36 L48 20 L52 38 L16 48 Z" fill="#FB7185" />
          <Line x1="23" y1="31" x2="27" y2="43" stroke="#FFFFFF" strokeWidth="2.5" />
          <Line x1="33" y1="27" x2="37" y2="40" stroke="#FFFFFF" strokeWidth="2.5" />
          <Line x1="43" y1="23" x2="46" y2="37" stroke="#FFFFFF" strokeWidth="2.5" />
        </Svg>
      );
    case 'c15:tuna':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Ellipse cx="32" cy="28" rx="18" ry="6" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
          <Rect x="14" y="28" width="36" height="16" fill="#0369A1" />
          <Rect x="22" y="32" width="20" height="8" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c15:cod':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="14" y="22" width="36" height="20" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Path d="M22 30 Q32 35 42 30" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c15:sardine':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="14" y="18" width="36" height="28" rx="6" fill="#64748B" />
          <Ellipse cx="26" cy="32" rx="4" ry="9" fill="#E2E8F0" />
          <Ellipse cx="38" cy="32" rx="4" ry="9" fill="#CBD5E1" />
        </Svg>
      );
    case 'c15:trout':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M46 32 L54 24 V40 Z" fill="#0F766E" />
          <Ellipse cx="29" cy="32" rx="18" ry="10" fill="#14B8A6" />
          <Circle cx="26" cy="29" r="1.5" fill="#0F172A" />
          <Circle cx="33" cy="31" r="1.5" fill="#0F172A" />
          <Circle cx="38" cy="28" r="1.5" fill="#0F172A" />
        </Svg>
      );
    case 'c15:shrimp':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M42 20 C22 14 14 34 26 46 L36 42 C27 36 30 26 40 28 Z" fill="#FB7185" stroke="#E11D48" strokeWidth="2" />
          <Path d="M36 42 L44 50 L32 50 Z" fill="#F43F5E" />
        </Svg>
      );
    case 'c15:crab':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Ellipse cx="32" cy="36" rx="14" ry="10" fill="#DC2626" />
          <Circle cx="18" cy="22" r="5" fill="#DC2626" />
          <Circle cx="46" cy="22" r="5" fill="#DC2626" />
          <Line x1="20" y1="26" x2="24" y2="31" stroke="#DC2626" strokeWidth="3" />
          <Line x1="44" y1="26" x2="40" y2="31" stroke="#DC2626" strokeWidth="3" />
        </Svg>
      );
    case 'c15:lobster':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Ellipse cx="32" cy="36" rx="7" ry="15" fill="#B91C1C" />
          <Ellipse cx="20" cy="18" rx="4" ry="7" transform="rotate(-25 20 18)" fill="#DC2626" />
          <Ellipse cx="44" cy="18" rx="4" ry="7" transform="rotate(25 44 18)" fill="#DC2626" />
          <Line x1="22" y1="23" x2="27" y2="29" stroke="#B91C1C" strokeWidth="2.8" />
          <Line x1="42" y1="23" x2="37" y2="29" stroke="#B91C1C" strokeWidth="2.8" />
        </Svg>
      );
    case 'c15:squid':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="24" cy="34" r="10" fill="none" stroke="#F59E0B" strokeWidth="5" />
          <Circle cx="40" cy="30" r="10" fill="none" stroke="#D97706" strokeWidth="5" />
        </Svg>
      );
    case 'c15:oyster':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M14 38 C14 24 50 24 50 38 C46 48 18 48 14 38 Z" fill="#64748B" />
          <Ellipse cx="32" cy="36" rx="12" ry="6" fill="#CBD5E1" />
          <Circle cx="32" cy="35" r="4" fill="#FFFFFF" />
        </Svg>
      );
    case 'c15:clam':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M14 38 C14 20 50 20 50 38 L40 48 H24 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="2" />
          <Line x1="32" y1="48" x2="32" y2="24" stroke="#C2410C" strokeWidth="1.6" />
          <Line x1="28" y1="48" x2="21" y2="28" stroke="#C2410C" strokeWidth="1.6" />
          <Line x1="36" y1="48" x2="43" y2="28" stroke="#C2410C" strokeWidth="1.6" />
        </Svg>
      );
    case 'c15:seafood':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Ellipse cx="32" cy="38" rx="22" ry="12" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Ellipse cx="26" cy="36" rx="8" ry="5" fill="#0284C7" />
          <Circle cx="40" cy="35" r="5" fill="#FB7185" />
          <Circle cx="34" cy="43" r="3" fill="#FACC15" />
        </Svg>
      );
    default:
      return <HerbLeafTile size={size} bg="#ECFDF5" leaf="#16A34A" vein="#14532D" styleType="broad" />;
  }
};
