import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

interface Wave07WordSvgProps {
  svgKey: string;
  size?: number;
}

const CoinTile: React.FC<{
  size: number;
  bg: string;
  rim: string;
  face: string;
  label: string;
  r?: number;
}> = ({ size, bg, rim, face, label, r = 17 }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    <Circle cx="32" cy="32" r={r} fill={face} stroke={rim} strokeWidth="3" />
    <SvgText x="32" y="37" textAnchor="middle" fill={rim} fontSize="13" fontWeight="800">
      {label}
    </SvgText>
  </Svg>
);

const StoreFrontTile: React.FC<{
  size: number;
  bg: string;
  awning: string;
  wall: string;
  tag: string;
}> = ({ size, bg, awning, wall, tag }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    <Rect x="14" y="24" width="36" height="28" rx="2" fill={wall} stroke="#334155" strokeWidth="1.8" />
    <Path d="M10 24 L14 14 H50 L54 24 Z" fill={awning} />
    <Rect x="20" y="32" width="12" height="12" rx="1.5" fill="#BAE6FD" />
    <Rect x="36" y="32" width="9" height="20" rx="1" fill="#334155" />
    <SvgText x="32" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="800">
      {tag}
    </SvgText>
  </Svg>
);

export const Wave07WordSvg: React.FC<Wave07WordSvgProps> = ({
  svgKey,
  size = 56,
}) => {
  switch (svgKey) {
    // =========================================================================
    // CATEGORY 19: SHOPPING & STORE (50 bespoke vector graphics)
    // =========================================================================
    case 'c19:shop':
      return <StoreFrontTile size={size} bg="#E7F4F2" awning="#0F766E" wall="#FFFFFF" tag="SHOP" />;
    case 'c19:store':
      return <StoreFrontTile size={size} bg="#EFF6FF" awning="#1D4ED8" wall="#FFFFFF" tag="STORE" />;
    case 'c19:market':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M10 26 L16 14 H48 L54 26 Z" fill="#DC2626" />
          <Line x1="16" y1="26" x2="16" y2="50" stroke="#78350F" strokeWidth="3" />
          <Line x1="48" y1="26" x2="48" y2="50" stroke="#78350F" strokeWidth="3" />
          <Rect x="14" y="38" width="36" height="12" rx="2" fill="#D97706" />
          <Circle cx="24" cy="34" r="4" fill="#16A34A" />
          <Circle cx="33" cy="34" r="4" fill="#FACC15" />
          <Circle cx="41" cy="34" r="4" fill="#EA580C" />
        </Svg>
      );
    case 'c19:supermarket':
      return <StoreFrontTile size={size} bg="#ECFDF5" awning="#16A34A" wall="#FFFFFF" tag="FRESH" />;
    case 'c19:mall':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="10" y="20" width="44" height="32" rx="3" fill="#6D28D9" />
          <Rect x="16" y="12" width="32" height="8" rx="2" fill="#8B5CF6" />
          <Rect x="15" y="26" width="12" height="10" rx="1.5" fill="#BAE6FD" />
          <Rect x="37" y="26" width="12" height="10" rx="1.5" fill="#BAE6FD" />
          <Rect x="25" y="38" width="14" height="14" fill="#FDE047" />
        </Svg>
      );
    case 'c19:dept_store':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="12" y="14" width="40" height="38" rx="3" fill="#0369A1" />
          <Line x1="12" y1="27" x2="52" y2="27" stroke="#BAE6FD" strokeWidth="2" />
          <Line x1="12" y1="39" x2="52" y2="39" stroke="#BAE6FD" strokeWidth="2" />
          <Rect x="26" y="42" width="12" height="10" fill="#FFFFFF" />
        </Svg>
      );
    case 'c19:boutique':
      return <StoreFrontTile size={size} bg="#FDF2F8" awning="#DB2777" wall="#FFFFFF" tag="STYLE" />;
    case 'c19:bakery':
      return <StoreFrontTile size={size} bg="#FEF3C7" awning="#D97706" wall="#FFFBEB" tag="BREAD" />;
    case 'c19:bookstore':
      return <StoreFrontTile size={size} bg="#E0F2FE" awning="#0369A1" wall="#FFFFFF" tag="BOOKS" />;
    case 'c19:hardware_store':
      return <StoreFrontTile size={size} bg="#FEE2E2" awning="#EA580C" wall="#FFFFFF" tag="TOOLS" />;
    case 'c19:florist':
      return <StoreFrontTile size={size} bg="#ECFDF5" awning="#10B981" wall="#FFFFFF" tag="BLOOM" />;
    case 'c19:cart':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M10 16 H18 L24 38 H46 L50 22 H20" fill="none" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="26" cy="46" r="4.5" fill="#1E293B" />
          <Circle cx="44" cy="46" r="4.5" fill="#1E293B" />
        </Svg>
      );
    case 'c19:basket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M22 26 L28 14 M42 26 L36 14" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <Path d="M12 26 H52 L46 48 H18 Z" fill="#2563EB" />
          <Line x1="22" y1="32" x2="24" y2="42" stroke="#FFFFFF" strokeWidth="2.2" />
          <Line x1="32" y1="32" x2="32" y2="42" stroke="#FFFFFF" strokeWidth="2.2" />
          <Line x1="42" y1="32" x2="40" y2="42" stroke="#FFFFFF" strokeWidth="2.2" />
        </Svg>
      );
    case 'c19:shelf':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="10" y="26" width="44" height="5" rx="1.5" fill="#78350F" />
          <Rect x="10" y="45" width="44" height="5" rx="1.5" fill="#78350F" />
          <Rect x="16" y="14" width="9" height="12" rx="1.5" fill="#DC2626" />
          <Rect x="29" y="16" width="9" height="10" rx="1.5" fill="#16A34A" />
          <Rect x="41" y="13" width="8" height="13" rx="1.5" fill="#2563EB" />
          <Rect x="18" y="33" width="12" height="12" rx="2" fill="#F59E0B" />
          <Rect x="35" y="35" width="12" height="10" rx="2" fill="#0F766E" />
        </Svg>
      );
    case 'c19:aisle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="10" y="14" width="12" height="36" rx="2" fill="#0369A1" />
          <Rect x="42" y="14" width="12" height="36" rx="2" fill="#0369A1" />
          <Path d="M24 50 L29 24 H35 L40 50 Z" fill="#CBD5E1" />
          <SvgText x="32" y="19" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="800">
            A4
          </SvgText>
        </Svg>
      );
    case 'c19:display':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="12" y="14" width="40" height="34" rx="4" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" />
          <Rect x="22" y="34" width="20" height="10" fill="#0F766E" />
          <Circle cx="32" cy="27" r="6" fill="#F59E0B" />
        </Svg>
      );
    case 'c19:counter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="10" y="32" width="44" height="18" rx="3" fill="#B45309" />
          <Rect x="10" y="28" width="44" height="5" rx="2" fill="#78350F" />
          <Rect x="32" y="16" width="16" height="12" rx="2" fill="#334155" />
        </Svg>
      );
    case 'c19:checkout':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="12" y="34" width="40" height="14" rx="3" fill="#0F766E" />
          <Rect x="18" y="18" width="16" height="16" rx="2" fill="#334155" />
          <Rect x="21" y="21" width="10" height="6" fill="#38BDF8" />
          <Rect x="39" y="25" width="9" height="9" rx="1.5" fill="#F59E0B" />
        </Svg>
      );
    case 'c19:cashier':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="32" cy="18" r="8" fill="#FDE6D2" />
          <Path d="M18 38 C18 28 46 28 46 38 Z" fill="#0F766E" />
          <Rect x="12" y="38" width="40" height="14" rx="2" fill="#475569" />
        </Svg>
      );
    case 'c19:customer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Circle cx="28" cy="19" r="8" fill="#FDE6D2" />
          <Path d="M15 48 C15 34 41 34 41 48 Z" fill="#2563EB" />
          <Rect x="42" y="32" width="12" height="16" rx="2" fill="#EA580C" />
        </Svg>
      );
    case 'c19:line':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Circle cx="18" cy="22" r="5" fill="#0369A1" />
          <Rect x="14" y="28" width="8" height="18" rx="3" fill="#0369A1" />
          <Circle cx="32" cy="22" r="5" fill="#0F766E" />
          <Rect x="28" y="28" width="8" height="18" rx="3" fill="#0F766E" />
          <Circle cx="46" cy="22" r="5" fill="#D97706" />
          <Rect x="42" y="28" width="8" height="18" rx="3" fill="#D97706" />
        </Svg>
      );
    case 'c19:price':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="12" y="18" width="40" height="28" rx="7" fill="#16A34A" />
          <SvgText x="32" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
            $10
          </SvgText>
        </Svg>
      );
    case 'c19:price_tag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M16 14 H34 L50 30 L32 48 L16 32 Z" fill="#F59E0B" />
          <Circle cx="24" cy="22" r="3" fill="#FFFFFF" />
        </Svg>
      );
    case 'c19:barcode':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFFFFF" />
          <Rect x="10" y="16" width="44" height="32" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <Rect x="15" y="21" width="4" height="22" fill="#0F172A" />
          <Rect x="22" y="21" width="2" height="22" fill="#0F172A" />
          <Rect x="27" y="21" width="5" height="22" fill="#0F172A" />
          <Rect x="35" y="21" width="3" height="22" fill="#0F172A" />
          <Rect x="41" y="21" width="2" height="22" fill="#0F172A" />
          <Rect x="46" y="21" width="4" height="22" fill="#0F172A" />
        </Svg>
      );
    case 'c19:scanner':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M14 20 H38 L44 30 H18 Z" fill="#1E293B" />
          <Line x1="25" y1="30" x2="21" y2="50" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          <Line x1="42" y1="26" x2="54" y2="26" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c19:receipt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M18 12 H46 V50 L41 47 L36 50 L32 47 L28 50 L23 47 L18 50 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Line x1="24" y1="22" x2="40" y2="22" stroke="#64748B" strokeWidth="2.4" />
          <Line x1="24" y1="30" x2="36" y2="30" stroke="#94A3B8" strokeWidth="2.2" />
          <Line x1="24" y1="38" x2="40" y2="38" stroke="#0F766E" strokeWidth="2.6" />
        </Svg>
      );
    case 'c19:sale':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="10" y="18" width="44" height="28" rx="6" fill="#DC2626" />
          <SvgText x="32" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            SALE
          </SvgText>
        </Svg>
      );
    case 'c19:discount':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="32" r="20" fill="#16A34A" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            -50%
          </SvgText>
        </Svg>
      );
    case 'c19:coupon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="10" y="20" width="44" height="24" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="2" strokeDasharray="4 2" />
          <Circle cx="24" cy="32" r="4" fill="#FFFFFF" />
          <Line x1="34" y1="27" x2="46" y2="27" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="34" y1="35" x2="44" y2="35" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c19:deal':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M32 10 L38 24 L53 26 L42 36 L45 51 L32 44 L19 51 L22 36 L11 26 L26 24 Z" fill="#7C3AED" />
          <SvgText x="32" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">
            DEAL
          </SvgText>
        </Svg>
      );
    case 'c19:free':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="10" y="18" width="44" height="28" rx="8" fill="#0F766E" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
            FREE
          </SvgText>
        </Svg>
      );
    case 'c19:cheap':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Ellipse cx="24" cy="42" rx="11" ry="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
          <Path d="M44 16 V42 M38 35 L44 42 L50 35" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c19:expensive':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Ellipse cx="24" cy="46" rx="11" ry="4" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          <Ellipse cx="24" cy="39" rx="11" ry="4" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
          <Ellipse cx="24" cy="32" rx="11" ry="4" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          <Ellipse cx="24" cy="25" rx="11" ry="4" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
          <Path d="M45 46 V18 M39 24 L45 18 L51 24" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c19:buy':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="18" y="24" width="28" height="24" rx="4" fill="#0F766E" />
          <Path d="M26 24 A6 6 0 0 1 38 24" fill="none" stroke="#0F766E" strokeWidth="3" />
          <Path d="M32 10 V20 M28 16 L32 20 L36 16" fill="none" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c19:sell':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="20" width="22" height="26" rx="3" fill="#D97706" />
          <Path d="M38 33 H52 M47 28 L52 33 L47 38" fill="none" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c19:shopper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="32" cy="17" r="7" fill="#FDE6D2" />
          <Path d="M21 48 C21 32 43 32 43 48 Z" fill="#DB2777" />
          <Rect x="11" y="34" width="9" height="14" rx="2" fill="#0284C7" />
          <Rect x="44" y="34" width="9" height="14" rx="2" fill="#F59E0B" />
        </Svg>
      );
    case 'c19:choose':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="12" y="16" width="16" height="16" rx="3" fill="#CBD5E1" />
          <Rect x="36" y="16" width="16" height="16" rx="3" fill="#2563EB" />
          <Path d="M39 24 L43 28 L49 20" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M44 48 V36 M39 41 L44 36 L49 41" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c19:compare':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="10" y="18" width="18" height="28" rx="4" fill="#0284C7" />
          <Rect x="36" y="18" width="18" height="28" rx="4" fill="#16A34A" />
          <SvgText x="32" y="36" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">
            VS
          </SvgText>
        </Svg>
      );
    case 'c19:order':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="18" y="12" width="28" height="38" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
          <Line x1="24" y1="23" x2="40" y2="23" stroke="#0F766E" strokeWidth="2.5" />
          <Line x1="24" y1="31" x2="40" y2="31" stroke="#64748B" strokeWidth="2" />
          <Path d="M26 42 L31 46 L40 37" fill="none" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c19:delivery':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="10" y="20" width="28" height="22" rx="3" fill="#EA580C" />
          <Path d="M38 26 H48 L54 34 V42 H38 Z" fill="#F59E0B" />
          <Circle cx="18" cy="45" r="4.5" fill="#1E293B" />
          <Circle cx="46" cy="45" r="4.5" fill="#1E293B" />
        </Svg>
      );
    case 'c19:package':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="16" width="36" height="32" rx="4" fill="#D97706" />
          <Rect x="27" y="16" width="10" height="32" fill="#FDE68A" />
          <Line x1="14" y1="30" x2="50" y2="30" stroke="#92400E" strokeWidth="2" />
        </Svg>
      );
    case 'c19:gift_wrap':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Rect x="14" y="22" width="36" height="28" rx="4" fill="#EC4899" />
          <Rect x="29" y="22" width="6" height="28" fill="#FACC15" />
          <Rect x="14" y="33" width="36" height="6" fill="#FACC15" />
          <Circle cx="27" cy="18" r="5" fill="#FACC15" />
          <Circle cx="37" cy="18" r="5" fill="#FACC15" />
        </Svg>
      );
    case 'c19:ribbon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Ellipse cx="22" cy="26" rx="10" ry="7" fill="#E11D48" />
          <Ellipse cx="42" cy="26" rx="10" ry="7" fill="#E11D48" />
          <Circle cx="32" cy="26" r="4" fill="#9F1239" />
          <Path d="M30 29 L22 50 M34 29 L42 50" fill="none" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'c19:paper_bag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M24 20 C24 12 40 12 40 20" fill="none" stroke="#78350F" strokeWidth="3" />
          <Path d="M16 20 H48 L51 50 H13 Z" fill="#D97706" />
        </Svg>
      );
    case 'c19:refund':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="34" r="14" fill="#16A34A" />
          <SvgText x="32" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            $
          </SvgText>
          <Path d="M16 20 A18 18 0 0 1 48 20 M14 14 V22 H22" fill="none" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c19:return':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M18 24 H40 A11 11 0 0 1 40 46 H22" fill="none" stroke="#0369A1" strokeWidth="4.5" strokeLinecap="round" />
          <Path d="M24 17 L16 24 L24 31" fill="none" stroke="#0369A1" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c19:exchange':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M16 24 H46 M40 18 L46 24 L40 30" fill="none" stroke="#6D28D9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M48 40 H18 M24 34 L18 40 L24 46" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c19:warranty':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M32 12 L48 18 V32 C48 43 38 49 32 52 C26 49 16 43 16 32 V18 Z" fill="#2563EB" />
          <Path d="M24 32 L30 38 L41 26" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c19:open':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 22 L32 12 L42 22" fill="none" stroke="#475569" strokeWidth="2.5" />
          <Rect x="10" y="22" width="44" height="26" rx="5" fill="#16A34A" />
          <SvgText x="32" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
            OPEN
          </SvgText>
        </Svg>
      );
    case 'c19:closed':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M22 22 L32 12 L42 22" fill="none" stroke="#475569" strokeWidth="2.5" />
          <Rect x="10" y="22" width="44" height="26" rx="5" fill="#DC2626" />
          <SvgText x="32" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
            CLOSED
          </SvgText>
        </Svg>
      );

    // =========================================================================
    // CATEGORY 20: MONEY & BANK (50 bespoke vector graphics)
    // =========================================================================
    case 'c20:money':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="10" y="20" width="38" height="22" rx="4" fill="#16A34A" />
          <Circle cx="29" cy="31" r="6" fill="#DCFCE7" />
          <Circle cx="46" cy="40" r="10" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
        </Svg>
      );
    case 'c20:cash':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="12" y="18" width="40" height="20" rx="3" fill="#4D7C0F" />
          <Rect x="12" y="26" width="40" height="20" rx="3" fill="#65A30D" stroke="#FFFFFF" strokeWidth="1.5" />
          <Circle cx="32" cy="36" r="5" fill="#ECFCCB" />
        </Svg>
      );
    case 'c20:bill':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="10" y="19" width="44" height="26" rx="4" fill="#15803D" />
          <Rect x="15" y="24" width="34" height="16" rx="2" fill="#22C55E" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            20
          </SvgText>
        </Svg>
      );
    case 'c20:coin':
      return <CoinTile size={size} bg="#FEFCE8" rim="#B45309" face="#FACC15" label="1" />;
    case 'c20:penny':
      return <CoinTile size={size} bg="#FFF7ED" rim="#9A3412" face="#EA580C" label="1c" r={15} />;
    case 'c20:nickel':
      return <CoinTile size={size} bg="#F1F5F9" rim="#475569" face="#CBD5E1" label="5c" r={17} />;
    case 'c20:dime':
      return <CoinTile size={size} bg="#E2E8F0" rim="#334155" face="#E2E8F0" label="10c" r={14} />;
    case 'c20:dollar':
      return <CoinTile size={size} bg="#ECFDF5" rim="#15803D" face="#22C55E" label="$" />;
    case 'c20:cent':
      return <CoinTile size={size} bg="#FEF3C7" rim="#B45309" face="#FDE68A" label="c" />;
    case 'c20:pound':
      return <CoinTile size={size} bg="#EFF6FF" rim="#1E40AF" face="#93C5FD" label="GBP" />;
    case 'c20:euro':
      return <CoinTile size={size} bg="#E8F3FA" rim="#0369A1" face="#BAE6FD" label="EUR" />;
    case 'c20:currency':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="24" cy="24" r="10" fill="#16A34A" />
          <SvgText x="24" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            $
          </SvgText>
          <Circle cx="40" cy="40" r="10" fill="#0369A1" />
          <SvgText x="40" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
            EUR
          </SvgText>
        </Svg>
      );
    case 'c20:wallet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="18" width="40" height="28" rx="6" fill="#78350F" />
          <Rect x="36" y="27" width="16" height="10" rx="3" fill="#B45309" />
          <Circle cx="42" cy="32" r="2.2" fill="#FACC15" />
        </Svg>
      );
    case 'c20:purse':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="29" cy="18" r="3" fill="#F59E0B" />
          <Circle cx="35" cy="18" r="3" fill="#F59E0B" />
          <Path d="M18 22 H46 C50 34 48 48 32 48 C16 48 14 34 18 22 Z" fill="#DB2777" />
        </Svg>
      );
    case 'c20:piggy_bank':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Ellipse cx="32" cy="34" rx="17" ry="13" fill="#F472B6" />
          <Circle cx="48" cy="33" r="5" fill="#EC4899" />
          <Line x1="27" y1="22" x2="37" y2="22" stroke="#9D174D" strokeWidth="3" strokeLinecap="round" />
          <Rect x="22" y="45" width="5" height="6" rx="1.5" fill="#DB2777" />
          <Rect x="36" y="45" width="5" height="6" rx="1.5" fill="#DB2777" />
          <Circle cx="32" cy="14" r="4" fill="#FACC15" />
        </Svg>
      );
    case 'c20:card':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="10" y="18" width="44" height="28" rx="5" fill="#2563EB" />
          <Rect x="10" y="25" width="44" height="5" fill="#1E293B" />
          <Rect x="16" y="34" width="9" height="7" rx="1.5" fill="#FACC15" />
        </Svg>
      );
    case 'c20:credit_card':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="10" y="18" width="44" height="28" rx="5" fill="#D97706" />
          <Rect x="16" y="26" width="9" height="7" rx="1.5" fill="#FEF9C3" />
          <Circle cx="43" cy="37" r="4" fill="#DC2626" />
          <Circle cx="47" cy="37" r="4" fill="#FACC15" opacity={0.85} />
        </Svg>
      );
    case 'c20:debit_card':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="10" y="18" width="44" height="28" rx="5" fill="#0F766E" />
          <Rect x="16" y="26" width="9" height="7" rx="1.5" fill="#FACC15" />
          <SvgText x="41" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800">
            DEBIT
          </SvgText>
        </Svg>
      );
    case 'c20:pin_code':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="16" y="14" width="32" height="36" rx="5" fill="#334155" />
          <Rect x="21" y="19" width="22" height="8" rx="2" fill="#FFFFFF" />
          <Circle cx="24" cy="35" r="2.5" fill="#38BDF8" />
          <Circle cx="32" cy="35" r="2.5" fill="#38BDF8" />
          <Circle cx="40" cy="35" r="2.5" fill="#38BDF8" />
          <Circle cx="24" cy="43" r="2.5" fill="#38BDF8" />
          <Circle cx="32" cy="43" r="2.5" fill="#38BDF8" />
          <Circle cx="40" cy="43" r="2.5" fill="#16A34A" />
        </Svg>
      );
    case 'c20:tap_pay':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="12" y="24" width="28" height="20" rx="4" fill="#0284C7" />
          <Path d="M44 26 Q49 32 44 38" fill="none" stroke="#0F766E" strokeWidth="2.8" strokeLinecap="round" />
          <Path d="M49 20 Q57 32 49 44" fill="none" stroke="#0F766E" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c20:bank':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Path d="M10 24 L32 12 L54 24 Z" fill="#4D7C0F" />
          <Rect x="16" y="24" width="5" height="22" fill="#65A30D" />
          <Rect x="29.5" y="24" width="5" height="22" fill="#65A30D" />
          <Rect x="43" y="24" width="5" height="22" fill="#65A30D" />
          <Rect x="10" y="46" width="44" height="6" rx="2" fill="#3F6212" />
        </Svg>
      );
    case 'c20:atm':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="10" width="32" height="44" rx="4" fill="#1E293B" />
          <Rect x="21" y="15" width="22" height="14" rx="2" fill="#38BDF8" />
          <Rect x="24" y="34" width="16" height="4" fill="#94A3B8" />
          <Rect x="26" y="38" width="12" height="12" fill="#16A34A" />
        </Svg>
      );
    case 'c20:teller':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="19" r="8" fill="#FDE6D2" />
          <Path d="M18 38 C18 28 46 28 46 38 Z" fill="#1E3A8A" />
          <Rect x="12" y="38" width="40" height="12" rx="2" fill="#94A3B8" />
          <Rect x="22" y="41" width="20" height="4" rx="1" fill="#FFFFFF" />
        </Svg>
      );
    case 'c20:account':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="14" y="14" width="36" height="36" rx="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.4" />
          <Circle cx="32" cy="27" r="6" fill="#0F766E" />
          <Path d="M22 44 C22 36 42 36 42 44 Z" fill="#14B8A6" />
        </Svg>
      );
    case 'c20:balance':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="12" y="16" width="40" height="32" rx="6" fill="#0369A1" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
            $500
          </SvgText>
        </Svg>
      );
    case 'c20:deposit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="16" y="34" width="32" height="16" rx="4" fill="#047857" />
          <Circle cx="32" cy="22" r="9" fill="#FACC15" />
          <Path d="M32 22 V34 M27 29 L32 34 L37 29" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c20:withdraw':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="16" y="14" width="32" height="16" rx="4" fill="#334155" />
          <Rect x="22" y="28" width="20" height="22" rx="2" fill="#16A34A" />
          <Path d="M32 48 V36 M27 43 L32 48 L37 43" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c20:transfer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="10" y="22" width="14" height="20" rx="3" fill="#0369A1" />
          <Rect x="40" y="22" width="14" height="20" rx="3" fill="#16A34A" />
          <Path d="M26 32 H38 M34 27 L39 32 L34 37" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c20:safe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="12" y="14" width="40" height="36" rx="5" fill="#475569" />
          <Rect x="17" y="19" width="30" height="26" rx="3" fill="#CBD5E1" />
          <Circle cx="34" cy="32" r="7" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c20:vault':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E2E8F0" />
          <Circle cx="32" cy="32" r="20" fill="#334155" stroke="#64748B" strokeWidth="3" />
          <Circle cx="32" cy="32" r="7" fill="#FACC15" />
          <Line x1="32" y1="15" x2="32" y2="25" stroke="#FFFFFF" strokeWidth="2.5" />
          <Line x1="32" y1="39" x2="32" y2="49" stroke="#FFFFFF" strokeWidth="2.5" />
          <Line x1="15" y1="32" x2="25" y2="32" stroke="#FFFFFF" strokeWidth="2.5" />
          <Line x1="39" y1="32" x2="49" y2="32" stroke="#FFFFFF" strokeWidth="2.5" />
        </Svg>
      );
    case 'c20:save':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="20" y="18" width="24" height="32" rx="6" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
          <Rect x="22" y="13" width="20" height="5" rx="2" fill="#0369A1" />
          <Circle cx="32" cy="35" r="6" fill="#FACC15" />
          <Circle cx="28" cy="43" r="5" fill="#F59E0B" />
        </Svg>
      );
    case 'c20:spend':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="16" y="16" width="26" height="18" rx="4" fill="#78350F" />
          <Path d="M40 30 L50 44 M44 46 L52 46 L52 38" fill="none" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c20:earn':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="12" y="20" width="40" height="24" rx="4" fill="#16A34A" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
            +$50
          </SvgText>
        </Svg>
      );
    case 'c20:pay':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="12" y="20" width="40" height="24" rx="6" fill="#0369A1" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
            PAY
          </SvgText>
        </Svg>
      );
    case 'c20:change':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Circle cx="24" cy="36" r="10" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          <Circle cx="40" cy="30" r="8" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <Circle cx="36" cy="43" r="6" fill="#EA580C" />
        </Svg>
      );
    case 'c20:tip':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="20" y="22" width="24" height="30" rx="5" fill="#BAE6FD" stroke="#0F766E" strokeWidth="2.2" />
          <SvgText x="32" y="42" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="800">
            TIP
          </SvgText>
        </Svg>
      );
    case 'c20:tax':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="16" y="12" width="32" height="40" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <SvgText x="32" y="38" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="800">
            TAX
          </SvgText>
        </Svg>
      );
    case 'c20:fee':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="12" y="18" width="40" height="28" rx="6" fill="#EA580C" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
            FEE
          </SvgText>
        </Svg>
      );
    case 'c20:debt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="12" y="18" width="40" height="28" rx="6" fill="#991B1B" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
            -$20
          </SvgText>
        </Svg>
      );
    case 'c20:loan':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M16 32 L32 18 L48 32 V48 H16 Z" fill="#0369A1" />
          <SvgText x="32" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            $
          </SvgText>
        </Svg>
      );
    case 'c20:borrow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Circle cx="32" cy="24" r="10" fill="#FACC15" />
          <Path d="M14 44 H44 M38 38 L44 44 L38 50" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c20:lend':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="24" r="10" fill="#16A34A" />
          <Path d="M50 44 H20 M26 38 L20 44 L26 50" fill="none" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c20:interest':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="32" r="18" fill="#047857" />
          <SvgText x="32" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            +5%
          </SvgText>
        </Svg>
      );
    case 'c20:budget':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="18" fill="#0284C7" />
          <Path d="M32 32 V14 A18 18 0 0 1 50 32 Z" fill="#FACC15" />
          <Path d="M32 32 L50 32 A18 18 0 0 1 32 50 Z" fill="#16A34A" />
        </Svg>
      );
    case 'c20:invoice':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="16" y="12" width="32" height="40" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="2.2" />
          <SvgText x="32" y="26" textAnchor="middle" fill="#0369A1" fontSize="9.5" fontWeight="800">
            BILL
          </SvgText>
          <Line x1="22" y1="34" x2="42" y2="34" stroke="#94A3B8" strokeWidth="2.2" />
          <Line x1="22" y1="42" x2="42" y2="42" stroke="#16A34A" strokeWidth="2.5" />
        </Svg>
      );
    case 'c20:checkbook':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="10" y="20" width="44" height="24" rx="3" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Rect x="10" y="20" width="8" height="24" fill="#0369A1" />
          <Line x1="22" y1="29" x2="46" y2="29" stroke="#64748B" strokeWidth="2" />
          <Line x1="30" y1="37" x2="46" y2="37" stroke="#0369A1" strokeWidth="2" />
        </Svg>
      );
    case 'c20:donate':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M32 36 s-13-8-13-16 a7 7 0 0 1 13-4 a7 7 0 0 1 13 4 c0 8-13 16-13 16Z" fill="#E11D48" />
          <Rect x="16" y="42" width="32" height="8" rx="4" fill="#F59E0B" />
        </Svg>
      );
    case 'c20:profit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M12 46 L26 32 L36 38 L52 16" fill="none" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M43 16 H52 V25" fill="none" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c20:rich':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="14" y="26" width="36" height="22" rx="4" fill="#92400E" />
          <Path d="M14 26 C14 16 50 16 50 26 Z" fill="#FACC15" />
          <Rect x="29" y="24" width="6" height="8" rx="1" fill="#1E293B" />
        </Svg>
      );
    case 'c20:poor':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M16 18 H48 V36 C48 45 40 50 32 50 C24 50 16 45 16 36 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2.2" />
          <Line x1="25" y1="26" x2="39" y2="40" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <Line x1="39" y1="26" x2="25" y2="40" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 21: TOWN & BUILDINGS (50 bespoke vector graphics)
    // =========================================================================
    case 'c21:town':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Path d="M10 32 L20 22 L30 32 V50 H10 Z" fill="#EA580C" />
          <Path d="M30 28 L42 18 L54 28 V50 H30 Z" fill="#0F766E" />
          <Rect x="17" y="40" width="6" height="10" fill="#FFFFFF" />
          <Rect x="39" y="38" width="6" height="12" fill="#FFFFFF" />
        </Svg>
      );
    case 'c21:city':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="10" y="26" width="12" height="26" fill="#0369A1" />
          <Rect x="24" y="14" width="16" height="38" fill="#1E3A8A" />
          <Rect x="42" y="22" width="12" height="30" fill="#0284C7" />
          <Rect x="28" y="20" width="3" height="4" fill="#FDE047" />
          <Rect x="33" y="20" width="3" height="4" fill="#FDE047" />
          <Rect x="28" y="28" width="3" height="4" fill="#FDE047" />
        </Svg>
      );
    case 'c21:village':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M8 44 Q24 28 40 44 Z" fill="#22C55E" />
          <Path d="M22 36 L34 26 L46 36 V50 H22 Z" fill="#FFFFFF" stroke="#78350F" strokeWidth="1.8" />
          <Path d="M20 36 L34 24 L48 36 Z" fill="#B45309" />
        </Svg>
      );
    case 'c21:street':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M10 52 L24 14 H40 L54 52 Z" fill="#334155" />
          <Line x1="32" y1="20" x2="32" y2="28" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          <Line x1="32" y1="36" x2="32" y2="46" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c21:sidewalk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E2E8F0" />
          <Rect x="10" y="34" width="44" height="16" rx="2" fill="#94A3B8" />
          <Rect x="10" y="24" width="44" height="10" fill="#CBD5E1" />
          <Line x1="25" y1="24" x2="25" y2="34" stroke="#64748B" strokeWidth="2" />
          <Line x1="40" y1="24" x2="40" y2="34" stroke="#64748B" strokeWidth="2" />
        </Svg>
      );
    case 'c21:square':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="14" width="36" height="36" rx="4" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <Circle cx="32" cy="32" r="9" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c21:park':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="19" y="32" width="4" height="16" fill="#78350F" />
          <Circle cx="21" cy="24" r="10" fill="#16A34A" />
          <Rect x="32" y="38" width="20" height="4" rx="1" fill="#B45309" />
          <Line x1="35" y1="42" x2="35" y2="48" stroke="#78350F" strokeWidth="2.5" />
          <Line x1="49" y1="42" x2="49" y2="48" stroke="#78350F" strokeWidth="2.5" />
        </Svg>
      );
    case 'c21:playground':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="16" y1="20" x2="16" y2="50" stroke="#1E293B" strokeWidth="3.5" />
          <Path d="M16 24 L48 48" fill="none" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
          <Line x1="10" y1="30" x2="16" y2="30" stroke="#1E293B" strokeWidth="2" />
          <Line x1="10" y1="40" x2="16" y2="40" stroke="#1E293B" strokeWidth="2" />
        </Svg>
      );
    case 'c21:fountain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="14" y="42" width="36" height="8" rx="4" fill="#64748B" />
          <Rect x="28" y="28" width="8" height="14" fill="#94A3B8" />
          <Path d="M32 28 Q24 12 16 26" fill="none" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
          <Path d="M32 28 Q40 12 48 26" fill="none" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c21:statue':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="20" y="38" width="24" height="14" rx="2" fill="#64748B" />
          <Circle cx="32" cy="18" r="5" fill="#0F766E" />
          <Rect x="27" y="24" width="10" height="14" rx="3" fill="#0F766E" />
        </Svg>
      );
    case 'c21:school':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M12 28 L32 14 L52 28 V52 H12 Z" fill="#DC2626" />
          <Circle cx="32" cy="24" r="4" fill="#FFFFFF" />
          <Rect x="26" y="38" width="12" height="14" fill="#78350F" />
        </Svg>
      );
    case 'c21:university':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M10 26 L32 12 L54 26 Z" fill="#1E3A8A" />
          <Rect x="16" y="26" width="5" height="20" fill="#93C5FD" />
          <Rect x="29.5" y="26" width="5" height="20" fill="#93C5FD" />
          <Rect x="43" y="26" width="5" height="20" fill="#93C5FD" />
          <Rect x="10" y="46" width="44" height="6" fill="#1E293B" />
        </Svg>
      );
    case 'c21:library':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="16" width="40" height="34" rx="3" fill="#B45309" />
          <Rect x="18" y="24" width="7" height="18" fill="#DC2626" />
          <Rect x="28" y="22" width="7" height="20" fill="#0284C7" />
          <Rect x="38" y="25" width="7" height="17" fill="#16A34A" />
        </Svg>
      );
    case 'c21:museum':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M10 26 L32 13 L54 26 Z" fill="#6D28D9" />
          <Rect x="14" y="26" width="36" height="22" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2" />
          <Rect x="27" y="34" width="10" height="14" rx="4" fill="#6D28D9" />
        </Svg>
      );
    case 'c21:theater':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="12" y="16" width="40" height="34" rx="4" fill="#991B1B" />
          <Path d="M12 16 Q26 30 12 46 Z" fill="#DC2626" />
          <Path d="M52 16 Q38 30 52 46 Z" fill="#DC2626" />
          <Circle cx="32" cy="34" r="6" fill="#FACC15" />
        </Svg>
      );
    case 'c21:cinema':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Rect x="14" y="16" width="36" height="12" rx="2" fill="#FACC15" />
          <Rect x="16" y="28" width="32" height="22" fill="#334155" />
          <Path d="M28 33 L39 39 L28 45 Z" fill="#FFFFFF" />
        </Svg>
      );
    case 'c21:stadium':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Ellipse cx="32" cy="34" rx="22" ry="13" fill="#475569" />
          <Ellipse cx="32" cy="32" rx="14" ry="7" fill="#16A34A" />
        </Svg>
      );
    case 'c21:gym':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="14" y="18" width="36" height="32" rx="4" fill="#EA580C" />
          <Line x1="22" y1="34" x2="42" y2="34" stroke="#FFFFFF" strokeWidth="3.5" />
          <Rect x="19" y="28" width="4" height="12" rx="1" fill="#FFFFFF" />
          <Rect x="41" y="28" width="4" height="12" rx="1" fill="#FFFFFF" />
        </Svg>
      );
    case 'c21:pool':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="12" y="22" width="40" height="26" rx="6" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
          <Path d="M18 35 Q25 31 32 35 Q39 39 46 35" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="42" y1="14" x2="42" y2="26" stroke="#475569" strokeWidth="2.5" />
        </Svg>
      );
    case 'c21:post_office':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="14" y="18" width="36" height="32" rx="4" fill="#2563EB" />
          <Rect x="22" y="26" width="20" height="14" rx="2" fill="#FFFFFF" />
          <Path d="M22 26 L32 34 L42 26" fill="none" stroke="#2563EB" strokeWidth="2" />
        </Svg>
      );
    case 'c21:city_hall':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M22 24 A10 10 0 0 1 42 24 Z" fill="#FACC15" />
          <Rect x="14" y="24" width="36" height="26" rx="2" fill="#0369A1" />
          <Rect x="27" y="36" width="10" height="14" fill="#FFFFFF" />
        </Svg>
      );
    case 'c21:police_station':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="14" y="16" width="36" height="34" rx="4" fill="#1E3A8A" />
          <Path d="M32 22 L38 25 V31 C38 35 32 38 32 38 C32 38 26 35 26 31 V25 Z" fill="#FACC15" />
        </Svg>
      );
    case 'c21:fire_station':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="12" y="18" width="40" height="32" rx="4" fill="#DC2626" />
          <Rect x="20" y="30" width="24" height="20" rx="2" fill="#F8FAFC" />
          <Line x1="20" y1="36" x2="44" y2="36" stroke="#94A3B8" strokeWidth="2" />
          <Line x1="20" y1="43" x2="44" y2="43" stroke="#94A3B8" strokeWidth="2" />
        </Svg>
      );
    case 'c21:courthouse':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="16" width="36" height="34" rx="3" fill="#92400E" />
          <Line x1="22" y1="28" x2="42" y2="28" stroke="#FACC15" strokeWidth="2.5" />
          <Line x1="32" y1="22" x2="32" y2="42" stroke="#FACC15" strokeWidth="2.5" />
          <Circle cx="23" cy="35" r="3.5" fill="#FDE047" />
          <Circle cx="41" cy="35" r="3.5" fill="#FDE047" />
        </Svg>
      );
    case 'c21:embassy':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Line x1="20" y1="10" x2="20" y2="50" stroke="#334155" strokeWidth="2.5" />
          <Rect x="20" y="12" width="16" height="10" fill="#0F766E" />
          <Rect x="26" y="28" width="24" height="22" rx="2" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
        </Svg>
      );
    case 'c21:factory':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="40" y="12" width="8" height="22" fill="#475569" />
          <Path d="M12 50 V26 L24 34 V26 L36 34 V50 Z" fill="#334155" />
          <Rect x="36" y="34" width="16" height="16" fill="#334155" />
          <Circle cx="44" cy="8" r="3" fill="#CBD5E1" />
        </Svg>
      );
    case 'c21:warehouse':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M10 26 L32 14 L54 26 V50 H10 Z" fill="#64748B" />
          <Rect x="20" y="30" width="24" height="20" fill="#F59E0B" />
          <Line x1="20" y1="37" x2="44" y2="37" stroke="#78350F" strokeWidth="2" />
          <Line x1="20" y1="43" x2="44" y2="43" stroke="#78350F" strokeWidth="2" />
        </Svg>
      );
    case 'c21:skyscraper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Line x1="32" y1="8" x2="32" y2="16" stroke="#0369A1" strokeWidth="2.5" />
          <Rect x="21" y="16" width="22" height="36" rx="2" fill="#0284C7" />
          <Line x1="27" y1="22" x2="27" y2="48" stroke="#BAE6FD" strokeWidth="2" />
          <Line x1="37" y1="22" x2="37" y2="48" stroke="#BAE6FD" strokeWidth="2" />
        </Svg>
      );
    case 'c21:tower':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M26 52 L29 18 H35 L38 52 Z" fill="#475569" />
          <Circle cx="32" cy="18" r="6" fill="#0369A1" />
          <Line x1="32" y1="8" x2="32" y2="13" stroke="#0369A1" strokeWidth="2.5" />
        </Svg>
      );
    case 'c21:castle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="12" y="22" width="10" height="28" fill="#64748B" />
          <Rect x="42" y="22" width="10" height="28" fill="#64748B" />
          <Rect x="22" y="28" width="20" height="22" fill="#94A3B8" />
          <Path d="M12 22 L17 12 L22 22 Z" fill="#6D28D9" />
          <Path d="M42 22 L47 12 L52 22 Z" fill="#6D28D9" />
          <Rect x="28" y="38" width="8" height="12" rx="4" fill="#1E293B" />
        </Svg>
      );
    case 'c21:palace':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M22 26 A10 10 0 0 1 42 26 Z" fill="#F59E0B" />
          <Rect x="12" y="26" width="40" height="24" rx="2" fill="#FFFFFF" stroke="#B45309" strokeWidth="2" />
          <Rect x="27" y="38" width="10" height="12" fill="#B45309" />
        </Svg>
      );
    case 'c21:monument':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M27 46 L29 14 L32 10 L35 14 L37 46 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
          <Rect x="20" y="46" width="24" height="6" rx="1.5" fill="#475569" />
        </Svg>
      );
    case 'c21:church':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Line x1="32" y1="8" x2="32" y2="16" stroke="#1E40AF" strokeWidth="2.5" />
          <Line x1="29" y1="11" x2="35" y2="11" stroke="#1E40AF" strokeWidth="2.5" />
          <Path d="M16 28 L32 16 L48 28 V50 H16 Z" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="2" />
          <Rect x="28" y="38" width="8" height="12" rx="4" fill="#92400E" />
        </Svg>
      );
    case 'c21:temple':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M16 22 Q32 14 48 22 Z" fill="#EA580C" />
          <Path d="M12 32 Q32 24 52 32 Z" fill="#C2410C" />
          <Rect x="18" y="32" width="28" height="18" fill="#FDBA74" />
          <Rect x="27" y="40" width="10" height="10" fill="#7C2D12" />
        </Svg>
      );
    case 'c21:mosque':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 28 C22 14 42 14 42 28 Z" fill="#0F766E" />
          <Rect x="14" y="28" width="36" height="22" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <Rect x="46" y="14" width="6" height="36" fill="#0F766E" />
        </Svg>
      );
    case 'c21:zoo':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Path d="M12 30 A20 14 0 0 1 52 30" fill="none" stroke="#15803D" strokeWidth="5" />
          <Rect x="14" y="30" width="6" height="20" fill="#78350F" />
          <Rect x="44" y="30" width="6" height="20" fill="#78350F" />
          <SvgText x="32" y="27" textAnchor="middle" fill="#15803D" fontSize="11" fontWeight="800">
            ZOO
          </SvgText>
        </Svg>
      );
    case 'c21:aquarium':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="12" y="16" width="40" height="32" rx="6" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
          <Ellipse cx="30" cy="32" rx="9" ry="5" fill="#FACC15" />
          <Path d="M39 32 L45 27 V37 Z" fill="#FACC15" />
        </Svg>
      );
    case 'c21:circus':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M10 34 L32 14 L54 34 Z" fill="#DC2626" />
          <Path d="M22 34 L32 14 L42 34 Z" fill="#FFFFFF" />
          <Rect x="14" y="34" width="36" height="16" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
          <Rect x="27" y="40" width="10" height="10" fill="#1E293B" />
        </Svg>
      );
    case 'c21:restaurant':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="14" y="16" width="36" height="34" rx="5" fill="#C2410C" />
          <Circle cx="32" cy="33" r="10" fill="#FFFFFF" />
          <Line x1="19" y1="26" x2="19" y2="40" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="45" y1="26" x2="45" y2="40" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c21:cafe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M22 28 H40 L38 44 H24 Z" fill="#78350F" />
          <Path d="M40 31 H45 C47 31 47 39 45 39 H39" fill="none" stroke="#78350F" strokeWidth="2.8" />
          <Path d="M26 20 Q28 14 25 11" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
          <Path d="M35 20 Q37 14 34 11" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c21:barber_shop':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="25" y="12" width="14" height="40" rx="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <Line x1="25" y1="22" x2="39" y2="28" stroke="#DC2626" strokeWidth="4" />
          <Line x1="25" y1="34" x2="39" y2="40" stroke="#2563EB" strokeWidth="4" />
        </Svg>
      );
    case 'c21:laundromat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="16" y="14" width="32" height="36" rx="4" fill="#0284C7" />
          <Circle cx="32" cy="35" r="9" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <SvgText x="32" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800">
            WASH
          </SvgText>
        </Svg>
      );
    case 'c21:gas_station':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="18" y="16" width="22" height="34" rx="3" fill="#DC2626" />
          <Rect x="22" y="21" width="14" height="9" rx="1.5" fill="#FFFFFF" />
          <Path d="M40 24 H47 V42 C47 45 43 45 43 42 V36" fill="none" stroke="#1E293B" strokeWidth="3" />
        </Svg>
      );
    case 'c21:car_wash':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M12 46 V22 H52 V46" fill="none" stroke="#0284C7" strokeWidth="5" />
          <Circle cx="24" cy="28" r="4" fill="#FFFFFF" />
          <Circle cx="40" cy="28" r="4" fill="#FFFFFF" />
          <Rect x="20" y="36" width="24" height="10" rx="3" fill="#DC2626" />
        </Svg>
      );
    case 'c21:streetlight':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Path d="M26 52 V22 C26 15 38 15 40 20" fill="none" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
          <Circle cx="40" cy="24" r="6" fill="#FACC15" />
        </Svg>
      );
    case 'c21:hydrant':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="24" y="20" width="16" height="28" rx="4" fill="#DC2626" />
          <Path d="M24 20 C24 13 40 13 40 20 Z" fill="#991B1B" />
          <Rect x="18" y="28" width="6" height="6" rx="1" fill="#94A3B8" />
          <Rect x="40" y="28" width="6" height="6" rx="1" fill="#94A3B8" />
        </Svg>
      );
    case 'c21:phone_booth':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="21" y="12" width="22" height="40" rx="4" fill="#DC2626" />
          <Rect x="25" y="22" width="14" height="20" rx="1" fill="#BAE6FD" />
        </Svg>
      );
    case 'c21:kiosk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M16 24 L20 14 H44 L48 24 Z" fill="#0F766E" />
          <Rect x="18" y="24" width="28" height="26" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <Rect x="22" y="28" width="20" height="10" fill="#BAE6FD" />
        </Svg>
      );
    case 'c21:alley':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="10" y="14" width="16" height="38" fill="#B91C1C" />
          <Rect x="38" y="14" width="16" height="38" fill="#475569" />
          <Path d="M26 52 L29 22 H35 L38 52 Z" fill="#CBD5E1" />
        </Svg>
      );
    case 'c21:downtown':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="10" y="22" width="10" height="28" fill="#0284C7" />
          <Rect x="22" y="12" width="14" height="38" fill="#0369A1" />
          <Rect x="38" y="18" width="16" height="32" fill="#1E3A8A" />
          <Line x1="8" y1="50" x2="56" y2="50" stroke="#1E293B" strokeWidth="3" />
        </Svg>
      );
    default:
      return <StoreFrontTile size={size} bg="#E7F4F2" awning="#0F766E" wall="#FFFFFF" tag="SHOP" />;
  }
};
