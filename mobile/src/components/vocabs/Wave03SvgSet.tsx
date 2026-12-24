import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

interface Wave03WordSvgProps {
  svgKey: string;
  size?: number;
}

/** Room cutaway helper highlighting a target room or architectural plane cleanly. */
const HouseZoneTile: React.FC<{
  size: number;
  bg: string;
  zone:
    | 'house'
    | 'home'
    | 'roof'
    | 'wall'
    | 'floor'
    | 'ceiling'
    | 'corner'
    | 'room'
    | 'attic'
    | 'basement';
}> = ({ size, bg, zone }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    {zone === 'house' || zone === 'home' ? (
      <>
        <Path d="M10 30 L32 12 L54 30 Z" fill={zone === 'home' ? '#EA580C' : '#4D7C0F'} />
        <Rect x="16" y="30" width="32" height="22" rx="2" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
        <Rect x="27" y="38" width="10" height="14" rx="1.5" fill={zone === 'home' ? '#0F766E' : '#854D0E'} />
        {zone === 'home' ? (
          <Path d="M32 31 s-5-3-5-6 a2.5 2.5 0 0 1 5-1.5 A2.5 2.5 0 0 1 37 25 c0 3-5 6-5 6Z" fill="#E11D48" />
        ) : (
          <Rect x="19" y="34" width="6" height="6" rx="1" fill="#93C5FD" />
        )}
      </>
    ) : zone === 'roof' ? (
      <>
        <Rect x="16" y="34" width="32" height="18" fill="#E2E8F0" />
        <Path d="M8 34 L32 13 L56 34 Z" fill="#C2410C" stroke="#7C2D12" strokeWidth="1.8" />
      </>
    ) : zone === 'attic' ? (
      <>
        <Rect x="16" y="34" width="32" height="18" fill="#E2E8F0" />
        <Path d="M10 34 L32 13 L54 34 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.4" />
        <Circle cx="32" cy="26" r="4.5" fill="#F59E0B" />
      </>
    ) : zone === 'basement' ? (
      <>
        <Path d="M14 26 L32 13 L50 26 Z" fill="#CBD5E1" />
        <Rect x="16" y="26" width="32" height="13" fill="#E2E8F0" />
        <Line x1="8" y1="39" x2="56" y2="39" stroke="#4D7C0F" strokeWidth="3" />
        <Rect x="16" y="39" width="32" height="14" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
        <Rect x="22" y="43" width="8" height="4" fill="#FACC15" />
      </>
    ) : zone === 'wall' ? (
      <>
        <Rect x="12" y="16" width="40" height="32" rx="3" fill="#B45309" />
        <Line x1="12" y1="24" x2="52" y2="24" stroke="#FEF3C7" strokeWidth="1.8" />
        <Line x1="12" y1="32" x2="52" y2="32" stroke="#FEF3C7" strokeWidth="1.8" />
        <Line x1="12" y1="40" x2="52" y2="40" stroke="#FEF3C7" strokeWidth="1.8" />
        <Line x1="25" y1="16" x2="25" y2="24" stroke="#FEF3C7" strokeWidth="1.6" />
        <Line x1="39" y1="24" x2="39" y2="32" stroke="#FEF3C7" strokeWidth="1.6" />
        <Line x1="25" y1="32" x2="25" y2="40" stroke="#FEF3C7" strokeWidth="1.6" />
      </>
    ) : zone === 'floor' ? (
      <>
        <Path d="M8 50 L18 32 H46 L56 50 Z" fill="#D97706" stroke="#92400E" strokeWidth="1.8" />
        <Line x1="15" y1="40" x2="49" y2="40" stroke="#92400E" strokeWidth="1.5" />
        <Line x1="26" y1="32" x2="22" y2="50" stroke="#92400E" strokeWidth="1.5" />
        <Line x1="38" y1="32" x2="42" y2="50" stroke="#92400E" strokeWidth="1.5" />
      </>
    ) : zone === 'ceiling' ? (
      <>
        <Path d="M10 14 H54 L46 28 H18 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.8" />
        <Line x1="32" y1="22" x2="32" y2="34" stroke="#334155" strokeWidth="2.2" />
        <Circle cx="32" cy="36" r="4" fill="#F59E0B" />
      </>
    ) : zone === 'corner' ? (
      <>
        <Path d="M14 14 L32 20 V50 L14 44 Z" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
        <Path d="M32 20 L50 14 V44 L32 50 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
        <Line x1="32" y1="20" x2="32" y2="50" stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
      </>
    ) : (
      <>
        <Path d="M14 18 L32 12 L50 18 V44 L32 52 L14 44 Z" fill="#FFFFFF" stroke="#4D7C0F" strokeWidth="2" />
        <Line x1="32" y1="12" x2="32" y2="34" stroke="#CBD5E1" strokeWidth="1.5" />
        <Line x1="14" y1="44" x2="32" y2="34" stroke="#CBD5E1" strokeWidth="1.5" />
        <Line x1="50" y1="44" x2="32" y2="34" stroke="#CBD5E1" strokeWidth="1.5" />
        <Rect x="22" y="34" width="12" height="8" rx="2" fill="#84CC16" />
      </>
    )}
  </Svg>
);

export const Wave03WordSvg: React.FC<Wave03WordSvgProps> = ({
  svgKey,
  size = 56,
}) => {
  switch (svgKey) {
    // =========================================================================
    // CATEGORY 07: HOUSE & ROOMS (50 bespoke vector graphics)
    // =========================================================================
    case 'c7:house':
      return <HouseZoneTile size={size} bg="#EFF6E3" zone="house" />;
    case 'c7:home':
      return <HouseZoneTile size={size} bg="#FFF7ED" zone="home" />;
    case 'c7:apartment':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="10" width="32" height="44" rx="3" fill="#0369A1" />
          <Rect x="21" y="16" width="8" height="7" rx="1" fill="#BAE6FD" />
          <Rect x="35" y="16" width="8" height="7" rx="1" fill="#FDE047" />
          <Rect x="21" y="28" width="8" height="7" rx="1" fill="#FDE047" />
          <Rect x="35" y="28" width="8" height="7" rx="1" fill="#BAE6FD" />
          <Rect x="27" y="42" width="10" height="12" rx="1" fill="#E0F2FE" />
        </Svg>
      );
    case 'c7:roof':
      return <HouseZoneTile size={size} bg="#FCF0E9" zone="roof" />;
    case 'c7:chimney':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M12 48 L32 30 L52 48 Z" fill="#64748B" />
          <Rect x="34" y="22" width="12" height="20" rx="1.5" fill="#B91C1C" />
          <Rect x="32" y="20" width="16" height="4" rx="1" fill="#7F1D1D" />
          <Circle cx="40" cy="14" r="3.5" fill="#CBD5E1" />
          <Circle cx="45" cy="9" r="4" fill="#E2E8F0" />
        </Svg>
      );
    case 'c7:wall':
      return <HouseZoneTile size={size} bg="#FEF3C7" zone="wall" />;
    case 'c7:floor':
      return <HouseZoneTile size={size} bg="#FEF3C7" zone="floor" />;
    case 'c7:ceiling':
      return <HouseZoneTile size={size} bg="#FEFCE8" zone="ceiling" />;
    case 'c7:corner':
      return <HouseZoneTile size={size} bg="#FFF1F2" zone="corner" />;
    case 'c7:door':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="19" y="10" width="26" height="44" rx="3" fill="#92400E" />
          <Rect x="23" y="15" width="18" height="14" rx="2" fill="#B45309" />
          <Rect x="23" y="33" width="18" height="14" rx="2" fill="#B45309" />
          <Circle cx="40" cy="31" r="2.5" fill="#FACC15" />
        </Svg>
      );
    case 'c7:doorbell':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="21" y="12" width="22" height="40" rx="6" fill="#1E293B" />
          <Circle cx="32" cy="28" r="7" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
          <Path d="M12 24 Q9 28 12 32" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M52 24 Q55 28 52 32" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c7:porch':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Path d="M12 24 L32 13 L52 24 Z" fill="#4D7C0F" />
          <Line x1="18" y1="24" x2="18" y2="42" stroke="#78350F" strokeWidth="3" />
          <Line x1="46" y1="24" x2="46" y2="42" stroke="#78350F" strokeWidth="3" />
          <Rect x="12" y="42" width="40" height="5" rx="1" fill="#94A3B8" />
          <Rect x="16" y="47" width="32" height="5" rx="1" fill="#64748B" />
        </Svg>
      );
    case 'c7:balcony':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="18" y="12" width="28" height="24" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <Rect x="10" y="34" width="44" height="16" rx="2" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
          <Line x1="19" y1="34" x2="19" y2="50" stroke="#1E293B" strokeWidth="2" />
          <Line x1="28" y1="34" x2="28" y2="50" stroke="#1E293B" strokeWidth="2" />
          <Line x1="36" y1="34" x2="36" y2="50" stroke="#1E293B" strokeWidth="2" />
          <Line x1="45" y1="34" x2="45" y2="50" stroke="#1E293B" strokeWidth="2" />
        </Svg>
      );
    case 'c7:patio':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M10 48 L18 36 H46 L54 48 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <Path d="M18 22 Q32 10 46 22 Z" fill="#EA580C" />
          <Line x1="32" y1="16" x2="32" y2="42" stroke="#1E293B" strokeWidth="2.2" />
          <Rect x="22" y="33" width="20" height="3" rx="1" fill="#78350F" />
        </Svg>
      );
    case 'c7:yard':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="8" y="36" width="48" height="18" rx="6" fill="#22C55E" />
          <Circle cx="44" cy="22" r="9" fill="#15803D" />
          <Rect x="42" y="30" width="4" height="10" fill="#78350F" />
          <Path d="M14 28 L24 20 L34 28 V38 H14 Z" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
        </Svg>
      );
    case 'c7:fence':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="8" y="26" width="48" height="5" fill="#CBD5E1" />
          <Rect x="8" y="40" width="48" height="5" fill="#CBD5E1" />
          <Path d="M13 50 V21 L17 15 L21 21 V50 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
          <Path d="M28 50 V21 L32 15 L36 21 V50 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
          <Path d="M43 50 V21 L47 15 L51 21 V50 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
        </Svg>
      );
    case 'c7:gate':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="10" y="18" width="8" height="32" rx="1.5" fill="#B45309" />
          <Rect x="46" y="18" width="8" height="32" rx="1.5" fill="#B45309" />
          <Rect x="18" y="24" width="28" height="22" fill="none" stroke="#1E293B" strokeWidth="2.5" />
          <Line x1="25" y1="24" x2="25" y2="46" stroke="#1E293B" strokeWidth="2" />
          <Line x1="32" y1="20" x2="32" y2="46" stroke="#1E293B" strokeWidth="2.5" />
          <Line x1="39" y1="24" x2="39" y2="46" stroke="#1E293B" strokeWidth="2" />
        </Svg>
      );
    case 'c7:driveway':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M12 54 L24 28 H40 L52 54 Z" fill="#64748B" />
          <Line x1="32" y1="32" x2="32" y2="50" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="4 4" />
          <Rect x="20" y="12" width="24" height="16" rx="2" fill="#FFFFFF" stroke="#334155" strokeWidth="1.6" />
          <Rect x="25" y="18" width="14" height="10" fill="#CBD5E1" />
        </Svg>
      );
    case 'c7:garage':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M10 26 L32 13 L54 26 V52 H10 Z" fill="#334155" />
          <Rect x="16" y="28" width="32" height="24" fill="#E2E8F0" />
          <Line x1="16" y1="34" x2="48" y2="34" stroke="#94A3B8" strokeWidth="1.8" />
          <Line x1="16" y1="40" x2="48" y2="40" stroke="#94A3B8" strokeWidth="1.8" />
          <Line x1="16" y1="46" x2="48" y2="46" stroke="#94A3B8" strokeWidth="1.8" />
        </Svg>
      );
    case 'c7:window':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="14" y="14" width="36" height="36" rx="3" fill="#FFFFFF" stroke="#0369A1" strokeWidth="3" />
          <Rect x="18" y="18" width="12" height="12" fill="#7DD3FC" />
          <Rect x="34" y="18" width="12" height="12" fill="#7DD3FC" />
          <Rect x="18" y="34" width="12" height="12" fill="#38BDF8" />
          <Rect x="34" y="34" width="12" height="12" fill="#38BDF8" />
        </Svg>
      );
    case 'c7:curtain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Line x1="10" y1="15" x2="54" y2="15" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <Rect x="18" y="18" width="28" height="32" fill="#BAE6FD" />
          <Path d="M13 15 H27 L24 34 L27 50 H13 Z" fill="#DB2777" />
          <Path d="M51 15 H37 L40 34 L37 50 H51 Z" fill="#BE185D" />
        </Svg>
      );
    case 'c7:blinds':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="14" y="14" width="36" height="34" rx="2" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <Rect x="14" y="16" width="36" height="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1" />
          <Rect x="14" y="23" width="36" height="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1" />
          <Rect x="14" y="30" width="36" height="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1" />
          <Line x1="46" y1="16" x2="46" y2="44" stroke="#0369A1" strokeWidth="1.8" />
          <Circle cx="46" cy="45" r="2.2" fill="#0369A1" />
        </Svg>
      );
    case 'c7:window_sill':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="16" y="12" width="32" height="32" rx="2" fill="#BAE6FD" stroke="#64748B" strokeWidth="2" />
          <Rect x="10" y="42" width="44" height="7" rx="2" fill="#D97706" />
          <Path d="M27 32 H37 L35 42 H29 Z" fill="#C2410C" />
          <Circle cx="32" cy="28" r="5" fill="#16A34A" />
        </Svg>
      );
    case 'c7:room':
      return <HouseZoneTile size={size} bg="#EFF6E3" zone="room" />;
    case 'c7:hallway':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M10 10 L24 22 V42 L10 54 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <Path d="M54 10 L40 22 V42 L54 54 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <Rect x="24" y="22" width="16" height="20" fill="#FDE68A" stroke="#64748B" strokeWidth="1.5" />
          <Path d="M10 54 L24 42 H40 L54 54 Z" fill="#94A3B8" />
        </Svg>
      );
    case 'c7:stairs':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Path d="M12 50 H22 V41 H32 V32 H42 V23 H52 V50 Z" fill="#4D7C0F" />
          <Line x1="14" y1="38" x2="46" y2="14" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c7:step':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M10 48 H32 V34 H54 V48 Z" fill="#D97706" />
          <Path d="M26 28 V16 M21 21 L26 16 L31 21" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c7:handrail':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Line x1="12" y1="42" x2="52" y2="18" stroke="#92400E" strokeWidth="5.5" strokeLinecap="round" />
          <Line x1="20" y1="37" x2="20" y2="50" stroke="#475569" strokeWidth="3" />
          <Line x1="44" y1="23" x2="44" y2="50" stroke="#475569" strokeWidth="3" />
        </Svg>
      );
    case 'c7:elevator':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="16" width="32" height="36" rx="3" fill="#475569" />
          <Rect x="19" y="20" width="12" height="32" fill="#CBD5E1" />
          <Rect x="33" y="20" width="12" height="32" fill="#94A3B8" />
          <Path d="M28 13 L31 9 L34 13 Z" fill="#16A34A" />
          <Path d="M36 9 L39 13 L42 9 Z" fill="#DC2626" />
        </Svg>
      );
    case 'c7:living_room':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="30" width="40" height="14" rx="4" fill="#D97706" />
          <Rect x="16" y="24" width="32" height="8" rx="3" fill="#F59E0B" />
          <Line x1="32" y1="10" x2="32" y2="18" stroke="#1E293B" strokeWidth="2" />
          <Circle cx="32" cy="19" r="4" fill="#FDE047" />
          <Rect x="22" y="46" width="20" height="5" rx="2" fill="#0F766E" />
        </Svg>
      );
    case 'c7:kitchen':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="12" y="32" width="40" height="20" rx="2" fill="#EA580C" />
          <Rect x="16" y="36" width="14" height="12" rx="2" fill="#1E293B" />
          <Circle cx="41" cy="27" r="4" fill="#64748B" />
          <Rect x="16" y="14" width="32" height="10" rx="2" fill="#FDBA74" />
        </Svg>
      );
    case 'c7:dining_room':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="18" y="30" width="28" height="5" rx="2" fill="#78350F" />
          <Line x1="23" y1="35" x2="23" y2="48" stroke="#78350F" strokeWidth="3" />
          <Line x1="41" y1="35" x2="41" y2="48" stroke="#78350F" strokeWidth="3" />
          <Line x1="14" y1="26" x2="14" y2="48" stroke="#0F766E" strokeWidth="3" />
          <Line x1="50" y1="26" x2="50" y2="48" stroke="#0F766E" strokeWidth="3" />
        </Svg>
      );
    case 'c7:bedroom':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="12" y="24" width="4" height="24" rx="2" fill="#475569" />
          <Rect x="16" y="32" width="36" height="12" rx="3" fill="#0284C7" />
          <Rect x="17" y="26" width="10" height="6" rx="2" fill="#FFFFFF" />
          <Line x1="48" y1="38" x2="48" y2="48" stroke="#475569" strokeWidth="3" />
        </Svg>
      );
    case 'c7:bathroom':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M12 32 H52 V38 C52 46 44 48 32 48 C20 48 12 46 12 38 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          <Circle cx="24" cy="24" r="4" fill="#BAE6FD" />
          <Circle cx="34" cy="20" r="3" fill="#BAE6FD" />
          <Circle cx="42" cy="25" r="3.5" fill="#BAE6FD" />
        </Svg>
      );
    case 'c7:restroom':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="14" y="14" width="36" height="36" rx="6" fill="#0369A1" />
          <SvgText x="32" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
            WC
          </SvgText>
        </Svg>
      );
    case 'c7:study':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="12" y="32" width="40" height="4" rx="1.5" fill="#6D28D9" />
          <Line x1="16" y1="36" x2="16" y2="50" stroke="#4C1D95" strokeWidth="3" />
          <Line x1="48" y1="36" x2="48" y2="50" stroke="#4C1D95" strokeWidth="3" />
          <Rect x="22" y="20" width="20" height="12" rx="2" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2" />
        </Svg>
      );
    case 'c7:nursery':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Line x1="32" y1="10" x2="32" y2="18" stroke="#64748B" strokeWidth="1.5" />
          <Circle cx="24" cy="21" r="3" fill="#FACC15" />
          <Circle cx="32" cy="23" r="3" fill="#EC4899" />
          <Circle cx="40" cy="21" r="3" fill="#38BDF8" />
          <Rect x="14" y="32" width="36" height="16" rx="3" fill="#FFFFFF" stroke="#DB2777" strokeWidth="2" />
          <Line x1="22" y1="32" x2="22" y2="48" stroke="#DB2777" strokeWidth="2" />
          <Line x1="32" y1="32" x2="32" y2="48" stroke="#DB2777" strokeWidth="2" />
          <Line x1="42" y1="32" x2="42" y2="48" stroke="#DB2777" strokeWidth="2" />
        </Svg>
      );
    case 'c7:attic':
      return <HouseZoneTile size={size} bg="#FEF3C7" zone="attic" />;
    case 'c7:basement':
      return <HouseZoneTile size={size} bg="#F1F5F9" zone="basement" />;
    case 'c7:laundry_room':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="16" y="14" width="32" height="36" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          <Circle cx="32" cy="35" r="9" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
          <Rect x="20" y="18" width="10" height="4" rx="1" fill="#94A3B8" />
          <Circle cx="41" cy="20" r="2" fill="#0284C7" />
        </Svg>
      );
    case 'c7:closet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="12" width="36" height="40" rx="2" fill="#92400E" />
          <Rect x="18" y="16" width="28" height="32" fill="#FDE68A" />
          <Line x1="18" y1="22" x2="46" y2="22" stroke="#475569" strokeWidth="2" />
          <Path d="M22 25 H30 V39 H22 Z" fill="#0284C7" />
          <Path d="M33 25 H41 V37 H33 Z" fill="#E11D48" />
        </Svg>
      );
    case 'c7:pantry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="16" y="12" width="32" height="40" rx="3" fill="#B45309" />
          <Line x1="18" y1="25" x2="46" y2="25" stroke="#FEF3C7" strokeWidth="2" />
          <Line x1="18" y1="38" x2="46" y2="38" stroke="#FEF3C7" strokeWidth="2" />
          <Rect x="22" y="16" width="7" height="8" rx="1.5" fill="#16A34A" />
          <Rect x="34" y="17" width="8" height="7" rx="1.5" fill="#F59E0B" />
          <Rect x="24" y="29" width="10" height="8" rx="1.5" fill="#E11D48" />
        </Svg>
      );
    case 'c7:mailbox':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="30" y="34" width="5" height="20" fill="#78350F" />
          <Path d="M16 34 V24 A10 10 0 0 1 26 14 H42 A8 8 0 0 1 50 22 V34 Z" fill="#0369A1" />
          <Line x1="38" y1="22" x2="38" y2="10" stroke="#DC2626" strokeWidth="2.5" />
          <Rect x="38" y="10" width="7" height="5" fill="#DC2626" />
        </Svg>
      );
    case 'c7:gutter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M10 18 H46 L38 28 H10 Z" fill="#94A3B8" />
          <Rect x="10" y="27" width="38" height="6" rx="2" fill="#334155" />
          <Rect x="41" y="33" width="6" height="18" fill="#475569" />
          <Path d="M44 52 C44 52 40 56 40 58 A4 4 0 0 0 48 58 C48 56 44 52 44 52 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c7:skylight':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M14 14 H50 L44 30 H20 Z" fill="#7DD3FC" stroke="#0369A1" strokeWidth="2.5" />
          <Path d="M24 30 L16 52 H48 L40 30 Z" fill="#FDE047" opacity={0.55} />
        </Svg>
      );
    case 'c7:fireplace':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="12" y="16" width="40" height="6" rx="2" fill="#78350F" />
          <Rect x="15" y="22" width="34" height="30" fill="#B91C1C" />
          <Path d="M23 52 V35 A9 9 0 0 1 41 35 V52 Z" fill="#1E293B" />
          <Path d="M32 32 C26 39 27 48 32 49 C37 48 38 39 32 32 Z" fill="#F97316" />
          <Circle cx="32" cy="44" r="3.5" fill="#FACC15" />
        </Svg>
      );
    case 'c7:radiator':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="14" y="26" width="7" height="24" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
          <Rect x="24" y="26" width="7" height="24" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
          <Rect x="34" y="26" width="7" height="24" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
          <Rect x="44" y="26" width="7" height="24" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
          <Path d="M22 20 Q24 14 20 10" fill="none" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" />
          <Path d="M32 20 Q34 14 30 10" fill="none" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" />
          <Path d="M42 20 Q44 14 40 10" fill="none" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" />
        </Svg>
      );
    case 'c7:ac':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="10" y="16" width="44" height="16" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <Line x1="16" y1="26" x2="48" y2="26" stroke="#38BDF8" strokeWidth="2" />
          <Path d="M20 36 Q18 44 22 48" fill="none" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
          <Path d="M32 36 Q30 44 34 48" fill="none" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
          <Path d="M44 36 Q42 44 46 48" fill="none" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
        </Svg>
      );
    case 'c7:thermostat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="18" fill="#1E293B" stroke="#0284C7" strokeWidth="3" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#38BDF8" fontSize="14" fontWeight="800">
            22C
          </SvgText>
        </Svg>
      );
    case 'c7:house_number':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="12" y="18" width="40" height="28" rx="6" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
          <SvgText x="32" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="800">
            42
          </SvgText>
        </Svg>
      );

    // =========================================================================
    // CATEGORY 08: BEDROOM & BATH (50 bespoke vector graphics)
    // =========================================================================
    case 'c8:bed':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="10" y="20" width="5" height="28" rx="2" fill="#78350F" />
          <Rect x="49" y="29" width="5" height="19" rx="2" fill="#78350F" />
          <Rect x="15" y="29" width="34" height="12" rx="3" fill="#0369A1" />
          <Rect x="16" y="24" width="12" height="5" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c8:mattress':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M10 34 L20 22 H54 L44 34 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Rect x="10" y="34" width="34" height="11" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.8" />
          <Path d="M44 34 L54 22 V33 L44 45 Z" fill="#7DD3FC" stroke="#0369A1" strokeWidth="1.8" />
        </Svg>
      );
    case 'c8:pillow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M12 24 Q32 20 52 24 Q49 32 52 42 Q32 45 12 42 Q15 32 12 24 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <Path d="M22 33 Q32 35 42 33" fill="none" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:pillowcase':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="12" y="22" width="36" height="20" rx="4" fill="#A78BFA" stroke="#6D28D9" strokeWidth="2" />
          <Path d="M42 22 V42" fill="none" stroke="#6D28D9" strokeWidth="2" />
          <Rect x="44" y="24" width="8" height="16" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c8:sheet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="12" y="24" width="40" height="18" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <Path d="M12 28 H52" fill="none" stroke="#14B8A6" strokeWidth="4" />
        </Svg>
      );
    case 'c8:blanket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Rect x="14" y="18" width="36" height="26" rx="5" fill="#E11D48" />
          <Line x1="14" y1="26" x2="50" y2="26" stroke="#FDA4AF" strokeWidth="2" />
          <Line x1="14" y1="36" x2="50" y2="36" stroke="#FDA4AF" strokeWidth="2" />
          <Line x1="16" y1="44" x2="16" y2="49" stroke="#BE123C" strokeWidth="2" />
          <Line x1="26" y1="44" x2="26" y2="49" stroke="#BE123C" strokeWidth="2" />
          <Line x1="38" y1="44" x2="38" y2="49" stroke="#BE123C" strokeWidth="2" />
          <Line x1="48" y1="44" x2="48" y2="49" stroke="#BE123C" strokeWidth="2" />
        </Svg>
      );
    case 'c8:duvet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="12" y="18" width="40" height="28" rx="7" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <Line x1="25" y1="18" x2="25" y2="46" stroke="#BAE6FD" strokeWidth="1.8" />
          <Line x1="39" y1="18" x2="39" y2="46" stroke="#BAE6FD" strokeWidth="1.8" />
          <Line x1="12" y1="32" x2="52" y2="32" stroke="#BAE6FD" strokeWidth="1.8" />
        </Svg>
      );
    case 'c8:bunk_bed':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Line x1="14" y1="12" x2="14" y2="52" stroke="#78350F" strokeWidth="3.5" />
          <Line x1="50" y1="12" x2="50" y2="52" stroke="#78350F" strokeWidth="3.5" />
          <Rect x="14" y="20" width="36" height="6" rx="1" fill="#0284C7" />
          <Rect x="14" y="40" width="36" height="6" rx="1" fill="#0284C7" />
          <Line x1="40" y1="20" x2="40" y2="50" stroke="#D97706" strokeWidth="2.2" />
          <Line x1="46" y1="20" x2="46" y2="50" stroke="#D97706" strokeWidth="2.2" />
          <Line x1="40" y1="30" x2="46" y2="30" stroke="#D97706" strokeWidth="2" />
        </Svg>
      );
    case 'c8:crib':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="22" width="40" height="24" rx="3" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.5" />
          <Line x1="20" y1="22" x2="20" y2="46" stroke="#B45309" strokeWidth="2.2" />
          <Line x1="28" y1="22" x2="28" y2="46" stroke="#B45309" strokeWidth="2.2" />
          <Line x1="36" y1="22" x2="36" y2="46" stroke="#B45309" strokeWidth="2.2" />
          <Line x1="44" y1="22" x2="44" y2="46" stroke="#B45309" strokeWidth="2.2" />
          <Line x1="12" y1="46" x2="12" y2="52" stroke="#B45309" strokeWidth="3" />
          <Line x1="52" y1="46" x2="52" y2="52" stroke="#B45309" strokeWidth="3" />
        </Svg>
      );
    case 'c8:nightstand':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="16" y="22" width="32" height="26" rx="3" fill="#92400E" />
          <Rect x="20" y="26" width="24" height="8" rx="1" fill="#FDE68A" />
          <Rect x="20" y="37" width="24" height="8" rx="1" fill="#FDE68A" />
          <Circle cx="32" cy="30" r="1.5" fill="#78350F" />
          <Circle cx="32" cy="41" r="1.5" fill="#78350F" />
        </Svg>
      );
    case 'c8:alarm_clock':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="18" cy="18" r="6" fill="#DC2626" />
          <Circle cx="46" cy="18" r="6" fill="#DC2626" />
          <Circle cx="32" cy="35" r="16" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3" />
          <Line x1="32" y1="35" x2="32" y2="25" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="32" y1="35" x2="40" y2="35" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:dresser':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="14" y="14" width="36" height="38" rx="3" fill="#78350F" />
          <Rect x="18" y="18" width="28" height="8" rx="1" fill="#FDBA74" />
          <Rect x="18" y="29" width="28" height="8" rx="1" fill="#FDBA74" />
          <Rect x="18" y="40" width="28" height="8" rx="1" fill="#FDBA74" />
        </Svg>
      );
    case 'c8:drawer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="20" width="40" height="24" rx="3" fill="#D97706" />
          <Path d="M18 20 L22 14 H42 L46 20 Z" fill="#FDE68A" />
          <Rect x="27" y="30" width="10" height="4" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c8:wardrobe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="10" width="36" height="44" rx="3" fill="#92400E" />
          <Line x1="32" y1="10" x2="32" y2="54" stroke="#FDE68A" strokeWidth="2" />
          <Line x1="27" y1="28" x2="27" y2="34" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="37" y1="28" x2="37" y2="34" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:hanger':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M32 18 C32 13 38 13 38 17 C38 20 32 22 32 25" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <Path d="M32 25 L10 42 H54 Z" fill="none" stroke="#0369A1" strokeWidth="3.5" strokeLinejoin="round" />
        </Svg>
      );
    case 'c8:mirror':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Ellipse cx="32" cy="32" rx="15" ry="21" fill="#BAE6FD" stroke="#B45309" strokeWidth="3.5" />
          <Line x1="23" y1="25" x2="35" y2="17" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          <Line x1="22" y1="32" x2="30" y2="27" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:vanity':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="32" cy="22" r="10" fill="#BAE6FD" stroke="#DB2777" strokeWidth="2.2" />
          <Rect x="14" y="34" width="36" height="6" rx="2" fill="#DB2777" />
          <Line x1="18" y1="40" x2="18" y2="52" stroke="#9D174D" strokeWidth="3" />
          <Line x1="46" y1="40" x2="46" y2="52" stroke="#9D174D" strokeWidth="3" />
        </Svg>
      );
    case 'c8:pajamas':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M22 14 L14 22 L19 26 L23 22 V35 H41 V22 L45 26 L50 22 L42 14 Z" fill="#7C3AED" />
          <Path d="M23 35 H41 L43 52 H34 L32 42 L30 52 H21 Z" fill="#6D28D9" />
          <Circle cx="28" cy="23" r="1.5" fill="#FDE047" />
          <Circle cx="36" cy="28" r="1.5" fill="#FDE047" />
        </Svg>
      );
    case 'c8:slippers':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Ellipse cx="22" cy="34" rx="7.5" ry="15" fill="#DB2777" />
          <Ellipse cx="42" cy="34" rx="7.5" ry="15" fill="#BE185D" />
          <Path d="M16 29 H28" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <Path d="M36 29 H48" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:bathrobe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M22 13 L12 24 L18 29 L22 25 V52 H42 V25 L46 29 L52 24 L42 13 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          <Line x1="22" y1="36" x2="42" y2="36" stroke="#0284C7" strokeWidth="3.5" />
          <Line x1="32" y1="13" x2="32" y2="52" stroke="#93C5FD" strokeWidth="2" />
        </Svg>
      );
    case 'c8:bathtub':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M10 30 H54 V36 C54 44 46 48 32 48 C18 48 10 44 10 36 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <Path d="M16 30 V18 C16 14 22 14 22 18" fill="none" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <Line x1="18" y1="48" x2="16" y2="53" stroke="#0369A1" strokeWidth="2.8" strokeLinecap="round" />
          <Line x1="46" y1="48" x2="48" y2="53" stroke="#0369A1" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:shower':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M14 20 H26 L36 28 H20 Z" fill="#475569" />
          <Line x1="23" y1="32" x2="20" y2="46" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="3 3" strokeLinecap="round" />
          <Line x1="30" y1="32" x2="30" y2="48" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="3 3" strokeLinecap="round" />
          <Line x1="37" y1="32" x2="40" y2="46" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="3 3" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:shower_curtain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Line x1="10" y1="14" x2="54" y2="14" stroke="#475569" strokeWidth="3" />
          <Rect x="14" y="16" width="36" height="36" rx="2" fill="#14B8A6" />
          <Line x1="24" y1="16" x2="24" y2="52" stroke="#99F6E4" strokeWidth="2" />
          <Line x1="34" y1="16" x2="34" y2="52" stroke="#99F6E4" strokeWidth="2" />
          <Line x1="44" y1="16" x2="44" y2="52" stroke="#99F6E4" strokeWidth="2" />
        </Svg>
      );
    case 'c8:faucet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M16 32 H34 C34 18 48 18 48 30" fill="none" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
          <Rect x="22" y="16" width="12" height="4" rx="2" fill="#0369A1" />
          <Path d="M48 36 C48 36 44 43 44 46 A4 4 0 0 0 52 46 C52 43 48 36 48 36 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c8:sink':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M14 26 H50 V32 C50 39 42 42 32 42 C22 42 14 39 14 32 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          <Rect x="28" y="42" width="8" height="12" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <Path d="M32 24 V16 H38" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:drain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Circle cx="32" cy="32" r="18" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
          <Circle cx="32" cy="32" r="3" fill="#0F172A" />
          <Circle cx="24" cy="26" r="2.2" fill="#0F172A" />
          <Circle cx="40" cy="26" r="2.2" fill="#0F172A" />
          <Circle cx="24" cy="38" r="2.2" fill="#0F172A" />
          <Circle cx="40" cy="38" r="2.2" fill="#0F172A" />
        </Svg>
      );
    case 'c8:toilet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="13" width="12" height="18" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
          <Path d="M22 31 H48 V36 C48 42 42 44 35 44 V52 H23 V31 Z" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
          <Line x1="20" y1="18" x2="24" y2="18" stroke="#0369A1" strokeWidth="2.2" />
        </Svg>
      );
    case 'c8:toilet_paper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="18" y="16" width="24" height="22" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
          <Ellipse cx="40" cy="27" rx="5" ry="11" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
          <Ellipse cx="40" cy="27" rx="2" ry="4.5" fill="#475569" />
          <Rect x="18" y="34" width="18" height="16" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        </Svg>
      );
    case 'c8:towel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Line x1="12" y1="16" x2="52" y2="16" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <Rect x="18" y="18" width="28" height="32" rx="3" fill="#0D9488" />
          <Line x1="18" y1="42" x2="46" y2="42" stroke="#99F6E4" strokeWidth="3" />
        </Svg>
      );
    case 'c8:washcloth':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Rect x="16" y="16" width="32" height="32" rx="5" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
          <Rect x="21" y="21" width="22" height="22" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeDasharray="3 3" />
        </Svg>
      );
    case 'c8:bath_mat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="12" y="22" width="40" height="22" rx="6" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <Line x1="18" y1="28" x2="46" y2="28" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="18" y1="36" x2="46" y2="36" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:soap':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Ellipse cx="32" cy="36" rx="18" ry="11" fill="#F43F5E" />
          <Ellipse cx="32" cy="35" rx="11" ry="5" fill="#FB7185" />
          <Circle cx="22" cy="19" r="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4" />
          <Circle cx="36" cy="15" r="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4" />
        </Svg>
      );
    case 'c8:liquid_soap':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M32 13 H42 M32 13 V21" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <Rect x="21" y="22" width="22" height="30" rx="6" fill="#14B8A6" stroke="#0F766E" strokeWidth="2" />
          <Circle cx="32" cy="37" r="4" fill="#FFFFFF" />
        </Svg>
      );
    case 'c8:shampoo':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="26" y="10" width="12" height="6" rx="2" fill="#1D4ED8" />
          <Rect x="20" y="17" width="24" height="36" rx="7" fill="#3B82F6" />
          <Rect x="24" y="27" width="16" height="14" rx="3" fill="#FFFFFF" />
        </Svg>
      );
    case 'c8:conditioner':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="20" y="14" width="24" height="34" rx="7" fill="#FB923C" />
          <Rect x="26" y="48" width="12" height="6" rx="2" fill="#9A3412" />
          <Path d="M26 30 Q32 24 38 30" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:sponge':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="14" y="20" width="36" height="24" rx="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <Circle cx="24" cy="29" r="2.2" fill="#A16207" />
          <Circle cx="36" cy="27" r="2.5" fill="#A16207" />
          <Circle cx="29" cy="36" r="2" fill="#A16207" />
          <Circle cx="41" cy="35" r="2.2" fill="#A16207" />
        </Svg>
      );
    case 'c8:loofah':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="14" r="4" fill="none" stroke="#7C3AED" strokeWidth="2" />
          <Circle cx="27" cy="30" r="10" fill="#A78BFA" />
          <Circle cx="37" cy="30" r="10" fill="#8B5CF6" />
          <Circle cx="32" cy="38" r="10" fill="#7C3AED" />
          <Circle cx="32" cy="26" r="9" fill="#C4B5FD" />
        </Svg>
      );
    case 'c8:toothbrush':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Line x1="12" y1="42" x2="50" y2="24" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
          <Rect x="34" y="13" width="14" height="7" rx="2" transform="rotate(-25 41 16)" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
        </Svg>
      );
    case 'c8:toothpaste':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M12 22 L42 27 V37 L12 42 Z" fill="#16A34A" />
          <Rect x="42" y="29" width="6" height="6" rx="1" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.5" />
          <Path d="M48 32 Q55 29 53 35" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:floss':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="18" width="24" height="30" rx="6" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Circle cx="28" cy="33" r="6" fill="#BAE6FD" />
          <Path d="M40 24 Q52 24 50 40" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:mouthwash':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="25" y="11" width="14" height="8" rx="2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <Rect x="18" y="20" width="28" height="32" rx="6" fill="#0EA5E9" />
          <Rect x="23" y="28" width="18" height="14" rx="3" fill="#FFFFFF" />
        </Svg>
      );
    case 'c8:razor':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="20" y="14" width="24" height="9" rx="3" fill="#334155" />
          <Line x1="23" y1="18.5" x2="41" y2="18.5" stroke="#E2E8F0" strokeWidth="2" />
          <Rect x="29" y="23" width="6" height="29" rx="3" fill="#2563EB" />
        </Svg>
      );
    case 'c8:shaving_cream':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="22" y="24" width="20" height="28" rx="4" fill="#0369A1" />
          <Circle cx="32" cy="18" r="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <Circle cx="26" cy="20" r="4" fill="#FFFFFF" />
          <Circle cx="38" cy="20" r="4" fill="#FFFFFF" />
        </Svg>
      );
    case 'c8:comb':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="22" width="40" height="8" rx="4" fill="#B45309" />
          <Line x1="17" y1="30" x2="17" y2="43" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="23" y1="30" x2="23" y2="43" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="29" y1="30" x2="29" y2="43" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="35" y1="30" x2="35" y2="43" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="41" y1="30" x2="41" y2="43" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="47" y1="30" x2="47" y2="43" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:hairbrush':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Ellipse cx="32" cy="25" rx="12" ry="15" fill="#DB2777" />
          <Rect x="29" y="39" width="6" height="15" rx="3" fill="#9D174D" />
          <Circle cx="28" cy="21" r="1.5" fill="#FFFFFF" />
          <Circle cx="36" cy="21" r="1.5" fill="#FFFFFF" />
          <Circle cx="32" cy="27" r="1.5" fill="#FFFFFF" />
          <Circle cx="28" cy="31" r="1.5" fill="#FFFFFF" />
          <Circle cx="36" cy="31" r="1.5" fill="#FFFFFF" />
        </Svg>
      );
    case 'c8:hair_dryer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M16 18 H40 C46 18 46 32 40 32 H16 Z" fill="#6D28D9" />
          <Rect x="24" y="32" width="7" height="18" rx="3" fill="#4C1D95" />
          <Line x1="48" y1="21" x2="55" y2="19" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <Line x1="48" y1="26" x2="55" y2="26" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <Line x1="48" y1="30" x2="55" y2="33" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        </Svg>
      );
    case 'c8:lotion':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M32 13 H40 M32 13 V21" fill="none" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" />
          <Rect x="20" y="22" width="24" height="30" rx="8" fill="#FDBA74" stroke="#C2410C" strokeWidth="2" />
          <Rect x="24" y="32" width="16" height="12" rx="3" fill="#FFFFFF" />
        </Svg>
      );
    case 'c8:deodorant':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 22 C22 14 42 14 42 22 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <Rect x="21" y="22" width="22" height="30" rx="5" fill="#059669" />
          <Rect x="26" y="30" width="12" height="12" rx="2" fill="#A7F3D0" />
        </Svg>
      );
    case 'c8:perfume':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Rect x="27" y="14" width="10" height="7" rx="2" fill="#F59E0B" />
          <Rect x="18" y="22" width="28" height="28" rx="8" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2" />
          <Circle cx="50" cy="14" r="1.8" fill="#EC4899" />
          <Circle cx="54" cy="19" r="1.8" fill="#EC4899" />
        </Svg>
      );
    case 'c8:nail_clipper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M16 42 L44 26 L46 32 L18 46 Z" fill="#64748B" />
          <Path d="M16 26 L44 16 L46 22 L16 32 Z" fill="#94A3B8" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 09: LIVING & CHORES (50 bespoke vector graphics)
    // =========================================================================
    case 'c9:sofa':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="22" width="36" height="14" rx="4" fill="#D97706" />
          <Rect x="10" y="30" width="44" height="14" rx="5" fill="#B45309" />
          <Rect x="16" y="44" width="4" height="6" fill="#451A03" />
          <Rect x="44" y="44" width="4" height="6" fill="#451A03" />
        </Svg>
      );
    case 'c9:armchair':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="18" y="18" width="28" height="16" rx="5" fill="#4D7C0F" />
          <Rect x="13" y="28" width="38" height="16" rx="5" fill="#65A30D" />
          <Rect x="18" y="44" width="4" height="6" fill="#3F6212" />
          <Rect x="42" y="44" width="4" height="6" fill="#3F6212" />
        </Svg>
      );
    case 'c9:cushion':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M16 18 Q32 14 48 18 Q52 32 48 46 Q32 50 16 46 Q12 32 16 18 Z" fill="#F43F5E" />
          <Circle cx="32" cy="32" r="4" fill="#FECDD3" />
        </Svg>
      );
    case 'c9:coffee_table':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="28" width="40" height="6" rx="2" fill="#92400E" />
          <Line x1="17" y1="34" x2="15" y2="48" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
          <Line x1="47" y1="34" x2="49" y2="48" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
          <Rect x="27" y="22" width="10" height="6" rx="1.5" fill="#0F766E" />
        </Svg>
      );
    case 'c9:bookshelf':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="12" width="36" height="40" rx="2" fill="#78350F" />
          <Rect x="18" y="16" width="28" height="14" fill="#FDE68A" />
          <Rect x="18" y="34" width="28" height="14" fill="#FDE68A" />
          <Rect x="20" y="19" width="5" height="11" fill="#E11D48" />
          <Rect x="27" y="18" width="5" height="12" fill="#0369A1" />
          <Rect x="34" y="20" width="5" height="10" fill="#16A34A" />
          <Rect x="22" y="37" width="6" height="11" fill="#D97706" />
          <Rect x="31" y="38" width="6" height="10" fill="#6D28D9" />
        </Svg>
      );
    case 'c9:rug':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="14" y="18" width="36" height="28" rx="2" fill="#C2410C" />
          <Rect x="20" y="24" width="24" height="16" rx="1" fill="none" stroke="#FDE047" strokeWidth="2.2" />
          <Line x1="10" y1="22" x2="14" y2="22" stroke="#7C2D12" strokeWidth="2" />
          <Line x1="10" y1="32" x2="14" y2="32" stroke="#7C2D12" strokeWidth="2" />
          <Line x1="10" y1="42" x2="14" y2="42" stroke="#7C2D12" strokeWidth="2" />
          <Line x1="50" y1="22" x2="54" y2="22" stroke="#7C2D12" strokeWidth="2" />
          <Line x1="50" y1="32" x2="54" y2="32" stroke="#7C2D12" strokeWidth="2" />
          <Line x1="50" y1="42" x2="54" y2="42" stroke="#7C2D12" strokeWidth="2" />
        </Svg>
      );
    case 'c9:carpet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="12" y="22" width="34" height="22" rx="4" fill="#0369A1" />
          <Circle cx="46" cy="33" r="8" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <Circle cx="46" cy="33" r="3" fill="#0369A1" />
        </Svg>
      );
    case 'c9:lamp':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M22 14 H42 L48 32 H16 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <Line x1="32" y1="32" x2="32" y2="48" stroke="#334155" strokeWidth="3.5" />
          <Rect x="22" y="48" width="20" height="5" rx="2" fill="#334155" />
        </Svg>
      );
    case 'c9:floor_lamp':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M24 52 V22 C24 14 42 14 42 22" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
          <Path d="M35 22 H49 L52 30 H32 Z" fill="#F59E0B" />
          <Rect x="16" y="50" width="16" height="4" rx="2" fill="#1E293B" />
        </Svg>
      );
    case 'c9:chandelier':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Line x1="32" y1="10" x2="32" y2="30" stroke="#B45309" strokeWidth="2.5" />
          <Path d="M16 30 Q32 42 48 30" fill="none" stroke="#B45309" strokeWidth="2.5" />
          <Circle cx="16" cy="27" r="4" fill="#FACC15" />
          <Circle cx="32" cy="34" r="4" fill="#FACC15" />
          <Circle cx="48" cy="27" r="4" fill="#FACC15" />
        </Svg>
      );
    case 'c9:light_switch':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="18" y="12" width="28" height="40" rx="5" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.2" />
          <Rect x="27" y="21" width="10" height="22" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
          <Rect x="27" y="21" width="10" height="10" rx="2" fill="#FACC15" />
        </Svg>
      );
    case 'c9:outlet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="18" y="14" width="28" height="36" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
          <Circle cx="32" cy="32" r="10" fill="#E2E8F0" />
          <Rect x="26" y="27" width="3" height="7" rx="1" fill="#0F172A" />
          <Rect x="35" y="27" width="3" height="7" rx="1" fill="#0F172A" />
          <Circle cx="32" cy="38" r="2" fill="#0F172A" />
        </Svg>
      );
    case 'c9:extension_cord':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="12" y="24" width="40" height="14" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <Circle cx="20" cy="31" r="2.5" fill="#DC2626" />
          <Circle cx="30" cy="31" r="2.5" fill="#1E293B" />
          <Circle cx="40" cy="31" r="2.5" fill="#1E293B" />
          <Path d="M32 38 C32 48 16 44 16 52" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c9:tv':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="10" y="16" width="44" height="28" rx="4" fill="#1E293B" />
          <Rect x="14" y="20" width="36" height="20" rx="2" fill="#38BDF8" />
          <Line x1="26" y1="44" x2="22" y2="50" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <Line x1="38" y1="44" x2="42" y2="50" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c9:remote':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="22" y="12" width="20" height="40" rx="6" fill="#1E293B" />
          <Circle cx="28" cy="19" r="2.5" fill="#DC2626" />
          <Circle cx="32" cy="30" r="5" fill="#38BDF8" />
          <Circle cx="28" cy="40" r="2" fill="#94A3B8" />
          <Circle cx="36" cy="40" r="2" fill="#94A3B8" />
          <Circle cx="28" cy="46" r="2" fill="#94A3B8" />
          <Circle cx="36" cy="46" r="2" fill="#94A3B8" />
        </Svg>
      );
    case 'c9:speaker':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="18" y="12" width="28" height="40" rx="5" fill="#334155" />
          <Circle cx="32" cy="23" r="5" fill="#A78BFA" stroke="#FFFFFF" strokeWidth="1.5" />
          <Circle cx="32" cy="39" r="8" fill="#6D28D9" stroke="#FFFFFF" strokeWidth="2" />
          <Circle cx="32" cy="39" r="3" fill="#1E293B" />
        </Svg>
      );
    case 'c9:painting':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M24 18 L32 12 L40 18" fill="none" stroke="#64748B" strokeWidth="1.8" />
          <Rect x="14" y="18" width="36" height="30" rx="3" fill="#FFFFFF" stroke="#92400E" strokeWidth="3.2" />
          <Path d="M18 44 L27 29 L35 44 Z" fill="#16A34A" />
          <Path d="M28 44 L37 32 L46 44 Z" fill="#0F766E" />
          <Circle cx="40" cy="26" r="3.5" fill="#FACC15" />
        </Svg>
      );
    case 'c9:vase':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Line x1="32" y1="18" x2="32" y2="28" stroke="#16A34A" strokeWidth="2.5" />
          <Circle cx="32" cy="16" r="5" fill="#E11D48" />
          <Path d="M26 28 H38 L42 42 C42 48 22 48 22 42 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c9:houseplant':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 36 H42 L39 50 H25 Z" fill="#C2410C" />
          <Ellipse cx="24" cy="26" rx="8" ry="5" transform="rotate(-30 24 26)" fill="#22C55E" />
          <Ellipse cx="40" cy="26" rx="8" ry="5" transform="rotate(30 40 26)" fill="#16A34A" />
          <Ellipse cx="32" cy="20" rx="5" ry="9" fill="#15803D" />
        </Svg>
      );
    case 'c9:bench':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="10" y="28" width="44" height="7" rx="2" fill="#B45309" />
          <Rect x="15" y="35" width="5" height="14" rx="1.5" fill="#78350F" />
          <Rect x="44" y="35" width="5" height="14" rx="1.5" fill="#78350F" />
          <Line x1="20" y1="41" x2="44" y2="41" stroke="#78350F" strokeWidth="2.5" />
        </Svg>
      );
    case 'c9:stool':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Ellipse cx="32" cy="24" rx="14" ry="5" fill="#D97706" />
          <Line x1="23" y1="28" x2="19" y2="49" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
          <Line x1="32" y1="29" x2="32" y2="49" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
          <Line x1="41" y1="28" x2="45" y2="49" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c9:sideboard':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="12" y="24" width="40" height="20" rx="2" fill="#0F766E" />
          <Line x1="32" y1="24" x2="32" y2="44" stroke="#99F6E4" strokeWidth="1.8" />
          <Circle cx="28" cy="34" r="1.5" fill="#FFFFFF" />
          <Circle cx="36" cy="34" r="1.5" fill="#FFFFFF" />
          <Line x1="16" y1="44" x2="16" y2="50" stroke="#1E293B" strokeWidth="2.8" />
          <Line x1="48" y1="44" x2="48" y2="50" stroke="#1E293B" strokeWidth="2.8" />
        </Svg>
      );
    case 'c9:candle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M32 12 C28 17 28 23 32 24 C36 23 36 17 32 12 Z" fill="#F97316" />
          <Rect x="24" y="26" width="16" height="22" rx="2" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <Rect x="20" y="48" width="24" height="5" rx="2" fill="#B45309" />
        </Svg>
      );
    case 'c9:frame':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="17" y="14" width="30" height="36" rx="3" fill="#B45309" />
          <Rect x="22" y="19" width="20" height="26" fill="#E0F2FE" />
          <Circle cx="32" cy="29" r="5" fill="#0F766E" />
          <Path d="M25 43 C25 36 39 36 39 43 Z" fill="#0F766E" />
        </Svg>
      );
    case 'c9:sweep':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="20" y1="12" x2="32" y2="34" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M24 34 L38 30 L42 46 L22 48 Z" fill="#D97706" />
          <Circle cx="46" cy="48" r="2" fill="#64748B" />
          <Circle cx="52" cy="46" r="2" fill="#64748B" />
        </Svg>
      );
    case 'c9:broom':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Line x1="32" y1="10" x2="32" y2="32" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <Path d="M22 32 H42 L46 50 H18 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" />
          <Line x1="26" y1="36" x2="24" y2="50" stroke="#92400E" strokeWidth="1.5" />
          <Line x1="32" y1="36" x2="32" y2="50" stroke="#92400E" strokeWidth="1.5" />
          <Line x1="38" y1="36" x2="40" y2="50" stroke="#92400E" strokeWidth="1.5" />
        </Svg>
      );
    case 'c9:dustpan':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M14 28 H50 L44 50 H20 Z" fill="#0D9488" />
          <Rect x="29" y="12" width="6" height="18" rx="3" fill="#0F766E" />
        </Svg>
      );
    case 'c9:mop':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Line x1="32" y1="10" x2="32" y2="34" stroke="#0369A1" strokeWidth="4" strokeLinecap="round" />
          <Rect x="24" y="32" width="16" height="6" rx="2" fill="#0284C7" />
          <Path d="M18 38 H46 L48 50 H16 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
        </Svg>
      );
    case 'c9:bucket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M18 26 A14 14 0 0 1 46 26" fill="none" stroke="#475569" strokeWidth="2.8" />
          <Path d="M16 26 H48 L43 50 H21 Z" fill="#0284C7" />
          <Rect x="14" y="24" width="36" height="5" rx="2" fill="#0369A1" />
        </Svg>
      );
    case 'c9:vacuum':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M14 48 H34 L30 34 H18 Z" fill="#DC2626" />
          <Line x1="30" y1="38" x2="48" y2="14" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <Circle cx="18" cy="48" r="5" fill="#1E293B" />
          <Circle cx="34" cy="48" r="4" fill="#1E293B" />
        </Svg>
      );
    case 'c9:dust':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Circle cx="24" cy="28" r="6" fill="#94A3B8" />
          <Circle cx="36" cy="24" r="8" fill="#CBD5E1" />
          <Circle cx="42" cy="36" r="6" fill="#94A3B8" />
          <Circle cx="28" cy="38" r="7" fill="#64748B" />
        </Svg>
      );
    case 'c9:duster':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Line x1="16" y1="48" x2="32" y2="32" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <Ellipse cx="40" cy="24" rx="13" ry="11" fill="#F472B6" />
          <Circle cx="37" cy="21" r="4" fill="#FBCFE8" />
        </Svg>
      );
    case 'c9:wipe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M16 32 Q32 22 48 32 L44 46 H20 Z" fill="#14B8A6" />
          <Path d="M22 18 L24 23 L29 24 L24 26 L22 30" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c9:scrub':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="16" y="20" width="32" height="10" rx="4" fill="#B45309" />
          <Rect x="18" y="30" width="28" height="10" fill="#FACC15" />
          <Circle cx="22" cy="46" r="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <Circle cx="34" cy="48" r="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <Circle cx="44" cy="45" r="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
        </Svg>
      );
    case 'c9:wash':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="25" cy="24" r="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <Circle cx="39" cy="28" r="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <Circle cx="29" cy="40" r="7" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        </Svg>
      );
    case 'c9:rinse':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Line x1="22" y1="14" x2="22" y2="42" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <Line x1="32" y1="14" x2="32" y2="46" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
          <Line x1="42" y1="14" x2="42" y2="42" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <Path d="M16 48 Q32 44 48 48" fill="none" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c9:dry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Circle cx="32" cy="24" r="10" fill="#FACC15" />
          <Path d="M14 40 Q32 34 50 40" fill="none" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
          <Path d="M18 48 Q32 42 46 48" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c9:fold':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="38" width="32" height="10" rx="3" fill="#0369A1" />
          <Rect x="16" y="26" width="32" height="10" rx="3" fill="#0284C7" />
          <Rect x="18" y="14" width="28" height="10" rx="3" fill="#38BDF8" />
        </Svg>
      );
    case 'c9:iron':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M14 42 H50 L44 26 H24 L18 42 Z" fill="#0369A1" />
          <Path d="M24 26 V20 H40" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <Rect x="12" y="42" width="40" height="5" rx="2" fill="#94A3B8" />
        </Svg>
      );
    case 'c9:ironing_board':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M10 26 H46 C53 26 53 32 46 32 H10 Z" fill="#0284C7" />
          <Line x1="20" y1="32" x2="40" y2="50" stroke="#475569" strokeWidth="3" />
          <Line x1="40" y1="32" x2="20" y2="50" stroke="#475569" strokeWidth="3" />
        </Svg>
      );
    case 'c9:washing_machine':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="14" y="12" width="36" height="40" rx="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <Circle cx="32" cy="35" r="11" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <Path d="M25 36 Q32 30 39 36" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <Rect x="19" y="16" width="10" height="4" rx="1.5" fill="#64748B" />
        </Svg>
      );
    case 'c9:dryer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="14" y="12" width="36" height="40" rx="5" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2.2" />
          <Circle cx="32" cy="35" r="11" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
          <Path d="M26 35 Q32 28 38 35" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <Circle cx="41" cy="18" r="2.5" fill="#EA580C" />
        </Svg>
      );
    case 'c9:laundry_basket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M12 24 H52 L46 48 H18 Z" fill="#0284C7" />
          <Rect x="10" y="21" width="44" height="5" rx="2.5" fill="#0369A1" />
          <Line x1="22" y1="31" x2="24" y2="42" stroke="#BAE6FD" strokeWidth="2.2" />
          <Line x1="32" y1="31" x2="32" y2="42" stroke="#BAE6FD" strokeWidth="2.2" />
          <Line x1="42" y1="31" x2="40" y2="42" stroke="#BAE6FD" strokeWidth="2.2" />
        </Svg>
      );
    case 'c9:clothespin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M24 14 L29 50 H23 L20 14 Z" fill="#D97706" />
          <Path d="M40 14 L35 50 H41 L44 14 Z" fill="#B45309" />
          <Rect x="24" y="28" width="16" height="4" rx="1" fill="#475569" />
        </Svg>
      );
    case 'c9:trash_can':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="16" y="16" width="32" height="5" rx="2" fill="#334155" />
          <Rect x="26" y="12" width="12" height="4" rx="1.5" fill="#475569" />
          <Path d="M18 22 H46 L42 50 H22 Z" fill="#64748B" />
          <Line x1="27" y1="28" x2="28" y2="44" stroke="#E2E8F0" strokeWidth="2" />
          <Line x1="37" y1="28" x2="36" y2="44" stroke="#E2E8F0" strokeWidth="2" />
        </Svg>
      );
    case 'c9:trash_bag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M26 14 L32 20 L38 14 L35 23 C45 26 48 48 42 50 H22 C16 48 19 26 29 23 Z" fill="#1E293B" />
          <Line x1="27" y1="22" x2="37" y2="22" stroke="#DC2626" strokeWidth="2.5" />
        </Svg>
      );
    case 'c9:recycle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M32 14 L46 38 H18 Z" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinejoin="round" />
          <Circle cx="32" cy="14" r="3.5" fill="#15803D" />
          <Circle cx="46" cy="38" r="3.5" fill="#15803D" />
          <Circle cx="18" cy="38" r="3.5" fill="#15803D" />
        </Svg>
      );
    case 'c9:key':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="21" cy="32" r="9" fill="none" stroke="#D97706" strokeWidth="4.5" />
          <Line x1="30" y1="32" x2="52" y2="32" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />
          <Line x1="43" y1="32" x2="43" y2="40" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="50" y1="32" x2="50" y2="38" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c9:lock':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M22 28 V21 A10 10 0 0 1 42 21 V28" fill="none" stroke="#475569" strokeWidth="4" />
          <Rect x="16" y="28" width="32" height="22" rx="5" fill="#0369A1" />
          <Circle cx="32" cy="37" r="3" fill="#FFFFFF" />
          <Line x1="32" y1="39" x2="32" y2="45" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c9:chores':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="17" y="13" width="30" height="38" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
          <Rect x="25" y="10" width="14" height="6" rx="2" fill="#0F766E" />
          <Path d="M22 25 L25 28 L31 22" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="34" y1="25" x2="42" y2="25" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M22 36 L25 39 L31 33" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="34" y1="36" x2="42" y2="36" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    default:
      return <HouseZoneTile size={size} bg="#EFF6E3" zone="house" />;
  }
};
