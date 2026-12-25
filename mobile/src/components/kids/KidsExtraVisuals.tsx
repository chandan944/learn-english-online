import React, { memo } from 'react';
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

export const KidsOppositeVisualSvg: React.FC<{
  oppositeId: string;
  side?: 'left' | 'right' | 'both';
  size?: number;
}> = memo(({ oppositeId, side = 'both', size = 64 }) => {
  const renderPair = () => {
    switch (oppositeId) {
      case 'big_small':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Ellipse cx={side === 'left' ? 30 : 21} cy="34" rx={side === 'left' ? 20 : 14} ry={side === 'left' ? 14 : 10} fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
                <Polygon points={side === 'left' ? '48,34 58,24 58,44' : '33,34 40,26 40,42'} fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.5" />
                <Circle cx={side === 'left' ? 20 : 15} cy="31" r="2.2" fill="#FFFFFF" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Ellipse cx={side === 'right' ? 32 : 50} cy="38" rx="6" ry="4" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
                <Polygon points={side === 'right' ? '37,38 42,34 42,42' : '55,38 59,35 59,41'} fill="#F59E0B" />
                <Circle cx={side === 'right' ? 29 : 48} cy="37" r="1" fill="#0F172A" />
              </G>
            )}
          </G>
        );
      case 'hot_cold':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Path d="M18 29 H44 V46 C44 50 18 50 18 46 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
                <Path d="M44 33 C51 33 51 43 44 43" fill="none" stroke="#991B1B" strokeWidth="2.5" strokeLinecap="round" />
                <Path d="M25 23 Q28 16 25 11" fill="none" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" />
                <Path d="M32 23 Q35 16 32 11" fill="none" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" />
                <Path d="M39 23 Q42 16 39 11" fill="none" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Rect x="17" y="21" width="30" height="30" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.2" />
                <Line x1="32" y1="26" x2="32" y2="46" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                <Line x1="22" y1="36" x2="42" y2="36" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                <Line x1="25" y1="29" x2="39" y2="43" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                <Line x1="39" y1="29" x2="25" y2="43" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              </G>
            )}
          </G>
        );
      case 'day_night':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Rect x="8" y="8" width="48" height="48" rx="10" fill="#BAE6FD" />
                <Path d="M8 46 Q32 36 56 46 V56 H8 Z" fill="#4ADE80" />
                <Circle cx="32" cy="26" r="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
                <Line x1="32" y1="11" x2="32" y2="14" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
                <Line x1="17" y1="26" x2="20" y2="26" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
                <Line x1="44" y1="26" x2="47" y2="26" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Rect x="8" y="8" width="48" height="48" rx="10" fill="#1E1B4B" />
                <Path d="M36 16 A14 14 0 1 0 47 41 A11 11 0 0 1 36 16 Z" fill="#FDE047" />
                <Circle cx="46" cy="20" r="2.2" fill="#FFFFFF" />
                <Circle cx="18" cy="19" r="1.8" fill="#FDE047" />
                <Circle cx="20" cy="44" r="2" fill="#FFFFFF" />
              </G>
            )}
          </G>
        );
      case 'fast_slow':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Line x1="8" y1="25" x2="20" y2="25" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
                <Line x1="6" y1="33" x2="17" y2="33" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
                <Line x1="10" y1="41" x2="20" y2="41" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
                <Path d="M21 26 H46 L56 33 L46 40 H21 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" />
                <Circle cx="42" cy="33" r="4" fill="#BAE6FD" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Path d="M16 40 C16 23 44 23 44 40 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
                <Path d="M24 38 C24 30 36 30 36 38" fill="none" stroke="#FEF08A" strokeWidth="2.2" />
                <Circle cx="50" cy="35" r="5" fill="#4ADE80" stroke="#14532D" strokeWidth="1.8" />
                <Circle cx="52" cy="34" r="1.2" fill="#0F172A" />
                <Line x1="22" y1="40" x2="22" y2="48" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
                <Line x1="38" y1="40" x2="38" y2="48" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
              </G>
            )}
          </G>
        );
      case 'happy_sad':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Circle cx="32" cy="32" r="21" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
                <Circle cx="24" cy="27" r="2.5" fill="#78350F" />
                <Circle cx="40" cy="27" r="2.5" fill="#78350F" />
                <Circle cx="20" cy="34" r="3" fill="#FB7185" opacity={0.65} />
                <Circle cx="44" cy="34" r="3" fill="#FB7185" opacity={0.65} />
                <Path d="M23 36 Q32 45 41 36" fill="none" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Circle cx="32" cy="32" r="21" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
                <Circle cx="24" cy="27" r="2.5" fill="#0C4A6E" />
                <Circle cx="40" cy="27" r="2.5" fill="#0C4A6E" />
                <Path d="M40 31 Q42 36 40 38 Q38 36 40 31 Z" fill="#0284C7" />
                <Path d="M24 42 Q32 35 40 42" fill="none" stroke="#0C4A6E" strokeWidth="2.6" strokeLinecap="round" />
              </G>
            )}
          </G>
        );
      case 'tall_short':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Rect x="21" y="9" width="22" height="47" rx="3" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
                <Rect x="25" y="14" width="6" height="6" rx="1" fill="#DCFCE7" />
                <Rect x="33" y="14" width="6" height="6" rx="1" fill="#DCFCE7" />
                <Rect x="25" y="24" width="6" height="6" rx="1" fill="#DCFCE7" />
                <Rect x="33" y="24" width="6" height="6" rx="1" fill="#DCFCE7" />
                <Rect x="25" y="34" width="6" height="6" rx="1" fill="#DCFCE7" />
                <Rect x="33" y="34" width="6" height="6" rx="1" fill="#DCFCE7" />
                <Rect x="28" y="45" width="8" height="11" fill="#14532D" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Polygon points="17,39 32,27 47,39" fill="#EF4444" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" />
                <Rect x="20" y="39" width="24" height="17" rx="2" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
                <Rect x="28" y="44" width="8" height="12" fill="#92400E" />
              </G>
            )}
          </G>
        );
      case 'open_closed':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Path d="M13 33 H51 V50 H13 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" />
                <Path d="M13 33 L19 15 H49 L51 33 Z" fill="#D97706" stroke="#78350F" strokeWidth="2" strokeLinejoin="round" />
                <Circle cx="26" cy="31" r="4" fill="#FACC15" />
                <Circle cx="34" cy="30" r="4.5" fill="#FDE047" />
                <Circle cx="41" cy="31" r="4" fill="#FACC15" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Rect x="13" y="25" width="38" height="26" rx="5" fill="#92400E" stroke="#451A03" strokeWidth="2" />
                <Line x1="13" y1="35" x2="51" y2="35" stroke="#451A03" strokeWidth="2.5" />
                <Rect x="27" y="31" width="10" height="11" rx="2" fill="#FACC15" stroke="#78350F" strokeWidth="1.6" />
                <Circle cx="32" cy="36" r="1.8" fill="#451A03" />
              </G>
            )}
          </G>
        );
      case 'full_empty':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Polygon points="19,14 45,14 41,53 23,53" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
                <Polygon points="21,21 43,21 40,51 24,51" fill="#F97316" />
                <Circle cx="28" cy="27" r="2.2" fill="#FEF08A" />
                <Circle cx="36" cy="33" r="2" fill="#FEF08A" />
                <Line x1="36" y1="22" x2="43" y2="9" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Polygon points="19,14 45,14 41,53 23,53" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.2" />
                <Line x1="25" y1="22" x2="27" y2="45" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
              </G>
            )}
          </G>
        );
      case 'up_down':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Circle cx="32" cy="24" r="13" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
                <Path d="M27 37 L32 45 L37 37" fill="none" stroke="#78350F" strokeWidth="1.8" />
                <Rect x="28" y="45" width="8" height="6" rx="1.5" fill="#B45309" />
                <Polyline points="12,26 16,18 20,26" fill="none" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Line x1="32" y1="15" x2="32" y2="45" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
                <Circle cx="32" cy="14" r="4" fill="none" stroke="#334155" strokeWidth="2.5" />
                <Path d="M18 37 Q32 52 46 37" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
                <Polyline points="12,38 16,46 20,38" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
              </G>
            )}
          </G>
        );
      case 'clean_messy':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Polygon points="20,16 44,16 54,26 46,33 42,29 42,50 22,50 22,29 18,33 10,26" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2" strokeLinejoin="round" />
                <Polygon points="48,11 50,15 54,17 50,19 48,23 46,19 42,17 46,15" fill="#FACC15" />
                <Polygon points="15,41 16,44 19,45 16,46 15,49 14,46 11,45 14,44" fill="#38BDF8" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Polygon points="20,16 44,16 54,26 46,33 42,29 42,50 22,50 22,29 18,33 10,26" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" strokeLinejoin="round" />
                <Circle cx="28" cy="29" r="4" fill="#92400E" />
                <Circle cx="37" cy="39" r="5" fill="#78350F" />
                <Circle cx="27" cy="43" r="3" fill="#B45309" />
              </G>
            )}
          </G>
        );
      case 'heavy_light':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Line x1="12" y1="36" x2="52" y2="36" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
                <Rect x="10" y="21" width="9" height="30" rx="3" fill="#1E293B" />
                <Rect x="45" y="21" width="9" height="30" rx="3" fill="#1E293B" />
                <Rect x="19" y="26" width="5" height="20" rx="2" fill="#334155" />
                <Rect x="40" y="26" width="5" height="20" rx="2" fill="#334155" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Path d="M16 46 C22 22 40 12 49 15 C46 33 32 45 16 46 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                <Path d="M12 50 Q28 34 45 18" fill="none" stroke="#0369A1" strokeWidth="2.2" strokeLinecap="round" />
              </G>
            )}
          </G>
        );
      case 'loud_quiet':
      default:
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Polygon points="12,26 23,26 37,16 37,48 23,38 12,38" fill="#DB2777" stroke="#831843" strokeWidth="2" strokeLinejoin="round" />
                <Line x1="18" y1="38" x2="18" y2="48" stroke="#831843" strokeWidth="3.5" strokeLinecap="round" />
                <Path d="M43 22 Q50 32 43 42" fill="none" stroke="#DB2777" strokeWidth="3" strokeLinecap="round" />
                <Path d="M49 17 Q57 32 49 47" fill="none" stroke="#F472B6" strokeWidth="2.5" strokeLinecap="round" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Circle cx="32" cy="34" r="16" fill="#E0F2FE" stroke="#64748B" strokeWidth="2" />
                <Path d="M25 32 Q28 35 31 32" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
                <Path d="M34 32 Q37 35 40 32" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
                <Line x1="32" y1="37" x2="32" y2="50" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
                <SvgText x="47" y="20" fontSize="11" fontWeight="bold" fill="#475569">z</SvgText>
              </G>
            )}
          </G>
        );
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      {renderPair()}
    </Svg>
  );
});

export type KidsThemedVisualKind =
  | 'body'
  | 'weather'
  | 'vehicle'
  | 'feeling'
  | 'season'
  | 'helper';

export const KidsThemedVisualSvg: React.FC<{
  kind: KidsThemedVisualKind;
  itemId: string;
  size?: number;
}> = memo(({ kind, itemId, size = 60 }) => {
  const renderArt = () => {
    if (kind === 'body') {
      switch (itemId) {
        case 'head':
          return (
            <G>
              <Circle cx="32" cy="33" r="17" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
              <Path d="M15 31 C16 15 48 15 49 31 C42 25 22 25 15 31 Z" fill="#451A03" />
              <Circle cx="26" cy="32" r="2.2" fill="#0F172A" />
              <Circle cx="38" cy="32" r="2.2" fill="#0F172A" />
              <Path d="M26 39 Q32 44 38 39" fill="none" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
            </G>
          );
        case 'eyes':
          return (
            <G>
              <Ellipse cx="21" cy="32" rx="9" ry="7" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
              <Circle cx="21" cy="32" r="3.6" fill="#0284C7" />
              <Circle cx="22.2" cy="30.8" r="1.1" fill="#FFFFFF" />
              <Ellipse cx="43" cy="32" rx="9" ry="7" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
              <Circle cx="43" cy="32" r="3.6" fill="#0284C7" />
              <Circle cx="44.2" cy="30.8" r="1.1" fill="#FFFFFF" />
            </G>
          );
        case 'smile':
          return (
            <G>
              <Circle cx="32" cy="32" r="19" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
              <Path d="M21 33 Q32 46 43 33 Z" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" strokeLinejoin="round" />
              <Circle cx="25" cy="25" r="2.3" fill="#78350F" />
              <Circle cx="39" cy="25" r="2.3" fill="#78350F" />
            </G>
          );
        case 'hands':
          return (
            <G>
              <Rect x="21" y="25" width="22" height="24" rx="8" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
              <Line x1="25" y1="14" x2="25" y2="26" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" />
              <Line x1="32" y1="11" x2="32" y2="25" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" />
              <Line x1="39" y1="14" x2="39" y2="26" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" />
              <Line x1="16" y1="32" x2="22" y2="36" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" />
            </G>
          );
        case 'feet':
          return (
            <G>
              <Ellipse cx="22" cy="36" rx="7" ry="12" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
              <Ellipse cx="42" cy="36" rx="7" ry="12" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
              <Circle cx="22" cy="20" r="3" fill="#FDBA74" />
              <Circle cx="42" cy="20" r="3" fill="#FDBA74" />
            </G>
          );
        case 'heart':
          return (
            <G>
              <Path d="M32 52 C14 39 10 24 19 16 C25 11 32 18 32 21 C32 18 39 11 45 16 C54 24 50 39 32 52 Z" fill="#EF4444" stroke="#881337" strokeWidth="2" />
              <Circle cx="25" cy="28" r="2" fill="#FFFFFF" />
              <Circle cx="39" cy="28" r="2" fill="#FFFFFF" />
              <Path d="M27 34 Q32 38 37 34" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            </G>
          );
        case 'shirt':
          return (
            <G>
              <Polygon points="20,15 44,15 54,26 46,33 42,29 42,51 22,51 22,29 18,33 10,26" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
              <Path d="M27 15 Q32 21 37 15" fill="none" stroke="#0369A1" strokeWidth="2" />
            </G>
          );
        case 'hat':
          return (
            <G>
              <Ellipse cx="32" cy="41" rx="22" ry="6" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
              <Path d="M18 39 C18 20 46 20 46 39 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
              <Rect x="18" y="32" width="28" height="5" fill="#EF4444" />
            </G>
          );
        case 'jacket':
          return (
            <G>
              <Polygon points="21,15 43,15 53,27 45,35 42,32 42,52 22,52 22,32 19,35 11,27" fill="#16A34A" stroke="#14532D" strokeWidth="2" strokeLinejoin="round" />
              <Line x1="32" y1="15" x2="32" y2="52" stroke="#FEF08A" strokeWidth="2.5" />
            </G>
          );
        case 'shoes':
          return (
            <G>
              <Path d="M13 39 C13 30 27 28 33 35 L50 38 C53 39 54 45 49 46 H13 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
              <Rect x="13" y="45" width="38" height="5" rx="2" fill="#FFFFFF" stroke="#991B1B" strokeWidth="1.5" />
              <Line x1="29" y1="33" x2="34" y2="37" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            </G>
          );
        case 'socks':
          return (
            <G>
              <Path d="M22 14 H36 V38 L46 43 C49 45 48 51 43 51 H24 C21 51 22 46 22 43 Z" fill="#EC4899" stroke="#831843" strokeWidth="2" strokeLinejoin="round" />
              <Line x1="22" y1="22" x2="36" y2="22" stroke="#FFFFFF" strokeWidth="3" />
            </G>
          );
        case 'backpack':
        default:
          return (
            <G>
              <Path d="M25 17 V13 A7 7 0 0 1 39 13 V17" fill="none" stroke="#312E81" strokeWidth="3" />
              <Rect x="16" y="17" width="32" height="36" rx="7" fill="#4F46E5" stroke="#312E81" strokeWidth="2" />
              <Rect x="22" y="32" width="20" height="14" rx="4" fill="#818CF8" stroke="#312E81" strokeWidth="1.6" />
            </G>
          );
      }
    }

    if (kind === 'weather') {
      switch (itemId) {
        case 'sunny':
          return (
            <G>
              <Circle cx="32" cy="32" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
              <Circle cx="27" cy="29" r="2" fill="#78350F" />
              <Circle cx="37" cy="29" r="2" fill="#78350F" />
              <Path d="M27 35 Q32 39 37 35" fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
              <Line x1="32" y1="8" x2="32" y2="14" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
              <Line x1="32" y1="50" x2="32" y2="56" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
              <Line x1="8" y1="32" x2="14" y2="32" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
              <Line x1="50" y1="32" x2="56" y2="32" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            </G>
          );
        case 'rainy':
          return (
            <G>
              <Path d="M18 33 H46 A8 8 0 0 0 45 19 A11 11 0 0 0 23 18 A7 7 0 0 0 18 33 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
              <Line x1="23" y1="39" x2="20" y2="49" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
              <Line x1="32" y1="39" x2="29" y2="49" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
              <Line x1="41" y1="39" x2="38" y2="49" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
            </G>
          );
        case 'snowy':
          return (
            <G>
              <Circle cx="32" cy="41" r="13" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
              <Circle cx="32" cy="24" r="9" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
              <Rect x="24" y="30" width="16" height="4" rx="2" fill="#EF4444" />
              <Polygon points="32,23 39,25 32,26" fill="#F97316" />
              <Circle cx="29" cy="21" r="1.4" fill="#0F172A" />
              <Circle cx="35" cy="21" r="1.4" fill="#0F172A" />
              <Circle cx="15" cy="18" r="2.2" fill="#BAE6FD" />
              <Circle cx="49" cy="22" r="2.5" fill="#BAE6FD" />
            </G>
          );
        case 'windy':
          return (
            <G>
              <Path d="M12 24 H40 A6 6 0 1 0 36 14" fill="none" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
              <Path d="M10 35 H48 A6 6 0 1 1 44 45" fill="none" stroke="#14B8A6" strokeWidth="3.5" strokeLinecap="round" />
            </G>
          );
        case 'rainbow':
          return (
            <G>
              <Path d="M11 46 A21 21 0 0 1 53 46" fill="none" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" />
              <Path d="M17 46 A15 15 0 0 1 47 46" fill="none" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
              <Path d="M23 46 A9 9 0 0 1 41 46" fill="none" stroke="#3B82F6" strokeWidth="4.5" strokeLinecap="round" />
            </G>
          );
        case 'cloud':
          return (
            <G>
              <Path d="M17 42 H47 A9 9 0 0 0 46 25 A12 12 0 0 0 22 23 A8 8 0 0 0 17 42 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.2" />
            </G>
          );
        case 'tree':
          return (
            <G>
              <Rect x="28" y="34" width="8" height="18" rx="2" fill="#92400E" />
              <Circle cx="32" cy="22" r="14" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
              <Circle cx="24" cy="26" r="9" fill="#22C55E" />
              <Circle cx="40" cy="26" r="9" fill="#22C55E" />
            </G>
          );
        case 'flower':
          return (
            <G>
              <Line x1="32" y1="31" x2="32" y2="53" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
              <Circle cx="32" cy="17" r="6" fill="#EC4899" />
              <Circle cx="42" cy="24" r="6" fill="#EC4899" />
              <Circle cx="22" cy="24" r="6" fill="#EC4899" />
              <Circle cx="26" cy="34" r="6" fill="#EC4899" />
              <Circle cx="38" cy="34" r="6" fill="#EC4899" />
              <Circle cx="32" cy="26" r="5" fill="#FACC15" />
            </G>
          );
        case 'moon':
          return (
            <G>
              <Circle cx="32" cy="32" r="22" fill="#1E1B4B" />
              <Path d="M36 16 A14 14 0 1 0 47 41 A11 11 0 0 1 36 16 Z" fill="#FDE047" />
              <Circle cx="44" cy="20" r="2" fill="#FFFFFF" />
              <Circle cx="19" cy="22" r="1.5" fill="#FDE047" />
            </G>
          );
        case 'mountain':
          return (
            <G>
              <Polygon points="9,50 32,14 55,50" fill="#475569" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
              <Polygon points="24,27 32,14 40,27 35,24 32,27 29,24" fill="#FFFFFF" />
            </G>
          );
        case 'river':
          return (
            <G>
              <Rect x="10" y="16" width="44" height="32" rx="6" fill="#38BDF8" />
              <Path d="M12 28 Q22 22 32 28 T52 28" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <Path d="M12 38 Q22 32 32 38 T52 38" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
            </G>
          );
        case 'leaf':
        default:
          return (
            <G>
              <Path d="M16 44 C16 20 40 14 48 16 C46 38 30 48 16 44 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
              <Line x1="14" y1="48" x2="37" y2="26" stroke="#14532D" strokeWidth="2.5" strokeLinecap="round" />
            </G>
          );
      }
    }

    if (kind === 'feeling') {
      switch (itemId) {
        case 'happy':
          return (
            <G>
              <Circle cx="32" cy="32" r="21" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
              <Circle cx="24" cy="27" r="2.4" fill="#78350F" />
              <Circle cx="40" cy="27" r="2.4" fill="#78350F" />
              <Path d="M22 35 Q32 45 42 35" fill="none" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
            </G>
          );
        case 'excited':
          return (
            <G>
              <Circle cx="32" cy="32" r="21" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
              <Polygon points="24,22 26,26 30,27 27,29 28,33 24,31 20,33 21,29 18,27 22,26" fill="#EA580C" />
              <Polygon points="40,22 42,26 46,27 43,29 44,33 40,31 36,33 37,29 34,27 38,26" fill="#EA580C" />
              <Path d="M22 36 C22 46 42 46 42 36 Z" fill="#FFFFFF" stroke="#9A3412" strokeWidth="2" />
            </G>
          );
        case 'surprised':
          return (
            <G>
              <Circle cx="32" cy="32" r="21" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
              <Circle cx="24" cy="26" r="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <Circle cx="40" cy="26" r="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
              <Ellipse cx="32" cy="40" rx="4.5" ry="6" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.8" />
            </G>
          );
        case 'shy':
          return (
            <G>
              <Circle cx="32" cy="32" r="21" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2" />
              <Circle cx="25" cy="28" r="2.2" fill="#831843" />
              <Circle cx="39" cy="28" r="2.2" fill="#831843" />
              <Circle cx="20" cy="34" r="3.8" fill="#F472B6" opacity={0.65} />
              <Circle cx="44" cy="34" r="3.8" fill="#F472B6" opacity={0.65} />
              <Path d="M28 37 Q32 40 36 37" fill="none" stroke="#831843" strokeWidth="2" strokeLinecap="round" />
            </G>
          );
        case 'sleepy':
          return (
            <G>
              <Circle cx="32" cy="34" r="20" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
              <Path d="M20 31 Q24 35 28 31" fill="none" stroke="#312E81" strokeWidth="2.2" strokeLinecap="round" />
              <Path d="M36 31 Q40 35 44 31" fill="none" stroke="#312E81" strokeWidth="2.2" strokeLinecap="round" />
              <Circle cx="32" cy="41" r="3" fill="#6366F1" />
              <SvgText x="47" y="18" fontSize="11" fontWeight="bold" fill="#4F46E5">Z</SvgText>
            </G>
          );
        case 'brave':
          return (
            <G>
              <Polygon points="32,9 40,24 56,26 44,37 47,53 32,45 17,53 20,37 8,26 24,24" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
              <Path d="M26 32 L30 36 L39 27" fill="none" stroke="#78350F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </G>
          );
        case 'please':
          return (
            <G>
              <Rect x="12" y="16" width="40" height="32" rx="12" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
              <Path d="M26 42 V28 A2.5 2.5 0 0 1 31 28 V42" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
              <Path d="M33 42 V26 A2.5 2.5 0 0 1 38 26 V42" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
            </G>
          );
        case 'thank_you':
          return (
            <G>
              <Path d="M32 52 C14 39 10 24 19 16 C25 11 32 18 32 21 C32 18 39 11 45 16 C54 24 50 39 32 52 Z" fill="#EC4899" stroke="#831843" strokeWidth="2" />
              <Circle cx="32" cy="30" r="5" fill="#FDE047" />
            </G>
          );
        case 'sorry':
          return (
            <G>
              <Circle cx="32" cy="32" r="20" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
              <Circle cx="25" cy="28" r="2.2" fill="#0C4A6E" />
              <Circle cx="39" cy="28" r="2.2" fill="#0C4A6E" />
              <Path d="M26 40 Q32 36 38 40" fill="none" stroke="#0C4A6E" strokeWidth="2.2" strokeLinecap="round" />
            </G>
          );
        case 'share':
        default:
          return (
            <G>
              <Circle cx="22" cy="28" r="9" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
              <Circle cx="42" cy="28" r="9" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
              <Path d="M18 48 C18 40 46 40 46 48" fill="none" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
            </G>
          );
      }
    }

    if (kind === 'season') {
      switch (itemId) {
        case 'spring':
          return (
            <G>
              <Circle cx="32" cy="32" r="24" fill="#DCFCE7" />
              <Line x1="32" y1="34" x2="32" y2="52" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
              <Circle cx="32" cy="22" r="6" fill="#F472B6" />
              <Circle cx="41" cy="28" r="6" fill="#F472B6" />
              <Circle cx="23" cy="28" r="6" fill="#F472B6" />
              <Circle cx="32" cy="28" r="5" fill="#FACC15" />
            </G>
          );
        case 'summer':
          return (
            <G>
              <Circle cx="32" cy="32" r="24" fill="#FEF9C3" />
              <Circle cx="32" cy="28" r="12" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
              <Path d="M12 45 Q22 40 32 45 T52 45" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            </G>
          );
        case 'autumn':
          return (
            <G>
              <Circle cx="32" cy="32" r="24" fill="#FFEDD5" />
              <Polygon points="32,12 46,28 38,34 42,46 32,40 22,46 26,34 18,28" fill="#EA580C" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
              <Line x1="32" y1="38" x2="32" y2="52" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            </G>
          );
        case 'winter':
          return (
            <G>
              <Circle cx="32" cy="32" r="24" fill="#E0F2FE" />
              <Circle cx="32" cy="40" r="11" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
              <Circle cx="32" cy="24" r="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
              <Rect x="25" y="29" width="14" height="4" rx="2" fill="#EF4444" />
            </G>
          );
        default:
          return (
            <G>
              <Rect x="11" y="13" width="42" height="39" rx="7" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
              <Rect x="11" y="13" width="42" height="12" rx="4" fill="#0284C7" />
              <SvgText x="32" y="42" fontSize="13" fontWeight="bold" fill="#0F172A" textAnchor="middle">
                {itemId.slice(0, 3).toUpperCase()}
              </SvgText>
            </G>
          );
      }
    }

    if (kind === 'helper') {
      switch (itemId) {
        case 'doctor':
          return (
            <G>
              <Circle cx="32" cy="32" r="22" fill="#FFE4E6" />
              <Rect x="24" y="13" width="16" height="38" rx="3" fill="#EF4444" />
              <Rect x="13" y="24" width="38" height="16" rx="3" fill="#EF4444" />
            </G>
          );
        case 'firefighter':
          return (
            <G>
              <Path d="M12 37 C14 20 50 20 52 37 L56 42 H8 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" strokeLinejoin="round" />
              <Polygon points="32,20 37,30 27,30" fill="#FACC15" />
            </G>
          );
        case 'teacher':
          return (
            <G>
              <Rect x="10" y="15" width="44" height="32" rx="4" fill="#15803D" stroke="#78350F" strokeWidth="3" />
              <Line x1="18" y1="26" x2="36" y2="26" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              <Line x1="18" y1="35" x2="44" y2="35" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />
            </G>
          );
        case 'pilot':
          return (
            <G>
              <Polygon points="12,30 25,30 32,22 39,30 52,30 42,38 22,38" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
              <Circle cx="32" cy="30" r="5" fill="#FACC15" />
            </G>
          );
        case 'chef':
          return (
            <G>
              <Circle cx="23" cy="24" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <Circle cx="32" cy="20" r="10" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <Circle cx="41" cy="24" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <Rect x="20" y="30" width="24" height="16" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
            </G>
          );
        case 'astronaut':
          return (
            <G>
              <Circle cx="32" cy="32" r="20" fill="#F8FAFC" stroke="#475569" strokeWidth="2.5" />
              <Rect x="19" y="21" width="26" height="18" rx="8" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
              <Line x1="23" y1="26" x2="29" y2="26" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
            </G>
          );
        case 'farmer':
          return (
            <G>
              <Ellipse cx="32" cy="40" rx="22" ry="6" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
              <Path d="M19 38 C19 20 45 20 45 38 Z" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
              <Rect x="19" y="32" width="26" height="5" fill="#16A34A" />
            </G>
          );
        case 'artist':
        default:
          return (
            <G>
              <Path d="M16 26 C18 14 44 12 49 26 C52 38 42 50 32 48 C27 47 28 38 22 39 C16 40 14 33 16 26 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
              <Circle cx="26" cy="22" r="4" fill="#EF4444" />
              <Circle cx="37" cy="21" r="4" fill="#3B82F6" />
              <Circle cx="42" cy="31" r="4" fill="#22C55E" />
              <Circle cx="35" cy="40" r="3.5" fill="#A855F7" />
            </G>
          );
      }
    }

    // kind === 'vehicle'
    switch (itemId) {
      case 'car':
        return (
          <G>
            <Path d="M12 36 L17 24 H45 L51 36 V44 H12 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" />
            <Rect x="21" y="27" width="18" height="7" rx="1.5" fill="#DBEAFE" />
            <Circle cx="20" cy="44" r="5" fill="#1E293B" />
            <Circle cx="43" cy="44" r="5" fill="#1E293B" />
          </G>
        );
      case 'bus':
        return (
          <G>
            <Rect x="11" y="19" width="42" height="24" rx="4" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Rect x="15" y="23" width="10" height="8" rx="1.5" fill="#BAE6FD" />
            <Rect x="28" y="23" width="10" height="8" rx="1.5" fill="#BAE6FD" />
            <Rect x="41" y="23" width="8" height="8" rx="1.5" fill="#BAE6FD" />
            <Circle cx="20" cy="44" r="5" fill="#1E293B" />
            <Circle cx="44" cy="44" r="5" fill="#1E293B" />
          </G>
        );
      case 'train':
        return (
          <G>
            <Rect x="14" y="20" width="32" height="22" rx="4" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
            <Rect x="20" y="12" width="8" height="8" fill="#0F172A" />
            <Rect x="20" y="25" width="20" height="9" rx="2" fill="#BAE6FD" />
            <Circle cx="21" cy="45" r="5" fill="#1E293B" />
            <Circle cx="39" cy="45" r="5" fill="#1E293B" />
            <Polygon points="46,35 54,42 46,42" fill="#EF4444" />
          </G>
        );
      case 'firetruck':
        return (
          <G>
            <Rect x="11" y="21" width="42" height="22" rx="4" fill="#E11D48" stroke="#881337" strokeWidth="2" />
            <Line x1="16" y1="16" x2="40" y2="16" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            <Rect x="39" y="24" width="10" height="8" rx="1.5" fill="#BAE6FD" />
            <Circle cx="20" cy="44" r="5" fill="#1E293B" />
            <Circle cx="44" cy="44" r="5" fill="#1E293B" />
          </G>
        );
      case 'airplane':
        return (
          <G>
            <Path d="M10 34 L54 27 L34 38 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
            <Polygon points="27,31 20,16 32,29" fill="#0284C7" />
          </G>
        );
      case 'rocket':
        return (
          <G>
            <Path d="M32 10 C42 20 42 36 38 44 H26 C22 36 22 20 32 10 Z" fill="#F8FAFC" stroke="#DC2626" strokeWidth="2" />
            <Circle cx="32" cy="27" r="5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.6" />
            <Polygon points="25,38 16,47 26,44" fill="#EF4444" />
            <Polygon points="39,38 48,47 38,44" fill="#EF4444" />
            <Polygon points="28,44 36,44 32,56" fill="#F59E0B" />
          </G>
        );
      case 'boat':
        return (
          <G>
            <Polygon points="32,12 46,35 32,35" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="32" y1="12" x2="32" y2="39" stroke="#78350F" strokeWidth="2.5" />
            <Polygon points="14,39 50,39 44,50 20,50" fill="#0F766E" />
          </G>
        );
      case 'bike':
        return (
          <G>
            <Circle cx="18" cy="41" r="8" fill="none" stroke="#16A34A" strokeWidth="3.5" />
            <Circle cx="46" cy="41" r="8" fill="none" stroke="#16A34A" strokeWidth="3.5" />
            <Polyline points="18,41 30,27 42,27 46,41 30,41 18,41" fill="none" stroke="#15803D" strokeWidth="2.8" strokeLinejoin="round" />
          </G>
        );
      case 'helicopter':
        return (
          <G>
            <Line x1="16" y1="19" x2="48" y2="19" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="32" y1="19" x2="32" y2="25" stroke="#334155" strokeWidth="2.5" />
            <Ellipse cx="32" cy="34" rx="14" ry="10" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
            <Circle cx="36" cy="32" r="4.5" fill="#DDD6FE" />
            <Line x1="22" y1="48" x2="44" y2="48" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'tractor':
      default:
        return (
          <G>
            <Rect x="21" y="21" width="16" height="14" rx="2" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            <Rect x="36" y="28" width="14" height="12" rx="2" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
            <Circle cx="24" cy="43" r="9" fill="#1E293B" stroke="#FACC15" strokeWidth="2" />
            <Circle cx="46" cy="45" r="5" fill="#1E293B" stroke="#FACC15" strokeWidth="1.5" />
          </G>
        );
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      {renderArt()}
    </Svg>
  );
});

export const KidsStoryBannerSvg: React.FC<{ storyId: string }> = memo(({ storyId }) => {
  switch (storyId) {
    case 'story1':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#E0F2FE" />
          <Rect y="86" width="320" height="34" fill="#4ADE80" />
          <Circle cx="48" cy="28" r="15" fill="#FACC15" />
          <Circle cx="105" cy="70" r="9" fill="#FDBA74" />
          <Rect x="97" y="79" width="16" height="22" rx="4" fill="#0284C7" />
          <Polygon points="212,15 246,43 212,73 178,43" fill="#E11D48" stroke="#881337" strokeWidth="2.2" />
          <Polygon points="212,15 246,43 212,43" fill="#FACC15" />
          <Path d="M113 84 Q165 65 212 73" fill="none" stroke="#881337" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'story2':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#DBEAFE" />
          <Ellipse cx="160" cy="88" rx="96" ry="20" fill="#16A34A" />
          <Circle cx="160" cy="64" r="19" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          <Circle cx="151" cy="50" r="6" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.5" />
          <Circle cx="169" cy="50" r="6" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.5" />
          <Circle cx="151" cy="50" r="2.3" fill="#0F172A" />
          <Circle cx="169" cy="50" r="2.3" fill="#0F172A" />
          <Path d="M150 67 Q160 75 170 67" fill="none" stroke="#14532D" strokeWidth="2.2" strokeLinecap="round" />
          <Circle cx="232" cy="40" r="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <Circle cx="250" cy="27" r="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
        </Svg>
      );
    case 'story3':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#FEF3C7" />
          <Rect y="86" width="320" height="34" fill="#22C55E" />
          <Rect x="256" y="42" width="14" height="50" fill="#78350F" />
          <Circle cx="263" cy="34" r="24" fill="#16A34A" />
          <Rect x="108" y="64" width="84" height="32" rx="6" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          <Path d="M126 64 C126 42 174 42 174 64" fill="none" stroke="#78350F" strokeWidth="3.5" />
          <Circle cx="136" cy="55" r="10" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <Circle cx="164" cy="55" r="10" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <Circle cx="62" cy="76" r="12" fill="#FDE047" stroke="#92400E" strokeWidth="1.8" />
        </Svg>
      );
    case 'story4':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#0EA5E9" />
          <Path d="M0 95 Q80 84 160 95 T320 95 V120 H0 Z" fill="#0284C7" />
          <Path d="M88 74 C88 40 184 40 190 74 L218 58 V84 L190 76 C178 96 88 96 88 74 Z" fill="#0369A1" stroke="#0C4A6E" strokeWidth="2" />
          <Circle cx="110" cy="64" r="3" fill="#FFFFFF" />
          <Path d="M138 42 Q128 20 116 26" fill="none" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M144 42 Q154 20 166 26" fill="none" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'story5':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#1E1B4B" />
          <Circle cx="65" cy="34" r="15" fill="#FDE047" />
          <Circle cx="265" cy="30" r="4" fill="#FFFFFF" />
          <Circle cx="235" cy="80" r="3" fill="#FFFFFF" />
          <Path d="M160 22 C176 40 176 66 170 82 H150 C144 66 144 40 160 22 Z" fill="#F8FAFC" stroke="#EF4444" strokeWidth="2.5" />
          <Circle cx="160" cy="50" r="8" fill="#38BDF8" />
          <Polygon points="152,82 168,82 160,104" fill="#F97316" />
        </Svg>
      );
    case 'story6':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#FFEDD5" />
          <Circle cx="95" cy="70" r="16" fill="#F472B6" />
          <Circle cx="95" cy="70" r="6" fill="#FACC15" />
          <Circle cx="220" cy="68" r="18" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <Circle cx="220" cy="68" r="8" fill="#78350F" />
          <Ellipse cx="160" cy="40" rx="16" ry="11" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
          <Line x1="154" y1="30" x2="154" y2="50" stroke="#0F172A" strokeWidth="4" />
          <Line x1="164" y1="30" x2="164" y2="50" stroke="#0F172A" strokeWidth="4" />
        </Svg>
      );
    case 'story7':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#DCFCE7" />
          <Rect x="242" y="18" width="12" height="88" rx="4" fill="#16A34A" />
          <Rect x="264" y="24" width="12" height="82" rx="4" fill="#22C55E" />
          <Circle cx="130" cy="64" r="24" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <Circle cx="112" cy="45" r="8" fill="#0F172A" />
          <Circle cx="148" cy="45" r="8" fill="#0F172A" />
          <Circle cx="122" cy="62" r="5" fill="#0F172A" />
          <Circle cx="138" cy="62" r="5" fill="#0F172A" />
        </Svg>
      );
    case 'story8':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#FEF9C3" />
          <Rect y="86" width="320" height="34" fill="#64748B" />
          <Rect x="95" y="42" width="130" height="44" rx="8" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
          <Rect x="108" y="49" width="24" height="16" rx="2" fill="#BAE6FD" />
          <Rect x="142" y="49" width="24" height="16" rx="2" fill="#BAE6FD" />
          <Rect x="176" y="49" width="24" height="16" rx="2" fill="#BAE6FD" />
          <Circle cx="125" cy="88" r="10" fill="#1E293B" />
          <Circle cx="195" cy="88" r="10" fill="#1E293B" />
        </Svg>
      );
    case 'story9':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#E0F2FE" />
          <Path d="M80 96 A80 68 0 0 1 240 96" fill="none" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" />
          <Path d="M92 96 A68 56 0 0 1 228 96" fill="none" stroke="#FACC15" strokeWidth="8" strokeLinecap="round" />
          <Path d="M104 96 A56 44 0 0 1 216 96" fill="none" stroke="#22C55E" strokeWidth="8" strokeLinecap="round" />
          <Circle cx="60" cy="30" r="14" fill="#FACC15" />
        </Svg>
      );
    case 'story11':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#FEF3C7" />
          <Circle cx="110" cy="64" r="24" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
          <Circle cx="92" cy="44" r="8" fill="#92400E" />
          <Circle cx="128" cy="44" r="8" fill="#92400E" />
          <Ellipse cx="110" cy="70" rx="9" ry="7" fill="#FDE68A" />
          <Rect x="184" y="64" width="60" height="28" rx="6" fill="#F472B6" stroke="#9D174D" strokeWidth="2" />
          <Rect x="211" y="46" width="6" height="18" fill="#FACC15" />
          <Circle cx="214" cy="42" r="4" fill="#F97316" />
        </Svg>
      );
    case 'story12':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#E0F2FE" />
          <Path d="M0 84 Q80 72 160 84 T320 84 V120 H0 Z" fill="#0EA5E9" />
          <Path d="M110 74 Q160 32 215 68 Q170 76 110 74 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
          <Polygon points="156,48 168,34 174,50" fill="#0284C7" />
          <Circle cx="195" cy="62" r="2.5" fill="#FFFFFF" />
        </Svg>
      );
    case 'story10':
    default:
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#FEE2E2" />
          <Rect y="86" width="320" height="34" fill="#92400E" />
          <Rect x="106" y="44" width="90" height="40" rx="6" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
          <Rect x="120" y="28" width="16" height="16" fill="#1E293B" />
          <Circle cx="128" cy="86" r="10" fill="#1E293B" />
          <Circle cx="174" cy="86" r="10" fill="#1E293B" />
          <Polygon points="196,68 214,84 196,84" fill="#FACC15" />
        </Svg>
      );
  }
});
