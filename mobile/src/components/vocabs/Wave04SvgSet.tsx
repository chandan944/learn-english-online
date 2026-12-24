import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

interface Wave04WordSvgProps {
  svgKey: string;
  size?: number;
}

const MealPlateBadge: React.FC<{
  size: number;
  bg: string;
  label: string;
  accent: string;
  icon: 'sun' | 'noon' | 'moon' | 'star' | 'half';
}> = ({ size, bg, label, accent, icon }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    <Circle cx="32" cy="36" r="16" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
    <Circle cx="32" cy="36" r="10" fill={bg} />
    {icon === 'sun' && <Circle cx="48" cy="14" r="5.5" fill="#F59E0B" />}
    {icon === 'noon' && <Circle cx="32" cy="13" r="5.5" fill="#EA580C" />}
    {icon === 'moon' && (
      <>
        <Circle cx="48" cy="14" r="5.5" fill="#6D28D9" />
        <Circle cx="50" cy="12" r="4.5" fill={bg} />
      </>
    )}
    {icon === 'star' && <Circle cx="48" cy="14" r="4.5" fill="#0F766E" />}
    {icon === 'half' && (
      <Path d="M44 14 A5 5 0 1 1 52 14 Z" fill="#D97706" />
    )}
    <SvgText x="32" y="39" textAnchor="middle" fill={accent} fontSize="9.5" fontWeight="800">
      {label}
    </SvgText>
  </Svg>
);

export const Wave04WordSvg: React.FC<Wave04WordSvgProps> = ({
  svgKey,
  size = 56,
}) => {
  switch (svgKey) {
    // =========================================================================
    // CATEGORY 10: KITCHEN TOOLS (50 bespoke vector graphics)
    // =========================================================================
    case 'c10:fork':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Line x1="25" y1="12" x2="25" y2="27" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
          <Line x1="32" y1="12" x2="32" y2="27" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
          <Line x1="39" y1="12" x2="39" y2="27" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
          <Path d="M24 27 C24 33 40 33 40 27" fill="none" stroke="#475569" strokeWidth="3" />
          <Line x1="32" y1="31" x2="32" y2="52" stroke="#C2410C" strokeWidth="5" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:knife':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M28 11 C36 12 40 22 38 34 H28 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
          <Rect x="29" y="34" width="6" height="19" rx="3" fill="#C2410C" />
        </Svg>
      );
    case 'c10:spoon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Ellipse cx="32" cy="21" rx="9" ry="11" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <Line x1="32" y1="32" x2="32" y2="52" stroke="#C2410C" strokeWidth="5" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:teaspoon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Ellipse cx="32" cy="24" rx="6" ry="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Line x1="32" y1="32" x2="32" y2="49" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
          <Circle cx="44" cy="22" r="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" />
        </Svg>
      );
    case 'c10:chopsticks':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="16" y1="48" x2="46" y2="12" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <Line x1="25" y1="52" x2="50" y2="16" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
          <Rect x="22" y="38" width="12" height="5" rx="2" fill="#DC2626" />
        </Svg>
      );
    case 'c10:plate':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="20" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <Circle cx="32" cy="32" r="13" fill="none" stroke="#93C5FD" strokeWidth="2" />
        </Svg>
      );
    case 'c10:bowl':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M12 26 H52 C52 42 42 49 32 49 C22 49 12 42 12 26 Z" fill="#EA580C" />
          <Ellipse cx="32" cy="26" rx="20" ry="5" fill="#FDBA74" />
          <Rect x="24" y="48" width="16" height="4" rx="1.5" fill="#9A3412" />
        </Svg>
      );
    case 'c10:saucer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Ellipse cx="32" cy="38" rx="22" ry="8" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.4" />
          <Ellipse cx="32" cy="38" rx="10" ry="3.5" fill="#DBEAFE" />
        </Svg>
      );
    case 'c10:cup':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M18 22 H42 L39 42 C39 46 21 46 21 42 Z" fill="#DB2777" />
          <Path d="M42 26 H47 C50 26 50 36 47 36 H40" fill="none" stroke="#DB2777" strokeWidth="3" />
          <Ellipse cx="30" cy="48" rx="16" ry="3.5" fill="#FBCFE8" />
        </Svg>
      );
    case 'c10:mug':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="16" y="20" width="26" height="30" rx="5" fill="#C2410C" />
          <Path d="M42 25 H48 C52 25 52 41 48 41 H42" fill="none" stroke="#C2410C" strokeWidth="3.8" />
          <Path d="M24 14 Q26 9 23 7" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <Path d="M32 14 Q34 9 31 7" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:drinking_glass':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M19 14 H45 L41 50 H23 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.4" />
          <Path d="M21 28 H43 L41 48 H23 Z" fill="#7DD3FC" />
        </Svg>
      );
    case 'c10:teapot':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="18" r="4" fill="#0F766E" />
          <Circle cx="32" cy="34" r="14" fill="#0D9488" />
          <Path d="M18 32 L10 24 L13 21 L20 27" fill="#0D9488" />
          <Path d="M45 27 C52 27 52 41 45 41" fill="none" stroke="#0F766E" strokeWidth="3.5" />
        </Svg>
      );
    case 'c10:kettle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M20 26 A12 12 0 0 1 44 26" fill="none" stroke="#1E293B" strokeWidth="4" />
          <Path d="M16 48 L21 26 H43 L48 48 Z" fill="#DC2626" />
          <Path d="M44 33 L54 25 L52 36" fill="#DC2626" />
          <Rect x="14" y="48" width="36" height="4" rx="2" fill="#334155" />
        </Svg>
      );
    case 'c10:pot':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="16" y="24" width="32" height="24" rx="5" fill="#475569" />
          <Rect x="10" y="28" width="6" height="5" rx="2" fill="#1E293B" />
          <Rect x="48" y="28" width="6" height="5" rx="2" fill="#1E293B" />
          <Rect x="14" y="19" width="36" height="5" rx="2" fill="#94A3B8" />
          <Rect x="27" y="14" width="10" height="5" rx="2" fill="#1E293B" />
        </Svg>
      );
    case 'c10:frying_pan':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Circle cx="26" cy="30" r="15" fill="#1E293B" />
          <Circle cx="26" cy="30" r="10" fill="#334155" />
          <Line x1="37" y1="40" x2="52" y2="52" stroke="#C2410C" strokeWidth="6" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:lid':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="20" r="5" fill="#0F172A" />
          <Path d="M12 38 C12 24 52 24 52 38 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <Rect x="10" y="38" width="44" height="5" rx="2.5" fill="#475569" />
        </Svg>
      );
    case 'c10:baking_tray':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="10" y="18" width="44" height="28" rx="4" fill="#64748B" />
          <Rect x="15" y="23" width="34" height="18" rx="2" fill="#CBD5E1" />
          <Circle cx="24" cy="32" r="4" fill="#D97706" />
          <Circle cx="40" cy="32" r="4" fill="#D97706" />
        </Svg>
      );
    case 'c10:mixing_bowl':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M10 24 H54 C52 44 42 50 32 50 C22 50 12 44 10 24 Z" fill="#2563EB" />
          <Ellipse cx="32" cy="24" rx="22" ry="5" fill="#FEF9C3" />
          <Line x1="42" y1="12" x2="34" y2="25" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:cutting_board':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="16" width="36" height="36" rx="5" fill="#D97706" />
          <Rect x="26" y="10" width="12" height="8" rx="3" fill="#B45309" />
          <Circle cx="32" cy="14" r="2" fill="#FEF3C7" />
          <Rect x="19" y="22" width="26" height="24" rx="2" fill="#FDE68A" />
        </Svg>
      );
    case 'c10:chef_knife':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M12 36 L44 14 L50 22 C44 31 32 37 18 40 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="1.8" />
          <Line x1="12" y1="40" x2="22" y2="50" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:peeler':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="29" y="30" width="6" height="22" rx="3" fill="#16A34A" />
          <Path d="M20 16 H44 L35 30 H29 Z" fill="none" stroke="#475569" strokeWidth="3" strokeLinejoin="round" />
          <Line x1="23" y1="16" x2="41" y2="16" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:grater':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M25 14 C25 9 39 9 39 14" fill="none" stroke="#1E293B" strokeWidth="3.5" />
          <Path d="M20 18 H44 L48 50 H16 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <Circle cx="27" cy="27" r="2" fill="#1E293B" />
          <Circle cx="37" cy="27" r="2" fill="#1E293B" />
          <Circle cx="27" cy="36" r="2" fill="#1E293B" />
          <Circle cx="37" cy="36" r="2" fill="#1E293B" />
        </Svg>
      );
    case 'c10:whisk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="29" y="34" width="6" height="19" rx="3" fill="#EA580C" />
          <Ellipse cx="32" cy="22" rx="10" ry="12" fill="none" stroke="#475569" strokeWidth="2.2" />
          <Ellipse cx="32" cy="22" rx="5" ry="12" fill="none" stroke="#64748B" strokeWidth="2" />
        </Svg>
      );
    case 'c10:spatula':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="22" y="12" width="20" height="20" rx="3" fill="#475569" />
          <Line x1="27" y1="16" x2="27" y2="27" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <Line x1="32" y1="16" x2="32" y2="27" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <Line x1="37" y1="16" x2="37" y2="27" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <Line x1="32" y1="32" x2="32" y2="52" stroke="#0369A1" strokeWidth="4.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:ladle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M40 12 V38 C40 48 18 48 18 38 H34 V12" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <Path d="M20 40 H36 C35 45 22 45 20 40 Z" fill="#F97316" />
        </Svg>
      );
    case 'c10:tongs':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Circle cx="32" cy="14" r="4" fill="#DC2626" />
          <Path d="M30 16 L19 48 C17 51 23 52 24 48" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M34 16 L45 48 C47 51 41 52 40 48" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:rolling_pin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="16" y="25" width="32" height="14" rx="3" transform="rotate(-30 32 32)" fill="#D97706" />
          <Line x1="12" y1="44" x2="52" y2="20" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <Rect x="18" y="25" width="28" height="12" rx="3" transform="rotate(-30 32 31)" fill="#F59E0B" />
        </Svg>
      );
    case 'c10:strainer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Line x1="10" y1="28" x2="22" y2="28" stroke="#0369A1" strokeWidth="4" strokeLinecap="round" />
          <Path d="M22 28 H52 C50 42 44 46 37 46 C30 46 24 42 22 28 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="2.2" />
          <Line x1="28" y1="34" x2="46" y2="34" stroke="#64748B" strokeWidth="1.5" />
          <Line x1="37" y1="29" x2="37" y2="45" stroke="#64748B" strokeWidth="1.5" />
        </Svg>
      );
    case 'c10:colander':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M12 24 H52 C50 42 42 46 32 46 C22 46 14 42 12 24 Z" fill="#2563EB" />
          <Circle cx="24" cy="34" r="2" fill="#FFFFFF" />
          <Circle cx="32" cy="37" r="2" fill="#FFFFFF" />
          <Circle cx="40" cy="34" r="2" fill="#FFFFFF" />
          <Rect x="22" y="46" width="20" height="4" rx="2" fill="#1E40AF" />
        </Svg>
      );
    case 'c10:measuring_cup':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M16 18 H44 L40 48 H20 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.4" />
          <Path d="M44 22 H50 C52 22 52 38 48 38 H42" fill="none" stroke="#0284C7" strokeWidth="3" />
          <Line x1="25" y1="27" x2="33" y2="27" stroke="#0369A1" strokeWidth="2" />
          <Line x1="25" y1="34" x2="31" y2="34" stroke="#0369A1" strokeWidth="2" />
          <Line x1="25" y1="41" x2="33" y2="41" stroke="#0369A1" strokeWidth="2" />
        </Svg>
      );
    case 'c10:measuring_spoon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="20" cy="18" r="5" fill="#DB2777" />
          <Line x1="24" y1="22" x2="48" y2="46" stroke="#DB2777" strokeWidth="3.5" strokeLinecap="round" />
          <Circle cx="28" cy="16" r="4" fill="#F59E0B" />
          <Line x1="30" y1="20" x2="44" y2="46" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:funnel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M12 16 H52 L36 36 V50 H28 V36 Z" fill="#EA580C" />
          <Ellipse cx="32" cy="16" rx="20" ry="4" fill="#FDBA74" />
        </Svg>
      );
    case 'c10:can_opener':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Line x1="24" y1="26" x2="18" y2="50" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
          <Line x1="40" y1="26" x2="46" y2="50" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
          <Circle cx="32" cy="22" r="9" fill="#475569" />
          <Circle cx="32" cy="22" r="4" fill="#FFFFFF" />
        </Svg>
      );
    case 'c10:bottle_opener':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="20" r="10" fill="none" stroke="#334155" strokeWidth="4.5" />
          <Rect x="28" y="30" width="8" height="22" rx="4" fill="#0369A1" />
        </Svg>
      );
    case 'c10:toaster':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="20" y="13" width="10" height="12" rx="2" fill="#D97706" />
          <Rect x="34" y="13" width="10" height="12" rx="2" fill="#D97706" />
          <Rect x="14" y="23" width="36" height="26" rx="6" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <Rect x="50" y="31" width="5" height="6" rx="2" fill="#1E293B" />
        </Svg>
      );
    case 'c10:blender':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 14 H42 L39 36 H25 Z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
          <Path d="M24 22 H40 L39 36 H25 Z" fill="#22C55E" />
          <Rect x="20" y="36" width="24" height="15" rx="4" fill="#1E293B" />
          <Circle cx="32" cy="44" r="3" fill="#FFFFFF" />
        </Svg>
      );
    case 'c10:microwave':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="10" y="18" width="44" height="28" rx="4" fill="#334155" />
          <Rect x="14" y="22" width="26" height="20" rx="2" fill="#FDE68A" />
          <Circle cx="47" cy="27" r="2.5" fill="#38BDF8" />
          <Circle cx="47" cy="36" r="2.5" fill="#38BDF8" />
        </Svg>
      );
    case 'c10:oven':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="14" y="12" width="36" height="40" rx="4" fill="#475569" />
          <Circle cx="22" cy="18" r="2" fill="#FFFFFF" />
          <Circle cx="32" cy="18" r="2" fill="#FFFFFF" />
          <Circle cx="42" cy="18" r="2" fill="#FFFFFF" />
          <Rect x="19" y="24" width="26" height="22" rx="3" fill="#F97316" stroke="#1E293B" strokeWidth="2" />
        </Svg>
      );
    case 'c10:stove':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="12" y="20" width="40" height="26" rx="4" fill="#1E293B" />
          <Circle cx="23" cy="29" r="5" fill="#EA580C" />
          <Circle cx="41" cy="29" r="5" fill="#EA580C" />
          <Circle cx="23" cy="40" r="4" fill="#F97316" />
          <Circle cx="41" cy="40" r="4" fill="#F97316" />
        </Svg>
      );
    case 'c10:fridge':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="18" y="10" width="28" height="44" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.4" />
          <Line x1="18" y1="26" x2="46" y2="26" stroke="#0369A1" strokeWidth="2" />
          <Line x1="23" y1="16" x2="23" y2="22" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="23" y1="31" x2="23" y2="41" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:freezer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="14" y="18" width="36" height="32" rx="4" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.4" />
          <Line x1="32" y1="25" x2="32" y2="43" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          <Line x1="23" y1="34" x2="41" y2="34" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:dishwasher':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="14" y="14" width="36" height="38" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Line x1="14" y1="22" x2="50" y2="22" stroke="#0369A1" strokeWidth="2" />
          <Circle cx="32" cy="36" r="9" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <Line x1="24" y1="18" x2="40" y2="18" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c10:rice_cooker':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M16 26 C16 18 48 18 48 26 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <Rect x="14" y="26" width="36" height="24" rx="6" fill="#0F766E" />
          <Circle cx="32" cy="39" r="4" fill="#FACC15" />
        </Svg>
      );
    case 'c10:mixer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M14 48 H50 V42 H24 V24 H44 V14 H14 Z" fill="#DB2777" />
          <Path d="M32 28 H46 L43 42 H35 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
        </Svg>
      );
    case 'c10:kitchen_scale':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="14" y="18" width="36" height="4" rx="2" fill="#64748B" />
          <Rect x="29" y="22" width="6" height="6" fill="#475569" />
          <Rect x="14" y="28" width="36" height="22" rx="5" fill="#047857" />
          <Rect x="22" y="34" width="20" height="10" rx="2" fill="#FFFFFF" />
          <SvgText x="32" y="42" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="800">
            250g
          </SvgText>
        </Svg>
      );
    case 'c10:apron':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M24 12 C24 18 40 18 40 12" fill="none" stroke="#EA580C" strokeWidth="3" />
          <Path d="M22 18 H42 L48 52 H16 Z" fill="#C2410C" />
          <Rect x="24" y="34" width="16" height="10" rx="2" fill="#FDBA74" />
        </Svg>
      );
    case 'c10:oven_mitt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M22 50 V24 A10 10 0 0 1 42 24 V32 L49 30 C52 34 49 39 42 40 V50 Z" fill="#DC2626" />
          <Line x1="22" y1="45" x2="42" y2="45" stroke="#FCA5A5" strokeWidth="2.5" />
        </Svg>
      );
    case 'c10:napkin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M16 14 L48 22 L44 50 L14 44 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Path d="M14 44 L32 28 L44 50" fill="none" stroke="#93C5FD" strokeWidth="2" />
        </Svg>
      );
    case 'c10:tray':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M10 30 H54 L49 44 H15 Z" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <Rect x="22" y="21" width="10" height="9" rx="2" fill="#0F766E" />
          <Circle cx="40" cy="26" r="4" fill="#E11D48" />
        </Svg>
      );
    case 'c10:pitcher':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M18 16 H42 L44 48 H18 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          <Path d="M42 22 H49 C52 22 52 38 44 38" fill="none" stroke="#0284C7" strokeWidth="3.2" />
          <Path d="M19 28 H43 L43.5 47 H19 Z" fill="#FDE047" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 11: MEALS & DISHES (50 bespoke vector graphics)
    // =========================================================================
    case 'c11:breakfast':
      return <MealPlateBadge size={size} bg="#FEF3C7" label="AM" accent="#D97706" icon="sun" />;
    case 'c11:lunch':
      return <MealPlateBadge size={size} bg="#ECFDF5" label="12P" accent="#047857" icon="noon" />;
    case 'c11:dinner':
      return <MealPlateBadge size={size} bg="#F2EDFD" label="PM" accent="#6D28D9" icon="moon" />;
    case 'c11:supper':
      return <MealPlateBadge size={size} bg="#E8F3FA" label="EVE" accent="#0369A1" icon="star" />;
    case 'c11:brunch':
      return <MealPlateBadge size={size} bg="#FCF0E9" label="10A" accent="#C2410C" icon="half" />;
    case 'c11:meal':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="34" r="15" fill="#FFFFFF" stroke="#047857" strokeWidth="2.2" />
          <Line x1="12" y1="20" x2="12" y2="46" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
          <Line x1="52" y1="20" x2="52" y2="46" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
          <Circle cx="28" cy="34" r="4.5" fill="#F59E0B" />
          <Circle cx="37" cy="32" r="4" fill="#16A34A" />
        </Svg>
      );
    case 'c11:dish':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M16 38 A16 16 0 0 1 48 38 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <Circle cx="32" cy="20" r="3" fill="#475569" />
          <Rect x="12" y="38" width="40" height="5" rx="2.5" fill="#94A3B8" />
        </Svg>
      );
    case 'c11:recipe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="14" width="36" height="36" rx="4" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
          <Line x1="20" y1="24" x2="44" y2="24" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="20" y1="32" x2="40" y2="32" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          <Line x1="20" y1="40" x2="36" y2="40" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c11:menu':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Rect x="14" y="14" width="18" height="36" rx="2" fill="#BE123C" />
          <Rect x="32" y="14" width="18" height="36" rx="2" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2" />
          <Line x1="36" y1="24" x2="46" y2="24" stroke="#94A3B8" strokeWidth="2" />
          <Line x1="36" y1="32" x2="46" y2="32" stroke="#94A3B8" strokeWidth="2" />
          <Line x1="36" y1="40" x2="44" y2="40" stroke="#94A3B8" strokeWidth="2" />
        </Svg>
      );
    case 'c11:bread':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M14 26 C14 14 50 14 50 26 L46 48 H18 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
        </Svg>
      );
    case 'c11:toast':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M15 26 C15 15 49 15 49 26 L45 48 H19 Z" fill="#D97706" stroke="#78350F" strokeWidth="3" />
          <Rect x="27" y="29" width="10" height="10" rx="2" fill="#FACC15" />
        </Svg>
      );
    case 'c11:baguette':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="10" y="25" width="44" height="14" rx="7" transform="rotate(-35 32 32)" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <Line x1="25" y1="30" x2="29" y2="36" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
          <Line x1="33" y1="24" x2="37" y2="30" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c11:roll':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Ellipse cx="32" cy="35" rx="18" ry="12" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <Path d="M24 27 Q32 31 40 27" fill="none" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c11:bagel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="32" r="18" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <Circle cx="32" cy="32" r="6" fill="#FEF3C7" />
          <Circle cx="24" cy="22" r="1.3" fill="#FEF9C3" />
          <Circle cx="40" cy="23" r="1.3" fill="#FEF9C3" />
          <Circle cx="39" cy="40" r="1.3" fill="#FEF9C3" />
        </Svg>
      );
    case 'c11:croissant':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M12 40 C16 18 48 18 52 40 C44 46 38 36 32 36 C26 36 20 46 12 40 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2.2" />
          <Line x1="25" y1="25" x2="25" y2="38" stroke="#B45309" strokeWidth="1.8" />
          <Line x1="39" y1="25" x2="39" y2="38" stroke="#B45309" strokeWidth="1.8" />
        </Svg>
      );
    case 'c11:pancake':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="43" rx="19" ry="6" fill="#D97706" />
          <Ellipse cx="32" cy="35" rx="17" ry="6" fill="#F59E0B" />
          <Ellipse cx="32" cy="27" rx="15" ry="6" fill="#FBBF24" />
          <Rect x="27" y="21" width="10" height="5" rx="1" fill="#FEF9C3" />
        </Svg>
      );
    case 'c11:waffle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Circle cx="32" cy="32" r="18" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
          <Line x1="20" y1="26" x2="44" y2="26" stroke="#B45309" strokeWidth="2" />
          <Line x1="18" y1="34" x2="46" y2="34" stroke="#B45309" strokeWidth="2" />
          <Line x1="26" y1="18" x2="26" y2="46" stroke="#B45309" strokeWidth="2" />
          <Line x1="38" y1="18" x2="38" y2="46" stroke="#B45309" strokeWidth="2" />
        </Svg>
      );
    case 'c11:cereal':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M12 30 H52 C50 45 42 50 32 50 C22 50 14 45 12 30 Z" fill="#0284C7" />
          <Circle cx="24" cy="26" r="4.5" fill="#F59E0B" />
          <Circle cx="34" cy="25" r="4.5" fill="#FBBF24" />
          <Circle cx="42" cy="27" r="4" fill="#D97706" />
        </Svg>
      );
    case 'c11:oatmeal':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M14 30 H50 C48 45 40 50 32 50 C24 50 16 45 14 30 Z" fill="#B45309" />
          <Ellipse cx="32" cy="29" rx="16" ry="5" fill="#FEF9C3" />
          <Circle cx="28" cy="28" r="2.5" fill="#E11D48" />
          <Circle cx="36" cy="28" r="2.5" fill="#1D4ED8" />
        </Svg>
      );
    case 'c11:egg':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M32 12 C21 12 17 28 17 37 A15 15 0 0 0 47 37 C47 28 43 12 32 12 Z" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.5" />
          <Path d="M25 22 A6 8 0 0 0 23 33" fill="none" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c11:fried_egg':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M16 32 C12 22 26 12 38 18 C50 18 52 34 44 44 C36 52 16 48 16 32 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <Circle cx="33" cy="32" r="8" fill="#FACC15" stroke="#EA580C" strokeWidth="1.5" />
        </Svg>
      );
    case 'c11:omelet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M12 34 C16 20 48 20 52 34 C46 44 18 44 12 34 Z" fill="#FACC15" stroke="#D97706" strokeWidth="2.2" />
          <Circle cx="26" cy="32" r="2.2" fill="#16A34A" />
          <Circle cx="37" cy="30" r="2.2" fill="#DC2626" />
        </Svg>
      );
    case 'c11:sandwich':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M12 40 L34 16 L52 40 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2.2" />
          <Line x1="15" y1="43" x2="49" y2="43" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <Line x1="15" y1="47" x2="49" y2="47" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c11:burger':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M14 28 C14 14 50 14 50 28 Z" fill="#F59E0B" />
          <Rect x="12" y="30" width="40" height="4" rx="2" fill="#16A34A" />
          <Rect x="14" y="35" width="36" height="6" rx="3" fill="#78350F" />
          <Rect x="14" y="42" width="36" height="6" rx="3" fill="#D97706" />
        </Svg>
      );
    case 'c11:hot_dog':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="25" width="40" height="16" rx="8" fill="#F59E0B" />
          <Rect x="8" y="28" width="48" height="9" rx="4.5" fill="#B91C1C" />
          <Path d="M14 32 Q22 28 28 32 Q34 36 42 32 Q48 29 50 32" fill="none" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c11:pizza':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M14 18 Q32 10 50 18 L32 52 Z" fill="#FACC15" stroke="#D97706" strokeWidth="2.2" />
          <Path d="M14 18 Q32 10 50 18" fill="none" stroke="#B45309" strokeWidth="5.5" strokeLinecap="round" />
          <Circle cx="30" cy="27" r="3.5" fill="#DC2626" />
          <Circle cx="36" cy="36" r="3" fill="#DC2626" />
        </Svg>
      );
    case 'c11:pasta':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="14" y="22" width="16" height="8" rx="3" transform="rotate(-30 22 26)" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          <Rect x="30" y="18" width="16" height="8" rx="3" transform="rotate(25 38 22)" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <Rect x="22" y="38" width="18" height="8" rx="3" transform="rotate(-10 31 42)" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        </Svg>
      );
    case 'c11:spaghetti':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M12 34 H52 C50 47 42 50 32 50 C22 50 14 47 12 34 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Path d="M16 33 Q24 22 32 30 Q40 22 48 33" fill="none" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="32" cy="28" r="5" fill="#DC2626" />
        </Svg>
      );
    case 'c11:noodles':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M12 32 H52 C50 46 42 50 32 50 C22 50 14 46 12 32 Z" fill="#DC2626" />
          <Line x1="28" y1="12" x2="28" y2="30" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="36" y1="12" x2="36" y2="30" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="22" y1="14" x2="46" y2="18" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c11:rice':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M16 30 C16 17 48 17 48 30 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <Path d="M12 30 H52 C50 46 42 50 32 50 C22 50 14 46 12 30 Z" fill="#0F766E" />
        </Svg>
      );
    case 'c11:fried_rice':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M16 31 C16 18 48 18 48 31 Z" fill="#FDE68A" />
          <Circle cx="26" cy="26" r="2" fill="#16A34A" />
          <Circle cx="36" cy="24" r="2" fill="#EA580C" />
          <Circle cx="32" cy="29" r="2" fill="#16A34A" />
          <Path d="M12 31 H52 C50 46 42 50 32 50 C22 50 14 46 12 31 Z" fill="#C2410C" />
        </Svg>
      );
    case 'c11:curry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Ellipse cx="32" cy="34" rx="20" ry="15" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <Path d="M15 34 A17 12 0 0 1 32 23 V45 A17 12 0 0 1 15 34 Z" fill="#D97706" />
          <Path d="M32 23 A17 12 0 0 1 49 34 A17 12 0 0 1 32 45 Z" fill="#F8FAFC" />
        </Svg>
      );
    case 'c11:soup':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M12 30 H52 C50 45 42 50 32 50 C22 50 14 45 12 30 Z" fill="#0F766E" />
          <Ellipse cx="32" cy="30" rx="18" ry="5" fill="#EA580C" />
          <Path d="M25 18 Q27 12 24 9" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <Path d="M37 18 Q39 12 36 9" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c11:stew':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="14" y="26" width="36" height="22" rx="6" fill="#991B1B" />
          <Ellipse cx="32" cy="26" rx="18" ry="5" fill="#B45309" />
          <Circle cx="26" cy="25" r="3" fill="#EA580C" />
          <Circle cx="36" cy="26" r="2.8" fill="#16A34A" />
        </Svg>
      );
    case 'c11:salad':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="24" cy="26" r="7" fill="#22C55E" />
          <Circle cx="38" cy="25" r="7" fill="#16A34A" />
          <Circle cx="31" cy="22" r="5" fill="#DC2626" />
          <Path d="M12 31 H52 C50 46 42 50 32 50 C22 50 14 46 12 31 Z" fill="#FFFFFF" stroke="#047857" strokeWidth="2.4" />
        </Svg>
      );
    case 'c11:taco':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M12 42 A20 20 0 0 1 52 42 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          <Circle cx="24" cy="27" r="3.5" fill="#16A34A" />
          <Circle cx="33" cy="24" r="3.5" fill="#DC2626" />
          <Circle cx="41" cy="28" r="3.5" fill="#16A34A" />
        </Svg>
      );
    case 'c11:burrito':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="23" width="36" height="18" rx="9" transform="rotate(-25 32 32)" fill="#FDE68A" stroke="#B45309" strokeWidth="2.2" />
          <Path d="M36 22 L46 38" fill="none" stroke="#D97706" strokeWidth="2" />
        </Svg>
      );
    case 'c11:sushi':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Rect x="16" y="24" width="32" height="20" rx="8" fill="#1E293B" />
          <Ellipse cx="32" cy="24" rx="16" ry="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <Circle cx="32" cy="24" r="5" fill="#F97316" />
        </Svg>
      );
    case 'c11:dumpling':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M12 40 C12 24 22 18 32 18 C42 18 52 24 52 40 C48 46 16 46 12 40 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.4" />
          <Line x1="25" y1="19" x2="27" y2="27" stroke="#D97706" strokeWidth="1.8" />
          <Line x1="32" y1="18" x2="32" y2="26" stroke="#D97706" strokeWidth="1.8" />
          <Line x1="39" y1="19" x2="37" y2="27" stroke="#D97706" strokeWidth="1.8" />
        </Svg>
      );
    case 'c11:pie':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M14 40 L48 24 L50 38 H14 Z" fill="#F97316" />
          <Rect x="14" y="38" width="36" height="9" rx="2" fill="#D97706" />
          <Path d="M14 38 L48 24" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'c11:lasagna':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="14" y="20" width="36" height="28" rx="4" fill="#F59E0B" />
          <Rect x="14" y="27" width="36" height="5" fill="#DC2626" />
          <Rect x="14" y="37" width="36" height="5" fill="#DC2626" />
          <Path d="M16 20 Q32 14 48 20" fill="none" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'c11:fries':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="21" y="13" width="5" height="20" rx="2" fill="#FACC15" />
          <Rect x="29" y="10" width="5" height="23" rx="2" fill="#FBBF24" />
          <Rect x="37" y="14" width="5" height="19" rx="2" fill="#FACC15" />
          <Path d="M18 28 H46 L42 52 H22 Z" fill="#DC2626" />
        </Svg>
      );
    case 'c11:sauce':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M14 28 L46 28 C46 42 40 46 30 46 C20 46 16 40 14 28 Z" fill="#FFFFFF" stroke="#92400E" strokeWidth="2.2" />
          <Path d="M46 28 H52 C54 28 54 38 46 38" fill="none" stroke="#92400E" strokeWidth="2.5" />
          <Ellipse cx="30" cy="28" rx="13" ry="3.5" fill="#B45309" />
        </Svg>
      );
    case 'c11:ketchup':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M29 11 H35 L33 20 H31 Z" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.8" />
          <Rect x="22" y="20" width="20" height="32" rx="6" fill="#DC2626" />
          <Rect x="25" y="29" width="14" height="12" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c11:oil':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="28" y="10" width="8" height="8" rx="2" fill="#16A34A" />
          <Path d="M26 18 H38 L44 30 V48 C44 51 20 51 20 48 V30 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        </Svg>
      );
    case 'c11:vinegar':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="28" y="10" width="8" height="8" rx="2" fill="#78350F" />
          <Path d="M27 18 H37 L44 36 V50 H20 V36 Z" fill="#B45309" />
          <Rect x="25" y="34" width="14" height="9" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c11:salt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M24 20 C24 14 40 14 40 20 Z" fill="#64748B" />
          <Rect x="22" y="20" width="20" height="30" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <SvgText x="32" y="40" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">
            S
          </SvgText>
        </Svg>
      );
    case 'c11:pepper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M24 20 C24 14 40 14 40 20 Z" fill="#94A3B8" />
          <Rect x="22" y="20" width="20" height="30" rx="4" fill="#1E293B" />
          <SvgText x="32" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            P
          </SvgText>
        </Svg>
      );
    case 'c11:sugar':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="16" y="30" width="14" height="14" rx="2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <Rect x="34" y="30" width="14" height="14" rx="2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <Rect x="25" y="16" width="14" height="14" rx="2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        </Svg>
      );
    case 'c11:jam':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Rect x="20" y="14" width="24" height="7" rx="3" fill="#B91C1C" />
          <Rect x="18" y="21" width="28" height="29" rx="6" fill="#E11D48" />
          <Rect x="22" y="29" width="20" height="12" rx="3" fill="#FFFFFF" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 12: DRINKS & SNACKS (50 bespoke vector graphics)
    // =========================================================================
    case 'c12:water':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M20 14 H44 L40 50 H24 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.4" />
          <Path d="M22 28 H42 L40 48 H24 Z" fill="#38BDF8" />
        </Svg>
      );
    case 'c12:sparkling_water':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M20 14 H44 L40 50 H24 Z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.2" />
          <Circle cx="28" cy="36" r="2.2" fill="#FFFFFF" />
          <Circle cx="36" cy="30" r="2.5" fill="#FFFFFF" />
          <Circle cx="31" cy="23" r="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c12:ice':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="16" y="24" width="20" height="20" rx="4" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
          <Rect x="28" y="16" width="20" height="20" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
        </Svg>
      );
    case 'c12:tea':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M16 24 H44 L41 44 H19 Z" fill="#0F766E" />
          <Path d="M44 27 H49 C52 27 52 38 44 38" fill="none" stroke="#0F766E" strokeWidth="3" />
          <Line x1="36" y1="24" x2="36" y2="35" stroke="#FFFFFF" strokeWidth="2" />
          <Rect x="33" y="33" width="6" height="6" rx="1" fill="#FDE047" />
        </Svg>
      );
    case 'c12:green_tea':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M16 26 H44 C43 44 37 48 30 48 C23 48 17 44 16 26 Z" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.2" />
          <Ellipse cx="38" cy="20" rx="7" ry="4" transform="rotate(-30 38 20)" fill="#16A34A" />
        </Svg>
      );
    case 'c12:iced_tea':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Line x1="38" y1="10" x2="33" y2="26" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M20 20 H44 L40 50 H24 Z" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <Rect x="25" y="25" width="7" height="7" rx="1.5" fill="#FEF3C7" />
          <Rect x="33" y="32" width="7" height="7" rx="1.5" fill="#FEF3C7" />
        </Svg>
      );
    case 'c12:coffee':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="16" y="22" width="26" height="26" rx="5" fill="#78350F" />
          <Path d="M42 27 H48 C51 27 51 39 48 39 H42" fill="none" stroke="#78350F" strokeWidth="3.5" />
          <Path d="M24 16 Q26 11 23 9" fill="none" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
          <Path d="M33 16 Q35 11 32 9" fill="none" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c12:espresso':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F5F5F4" />
          <Path d="M22 28 H40 L38 42 H24 Z" fill="#1E293B" />
          <Path d="M40 31 H44 C46 31 46 38 44 38 H39" fill="none" stroke="#1E293B" strokeWidth="2.8" />
          <Ellipse cx="31" cy="45" rx="15" ry="3.5" fill="#78716C" />
        </Svg>
      );
    case 'c12:latte':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M20 20 H44 L40 50 H24 Z" fill="#B45309" />
          <Path d="M20 20 H44 L43 29 H21 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <Circle cx="32" cy="18" r="5" fill="#FFFFFF" />
        </Svg>
      );
    case 'c12:hot_chocolate':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="16" y="24" width="28" height="24" rx="5" fill="#991B1B" />
          <Circle cx="26" cy="22" r="4" fill="#FFFFFF" />
          <Circle cx="34" cy="22" r="4" fill="#FFFFFF" />
          <Path d="M44 29 H49 C52 29 52 40 49 40 H44" fill="none" stroke="#991B1B" strokeWidth="3.2" />
        </Svg>
      );
    case 'c12:juice':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M36 10 L32 20" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <Rect x="20" y="20" width="24" height="32" rx="4" fill="#EA580C" />
          <Circle cx="32" cy="36" r="7" fill="#FACC15" />
        </Svg>
      );
    case 'c12:orange_juice':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M20 18 H44 L40 50 H24 Z" fill="#F97316" stroke="#EA580C" strokeWidth="2" />
          <Circle cx="44" cy="18" r="6" fill="#FACC15" stroke="#EA580C" strokeWidth="2" />
        </Svg>
      );
    case 'c12:lemonade':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Line x1="38" y1="10" x2="34" y2="24" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
          <Path d="M20 20 H44 L40 50 H24 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <Circle cx="32" cy="34" r="5" fill="#FEF9C3" />
        </Svg>
      );
    case 'c12:smoothie':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Line x1="34" y1="10" x2="32" y2="24" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
          <Path d="M20 22 H44 L39 50 H25 Z" fill="#EC4899" />
          <Path d="M18 22 C18 15 46 15 46 22 Z" fill="#F472B6" />
        </Svg>
      );
    case 'c12:milkshake':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Path d="M22 26 H42 L38 50 H26 Z" fill="#FB7185" />
          <Circle cx="32" cy="21" r="9" fill="#FFFFFF" />
          <Circle cx="32" cy="12" r="3.5" fill="#DC2626" />
        </Svg>
      );
    case 'c12:soda':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Line x1="36" y1="10" x2="33" y2="21" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
          <Rect x="18" y="21" width="28" height="4" rx="2" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
          <Path d="M20 25 H44 L40 50 H24 Z" fill="#DC2626" />
          <Line x1="22" y1="36" x2="42" y2="36" stroke="#FFFFFF" strokeWidth="3" />
        </Svg>
      );
    case 'c12:cola':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="27" y="10" width="10" height="5" rx="1.5" fill="#DC2626" />
          <Path d="M27 15 H37 L42 30 V50 H22 V30 Z" fill="#451A03" />
          <Rect x="22" y="32" width="20" height="9" fill="#DC2626" />
        </Svg>
      );
    case 'c12:drink':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Line x1="38" y1="12" x2="34" y2="22" stroke="#6D28D9" strokeWidth="3" strokeLinecap="round" />
          <Path d="M18 22 H46 L32 39 Z" fill="#8B5CF6" />
          <Line x1="32" y1="39" x2="32" y2="50" stroke="#6D28D9" strokeWidth="3" />
          <Line x1="23" y1="50" x2="41" y2="50" stroke="#6D28D9" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c12:straw':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M46 14 L32 22 L32 52" fill="none" stroke="#E11D48" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="32" y1="28" x2="32" y2="33" stroke="#FFFFFF" strokeWidth="5.5" />
          <Line x1="32" y1="40" x2="32" y2="45" stroke="#FFFFFF" strokeWidth="5.5" />
        </Svg>
      );
    case 'c12:bottle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="27" y="10" width="10" height="5" rx="2" fill="#0369A1" />
          <Path d="M27 15 H37 L42 26 V50 H22 V26 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <Rect x="22" y="33" width="20" height="8" fill="#FFFFFF" />
        </Svg>
      );
    case 'c12:can':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="20" y="14" width="24" height="36" rx="5" fill="#0284C7" stroke="#1E293B" strokeWidth="2" />
          <Ellipse cx="32" cy="14" rx="12" ry="3" fill="#CBD5E1" />
          <Rect x="20" y="26" width="24" height="10" fill="#FFFFFF" />
        </Svg>
      );
    case 'c12:thermos':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="23" y="11" width="18" height="8" rx="3" fill="#475569" />
          <Rect x="20" y="20" width="24" height="32" rx="4" fill="#0F766E" />
          <Rect x="44" y="24" width="5" height="18" rx="2" fill="#1E293B" />
        </Svg>
      );
    case 'c12:teabag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 24 L27 18 H37 L42 24 V46 H22 Z" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <Line x1="32" y1="18" x2="46" y2="14" stroke="#475569" strokeWidth="2" />
          <Rect x="44" y="12" width="8" height="9" rx="1.5" fill="#16A34A" />
        </Svg>
      );
    case 'c12:snack':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M18 14 H46 L42 50 H22 Z" fill="#7C3AED" />
          <Circle cx="32" cy="32" r="7" fill="#FACC15" />
        </Svg>
      );
    case 'c12:cake':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M14 34 L48 20 V46 H14 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <Line x1="14" y1="40" x2="48" y2="40" stroke="#F43F5E" strokeWidth="3.5" />
          <Circle cx="38" cy="21" r="4" fill="#DC2626" />
        </Svg>
      );
    case 'c12:cupcake':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Path d="M18 33 H46 L42 50 H22 Z" fill="#0284C7" />
          <Path d="M16 33 C16 20 48 20 48 33 Z" fill="#F472B6" />
          <Circle cx="32" cy="18" r="3.5" fill="#DC2626" />
        </Svg>
      );
    case 'c12:cheesecake':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M14 34 L48 22 V44 H14 Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
          <Rect x="14" y="42" width="34" height="5" rx="1" fill="#B45309" />
          <Circle cx="34" cy="25" r="4" fill="#E11D48" />
        </Svg>
      );
    case 'c12:cookie':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="32" r="18" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <Circle cx="26" cy="25" r="2.8" fill="#451A03" />
          <Circle cx="37" cy="24" r="2.5" fill="#451A03" />
          <Circle cx="24" cy="36" r="2.5" fill="#451A03" />
          <Circle cx="34" cy="38" r="3" fill="#451A03" />
          <Circle cx="41" cy="34" r="2.2" fill="#451A03" />
        </Svg>
      );
    case 'c12:cracker':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="16" y="16" width="32" height="32" rx="4" fill="#FBBF24" stroke="#B45309" strokeWidth="2.2" />
          <Circle cx="25" cy="25" r="1.8" fill="#92400E" />
          <Circle cx="39" cy="25" r="1.8" fill="#92400E" />
          <Circle cx="25" cy="39" r="1.8" fill="#92400E" />
          <Circle cx="39" cy="39" r="1.8" fill="#92400E" />
          <Circle cx="32" cy="32" r="1.8" fill="#92400E" />
        </Svg>
      );
    case 'c12:donut':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="32" cy="32" r="18" fill="#F59E0B" />
          <Circle cx="32" cy="30" r="16" fill="#EC4899" />
          <Circle cx="32" cy="32" r="6" fill="#FDF2F8" />
          <Line x1="22" y1="22" x2="26" y2="24" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <Line x1="39" y1="23" x2="43" y2="21" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c12:muffin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M18 32 H46 L42 50 H22 Z" fill="#F59E0B" />
          <Path d="M15 32 C15 16 49 16 49 32 Z" fill="#B45309" />
          <Circle cx="26" cy="24" r="2.5" fill="#1D4ED8" />
          <Circle cx="36" cy="23" r="2.5" fill="#1D4ED8" />
          <Circle cx="31" cy="28" r="2.2" fill="#1D4ED8" />
        </Svg>
      );
    case 'c12:brownie':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="16" y="24" width="32" height="22" rx="3" fill="#451A03" />
          <Path d="M16 24 L24 16 H48 L48 24 Z" fill="#78350F" />
          <Circle cx="32" cy="20" r="2" fill="#D97706" />
        </Svg>
      );
    case 'c12:pudding':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M16 44 L22 22 H42 L48 44 Z" fill="#FACC15" />
          <Path d="M21 22 H43 L44 28 C38 25 26 25 20 28 Z" fill="#78350F" />
          <Ellipse cx="32" cy="46" rx="20" ry="4" fill="#CBD5E1" />
        </Svg>
      );
    case 'c12:custard':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M14 30 H50 C48 44 40 48 32 48 C24 48 16 44 14 30 Z" fill="#E11D48" />
          <Ellipse cx="32" cy="30" rx="16" ry="5" fill="#FDE047" />
        </Svg>
      );
    case 'c12:ice_cream':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M22 30 H42 L32 54 Z" fill="#F59E0B" />
          <Circle cx="32" cy="24" r="11" fill="#F472B6" />
          <Circle cx="26" cy="20" r="3" fill="#FFFFFF" opacity={0.6} />
        </Svg>
      );
    case 'c12:popsicle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Rect x="29" y="38" width="6" height="14" rx="3" fill="#D97706" />
          <Rect x="21" y="12" width="22" height="28" rx="11" fill="#E11D48" />
          <Line x1="28" y1="18" x2="28" y2="33" stroke="#FDA4AF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c12:chocolate':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="16" y="12" width="32" height="40" rx="4" fill="#451A03" />
          <Rect x="20" y="16" width="10" height="8" rx="1.5" fill="#78350F" />
          <Rect x="34" y="16" width="10" height="8" rx="1.5" fill="#78350F" />
          <Rect x="20" y="28" width="10" height="8" rx="1.5" fill="#78350F" />
          <Rect x="34" y="28" width="10" height="8" rx="1.5" fill="#78350F" />
          <Rect x="15" y="38" width="34" height="14" rx="2" fill="#DC2626" />
        </Svg>
      );
    case 'c12:candy':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M12 24 L21 32 L12 40 Z" fill="#6D28D9" />
          <Path d="M52 24 L43 32 L52 40 Z" fill="#6D28D9" />
          <Circle cx="32" cy="32" r="12" fill="#8B5CF6" />
          <Path d="M25 27 Q32 37 39 27" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c12:lollipop':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Line x1="32" y1="36" x2="32" y2="54" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          <Circle cx="32" cy="24" r="13" fill="#EC4899" />
          <Circle cx="32" cy="24" r="8" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <Circle cx="32" cy="24" r="3" fill="#FDE047" />
        </Svg>
      );
    case 'c12:jelly':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M18 46 L22 24 H42 L46 46 Z" fill="#F43F5E" />
          <Ellipse cx="32" cy="24" rx="10" ry="3.5" fill="#FB7185" />
          <Ellipse cx="32" cy="48" rx="19" ry="4" fill="#CBD5E1" />
        </Svg>
      );
    case 'c12:gum':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="32" cy="30" r="15" fill="#F472B6" stroke="#DB2777" strokeWidth="2" />
          <Circle cx="26" cy="24" r="3.5" fill="#FFFFFF" opacity={0.7} />
        </Svg>
      );
    case 'c12:mint':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Ellipse cx="26" cy="34" rx="12" ry="7" transform="rotate(-30 26 34)" fill="#16A34A" />
          <Ellipse cx="38" cy="34" rx="12" ry="7" transform="rotate(30 38 34)" fill="#22C55E" />
          <Line x1="32" y1="36" x2="32" y2="50" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c12:popcorn':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Circle cx="24" cy="22" r="5" fill="#FEF08A" />
          <Circle cx="32" cy="18" r="6" fill="#FFFFFF" />
          <Circle cx="40" cy="22" r="5" fill="#FEF08A" />
          <Path d="M18 24 H46 L42 50 H22 Z" fill="#DC2626" />
          <Line x1="27" y1="24" x2="28" y2="50" stroke="#FFFFFF" strokeWidth="4" />
          <Line x1="37" y1="24" x2="36" y2="50" stroke="#FFFFFF" strokeWidth="4" />
        </Svg>
      );
    case 'c12:chips':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="18" y="14" width="28" height="36" rx="4" fill="#0284C7" />
          <Circle cx="32" cy="32" r="8" fill="#FACC15" />
        </Svg>
      );
    case 'c12:pretzel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M22 46 C12 36 16 18 28 22 C35 24 30 38 32 42 C34 38 29 24 36 22 C48 18 52 36 42 46 C36 42 28 42 22 46 Z" fill="none" stroke="#B45309" strokeWidth="5.5" strokeLinejoin="round" />
        </Svg>
      );
    case 'c12:granola_bar':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="14" y="23" width="36" height="18" rx="4" transform="rotate(-15 32 32)" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          <Circle cx="26" cy="32" r="2" fill="#FEF3C7" />
          <Circle cx="34" cy="29" r="2" fill="#78350F" />
          <Circle cx="39" cy="33" r="2" fill="#FEF3C7" />
        </Svg>
      );
    case 'c12:marshmallow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="18" y="18" width="28" height="28" rx="7" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.2" />
          <Ellipse cx="32" cy="21" rx="12" ry="3" fill="#E2E8F0" />
        </Svg>
      );
    case 'c12:honey':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="22" y="16" width="20" height="6" rx="2" fill="#78350F" />
          <Rect x="18" y="22" width="28" height="28" rx="8" fill="#F59E0B" />
          <Rect x="22" y="30" width="20" height="11" rx="2" fill="#FEF3C7" />
        </Svg>
      );
    case 'c12:dessert':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M18 32 H46 L39 46 H25 Z" fill="#F43F5E" />
          <Ellipse cx="32" cy="26" rx="14" ry="7" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
          <Circle cx="32" cy="18" r="4" fill="#DC2626" />
        </Svg>
      );
    case 'c12:picnic':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 26 A10 10 0 0 1 42 26" fill="none" stroke="#92400E" strokeWidth="3.5" />
          <Path d="M14 26 H50 L46 48 H18 Z" fill="#D97706" />
          <Rect x="14" y="26" width="36" height="5" rx="2" fill="#B45309" />
          <Rect x="18" y="48" width="28" height="5" rx="2" fill="#DC2626" />
        </Svg>
      );
    default:
      return <MealPlateBadge size={size} bg="#FEF3C7" label="AM" accent="#D97706" icon="sun" />;
  }
};
