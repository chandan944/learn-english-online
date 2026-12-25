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
import type { KidsLessonId } from '../../data/kids';
import {
  KidsOppositeVisualSvg,
  KidsStoryBannerSvg,
  KidsThemedVisualSvg,
} from './KidsExtraVisuals';

export { KidsOppositeVisualSvg, KidsStoryBannerSvg, KidsThemedVisualSvg };

export const KidsTrophyStarSvg: React.FC<{ size?: number }> = memo(({ size = 64 }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64">
    <Polygon
      points="32,6 39.5,21.5 56.5,24 44,36 47,53 32,45 17,53 20,36 7.5,24 24.5,21.5"
      fill="#FACC15"
      stroke="#CA8A04"
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
    <Circle cx="26" cy="29" r="2.3" fill="#78350F" />
    <Circle cx="38" cy="29" r="2.3" fill="#78350F" />
    <Path d="M26 35 Q32 40 38 35" fill="none" stroke="#78350F" strokeWidth={2.4} strokeLinecap="round" />
    <Circle cx="22" cy="33" r="2.5" fill="#FDBA74" />
    <Circle cx="42" cy="33" r="2.5" fill="#FDBA74" />
  </Svg>
));

export const KidsStepBannerSvg: React.FC<{
  lessonId: KidsLessonId;
  size?: number;
}> = memo(({ lessonId, size = 48 }) => {
  const renderArt = () => {
    switch (lessonId) {
      case 'abc':
        return (
          <G>
            <Rect x="8" y="10" width="24" height="24" rx="5" fill="#E11D48" stroke="#881337" strokeWidth="2" />
            <SvgText x="20" y="27" fontSize="14" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">A</SvgText>
            <Rect x="22" y="28" width="24" height="24" rx="5" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <SvgText x="34" y="45" fontSize="14" fontWeight="bold" fill="#78350F" textAnchor="middle">B</SvgText>
            <Rect x="36" y="12" width="20" height="20" rx="5" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
            <SvgText x="46" y="27" fontSize="12" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">C</SvgText>
          </G>
        );
      case 'phonics':
        return (
          <G>
            <Circle cx="24" cy="34" r="14" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2" />
            <Path d="M19 36 Q24 41 29 36" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <Circle cx="20" cy="30" r="2" fill="#FFFFFF" />
            <Circle cx="28" cy="30" r="2" fill="#FFFFFF" />
            <Path d="M41 25 Q47 32 41 39" fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
            <Path d="M47 19 Q55 32 47 45" fill="none" stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'numbers':
        return (
          <G>
            <Rect x="10" y="12" width="20" height="20" rx="4" fill="#0284C7" />
            <SvgText x="20" y="27" fontSize="13" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">1</SvgText>
            <Rect x="34" y="12" width="20" height="20" rx="4" fill="#16A34A" />
            <SvgText x="44" y="27" fontSize="13" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">2</SvgText>
            <Rect x="22" y="34" width="20" height="20" rx="4" fill="#F59E0B" />
            <SvgText x="32" y="49" fontSize="13" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">3</SvgText>
          </G>
        );
      case 'colors_shapes':
        return (
          <G>
            <Circle cx="22" cy="22" r="11" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
            <Polygon points="44,12 54,32 34,32" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" />
            <Rect x="18" y="34" width="24" height="18" rx="4" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.8" />
          </G>
        );
      case 'animals':
        return (
          <G>
            <Circle cx="32" cy="34" r="15" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <Circle cx="20" cy="22" r="6" fill="#D97706" />
            <Circle cx="44" cy="22" r="6" fill="#D97706" />
            <Circle cx="27" cy="31" r="2" fill="#171714" />
            <Circle cx="37" cy="31" r="2" fill="#171714" />
            <Polygon points="30,36 34,36 32,39" fill="#78350F" />
          </G>
        );
      case 'food':
        return (
          <G>
            <Circle cx="28" cy="35" r="14" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <Ellipse cx="33" cy="18" rx="6" ry="3" fill="#22C55E" />
            <Circle cx="43" cy="39" r="9" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
          </G>
        );
      case 'emotions':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2" />
            <Circle cx="25" cy="28" r="2.2" fill="#831843" />
            <Circle cx="39" cy="28" r="2.2" fill="#831843" />
            <Path d="M23 36 Q32 43 41 36" fill="none" stroke="#831843" strokeWidth="2.4" strokeLinecap="round" />
          </G>
        );
      case 'days_seasons':
        return (
          <G>
            <Rect x="12" y="14" width="40" height="36" rx="7" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
            <Rect x="12" y="14" width="40" height="11" rx="4" fill="#0284C7" />
            <Circle cx="32" cy="37" r="7" fill="#FACC15" />
          </G>
        );
      case 'jobs_helpers':
        return (
          <G>
            <Path d="M14 38 C16 20 48 20 50 38 H14 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
            <Polygon points="32,20 37,30 27,30" fill="#FACC15" />
          </G>
        );
      default:
        return (
          <G>
            <Rect x="14" y="14" width="36" height="36" rx="8" fill="#6366F1" stroke="#312E81" strokeWidth="2" />
            <Line x1="22" y1="26" x2="42" y2="26" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <Line x1="22" y1="36" x2="36" y2="36" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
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

export const KidsAbcPictureSvg: React.FC<{
  letter: string;
  size?: number;
}> = memo(({ letter, size = 64 }) => {
  const renderArt = () => {
    switch (letter.toUpperCase()) {
      case 'A':
        return <KidsFoodSvg foodId="apple" size={64} />;
      case 'B':
        return <KidsAnimalSvg animalId="bear" size={64} />;
      case 'C':
        return <KidsAnimalSvg animalId="cat" size={64} />;
      case 'D':
        return <KidsAnimalSvg animalId="duck" size={64} />;
      case 'E':
        return <KidsAnimalSvg animalId="elephant" size={64} />;
      case 'F':
        return <KidsAnimalSvg animalId="frog" size={64} />;
      case 'G':
        return <KidsAnimalSvg animalId="giraffe" size={64} />;
      case 'H':
        return (
          <G>
            <Ellipse cx="32" cy="43" rx="24" ry="6.5" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Path d="M17 40 C17 18 47 18 47 40 Z" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
            <Rect x="17" y="33" width="30" height="6" fill="#EF4444" />
            <Polygon points="28,36 32,33 36,36 32,39" fill="#FFFFFF" />
          </G>
        );
      case 'I':
        return (
          <G>
            <Path d="M10 49 C10 18 54 18 54 49 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
            <Line x1="14" y1="33" x2="50" y2="33" stroke="#7DD3FC" strokeWidth="1.8" />
            <Line x1="20" y1="24" x2="44" y2="24" stroke="#7DD3FC" strokeWidth="1.8" />
            <Path d="M24 49 V36 A8 8 0 0 1 40 36 V49 Z" fill="#0369A1" stroke="#0C4A6E" strokeWidth="1.8" />
            <Rect x="8" y="48" width="48" height="6" rx="3" fill="#BAE6FD" />
          </G>
        );
      case 'J':
        return <KidsFoodSvg foodId="juice" size={64} />;
      case 'K':
        return (
          <G>
            <Polygon points="32,8 52,27 32,46 12,27" fill="#EC4899" stroke="#831843" strokeWidth="2" strokeLinejoin="round" />
            <Polygon points="32,8 52,27 32,27" fill="#FACC15" />
            <Polygon points="12,27 32,27 32,46" fill="#38BDF8" />
            <Line x1="32" y1="8" x2="32" y2="46" stroke="#831843" strokeWidth="1.8" />
            <Line x1="12" y1="27" x2="52" y2="27" stroke="#831843" strokeWidth="1.8" />
            <Path d="M32 46 Q41 53 31 59" fill="none" stroke="#831843" strokeWidth="2" strokeLinecap="round" />
            <Circle cx="36" cy="52" r="2.5" fill="#FACC15" />
          </G>
        );
      case 'L':
        return <KidsAnimalSvg animalId="lion" size={64} />;
      case 'M':
        return (
          <G>
            <Circle cx="32" cy="32" r="24" fill="#1E1B4B" />
            <Path d="M36 14 A15 15 0 1 0 48 41 A12 12 0 0 1 36 14 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.8" />
            <Circle cx="44" cy="18" r="2.2" fill="#FFFFFF" />
            <Circle cx="20" cy="20" r="1.8" fill="#FDE047" />
            <Circle cx="48" cy="32" r="1.5" fill="#FFFFFF" />
          </G>
        );
      case 'N':
        return (
          <G>
            <Path d="M10 34 C10 53 54 53 54 34 Z" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Line x1="16" y1="39" x2="46" y2="43" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="18" y1="45" x2="44" y2="38" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
            <Ellipse cx="23" cy="30" rx="5.2" ry="7.2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <Ellipse cx="32" cy="28" rx="5.2" ry="7.2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
            <Ellipse cx="41" cy="30" rx="5.2" ry="7.2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          </G>
        );
      case 'O':
        return <KidsAnimalSvg animalId="owl" size={64} />;
      case 'P':
        return <KidsAnimalSvg animalId="penguin" size={64} />;
      case 'Q':
        return (
          <G>
            <Polygon points="11,45 11,20 22,31 32,13 42,31 53,20 53,45" fill="#FACC15" stroke="#A16207" strokeWidth="2" strokeLinejoin="round" />
            <Rect x="11" y="42" width="42" height="7" rx="2" fill="#9333EA" stroke="#581C87" strokeWidth="1.8" />
            <Circle cx="32" cy="13" r="3" fill="#EF4444" />
            <Circle cx="32" cy="35" r="4" fill="#0EA5E9" />
            <Circle cx="20" cy="37" r="3" fill="#EC4899" />
            <Circle cx="44" cy="37" r="3" fill="#16A34A" />
          </G>
        );
      case 'R':
        return <KidsThemedVisualSvg kind="vehicle" itemId="rocket" size={64} />;
      case 'S':
        return <KidsThemedVisualSvg kind="weather" itemId="sunny" size={64} />;
      case 'T':
        return <KidsThemedVisualSvg kind="vehicle" itemId="train" size={64} />;
      case 'U':
        return (
          <G>
            <Line x1="32" y1="10" x2="32" y2="15" stroke="#134E4A" strokeWidth="3" strokeLinecap="round" />
            <Path d="M10 34 A22 20 0 0 1 54 34 Z" fill="#0D9488" stroke="#134E4A" strokeWidth="2" />
            <Path d="M21 34 A11 20 0 0 1 43 34 Z" fill="#FACC15" />
            <Path d="M32 34 V49 A4.5 4.5 0 0 0 41 49" fill="none" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="15" y1="14" x2="12" y2="21" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
            <Line x1="50" y1="14" x2="47" y2="21" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
          </G>
        );
      case 'V':
        return (
          <G>
            <Path d="M10 22 H40 L54 33 V46 H10 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" strokeLinejoin="round" />
            <Rect x="15" y="26" width="12" height="9" rx="2" fill="#DCFCE7" />
            <Rect x="30" y="26" width="12" height="9" rx="2" fill="#BAE6FD" />
            <Circle cx="20" cy="46" r="6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.5" />
            <Circle cx="44" cy="46" r="6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.5" />
          </G>
        );
      case 'W':
        return <KidsAnimalSvg animalId="whale" size={64} />;
      case 'X':
        return (
          <G>
            <Line x1="11" y1="15" x2="53" y2="21" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <Line x1="11" y1="49" x2="53" y2="43" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <Rect x="12" y="16" width="8" height="33" rx="3" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
            <Rect x="22" y="18" width="8" height="29" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
            <Rect x="32" y="20" width="8" height="25" rx="3" fill="#22C55E" stroke="#14532D" strokeWidth="1.5" />
            <Rect x="42" y="22" width="8" height="21" rx="3" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.5" />
          </G>
        );
      case 'Y':
        return (
          <G>
            <Circle cx="32" cy="36" r="16" fill="#F59E0B" stroke="#92400E" strokeWidth="2.2" />
            <Circle cx="32" cy="36" r="10" fill="#FEF08A" stroke="#D97706" strokeWidth="1.5" />
            <Polygon points="32,29 34,34 39,34 35,37 36,42 32,39 28,42 29,37 25,34 30,34" fill="#EF4444" />
            <Path d="M32 20 Q38 10 49 12" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
            <Circle cx="50" cy="12" r="3" fill="none" stroke="#64748B" strokeWidth="2" />
          </G>
        );
      case 'Z':
      default:
        return (
          <G>
            {/* Clear Striped Zebra Head & Mane */}
            <Polygon points="21,21 25,10 30,19" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
            <Polygon points="43,21 39,10 34,19" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
            <Rect x="29" y="13" width="6" height="9" rx="2" fill="#0F172A" />
            <Path d="M20 22 C20 17 44 17 44 22 L46 42 C46 50 18 50 18 42 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <Line x1="20" y1="26" x2="29" y2="29" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
            <Line x1="44" y1="26" x2="35" y2="29" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
            <Line x1="19" y1="34" x2="27" y2="36" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
            <Line x1="45" y1="34" x2="37" y2="36" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
            <Circle cx="26" cy="28" r="2.2" fill="#0F172A" />
            <Circle cx="38" cy="28" r="2.2" fill="#0F172A" />
            <Ellipse cx="32" cy="43" rx="10" ry="6" fill="#334155" />
            <Circle cx="28" cy="43" r="1.5" fill="#94A3B8" />
            <Circle cx="36" cy="43" r="1.5" fill="#94A3B8" />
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

export const KidsCountingVisualSvg: React.FC<{
  count: number;
  color?: string;
  width?: number;
  height?: number;
}> = memo(({ count, color = '#0284C7', width = 180, height = 74 }) => {
  if (count >= 30) {
    const tens = Math.min(10, Math.round(count / 10));
    const blocks = Array.from({ length: tens }, (_, i) => i);
    return (
      <Svg width={width} height={height} viewBox="0 0 180 74">
        {blocks.map((idx) => (
          <G key={idx}>
            <Rect
              x={8 + idx * 16.5}
              y={14}
              width={12}
              height={46}
              rx={3}
              fill={color}
              stroke="#FFFFFF"
              strokeWidth={1.5}
            />
            <SvgText
              x={14 + idx * 16.5}
              y={41}
              fontSize="7"
              fontWeight="bold"
              fill="#FFFFFF"
              textAnchor="middle"
            >
              10
            </SvgText>
          </G>
        ))}
      </Svg>
    );
  }

  const safeCount = Math.max(1, Math.min(20, count));
  const cols = 5;
  const rows = Math.ceil(safeCount / cols);
  const cellW = 30;
  const cellH = rows <= 2 ? 28 : 17;
  const r = rows <= 2 ? 8 : 6;
  const items = Array.from({ length: safeCount }, (_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const totalInRow = row === rows - 1 && safeCount % cols !== 0 ? safeCount % cols : cols;
    const offsetX = (180 - totalInRow * cellW) / 2 + cellW / 2;
    const startY = (74 - rows * cellH) / 2 + cellH / 2;
    return { cx: offsetX + col * cellW, cy: startY + row * cellH };
  });

  return (
    <Svg width={width} height={height} viewBox="0 0 180 74">
      {items.map((pt, idx) => (
        <G key={idx}>
          <Circle cx={pt.cx} cy={pt.cy} r={r} fill={color} stroke="#FFFFFF" strokeWidth={1.5} />
          <Circle cx={pt.cx - r * 0.28} cy={pt.cy - r * 0.28} r={r * 0.24} fill="#FFFFFF" fillOpacity={0.7} />
        </G>
      ))}
    </Svg>
  );
});

export const KidsColorShapeSvg: React.FC<{
  entryId: string;
  hex: string;
  size?: number;
}> = memo(({ entryId, hex, size = 58 }) => {
  const renderArt = () => {
    switch (entryId) {
      case 'circle':
        return (
          <G>
            <Circle cx="32" cy="32" r="21" fill={hex} stroke="#1E293B" strokeWidth="2" />
            <Circle cx="26" cy="29" r="2.2" fill="#FFFFFF" />
            <Circle cx="38" cy="29" r="2.2" fill="#FFFFFF" />
            <Path d="M26 36 Q32 41 38 36" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          </G>
        );
      case 'square':
        return (
          <G>
            <Rect x="13" y="13" width="38" height="38" rx="6" fill={hex} stroke="#1E293B" strokeWidth="2" />
            <Circle cx="26" cy="29" r="2.2" fill="#FFFFFF" />
            <Circle cx="38" cy="29" r="2.2" fill="#FFFFFF" />
            <Path d="M26 36 Q32 41 38 36" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          </G>
        );
      case 'triangle':
        return (
          <G>
            <Polygon points="32,11 54,51 10,51" fill={hex} stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="27" cy="37" r="2" fill="#FFFFFF" />
            <Circle cx="37" cy="37" r="2" fill="#FFFFFF" />
            <Path d="M28 43 Q32 46 36 43" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'star':
        return <KidsTrophyStarSvg size={64} />;
      case 'heart':
        return (
          <G>
            <Path d="M32 52 C14 39 10 24 19 16 C25 11 32 18 32 21 C32 18 39 11 45 16 C54 24 50 39 32 52 Z" fill={hex} stroke="#881337" strokeWidth="2" />
            <Circle cx="25" cy="28" r="2" fill="#FFFFFF" />
            <Circle cx="39" cy="28" r="2" fill="#FFFFFF" />
            <Path d="M27 34 Q32 38 37 34" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'diamond':
        return (
          <G>
            <Polygon points="32,10 53,32 32,54 11,32" fill={hex} stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="27" cy="30" r="2" fill="#FFFFFF" />
            <Circle cx="37" cy="30" r="2" fill="#FFFFFF" />
            <Path d="M27 36 Q32 40 37 36" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'oval':
        return (
          <G>
            <Ellipse cx="32" cy="32" rx="22" ry="15" fill={hex} stroke="#1E293B" strokeWidth="2" />
            <Circle cx="26" cy="30" r="2" fill="#FFFFFF" />
            <Circle cx="38" cy="30" r="2" fill="#FFFFFF" />
            <Path d="M27 36 Q32 40 37 36" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'rectangle':
        return (
          <G>
            <Rect x="9" y="18" width="46" height="28" rx="4" fill={hex} stroke="#1E293B" strokeWidth="2" />
            <Circle cx="25" cy="30" r="2" fill="#FFFFFF" />
            <Circle cx="39" cy="30" r="2" fill="#FFFFFF" />
            <Path d="M26 36 Q32 40 38 36" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'crescent':
        return (
          <G>
            <Path d="M39 12 A20 20 0 1 0 51 43 A15 15 0 0 1 39 12 Z" fill={hex} stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
          </G>
        );
      case 'hexagon':
        return (
          <G>
            <Polygon points="21,13 43,13 54,32 43,51 21,51 10,32" fill={hex} stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="26" cy="29" r="2" fill="#FFFFFF" />
            <Circle cx="38" cy="29" r="2" fill="#FFFFFF" />
            <Path d="M27 36 Q32 40 37 36" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      default:
        return (
          <G>
            <Path d="M18 22 C24 11 43 12 49 24 C55 34 49 49 36 51 C21 53 11 42 14 31 C15 27 16 25 18 22 Z" fill={hex} stroke="#1E293B" strokeWidth="2" />
            <Circle cx="24" cy="24" r="3" fill="#FFFFFF" fillOpacity={0.65} />
            <Circle cx="27" cy="33" r="2" fill="#FFFFFF" />
            <Circle cx="37" cy="33" r="2" fill="#FFFFFF" />
            <Path d="M27 39 Q32 43 37 39" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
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

export const KidsAnimalSvg: React.FC<{
  animalId: string;
  size?: number;
}> = memo(({ animalId, size = 60 }) => {
  const renderArt = () => {
    switch (animalId) {
      case 'lion':
        return (
          <G>
            <Circle cx="32" cy="32" r="22" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Circle cx="21" cy="18" r="5" fill="#B45309" />
            <Circle cx="43" cy="18" r="5" fill="#B45309" />
            <Circle cx="32" cy="33" r="14" fill="#FDE047" stroke="#92400E" strokeWidth="1.8" />
            <Circle cx="27" cy="30" r="2.2" fill="#0F172A" />
            <Circle cx="37" cy="30" r="2.2" fill="#0F172A" />
            <Polygon points="30,35 34,35 32,38" fill="#78350F" />
            <Path d="M27 40 Q32 43 37 40" fill="none" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          </G>
        );
      case 'duck':
        return (
          <G>
            <Ellipse cx="32" cy="49" rx="22" ry="5" fill="#BAE6FD" />
            <Ellipse cx="32" cy="41" rx="16" ry="11" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
            <Circle cx="32" cy="26" r="11" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.8" />
            <Ellipse cx="32" cy="30" rx="7" ry="3.5" fill="#F97316" stroke="#9A3412" strokeWidth="1.4" />
            <Circle cx="27" cy="23" r="2" fill="#0F172A" />
            <Circle cx="37" cy="23" r="2" fill="#0F172A" />
          </G>
        );
      case 'frog':
        return (
          <G>
            <Ellipse cx="32" cy="49" rx="24" ry="6" fill="#86EFAC" stroke="#15803D" strokeWidth="1.6" />
            <Circle cx="22" cy="21" r="6" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
            <Circle cx="42" cy="21" r="6" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
            <Circle cx="22" cy="21" r="2.3" fill="#0F172A" />
            <Circle cx="42" cy="21" r="2.3" fill="#0F172A" />
            <Ellipse cx="32" cy="36" rx="17" ry="12" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
            <Circle cx="20" cy="36" r="3" fill="#F472B6" opacity={0.65} />
            <Circle cx="44" cy="36" r="3" fill="#F472B6" opacity={0.65} />
            <Path d="M23 38 Q32 45 41 38" fill="none" stroke="#14532D" strokeWidth="2.2" strokeLinecap="round" />
          </G>
        );
      case 'cow':
        return (
          <G>
            <Path d="M18 17 Q14 11 19 10" fill="none" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />
            <Path d="M46 17 Q50 11 45 10" fill="none" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />
            <Ellipse cx="13" cy="25" rx="6" ry="3.5" fill="#1E293B" />
            <Ellipse cx="51" cy="25" rx="6" ry="3.5" fill="#1E293B" />
            <Rect x="16" y="16" width="32" height="27" rx="11" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <Circle cx="24" cy="21" r="4.5" fill="#1E293B" />
            <Circle cx="25" cy="29" r="2.2" fill="#0F172A" />
            <Circle cx="39" cy="29" r="2.2" fill="#0F172A" />
            <Ellipse cx="32" cy="40" rx="13" ry="8" fill="#FBCFE8" stroke="#9D174D" strokeWidth="1.8" />
            <Circle cx="27" cy="39" r="1.8" fill="#831843" />
            <Circle cx="37" cy="39" r="1.8" fill="#831843" />
          </G>
        );
      case 'bee':
        return (
          <G>
            <Ellipse cx="24" cy="19" rx="8" ry="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
            <Ellipse cx="40" cy="19" rx="8" ry="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
            <Ellipse cx="32" cy="36" rx="16" ry="12" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
            <Line x1="25" y1="25" x2="25" y2="47" stroke="#0F172A" strokeWidth="4" />
            <Line x1="35" y1="25" x2="35" y2="47" stroke="#0F172A" strokeWidth="4" />
            <Circle cx="42" cy="34" r="1.8" fill="#0F172A" />
            <Polygon points="16,34 10,36 16,38" fill="#0F172A" />
          </G>
        );
      case 'owl':
        return (
          <G>
            <Polygon points="18,19 20,12 26,18" fill="#78350F" />
            <Polygon points="46,19 44,12 38,18" fill="#78350F" />
            <Ellipse cx="32" cy="35" rx="16" ry="18" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Ellipse cx="32" cy="42" rx="9" ry="8" fill="#FDE68A" />
            <Circle cx="25" cy="27" r="6" fill="#FFFFFF" stroke="#451A03" strokeWidth="1.5" />
            <Circle cx="39" cy="27" r="6" fill="#FFFFFF" stroke="#451A03" strokeWidth="1.5" />
            <Circle cx="25" cy="27" r="2.5" fill="#0F172A" />
            <Circle cx="39" cy="27" r="2.5" fill="#0F172A" />
            <Polygon points="29,32 35,32 32,37" fill="#FACC15" />
          </G>
        );
      case 'elephant':
        return (
          <G>
            <Ellipse cx="14" cy="30" rx="8" ry="13" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <Ellipse cx="50" cy="30" rx="8" ry="13" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <Ellipse cx="15" cy="31" rx="4" ry="8" fill="#FBCFE8" />
            <Ellipse cx="49" cy="31" rx="4" ry="8" fill="#FBCFE8" />
            <Circle cx="32" cy="28" r="14" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <Path d="M23 36 Q20 42 25 43" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <Path d="M41 36 Q44 42 39 43" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <Path d="M32 33 V47 C32 52 39 52 39 48" fill="none" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
            <Circle cx="27" cy="25" r="2" fill="#0F172A" />
            <Circle cx="37" cy="25" r="2" fill="#0F172A" />
          </G>
        );
      case 'monkey':
        return (
          <G>
            <Circle cx="14" cy="30" r="6" fill="#FDBA74" stroke="#78350F" strokeWidth="1.8" />
            <Circle cx="50" cy="30" r="6" fill="#FDBA74" stroke="#78350F" strokeWidth="1.8" />
            <Circle cx="32" cy="32" r="15" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Ellipse cx="32" cy="37" rx="10" ry="8" fill="#FDE68A" />
            <Circle cx="28" cy="28" r="2.2" fill="#0F172A" />
            <Circle cx="36" cy="28" r="2.2" fill="#0F172A" />
            <Path d="M27 39 Q32 43 37 39" fill="none" stroke="#451A03" strokeWidth="1.8" strokeLinecap="round" />
          </G>
        );
      case 'penguin':
        return (
          <G>
            <Ellipse cx="24" cy="52" rx="5" ry="2.5" fill="#F97316" />
            <Ellipse cx="40" cy="52" rx="5" ry="2.5" fill="#F97316" />
            <Ellipse cx="32" cy="34" rx="15" ry="19" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Ellipse cx="32" cy="38" rx="9" ry="13" fill="#FFFFFF" />
            <Polygon points="29,25 35,25 32,30" fill="#F97316" />
            <Circle cx="27" cy="22" r="2" fill="#FFFFFF" />
            <Circle cx="37" cy="22" r="2" fill="#FFFFFF" />
          </G>
        );
      case 'whale':
        return (
          <G>
            <Path d="M12 38 C12 22 42 22 44 38 L52 30 V43 L44 39 C40 48 12 48 12 38 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
            <Path d="M25 24 Q22 14 17 17" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <Path d="M27 24 Q30 14 35 17" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <Circle cx="20" cy="36" r="2.2" fill="#FFFFFF" />
          </G>
        );
      case 'rabbit':
        return (
          <G>
            <Ellipse cx="25" cy="19" rx="4.5" ry="11.5" fill="#FFFFFF" stroke="#DB2777" strokeWidth="1.8" />
            <Ellipse cx="39" cy="19" rx="4.5" ry="11.5" fill="#FFFFFF" stroke="#DB2777" strokeWidth="1.8" />
            <Ellipse cx="25" cy="19" rx="2" ry="7" fill="#FBCFE8" />
            <Ellipse cx="39" cy="19" rx="2" ry="7" fill="#FBCFE8" />
            <Circle cx="32" cy="38" r="14" fill="#FFFFFF" stroke="#DB2777" strokeWidth="2" />
            <Circle cx="27" cy="35" r="2" fill="#0F172A" />
            <Circle cx="37" cy="35" r="2" fill="#0F172A" />
            <Circle cx="32" cy="40" r="2.3" fill="#EC4899" />
            <Path d="M27 44 Q32 47 37 44" fill="none" stroke="#DB2777" strokeWidth="1.6" strokeLinecap="round" />
          </G>
        );
      case 'tiger':
        return (
          <G>
            <Circle cx="20" cy="20" r="5" fill="#F97316" stroke="#9A3412" strokeWidth="1.5" />
            <Circle cx="44" cy="20" r="5" fill="#F97316" stroke="#9A3412" strokeWidth="1.5" />
            <Circle cx="32" cy="34" r="16" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
            <Ellipse cx="32" cy="41" rx="8" ry="6" fill="#FFFFFF" />
            <Line x1="18" y1="31" x2="24" y2="31" stroke="#0F172A" strokeWidth="2.4" />
            <Line x1="40" y1="31" x2="46" y2="31" stroke="#0F172A" strokeWidth="2.4" />
            <Line x1="32" y1="19" x2="32" y2="25" stroke="#0F172A" strokeWidth="2.5" />
            <Polygon points="30,38 34,38 32,41" fill="#EC4899" />
            <Circle cx="26" cy="31" r="2" fill="#0F172A" />
            <Circle cx="38" cy="31" r="2" fill="#0F172A" />
          </G>
        );
      case 'giraffe':
        return (
          <G>
            <Line x1="28" y1="13" x2="26" y2="7" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="38" y1="13" x2="40" y2="7" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
            <Circle cx="26" cy="7" r="2" fill="#78350F" />
            <Circle cx="40" cy="7" r="2" fill="#78350F" />
            <Polygon points="26,54 29,24 37,24 40,54" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
            <Ellipse cx="34" cy="19" rx="10" ry="7" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Ellipse cx="40" cy="21" rx="5" ry="4" fill="#FEF9C3" />
            <Circle cx="32" cy="33" r="3" fill="#B45309" />
            <Circle cx="35" cy="43" r="3" fill="#B45309" />
            <Circle cx="33" cy="18" r="2" fill="#0F172A" />
          </G>
        );
      case 'panda':
        return (
          <G>
            <Circle cx="19" cy="19" r="6" fill="#0F172A" />
            <Circle cx="45" cy="19" r="6" fill="#0F172A" />
            <Circle cx="32" cy="34" r="16" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <Ellipse cx="25" cy="32" rx="4.2" ry="5" fill="#0F172A" />
            <Ellipse cx="39" cy="32" rx="4.2" ry="5" fill="#0F172A" />
            <Circle cx="25" cy="31" r="1.5" fill="#FFFFFF" />
            <Circle cx="39" cy="31" r="1.5" fill="#FFFFFF" />
            <Ellipse cx="32" cy="40" rx="3" ry="2" fill="#0F172A" />
            <Path d="M28 44 Q32 47 36 44" fill="none" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
          </G>
        );
      case 'turtle':
        return (
          <G>
            <Path d="M14 40 C14 19 46 19 46 40 Z" fill="#15803D" stroke="#14532D" strokeWidth="2" />
            <Polygon points="25,26 35,26 38,34 22,34" fill="#4ADE80" stroke="#14532D" strokeWidth="1.4" />
            <Rect x="13" y="38" width="34" height="4" rx="2" fill="#FDE047" />
            <Circle cx="51" cy="35" r="6" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
            <Circle cx="53" cy="33" r="1.5" fill="#0F172A" />
            <Line x1="20" y1="42" x2="20" y2="50" stroke="#4ADE80" strokeWidth="4.5" strokeLinecap="round" />
            <Line x1="40" y1="42" x2="40" y2="50" stroke="#4ADE80" strokeWidth="4.5" strokeLinecap="round" />
          </G>
        );
      case 'butterfly':
        return (
          <G>
            <Path d="M31 19 Q26 11 22 14" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
            <Path d="M33 19 Q38 11 42 14" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
            <Circle cx="20" cy="25" r="9.5" fill="#F472B6" stroke="#9D174D" strokeWidth="1.8" />
            <Circle cx="44" cy="25" r="9.5" fill="#F472B6" stroke="#9D174D" strokeWidth="1.8" />
            <Circle cx="22" cy="41" r="7.5" fill="#A855F7" stroke="#581C87" strokeWidth="1.8" />
            <Circle cx="42" cy="41" r="7.5" fill="#A855F7" stroke="#581C87" strokeWidth="1.8" />
            <Circle cx="20" cy="25" r="3" fill="#FDE047" />
            <Circle cx="44" cy="25" r="3" fill="#FDE047" />
            <Rect x="30" y="18" width="4" height="29" rx="2" fill="#1E293B" />
          </G>
        );
      case 'octopus':
        return (
          <G>
            <Circle cx="32" cy="24" r="13" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
            <Path d="M21 33 Q13 42 18 50" fill="none" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" />
            <Path d="M28 35 Q25 44 28 52" fill="none" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" />
            <Path d="M36 35 Q39 44 36 52" fill="none" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" />
            <Path d="M43 33 Q51 42 46 50" fill="none" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" />
            <Circle cx="27" cy="23" r="2.3" fill="#FFFFFF" />
            <Circle cx="37" cy="23" r="2.3" fill="#FFFFFF" />
          </G>
        );
      case 'cat':
        return (
          <G>
            <Polygon points="16,28 19,13 30,22" fill="#C4B5FD" stroke="#5B21B6" strokeWidth="1.8" />
            <Polygon points="48,28 45,13 34,22" fill="#C4B5FD" stroke="#5B21B6" strokeWidth="1.8" />
            <Circle cx="32" cy="35" r="15" fill="#EDE9FE" stroke="#5B21B6" strokeWidth="2" />
            <Circle cx="26" cy="32" r="2.3" fill="#0F172A" />
            <Circle cx="38" cy="32" r="2.3" fill="#0F172A" />
            <Polygon points="30,36 34,36 32,39" fill="#EC4899" />
            <Line x1="12" y1="35" x2="21" y2="36" stroke="#5B21B6" strokeWidth="1.4" strokeLinecap="round" />
            <Line x1="12" y1="39" x2="21" y2="39" stroke="#5B21B6" strokeWidth="1.4" strokeLinecap="round" />
            <Line x1="43" y1="36" x2="52" y2="35" stroke="#5B21B6" strokeWidth="1.4" strokeLinecap="round" />
            <Line x1="43" y1="39" x2="52" y2="39" stroke="#5B21B6" strokeWidth="1.4" strokeLinecap="round" />
          </G>
        );
      case 'bear':
        return (
          <G>
            <Circle cx="18" cy="19" r="6.5" fill="#92400E" />
            <Circle cx="46" cy="19" r="6.5" fill="#92400E" />
            <Circle cx="18" cy="19" r="3" fill="#FDBA74" />
            <Circle cx="46" cy="19" r="3" fill="#FDBA74" />
            <Circle cx="32" cy="34" r="17" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Ellipse cx="32" cy="39" rx="7" ry="5.5" fill="#FDE68A" />
            <Circle cx="25" cy="30" r="2.2" fill="#0F172A" />
            <Circle cx="39" cy="30" r="2.2" fill="#0F172A" />
            <Circle cx="32" cy="37" r="2.5" fill="#0F172A" />
          </G>
        );
      case 'horse':
        return (
          <G>
            <Polygon points="21,21 23,11 29,18" fill="#92400E" />
            <Polygon points="43,21 41,11 35,18" fill="#92400E" />
            <Path d="M20 22 C20 16 44 16 44 22 L42 45 C42 52 22 52 22 45 Z" fill="#B45309" stroke="#451A03" strokeWidth="2" />
            <Ellipse cx="32" cy="43" rx="8" ry="6" fill="#FDE68A" />
            <Circle cx="26" cy="28" r="2.2" fill="#0F172A" />
            <Circle cx="38" cy="28" r="2.2" fill="#0F172A" />
          </G>
        );
      case 'sheep':
        return (
          <G>
            <Circle cx="23" cy="23" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
            <Circle cx="41" cy="23" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
            <Circle cx="32" cy="19" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
            <Circle cx="20" cy="35" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
            <Circle cx="44" cy="35" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
            <Ellipse cx="32" cy="35" rx="11" ry="12" fill="#334155" />
            <Circle cx="28" cy="32" r="2" fill="#FFFFFF" />
            <Circle cx="36" cy="32" r="2" fill="#FFFFFF" />
          </G>
        );
      case 'fox':
        return (
          <G>
            <Polygon points="15,28 19,11 29,21" fill="#EA580C" stroke="#9A3412" strokeWidth="1.8" />
            <Polygon points="49,28 45,11 35,21" fill="#EA580C" stroke="#9A3412" strokeWidth="1.8" />
            <Polygon points="14,27 50,27 32,49" fill="#F97316" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
            <Polygon points="20,34 44,34 32,49" fill="#FFFFFF" />
            <Circle cx="26" cy="30" r="2" fill="#0F172A" />
            <Circle cx="38" cy="30" r="2" fill="#0F172A" />
            <Circle cx="32" cy="48" r="2.6" fill="#0F172A" />
          </G>
        );
      case 'dolphin':
        return (
          <G>
            <Path d="M12 40 Q26 15 49 32 Q36 39 19 42 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
            <Polygon points="29,23 36,12 37,25" fill="#0284C7" />
            <Circle cx="41" cy="30" r="2" fill="#FFFFFF" />
            <Path d="M10 47 Q32 41 54 47" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'puppy':
      default:
        return (
          <G>
            <Ellipse cx="16" cy="31" rx="6" ry="11" fill="#B45309" stroke="#78350F" strokeWidth="1.6" />
            <Ellipse cx="48" cy="31" rx="6" ry="11" fill="#B45309" stroke="#78350F" strokeWidth="1.6" />
            <Circle cx="32" cy="33" r="14" fill="#FDE047" stroke="#92400E" strokeWidth="2" />
            <Circle cx="26" cy="30" r="2.2" fill="#0F172A" />
            <Circle cx="38" cy="30" r="2.2" fill="#0F172A" />
            <Circle cx="32" cy="36" r="2.8" fill="#0F172A" />
            <Path d="M29 40 Q32 45 35 40" fill="#FB7185" />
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

export const KidsFoodSvg: React.FC<{ foodId: string; size?: number }> = memo(({
  foodId,
  size = 60,
}) => {
  const renderArt = () => {
    switch (foodId) {
      case 'apple':
        return (
          <G>
            <Line x1="32" y1="18" x2="32" y2="11" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <Ellipse cx="39" cy="14" rx="6" ry="3" fill="#22C55E" />
            <Circle cx="32" cy="35" r="16" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <Circle cx="27" cy="33" r="2" fill="#FFFFFF" />
            <Circle cx="37" cy="33" r="2" fill="#FFFFFF" />
            <Path d="M27 39 Q32 43 37 39" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'banana':
        return (
          <G>
            <Path d="M14 40 C22 50 44 46 49 18 C45 16 42 20 39 28 C35 37 24 40 14 40 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Circle cx="49" cy="17" r="2" fill="#78350F" />
          </G>
        );
      case 'strawberry':
        return (
          <G>
            <Polygon points="24,18 32,12 40,18" fill="#16A34A" />
            <Path d="M18 22 C18 16 46 16 46 22 C46 39 36 52 32 52 C28 52 18 39 18 22 Z" fill="#E11D48" stroke="#881337" strokeWidth="2" />
            <Circle cx="26" cy="29" r="1.5" fill="#FEF08A" />
            <Circle cx="37" cy="29" r="1.5" fill="#FEF08A" />
            <Circle cx="32" cy="39" r="1.5" fill="#FEF08A" />
          </G>
        );
      case 'watermelon':
        return (
          <G>
            <Path d="M10 34 A22 22 0 0 0 54 34 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            <Path d="M14 34 A18 18 0 0 0 50 34 Z" fill="#F43F5E" />
            <Circle cx="25" cy="40" r="1.6" fill="#0F172A" />
            <Circle cx="32" cy="44" r="1.6" fill="#0F172A" />
            <Circle cx="39" cy="40" r="1.6" fill="#0F172A" />
          </G>
        );
      case 'pizza':
        return (
          <G>
            <Polygon points="32,12 52,48 12,48" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="12" y1="48" x2="52" y2="48" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
            <Circle cx="32" cy="31" r="4" fill="#DC2626" />
            <Circle cx="25" cy="41" r="3.5" fill="#DC2626" />
            <Circle cx="39" cy="41" r="3.5" fill="#DC2626" />
          </G>
        );
      case 'cookie':
        return (
          <G>
            <Circle cx="32" cy="32" r="18" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Circle cx="25" cy="26" r="3" fill="#451A03" />
            <Circle cx="39" cy="29" r="3" fill="#451A03" />
            <Circle cx="28" cy="40" r="3" fill="#451A03" />
            <Circle cx="38" cy="41" r="2.5" fill="#451A03" />
          </G>
        );
      case 'milk':
        return (
          <G>
            <Polygon points="21,14 43,14 46,23 46,52 18,52 18,23" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
            <Rect x="18" y="31" width="28" height="10" fill="#BAE6FD" />
            <SvgText x="32" y="39" fontSize="8" fontWeight="bold" fill="#0369A1" textAnchor="middle">MILK</SvgText>
          </G>
        );
      case 'ice_cream':
        return (
          <G>
            <Polygon points="22,34 42,34 32,55" fill="#F59E0B" stroke="#92400E" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="26" cy="28" r="9" fill="#F472B6" stroke="#9D174D" strokeWidth="1.8" />
            <Circle cx="38" cy="28" r="9" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
            <Circle cx="32" cy="20" r="9" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.8" />
          </G>
        );
      case 'juice':
        return (
          <G>
            <Polygon points="21,23 43,23 40,51 24,51" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
            <Polyline points="36,23 36,12 45,10" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'grapes':
        return (
          <G>
            <Line x1="32" y1="12" x2="32" y2="20" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
            <Circle cx="26" cy="25" r="6" fill="#9333EA" stroke="#581C87" strokeWidth="1.5" />
            <Circle cx="38" cy="25" r="6" fill="#9333EA" stroke="#581C87" strokeWidth="1.5" />
            <Circle cx="21" cy="34" r="6" fill="#A855F7" stroke="#581C87" strokeWidth="1.5" />
            <Circle cx="32" cy="35" r="6" fill="#A855F7" stroke="#581C87" strokeWidth="1.5" />
            <Circle cx="43" cy="34" r="6" fill="#A855F7" stroke="#581C87" strokeWidth="1.5" />
            <Circle cx="32" cy="45" r="6" fill="#7C3AED" stroke="#581C87" strokeWidth="1.5" />
          </G>
        );
      case 'mango':
        return (
          <G>
            <Ellipse cx="32" cy="34" rx="16" ry="19" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
            <Ellipse cx="39" cy="14" rx="6" ry="3" fill="#22C55E" />
          </G>
        );
      case 'burger':
        return (
          <G>
            <Path d="M13 30 C13 17 51 17 51 30 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <Rect x="13" y="31" width="38" height="6" rx="2" fill="#22C55E" />
            <Rect x="14" y="37" width="36" height="6" rx="2" fill="#78350F" />
            <Rect x="13" y="43" width="38" height="8" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          </G>
        );
      case 'donut':
        return (
          <G>
            <Circle cx="32" cy="32" r="19" fill="#F472B6" stroke="#9D174D" strokeWidth="2" />
            <Circle cx="32" cy="32" r="7" fill="#FFFFFF" stroke="#9D174D" strokeWidth="2" />
            <Circle cx="23" cy="21" r="2" fill="#FDE047" />
            <Circle cx="42" cy="23" r="2" fill="#38BDF8" />
            <Circle cx="22" cy="40" r="2" fill="#38BDF8" />
            <Circle cx="41" cy="42" r="2" fill="#FDE047" />
          </G>
        );
      case 'egg':
        return (
          <G>
            <Ellipse cx="32" cy="34" rx="15" ry="19" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2" />
            <Circle cx="32" cy="37" r="7" fill="#FACC15" />
          </G>
        );
      case 'carrot':
        return (
          <G>
            <Line x1="32" y1="11" x2="26" y2="20" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="32" y1="11" x2="38" y2="20" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
            <Polygon points="21,21 43,21 32,54" fill="#EA580C" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
          </G>
        );
      case 'bread':
        return (
          <G>
            <Path d="M13 33 C13 20 51 20 51 33 V46 H13 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <Line x1="22" y1="26" x2="26" y2="33" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="33" y1="25" x2="37" y2="32" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'cheese':
        return (
          <G>
            <Polygon points="13,44 51,44 45,21" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="34" cy="35" r="3" fill="#B45309" />
            <Circle cx="43" cy="38" r="2.2" fill="#B45309" />
            <Circle cx="25" cy="39" r="2" fill="#B45309" />
          </G>
        );
      case 'broccoli':
        return (
          <G>
            <Rect x="28" y="34" width="8" height="17" rx="3" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
            <Circle cx="24" cy="28" r="9" fill="#16A34A" />
            <Circle cx="40" cy="28" r="9" fill="#16A34A" />
            <Circle cx="32" cy="21" r="10" fill="#22C55E" />
          </G>
        );
      case 'corn':
        return (
          <G>
            <Ellipse cx="32" cy="29" rx="9" ry="18" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Path d="M22 33 Q24 49 32 50" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
            <Path d="M42 33 Q40 49 32 50" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          </G>
        );
      case 'cupcake':
      default:
        return (
          <G>
            <Polygon points="19,35 45,35 41,52 23,52" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2" />
            <Path d="M16 35 C16 20 48 20 48 35 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="2" />
            <Circle cx="32" cy="18" r="4" fill="#DC2626" />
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
