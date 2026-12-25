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

export const Wave11WordSvg: React.FC<{ svgKey: string; size?: number }> = memo(({
  svgKey,
  size = 56,
}) => {
  const renderIcon = () => {
    switch (svgKey) {
      // ============================================================
      // CAT 31: SPORTS & GAMES (50)
      // ============================================================
      case 'c31:soccer':
        return (
          <G>
            <Circle cx="32" cy="32" r="22" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
            <Polygon points="32,22 40,28 37,37 27,37 24,28" fill="#1E293B" />
            <Line x1="32" y1="22" x2="32" y2="11" stroke="#1E293B" strokeWidth="2" />
            <Line x1="40" y1="28" x2="52" y2="24" stroke="#1E293B" strokeWidth="2" />
            <Line x1="37" y1="37" x2="45" y2="49" stroke="#1E293B" strokeWidth="2" />
            <Line x1="27" y1="37" x2="19" y2="49" stroke="#1E293B" strokeWidth="2" />
            <Line x1="24" y1="28" x2="12" y2="24" stroke="#1E293B" strokeWidth="2" />
          </G>
        );
      case 'c31:basketball':
        return (
          <G>
            <Circle cx="32" cy="32" r="22" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.2" />
            <Line x1="32" y1="10" x2="32" y2="54" stroke="#431407" strokeWidth="2" />
            <Line x1="10" y1="32" x2="54" y2="32" stroke="#431407" strokeWidth="2" />
            <Path d="M16 17 Q28 32 16 47" fill="none" stroke="#431407" strokeWidth="2" strokeLinecap="round" />
            <Path d="M48 17 Q36 32 48 47" fill="none" stroke="#431407" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c31:tennis':
        return (
          <G>
            <Circle cx="32" cy="32" r="21" fill="#BEF264" stroke="#4D7C0F" strokeWidth="2.2" />
            <Path d="M18 17 Q30 32 18 47" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
            <Path d="M46 17 Q34 32 46 47" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          </G>
        );
      case 'c31:baseball':
        return (
          <G>
            <Circle cx="32" cy="32" r="21" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
            <Path d="M18 16 Q28 32 18 48" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
            <Path d="M46 16 Q36 32 46 48" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
            <Line x1="19" y1="22" x2="24" y2="23" stroke="#DC2626" strokeWidth="1.6" />
            <Line x1="21" y1="32" x2="26" y2="32" stroke="#DC2626" strokeWidth="1.6" />
            <Line x1="19" y1="42" x2="24" y2="41" stroke="#DC2626" strokeWidth="1.6" />
            <Line x1="45" y1="22" x2="40" y2="23" stroke="#DC2626" strokeWidth="1.6" />
            <Line x1="43" y1="32" x2="38" y2="32" stroke="#DC2626" strokeWidth="1.6" />
            <Line x1="45" y1="42" x2="40" y2="41" stroke="#DC2626" strokeWidth="1.6" />
          </G>
        );
      case 'c31:volleyball':
        return (
          <G>
            <Circle cx="32" cy="32" r="21" fill="#FEF08A" stroke="#1D4ED8" strokeWidth="2.2" />
            <Path d="M32 11 Q36 22 32 32" fill="none" stroke="#1D4ED8" strokeWidth="2" />
            <Path d="M32 32 Q44 37 51 42" fill="none" stroke="#1D4ED8" strokeWidth="2" />
            <Path d="M32 32 Q20 37 13 42" fill="none" stroke="#1D4ED8" strokeWidth="2" />
            <Path d="M16 19 Q32 25 48 19" fill="none" stroke="#2563EB" strokeWidth="2" />
          </G>
        );
      case 'c31:golf':
        return (
          <G>
            <Ellipse cx="32" cy="52" rx="22" ry="6" fill="#22C55E" />
            <Ellipse cx="26" cy="51" rx="6" ry="2.4" fill="#1E293B" />
            <Line x1="27" y1="51" x2="27" y2="12" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
            <Polygon points="27,13 47,20 27,27" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.4" />
            <Circle cx="42" cy="49" r="4.5" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
          </G>
        );
      case 'c31:cricket':
        return (
          <G>
            <Line x1="16" y1="52" x2="16" y2="20" stroke="#A16207" strokeWidth="3" strokeLinecap="round" />
            <Line x1="24" y1="52" x2="24" y2="20" stroke="#A16207" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="52" x2="32" y2="20" stroke="#A16207" strokeWidth="3" strokeLinecap="round" />
            <Line x1="15" y1="19" x2="33" y2="19" stroke="#CA8A04" strokeWidth="3" strokeLinecap="round" />
            <Rect x="41" y="21" width="9" height="27" rx="2" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />
            <Rect x="43.5" y="10" width="4" height="12" rx="1.5" fill="#78350F" />
            <Circle cx="12" cy="45" r="4.5" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.5" />
          </G>
        );
      case 'c31:badminton':
        return (
          <G>
            <Polygon points="22,12 42,12 36,36 28,36" fill="#F8FAFC" stroke="#475569" strokeWidth="1.8" />
            <Line x1="27" y1="12" x2="29" y2="36" stroke="#94A3B8" strokeWidth="1.4" />
            <Line x1="32" y1="12" x2="32" y2="36" stroke="#94A3B8" strokeWidth="1.4" />
            <Line x1="37" y1="12" x2="35" y2="36" stroke="#94A3B8" strokeWidth="1.4" />
            <Path d="M27 36 L37 36 L36 46 A4 4 0 0 1 28 46 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          </G>
        );
      case 'c31:table_tennis':
        return (
          <G>
            <Ellipse cx="28" cy="27" rx="16" ry="18" fill="#EF4444" stroke="#991B1B" strokeWidth="2" transform="rotate(-25 28 27)" />
            <Rect x="34" y="38" width="8" height="16" rx="2.5" fill="#D97706" stroke="#78350F" strokeWidth="1.8" transform="rotate(-25 38 46)" />
            <Circle cx="49" cy="18" r="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.6" />
          </G>
        );
      case 'c31:bowling':
        return (
          <G>
            <Path d="M35 12 C32 12 32 17 34 21 C30 27 29 38 32 50 L44 50 C47 38 46 27 42 21 C44 17 44 12 41 12 Z" fill="#F8FAFC" stroke="#475569" strokeWidth="1.8" />
            <Line x1="34" y1="22" x2="42" y2="22" stroke="#EF4444" strokeWidth="2.4" />
            <Circle cx="23" cy="41" r="14" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
            <Circle cx="20" cy="36" r="2" fill="#93C5FD" />
            <Circle cx="26" cy="36" r="2" fill="#93C5FD" />
            <Circle cx="23" cy="41" r="2" fill="#93C5FD" />
          </G>
        );
      case 'c31:boxing':
        return (
          <G>
            <Path d="M18 22 C18 14 44 14 44 26 L44 40 C44 45 39 48 33 48 L22 48 C17 48 16 42 16 36 C11 35 10 27 16 25 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
            <Rect x="20" y="46" width="22" height="9" rx="2.5" fill="#F8FAFC" stroke="#475569" strokeWidth="1.8" />
          </G>
        );
      case 'c31:karate':
        return (
          <G>
            <Polygon points="19,14 27,12 32,20 37,12 45,14 54,28 47,33 42,24 42,50 22,50 22,24 17,33 10,28" fill="#F8FAFC" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="27" y1="12" x2="32" y2="27" stroke="#64748B" strokeWidth="1.8" />
            <Line x1="37" y1="12" x2="32" y2="27" stroke="#64748B" strokeWidth="1.8" />
            <Rect x="21" y="34" width="22" height="5" fill="#0F172A" />
            <Polygon points="29,39 24,49 28,49 32,40 36,49 40,49 35,39" fill="#0F172A" />
          </G>
        );
      case 'c31:yoga':
        return (
          <G>
            <Circle cx="32" cy="14" r="5.5" fill="#F59E0B" />
            <Path d="M32 20 L32 39" fill="none" stroke="#7C3AED" strokeWidth="4.5" strokeLinecap="round" />
            <Polyline points="16,32 24,25 40,25 48,32" fill="none" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M16 48 Q24 38 32 42 Q40 38 48 48 Z" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="1.8" />
            <Line x1="12" y1="53" x2="52" y2="53" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c31:cycling':
        return (
          <G>
            <Circle cx="16" cy="43" r="10" fill="none" stroke="#0284C7" strokeWidth="3" />
            <Circle cx="48" cy="43" r="10" fill="none" stroke="#0284C7" strokeWidth="3" />
            <Polygon points="16,43 29,43 37,27 25,27" fill="none" stroke="#F97316" strokeWidth="2.8" strokeLinejoin="round" />
            <Line x1="37" y1="27" x2="48" y2="43" stroke="#F97316" strokeWidth="2.8" />
            <Line x1="22" y1="23" x2="29" y2="23" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <Polyline points="35,21 43,21 41,25" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c31:running':
        return (
          <G>
            <Circle cx="40" cy="14" r="5" fill="#EA580C" />
            <Line x1="37" y1="19" x2="30" y2="34" stroke="#0369A1" strokeWidth="4.2" strokeLinecap="round" />
            <Polyline points="21,26 35,23 47,29" fill="none" stroke="#0369A1" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <Polyline points="30,34 42,41 39,53" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <Polyline points="30,34 20,42 13,40" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c31:surfing':
        return (
          <G>
            <Path d="M10 49 Q21 42 32 49 T54 49" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M22 44 C24 23 31 12 37 11 C42 14 41 28 36 45 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
            <Line x1="35" y1="13" x2="29" y2="44" stroke="#EF4444" strokeWidth="2.5" />
          </G>
        );
      case 'c31:skiing':
        return (
          <G>
            <Line x1="12" y1="43" x2="50" y2="54" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
            <Line x1="16" y1="36" x2="54" y2="47" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
            <Circle cx="35" cy="14" r="5" fill="#F97316" />
            <Polyline points="33,19 29,31 38,41" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <Line x1="27" y1="26" x2="14" y2="39" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c31:skating':
        return (
          <G>
            <Path d="M20 14 L32 14 L34 32 L50 35 A5 5 0 0 1 54 40 L54 43 L18 43 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="14" y1="50" x2="54" y2="50" stroke="#64748B" strokeWidth="3.2" strokeLinecap="round" />
            <Line x1="24" y1="43" x2="24" y2="50" stroke="#64748B" strokeWidth="2.4" />
            <Line x1="44" y1="43" x2="44" y2="50" stroke="#64748B" strokeWidth="2.4" />
          </G>
        );
      case 'c31:rowing':
        return (
          <G>
            <Path d="M10 38 Q32 45 54 38 L47 47 L17 47 Z" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
            <Line x1="36" y1="14" x2="24" y2="53" stroke="#92400E" strokeWidth="2.6" strokeLinecap="round" />
            <Ellipse cx="22" cy="52" rx="5" ry="2.6" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.4" transform="rotate(-20 22 52)" />
            <Path d="M8 52 Q20 48 32 52 T56 52" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c31:archery':
        return (
          <G>
            <Circle cx="32" cy="32" r="21" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
            <Circle cx="32" cy="32" r="14" fill="#FFFFFF" />
            <Circle cx="32" cy="32" r="7" fill="#EF4444" />
            <Circle cx="32" cy="32" r="2.8" fill="#FACC15" />
            <Line x1="51" y1="13" x2="33" y2="31" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <Polygon points="48,10 54,10 51,16" fill="#16A34A" />
          </G>
        );
      case 'c31:fencing':
        return (
          <G>
            <Line x1="14" y1="50" x2="50" y2="14" stroke="#64748B" strokeWidth="2.8" strokeLinecap="round" />
            <Path d="M18 39 Q25 41 25 46" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="50" y1="50" x2="14" y2="14" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
            <Path d="M46 39 Q39 41 39 46" fill="none" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c31:gymnastics':
        return (
          <G>
            <Line x1="20" y1="8" x2="20" y2="28" stroke="#94A3B8" strokeWidth="2.2" />
            <Line x1="44" y1="8" x2="44" y2="28" stroke="#94A3B8" strokeWidth="2.2" />
            <Circle cx="20" cy="37" r="9" fill="none" stroke="#B45309" strokeWidth="3.5" />
            <Circle cx="44" cy="37" r="9" fill="none" stroke="#B45309" strokeWidth="3.5" />
          </G>
        );
      case 'c31:diving':
        return (
          <G>
            <Line x1="10" y1="36" x2="38" y2="36" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
            <Line x1="10" y1="36" x2="18" y2="49" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M10 52 Q24 47 38 52 T56 52" fill="none" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
            <Circle cx="44" cy="21" r="4.5" fill="#EA580C" />
            <Path d="M41 26 L51 39" fill="none" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c31:sailing':
        return (
          <G>
            <Polygon points="31,10 31,42 15,42" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.8" />
            <Polygon points="34,15 34,42 49,42" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.8" />
            <Polygon points="12,44 52,44 45,52 19,52" fill="#0F766E" stroke="#134E4A" strokeWidth="1.8" />
          </G>
        );
      case 'c31:climbing':
        return (
          <G>
            <Polygon points="16,54 28,12 48,12 48,54" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <Circle cx="35" cy="22" r="3.5" fill="#EF4444" />
            <Circle cx="28" cy="34" r="3.5" fill="#FACC15" />
            <Circle cx="40" cy="42" r="3.5" fill="#22C55E" />
            <Circle cx="32" cy="14" r="2.5" fill="#3B82F6" />
          </G>
        );
      case 'c31:camping':
        return (
          <G>
            <Polygon points="32,12 54,50 10,50" fill="#F97316" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
            <Polygon points="32,29 41,50 23,50" fill="#431407" />
            <Line x1="27" y1="8" x2="32" y2="12" stroke="#78350F" strokeWidth="2" />
            <Line x1="37" y1="8" x2="32" y2="12" stroke="#78350F" strokeWidth="2" />
          </G>
        );
      case 'c31:fishing':
        return (
          <G>
            <Path d="M12 50 Q25 18 46 14" fill="none" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
            <Line x1="46" y1="14" x2="46" y2="41" stroke="#64748B" strokeWidth="1.6" />
            <Path d="M46 41 V47 A4 4 0 0 1 38 47" fill="none" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
            <Ellipse cx="45" cy="31" rx="4" ry="5.5" fill="#EF4444" stroke="#991B1B" strokeWidth="1.4" />
          </G>
        );
      case 'c31:hiking':
        return (
          <G>
            <Polygon points="10,49 26,18 40,49" fill="#64748B" stroke="#334155" strokeWidth="1.8" />
            <Polygon points="28,49 42,24 55,49" fill="#475569" stroke="#1E293B" strokeWidth="1.8" />
            <Polygon points="22,26 26,18 30,26" fill="#FFFFFF" />
            <Path d="M16 53 Q32 45 48 53" fill="none" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c31:jogging':
        return (
          <G>
            <Path d="M14 45 L16 26 L26 26 L36 37 L50 39 A4 4 0 0 1 54 44 L54 48 L14 48 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
            <Rect x="13" y="47" width="42" height="5" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
            <Line x1="27" y1="30" x2="32" y2="27" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <Line x1="31" y1="34" x2="36" y2="31" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c31:dumbbell':
        return (
          <G>
            <Rect x="10" y="21" width="8" height="22" rx="2.5" fill="#1E293B" />
            <Rect x="16" y="17" width="7" height="30" rx="2.5" fill="#334155" />
            <Rect x="23" y="29" width="18" height="6" fill="#94A3B8" stroke="#475569" strokeWidth="1.4" />
            <Rect x="41" y="17" width="7" height="30" rx="2.5" fill="#334155" />
            <Rect x="46" y="21" width="8" height="22" rx="2.5" fill="#1E293B" />
          </G>
        );
      case 'c31:treadmill':
        return (
          <G>
            <Polygon points="10,48 48,42 54,48 12,53" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Line x1="45" y1="44" x2="50" y2="16" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
            <Rect x="39" y="12" width="15" height="8" rx="2" fill="#0284C7" />
          </G>
        );
      case 'c31:jump_rope':
        return (
          <G>
            <Rect x="14" y="14" width="6" height="16" rx="2.5" fill="#EF4444" stroke="#991B1B" strokeWidth="1.6" />
            <Rect x="44" y="14" width="6" height="16" rx="2.5" fill="#EF4444" stroke="#991B1B" strokeWidth="1.6" />
            <Path d="M17 30 C17 55 47 55 47 30" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c31:yoga_mat':
        return (
          <G>
            <Rect x="12" y="34" width="38" height="14" rx="4" fill="#14B8A6" stroke="#0F766E" strokeWidth="2" />
            <Circle cx="19" cy="41" r="7" fill="#5EEAD4" stroke="#0F766E" strokeWidth="2" />
            <Circle cx="19" cy="41" r="3" fill="#0F766E" />
          </G>
        );
      case 'c31:whistle':
        return (
          <G>
            <Path d="M16 34 A13 13 0 1 0 38 24 L51 24 L51 34 L39 34 A13 13 0 0 0 16 34 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
            <Circle cx="26" cy="36" r="5" fill="#1E293B" />
            <Circle cx="12" cy="36" r="4" fill="none" stroke="#64748B" strokeWidth="2" />
          </G>
        );
      case 'c31:scoreboard':
        return (
          <G>
            <Rect x="10" y="16" width="44" height="32" rx="4" fill="#0F172A" stroke="#334155" strokeWidth="2" />
            <Rect x="15" y="24" width="14" height="18" rx="2" fill="#1E293B" />
            <Rect x="35" y="24" width="14" height="18" rx="2" fill="#1E293B" />
            <SvgText x="22" y="38" textAnchor="middle" fill="#22C55E" fontSize="13" fontWeight="800">2</SvgText>
            <SvgText x="42" y="38" textAnchor="middle" fill="#FACC15" fontSize="13" fontWeight="800">1</SvgText>
          </G>
        );
      case 'c31:stopwatch':
        return (
          <G>
            <Rect x="28" y="8" width="8" height="6" rx="1.5" fill="#475569" />
            <Circle cx="32" cy="35" r="19" fill="#E2E8F0" stroke="#334155" strokeWidth="2.4" />
            <Circle cx="32" cy="35" r="14.5" fill="#FFFFFF" />
            <Line x1="32" y1="35" x2="32" y2="23" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="32" y1="35" x2="40" y2="35" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c31:goalpost':
        return (
          <G>
            <Polyline points="12,50 12,18 52,18 52,50" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
            <Polyline points="12,50 12,18 52,18 52,50" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="20" y1="18" x2="20" y2="50" stroke="#94A3B8" strokeWidth="1.4" />
            <Line x1="32" y1="18" x2="32" y2="50" stroke="#94A3B8" strokeWidth="1.4" />
            <Line x1="44" y1="18" x2="44" y2="50" stroke="#94A3B8" strokeWidth="1.4" />
            <Line x1="12" y1="29" x2="52" y2="29" stroke="#94A3B8" strokeWidth="1.4" />
            <Line x1="12" y1="40" x2="52" y2="40" stroke="#94A3B8" strokeWidth="1.4" />
          </G>
        );
      case 'c31:racket':
        return (
          <G>
            <Ellipse cx="36" cy="24" rx="14" ry="17" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.8" transform="rotate(35 36 24)" />
            <Line x1="23" y1="41" x2="13" y2="53" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
          </G>
        );
      case 'c31:bat':
        return (
          <G>
            <Path d="M44 12 L52 20 L23 47 L16 40 Z" fill="#D97706" stroke="#78350F" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="18" y1="44" x2="11" y2="51" stroke="#431407" strokeWidth="4.5" strokeLinecap="round" />
          </G>
        );
      case 'c31:puck':
        return (
          <G>
            <Ellipse cx="32" cy="39" rx="20" ry="9" fill="#0F172A" />
            <Rect x="12" y="29" width="40" height="10" fill="#1E293B" />
            <Ellipse cx="32" cy="29" rx="20" ry="9" fill="#334155" stroke="#0F172A" strokeWidth="1.8" />
          </G>
        );
      case 'c31:chess':
        return (
          <G>
            <Line x1="32" y1="9" x2="32" y2="17" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="28" y1="13" x2="36" y2="13" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <Path d="M23 19 L41 19 L37 31 L40 44 L24 44 L27 31 Z" fill="#1E293B" />
            <Rect x="18" y="45" width="28" height="8" rx="2" fill="#334155" stroke="#0F172A" strokeWidth="1.8" />
          </G>
        );
      case 'c31:checkers':
        return (
          <G>
            <Ellipse cx="26" cy="40" rx="14" ry="8" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
            <Ellipse cx="38" cy="31" rx="14" ry="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Ellipse cx="38" cy="25" rx="14" ry="8" fill="#334155" stroke="#0F172A" strokeWidth="2" />
          </G>
        );
      case 'c31:dice':
        return (
          <G>
            <Rect x="14" y="14" width="36" height="36" rx="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
            <Circle cx="24" cy="24" r="3" fill="#1E293B" />
            <Circle cx="40" cy="24" r="3" fill="#1E293B" />
            <Circle cx="32" cy="32" r="3" fill="#DC2626" />
            <Circle cx="24" cy="40" r="3" fill="#1E293B" />
            <Circle cx="40" cy="40" r="3" fill="#1E293B" />
          </G>
        );
      case 'c31:domino':
        return (
          <G>
            <Rect x="20" y="10" width="24" height="44" rx="4" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.2" />
            <Line x1="22" y1="32" x2="42" y2="32" stroke="#475569" strokeWidth="2" />
            <Circle cx="28" cy="19" r="2.6" fill="#0F172A" />
            <Circle cx="36" cy="24" r="2.6" fill="#0F172A" />
            <Circle cx="32" cy="43" r="2.8" fill="#DC2626" />
          </G>
        );
      case 'c31:puzzle':
        return (
          <G>
            <Path d="M16 18 H28 A4 4 0 0 1 36 18 H46 V28 A4 4 0 0 1 46 36 V48 H16 Z" fill="#10B981" stroke="#065F46" strokeWidth="2.2" strokeLinejoin="round" />
            <Circle cx="16" cy="32" r="4" fill="#FFFFFF" />
          </G>
        );
      case 'c31:card_game':
        return (
          <G>
            <Rect x="15" y="13" width="26" height="36" rx="3.5" fill="#F1F5F9" stroke="#475569" strokeWidth="2" transform="rotate(-8 28 31)" />
            <Rect x="23" y="15" width="26" height="36" rx="3.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <Path d="M36 27 C34 24 30 24 30 28 C30 33 36 37 36 37 C36 37 42 33 42 28 C42 24 38 24 36 27 Z" fill="#DC2626" />
          </G>
        );
      case 'c31:kite':
        return (
          <G>
            <Polygon points="32,10 50,26 32,46 14,26" fill="#EC4899" stroke="#9D174D" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="32" y1="10" x2="32" y2="46" stroke="#FDE047" strokeWidth="2" />
            <Line x1="14" y1="26" x2="50" y2="26" stroke="#FDE047" strokeWidth="2" />
            <Path d="M32 46 Q25 53 34 57" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c31:yoyo':
        return (
          <G>
            <Line x1="32" y1="8" x2="32" y2="22" stroke="#64748B" strokeWidth="2" />
            <Circle cx="32" cy="36" r="15" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2.2" />
            <Circle cx="32" cy="36" r="6" fill="#FACC15" />
          </G>
        );
      case 'c31:trophy':
        return (
          <G>
            <Path d="M18 14 H46 L43 32 A11 11 0 0 1 21 32 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            <Path d="M18 17 H12 V25 Q12 30 20 30" fill="none" stroke="#B45309" strokeWidth="2.2" />
            <Path d="M46 17 H52 V25 Q52 30 44 30" fill="none" stroke="#B45309" strokeWidth="2.2" />
            <Rect x="29" y="42" width="6" height="8" fill="#D97706" />
            <Rect x="20" y="49" width="24" height="6" rx="2" fill="#92400E" />
          </G>
        );
      case 'c31:medal':
        return (
          <G>
            <Polygon points="21,10 30,10 34,27 25,27" fill="#DC2626" />
            <Polygon points="43,10 34,10 30,27 39,27" fill="#2563EB" />
            <Circle cx="32" cy="39" r="14" fill="#FACC15" stroke="#B45309" strokeWidth="2.2" />
            <Polygon points="32,31 35,36 40,37 36,41 37,46 32,43 27,46 28,41 24,37 29,36" fill="#FEF08A" />
          </G>
        );

      // ============================================================
      // CAT 32: MUSIC, ART & HOBBIES (50)
      // ============================================================
      case 'c32:piano':
        return (
          <G>
            <Rect x="10" y="16" width="44" height="32" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
            <Line x1="21" y1="16" x2="21" y2="48" stroke="#CBD5E1" strokeWidth="1.6" />
            <Line x1="32" y1="16" x2="32" y2="48" stroke="#CBD5E1" strokeWidth="1.6" />
            <Line x1="43" y1="16" x2="43" y2="48" stroke="#CBD5E1" strokeWidth="1.6" />
            <Rect x="18" y="16" width="6" height="19" rx="1" fill="#0F172A" />
            <Rect x="29" y="16" width="6" height="19" rx="1" fill="#0F172A" />
            <Rect x="40" y="16" width="6" height="19" rx="1" fill="#0F172A" />
          </G>
        );
      case 'c32:guitar':
        return (
          <G>
            <Circle cx="24" cy="40" r="13" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Circle cx="31" cy="31" r="9" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Line x1="34" y1="28" x2="49" y2="12" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
            <Circle cx="25" cy="38" r="4.5" fill="#431407" />
          </G>
        );
      case 'c32:violin':
        return (
          <G>
            <Ellipse cx="26" cy="41" rx="11" ry="10" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Ellipse cx="32" cy="31" rx="8" ry="8" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Line x1="35" y1="26" x2="47" y2="12" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />
            <Line x1="16" y1="20" x2="48" y2="44" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c32:drums':
        return (
          <G>
            <Rect x="14" y="24" width="36" height="24" rx="4" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
            <Ellipse cx="32" cy="24" rx="18" ry="6" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
            <Line x1="18" y1="12" x2="29" y2="23" stroke="#92400E" strokeWidth="2.6" strokeLinecap="round" />
            <Line x1="46" y1="12" x2="35" y2="23" stroke="#92400E" strokeWidth="2.6" strokeLinecap="round" />
          </G>
        );
      case 'c32:flute':
        return (
          <G>
            <Line x1="12" y1="45" x2="52" y2="19" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
            <Line x1="12" y1="45" x2="52" y2="19" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
            <Circle cx="24" cy="37" r="2" fill="#0F172A" />
            <Circle cx="30" cy="33" r="2" fill="#0F172A" />
            <Circle cx="36" cy="29" r="2" fill="#0F172A" />
            <Circle cx="42" cy="25" r="2" fill="#0F172A" />
          </G>
        );
      case 'c32:trumpet':
        return (
          <G>
            <Rect x="14" y="29" width="26" height="7" rx="2" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" />
            <Polygon points="38,29 52,18 52,46 38,36" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" strokeLinejoin="round" />
            <Line x1="23" y1="22" x2="23" y2="29" stroke="#A16207" strokeWidth="2.5" />
            <Line x1="29" y1="22" x2="29" y2="29" stroke="#A16207" strokeWidth="2.5" />
            <Line x1="35" y1="22" x2="35" y2="29" stroke="#A16207" strokeWidth="2.5" />
          </G>
        );
      case 'c32:saxophone':
        return (
          <G>
            <Path d="M22 14 L29 14 L32 42 A7 7 0 0 0 46 42 L48 33 L54 35 L49 46 C45 53 31 53 28 43 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="30" cy="24" r="1.8" fill="#78350F" />
            <Circle cx="30" cy="31" r="1.8" fill="#78350F" />
          </G>
        );
      case 'c32:harp':
        return (
          <G>
            <Line x1="19" y1="14" x2="19" y2="52" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
            <Path d="M19 14 Q36 10 47 22 L34 52 H16" fill="none" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
            <Line x1="25" y1="14" x2="25" y2="50" stroke="#FACC15" strokeWidth="1.5" />
            <Line x1="31" y1="15" x2="31" y2="50" stroke="#FACC15" strokeWidth="1.5" />
            <Line x1="37" y1="17" x2="37" y2="42" stroke="#FACC15" strokeWidth="1.5" />
          </G>
        );
      case 'c32:accordion':
        return (
          <G>
            <Rect x="11" y="18" width="9" height="28" rx="2" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.8" />
            <Rect x="20" y="21" width="24" height="22" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" />
            <Line x1="26" y1="21" x2="26" y2="43" stroke="#475569" strokeWidth="1.6" />
            <Line x1="32" y1="21" x2="32" y2="43" stroke="#475569" strokeWidth="1.6" />
            <Line x1="38" y1="21" x2="38" y2="43" stroke="#475569" strokeWidth="1.6" />
            <Rect x="44" y="18" width="9" height="28" rx="2" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.8" />
          </G>
        );
      case 'c32:tambourine':
        return (
          <G>
            <Circle cx="32" cy="32" r="19" fill="#FDE68A" stroke="#B45309" strokeWidth="4" />
            <Circle cx="32" cy="13" r="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
            <Circle cx="51" cy="32" r="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
            <Circle cx="32" cy="51" r="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
            <Circle cx="13" cy="32" r="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.2" />
          </G>
        );
      case 'c32:xylophone':
        return (
          <G>
            <Rect x="10" y="14" width="7" height="36" rx="2" fill="#EF4444" />
            <Rect x="19" y="17" width="7" height="30" rx="2" fill="#F97316" />
            <Rect x="28" y="20" width="7" height="24" rx="2" fill="#FACC15" />
            <Rect x="37" y="23" width="7" height="18" rx="2" fill="#22C55E" />
            <Rect x="46" y="26" width="7" height="12" rx="2" fill="#3B82F6" />
          </G>
        );
      case 'c32:harmonica':
        return (
          <G>
            <Rect x="10" y="25" width="44" height="15" rx="3" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
            <Rect x="16" y="29" width="5" height="6" rx="1" fill="#0F172A" />
            <Rect x="24" y="29" width="5" height="6" rx="1" fill="#0F172A" />
            <Rect x="32" y="29" width="5" height="6" rx="1" fill="#0F172A" />
            <Rect x="40" y="29" width="5" height="6" rx="1" fill="#0F172A" />
          </G>
        );
      case 'c32:music_note':
        return (
          <G>
            <Line x1="25" y1="43" x2="25" y2="16" stroke="#7C3AED" strokeWidth="3.5" />
            <Line x1="45" y1="39" x2="45" y2="13" stroke="#7C3AED" strokeWidth="3.5" />
            <Polygon points="24,14 47,11 47,17 24,20" fill="#7C3AED" />
            <Ellipse cx="20" cy="45" rx="6.5" ry="5" fill="#7C3AED" />
            <Ellipse cx="40" cy="41" rx="6.5" ry="5" fill="#7C3AED" />
          </G>
        );
      case 'c32:melody':
        return (
          <G>
            <Line x1="10" y1="23" x2="54" y2="23" stroke="#94A3B8" strokeWidth="1.6" />
            <Line x1="10" y1="32" x2="54" y2="32" stroke="#94A3B8" strokeWidth="1.6" />
            <Line x1="10" y1="41" x2="54" y2="41" stroke="#94A3B8" strokeWidth="1.6" />
            <Circle cx="22" cy="41" r="4.5" fill="#2563EB" />
            <Line x1="26" y1="41" x2="26" y2="19" stroke="#2563EB" strokeWidth="2.5" />
            <Circle cx="40" cy="32" r="4.5" fill="#2563EB" />
            <Line x1="44" y1="32" x2="44" y2="14" stroke="#2563EB" strokeWidth="2.5" />
          </G>
        );
      case 'c32:choir':
        return (
          <G>
            <Circle cx="18" cy="24" r="6" fill="#F59E0B" />
            <Path d="M10 49 A8 11 0 0 1 26 49 Z" fill="#2563EB" />
            <Circle cx="46" cy="24" r="6" fill="#F59E0B" />
            <Path d="M38 49 A8 11 0 0 1 54 49 Z" fill="#2563EB" />
            <Circle cx="32" cy="20" r="6.5" fill="#EA580C" />
            <Path d="M22 49 A10 13 0 0 1 42 49 Z" fill="#1D4ED8" />
          </G>
        );
      case 'c32:concert':
        return (
          <G>
            <Polygon points="12,12 29,48 12,48" fill="#FEF08A" opacity="0.65" />
            <Polygon points="52,12 35,48 52,48" fill="#FEF08A" opacity="0.65" />
            <Circle cx="32" cy="26" r="6" fill="#7C3AED" />
            <Rect x="25" y="34" width="14" height="15" rx="4" fill="#5B21B6" />
          </G>
        );
      case 'c32:stage':
        return (
          <G>
            <Rect x="10" y="14" width="44" height="32" fill="#1E293B" />
            <Path d="M10 14 Q20 26 10 46 Z" fill="#DC2626" />
            <Path d="M54 14 Q44 26 54 46 Z" fill="#DC2626" />
            <Rect x="8" y="45" width="48" height="8" rx="2" fill="#B45309" />
          </G>
        );
      case 'c32:spotlight':
        return (
          <G>
            <Rect x="22" y="10" width="20" height="11" rx="3" fill="#334155" />
            <Polygon points="25,21 39,21 53,53 11,53" fill="#FDE047" opacity="0.7" />
          </G>
        );
      case 'c32:easel':
        return (
          <G>
            <Line x1="32" y1="10" x2="17" y2="54" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="10" x2="47" y2="54" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
            <Rect x="19" y="16" width="26" height="22" rx="2" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.2" />
            <Line x1="15" y1="39" x2="49" y2="39" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c32:canvas':
        return (
          <G>
            <Rect x="14" y="14" width="36" height="36" rx="2" fill="#F8FAFC" stroke="#92400E" strokeWidth="3" />
            <Circle cx="26" cy="26" r="5" fill="#FACC15" />
            <Polygon points="18,46 28,33 38,46" fill="#22C55E" />
          </G>
        );
      case 'c32:paintbrush':
        return (
          <G>
            <Line x1="14" y1="50" x2="38" y2="26" stroke="#B45309" strokeWidth="5.5" strokeLinecap="round" />
            <Path d="M38 26 L46 16 C51 14 52 21 48 25 L41 29 Z" fill="#EC4899" stroke="#9D174D" strokeWidth="1.8" />
          </G>
        );
      case 'c32:palette':
        return (
          <G>
            <Path d="M32 12 C18 12 11 23 11 33 C11 45 20 52 30 52 C35 52 36 47 34 44 C33 41 36 39 40 39 C47 39 53 34 53 26 C53 17 43 12 32 12 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
            <Circle cx="23" cy="24" r="3.5" fill="#EF4444" />
            <Circle cx="34" cy="20" r="3.5" fill="#2563EB" />
            <Circle cx="44" cy="26" r="3.5" fill="#22C55E" />
            <Circle cx="21" cy="37" r="3.5" fill="#FACC15" />
          </G>
        );
      case 'c32:watercolor':
        return (
          <G>
            <Rect x="10" y="18" width="44" height="28" rx="3" fill="#F1F5F9" stroke="#475569" strokeWidth="2" />
            <Circle cx="19" cy="26" r="4" fill="#EF4444" />
            <Circle cx="32" cy="26" r="4" fill="#FACC15" />
            <Circle cx="45" cy="26" r="4" fill="#3B82F6" />
            <Circle cx="19" cy="38" r="4" fill="#22C55E" />
            <Circle cx="32" cy="38" r="4" fill="#A855F7" />
            <Circle cx="45" cy="38" r="4" fill="#F97316" />
          </G>
        );
      case 'c32:sketchbook':
        return (
          <G>
            <Rect x="17" y="12" width="33" height="40" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="2.2" />
            <Line x1="13" y1="18" x2="21" y2="18" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="13" y1="26" x2="21" y2="26" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="13" y1="34" x2="21" y2="34" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="13" y1="42" x2="21" y2="42" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="25" y1="24" x2="43" y2="24" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <Polygon points="26,39 34,30 43,39" fill="none" stroke="#475569" strokeWidth="2" />
          </G>
        );
      case 'c32:portrait':
        return (
          <G>
            <Rect x="15" y="11" width="34" height="42" rx="2" fill="#FEF3C7" stroke="#92400E" strokeWidth="3.5" />
            <Circle cx="32" cy="26" r="6.5" fill="#F59E0B" />
            <Path d="M21 48 A11 11 0 0 1 43 48 Z" fill="#0F766E" />
          </G>
        );
      case 'c32:landscape':
        return (
          <G>
            <Rect x="10" y="15" width="44" height="34" rx="2" fill="#BAE6FD" stroke="#92400E" strokeWidth="3" />
            <Circle cx="44" cy="24" r="4.5" fill="#FACC15" />
            <Polygon points="12,47 26,28 38,47" fill="#16A34A" />
            <Polygon points="28,47 41,31 52,47" fill="#15803D" />
          </G>
        );
      case 'c32:sculpture':
        return (
          <G>
            <Circle cx="32" cy="20" r="8" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
            <Path d="M22 40 C22 30 42 30 42 40 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            <Rect x="18" y="40" width="28" height="14" rx="2" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          </G>
        );
      case 'c32:pottery':
        return (
          <G>
            <Ellipse cx="32" cy="51" rx="18" ry="4" fill="#64748B" />
            <Path d="M25 18 H39 L37 25 C44 29 44 43 37 48 H27 C20 43 20 29 27 25 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          </G>
        );
      case 'c32:origami':
        return (
          <G>
            <Polygon points="32,12 18,35 34,39" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
            <Polygon points="34,39 52,22 32,30" fill="#7DD3FC" stroke="#0369A1" strokeWidth="1.8" />
            <Polygon points="12,28 24,33 18,35" fill="#0284C7" />
          </G>
        );
      case 'c32:knitting':
        return (
          <G>
            <Circle cx="32" cy="36" r="15" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
            <Path d="M21 29 Q32 23 43 29" fill="none" stroke="#FBCFE8" strokeWidth="2" strokeLinecap="round" />
            <Path d="M21 41 Q32 35 43 41" fill="none" stroke="#FBCFE8" strokeWidth="2" strokeLinecap="round" />
            <Line x1="15" y1="12" x2="45" y2="48" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
            <Line x1="49" y1="12" x2="19" y2="48" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
          </G>
        );
      case 'c32:sewing':
        return (
          <G>
            <Rect x="12" y="42" width="40" height="10" rx="2" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.8" />
            <Path d="M44 42 V20 H20 V30 H27" fill="none" stroke="#0EA5E9" strokeWidth="7" strokeLinejoin="round" />
            <Line x1="20" y1="30" x2="20" y2="40" stroke="#475569" strokeWidth="2.2" />
          </G>
        );
      case 'c32:embroidery':
        return (
          <G>
            <Circle cx="32" cy="34" r="17" fill="#FEF3C7" stroke="#B45309" strokeWidth="3.5" />
            <Rect x="29" y="10" width="6" height="5" fill="#94A3B8" />
            <Circle cx="32" cy="34" r="5" fill="#EF4444" />
            <Path d="M32 34 L32 45" fill="none" stroke="#16A34A" strokeWidth="2.2" />
          </G>
        );
      case 'c32:crochet':
        return (
          <G>
            <Circle cx="24" cy="40" r="12" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="2" />
            <Path d="M47 13 L29 45" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M47 13 Q52 11 50 17" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c32:quilt':
        return (
          <G>
            <Rect x="13" y="13" width="19" height="19" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
            <Rect x="32" y="13" width="19" height="19" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.5" />
            <Rect x="13" y="32" width="19" height="19" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1.5" />
            <Rect x="32" y="32" width="19" height="19" fill="#22C55E" stroke="#FFFFFF" strokeWidth="1.5" />
          </G>
        );
      case 'c32:beading':
        return (
          <G>
            <Path d="M12 20 Q32 48 52 20" fill="none" stroke="#64748B" strokeWidth="1.8" />
            <Circle cx="18" cy="27" r="4.5" fill="#EF4444" />
            <Circle cx="27" cy="33" r="4.5" fill="#FACC15" />
            <Circle cx="37" cy="33" r="4.5" fill="#22C55E" />
            <Circle cx="46" cy="27" r="4.5" fill="#3B82F6" />
          </G>
        );
      case 'c32:calligraphy':
        return (
          <G>
            <Polygon points="44,12 52,20 26,46 16,48 18,38" fill="#0F172A" />
            <Line x1="16" y1="48" x2="29" y2="35" stroke="#F8FAFC" strokeWidth="1.8" />
            <Path d="M14 54 Q30 50 48 54" fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c32:photography':
        return (
          <G>
            <Rect x="11" y="20" width="42" height="30" rx="5" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Rect x="24" y="14" width="16" height="6" rx="2" fill="#475569" />
            <Circle cx="32" cy="35" r="10" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2.5" />
          </G>
        );
      case 'c32:tripod':
        return (
          <G>
            <Rect x="22" y="12" width="20" height="12" rx="2" fill="#1E293B" />
            <Line x1="32" y1="24" x2="15" y2="53" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
            <Line x1="32" y1="24" x2="32" y2="54" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
            <Line x1="32" y1="24" x2="49" y2="53" stroke="#475569" strokeWidth="3.2" strokeLinecap="round" />
          </G>
        );
      case 'c32:film_reel':
        return (
          <G>
            <Circle cx="32" cy="32" r="21" fill="#334155" stroke="#0F172A" strokeWidth="2.2" />
            <Circle cx="32" cy="19" r="4.5" fill="#E2E8F0" />
            <Circle cx="32" cy="45" r="4.5" fill="#E2E8F0" />
            <Circle cx="19" cy="32" r="4.5" fill="#E2E8F0" />
            <Circle cx="45" cy="32" r="4.5" fill="#E2E8F0" />
            <Circle cx="32" cy="32" r="3" fill="#0F172A" />
          </G>
        );
      case 'c32:puppet':
        return (
          <G>
            <Line x1="16" y1="10" x2="48" y2="10" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="22" y1="10" x2="22" y2="31" stroke="#94A3B8" strokeWidth="1.5" />
            <Line x1="42" y1="10" x2="42" y2="31" stroke="#94A3B8" strokeWidth="1.5" />
            <Circle cx="32" cy="24" r="6" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" />
            <Polygon points="24,31 40,31 44,50 20,50" fill="#EC4899" stroke="#9D174D" strokeWidth="1.8" />
          </G>
        );
      case 'c32:magic_trick':
        return (
          <G>
            <Rect x="20" y="25" width="24" height="24" rx="2" fill="#1E293B" />
            <Rect x="13" y="45" width="38" height="6" rx="2" fill="#0F172A" />
            <Rect x="20" y="40" width="24" height="5" fill="#EF4444" />
            <Polygon points="32,10 34,15 39,16 35,19 36,24 32,21 28,24 29,19 25,16 30,15" fill="#FACC15" />
          </G>
        );
      case 'c32:stamp_album':
        return (
          <G>
            <Rect x="15" y="13" width="34" height="38" rx="3" fill="#0F766E" stroke="#134E4A" strokeWidth="2" />
            <Rect x="23" y="21" width="18" height="22" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3,2" />
            <Circle cx="32" cy="32" r="5" fill="#F97316" />
          </G>
        );
      case 'c32:coin_album':
        return (
          <G>
            <Rect x="14" y="14" width="36" height="36" rx="3" fill="#1E3A8A" stroke="#172554" strokeWidth="2" />
            <Circle cx="25" cy="26" r="5" fill="#FACC15" />
            <Circle cx="39" cy="26" r="5" fill="#CBD5E1" />
            <Circle cx="25" cy="40" r="5" fill="#F59E0B" />
            <Circle cx="39" cy="40" r="5" fill="#FACC15" />
          </G>
        );
      case 'c32:model_plane':
        return (
          <G>
            <Polygon points="12,32 52,16 42,46 31,37" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="52" y1="16" x2="29" y2="39" stroke="#0284C7" strokeWidth="2" />
          </G>
        );
      case 'c32:telescope':
        return (
          <G>
            <Polygon points="14,29 49,15 53,24 17,37" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="33" y1="31" x2="23" y2="53" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
            <Line x1="33" y1="31" x2="43" y2="53" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c32:binoculars':
        return (
          <G>
            <Rect x="14" y="18" width="13" height="28" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Rect x="37" y="18" width="13" height="28" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Rect x="27" y="25" width="10" height="7" fill="#64748B" />
            <Circle cx="20.5" cy="44" r="5" fill="#38BDF8" />
            <Circle cx="43.5" cy="44" r="5" fill="#38BDF8" />
          </G>
        );
      case 'c32:birdwatching':
        return (
          <G>
            <Line x1="12" y1="45" x2="52" y2="45" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
            <Ellipse cx="31" cy="33" rx="11" ry="8" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.8" />
            <Circle cx="39" cy="24" r="5.5" fill="#0284C7" />
            <Polygon points="44,23 50,25 44,27" fill="#F59E0B" />
            <Circle cx="40" cy="23" r="1.3" fill="#FFFFFF" />
          </G>
        );
      case 'c32:chessboard':
        return (
          <G>
            <Rect x="14" y="14" width="36" height="36" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
            <Rect x="14" y="14" width="12" height="12" fill="#1E293B" />
            <Rect x="38" y="14" width="12" height="12" fill="#1E293B" />
            <Rect x="26" y="26" width="12" height="12" fill="#1E293B" />
            <Rect x="14" y="38" width="12" height="12" fill="#1E293B" />
            <Rect x="38" y="38" width="12" height="12" fill="#1E293B" />
          </G>
        );
      case 'c32:baking':
        return (
          <G>
            <Path d="M16 32 H48 A16 14 0 0 1 16 32 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
            <Line x1="36" y1="30" x2="47" y2="14" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
            <Ellipse cx="32" cy="49" rx="14" ry="3" fill="#CBD5E1" />
          </G>
        );
      case 'c32:scrapbook':
        return (
          <G>
            <Rect x="15" y="13" width="34" height="38" rx="4" fill="#F472B6" stroke="#9D174D" strokeWidth="2" />
            <Rect x="22" y="20" width="20" height="14" rx="2" fill="#FFFFFF" />
            <Path d="M32 39 C30 37 27 37 27 40 C27 44 32 46 32 46 C32 46 37 44 37 40 C37 37 34 37 32 39 Z" fill="#FFFFFF" />
          </G>
        );

      // ============================================================
      // CAT 33: TOOLS & HARDWARE (50)
      // ============================================================
      case 'c33:hammer':
        return (
          <G>
            <Line x1="32" y1="24" x2="32" y2="54" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
            <Path d="M14 14 H42 L50 22 H40 L37 25 H14 Z" fill="#64748B" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
          </G>
        );
      case 'c33:screwdriver':
        return (
          <G>
            <Rect x="27" y="34" width="10" height="20" rx="4" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
            <Line x1="32" y1="14" x2="32" y2="34" stroke="#94A3B8" strokeWidth="4" />
            <Rect x="29" y="10" width="6" height="5" fill="#475569" />
          </G>
        );
      case 'c33:wrench':
        return (
          <G>
            <Path d="M17 47 L38 26 A9 9 0 1 1 48 16 L43 21 L47 25 L52 20 A9 9 0 0 1 41 31 L22 50 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
          </G>
        );
      case 'c33:pliers':
        return (
          <G>
            <Path d="M26 11 L30 27 L19 52" fill="none" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M38 11 L34 27 L45 52" fill="none" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <Circle cx="32" cy="26" r="4.5" fill="#64748B" stroke="#1E293B" strokeWidth="1.8" />
          </G>
        );
      case 'c33:saw':
        return (
          <G>
            <Rect x="11" y="21" width="12" height="16" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Polygon points="23,23 54,28 52,36 23,36" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
            <Polyline points="24,36 27,39 30,36 33,39 36,36 39,39 42,36 45,39 48,36" fill="none" stroke="#475569" strokeWidth="1.8" />
          </G>
        );
      case 'c33:handsaw':
        return (
          <G>
            <Path d="M16 40 V20 H50 V40" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinejoin="round" />
            <Line x1="16" y1="40" x2="50" y2="40" stroke="#64748B" strokeWidth="3" />
            <Rect x="11" y="34" width="7" height="14" rx="2" fill="#1E293B" />
          </G>
        );
      case 'c33:power_drill':
        return (
          <G>
            <Rect x="15" y="18" width="27" height="14" rx="3" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Polygon points="42,21 51,24 51,27 42,29" fill="#475569" />
            <Line x1="51" y1="25" x2="57" y2="25" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
            <Rect x="21" y="32" width="9" height="18" rx="2" fill="#1E293B" />
          </G>
        );
      case 'c33:nail':
        return (
          <G>
            <Rect x="22" y="12" width="20" height="5" rx="2" fill="#64748B" stroke="#334155" strokeWidth="1.8" />
            <Polygon points="29,17 35,17 34,47 32,54 30,47" fill="#94A3B8" stroke="#334155" strokeWidth="1.8" />
          </G>
        );
      case 'c33:screw':
        return (
          <G>
            <Path d="M21 15 C21 11 43 11 43 15 L43 19 H21 Z" fill="#64748B" stroke="#334155" strokeWidth="1.8" />
            <Rect x="28" y="19" width="8" height="29" fill="#CBD5E1" stroke="#475569" strokeWidth="1.6" />
            <Line x1="27" y1="26" x2="37" y2="23" stroke="#334155" strokeWidth="2" />
            <Line x1="27" y1="33" x2="37" y2="30" stroke="#334155" strokeWidth="2" />
            <Line x1="27" y1="40" x2="37" y2="37" stroke="#334155" strokeWidth="2" />
          </G>
        );
      case 'c33:bolt':
        return (
          <G>
            <Rect x="20" y="12" width="24" height="10" rx="2" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
            <Rect x="27" y="22" width="10" height="28" rx="1.5" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
            <Line x1="27" y1="35" x2="37" y2="35" stroke="#475569" strokeWidth="2" />
            <Line x1="27" y1="42" x2="37" y2="42" stroke="#475569" strokeWidth="2" />
          </G>
        );
      case 'c33:hex_nut':
        return (
          <G>
            <Polygon points="32,12 49,22 49,42 32,52 15,42 15,22" fill="#94A3B8" stroke="#334155" strokeWidth="2.4" />
            <Circle cx="32" cy="32" r="8" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
          </G>
        );
      case 'c33:washer':
        return (
          <G>
            <Circle cx="32" cy="32" r="19" fill="#CBD5E1" stroke="#475569" strokeWidth="2.4" />
            <Circle cx="32" cy="32" r="8" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
          </G>
        );
      case 'c33:tape_measure':
        return (
          <G>
            <Path d="M14 26 C14 14 42 14 42 29 V45 H14 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2.2" />
            <Rect x="42" y="39" width="12" height="6" fill="#E2E8F0" stroke="#475569" strokeWidth="1.6" />
            <Circle cx="28" cy="29" r="5" fill="#1E293B" />
          </G>
        );
      case 'c33:spirit_level':
        return (
          <G>
            <Rect x="9" y="25" width="46" height="14" rx="3" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Rect x="25" y="27" width="14" height="10" rx="2" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.5" />
            <Circle cx="32" cy="32" r="2.5" fill="#22C55E" />
          </G>
        );
      case 'c33:ladder':
        return (
          <G>
            <Line x1="21" y1="10" x2="21" y2="54" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="43" y1="10" x2="43" y2="54" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="21" y1="18" x2="43" y2="18" stroke="#92400E" strokeWidth="3" />
            <Line x1="21" y1="29" x2="43" y2="29" stroke="#92400E" strokeWidth="3" />
            <Line x1="21" y1="40" x2="43" y2="40" stroke="#92400E" strokeWidth="3" />
            <Line x1="21" y1="50" x2="43" y2="50" stroke="#92400E" strokeWidth="3" />
          </G>
        );
      case 'c33:step_stool':
        return (
          <G>
            <Polyline points="15,52 29,14 35,14 49,52" fill="none" stroke="#64748B" strokeWidth="4" strokeLinejoin="round" />
            <Line x1="22" y1="28" x2="42" y2="28" stroke="#0284C7" strokeWidth="3.5" />
            <Line x1="18" y1="40" x2="46" y2="40" stroke="#0284C7" strokeWidth="3.5" />
          </G>
        );
      case 'c33:toolbox':
        return (
          <G>
            <Path d="M24 22 V15 H40 V22" fill="none" stroke="#1E293B" strokeWidth="3.5" />
            <Rect x="10" y="22" width="44" height="28" rx="4" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.2" />
            <Line x1="10" y1="33" x2="54" y2="33" stroke="#7F1D1D" strokeWidth="2" />
            <Rect x="29" y="30" width="6" height="6" rx="1" fill="#FACC15" />
          </G>
        );
      case 'c33:workbench':
        return (
          <G>
            <Rect x="10" y="20" width="44" height="8" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Line x1="15" y1="28" x2="15" y2="52" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            <Line x1="49" y1="28" x2="49" y2="52" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            <Line x1="15" y1="41" x2="49" y2="41" stroke="#92400E" strokeWidth="3" />
          </G>
        );
      case 'c33:vice_clamp':
        return (
          <G>
            <Rect x="14" y="36" width="36" height="12" rx="2" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
            <Rect x="18" y="20" width="9" height="16" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
            <Rect x="34" y="20" width="9" height="16" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
            <Line x1="43" y1="28" x2="55" y2="28" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c33:c_clamp':
        return (
          <G>
            <Path d="M40 16 H20 V48 H40" fill="none" stroke="#B45309" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <Line x1="38" y1="22" x2="38" y2="54" stroke="#64748B" strokeWidth="3.2" strokeLinecap="round" />
            <Line x1="31" y1="53" x2="45" y2="53" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c33:chisel':
        return (
          <G>
            <Rect x="27" y="32" width="10" height="22" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Polygon points="28,12 36,12 35,32 29,32" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
          </G>
        );
      case 'c33:metal_file':
        return (
          <G>
            <Rect x="26" y="38" width="12" height="16" rx="3" fill="#0F766E" stroke="#134E4A" strokeWidth="2" />
            <Rect x="28" y="12" width="8" height="26" rx="1.5" fill="#94A3B8" stroke="#334155" strokeWidth="1.8" />
            <Line x1="28" y1="18" x2="36" y2="22" stroke="#475569" strokeWidth="1.5" />
            <Line x1="28" y1="25" x2="36" y2="29" stroke="#475569" strokeWidth="1.5" />
          </G>
        );
      case 'c33:sandpaper':
        return (
          <G>
            <Rect x="15" y="16" width="34" height="34" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Circle cx="24" cy="25" r="1.5" fill="#FEF3C7" />
            <Circle cx="34" cy="24" r="1.5" fill="#FEF3C7" />
            <Circle cx="41" cy="31" r="1.5" fill="#FEF3C7" />
            <Circle cx="26" cy="37" r="1.5" fill="#FEF3C7" />
            <Circle cx="36" cy="40" r="1.5" fill="#FEF3C7" />
          </G>
        );
      case 'c33:paint_roller':
        return (
          <G>
            <Rect x="16" y="12" width="32" height="14" rx="4" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
            <Polyline points="48,19 52,19 52,30 32,33 32,40" fill="none" stroke="#64748B" strokeWidth="3" strokeLinejoin="round" />
            <Rect x="28" y="40" width="8" height="14" rx="2" fill="#EF4444" />
          </G>
        );
      case 'c33:putty_knife':
        return (
          <G>
            <Polygon points="21,12 43,12 37,32 27,32" fill="#CBD5E1" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
            <Rect x="28" y="32" width="8" height="20" rx="2.5" fill="#1E293B" />
          </G>
        );
      case 'c33:trowel':
        return (
          <G>
            <Polygon points="32,10 44,32 20,32" fill="#94A3B8" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="32" y1="32" x2="32" y2="39" stroke="#334155" strokeWidth="3" />
            <Rect x="28" y="39" width="8" height="15" rx="2.5" fill="#B45309" />
          </G>
        );
      case 'c33:wheelbarrow':
        return (
          <G>
            <Polygon points="16,23 50,23 44,39 21,39" fill="#16A34A" stroke="#14532D" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="11" y1="27" x2="45" y2="43" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <Circle cx="46" cy="45" r="7" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Line x1="25" y1="39" x2="23" y2="51" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c33:rake':
        return (
          <G>
            <Line x1="32" y1="10" x2="32" y2="40" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
            <Line x1="16" y1="40" x2="48" y2="40" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
            <Line x1="18" y1="40" x2="16" y2="52" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
            <Line x1="27" y1="40" x2="27" y2="52" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
            <Line x1="37" y1="40" x2="37" y2="52" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
            <Line x1="46" y1="40" x2="48" y2="52" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          </G>
        );
      case 'c33:axe':
        return (
          <G>
            <Line x1="36" y1="16" x2="20" y2="53" stroke="#B45309" strokeWidth="5.5" strokeLinecap="round" />
            <Polygon points="28,16 49,13 51,28 31,26" fill="#94A3B8" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
          </G>
        );
      case 'c33:pickaxe':
        return (
          <G>
            <Line x1="32" y1="22" x2="32" y2="54" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
            <Path d="M12 24 Q32 13 52 24" fill="none" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          </G>
        );
      case 'c33:mallet':
        return (
          <G>
            <Line x1="32" y1="30" x2="32" y2="53" stroke="#D97706" strokeWidth="5.5" strokeLinecap="round" />
            <Rect x="16" y="13" width="32" height="17" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          </G>
        );
      case 'c33:crowbar':
        return (
          <G>
            <Path d="M16 51 L43 18 C47 13 53 15 51 22" fill="none" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
          </G>
        );
      case 'c33:flashlight':
        return (
          <G>
            <Rect x="25" y="25" width="14" height="28" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Polygon points="19,14 45,14 39,25 25,25" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Line x1="32" y1="34" x2="32" y2="39" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c33:work_lamp':
        return (
          <G>
            <Circle cx="32" cy="24" r="11" fill="#FDE047" stroke="#A16207" strokeWidth="2.5" />
            <Line x1="25" y1="16" x2="39" y2="32" stroke="#475569" strokeWidth="1.8" />
            <Line x1="39" y1="16" x2="25" y2="32" stroke="#475569" strokeWidth="1.8" />
            <Rect x="27" y="35" width="10" height="18" rx="2" fill="#EA580C" />
          </G>
        );
      case 'c33:safety_goggles':
        return (
          <G>
            <Rect x="11" y="22" width="42" height="19" rx="7" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.6" />
            <Path d="M27 41 Q32 34 37 41" fill="none" stroke="#0369A1" strokeWidth="2.6" />
          </G>
        );
      case 'c33:earplugs':
        return (
          <G>
            <Path d="M18 32 Q32 54 46 32" fill="none" stroke="#2563EB" strokeWidth="2.2" />
            <Rect x="15" y="18" width="6" height="14" rx="3" fill="#F97316" />
            <Rect x="43" y="18" width="6" height="14" rx="3" fill="#F97316" />
          </G>
        );
      case 'c33:hard_hat':
        return (
          <G>
            <Path d="M14 40 A18 18 0 0 1 50 40 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Rect x="9" y="39" width="46" height="6" rx="3" fill="#EAB308" stroke="#A16207" strokeWidth="1.8" />
            <Rect x="29" y="19" width="6" height="14" rx="2" fill="#FEF08A" />
          </G>
        );
      case 'c33:work_apron':
        return (
          <G>
            <Rect x="10" y="24" width="44" height="7" rx="2" fill="#78350F" />
            <Rect x="17" y="31" width="13" height="15" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
            <Rect x="34" y="31" width="13" height="15" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
          </G>
        );
      case 'c33:padlock':
        return (
          <G>
            <Path d="M22 28 V20 A10 10 0 0 1 42 20 V28" fill="none" stroke="#64748B" strokeWidth="4.5" />
            <Rect x="16" y="28" width="32" height="24" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <Circle cx="32" cy="39" r="3" fill="#1E293B" />
          </G>
        );
      case 'c33:chain':
        return (
          <G>
            <Rect x="12" y="26" width="18" height="12" rx="6" fill="none" stroke="#64748B" strokeWidth="3.5" />
            <Rect x="23" y="26" width="18" height="12" rx="6" fill="none" stroke="#334155" strokeWidth="3.5" />
            <Rect x="34" y="26" width="18" height="12" rx="6" fill="none" stroke="#64748B" strokeWidth="3.5" />
          </G>
        );
      case 'c33:rope':
        return (
          <G>
            <Circle cx="32" cy="32" r="18" fill="none" stroke="#D97706" strokeWidth="5.5" />
            <Circle cx="32" cy="32" r="11" fill="none" stroke="#B45309" strokeWidth="4" />
            <Line x1="32" y1="50" x2="51" y2="50" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c33:pulley':
        return (
          <G>
            <Circle cx="32" cy="28" r="12" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
            <Circle cx="32" cy="28" r="4" fill="#1E293B" />
            <Line x1="20" y1="28" x2="20" y2="53" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
            <Line x1="44" y1="28" x2="44" y2="53" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="9" x2="32" y2="28" stroke="#334155" strokeWidth="3" />
          </G>
        );
      case 'c33:gear':
        return (
          <G>
            <Circle cx="32" cy="32" r="14" fill="#64748B" stroke="#1E293B" strokeWidth="4" strokeDasharray="7,4" />
            <Circle cx="32" cy="32" r="12" fill="#94A3B8" />
            <Circle cx="32" cy="32" r="5.5" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
          </G>
        );
      case 'c33:spring_coil':
        return (
          <G>
            <Path d="M22 14 H42 L22 23 H42 L22 32 H42 L22 41 H42 L22 50 H42" fill="none" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c33:hinge':
        return (
          <G>
            <Rect x="14" y="16" width="14" height="32" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <Rect x="36" y="16" width="14" height="32" rx="2" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <Rect x="29" y="12" width="6" height="40" rx="2" fill="#64748B" />
            <Circle cx="21" cy="24" r="2" fill="#334155" />
            <Circle cx="21" cy="40" r="2" fill="#334155" />
            <Circle cx="43" cy="24" r="2" fill="#334155" />
            <Circle cx="43" cy="40" r="2" fill="#334155" />
          </G>
        );
      case 'c33:hook':
        return (
          <G>
            <Path d="M32 11 V28 A9 9 0 1 0 41 37 H45" fill="none" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
            <Circle cx="32" cy="12" r="4" fill="#94A3B8" stroke="#334155" strokeWidth="1.8" />
          </G>
        );
      case 'c33:plug':
        return (
          <G>
            <Rect x="24" y="12" width="4" height="11" rx="1.5" fill="#CBD5E1" stroke="#475569" strokeWidth="1.4" />
            <Rect x="36" y="12" width="4" height="11" rx="1.5" fill="#CBD5E1" stroke="#475569" strokeWidth="1.4" />
            <Rect x="19" y="23" width="26" height="17" rx="4" fill="#1E293B" />
            <Line x1="32" y1="40" x2="32" y2="54" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c33:lightbulb':
        return (
          <G>
            <Circle cx="32" cy="26" r="14" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.2" />
            <Rect x="25" y="40" width="14" height="10" rx="2" fill="#94A3B8" stroke="#475569" strokeWidth="1.8" />
            <Path d="M27 26 Q32 18 37 26" fill="none" stroke="#EA580C" strokeWidth="2" />
          </G>
        );
      case 'c33:oil_can':
        return (
          <G>
            <Path d="M16 48 A14 14 0 0 1 44 48 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
            <Line x1="36" y1="36" x2="53" y2="16" stroke="#94A3B8" strokeWidth="3.2" strokeLinecap="round" />
            <Circle cx="53" cy="23" r="2.2" fill="#F59E0B" />
          </G>
        );
      case 'c33:welding_mask':
        return (
          <G>
            <Rect x="16" y="13" width="32" height="38" rx="9" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Rect x="21" y="22" width="22" height="11" rx="2" fill="#0F766E" stroke="#38BDF8" strokeWidth="2" />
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
