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

export const Wave12WordSvg: React.FC<{ svgKey: string; size?: number }> = memo(({
  svgKey,
  size = 56,
}) => {
  const renderIcon = () => {
    switch (svgKey) {
      // ============================================================
      // CAT 34: SPACE, SCIENCE & LANDFORMS (50)
      // ============================================================
      case 'c34:planet':
        return (
          <G>
            <Circle cx="32" cy="32" r="19" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.2" />
            <Path d="M16 26 Q32 22 48 28" fill="none" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
            <Path d="M18 39 Q32 43 46 37" fill="none" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c34:earth':
        return (
          <G>
            <Circle cx="32" cy="32" r="21" fill="#0284C7" stroke="#075985" strokeWidth="2.2" />
            <Path d="M22 18 Q28 24 23 33 Q17 34 15 27 Z" fill="#22C55E" />
            <Path d="M35 20 Q45 23 44 35 Q37 42 32 34 Z" fill="#16A34A" />
            <Path d="M24 44 Q33 48 39 42 Q32 39 24 44 Z" fill="#22C55E" />
          </G>
        );
      case 'c34:mars':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.2" />
            <Circle cx="24" cy="24" r="4" fill="#991B1B" />
            <Circle cx="39" cy="38" r="5" fill="#991B1B" />
            <Circle cx="40" cy="22" r="2.5" fill="#FCA5A5" />
          </G>
        );
      case 'c34:saturn':
        return (
          <G>
            <Circle cx="32" cy="32" r="14" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
            <Ellipse cx="32" cy="33" rx="25" ry="7" fill="none" stroke="#D97706" strokeWidth="3.5" transform="rotate(-18 32 33)" />
          </G>
        );
      case 'c34:mercury':
        return (
          <G>
            <Circle cx="32" cy="32" r="17" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <Circle cx="25" cy="26" r="3" fill="#64748B" />
            <Circle cx="37" cy="35" r="4" fill="#64748B" />
            <Circle cx="35" cy="21" r="2" fill="#CBD5E1" />
          </G>
        );
      case 'c34:jupiter':
        return (
          <G>
            <Circle cx="32" cy="32" r="21" fill="#FDBA74" stroke="#C2410C" strokeWidth="2" />
            <Line x1="14" y1="24" x2="50" y2="24" stroke="#EA580C" strokeWidth="3.5" />
            <Line x1="13" y1="34" x2="51" y2="34" stroke="#9A3412" strokeWidth="3" />
            <Ellipse cx="39" cy="39" rx="5.5" ry="3.5" fill="#DC2626" />
          </G>
        );
      case 'c34:galaxy':
        return (
          <G>
            <Circle cx="32" cy="32" r="5" fill="#FACC15" />
            <Path d="M32 32 C42 22 49 34 38 45 C26 53 13 42 18 26 C22 14 40 12 49 22" fill="none" stroke="#6366F1" strokeWidth="3.5" strokeLinecap="round" />
            <Circle cx="18" cy="18" r="2" fill="#38BDF8" />
            <Circle cx="48" cy="45" r="2" fill="#38BDF8" />
          </G>
        );
      case 'c34:comet':
        return (
          <G>
            <Line x1="25" y1="39" x2="52" y2="12" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
            <Line x1="29" y1="45" x2="50" y2="24" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
            <Circle cx="22" cy="42" r="9" fill="#FACC15" stroke="#0284C7" strokeWidth="2" />
          </G>
        );
      case 'c34:meteor':
        return (
          <G>
            <Polygon points="14,50 47,13 52,19 25,49" fill="#F97316" />
            <Circle cx="18" cy="46" r="7" fill="#78350F" stroke="#EA580C" strokeWidth="2.2" />
          </G>
        );
      case 'c34:asteroid':
        return (
          <G>
            <Polygon points="20,17 37,13 51,23 48,43 31,51 14,42 13,26" fill="#64748B" stroke="#334155" strokeWidth="2.2" strokeLinejoin="round" />
            <Circle cx="26" cy="28" r="4" fill="#475569" />
            <Circle cx="39" cy="37" r="3" fill="#475569" />
          </G>
        );
      case 'c34:satellite':
        return (
          <G>
            <Rect x="25" y="25" width="14" height="14" rx="2" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
            <Rect x="9" y="27" width="14" height="10" rx="1.5" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.5" />
            <Rect x="41" y="27" width="14" height="10" rx="1.5" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.5" />
            <Line x1="32" y1="39" x2="32" y2="51" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
            <Path d="M25 51 Q32 46 39 51" fill="none" stroke="#0284C7" strokeWidth="2.2" />
          </G>
        );
      case 'c34:space_station':
        return (
          <G>
            <Rect x="10" y="28" width="44" height="8" rx="3" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" />
            <Rect x="14" y="13" width="8" height="38" rx="1" fill="#1D4ED8" />
            <Rect x="42" y="13" width="8" height="38" rx="1" fill="#1D4ED8" />
            <Circle cx="32" cy="32" r="6" fill="#94A3B8" stroke="#334155" strokeWidth="1.8" />
          </G>
        );
      case 'c34:spacesuit':
        return (
          <G>
            <Circle cx="32" cy="24" r="13" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
            <Rect x="23" y="17" width="18" height="12" rx="5" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" />
            <Rect x="21" y="37" width="22" height="16" rx="4" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
            <Line x1="21" y1="44" x2="43" y2="44" stroke="#EF4444" strokeWidth="2.5" />
          </G>
        );
      case 'c34:solar_system':
        return (
          <G>
            <Circle cx="32" cy="32" r="22" fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3,3" />
            <Circle cx="32" cy="32" r="14" fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3,3" />
            <Circle cx="32" cy="32" r="7" fill="#FACC15" stroke="#EA580C" strokeWidth="1.8" />
            <Circle cx="46" cy="32" r="3" fill="#3B82F6" />
            <Circle cx="16" cy="18" r="3.5" fill="#DC2626" />
          </G>
        );
      case 'c34:eclipse':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#FACC15" />
            <Circle cx="35" cy="32" r="16" fill="#0F172A" />
          </G>
        );
      case 'c34:orbit':
        return (
          <G>
            <Ellipse cx="32" cy="32" rx="22" ry="11" fill="none" stroke="#6366F1" strokeWidth="2.2" transform="rotate(-25 32 32)" />
            <Circle cx="32" cy="32" r="7" fill="#3B82F6" />
            <Circle cx="49" cy="24" r="4" fill="#FACC15" />
          </G>
        );
      case 'c34:microscope':
        return (
          <G>
            <Rect x="16" y="48" width="32" height="6" rx="2" fill="#334155" />
            <Path d="M40 48 V26 C40 19 32 19 32 23" fill="none" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
            <Rect x="25" y="13" width="8" height="20" rx="2" fill="#0284C7" stroke="#075985" strokeWidth="1.8" transform="rotate(-20 29 23)" />
            <Line x1="18" y1="39" x2="36" y2="39" stroke="#1E293B" strokeWidth="3" />
          </G>
        );
      case 'c34:magnifier':
        return (
          <G>
            <Circle cx="27" cy="27" r="15" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3.2" />
            <Line x1="38" y1="38" x2="52" y2="52" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
          </G>
        );
      case 'c34:test_tube':
        return (
          <G>
            <Path d="M26 12 H38 V43 A6 6 0 0 1 26 43 Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.2" />
            <Path d="M26 31 H38 V43 A6 6 0 0 1 26 43 Z" fill="#22C55E" />
            <Line x1="23" y1="12" x2="41" y2="12" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c34:beaker':
        return (
          <G>
            <Polygon points="17,15 47,15 44,50 20,50" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
            <Polygon points="19,31 45,31 44,50 20,50" fill="#38BDF8" />
            <Line x1="22" y1="24" x2="30" y2="24" stroke="#0369A1" strokeWidth="1.8" />
            <Line x1="22" y1="36" x2="30" y2="36" stroke="#0369A1" strokeWidth="1.8" />
          </G>
        );
      case 'c34:lab_flask':
        return (
          <G>
            <Polygon points="27,13 37,13 37,26 51,50 13,50 27,26" fill="#F3E8FF" stroke="#6D28D9" strokeWidth="2.2" strokeLinejoin="round" />
            <Polygon points="20,38 44,38 51,50 13,50" fill="#A855F7" />
          </G>
        );
      case 'c34:dropper':
        return (
          <G>
            <Path d="M40 12 C45 10 51 15 49 20 L42 27 L35 20 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.8" />
            <Polygon points="35,20 42,27 21,48 16,47 17,42" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="14" cy="52" r="3" fill="#0284C7" />
          </G>
        );
      case 'c34:petri_dish':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.4" />
            <Circle cx="26" cy="27" r="4" fill="#22C55E" />
            <Circle cx="39" cy="33" r="3" fill="#86EFAC" stroke="#16A34A" strokeWidth="1.5" />
            <Circle cx="29" cy="40" r="2.8" fill="#16A34A" />
          </G>
        );
      case 'c34:magnet':
        return (
          <G>
            <Path d="M18 16 V34 A14 14 0 0 0 46 34 V16" fill="none" stroke="#EF4444" strokeWidth="8" />
            <Rect x="14" y="13" width="8" height="8" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
            <Rect x="42" y="13" width="8" height="8" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
          </G>
        );
      case 'c34:atom':
        return (
          <G>
            <Ellipse cx="32" cy="32" rx="22" ry="9" fill="none" stroke="#6366F1" strokeWidth="2" transform="rotate(30 32 32)" />
            <Ellipse cx="32" cy="32" rx="22" ry="9" fill="none" stroke="#6366F1" strokeWidth="2" transform="rotate(-30 32 32)" />
            <Ellipse cx="32" cy="32" rx="22" ry="9" fill="none" stroke="#6366F1" strokeWidth="2" transform="rotate(90 32 32)" />
            <Circle cx="32" cy="32" r="4.5" fill="#EF4444" />
          </G>
        );
      case 'c34:molecule':
        return (
          <G>
            <Line x1="18" y1="42" x2="32" y2="24" stroke="#64748B" strokeWidth="3.5" />
            <Line x1="46" y1="42" x2="32" y2="24" stroke="#64748B" strokeWidth="3.5" />
            <Circle cx="32" cy="24" r="9" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
            <Circle cx="18" cy="42" r="6" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2" />
            <Circle cx="46" cy="42" r="6" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2" />
          </G>
        );
      case 'c34:dna':
        return (
          <G>
            <Path d="M22 12 C42 22 22 42 42 52" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M42 12 C22 22 42 42 22 52" fill="none" stroke="#EC4899" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="25" y1="22" x2="39" y2="22" stroke="#10B981" strokeWidth="2.4" />
            <Line x1="25" y1="42" x2="39" y2="42" stroke="#10B981" strokeWidth="2.4" />
          </G>
        );
      case 'c34:prism':
        return (
          <G>
            <Line x1="9" y1="36" x2="27" y2="29" stroke="#94A3B8" strokeWidth="3" />
            <Line x1="39" y1="28" x2="54" y2="24" stroke="#EF4444" strokeWidth="2.2" />
            <Line x1="40" y1="32" x2="54" y2="32" stroke="#FACC15" strokeWidth="2.2" />
            <Line x1="41" y1="36" x2="54" y2="40" stroke="#3B82F6" strokeWidth="2.2" />
            <Polygon points="32,14 49,47 15,47" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
          </G>
        );
      case 'c34:solar_panel':
        return (
          <G>
            <Polygon points="16,18 52,18 46,42 10,42" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
            <Line x1="28" y1="18" x2="22" y2="42" stroke="#93C5FD" strokeWidth="1.6" />
            <Line x1="40" y1="18" x2="34" y2="42" stroke="#93C5FD" strokeWidth="1.6" />
            <Line x1="13" y1="30" x2="49" y2="30" stroke="#93C5FD" strokeWidth="1.6" />
            <Line x1="31" y1="42" x2="31" y2="52" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c34:wind_turbine':
        return (
          <G>
            <Line x1="32" y1="24" x2="32" y2="54" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
            <Line x1="32" y1="24" x2="32" y2="9" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="32" y1="24" x2="18" y2="34" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="32" y1="24" x2="46" y2="34" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
            <Circle cx="32" cy="24" r="3.5" fill="#1E293B" />
          </G>
        );
      case 'c34:volcano':
        return (
          <G>
            <Polygon points="10,52 25,22 39,22 54,52" fill="#78350F" stroke="#451A03" strokeWidth="2" strokeLinejoin="round" />
            <Polygon points="25,22 39,22 35,31 29,28" fill="#EF4444" />
            <Circle cx="30" cy="14" r="4" fill="#94A3B8" />
            <Circle cx="37" cy="11" r="5" fill="#CBD5E1" />
          </G>
        );
      case 'c34:mountain':
        return (
          <G>
            <Polygon points="10,50 32,14 54,50" fill="#64748B" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <Polygon points="24,27 32,14 40,27 35,24 32,27 29,24" fill="#FFFFFF" />
          </G>
        );
      case 'c34:valley':
        return (
          <G>
            <Polygon points="8,50 20,22 34,50" fill="#15803D" />
            <Polygon points="30,50 44,22 56,50" fill="#166534" />
            <Path d="M22 50 Q32 42 42 50" fill="#4ADE80" />
          </G>
        );
      case 'c34:canyon':
        return (
          <G>
            <Polygon points="8,18 24,18 28,50 8,50" fill="#C2410C" />
            <Polygon points="40,18 56,18 56,50 36,50" fill="#9A3412" />
            <Polygon points="27,50 37,50 34,36 30,36" fill="#38BDF8" />
          </G>
        );
      case 'c34:cave':
        return (
          <G>
            <Path d="M10 50 Q14 14 32 14 Q50 14 54 50 Z" fill="#64748B" stroke="#334155" strokeWidth="2" />
            <Path d="M21 50 Q23 29 32 29 Q41 29 43 50 Z" fill="#0F172A" />
          </G>
        );
      case 'c34:island':
        return (
          <G>
            <Rect x="8" y="42" width="48" height="12" rx="4" fill="#0EA5E9" />
            <Path d="M14 44 Q32 30 50 44 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.6" />
            <Line x1="33" y1="36" x2="36" y2="20" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M36 20 Q26 16 22 23" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
            <Path d="M36 20 Q46 16 49 24" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c34:desert':
        return (
          <G>
            <Circle cx="46" cy="18" r="6" fill="#FACC15" />
            <Path d="M8 50 Q24 38 40 44 Q50 46 56 42 V54 H8 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.6" />
            <Line x1="22" y1="45" x2="22" y2="24" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
            <Path d="M15 34 V38 H22" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
            <Path d="M29 31 V36 H22" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c34:dune':
        return (
          <G>
            <Path d="M8 50 Q24 22 40 42 Q49 52 56 44 V53 H8 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="1.8" />
          </G>
        );
      case 'c34:forest':
        return (
          <G>
            <Polygon points="20,16 30,44 10,44" fill="#16A34A" />
            <Polygon points="40,14 52,44 28,44" fill="#15803D" />
            <Rect x="18" y="44" width="4" height="8" fill="#78350F" />
            <Rect x="38" y="44" width="4" height="8" fill="#78350F" />
          </G>
        );
      case 'c34:jungle':
        return (
          <G>
            <Ellipse cx="24" cy="34" rx="12" ry="18" fill="#22C55E" transform="rotate(-25 24 34)" />
            <Ellipse cx="40" cy="34" rx="12" ry="18" fill="#15803D" transform="rotate(25 40 34)" />
            <Line x1="32" y1="20" x2="32" y2="54" stroke="#166534" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c34:river':
        return (
          <G>
            <Rect x="10" y="14" width="44" height="36" rx="6" fill="#DCFCE7" />
            <Path d="M22 14 C36 26 16 38 36 50" fill="none" stroke="#0284C7" strokeWidth="9" strokeLinecap="round" />
          </G>
        );
      case 'c34:lake':
        return (
          <G>
            <Ellipse cx="32" cy="40" rx="22" ry="11" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
            <Polygon points="14,32 22,18 30,32" fill="#16A34A" />
            <Polygon points="34,30 42,16 50,30" fill="#15803D" />
          </G>
        );
      case 'c34:waterfall':
        return (
          <G>
            <Rect x="10" y="14" width="19" height="38" fill="#64748B" />
            <Path d="M22 16 H39 V46" fill="none" stroke="#38BDF8" strokeWidth="10" strokeLinejoin="round" />
            <Ellipse cx="38" cy="49" rx="14" ry="5" fill="#0284C7" />
          </G>
        );
      case 'c34:beach':
        return (
          <G>
            <Circle cx="46" cy="18" r="6" fill="#FACC15" />
            <Rect x="10" y="42" width="44" height="10" fill="#FDE68A" />
            <Path d="M10 38 Q22 33 34 38 T54 38" fill="none" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c34:cliff':
        return (
          <G>
            <Polygon points="10,14 38,14 34,48 10,48" fill="#78350F" stroke="#451A03" strokeWidth="2" />
            <Rect x="10" y="44" width="44" height="9" fill="#0EA5E9" />
          </G>
        );
      case 'c34:glacier':
        return (
          <G>
            <Polygon points="10,46 22,20 35,30 46,16 54,46" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="10" y1="48" x2="54" y2="48" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c34:iceberg':
        return (
          <G>
            <Polygon points="18,40 32,12 46,40" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
            <Polygon points="18,40 46,40 38,54 24,52" fill="#7DD3FC" opacity="0.8" />
            <Line x1="10" y1="40" x2="54" y2="40" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c34:rock':
        return (
          <G>
            <Polygon points="14,48 20,24 35,18 50,28 48,48" fill="#94A3B8" stroke="#334155" strokeWidth="2.2" strokeLinejoin="round" />
            <Line x1="25" y1="30" x2="36" y2="38" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c34:fossil':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <Path d="M32 32 C32 28 38 28 38 33 C38 39 28 40 27 32 C26 23 39 20 43 30" fill="none" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          </G>
        );
      case 'c34:crystal_gem':
        return (
          <G>
            <Polygon points="20,16 44,16 53,28 32,51 11,28" fill="#A855F7" stroke="#581C87" strokeWidth="2" strokeLinejoin="round" />
            <Polyline points="11,28 53,28" fill="none" stroke="#E9D5FF" strokeWidth="2" />
            <Polyline points="20,16 26,28 32,51 38,28 44,16" fill="none" stroke="#E9D5FF" strokeWidth="1.8" />
          </G>
        );

      // ============================================================
      // CAT 35: CELEBRATIONS & GIFTS (50)
      // ============================================================
      case 'c35:party':
        return (
          <G>
            <Polygon points="22,13 44,33 17,46" fill="#EC4899" stroke="#9D174D" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="44" cy="18" r="3" fill="#FACC15" />
            <Circle cx="50" cy="28" r="2.5" fill="#3B82F6" />
            <Circle cx="36" cy="14" r="2.5" fill="#22C55E" />
          </G>
        );
      case 'c35:balloon':
        return (
          <G>
            <Ellipse cx="32" cy="26" rx="14" ry="17" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <Polygon points="29,43 35,43 32,47" fill="#EF4444" />
            <Path d="M32 47 Q28 53 34 57" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
            <Circle cx="26" cy="20" r="3" fill="#FCA5A5" />
          </G>
        );
      case 'c35:confetti':
        return (
          <G>
            <Circle cx="18" cy="20" r="4" fill="#EF4444" />
            <Rect x="34" y="15" width="7" height="7" fill="#3B82F6" transform="rotate(25 37 18)" />
            <Polygon points="48,26 53,34 43,34" fill="#22C55E" />
            <Circle cx="28" cy="37" r="4" fill="#FACC15" />
            <Rect x="14" y="42" width="7" height="7" fill="#A855F7" transform="rotate(-15 17 45)" />
            <Circle cx="46" cy="46" r="4" fill="#EC4899" />
          </G>
        );
      case 'c35:fireworks':
        return (
          <G>
            <Line x1="32" y1="32" x2="32" y2="12" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="32" x2="50" y2="20" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="32" x2="50" y2="44" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="32" x2="32" y2="52" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="32" x2="14" y2="44" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="32" x2="14" y2="20" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
            <Circle cx="32" cy="32" r="4" fill="#FACC15" />
          </G>
        );
      case 'c35:sparkler':
        return (
          <G>
            <Line x1="14" y1="50" x2="40" y2="24" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="40" y1="24" x2="40" y2="11" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="40" y1="24" x2="53" y2="24" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="40" y1="24" x2="49" y2="15" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            <Circle cx="40" cy="24" r="4" fill="#FEF08A" />
          </G>
        );
      case 'c35:gift_box':
        return (
          <G>
            <Rect x="14" y="25" width="36" height="27" rx="3" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
            <Rect x="11" y="20" width="42" height="8" rx="2" fill="#F472B6" stroke="#9D174D" strokeWidth="2" />
            <Rect x="29" y="20" width="6" height="32" fill="#FACC15" />
            <Circle cx="27" cy="16" r="4" fill="none" stroke="#FACC15" strokeWidth="2.5" />
            <Circle cx="37" cy="16" r="4" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          </G>
        );
      case 'c35:present':
        return (
          <G>
            <Rect x="16" y="26" width="32" height="26" rx="3" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2" />
            <Rect x="29" y="26" width="6" height="26" fill="#EF4444" />
            <Line x1="16" y1="38" x2="48" y2="38" stroke="#EF4444" strokeWidth="5" />
            <Path d="M32 26 Q24 14 21 21 Q25 25 32 26" fill="#EF4444" />
            <Path d="M32 26 Q40 14 43 21 Q39 25 32 26" fill="#EF4444" />
          </G>
        );
      case 'c35:bow':
        return (
          <G>
            <Polygon points="14,19 32,31 14,43" fill="#EF4444" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" />
            <Polygon points="50,19 32,31 50,43" fill="#EF4444" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="32" cy="31" r="6" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.8" />
          </G>
        );
      case 'c35:greeting_card':
        return (
          <G>
            <Rect x="14" y="16" width="36" height="34" rx="3" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
            <Path d="M32 27 C29 24 25 25 25 29 C25 34 32 38 32 38 C32 38 39 34 39 29 C39 25 35 24 32 27 Z" fill="#EC4899" />
            <Line x1="22" y1="43" x2="42" y2="43" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c35:invitation':
        return (
          <G>
            <Rect x="12" y="20" width="40" height="28" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
            <Polyline points="12,20 32,36 52,20" fill="none" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="32" cy="36" r="4.5" fill="#DC2626" />
          </G>
        );
      case 'c35:banner':
        return (
          <G>
            <Line x1="14" y1="12" x2="14" y2="54" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <Polygon points="14,15 52,15 44,25 52,35 14,35" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.8" strokeLinejoin="round" />
          </G>
        );
      case 'c35:bunting':
        return (
          <G>
            <Path d="M10 18 Q32 25 54 18" fill="none" stroke="#475569" strokeWidth="2.4" />
            <Polygon points="12,19 23,20 17,34" fill="#EF4444" />
            <Polygon points="26,21 38,21 32,36" fill="#FACC15" />
            <Polygon points="41,20 52,19 47,34" fill="#22C55E" />
          </G>
        );
      case 'c35:paper_lantern':
        return (
          <G>
            <Line x1="32" y1="10" x2="32" y2="17" stroke="#92400E" strokeWidth="2.2" />
            <Ellipse cx="32" cy="31" rx="14" ry="15" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <Rect x="25" y="15" width="14" height="4" fill="#FACC15" />
            <Rect x="25" y="44" width="14" height="4" fill="#FACC15" />
            <Line x1="32" y1="48" x2="32" y2="55" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c35:diwali_lamp':
        return (
          <G>
            <Path d="M14 36 Q32 54 50 36 Q32 41 14 36 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Path d="M32 16 Q38 25 32 34 Q26 25 32 16 Z" fill="#FACC15" stroke="#EA580C" strokeWidth="1.6" />
          </G>
        );
      case 'c35:bouquet':
        return (
          <G>
            <Polygon points="21,31 43,31 36,52 28,52" fill="#EC4899" stroke="#9D174D" strokeWidth="1.8" strokeLinejoin="round" />
            <Circle cx="24" cy="24" r="6" fill="#EF4444" />
            <Circle cx="40" cy="24" r="6" fill="#A855F7" />
            <Circle cx="32" cy="18" r="6.5" fill="#FACC15" />
          </G>
        );
      case 'c35:garland':
        return (
          <G>
            <Path d="M10 18 Q32 44 54 18" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
            <Circle cx="18" cy="26" r="4.5" fill="#F97316" />
            <Circle cx="32" cy="31" r="5" fill="#FACC15" />
            <Circle cx="46" cy="26" r="4.5" fill="#F97316" />
          </G>
        );
      case 'c35:party_hat':
        return (
          <G>
            <Circle cx="32" cy="13" r="4.5" fill="#EC4899" />
            <Polygon points="32,16 49,50 15,50" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="28" cy="35" r="2.8" fill="#FACC15" />
            <Circle cx="37" cy="41" r="2.8" fill="#22C55E" />
          </G>
        );
      case 'c35:carnival_mask':
        return (
          <G>
            <Path d="M11 28 C11 21 26 21 32 27 C38 21 53 21 53 28 C53 39 40 43 32 34 C24 43 11 39 11 28 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
            <Ellipse cx="22" cy="30" rx="5" ry="3.2" fill="#FFFFFF" />
            <Ellipse cx="42" cy="30" rx="5" ry="3.2" fill="#FFFFFF" />
          </G>
        );
      case 'c35:pinata':
        return (
          <G>
            <Line x1="32" y1="8" x2="32" y2="17" stroke="#64748B" strokeWidth="2" />
            <Polygon points="32,17 42,27 52,29 44,38 46,49 32,43 18,49 20,38 12,29 22,27" fill="#EC4899" stroke="#FACC15" strokeWidth="2" strokeLinejoin="round" />
          </G>
        );
      case 'c35:bell':
        return (
          <G>
            <Path d="M20 38 C20 21 25 14 32 14 C39 14 44 21 44 38 L49 44 H15 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="32" cy="47" r="4" fill="#B45309" />
          </G>
        );
      case 'c35:wreath':
        return (
          <G>
            <Circle cx="32" cy="32" r="17" fill="none" stroke="#16A34A" strokeWidth="9" />
            <Circle cx="24" cy="20" r="2.5" fill="#EF4444" />
            <Circle cx="41" cy="23" r="2.5" fill="#EF4444" />
            <Polygon points="26,46 32,51 38,46 35,54 29,54" fill="#DC2626" />
          </G>
        );
      case 'c35:festival':
        return (
          <G>
            <Polygon points="32,12 52,28 12,28" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" strokeLinejoin="round" />
            <Rect x="15" y="28" width="34" height="22" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.8" />
            <Rect x="27" y="36" width="10" height="14" fill="#0F172A" />
          </G>
        );
      case 'c35:parade':
        return (
          <G>
            <Line x1="16" y1="14" x2="16" y2="50" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <Polygon points="16,15 36,21 16,27" fill="#EF4444" />
            <Line x1="39" y1="18" x2="39" y2="50" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <Polygon points="39,19 55,24 39,29" fill="#3B82F6" />
          </G>
        );
      case 'c35:float':
        return (
          <G>
            <Rect x="12" y="28" width="40" height="15" rx="3" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2" />
            <Polygon points="22,28 32,14 42,28" fill="#FACC15" />
            <Circle cx="21" cy="46" r="5" fill="#1E293B" />
            <Circle cx="43" cy="46" r="5" fill="#1E293B" />
          </G>
        );
      case 'c35:firecracker':
        return (
          <G>
            <Polygon points="17,46 31,20 42,31 20,49" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="44" cy="17" r="3" fill="#FACC15" />
            <Circle cx="50" cy="24" r="2.5" fill="#3B82F6" />
            <Circle cx="36" cy="14" r="2.5" fill="#22C55E" />
          </G>
        );
      case 'c35:champagne_flute':
        return (
          <G>
            <Polygon points="23,12 41,12 37,33 27,33" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="32" y1="33" x2="32" y2="50" stroke="#94A3B8" strokeWidth="2.8" />
            <Line x1="23" y1="51" x2="41" y2="51" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c35:toast_cheer':
        return (
          <G>
            <Polygon points="15,18 27,15 27,33 18,33" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.8" />
            <Polygon points="37,15 49,18 46,33 37,33" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.8" />
            <Line x1="22" y1="33" x2="21" y2="49" stroke="#64748B" strokeWidth="2.2" />
            <Line x1="42" y1="33" x2="43" y2="49" stroke="#64748B" strokeWidth="2.2" />
            <Line x1="32" y1="10" x2="32" y2="15" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c35:anniversary':
        return (
          <G>
            <Rect x="13" y="16" width="38" height="34" rx="4" fill="#FFFFFF" stroke="#BE185D" strokeWidth="2.2" />
            <Rect x="13" y="16" width="38" height="9" fill="#BE185D" />
            <Path d="M32 32 C30 29 26 29 26 33 C26 38 32 42 32 42 C32 42 38 38 38 33 C38 29 34 29 32 32 Z" fill="#EC4899" />
          </G>
        );
      case 'c35:wedding':
        return (
          <G>
            <Circle cx="25" cy="34" r="11" fill="none" stroke="#FACC15" strokeWidth="3.8" />
            <Circle cx="39" cy="34" r="11" fill="none" stroke="#F59E0B" strokeWidth="3.8" />
            <Polygon points="39,14 43,19 39,23 35,19" fill="#38BDF8" />
          </G>
        );
      case 'c35:bride':
        return (
          <G>
            <Circle cx="32" cy="18" r="6" fill="#FDE68A" stroke="#D97706" strokeWidth="1.6" />
            <Polygon points="25,26 39,26 47,52 17,52" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round" />
            <Path d="M23 18 Q32 8 41 18" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
          </G>
        );
      case 'c35:groom':
        return (
          <G>
            <Circle cx="32" cy="18" r="6" fill="#FDE68A" stroke="#D97706" strokeWidth="1.6" />
            <Polygon points="21,26 43,26 44,52 20,52" fill="#1E293B" />
            <Polygon points="29,26 35,26 32,37" fill="#FFFFFF" />
            <Polygon points="28,26 32,29 36,26 36,30 32,28 28,30" fill="#EF4444" />
          </G>
        );
      case 'c35:graduation':
        return (
          <G>
            <Polygon points="32,14 54,24 32,34 10,24" fill="#1E293B" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
            <Path d="M20 29 V41 Q32 47 44 41 V29" fill="#334155" />
            <Line x1="48" y1="27" x2="48" y2="43" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
          </G>
        );
      case 'c35:award':
        return (
          <G>
            <Polygon points="25,38 22,53 28,49 31,53 31,38" fill="#1D4ED8" />
            <Polygon points="39,38 42,53 36,49 33,53 33,38" fill="#1D4ED8" />
            <Circle cx="32" cy="25" r="14" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
            <Polygon points="32,17 34,22 39,23 35,26 36,31 32,29 28,31 29,26 25,23 30,22" fill="#FACC15" />
          </G>
        );
      case 'c35:certificate':
        return (
          <G>
            <Rect x="11" y="16" width="42" height="32" rx="3" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.2" />
            <Line x1="18" y1="24" x2="46" y2="24" stroke="#64748B" strokeWidth="2.2" />
            <Line x1="18" y1="31" x2="36" y2="31" stroke="#94A3B8" strokeWidth="2" />
            <Circle cx="42" cy="39" r="5" fill="#DC2626" stroke="#FACC15" strokeWidth="2" />
          </G>
        );
      case 'c35:applause':
        return (
          <G>
            <Path d="M18 45 L16 29 L24 22 L32 32 L32 45 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
            <Path d="M46 45 L48 29 L40 22 L32 32 L32 45 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
            <Line x1="32" y1="12" x2="32" y2="18" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
            <Line x1="22" y1="15" x2="25" y2="19" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
            <Line x1="42" y1="15" x2="39" y2="19" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c35:cheer':
        return (
          <G>
            <Polygon points="16,32 44,17 44,47" fill="#EC4899" stroke="#9D174D" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="21" y1="35" x2="21" y2="49" stroke="#9D174D" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="49" y1="26" x2="55" y2="23" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
            <Line x1="49" y1="38" x2="55" y2="41" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
          </G>
        );
      case 'c35:holiday':
        return (
          <G>
            <Path d="M16 32 C16 14 48 14 48 32 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <Line x1="32" y1="32" x2="32" y2="52" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <Rect x="10" y="48" width="44" height="5" rx="2" fill="#FDE047" />
          </G>
        );
      case 'c35:new_year':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
            <Line x1="32" y1="32" x2="32" y2="18" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="32" x2="37" y2="22" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
            <Circle cx="32" cy="15" r="2" fill="#FACC15" />
          </G>
        );
      case 'c35:countdown':
        return (
          <G>
            <Rect x="12" y="16" width="40" height="32" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="2" />
            <SvgText x="32" y="38" textAnchor="middle" fill="#FACC15" fontSize="18" fontWeight="800">3 2 1</SvgText>
          </G>
        );
      case 'c35:snowglobe':
        return (
          <G>
            <Circle cx="32" cy="29" r="17" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <Polygon points="24,41 32,25 40,41" fill="#15803D" />
            <Circle cx="24" cy="23" r="1.8" fill="#FFFFFF" />
            <Circle cx="40" cy="26" r="1.8" fill="#FFFFFF" />
            <Rect x="20" y="44" width="24" height="9" rx="3" fill="#B45309" />
          </G>
        );
      case 'c35:pine_tree':
        return (
          <G>
            <Polygon points="32,11 45,28 19,28" fill="#16A34A" />
            <Polygon points="32,22 49,42 15,42" fill="#15803D" />
            <Rect x="28" y="42" width="8" height="10" fill="#78350F" />
            <Polygon points="32,7 34,11 38,11 35,14 36,18 32,15 28,18 29,14 26,11 30,11" fill="#FACC15" />
          </G>
        );
      case 'c35:stocking':
        return (
          <G>
            <Path d="M24 14 H40 V38 C40 48 22 54 18 46 C15 41 20 37 24 35 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
            <Rect x="22" y="12" width="20" height="7" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          </G>
        );
      case 'c35:pumpkin_lantern':
        return (
          <G>
            <Rect x="30" y="12" width="4" height="7" rx="1" fill="#15803D" />
            <Ellipse cx="32" cy="35" rx="20" ry="16" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
            <Polygon points="23,31 27,27 29,31" fill="#FACC15" />
            <Polygon points="35,31 37,27 41,31" fill="#FACC15" />
            <Path d="M23 39 Q32 45 41 39" fill="none" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c35:costume':
        return (
          <G>
            <Polygon points="21,16 43,16 51,50 13,50" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" strokeLinejoin="round" />
            <Path d="M21 16 Q32 23 43 16" fill="none" stroke="#FACC15" strokeWidth="3" />
          </G>
        );
      case 'c35:surprise':
        return (
          <G>
            <Rect x="18" y="31" width="28" height="21" rx="3" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
            <Path d="M32 31 C27 27 37 23 32 19" fill="none" stroke="#64748B" strokeWidth="3" />
            <Circle cx="32" cy="14" r="6.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
          </G>
        );
      case 'c35:memory':
        return (
          <G>
            <Rect x="15" y="13" width="34" height="38" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
            <Rect x="20" y="18" width="24" height="22" fill="#BAE6FD" />
            <Circle cx="32" cy="27" r="4" fill="#F59E0B" />
          </G>
        );
      case 'c35:tradition':
        return (
          <G>
            <Rect x="18" y="14" width="28" height="36" rx="3" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
            <Rect x="14" y="11" width="36" height="5" rx="2" fill="#B45309" />
            <Rect x="14" y="48" width="36" height="5" rx="2" fill="#B45309" />
            <Line x1="24" y1="25" x2="40" y2="25" stroke="#92400E" strokeWidth="2" />
            <Line x1="24" y1="33" x2="40" y2="33" stroke="#92400E" strokeWidth="2" />
          </G>
        );
      case 'c35:feast':
        return (
          <G>
            <Path d="M14 40 A18 17 0 0 1 50 40 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <Circle cx="32" cy="21" r="3" fill="#64748B" />
            <Line x1="10" y1="44" x2="54" y2="44" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c35:torch':
        return (
          <G>
            <Polygon points="24,25 40,25 35,52 29,52" fill="#94A3B8" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <Path d="M32 10 C39 17 37 25 32 25 C27 25 25 17 32 10 Z" fill="#F97316" stroke="#EA580C" strokeWidth="1.5" />
          </G>
        );
      case 'c35:confetti_cannon':
        return (
          <G>
            <Path d="M12 18 Q22 28 32 20 Q42 12 52 22" fill="none" stroke="#EC4899" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M14 36 Q24 44 34 36 Q44 28 52 38" fill="none" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M18 50 Q28 43 38 50" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );

      // ============================================================
      // CAT 36: EVERYDAY ACTION VERBS (50)
      // ============================================================
      case 'c36:wake_up':
        return (
          <G>
            <Circle cx="32" cy="36" r="13" fill="#FACC15" stroke="#D97706" strokeWidth="2" />
            <Line x1="12" y1="36" x2="52" y2="36" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="12" x2="32" y2="19" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="19" y1="17" x2="23" y2="22" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="45" y1="17" x2="41" y2="22" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c36:stretch':
        return (
          <G>
            <Circle cx="32" cy="20" r="5" fill="#F59E0B" />
            <Line x1="32" y1="26" x2="32" y2="44" stroke="#0F766E" strokeWidth="4.2" strokeLinecap="round" />
            <Polyline points="18,12 32,26 46,12" fill="none" stroke="#0F766E" strokeWidth="3.2" strokeLinecap="round" />
            <Polyline points="24,54 32,44 40,54" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
          </G>
        );
      case 'c36:brush_teeth':
        return (
          <G>
            <Line x1="12" y1="42" x2="52" y2="32" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" />
            <Rect x="36" y="21" width="14" height="9" rx="2" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.6" transform="rotate(-14 43 25)" />
            <Circle cx="46" cy="18" r="2.5" fill="#BAE6FD" />
          </G>
        );
      case 'c36:comb_hair':
        return (
          <G>
            <Rect x="12" y="20" width="40" height="8" rx="3" fill="#7C3AED" />
            <Line x1="15" y1="28" x2="15" y2="43" stroke="#7C3AED" strokeWidth="2.6" strokeLinecap="round" />
            <Line x1="22" y1="28" x2="22" y2="43" stroke="#7C3AED" strokeWidth="2.6" strokeLinecap="round" />
            <Line x1="29" y1="28" x2="29" y2="43" stroke="#7C3AED" strokeWidth="2.6" strokeLinecap="round" />
            <Line x1="36" y1="28" x2="36" y2="43" stroke="#7C3AED" strokeWidth="2.6" strokeLinecap="round" />
            <Line x1="43" y1="28" x2="43" y2="43" stroke="#7C3AED" strokeWidth="2.6" strokeLinecap="round" />
            <Line x1="49" y1="28" x2="49" y2="43" stroke="#7C3AED" strokeWidth="2.6" strokeLinecap="round" />
          </G>
        );
      case 'c36:get_dressed':
        return (
          <G>
            <Polygon points="20,16 44,16 53,26 46,32 42,27 42,50 22,50 22,27 18,32 11,26" fill="#0284C7" stroke="#075985" strokeWidth="2" strokeLinejoin="round" />
            <Path d="M27 16 Q32 22 37 16" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          </G>
        );
      case 'c36:cook':
        return (
          <G>
            <Rect x="15" y="28" width="34" height="20" rx="4" fill="#64748B" stroke="#334155" strokeWidth="2" />
            <Line x1="10" y1="33" x2="15" y2="33" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <Line x1="49" y1="33" x2="54" y2="33" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <Path d="M24 22 Q21 15 25 11" fill="none" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
            <Path d="M39 22 Q36 15 40 11" fill="none" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
          </G>
        );
      case 'c36:chop':
        return (
          <G>
            <Rect x="12" y="38" width="40" height="11" rx="2.5" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
            <Polygon points="18,34 40,18 46,24 26,37" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" strokeLinejoin="round" />
            <Circle cx="36" cy="40" r="4" fill="#F97316" />
          </G>
        );
      case 'c36:stir':
        return (
          <G>
            <Path d="M14 31 H50 A18 18 0 0 1 14 31 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <Line x1="34" y1="31" x2="46" y2="12" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            <Path d="M24 24 Q32 19 40 24" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c36:pour':
        return (
          <G>
            <Polygon points="14,18 33,12 37,25 19,31" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
            <Path d="M36 22 Q44 27 42 40" fill="none" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
            <Rect x="34" y="40" width="15" height="14" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          </G>
        );
      case 'c36:boil':
        return (
          <G>
            <Rect x="16" y="28" width="32" height="20" rx="4" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
            <Circle cx="24" cy="21" r="3.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.4" />
            <Circle cx="34" cy="17" r="4.5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.4" />
            <Circle cx="41" cy="22" r="2.8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.4" />
          </G>
        );
      case 'c36:fry':
        return (
          <G>
            <Circle cx="26" cy="32" r="15" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Line x1="41" y1="32" x2="56" y2="32" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
            <Circle cx="26" cy="32" r="8" fill="#FFFFFF" />
            <Circle cx="26" cy="32" r="4" fill="#FACC15" />
          </G>
        );
      case 'c36:eat':
        return (
          <G>
            <Circle cx="32" cy="33" r="16" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
            <Circle cx="32" cy="33" r="10" fill="#E2E8F0" />
            <Line x1="12" y1="18" x2="12" y2="48" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="52" y1="18" x2="52" y2="48" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c36:sip':
        return (
          <G>
            <Polygon points="21,24 43,24 40,51 24,51" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
            <Polyline points="36,36 41,13 48,13" fill="none" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c36:turn':
        return (
          <G>
            <Path d="M46 28 A15 15 0 1 0 38 46" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
            <Polygon points="40,24 51,26 45,35" fill="#0284C7" />
          </G>
        );
      case 'c36:close':
        return (
          <G>
            <Rect x="18" y="12" width="28" height="40" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="2.2" />
            <Circle cx="40" cy="32" r="2.8" fill="#FACC15" />
            <Line x1="10" y1="32" x2="17" y2="32" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c36:unlock':
        return (
          <G>
            <Path d="M22 28 V19 A10 10 0 0 1 42 19" fill="none" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
            <Rect x="16" y="28" width="32" height="24" rx="4" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
            <Circle cx="32" cy="40" r="3" fill="#FFFFFF" />
          </G>
        );
      case 'c36:knock':
        return (
          <G>
            <Rect x="22" y="12" width="26" height="40" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Circle cx="16" cy="30" r="5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.6" />
            <Line x1="14" y1="22" x2="19" y2="25" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
            <Line x1="14" y1="38" x2="19" y2="35" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c36:enter':
        return (
          <G>
            <Rect x="26" y="12" width="26" height="40" rx="2" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.4" />
            <Line x1="10" y1="32" x2="36" y2="32" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
            <Polyline points="29,25 37,32 29,39" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c36:leave':
        return (
          <G>
            <Rect x="12" y="12" width="26" height="40" rx="2" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="2.4" />
            <Line x1="26" y1="32" x2="54" y2="32" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
            <Polyline points="47,25 55,32 47,39" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c36:drive':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="none" stroke="#1E293B" strokeWidth="5" />
            <Circle cx="32" cy="32" r="5" fill="#475569" />
            <Line x1="14" y1="32" x2="50" y2="32" stroke="#334155" strokeWidth="4" />
            <Line x1="32" y1="32" x2="32" y2="50" stroke="#334155" strokeWidth="4" />
          </G>
        );
      case 'c36:ride':
        return (
          <G>
            <Circle cx="16" cy="42" r="9" fill="none" stroke="#0F766E" strokeWidth="3.2" />
            <Circle cx="48" cy="42" r="9" fill="none" stroke="#0F766E" strokeWidth="3.2" />
            <Polyline points="16,42 30,26 42,26 48,42" fill="none" stroke="#F97316" strokeWidth="3" strokeLinejoin="round" />
            <Line x1="30" y1="26" x2="30" y2="42" stroke="#F97316" strokeWidth="3" />
          </G>
        );
      case 'c36:steer':
        return (
          <G>
            <Path d="M13 38 C16 20 48 20 51 38" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
            <Polygon points="44,36 53,39 50,30" fill="#0284C7" />
            <Circle cx="32" cy="42" r="8" fill="#1E293B" />
          </G>
        );
      case 'c36:brake':
        return (
          <G>
            <Circle cx="32" cy="32" r="21" fill="#FEE2E2" stroke="#DC2626" strokeWidth="3.5" />
            <Rect x="22" y="22" width="20" height="20" rx="3" fill="#DC2626" />
          </G>
        );
      case 'c36:cross':
        return (
          <G>
            <Rect x="10" y="18" width="44" height="28" rx="3" fill="#334155" />
            <Rect x="15" y="22" width="6" height="20" fill="#FFFFFF" />
            <Rect x="29" y="22" width="6" height="20" fill="#FFFFFF" />
            <Rect x="43" y="22" width="6" height="20" fill="#FFFFFF" />
          </G>
        );
      case 'c36:follow':
        return (
          <G>
            <Ellipse cx="21" cy="24" rx="5" ry="7" fill="#0369A1" transform="rotate(-10 21 24)" />
            <Ellipse cx="34" cy="36" rx="5" ry="7" fill="#0EA5E9" transform="rotate(-10 34 36)" />
            <Ellipse cx="45" cy="47" rx="5" ry="7" fill="#38BDF8" transform="rotate(-10 45 47)" />
          </G>
        );
      case 'c36:lead':
        return (
          <G>
            <Line x1="18" y1="12" x2="18" y2="54" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
            <Polygon points="18,13 50,23 18,34" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" strokeLinejoin="round" />
          </G>
        );
      case 'c36:lift':
        return (
          <G>
            <Rect x="20" y="34" width="24" height="18" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Line x1="32" y1="28" x2="32" y2="12" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
            <Polyline points="24,20 32,12 40,20" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c36:drop':
        return (
          <G>
            <Line x1="32" y1="12" x2="32" y2="33" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            <Polyline points="24,26 32,34 40,26" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <Circle cx="32" cy="47" r="7" fill="#64748B" />
          </G>
        );
      case 'c36:hold':
        return (
          <G>
            <Rect x="22" y="16" width="20" height="20" rx="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2" />
            <Path d="M13 32 Q13 48 32 48 Q51 48 51 32" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          </G>
        );
      case 'c36:shake':
        return (
          <G>
            <Rect x="24" y="18" width="16" height="28" rx="4" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="2" />
            <Path d="M15 24 Q10 32 15 40" fill="none" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" />
            <Path d="M49 24 Q54 32 49 40" fill="none" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c36:clap':
        return (
          <G>
            <Path d="M17 44 L17 24 L27 20 L31 33 L29 44 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
            <Path d="M47 44 L47 24 L37 20 L33 33 L35 44 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
          </G>
        );
      case 'c36:point':
        return (
          <G>
            <Rect x="16" y="25" width="34" height="10" rx="4" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
            <Rect x="14" y="22" width="18" height="22" rx="5" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
          </G>
        );
      case 'c36:nod':
        return (
          <G>
            <Circle cx="32" cy="30" r="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
            <Path d="M32 47 V56" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
            <Polyline points="27,51 32,57 37,51" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c36:bend':
        return (
          <G>
            <Circle cx="44" cy="24" r="5" fill="#F59E0B" />
            <Path d="M22 52 V32 Q25 18 40 26" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
          </G>
        );
      case 'c36:reach':
        return (
          <G>
            <Rect x="16" y="13" width="32" height="6" rx="2" fill="#92400E" />
            <Line x1="32" y1="53" x2="32" y2="25" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
            <Circle cx="32" cy="24" r="4" fill="#FBBF24" />
          </G>
        );
      case 'c36:dance':
        return (
          <G>
            <Circle cx="32" cy="14" r="5" fill="#EC4899" />
            <Line x1="32" y1="20" x2="32" y2="38" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
            <Polyline points="16,28 32,23 48,18" fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
            <Polyline points="20,52 32,38 44,50" fill="none" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c36:sing':
        return (
          <G>
            <Circle cx="32" cy="20" r="8" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
            <Line x1="18" y1="20" x2="46" y2="20" stroke="#CBD5E1" strokeWidth="2" />
            <Rect x="29" y="28" width="6" height="24" rx="2" fill="#1E293B" />
          </G>
        );
      case 'c36:dream':
        return (
          <G>
            <Circle cx="18" cy="49" r="3" fill="#CBD5E1" />
            <Circle cx="24" cy="41" r="4" fill="#CBD5E1" />
            <Path d="M22 32 H45 A8 8 0 0 0 43 16 A10 10 0 0 0 22 17 A6 6 0 0 0 22 32 Z" fill="#6366F1" stroke="#312E81" strokeWidth="1.8" />
            <Polygon points="34,18 36,22 40,23 37,25 38,29 34,27 30,29 31,25 28,23 32,22" fill="#FACC15" />
          </G>
        );
      case 'c36:relax':
        return (
          <G>
            <Line x1="12" y1="45" x2="52" y2="33" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
            <Line x1="20" y1="43" x2="20" y2="53" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="46" y1="35" x2="46" y2="53" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <Circle cx="46" cy="24" r="5" fill="#F59E0B" />
          </G>
        );
      case 'c36:celebrate':
        return (
          <G>
            <Circle cx="32" cy="18" r="5.5" fill="#F59E0B" />
            <Line x1="32" y1="25" x2="32" y2="48" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" />
            <Polyline points="15,15 32,28 49,15" fill="none" stroke="#EC4899" strokeWidth="3.5" strokeLinecap="round" />
            <Circle cx="21" cy="12" r="2.5" fill="#3B82F6" />
            <Circle cx="43" cy="12" r="2.5" fill="#22C55E" />
          </G>
        );
      case 'c36:share':
        return (
          <G>
            <Circle cx="18" cy="32" r="6" fill="#3B82F6" />
            <Circle cx="46" cy="20" r="6" fill="#22C55E" />
            <Circle cx="46" cy="44" r="6" fill="#F59E0B" />
            <Line x1="23" y1="29" x2="41" y2="22" stroke="#475569" strokeWidth="2.8" />
            <Line x1="23" y1="35" x2="41" y2="42" stroke="#475569" strokeWidth="2.8" />
          </G>
        );
      case 'c36:give':
        return (
          <G>
            <Rect x="22" y="15" width="20" height="18" rx="3" fill="#EC4899" stroke="#9D174D" strokeWidth="1.8" />
            <Line x1="32" y1="15" x2="32" y2="33" stroke="#FACC15" strokeWidth="3" />
            <Path d="M13 42 H46" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          </G>
        );
      case 'c36:receive':
        return (
          <G>
            <Path d="M32 12 V29" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
            <Polyline points="26,23 32,30 38,23" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
            <Path d="M13 40 Q32 54 51 40" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          </G>
        );
      case 'c36:fix':
        return (
          <G>
            <Line x1="16" y1="48" x2="48" y2="16" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
            <Line x1="16" y1="16" x2="48" y2="48" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
          </G>
        );
      case 'c36:build':
        return (
          <G>
            <Rect x="14" y="36" width="17" height="14" rx="2" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.8" />
            <Rect x="33" y="36" width="17" height="14" rx="2" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.8" />
            <Rect x="23" y="20" width="18" height="14" rx="2" fill="#F97316" stroke="#9A3412" strokeWidth="1.8" />
          </G>
        );
      case 'c36:dig':
        return (
          <G>
            <Line x1="20" y1="14" x2="41" y2="35" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
            <Polygon points="37,31 50,40 44,50 32,42" fill="#64748B" stroke="#1E293B" strokeWidth="1.8" strokeLinejoin="round" />
            <Path d="M14 52 H52" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c36:watering':
        return (
          <G>
            <Rect x="16" y="26" width="22" height="22" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            <Line x1="38" y1="34" x2="50" y2="23" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
            <Circle cx="51" cy="31" r="2" fill="#0284C7" />
            <Circle cx="48" cy="37" r="2" fill="#0284C7" />
          </G>
        );
      case 'c36:harvest':
        return (
          <G>
            <Polygon points="15,31 49,31 44,50 20,50" fill="#B45309" stroke="#78350F" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="26" cy="26" r="6" fill="#EF4444" />
            <Circle cx="38" cy="26" r="6" fill="#EF4444" />
            <Circle cx="32" cy="20" r="6" fill="#22C55E" />
          </G>
        );
      case 'c36:pack':
        return (
          <G>
            <Rect x="14" y="24" width="36" height="26" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Line x1="32" y1="10" x2="32" y2="21" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
            <Polyline points="27,16 32,22 37,16" fill="none" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" />
          </G>
        );
      case 'c36:unpack':
        return (
          <G>
            <Rect x="14" y="26" width="36" height="24" rx="4" fill="#0284C7" stroke="#075985" strokeWidth="2" />
            <Line x1="32" y1="23" x2="32" y2="10" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
            <Polyline points="27,15 32,9 37,15" fill="none" stroke="#EA580C" strokeWidth="2.8" strokeLinecap="round" />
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
