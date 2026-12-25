import React, { memo } from 'react';
import { WaveTileBg } from './WaveTileBg';
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Polyline,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

export const Wave09WordSvg: React.FC<{ svgKey: string; size?: number }> = memo(({
  svgKey,
  size = 56,
}) => {
  const renderIcon = () => {
    switch (svgKey) {
      // ============================================================
      // CAT 25: JOBS & WORK (50)
      // ============================================================
      case 'c25:job':
        return (
          <G>
            <Path d="M22 18 V14 Q22 11 26 11 H38 Q42 11 42 14 V18" fill="none" stroke="#4D7C0F" strokeWidth="3" strokeLinecap="round" />
            <Rect x="10" y="18" width="44" height="32" rx="6" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Path d="M10 26 Q32 33 54 26" fill="none" stroke="#92400E" strokeWidth="2" />
            <Rect x="28" y="25" width="8" height="7" rx="2" fill="#FDE047" stroke="#78350F" strokeWidth="1.5" />
            <Rect x="38" y="34" width="18" height="18" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
            <Circle cx="44" cy="41" r="2.5" fill="#4D7C0F" />
            <Line x1="42" y1="47" x2="52" y2="47" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c25:work':
        return (
          <G>
            <Circle cx="25" cy="27" r="11" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" strokeDasharray="5 3" />
            <Circle cx="25" cy="27" r="5" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
            <Circle cx="43" cy="41" r="8" fill="#65A30D" stroke="#365314" strokeWidth="2.2" strokeDasharray="4 2.5" />
            <Circle cx="43" cy="41" r="3.2" fill="#F8FAFC" stroke="#365314" strokeWidth="1.5" />
            <Path d="M36 16 L47 27 L44 30 L33 19 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="1.6" />
            <Circle cx="48" cy="14" r="4" fill="none" stroke="#334155" strokeWidth="2.5" />
          </G>
        );
      case 'c25:career':
        return (
          <G>
            <Rect x="10" y="44" width="12" height="12" rx="2" fill="#84CC16" stroke="#365314" strokeWidth="1.8" />
            <Rect x="24" y="34" width="12" height="22" rx="2" fill="#65A30D" stroke="#365314" strokeWidth="1.8" />
            <Rect x="38" y="22" width="14" height="34" rx="2" fill="#4D7C0F" stroke="#365314" strokeWidth="1.8" />
            <Path d="M12 36 L27 24 L40 12" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <Polygon points="44,7 46,12 52,12 47,15 49,20 44,17 39,20 41,15 36,12 42,12" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
          </G>
        );
      case 'c25:teacher':
        return (
          <G>
            <Rect x="24" y="10" width="32" height="24" rx="3" fill="#14532D" stroke="#92400E" strokeWidth="2.5" />
            <SvgText x="40" y="25" fontSize="9" fontWeight="bold" fill="#F8FAFC" textAnchor="middle">
              ABC
            </SvgText>
            <Circle cx="18" cy="24" r="6" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.6" />
            <Path d="M9 52 C9 40 27 40 27 52 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="1.8" />
            <Line x1="25" y1="40" x2="43" y2="27" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" />
          </G>
        );
      case 'c25:professor':
        return (
          <G>
            <Polygon points="32,8 52,15 32,22 12,15" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
            <Rect x="22" y="18" width="20" height="5" fill="#334155" />
            <Line x1="48" y1="16" x2="48" y2="28" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
            <Circle cx="32" cy="30" r="7" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.6" />
            <Circle cx="29" cy="30" r="2.2" fill="none" stroke="#1E293B" strokeWidth="1.4" />
            <Circle cx="35" cy="30" r="2.2" fill="none" stroke="#1E293B" strokeWidth="1.4" />
            <Path d="M18 54 C18 42 46 42 46 54 Z" fill="#475569" stroke="#1E293B" strokeWidth="1.8" />
            <Rect x="22" y="45" width="20" height="9" rx="1.5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.5" />
          </G>
        );
      case 'c25:principal':
        return (
          <G>
            <Circle cx="32" cy="18" r="7" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.6" />
            <Path d="M18 40 C18 29 46 29 46 40 Z" fill="#1E3A8A" stroke="#172554" strokeWidth="1.8" />
            <Polygon points="32,30 30,37 32,40 34,37" fill="#DC2626" />
            <Polygon points="12,52 17,41 47,41 52,52" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Rect x="21" y="44" width="22" height="5" rx="1" fill="#FDE047" />
          </G>
        );
      case 'c25:librarian':
        return (
          <G>
            <Circle cx="24" cy="21" r="6" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.6" />
            <Circle cx="22" cy="21" r="1.8" fill="none" stroke="#1E293B" strokeWidth="1.3" />
            <Circle cx="26" cy="21" r="1.8" fill="none" stroke="#1E293B" strokeWidth="1.3" />
            <Path d="M13 42 C13 31 35 31 35 42 Z" fill="#0F766E" stroke="#134E4A" strokeWidth="1.8" />
            <Rect x="36" y="18" width="18" height="8" rx="2" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.6" />
            <Rect x="35" y="27" width="19" height="8" rx="2" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.6" />
            <Rect x="36" y="36" width="18" height="8" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="1.6" />
            <Rect x="10" y="44" width="44" height="8" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
          </G>
        );
      case 'c25:coach':
        return (
          <G>
            <Rect x="12" y="16" width="26" height="36" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Rect x="15" y="21" width="20" height="28" fill="#15803D" />
            <Rect x="20" y="12" width="10" height="6" rx="2" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
            <Circle cx="21" cy="29" r="2.2" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
            <Line x1="25" y1="34" x2="31" y2="38" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
            <Path d="M40 24 H54 A6 6 0 1 1 46 34 L40 28 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
            <Circle cx="49" cy="29" r="2" fill="#334155" />
          </G>
        );
      case 'c25:chef':
        return (
          <G>
            <Path d="M20 28 C14 28 12 20 18 17 C19 10 27 9 32 13 C37 9 45 10 46 17 C52 20 50 28 44 28 Z" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
            <Rect x="20" y="28" width="24" height="10" rx="2" fill="#F1F5F9" stroke="#475569" strokeWidth="2" />
            <Line x1="16" y1="50" x2="48" y2="50" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M22 49 C22 41 42 41 42 49 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
            <Line x1="48" y1="50" x2="55" y2="46" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c25:baker':
        return (
          <G>
            <Path d="M16 42 C16 28 48 28 48 42 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <Line x1="25" y1="33" x2="27" y2="39" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
            <Line x1="32" y1="32" x2="32" y2="39" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
            <Line x1="39" y1="33" x2="37" y2="39" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
            <Rect x="16" y="48" width="32" height="7" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
            <Line x1="9" y1="51.5" x2="16" y2="51.5" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="48" y1="51.5" x2="55" y2="51.5" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M22 21 C18 13 46 13 42 21 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          </G>
        );
      case 'c25:waiter':
        return (
          <G>
            <Path d="M14 40 C14 23 50 23 50 40 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
            <Circle cx="32" cy="22" r="3.5" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
            <Line x1="10" y1="40" x2="54" y2="40" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <Polygon points="24,47 32,51 24,55" fill="#1E293B" />
            <Polygon points="40,47 32,51 40,55" fill="#1E293B" />
            <Circle cx="32" cy="51" r="2.2" fill="#DC2626" />
          </G>
        );
      case 'c25:barista':
        return (
          <G>
            <Path d="M17 31 H43 V43 C43 50 37 53 30 53 C23 53 17 50 17 43 Z" fill="#FFFFFF" stroke="#78350F" strokeWidth="2.2" />
            <Path d="M43 34 C49 34 49 44 43 44" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
            <Ellipse cx="30" cy="31" rx="13" ry="3.5" fill="#B45309" />
            <Circle cx="30" cy="31" r="3" fill="#FEF3C7" />
            <Path d="M24 14 H36 V22 H24 Z" fill="#64748B" stroke="#1E293B" strokeWidth="1.8" />
            <Line x1="36" y1="18" x2="52" y2="18" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="30" y1="22" x2="30" y2="27" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c25:driver':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="none" stroke="#1E293B" strokeWidth="5.5" />
            <Circle cx="32" cy="32" r="6" fill="#475569" stroke="#0F172A" strokeWidth="2" />
            <Line x1="14" y1="32" x2="26" y2="32" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <Line x1="38" y1="32" x2="50" y2="32" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <Line x1="32" y1="38" x2="32" y2="50" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <Path d="M12 24 C15 24 17 29 14 33" fill="none" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
            <Path d="M52 24 C49 24 47 29 50 33" fill="none" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c25:pilot':
        return (
          <G>
            <Path d="M13 24 L32 13 L51 24 L47 34 H17 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2" />
            <Rect x="16" y="31" width="32" height="5" fill="#FACC15" />
            <Path d="M13 36 Q32 42 51 36" fill="#0F172A" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
            <Polygon points="18,47 32,44 46,47 39,51 25,51" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
            <Circle cx="32" cy="23" r="3.5" fill="#FACC15" />
          </G>
        );
      case 'c25:flight_attendant':
        return (
          <G>
            <Path d="M21 20 H43 L41 12 H23 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="1.8" />
            <Circle cx="32" cy="27" r="7" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.6" />
            <Polygon points="24,37 32,44 40,37 44,53 20,53" fill="#0369A1" stroke="#0C4A6E" strokeWidth="1.8" />
            <Polygon points="28,36 36,36 32,44" fill="#F43F5E" />
            <Line x1="48" y1="43" x2="56" y2="43" stroke="#94A3B8" strokeWidth="2" />
          </G>
        );
      case 'c25:captain':
        return (
          <G>
            <Path d="M13 21 L32 11 L51 21 L47 30 H17 Z" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <Rect x="16" y="28" width="32" height="5" fill="#0F172A" />
            <Path d="M14 33 Q32 38 50 33" fill="#0F172A" stroke="#0F172A" strokeWidth="2" />
            <Line x1="32" y1="40" x2="32" y2="54" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="27" y1="44" x2="37" y2="44" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
            <Path d="M24 50 C24 56 40 56 40 50" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c25:sailor':
        return (
          <G>
            <Path d="M20 22 C20 12 44 12 44 22 Z" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <Rect x="18" y="20" width="28" height="6" rx="3" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="2" />
            <Polygon points="16,35 48,35 44,54 20,54" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="1.8" />
            <Polygon points="20,35 44,35 32,46" fill="#FFFFFF" />
            <Line x1="21" y1="38" x2="43" y2="38" stroke="#93C5FD" strokeWidth="1.8" />
          </G>
        );
      case 'c25:engineer':
        return (
          <G>
            <Path d="M14 31 C14 16 50 16 50 31 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Rect x="28" y="16" width="8" height="15" rx="2" fill="#FEF08A" stroke="#A16207" strokeWidth="1.5" />
            <Line x1="10" y1="31" x2="54" y2="31" stroke="#A16207" strokeWidth="3.5" strokeLinecap="round" />
            <Rect x="16" y="38" width="26" height="16" rx="2" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.8" />
            <Path d="M20 42 H36 V50 H20 Z" fill="none" stroke="#93C5FD" strokeWidth="1.5" />
            <Circle cx="46" cy="46" r="6" fill="#CBD5E1" stroke="#334155" strokeWidth="2" strokeDasharray="3 2" />
          </G>
        );
      case 'c25:architect':
        return (
          <G>
            <Rect x="10" y="14" width="44" height="36" rx="3" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
            <Polygon points="18,42 18,28 29,21 40,28 40,42" fill="none" stroke="#FFFFFF" strokeWidth="2" />
            <Rect x="26" y="33" width="6" height="9" fill="none" stroke="#93C5FD" strokeWidth="1.6" />
            <Polygon points="37,50 53,50 53,34" fill="#FDE047" stroke="#A16207" strokeWidth="1.8" />
            <Line x1="14" y1="22" x2="14" y2="46" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c25:builder':
        return (
          <G>
            <Rect x="12" y="36" width="20" height="9" rx="1.5" fill="#EA580C" stroke="#7C2D12" strokeWidth="1.6" />
            <Rect x="32" y="36" width="20" height="9" rx="1.5" fill="#C2410C" stroke="#7C2D12" strokeWidth="1.6" />
            <Rect x="22" y="27" width="20" height="9" rx="1.5" fill="#F97316" stroke="#7C2D12" strokeWidth="1.6" />
            <Rect x="12" y="45" width="40" height="9" rx="1.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.6" />
            <Polygon points="28,22 44,12 46,24" fill="#94A3B8" stroke="#334155" strokeWidth="1.6" />
            <Line x1="45" y1="16" x2="53" y2="11" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c25:carpenter':
        return (
          <G>
            <Rect x="10" y="38" width="44" height="12" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Line x1="14" y1="44" x2="48" y2="44" stroke="#92400E" strokeWidth="1.5" />
            <Polygon points="14,16 44,32 39,35 12,21" fill="#94A3B8" stroke="#334155" strokeWidth="1.8" />
            <Rect x="41" y="29" width="11" height="8" rx="2" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.8" />
            <Line x1="25" y1="13" x2="25" y2="33" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
            <Rect x="18" y="10" width="14" height="6" rx="1.5" fill="#475569" />
          </G>
        );
      case 'c25:plumber':
        return (
          <G>
            <Path d="M12 42 H30 V24 H46" fill="none" stroke="#B45309" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <Rect x="25" y="36" width="10" height="12" rx="2" fill="#F59E0B" stroke="#78350F" strokeWidth="1.6" />
            <Path d="M16 14 L26 24 L22 28 L12 18 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.8" />
            <Circle cx="13" cy="14" r="5" fill="#CBD5E1" stroke="#334155" strokeWidth="1.8" />
            <Path d="M48 34 C44 39 44 45 48 45 C52 45 52 39 48 34 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
          </G>
        );
      case 'c25:electrician':
        return (
          <G>
            <Polygon points="34,9 19,32 30,32 25,54 45,27 33,27" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
            <Path d="M12 44 L22 36" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M42 46 L52 38" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
            <Circle cx="48" cy="16" r="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          </G>
        );
      case 'c25:mechanic':
        return (
          <G>
            <Line x1="17" y1="47" x2="42" y2="22" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
            <Circle cx="45" cy="19" r="7" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
            <Line x1="45" y1="19" x2="51" y2="13" stroke="#F8FAFC" strokeWidth="4" />
            <Circle cx="16" cy="48" r="5" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
            <Circle cx="45" cy="45" r="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Circle cx="45" cy="45" r="3.5" fill="#94A3B8" />
          </G>
        );
      case 'c25:painter':
        return (
          <G>
            <Rect x="16" y="13" width="30" height="10" rx="4" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
            <Path d="M46 18 H52 V28 L31 32 V40" fill="none" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <Rect x="28" y="39" width="6" height="14" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
            <Rect x="12" y="25" width="22" height="12" rx="2" fill="#BAE6FD" fillOpacity="0.65" />
          </G>
        );
      case 'c25:farmer':
        return (
          <G>
            <Ellipse cx="32" cy="24" rx="20" ry="5" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
            <Path d="M21 23 C21 12 43 12 43 23 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Line x1="20" y1="31" x2="20" y2="54" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
            <Path d="M13 31 V40 H27 V31" fill="none" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
            <Line x1="45" y1="31" x2="45" y2="54" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
            <Ellipse cx="45" cy="36" rx="4" ry="2.2" fill="#F59E0B" />
            <Ellipse cx="45" cy="43" rx="4" ry="2.2" fill="#F59E0B" />
          </G>
        );
      case 'c25:gardener':
        return (
          <G>
            <Rect x="24" y="28" width="22" height="18" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            <Path d="M46 31 C53 31 53 43 46 43" fill="none" stroke="#14532D" strokeWidth="2.5" />
            <Line x1="24" y1="38" x2="12" y2="29" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
            <Path d="M29 28 C29 20 41 20 41 28" fill="none" stroke="#14532D" strokeWidth="2.5" />
            <Line x1="16" y1="53" x2="16" y2="41" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
            <Ellipse cx="12" cy="41" rx="4" ry="2.5" fill="#4ADE80" stroke="#15803D" strokeWidth="1.2" />
            <Ellipse cx="20" cy="41" rx="4" ry="2.5" fill="#4ADE80" stroke="#15803D" strokeWidth="1.2" />
          </G>
        );
      case 'c25:vet':
        return (
          <G>
            <Ellipse cx="24" cy="41" rx="7" ry="6" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.8" />
            <Circle cx="16" cy="31" r="3" fill="#0EA5E9" />
            <Circle cx="24" cy="28" r="3" fill="#0EA5E9" />
            <Circle cx="32" cy="31" r="3" fill="#0EA5E9" />
            <Path d="M40 16 V28 C40 34 52 34 52 28 V16" fill="none" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="46" y1="33" x2="46" y2="48" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
            <Circle cx="46" cy="50" r="4" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.8" />
          </G>
        );
      case 'c25:pharmacist':
        return (
          <G>
            <Rect x="13" y="21" width="18" height="31" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
            <Rect x="16" y="14" width="12" height="7" rx="1.5" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
            <Rect x="16" y="29" width="12" height="14" fill="#FFFFFF" />
            <Line x1="22" y1="32" x2="22" y2="40" stroke="#16A34A" strokeWidth="2.5" />
            <Line x1="18" y1="36" x2="26" y2="36" stroke="#16A34A" strokeWidth="2.5" />
            <Path d="M35 34 H53 C53 46 49 52 44 52 C39 52 35 46 35 34 Z" fill="#E2E8F0" stroke="#334155" strokeWidth="1.8" />
            <Line x1="47" y1="34" x2="54" y2="18" stroke="#64748B" strokeWidth="3.2" strokeLinecap="round" />
          </G>
        );
      case 'c25:paramedic':
        return (
          <G>
            <Rect x="12" y="18" width="40" height="32" rx="6" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <Path d="M25 18 V13 H39 V18" fill="none" stroke="#991B1B" strokeWidth="2.5" />
            <Rect x="29" y="25" width="6" height="18" rx="1" fill="#FFFFFF" />
            <Rect x="23" y="31" width="18" height="6" rx="1" fill="#FFFFFF" />
            <Polyline points="12,55 24,55 28,49 33,59 38,53 43,55 52,55" fill="none" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c25:police_officer':
        return (
          <G>
            <Path d="M14 23 L32 13 L50 23 L45 32 H19 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2" />
            <Path d="M16 32 Q32 37 48 32" fill="#0F172A" stroke="#0F172A" strokeWidth="2" />
            <Polygon points="32,39 45,42 42,54 32,57 22,54 19,42" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" />
            <Circle cx="32" cy="23" r="3" fill="#CBD5E1" />
            <SvgText x="32" y="51" fontSize="8" fontWeight="bold" fill="#78350F" textAnchor="middle">
              PD
            </SvgText>
          </G>
        );
      case 'c25:firefighter':
        return (
          <G>
            <Path d="M16 34 C16 14 48 14 48 34 L54 44 L10 44 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
            <Polygon points="27,21 37,21 35,31 29,31" fill="#FACC15" stroke="#A16207" strokeWidth="1.5" />
            <Path d="M22 49 H44 L50 46" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M12 52 Q24 50 32 54" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c25:soldier':
        return (
          <G>
            <Path d="M13 36 C13 15 51 15 51 36 L47 41 H17 Z" fill="#4D7C0F" stroke="#365314" strokeWidth="2" />
            <Path d="M20 24 Q26 19 34 25" fill="none" stroke="#365314" strokeWidth="3" strokeLinecap="round" />
            <Rect x="24" y="45" width="16" height="10" rx="3" fill="#94A3B8" stroke="#475569" strokeWidth="1.8" />
            <Circle cx="28" cy="50" r="1.5" fill="#475569" />
          </G>
        );
      case 'c25:guard':
        return (
          <G>
            <Polygon points="32,12 50,20 46,42 32,53 18,42 14,20" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Circle cx="32" cy="29" r="5" fill="#FACC15" />
            <Polygon points="29,33 35,33 37,43 27,43" fill="#FACC15" />
          </G>
        );
      case 'c25:judge':
        return (
          <G>
            <Rect x="16" y="13" width="24" height="12" rx="3" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Line x1="36" y1="22" x2="53" y2="39" stroke="#B45309" strokeWidth="4.5" strokeLinecap="round" />
            <Rect x="12" y="45" width="28" height="8" rx="2" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          </G>
        );
      case 'c25:lawyer':
        return (
          <G>
            <Line x1="32" y1="12" x2="32" y2="50" stroke="#A16207" strokeWidth="3" strokeLinecap="round" />
            <Line x1="16" y1="20" x2="48" y2="20" stroke="#A16207" strokeWidth="3" strokeLinecap="round" />
            <Path d="M11 35 H23 L17 20 Z" fill="none" stroke="#64748B" strokeWidth="1.6" />
            <Path d="M10 35 C10 41 24 41 24 35 Z" fill="#FACC15" stroke="#A16207" strokeWidth="1.6" />
            <Path d="M41 35 H53 L47 20 Z" fill="none" stroke="#64748B" strokeWidth="1.6" />
            <Path d="M40 35 C40 41 54 41 54 35 Z" fill="#FACC15" stroke="#A16207" strokeWidth="1.6" />
            <Rect x="22" y="50" width="20" height="5" rx="2" fill="#78350F" />
          </G>
        );
      case 'c25:politician':
        return (
          <G>
            <Polygon points="18,30 46,30 42,54 22,54" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Rect x="14" y="26" width="36" height="5" rx="1.5" fill="#B45309" stroke="#451A03" strokeWidth="1.5" />
            <Line x1="25" y1="26" x2="27" y2="17" stroke="#334155" strokeWidth="2" />
            <Line x1="39" y1="26" x2="37" y2="17" stroke="#334155" strokeWidth="2" />
            <Circle cx="27" cy="15" r="2.5" fill="#475569" />
            <Circle cx="37" cy="15" r="2.5" fill="#475569" />
            <Circle cx="32" cy="40" r="4" fill="#DC2626" stroke="#FACC15" strokeWidth="1.5" />
          </G>
        );
      case 'c25:scientist':
        return (
          <G>
            <Path d="M26 12 H38 V23 L49 48 C50 51 48 53 45 53 H19 C16 53 14 51 15 48 L26 23 Z" fill="#ECFDF5" stroke="#0F766E" strokeWidth="2.2" />
            <Path d="M18 42 H46 L48 48 C49 51 47 52 45 52 H19 C17 52 15 51 16 48 Z" fill="#34D399" />
            <Circle cx="28" cy="45" r="2" fill="#FFFFFF" />
            <Circle cx="37" cy="40" r="2.5" fill="#FFFFFF" />
            <Line x1="24" y1="12" x2="40" y2="12" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c25:astronaut':
        return (
          <G>
            <Circle cx="32" cy="30" r="19" fill="#F8FAFC" stroke="#475569" strokeWidth="2.2" />
            <Rect x="19" y="21" width="26" height="16" rx="7" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
            <Path d="M23 26 Q28 24 32 25" fill="none" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
            <Rect x="20" y="47" width="24" height="7" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
            <Circle cx="51" cy="14" r="2" fill="#FACC15" />
          </G>
        );
      case 'c25:artist':
        return (
          <G>
            <Path d="M14 34 C12 20 26 12 40 16 C51 20 53 33 44 37 C38 39 39 47 31 50 C21 53 15 44 14 34 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
            <Circle cx="25" cy="24" r="3.5" fill="#EF4444" />
            <Circle cx="36" cy="22" r="3.5" fill="#2563EB" />
            <Circle cx="44" cy="30" r="3.5" fill="#16A34A" />
            <Circle cx="23" cy="35" r="3.5" fill="#A855F7" />
            <Circle cx="32" cy="41" r="3.5" fill="#FFFFFF" stroke="#92400E" strokeWidth="1.5" />
            <Line x1="40" y1="53" x2="54" y2="25" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c25:photographer':
        return (
          <G>
            <Rect x="11" y="21" width="42" height="29" rx="5" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Polygon points="23,21 27,14 37,14 41,21" fill="#475569" stroke="#0F172A" strokeWidth="1.8" />
            <Circle cx="32" cy="36" r="10" fill="#0F172A" stroke="#94A3B8" strokeWidth="2.5" />
            <Circle cx="32" cy="36" r="5" fill="#38BDF8" />
            <Circle cx="34" cy="34" r="1.5" fill="#FFFFFF" />
            <Circle cx="46" cy="27" r="2" fill="#FACC15" />
          </G>
        );
      case 'c25:musician':
        return (
          <G>
            <Ellipse cx="24" cy="41" rx="11" ry="12" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Circle cx="26" cy="37" r="4" fill="#451A03" />
            <Line x1="31" y1="30" x2="49" y2="12" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            <Circle cx="50" cy="11" r="3" fill="#B45309" stroke="#451A03" strokeWidth="1.5" />
            <Circle cx="46" cy="46" r="3.5" fill="#4F46E5" />
            <Path d="M49 46 V32 L56 30 V43" fill="none" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" />
          </G>
        );
      case 'c25:singer':
        return (
          <G>
            <Rect x="25" y="12" width="14" height="22" rx="7" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
            <Line x1="25" y1="22" x2="39" y2="22" stroke="#475569" strokeWidth="2" />
            <Path d="M20 26 C20 38 44 38 44 26" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="32" y1="37" x2="32" y2="53" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="22" y1="53" x2="42" y2="53" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <Path d="M14 16 Q10 22 14 28" fill="none" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
            <Path d="M50 16 Q54 22 50 28" fill="none" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c25:actor':
        return (
          <G>
            <Path d="M11 16 H31 V29 C31 37 21 41 21 41 C21 41 11 37 11 29 Z" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
            <Path d="M16 29 Q21 34 26 29" fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
            <Path d="M33 22 H53 V35 C53 43 43 47 43 47 C43 47 33 43 33 35 Z" fill="#A855F7" stroke="#581C87" strokeWidth="2" />
            <Path d="M38 38 Q43 33 48 38" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c25:dancer':
        return (
          <G>
            <Circle cx="34" cy="14" r="5" fill="#EC4899" stroke="#831843" strokeWidth="1.6" />
            <Path d="M19 23 Q31 20 45 14" fill="none" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
            <Polygon points="28,22 36,22 41,38 22,38" fill="#F43F5E" stroke="#881337" strokeWidth="1.6" />
            <Path d="M27 38 L20 53" fill="none" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
            <Path d="M36 38 L46 49" fill="none" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
            <Ellipse cx="32" cy="54" rx="16" ry="3" fill="#FBCFE8" />
          </G>
        );
      case 'c25:writer':
        return (
          <G>
            <Rect x="13" y="16" width="28" height="38" rx="3" fill="#FFFBEB" stroke="#78350F" strokeWidth="1.8" />
            <Line x1="18" y1="24" x2="35" y2="24" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <Line x1="18" y1="31" x2="35" y2="31" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <Line x1="18" y1="38" x2="30" y2="38" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <Polygon points="34,40 49,14 54,18 39,44" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
            <Polygon points="34,40 31,47 39,44" fill="#FACC15" />
          </G>
        );
      case 'c25:journalist':
        return (
          <G>
            <Rect x="13" y="17" width="24" height="34" rx="3" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
            <Rect x="16" y="21" width="18" height="5" fill="#DC2626" />
            <Line x1="17" y1="32" x2="33" y2="32" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
            <Line x1="17" y1="39" x2="30" y2="39" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
            <Rect x="41" y="18" width="12" height="12" rx="2" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.8" />
            <Circle cx="47" cy="14" r="4.5" fill="#334155" />
            <Line x1="47" y1="30" x2="47" y2="51" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
          </G>
        );
      case 'c25:barber':
        return (
          <G>
            <Rect x="14" y="14" width="12" height="38" rx="6" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <Line x1="15" y1="22" x2="25" y2="27" stroke="#DC2626" strokeWidth="4" />
            <Line x1="15" y1="33" x2="25" y2="38" stroke="#2563EB" strokeWidth="4" />
            <Line x1="15" y1="43" x2="25" y2="48" stroke="#DC2626" strokeWidth="4" />
            <Line x1="34" y1="39" x2="51" y2="17" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            <Line x1="49" y1="39" x2="33" y2="17" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            <Circle cx="33" cy="43" r="4.5" fill="none" stroke="#DC2626" strokeWidth="2.5" />
            <Circle cx="50" cy="43" r="4.5" fill="none" stroke="#DC2626" strokeWidth="2.5" />
          </G>
        );
      case 'c25:cleaner':
        return (
          <G>
            <Line x1="20" y1="12" x2="28" y2="39" stroke="#D97706" strokeWidth="3.2" strokeLinecap="round" />
            <Polygon points="18,40 38,37 42,51 15,54" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Polygon points="39,34 53,34 50,52 42,52" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
            <Circle cx="44" cy="28" r="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
            <Circle cx="50" cy="25" r="2.2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
          </G>
        );
      case 'c25:postman':
        return (
          <G>
            <Rect x="14" y="24" width="36" height="24" rx="4" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
            <Polyline points="15,25 32,38 49,25" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
            <Path d="M18 16 H46 L42 21 H22 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="1.8" />
            <Rect x="39" y="28" width="7" height="7" rx="1" fill="#FACC15" />
          </G>
        );

      // ============================================================
      // CAT 26: OFFICE & MEETINGS (50)
      // ============================================================
      case 'c26:office':
        return (
          <G>
            <Rect x="16" y="10" width="32" height="44" rx="3" fill="#6D28D9" stroke="#4C1D95" strokeWidth="2" />
            <Rect x="21" y="16" width="6" height="6" fill="#DDD6FE" />
            <Rect x="30" y="16" width="6" height="6" fill="#DDD6FE" />
            <Rect x="39" y="16" width="5" height="6" fill="#DDD6FE" />
            <Rect x="21" y="26" width="6" height="6" fill="#DDD6FE" />
            <Rect x="30" y="26" width="6" height="6" fill="#DDD6FE" />
            <Rect x="39" y="26" width="5" height="6" fill="#DDD6FE" />
            <Rect x="21" y="36" width="6" height="6" fill="#DDD6FE" />
            <Rect x="39" y="36" width="5" height="6" fill="#DDD6FE" />
            <Rect x="28" y="42" width="8" height="12" fill="#FDE047" />
          </G>
        );
      case 'c26:desk':
        return (
          <G>
            <Rect x="22" y="14" width="20" height="14" rx="2" fill="#0F172A" stroke="#334155" strokeWidth="2" />
            <Rect x="25" y="17" width="14" height="8" fill="#38BDF8" />
            <Line x1="32" y1="28" x2="32" y2="33" stroke="#475569" strokeWidth="3" />
            <Rect x="10" y="33" width="44" height="5" rx="1.5" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
            <Rect x="12" y="38" width="12" height="16" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
            <Line x1="15" y1="45" x2="21" y2="45" stroke="#78350F" strokeWidth="2" />
            <Line x1="50" y1="38" x2="50" y2="54" stroke="#78350F" strokeWidth="3.5" />
          </G>
        );
      case 'c26:office_chair':
        return (
          <G>
            <Rect x="21" y="11" width="22" height="20" rx="5" fill="#6D28D9" stroke="#4C1D95" strokeWidth="2" />
            <Rect x="18" y="34" width="28" height="7" rx="3" fill="#4C1D95" stroke="#3B0764" strokeWidth="1.8" />
            <Line x1="18" y1="29" x2="18" y2="36" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
            <Line x1="46" y1="29" x2="46" y2="36" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
            <Line x1="32" y1="41" x2="32" y2="50" stroke="#334155" strokeWidth="3" />
            <Line x1="20" y1="53" x2="44" y2="53" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <Circle cx="20" cy="55" r="2.2" fill="#0F172A" />
            <Circle cx="44" cy="55" r="2.2" fill="#0F172A" />
          </G>
        );
      case 'c26:cubicle':
        return (
          <G>
            <Polygon points="12,18 32,10 52,18 52,44 32,52 12,44" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
            <Line x1="32" y1="10" x2="32" y2="36" stroke="#64748B" strokeWidth="2" />
            <Polygon points="16,37 32,30 48,37 32,44" fill="#D97706" stroke="#78350F" strokeWidth="1.6" />
            <Rect x="25" y="19" width="14" height="10" rx="1.5" fill="#1E293B" />
          </G>
        );
      case 'c26:meeting':
        return (
          <G>
            <Ellipse cx="32" cy="34" rx="19" ry="9" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Circle cx="22" cy="20" r="4" fill="#6D28D9" />
            <Circle cx="32" cy="18" r="4" fill="#0284C7" />
            <Circle cx="42" cy="20" r="4" fill="#16A34A" />
            <Circle cx="24" cy="49" r="4" fill="#F59E0B" />
            <Circle cx="40" cy="49" r="4" fill="#EC4899" />
            <Circle cx="32" cy="34" r="3" fill="#CBD5E1" />
          </G>
        );
      case 'c26:conference':
        return (
          <G>
            <Rect x="12" y="10" width="40" height="22" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Polyline points="18,26 26,20 35,23 44,15" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <Rect x="27" y="34" width="10" height="8" rx="1" fill="#B45309" />
            <Circle cx="16" cy="49" r="3.5" fill="#6D28D9" />
            <Circle cx="26" cy="49" r="3.5" fill="#6D28D9" />
            <Circle cx="38" cy="49" r="3.5" fill="#6D28D9" />
            <Circle cx="48" cy="49" r="3.5" fill="#6D28D9" />
          </G>
        );
      case 'c26:team':
        return (
          <G>
            <Circle cx="32" cy="20" r="5.5" fill="#6D28D9" />
            <Path d="M23 42 C23 32 41 32 41 42 Z" fill="#6D28D9" />
            <Circle cx="17" cy="26" r="4.5" fill="#0EA5E9" />
            <Path d="M10 46 C10 38 24 38 24 46 Z" fill="#0EA5E9" />
            <Circle cx="47" cy="26" r="4.5" fill="#10B981" />
            <Path d="M40 46 C40 38 54 38 54 46 Z" fill="#10B981" />
          </G>
        );
      case 'c26:colleague':
        return (
          <G>
            <Circle cx="21" cy="26" r="6" fill="#0284C7" />
            <Path d="M12 49 C12 38 30 38 30 49 Z" fill="#0284C7" />
            <Circle cx="43" cy="26" r="6" fill="#7C3AED" />
            <Path d="M34 49 C34 38 52 38 52 49 Z" fill="#7C3AED" />
            <Rect x="24" y="10" width="16" height="9" rx="4" fill="#FDE047" stroke="#A16207" strokeWidth="1.5" />
          </G>
        );
      case 'c26:boss':
        return (
          <G>
            <Circle cx="32" cy="20" r="7" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.8" />
            <Path d="M17 48 C17 34 47 34 47 48 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Polygon points="32,33 29,43 32,47 35,43" fill="#7C3AED" />
            <Polygon points="48,10 50,15 55,15 51,18 52,23 48,20 44,23 45,18 41,15 46,15" fill="#FACC15" />
          </G>
        );
      case 'c26:manager':
        return (
          <G>
            <Rect x="24" y="10" width="16" height="12" rx="3" fill="#6D28D9" />
            <Line x1="32" y1="22" x2="32" y2="30" stroke="#475569" strokeWidth="2.5" />
            <Line x1="15" y1="30" x2="49" y2="30" stroke="#475569" strokeWidth="2.5" />
            <Line x1="15" y1="30" x2="15" y2="38" stroke="#475569" strokeWidth="2.5" />
            <Line x1="32" y1="30" x2="32" y2="38" stroke="#475569" strokeWidth="2.5" />
            <Line x1="49" y1="30" x2="49" y2="38" stroke="#475569" strokeWidth="2.5" />
            <Rect x="9" y="38" width="12" height="11" rx="2" fill="#38BDF8" />
            <Rect x="26" y="38" width="12" height="11" rx="2" fill="#34D399" />
            <Rect x="43" y="38" width="12" height="11" rx="2" fill="#F59E0B" />
          </G>
        );
      case 'c26:staff':
        return (
          <G>
            <Rect x="12" y="14" width="18" height="20" rx="3" fill="#F1F5F9" stroke="#475569" strokeWidth="1.8" />
            <Circle cx="21" cy="21" r="3.5" fill="#6D28D9" />
            <Line x1="16" y1="29" x2="26" y2="29" stroke="#64748B" strokeWidth="2" />
            <Rect x="34" y="14" width="18" height="20" rx="3" fill="#F1F5F9" stroke="#475569" strokeWidth="1.8" />
            <Circle cx="43" cy="21" r="3.5" fill="#0284C7" />
            <Line x1="38" y1="29" x2="48" y2="29" stroke="#64748B" strokeWidth="2" />
            <Rect x="23" y="32" width="18" height="20" rx="3" fill="#F1F5F9" stroke="#475569" strokeWidth="1.8" />
            <Circle cx="32" cy="39" r="3.5" fill="#16A34A" />
            <Line x1="27" y1="47" x2="37" y2="47" stroke="#64748B" strokeWidth="2" />
          </G>
        );
      case 'c26:client':
        return (
          <G>
            <Path d="M10 30 L24 24 L36 33 L42 29 L54 24" fill="none" stroke="#1E293B" strokeWidth="2" />
            <Rect x="18" y="25" width="28" height="16" rx="6" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
            <Line x1="25" y1="30" x2="33" y2="38" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
            <Line x1="31" y1="29" x2="39" y2="37" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
            <Rect x="10" y="24" width="9" height="14" rx="2" fill="#2563EB" />
            <Rect x="45" y="24" width="9" height="14" rx="2" fill="#6D28D9" />
          </G>
        );
      case 'c26:interview':
        return (
          <G>
            <Circle cx="18" cy="27" r="5" fill="#0284C7" />
            <Path d="M11 49 C11 40 25 40 25 49 Z" fill="#0284C7" />
            <Circle cx="46" cy="27" r="5" fill="#6D28D9" />
            <Path d="M39 49 C39 40 53 40 53 49 Z" fill="#6D28D9" />
            <Rect x="22" y="11" width="20" height="11" rx="4" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="1.6" />
            <SvgText x="32" y="19" fontSize="8" fontWeight="bold" fill="#312E81" textAnchor="middle">
              ?
            </SvgText>
          </G>
        );
      case 'c26:resume':
        return (
          <G>
            <Rect x="15" y="10" width="34" height="44" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
            <Circle cx="24" cy="20" r="4.5" fill="#6D28D9" />
            <Line x1="32" y1="18" x2="43" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="32" y1="23" x2="41" y2="23" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <Line x1="20" y1="32" x2="44" y2="32" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
            <Line x1="20" y1="39" x2="44" y2="39" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <Line x1="20" y1="46" x2="36" y2="46" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c26:hire':
        return (
          <G>
            <Circle cx="25" cy="24" r="7" fill="#6D28D9" />
            <Path d="M13 48 C13 36 37 36 37 48 Z" fill="#6D28D9" />
            <Circle cx="45" cy="36" r="10" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            <Polyline points="40,36 44,40 51,32" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c26:promote':
        return (
          <G>
            <Circle cx="32" cy="18" r="6" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
            <Polygon points="22,36 32,26 42,36 36,36 36,44 28,44 28,36" fill="#6D28D9" stroke="#4C1D95" strokeWidth="1.8" />
            <Polyline points="20,51 32,42 44,51" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c26:salary':
        return (
          <G>
            <Rect x="10" y="16" width="36" height="22" rx="3" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
            <Circle cx="28" cy="27" r="6" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.5" />
            <SvgText x="28" y="30" fontSize="9" fontWeight="bold" fill="#15803D" textAnchor="middle">
              $
            </SvgText>
            <Ellipse cx="44" cy="48" rx="9" ry="4" fill="#FACC15" stroke="#A16207" strokeWidth="1.6" />
            <Ellipse cx="44" cy="43" rx="9" ry="4" fill="#FDE047" stroke="#A16207" strokeWidth="1.6" />
            <Ellipse cx="44" cy="38" rx="9" ry="4" fill="#FEF08A" stroke="#A16207" strokeWidth="1.6" />
          </G>
        );
      case 'c26:schedule':
        return (
          <G>
            <Rect x="11" y="15" width="42" height="39" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
            <Rect x="11" y="15" width="42" height="11" rx="3" fill="#6D28D9" />
            <Rect x="17" y="31" width="12" height="7" rx="1.5" fill="#C4B5FD" />
            <Rect x="34" y="31" width="13" height="7" rx="1.5" fill="#93C5FD" />
            <Rect x="17" y="42" width="16" height="7" rx="1.5" fill="#86EFAC" />
            <Circle cx="46" cy="45" r="7" fill="#F59E0B" stroke="#78350F" strokeWidth="1.8" />
            <Line x1="46" y1="45" x2="46" y2="41" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
            <Line x1="46" y1="45" x2="49" y2="45" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          </G>
        );
      case 'c26:agenda':
        return (
          <G>
            <Rect x="14" y="13" width="36" height="42" rx="3" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
            <Rect x="24" y="9" width="16" height="7" rx="2" fill="#6D28D9" />
            <Circle cx="21" cy="24" r="2.2" fill="#6D28D9" />
            <Line x1="27" y1="24" x2="43" y2="24" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
            <Circle cx="21" cy="34" r="2.2" fill="#6D28D9" />
            <Line x1="27" y1="34" x2="43" y2="34" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
            <Circle cx="21" cy="44" r="2.2" fill="#6D28D9" />
            <Line x1="27" y1="44" x2="39" y2="44" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
          </G>
        );
      case 'c26:deadline':
        return (
          <G>
            <Circle cx="28" cy="35" r="16" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
            <Line x1="28" y1="35" x2="28" y2="24" stroke="#991B1B" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="28" y1="35" x2="36" y2="35" stroke="#991B1B" strokeWidth="2.5" strokeLinecap="round" />
            <Circle cx="48" cy="19" r="9" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
            <Line x1="48" y1="14" x2="48" y2="20" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            <Circle cx="48" cy="23.5" r="1.4" fill="#FFFFFF" />
          </G>
        );
      case 'c26:plan':
        return (
          <G>
            <Rect x="10" y="13" width="44" height="38" rx="4" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
            <Path d="M16 42 C24 42 22 25 32 25 C42 25 40 19 48 19" fill="none" stroke="#6D28D9" strokeWidth="3" strokeDasharray="4 2" strokeLinecap="round" />
            <Circle cx="16" cy="42" r="3.5" fill="#16A34A" />
            <Circle cx="32" cy="25" r="3.5" fill="#F59E0B" />
            <Polygon points="48,11 55,15 48,19" fill="#DC2626" />
            <Line x1="48" y1="11" x2="48" y2="23" stroke="#1E293B" strokeWidth="2" />
          </G>
        );
      case 'c26:goal':
        return (
          <G>
            <Circle cx="30" cy="34" r="19" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <Circle cx="30" cy="34" r="13" fill="#FFFFFF" />
            <Circle cx="30" cy="34" r="7" fill="#EF4444" />
            <Circle cx="30" cy="34" r="3" fill="#FACC15" />
            <Line x1="31" y1="33" x2="53" y2="11" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <Polygon points="49,10 55,9 54,15" fill="#38BDF8" />
          </G>
        );
      case 'c26:project':
        return (
          <G>
            <Rect x="10" y="13" width="44" height="38" rx="4" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
            <Rect x="15" y="20" width="20" height="6" rx="2" fill="#6D28D9" />
            <Rect x="24" y="30" width="22" height="6" rx="2" fill="#0EA5E9" />
            <Rect x="17" y="40" width="28" height="6" rx="2" fill="#10B981" />
          </G>
        );
      case 'c26:task':
        return (
          <G>
            <Rect x="14" y="14" width="36" height="36" rx="7" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2.5" />
            <Polyline points="22,33 29,40 43,23" fill="none" stroke="#6D28D9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c26:report':
        return (
          <G>
            <Rect x="14" y="10" width="34" height="44" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <Rect x="20" y="16" width="16" height="5" rx="1" fill="#6D28D9" />
            <Rect x="20" y="26" width="5" height="12" fill="#38BDF8" />
            <Rect x="28" y="22" width="5" height="16" fill="#10B981" />
            <Rect x="36" y="29" width="5" height="9" fill="#F59E0B" />
            <Line x1="19" y1="45" x2="41" y2="45" stroke="#94A3B8" strokeWidth="2" />
          </G>
        );
      case 'c26:chart':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#6D28D9" stroke="#334155" strokeWidth="2" />
            <Path d="M32 32 L32 12 A20 20 0 0 1 52 32 Z" fill="#F59E0B" stroke="#334155" strokeWidth="1.5" />
            <Path d="M32 32 L52 32 A20 20 0 0 1 32 52 Z" fill="#10B981" stroke="#334155" strokeWidth="1.5" />
          </G>
        );
      case 'c26:graph':
        return (
          <G>
            <Polyline points="12,14 12,50 52,50" fill="none" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <Rect x="18" y="34" width="7" height="14" rx="1" fill="#93C5FD" />
            <Rect x="29" y="26" width="7" height="22" rx="1" fill="#818CF8" />
            <Rect x="40" y="18" width="7" height="30" rx="1" fill="#6D28D9" />
            <Polyline points="16,32 31,22 47,13" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c26:presentation':
        return (
          <G>
            <Rect x="12" y="13" width="40" height="26" rx="2" fill="#FFFFFF" stroke="#334155" strokeWidth="2.2" />
            <Line x1="32" y1="39" x2="32" y2="52" stroke="#475569" strokeWidth="2.5" />
            <Line x1="32" y1="39" x2="20" y2="52" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="32" y1="39" x2="44" y2="52" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
            <Rect x="18" y="20" width="12" height="12" rx="2" fill="#DDD6FE" />
            <Line x1="34" y1="22" x2="46" y2="22" stroke="#6D28D9" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="34" y1="29" x2="43" y2="29" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c26:slide':
        return (
          <G>
            <Rect x="10" y="16" width="44" height="32" rx="3" fill="#6D28D9" stroke="#4C1D95" strokeWidth="2" />
            <Rect x="15" y="21" width="34" height="6" rx="1.5" fill="#FDE047" />
            <Rect x="15" y="31" width="15" height="12" rx="2" fill="#FFFFFF" />
            <Rect x="34" y="31" width="15" height="12" rx="2" fill="#DDD6FE" />
          </G>
        );
      case 'c26:whiteboard':
        return (
          <G>
            <Rect x="10" y="15" width="44" height="31" rx="2" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
            <Rect x="18" y="22" width="11" height="8" rx="1.5" fill="#C4B5FD" stroke="#6D28D9" strokeWidth="1.4" />
            <Line x1="29" y1="26" x2="36" y2="26" stroke="#334155" strokeWidth="2" />
            <Rect x="36" y="22" width="11" height="8" rx="1.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.4" />
            <Line x1="12" y1="47" x2="52" y2="47" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <Rect x="19" y="42" width="8" height="4" fill="#DC2626" />
          </G>
        );
      case 'c26:projector':
        return (
          <G>
            <Rect x="12" y="25" width="38" height="18" rx="4" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
            <Circle cx="23" cy="34" r="6" fill="#0F172A" stroke="#64748B" strokeWidth="2" />
            <Circle cx="23" cy="34" r="2.5" fill="#38BDF8" />
            <Polygon points="20,25 11,12 31,12" fill="#FEF08A" fillOpacity="0.7" />
            <Rect x="34" y="30" width="10" height="3" rx="1" fill="#94A3B8" />
            <Rect x="34" y="36" width="10" height="3" rx="1" fill="#94A3B8" />
          </G>
        );
      case 'c26:email':
        return (
          <G>
            <Rect x="10" y="18" width="44" height="30" rx="4" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2.2" />
            <Polyline points="11,19 32,36 53,19" fill="none" stroke="#6D28D9" strokeWidth="2.4" strokeLinejoin="round" />
            <Circle cx="47" cy="41" r="8" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
            <SvgText x="47" y="44" fontSize="9" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
              @
            </SvgText>
          </G>
        );
      case 'c26:inbox':
        return (
          <G>
            <Path d="M12 34 H22 L25 40 H39 L42 34 H52 V50 H12 Z" fill="#6D28D9" stroke="#4C1D95" strokeWidth="2" />
            <Line x1="32" y1="12" x2="32" y2="30" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
            <Polyline points="24,23 32,32 40,23" fill="none" stroke="#0EA5E9" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c26:attach':
        return (
          <G>
            <Rect x="14" y="16" width="30" height="38" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
            <Path d="M40 12 V32 A6 6 0 0 1 28 32 V17 A4 4 0 0 1 36 17 V31" fill="none" stroke="#6D28D9" strokeWidth="3" strokeLinecap="round" />
            <Line x1="20" y1="40" x2="38" y2="40" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
          </G>
        );
      case 'c26:memo':
        return (
          <G>
            <Rect x="15" y="13" width="34" height="40" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <Rect x="15" y="13" width="34" height="8" rx="2" fill="#EF4444" />
            <SvgText x="32" y="29" fontSize="8" fontWeight="bold" fill="#92400E" textAnchor="middle">
              MEMO
            </SvgText>
            <Line x1="21" y1="36" x2="43" y2="36" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
            <Line x1="21" y1="43" x2="37" y2="43" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c26:document':
        return (
          <G>
            <Polygon points="16,11 40,11 48,19 48,53 16,53" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <Polygon points="40,11 40,19 48,19" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
            <Line x1="22" y1="26" x2="42" y2="26" stroke="#6D28D9" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="22" y1="34" x2="42" y2="34" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <Line x1="22" y1="42" x2="35" y2="42" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c26:contract':
        return (
          <G>
            <Rect x="14" y="11" width="32" height="42" rx="3" fill="#FFFBEB" stroke="#92400E" strokeWidth="2" />
            <Line x1="20" y1="20" x2="40" y2="20" stroke="#78350F" strokeWidth="2.2" />
            <Line x1="20" y1="28" x2="40" y2="28" stroke="#B45309" strokeWidth="1.8" />
            <Circle cx="36" cy="43" r="6" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.6" />
            <Polygon points="33,48 36,44 39,48 38,55 36,52 34,55" fill="#EF4444" />
          </G>
        );
      case 'c26:signature':
        return (
          <G>
            <Line x1="12" y1="44" x2="52" y2="44" stroke="#64748B" strokeWidth="2" strokeDasharray="3 3" />
            <Path d="M14 40 C19 28 24 44 29 33 C33 25 36 42 42 36" fill="none" stroke="#1E40AF" strokeWidth="2.6" strokeLinecap="round" />
            <Polygon points="41,35 53,16 56,19 44,38" fill="#6D28D9" stroke="#3B0764" strokeWidth="1.4" />
          </G>
        );
      case 'c26:stamp':
        return (
          <G>
            <Path d="M27 14 C27 9 37 9 37 14 L35 28 H29 Z" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
            <Rect x="16" y="28" width="32" height="8" rx="2" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.8" />
            <Rect x="16" y="42" width="32" height="10" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
            <SvgText x="32" y="50" fontSize="8" fontWeight="bold" fill="#DC2626" textAnchor="middle">
              OK
            </SvgText>
          </G>
        );
      case 'c26:file':
        return (
          <G>
            <Rect x="18" y="10" width="28" height="44" rx="3" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
            <Rect x="22" y="15" width="20" height="15" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
            <Line x1="29" y1="22" x2="35" y2="22" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <Rect x="22" y="34" width="20" height="15" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
            <Line x1="29" y1="41" x2="35" y2="41" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c26:folder':
        return (
          <G>
            <Path d="M10 18 H26 L30 23 H54 V49 H10 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            <Rect x="15" y="27" width="36" height="22" rx="2" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" />
          </G>
        );
      case 'c26:binder':
        return (
          <G>
            <Rect x="17" y="10" width="30" height="44" rx="3" fill="#6D28D9" stroke="#4C1D95" strokeWidth="2" />
            <Rect x="22" y="18" width="20" height="12" rx="2" fill="#FFFFFF" />
            <Circle cx="32" cy="43" r="4" fill="#CBD5E1" stroke="#334155" strokeWidth="1.8" />
          </G>
        );
      case 'c26:clipboard':
        return (
          <G>
            <Rect x="14" y="14" width="36" height="40" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Rect x="18" y="20" width="28" height="30" rx="2" fill="#FFFFFF" />
            <Rect x="24" y="10" width="16" height="8" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1.6" />
            <Line x1="23" y1="29" x2="41" y2="29" stroke="#64748B" strokeWidth="2" />
            <Line x1="23" y1="36" x2="41" y2="36" stroke="#64748B" strokeWidth="2" />
            <Line x1="23" y1="43" x2="35" y2="43" stroke="#64748B" strokeWidth="2" />
          </G>
        );
      case 'c26:sticky_note':
        return (
          <G>
            <Polygon points="14,14 50,14 50,39 39,50 14,50" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
            <Polygon points="39,50 39,39 50,39" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
            <Line x1="21" y1="25" x2="42" y2="25" stroke="#854D0E" strokeWidth="2" strokeLinecap="round" />
            <Line x1="21" y1="33" x2="35" y2="33" stroke="#854D0E" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c26:stapler':
        return (
          <G>
            <Rect x="11" y="42" width="42" height="8" rx="3" fill="#475569" stroke="#1E293B" strokeWidth="2" />
            <Polygon points="11,34 50,24 52,32 14,41" fill="#0D9488" stroke="#134E4A" strokeWidth="2" />
            <Line x1="16" y1="39" x2="26" y2="39" stroke="#CBD5E1" strokeWidth="2.5" />
          </G>
        );
      case 'c26:paperclip':
        return (
          <G>
            <Path d="M22 44 V18 A9 9 0 0 1 40 18 V44 A6 6 0 0 1 28 44 V22 A3 3 0 0 1 34 22 V42" fill="none" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c26:tape':
        return (
          <G>
            <Path d="M12 46 C12 24 44 20 44 46 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <Circle cx="26" cy="36" r="6" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2" />
            <Polygon points="36,36 53,46 53,51 36,46" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
          </G>
        );
      case 'c26:printer':
        return (
          <G>
            <Rect x="19" y="11" width="26" height="12" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
            <Rect x="11" y="23" width="42" height="19" rx="4" fill="#6D28D9" stroke="#4C1D95" strokeWidth="2" />
            <Rect x="18" y="36" width="28" height="17" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
            <Line x1="23" y1="42" x2="41" y2="42" stroke="#94A3B8" strokeWidth="2" />
            <Line x1="23" y1="47" x2="36" y2="47" stroke="#94A3B8" strokeWidth="2" />
            <Circle cx="46" cy="29" r="2" fill="#4ADE80" />
          </G>
        );
      case 'c26:shredder':
        return (
          <G>
            <Rect x="19" y="11" width="26" height="11" rx="1.5" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
            <Rect x="14" y="22" width="36" height="15" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Rect x="20" y="37" width="4" height="16" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
            <Rect x="27" y="37" width="4" height="14" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
            <Rect x="34" y="37" width="4" height="17" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
            <Rect x="41" y="37" width="4" height="14" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
          </G>
        );
      case 'c26:break_room':
        return (
          <G>
            <Circle cx="24" cy="30" r="10" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Circle cx="24" cy="30" r="3.5" fill="#FEF3C7" />
            <Path d="M38 28 H51 V40 C51 45 48 48 44.5 48 C41 48 38 45 38 40 Z" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <Path d="M51 31 C55 31 55 39 51 39" fill="none" stroke="#334155" strokeWidth="2" />
            <Line x1="42" y1="22" x2="43" y2="17" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <Line x1="47" y1="22" x2="48" y2="17" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          </G>
        );

      // ============================================================
      // CAT 27: SCHOOL & STUDY (50)
      // ============================================================
      case 'c27:student':
        return (
          <G>
            <Circle cx="32" cy="19" r="7" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.8" />
            <Path d="M17 50 C17 34 47 34 47 50 Z" fill="#0369A1" stroke="#0C4A6E" strokeWidth="2" />
            <Rect x="22" y="39" width="20" height="14" rx="2" fill="#EF4444" stroke="#991B1B" strokeWidth="1.6" />
            <Line x1="19" y1="36" x2="19" y2="48" stroke="#1E293B" strokeWidth="2.5" />
            <Line x1="45" y1="36" x2="45" y2="48" stroke="#1E293B" strokeWidth="2.5" />
          </G>
        );
      case 'c27:classmate':
        return (
          <G>
            <Circle cx="22" cy="24" r="6" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.6" />
            <Path d="M12 49 C12 37 32 37 32 49 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="1.8" />
            <Circle cx="42" cy="24" r="6" fill="#FDBA74" stroke="#7C2D12" strokeWidth="1.6" />
            <Path d="M32 49 C32 37 52 37 52 49 Z" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" />
          </G>
        );
      case 'c27:classroom':
        return (
          <G>
            <Rect x="14" y="12" width="36" height="20" rx="2" fill="#14532D" stroke="#92400E" strokeWidth="2.5" />
            <Line x1="20" y1="22" x2="36" y2="22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <Rect x="14" y="39" width="14" height="10" rx="1.5" fill="#D97706" stroke="#78350F" strokeWidth="1.6" />
            <Rect x="36" y="39" width="14" height="10" rx="1.5" fill="#D97706" stroke="#78350F" strokeWidth="1.6" />
          </G>
        );
      case 'c27:blackboard':
        return (
          <G>
            <Rect x="10" y="14" width="44" height="32" rx="3" fill="#0F172A" stroke="#92400E" strokeWidth="3" />
            <SvgText x="32" y="33" fontSize="10" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
              2+2=4
            </SvgText>
            <Rect x="18" y="43" width="10" height="3" fill="#F8FAFC" />
          </G>
        );
      case 'c27:chalk':
        return (
          <G>
            <Polygon points="16,44 41,16 47,22 22,50" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.8" />
            <Polygon points="28,48 48,29 53,34 33,53" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.8" />
            <Circle cx="15" cy="51" r="2" fill="#CBD5E1" />
          </G>
        );
      case 'c27:desk_chair':
        return (
          <G>
            <Rect x="16" y="16" width="16" height="12" rx="2" fill="#0284C7" stroke="#0C4A6E" strokeWidth="1.8" />
            <Line x1="16" y1="28" x2="16" y2="52" stroke="#475569" strokeWidth="2.8" />
            <Rect x="14" y="36" width="18" height="4" rx="1.5" fill="#0284C7" />
            <Line x1="30" y1="40" x2="30" y2="52" stroke="#475569" strokeWidth="2.8" />
            <Rect x="32" y="26" width="20" height="4.5" rx="1.5" fill="#D97706" stroke="#78350F" strokeWidth="1.5" />
            <Line x1="48" y1="30" x2="48" y2="52" stroke="#475569" strokeWidth="2.8" />
          </G>
        );
      case 'c27:locker':
        return (
          <G>
            <Rect x="18" y="10" width="28" height="44" rx="3" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
            <Line x1="24" y1="17" x2="40" y2="17" stroke="#E0F2FE" strokeWidth="2.2" strokeLinecap="round" />
            <Line x1="24" y1="22" x2="40" y2="22" stroke="#E0F2FE" strokeWidth="2.2" strokeLinecap="round" />
            <Rect x="38" y="31" width="4" height="8" rx="1" fill="#FACC15" />
          </G>
        );
      case 'c27:book':
        return (
          <G>
            <Rect x="16" y="12" width="32" height="40" rx="3" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
            <Rect x="16" y="12" width="7" height="40" rx="2" fill="#991B1B" />
            <Rect x="27" y="19" width="15" height="9" rx="1.5" fill="#FEF08A" />
            <Line x1="27" y1="36" x2="41" y2="36" stroke="#FECACA" strokeWidth="2" />
          </G>
        );
      case 'c27:textbook':
        return (
          <G>
            <Path d="M10 18 Q21 13 32 18 V49 Q21 44 10 49 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
            <Path d="M54 18 Q43 13 32 18 V49 Q43 44 54 49 Z" fill="#F8FAFC" stroke="#0369A1" strokeWidth="2" />
            <Rect x="14" y="22" width="13" height="10" rx="1.5" fill="#BAE6FD" />
            <Line x1="37" y1="24" x2="49" y2="24" stroke="#64748B" strokeWidth="2" />
            <Line x1="37" y1="31" x2="49" y2="31" stroke="#64748B" strokeWidth="2" />
            <Line x1="37" y1="38" x2="46" y2="38" stroke="#64748B" strokeWidth="2" />
          </G>
        );
      case 'c27:notebook':
        return (
          <G>
            <Rect x="16" y="12" width="34" height="40" rx="3" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
            <Line x1="24" y1="12" x2="24" y2="52" stroke="#F87171" strokeWidth="1.5" />
            <Line x1="16" y1="23" x2="50" y2="23" stroke="#93C5FD" strokeWidth="1.5" />
            <Line x1="16" y1="31" x2="50" y2="31" stroke="#93C5FD" strokeWidth="1.5" />
            <Line x1="16" y1="39" x2="50" y2="39" stroke="#93C5FD" strokeWidth="1.5" />
            <Circle cx="16" cy="19" r="2.5" fill="#334155" />
            <Circle cx="16" cy="29" r="2.5" fill="#334155" />
            <Circle cx="16" cy="39" r="2.5" fill="#334155" />
          </G>
        );
      case 'c27:dictionary':
        return (
          <G>
            <Rect x="14" y="12" width="36" height="40" rx="3" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2" />
            <SvgText x="32" y="34" fontSize="12" fontWeight="bold" fill="#FDE047" textAnchor="middle">
              A-Z
            </SvgText>
            <Rect x="18" y="45" width="30" height="5" rx="1" fill="#F8FAFC" />
          </G>
        );
      case 'c27:page':
        return (
          <G>
            <Polygon points="16,11 40,11 48,19 48,53 16,53" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
            <Polygon points="40,11 40,19 48,19" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
            <SvgText x="41" y="48" fontSize="7" fontWeight="bold" fill="#64748B" textAnchor="middle">
              12
            </SvgText>
          </G>
        );
      case 'c27:paper':
        return (
          <G>
            <Rect x="13" y="14" width="32" height="38" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.8" />
            <Rect x="19" y="10" width="32" height="38" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
          </G>
        );
      case 'c27:bookmark':
        return (
          <G>
            <Rect x="16" y="14" width="32" height="38" rx="3" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
            <Polygon points="28,10 38,10 38,38 33,33 28,38" fill="#EC4899" stroke="#9D174D" strokeWidth="1.8" />
          </G>
        );
      case 'c27:pen':
        return (
          <G>
            <Polygon points="15,49 20,38 45,13 51,19 26,44" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
            <Polygon points="13,51 15,45 19,49" fill="#0F172A" />
            <Line x1="38" y1="20" x2="45" y2="27" stroke="#E2E8F0" strokeWidth="2" />
          </G>
        );
      case 'c27:pencil':
        return (
          <G>
            <Polygon points="16,48 21,37 42,16 48,22 27,43" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" />
            <Polygon points="42,16 46,12 52,18 48,22" fill="#F472B6" stroke="#BE185D" strokeWidth="1.6" />
            <Polygon points="14,50 17,44 20,47" fill="#1E293B" />
          </G>
        );
      case 'c27:eraser':
        return (
          <G>
            <Polygon points="13,38 33,18 49,28 29,48" fill="#F472B6" stroke="#9D174D" strokeWidth="2" />
            <Polygon points="13,38 22,29 38,39 29,48" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          </G>
        );
      case 'c27:sharpener':
        return (
          <G>
            <Rect x="17" y="18" width="30" height="28" rx="4" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
            <Polygon points="28,22 36,22 34,42 30,42" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
            <Circle cx="41" cy="32" r="2.2" fill="#0F172A" />
          </G>
        );
      case 'c27:marker':
        return (
          <G>
            <Rect x="19" y="20" width="24" height="32" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <Rect x="19" y="31" width="24" height="12" fill="#16A34A" />
            <Polygon points="26,20 38,20 35,12 29,12" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" />
          </G>
        );
      case 'c27:highlighter':
        return (
          <G>
            <Polygon points="18,44 26,36 46,16 52,22 32,42 24,50" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
            <Line x1="12" y1="52" x2="48" y2="52" stroke="#FEF08A" strokeWidth="6" strokeLinecap="round" />
          </G>
        );
      case 'c27:crayon':
        return (
          <G>
            <Rect x="14" y="20" width="9" height="30" rx="2" fill="#EF4444" stroke="#991B1B" strokeWidth="1.6" />
            <Polygon points="15,20 22,20 18.5,11" fill="#EF4444" />
            <Rect x="27" y="20" width="9" height="30" rx="2" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.6" />
            <Polygon points="28,20 35,20 31.5,11" fill="#3B82F6" />
            <Rect x="40" y="20" width="9" height="30" rx="2" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
            <Polygon points="41,20 48,20 44.5,11" fill="#22C55E" />
          </G>
        );
      case 'c27:ruler':
        return (
          <G>
            <Rect x="10" y="23" width="44" height="18" rx="2" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
            <Line x1="17" y1="23" x2="17" y2="31" stroke="#78350F" strokeWidth="2" />
            <Line x1="24" y1="23" x2="24" y2="28" stroke="#78350F" strokeWidth="1.8" />
            <Line x1="31" y1="23" x2="31" y2="31" stroke="#78350F" strokeWidth="2" />
            <Line x1="38" y1="23" x2="38" y2="28" stroke="#78350F" strokeWidth="1.8" />
            <Line x1="45" y1="23" x2="45" y2="31" stroke="#78350F" strokeWidth="2" />
          </G>
        );
      case 'c27:protractor':
        return (
          <G>
            <Path d="M11 45 A21 21 0 0 1 53 45 Z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
            <Path d="M22 45 A10 10 0 0 1 42 45 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
            <Line x1="32" y1="24" x2="32" y2="31" stroke="#0369A1" strokeWidth="1.8" />
          </G>
        );
      case 'c27:scissors':
        return (
          <G>
            <Line x1="22" y1="38" x2="48" y2="15" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="42" y1="38" x2="16" y2="15" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
            <Circle cx="20" cy="45" r="6" fill="none" stroke="#EF4444" strokeWidth="3" />
            <Circle cx="44" cy="45" r="6" fill="none" stroke="#EF4444" strokeWidth="3" />
          </G>
        );
      case 'c27:glue':
        return (
          <G>
            <Rect x="22" y="23" width="20" height="30" rx="3" fill="#A855F7" stroke="#581C87" strokeWidth="2" />
            <Rect x="24" y="13" width="16" height="10" rx="2" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.8" />
            <Rect x="25" y="31" width="14" height="13" rx="1.5" fill="#FFFFFF" />
          </G>
        );
      case 'c27:calculator':
        return (
          <G>
            <Rect x="15" y="10" width="34" height="44" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Rect x="20" y="15" width="24" height="10" rx="1.5" fill="#A7F3D0" />
            <Rect x="20" y="30" width="6" height="5" rx="1" fill="#E2E8F0" />
            <Rect x="29" y="30" width="6" height="5" rx="1" fill="#E2E8F0" />
            <Rect x="38" y="30" width="6" height="5" rx="1" fill="#F59E0B" />
            <Rect x="20" y="39" width="6" height="5" rx="1" fill="#E2E8F0" />
            <Rect x="29" y="39" width="6" height="5" rx="1" fill="#E2E8F0" />
            <Rect x="38" y="39" width="6" height="10" rx="1" fill="#0EA5E9" />
          </G>
        );
      case 'c27:pencil_case':
        return (
          <G>
            <Rect x="12" y="26" width="40" height="20" rx="5" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
            <Line x1="14" y1="32" x2="50" y2="32" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="3 2" />
            <Polygon points="19,26 24,14 29,26" fill="#FACC15" stroke="#A16207" strokeWidth="1.5" />
            <Rect x="38" y="16" width="7" height="10" rx="1" fill="#EC4899" />
          </G>
        );
      case 'c27:read':
        return (
          <G>
            <Path d="M12 24 Q22 20 32 25 V50 Q22 45 12 50 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
            <Path d="M52 24 Q42 20 32 25 V50 Q42 45 52 50 Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
            <Path d="M22 14 Q32 9 42 14" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c27:write':
        return (
          <G>
            <Rect x="12" y="16" width="32" height="36" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
            <Path d="M17 30 C21 26 24 33 28 29 C31 26 34 32 37 29" fill="none" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
            <Polygon points="37,29 50,12 54,16 41,33" fill="#F59E0B" stroke="#92400E" strokeWidth="1.6" />
          </G>
        );
      case 'c27:spell':
        return (
          <G>
            <Rect x="10" y="22" width="13" height="16" rx="2" fill="#FDE047" stroke="#A16207" strokeWidth="1.8" />
            <Rect x="25.5" y="22" width="13" height="16" rx="2" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.8" />
            <Rect x="41" y="22" width="13" height="16" rx="2" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.8" />
            <SvgText x="16.5" y="34" fontSize="10" fontWeight="bold" fill="#78350F" textAnchor="middle">A</SvgText>
            <SvgText x="32" y="34" fontSize="10" fontWeight="bold" fill="#0C4A6E" textAnchor="middle">B</SvgText>
            <SvgText x="47.5" y="34" fontSize="10" fontWeight="bold" fill="#14532D" textAnchor="middle">C</SvgText>
          </G>
        );
      case 'c27:count':
        return (
          <G>
            <Rect x="12" y="14" width="40" height="36" rx="3" fill="none" stroke="#92400E" strokeWidth="3" />
            <Line x1="12" y1="24" x2="52" y2="24" stroke="#64748B" strokeWidth="2" />
            <Line x1="12" y1="38" x2="52" y2="38" stroke="#64748B" strokeWidth="2" />
            <Circle cx="21" cy="24" r="4" fill="#EF4444" />
            <Circle cx="30" cy="24" r="4" fill="#EF4444" />
            <Circle cx="24" cy="38" r="4" fill="#3B82F6" />
            <Circle cx="34" cy="38" r="4" fill="#22C55E" />
            <Circle cx="44" cy="38" r="4" fill="#F59E0B" />
          </G>
        );
      case 'c27:draw':
        return (
          <G>
            <Rect x="12" y="14" width="40" height="36" rx="3" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
            <Polygon points="20,42 20,30 28,23 36,30 36,42" fill="none" stroke="#1E293B" strokeWidth="2" />
            <Circle cx="43" cy="22" r="4" fill="#FACC15" />
          </G>
        );
      case 'c27:learn':
        return (
          <G>
            <Circle cx="32" cy="25" r="11" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
            <Rect x="27" y="36" width="10" height="7" rx="2" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
            <Path d="M16 49 Q24 44 32 49 Q40 44 48 49" fill="none" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c27:teach':
        return (
          <G>
            <Rect x="14" y="14" width="36" height="24" rx="5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
            <Polygon points="22,29 31,19 40,29" fill="none" stroke="#0284C7" strokeWidth="2.2" />
            <Line x1="16" y1="50" x2="48" y2="44" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c27:homework':
        return (
          <G>
            <Rect x="14" y="16" width="30" height="36" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
            <Line x1="20" y1="25" x2="38" y2="25" stroke="#0284C7" strokeWidth="2" />
            <Line x1="20" y1="33" x2="38" y2="33" stroke="#94A3B8" strokeWidth="2" />
            <Path d="M48 16 C43 17 42 25 48 27 C43 27 42 21 48 16 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
          </G>
        );
      case 'c27:lesson':
        return (
          <G>
            <Rect x="13" y="14" width="38" height="36" rx="4" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
            <Rect x="19" y="20" width="12" height="12" rx="2" fill="#0284C7" />
            <SvgText x="25" y="29" fontSize="9" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">1</SvgText>
            <Line x1="35" y1="24" x2="46" y2="24" stroke="#0C4A6E" strokeWidth="2.2" />
            <Line x1="19" y1="40" x2="44" y2="40" stroke="#64748B" strokeWidth="2" />
          </G>
        );
      case 'c27:subject':
        return (
          <G>
            <Rect x="13" y="13" width="17" height="17" rx="3" fill="#38BDF8" />
            <Rect x="34" y="13" width="17" height="17" rx="3" fill="#34D399" />
            <Rect x="13" y="34" width="17" height="17" rx="3" fill="#FBBF24" />
            <Rect x="34" y="34" width="17" height="17" rx="3" fill="#A78BFA" />
          </G>
        );
      case 'c27:math':
        return (
          <G>
            <Rect x="13" y="13" width="17" height="17" rx="3" fill="#0284C7" />
            <Rect x="34" y="13" width="17" height="17" rx="3" fill="#EF4444" />
            <Rect x="13" y="34" width="17" height="17" rx="3" fill="#16A34A" />
            <Rect x="34" y="34" width="17" height="17" rx="3" fill="#F59E0B" />
            <SvgText x="21.5" y="25.5" fontSize="12" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">+</SvgText>
            <SvgText x="42.5" y="25.5" fontSize="12" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">-</SvgText>
            <SvgText x="21.5" y="46.5" fontSize="11" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">x</SvgText>
            <SvgText x="42.5" y="46.5" fontSize="11" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">=</SvgText>
          </G>
        );
      case 'c27:science':
        return (
          <G>
            <Circle cx="32" cy="32" r="5" fill="#0284C7" />
            <Ellipse cx="32" cy="32" rx="19" ry="7" fill="none" stroke="#38BDF8" strokeWidth="2" />
            <Ellipse cx="32" cy="32" rx="7" ry="19" fill="none" stroke="#0369A1" strokeWidth="2" />
          </G>
        );
      case 'c27:history':
        return (
          <G>
            <Rect x="16" y="14" width="32" height="36" rx="4" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
            <Line x1="23" y1="23" x2="41" y2="23" stroke="#92400E" strokeWidth="2.2" />
            <Line x1="23" y1="31" x2="41" y2="31" stroke="#B45309" strokeWidth="2" />
            <Line x1="23" y1="39" x2="36" y2="39" stroke="#B45309" strokeWidth="2" />
            <Circle cx="44" cy="44" r="5" fill="#DC2626" />
          </G>
        );
      case 'c27:geography':
        return (
          <G>
            <Circle cx="32" cy="29" r="15" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="2" />
            <Path d="M24 22 Q30 19 34 26 Q38 30 31 35 Q25 32 24 22 Z" fill="#4ADE80" />
            <Path d="M18 19 C13 28 15 39 24 45" fill="none" stroke="#92400E" strokeWidth="2.5" />
            <Line x1="32" y1="44" x2="32" y2="52" stroke="#92400E" strokeWidth="3" />
            <Line x1="22" y1="53" x2="42" y2="53" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c27:art':
        return (
          <G>
            <Rect x="12" y="22" width="40" height="24" rx="4" fill="#F1F5F9" stroke="#475569" strokeWidth="2" />
            <Circle cx="20" cy="34" r="4" fill="#EF4444" />
            <Circle cx="32" cy="34" r="4" fill="#FACC15" />
            <Circle cx="44" cy="34" r="4" fill="#3B82F6" />
            <Line x1="20" y1="54" x2="44" y2="12" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c27:music':
        return (
          <G>
            <Circle cx="21" cy="43" r="6" fill="#0369A1" />
            <Circle cx="41" cy="39" r="6" fill="#0369A1" />
            <Path d="M27 43 V18 L47 14 V39" fill="none" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c27:exam':
        return (
          <G>
            <Rect x="14" y="10" width="36" height="44" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
            <Circle cx="22" cy="22" r="2.5" fill="#0284C7" />
            <Line x1="28" y1="22" x2="44" y2="22" stroke="#64748B" strokeWidth="2" />
            <Circle cx="22" cy="32" r="2.5" fill="none" stroke="#64748B" strokeWidth="1.8" />
            <Line x1="28" y1="32" x2="44" y2="32" stroke="#64748B" strokeWidth="2" />
            <Circle cx="22" cy="42" r="2.5" fill="none" stroke="#64748B" strokeWidth="1.8" />
            <Line x1="28" y1="42" x2="44" y2="42" stroke="#64748B" strokeWidth="2" />
          </G>
        );
      case 'c27:test':
        return (
          <G>
            <Rect x="14" y="12" width="36" height="40" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
            <Polyline points="20,24 23,27 28,21" fill="none" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
            <Line x1="32" y1="25" x2="44" y2="25" stroke="#64748B" strokeWidth="2" />
            <Polyline points="20,38 23,41 28,35" fill="none" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
            <Line x1="32" y1="39" x2="44" y2="39" stroke="#64748B" strokeWidth="2" />
          </G>
        );
      case 'c27:quiz':
        return (
          <G>
            <Rect x="13" y="14" width="38" height="36" rx="8" fill="#0369A1" stroke="#0C4A6E" strokeWidth="2" />
            <SvgText x="32" y="40" fontSize="24" fontWeight="bold" fill="#FDE047" textAnchor="middle">
              ?
            </SvgText>
          </G>
        );
      case 'c27:grade':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
            <SvgText x="32" y="40" fontSize="20" fontWeight="bold" fill="#DC2626" textAnchor="middle">
              A+
            </SvgText>
          </G>
        );
      case 'c27:mistake':
        return (
          <G>
            <Circle cx="32" cy="32" r="19" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
            <Line x1="23" y1="23" x2="41" y2="41" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
            <Line x1="41" y1="23" x2="23" y2="41" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c27:diploma':
        return (
          <G>
            <Rect x="12" y="23" width="40" height="16" rx="6" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
            <Rect x="29" y="22" width="6" height="18" fill="#DC2626" />
            <Polygon points="28,40 32,48 36,40" fill="#DC2626" />
            <Circle cx="32" cy="31" r="4.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.4" />
          </G>
        );
      case 'c27:graduate':
        return (
          <G>
            <Polygon points="32,14 54,25 32,36 10,25" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Path d="M20 31 V43 C20 48 44 48 44 43 V31" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Line x1="50" y1="26" x2="50" y2="43" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
            <Circle cx="50" cy="44" r="2.5" fill="#FACC15" />
          </G>
        );
      default:
        return null;
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <WaveTileBg svgKey={svgKey} />
      {renderIcon()}
    </Svg>
  );
});
