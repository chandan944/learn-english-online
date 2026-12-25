import React from 'react';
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

export const KidsTrophyStarSvg: React.FC<{ size?: number }> = ({ size = 64 }) => (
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
);

export const KidsStepBannerSvg: React.FC<{
  lessonId: KidsLessonId;
  size?: number;
}> = ({ lessonId, size = 48 }) => {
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
            <Rect x="22" y="34" width="20" height="20" rx="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.8" />
          </G>
        );
      case 'animals':
        return <KidsAnimalSvg animalId="lion" size={64} />;
      case 'food':
        return <KidsFoodSvg foodId="ice_cream" size={64} />;
      case 'opposites':
        return (
          <G>
            <Circle cx="21" cy="32" r="12" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
            <Path d="M45 20 A12 12 0 1 0 53 39 A9 9 0 0 1 45 20 Z" fill="#4F46E5" />
          </G>
        );
      case 'stories':
        return (
          <G>
            <Path d="M10 18 Q21 13 32 18 V49 Q21 44 10 49 Z" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.2" />
            <Path d="M54 18 Q43 13 32 18 V49 Q43 44 54 49 Z" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.2" />
            <Polygon points="43,23 45,27 49,28 46,31 47,35 43,33 39,35 40,31 37,28 41,27" fill="#FACC15" />
          </G>
        );
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      {renderArt()}
    </Svg>
  );
};

export const KidsAbcPictureSvg: React.FC<{
  letter: string;
  size?: number;
}> = ({ letter, size = 64 }) => {
  const renderArt = () => {
    switch (letter.toUpperCase()) {
      case 'A':
        return <KidsFoodSvg foodId="apple" size={64} />;
      case 'B':
        return (
          <G>
            <Circle cx="19" cy="20" r="6" fill="#92400E" />
            <Circle cx="45" cy="20" r="6" fill="#92400E" />
            <Circle cx="32" cy="34" r="16" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Ellipse cx="32" cy="38" rx="6.5" ry="5" fill="#FDE68A" />
            <Circle cx="26" cy="30" r="2.2" fill="#0F172A" />
            <Circle cx="38" cy="30" r="2.2" fill="#0F172A" />
            <Circle cx="32" cy="37" r="2.3" fill="#0F172A" />
          </G>
        );
      case 'C':
        return (
          <G>
            <Polygon points="17,27 19,14 29,22" fill="#A78BFA" stroke="#5B21B6" strokeWidth="1.8" />
            <Polygon points="47,27 45,14 35,22" fill="#A78BFA" stroke="#5B21B6" strokeWidth="1.8" />
            <Circle cx="32" cy="35" r="14" fill="#EDE9FE" stroke="#5B21B6" strokeWidth="2" />
            <Circle cx="27" cy="32" r="2.2" fill="#0F172A" />
            <Circle cx="37" cy="32" r="2.2" fill="#0F172A" />
            <Polygon points="30,36 34,36 32,39" fill="#EC4899" />
            <Path d="M27 41 Q32 45 37 41" fill="none" stroke="#5B21B6" strokeWidth="1.8" strokeLinecap="round" />
          </G>
        );
      case 'D':
        return <KidsAnimalSvg animalId="duck" size={64} />;
      case 'E':
        return <KidsAnimalSvg animalId="elephant" size={64} />;
      case 'F':
        return <KidsAnimalSvg animalId="frog" size={64} />;
      case 'G':
        return (
          <G>
            <Polygon points="26,53 29,22 37,22 40,53" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
            <Ellipse cx="34" cy="18" rx="9" ry="6" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Circle cx="32" cy="32" r="2.8" fill="#B45309" />
            <Circle cx="35" cy="42" r="2.8" fill="#B45309" />
            <Circle cx="36" cy="17" r="1.8" fill="#0F172A" />
          </G>
        );
      case 'H':
        return (
          <G>
            <Ellipse cx="32" cy="42" rx="22" ry="6" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
            <Path d="M18 40 C18 20 46 20 46 40 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
            <Rect x="18" y="33" width="28" height="6" fill="#EF4444" />
          </G>
        );
      case 'I':
        return (
          <G>
            <Path d="M10 48 C10 20 54 20 54 48 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
            <Path d="M25 48 V36 A7 7 0 0 1 39 36 V48 Z" fill="#0369A1" />
            <Line x1="15" y1="34" x2="49" y2="34" stroke="#7DD3FC" strokeWidth="1.8" />
          </G>
        );
      case 'J':
        return <KidsFoodSvg foodId="juice" size={64} />;
      case 'K':
        return (
          <G>
            <Polygon points="32,10 50,27 32,46 14,27" fill="#EC4899" stroke="#831843" strokeWidth="2" />
            <Line x1="32" y1="10" x2="32" y2="46" stroke="#FEF08A" strokeWidth="2" />
            <Line x1="14" y1="27" x2="50" y2="27" stroke="#FEF08A" strokeWidth="2" />
            <Path d="M32 46 Q41 53 32 58" fill="none" stroke="#831843" strokeWidth="2.2" strokeLinecap="round" />
          </G>
        );
      case 'L':
        return <KidsAnimalSvg animalId="lion" size={64} />;
      case 'M':
        return (
          <G>
            <Path d="M39 14 A18 18 0 1 0 50 42 A14 14 0 0 1 39 14 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
            <Polygon points="45,16 47,20 51,21 48,24 49,28 45,26 41,28 42,24 39,21 43,20" fill="#FACC15" />
          </G>
        );
      case 'N':
        return (
          <G>
            <Path d="M12 34 C12 52 52 52 52 34 Z" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Ellipse cx="24" cy="30" rx="5" ry="7" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <Ellipse cx="32" cy="29" rx="5" ry="7" fill="#FDE68A" stroke="#CA8A04" strokeWidth="1.5" />
            <Ellipse cx="40" cy="30" rx="5" ry="7" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          </G>
        );
      case 'O':
        return <KidsAnimalSvg animalId="owl" size={64} />;
      case 'P':
        return <KidsAnimalSvg animalId="penguin" size={64} />;
      case 'Q':
        return (
          <G>
            <Polygon points="12,44 12,20 23,31 32,14 41,31 52,20 52,44" fill="#FACC15" stroke="#A16207" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="32" cy="36" r="4" fill="#9333EA" />
            <Circle cx="19" cy="37" r="3" fill="#EC4899" />
            <Circle cx="45" cy="37" r="3" fill="#0284C7" />
          </G>
        );
      case 'R':
        return (
          <G>
            <Path d="M32 10 C42 20 42 36 38 44 H26 C22 36 22 20 32 10 Z" fill="#F8FAFC" stroke="#DC2626" strokeWidth="2" />
            <Circle cx="32" cy="27" r="5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.6" />
            <Polygon points="25,38 16,47 26,44" fill="#EF4444" />
            <Polygon points="39,38 48,47 38,44" fill="#EF4444" />
            <Polygon points="28,44 36,44 32,56" fill="#F59E0B" />
          </G>
        );
      case 'S':
        return (
          <G>
            <Circle cx="32" cy="32" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
            <Circle cx="27" cy="29" r="2" fill="#78350F" />
            <Circle cx="37" cy="29" r="2" fill="#78350F" />
            <Path d="M27 35 Q32 39 37 35" fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
            <Line x1="32" y1="9" x2="32" y2="15" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="49" x2="32" y2="55" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="9" y1="32" x2="15" y2="32" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="49" y1="32" x2="55" y2="32" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'T':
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
      case 'U':
        return (
          <G>
            <Path d="M12 34 A20 20 0 0 1 52 34 Z" fill="#0D9488" stroke="#134E4A" strokeWidth="2" />
            <Path d="M32 34 V49 A4 4 0 0 0 40 49" fill="none" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'V':
        return (
          <G>
            <Path d="M12 24 H40 L52 33 V44 H12 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" strokeLinejoin="round" />
            <Rect x="18" y="28" width="12" height="8" rx="1.5" fill="#DCFCE7" />
            <Circle cx="22" cy="45" r="5" fill="#1E293B" />
            <Circle cx="42" cy="45" r="5" fill="#1E293B" />
          </G>
        );
      case 'W':
        return <KidsAnimalSvg animalId="whale" size={64} />;
      case 'X':
        return (
          <G>
            <Rect x="11" y="17" width="8" height="30" rx="2" fill="#EF4444" />
            <Rect x="22" y="19" width="8" height="26" rx="2" fill="#F59E0B" />
            <Rect x="33" y="21" width="8" height="22" rx="2" fill="#22C55E" />
            <Rect x="44" y="23" width="8" height="18" rx="2" fill="#3B82F6" />
          </G>
        );
      case 'Y':
        return (
          <G>
            <Circle cx="32" cy="36" r="15" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <Circle cx="32" cy="36" r="6" fill="#FEF3C7" />
            <Path d="M32 21 Q39 11 49 12" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'Z':
      default:
        return (
          <G>
            <Rect x="17" y="18" width="30" height="30" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <Line x1="19" y1="25" x2="45" y2="25" stroke="#0F172A" strokeWidth="3.5" />
            <Line x1="19" y1="33" x2="45" y2="33" stroke="#0F172A" strokeWidth="3.5" />
            <Line x1="19" y1="41" x2="45" y2="41" stroke="#0F172A" strokeWidth="3.5" />
          </G>
        );
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      {renderArt()}
    </Svg>
  );
};

export const KidsCountingVisualSvg: React.FC<{
  count: number;
  color?: string;
  width?: number;
  height?: number;
}> = ({ count, color = '#0284C7', width = 180, height = 74 }) => {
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
};

export const KidsColorShapeSvg: React.FC<{
  entryId: string;
  hex: string;
  size?: number;
}> = ({ entryId, hex, size = 58 }) => {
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
      default:
        // Color paint splash swatch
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
};

export const KidsAnimalSvg: React.FC<{
  animalId: string;
  size?: number;
}> = ({ animalId, size = 60 }) => {
  const renderArt = () => {
    switch (animalId) {
      case 'lion':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#D97706" stroke="#78350F" strokeWidth="2" strokeDasharray="7 3" />
            <Circle cx="32" cy="32" r="13" fill="#FDE047" stroke="#92400E" strokeWidth="1.8" />
            <Circle cx="27" cy="29" r="2" fill="#0F172A" />
            <Circle cx="37" cy="29" r="2" fill="#0F172A" />
            <Polygon points="30,33 34,33 32,36" fill="#92400E" />
            <Path d="M28 38 Q32 41 36 38" fill="none" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          </G>
        );
      case 'duck':
        return (
          <G>
            <Circle cx="32" cy="32" r="16" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
            <Ellipse cx="32" cy="37" rx="8" ry="4" fill="#F97316" stroke="#9A3412" strokeWidth="1.5" />
            <Circle cx="26" cy="27" r="2.2" fill="#0F172A" />
            <Circle cx="38" cy="27" r="2.2" fill="#0F172A" />
          </G>
        );
      case 'frog':
        return (
          <G>
            <Circle cx="22" cy="21" r="6" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
            <Circle cx="42" cy="21" r="6" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
            <Circle cx="22" cy="21" r="2.2" fill="#0F172A" />
            <Circle cx="42" cy="21" r="2.2" fill="#0F172A" />
            <Ellipse cx="32" cy="37" rx="18" ry="13" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
            <Path d="M22 39 Q32 47 42 39" fill="none" stroke="#14532D" strokeWidth="2.2" strokeLinecap="round" />
          </G>
        );
      case 'cow':
        return (
          <G>
            <Rect x="17" y="18" width="30" height="24" rx="9" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <Circle cx="26" cy="25" r="4" fill="#1E293B" />
            <Ellipse cx="32" cy="39" rx="13" ry="7" fill="#FBCFE8" stroke="#9D174D" strokeWidth="1.6" />
            <Circle cx="28" cy="39" r="1.6" fill="#831843" />
            <Circle cx="36" cy="39" r="1.6" fill="#831843" />
          </G>
        );
      case 'bee':
        return (
          <G>
            <Ellipse cx="26" cy="20" rx="7" ry="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
            <Ellipse cx="38" cy="20" rx="7" ry="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
            <Ellipse cx="32" cy="36" rx="15" ry="11" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
            <Line x1="27" y1="26" x2="27" y2="46" stroke="#0F172A" strokeWidth="4" />
            <Line x1="36" y1="26" x2="36" y2="46" stroke="#0F172A" strokeWidth="4" />
          </G>
        );
      case 'owl':
        return (
          <G>
            <Ellipse cx="32" cy="35" rx="16" ry="18" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Circle cx="25" cy="27" r="6" fill="#FFFFFF" />
            <Circle cx="39" cy="27" r="6" fill="#FFFFFF" />
            <Circle cx="25" cy="27" r="2.5" fill="#0F172A" />
            <Circle cx="39" cy="27" r="2.5" fill="#0F172A" />
            <Polygon points="30,32 34,32 32,37" fill="#FACC15" />
          </G>
        );
      case 'elephant':
        return (
          <G>
            <Ellipse cx="15" cy="30" rx="7" ry="12" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <Ellipse cx="49" cy="30" rx="7" ry="12" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <Circle cx="32" cy="29" r="14" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <Path d="M32 34 V47 C32 52 39 52 39 48" fill="none" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
            <Circle cx="27" cy="26" r="2" fill="#0F172A" />
            <Circle cx="37" cy="26" r="2" fill="#0F172A" />
          </G>
        );
      case 'monkey':
        return (
          <G>
            <Circle cx="15" cy="30" r="6" fill="#B45309" />
            <Circle cx="49" cy="30" r="6" fill="#B45309" />
            <Circle cx="32" cy="32" r="14" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Ellipse cx="32" cy="37" rx="9" ry="7" fill="#FDE68A" />
            <Circle cx="28" cy="29" r="2" fill="#0F172A" />
            <Circle cx="36" cy="29" r="2" fill="#0F172A" />
            <Path d="M27 38 Q32 42 37 38" fill="none" stroke="#451A03" strokeWidth="1.8" strokeLinecap="round" />
          </G>
        );
      case 'penguin':
        return (
          <G>
            <Ellipse cx="32" cy="35" rx="14" ry="19" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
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
            <Circle cx="20" cy="36" r="2" fill="#FFFFFF" />
          </G>
        );
      case 'rabbit':
        return (
          <G>
            <Ellipse cx="26" cy="19" rx="4" ry="11" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.8" />
            <Ellipse cx="38" cy="19" rx="4" ry="11" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.8" />
            <Circle cx="32" cy="38" r="13" fill="#FFFFFF" stroke="#DB2777" strokeWidth="2" />
            <Circle cx="28" cy="36" r="2" fill="#0F172A" />
            <Circle cx="36" cy="36" r="2" fill="#0F172A" />
            <Circle cx="32" cy="41" r="2.3" fill="#EC4899" />
          </G>
        );
      case 'puppy':
      default:
        return (
          <G>
            <Ellipse cx="18" cy="29" rx="5" ry="9" fill="#B45309" />
            <Ellipse cx="46" cy="29" rx="5" ry="9" fill="#B45309" />
            <Circle cx="32" cy="34" r="13" fill="#FDE047" stroke="#92400E" strokeWidth="2" />
            <Circle cx="27" cy="31" r="2" fill="#0F172A" />
            <Circle cx="37" cy="31" r="2" fill="#0F172A" />
            <Circle cx="32" cy="37" r="2.6" fill="#0F172A" />
          </G>
        );
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      {renderArt()}
    </Svg>
  );
};

export const KidsFoodSvg: React.FC<{ foodId: string; size?: number }> = ({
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
            <Path d="M16 41 C22 50 44 46 48 20 C44 17 42 20 40 28 C37 37 26 40 16 41 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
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
};

export const KidsOppositeVisualSvg: React.FC<{
  oppositeId: string;
  side?: 'left' | 'right' | 'both';
  size?: number;
}> = ({ oppositeId, side = 'both', size = 64 }) => {
  const renderPair = () => {
    switch (oppositeId) {
      case 'big_small':
        return (
          <G>
            {side !== 'right' && <Circle cx={side === 'left' ? 32 : 21} cy="34" r="15" fill="#0F766E" />}
            {side !== 'left' && <Circle cx={side === 'right' ? 32 : 47} cy="40" r="6" fill="#F59E0B" />}
          </G>
        );
      case 'hot_cold':
        return (
          <G>
            {side !== 'right' && <Circle cx={side === 'left' ? 32 : 20} cy="32" r="13" fill="#EF4444" />}
            {side !== 'left' && <Rect x={side === 'right' ? 20 : 37} y="20" width="20" height="22" rx="4" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />}
          </G>
        );
      case 'day_night':
        return (
          <G>
            {side !== 'right' && <Circle cx={side === 'left' ? 32 : 21} cy="32" r="13" fill="#FACC15" />}
            {side !== 'left' && <Path d={side === 'right' ? 'M38 16 A16 16 0 1 0 49 41 A12 12 0 0 1 38 16 Z' : 'M47 20 A12 12 0 1 0 54 38 A9 9 0 0 1 47 20 Z'} fill="#4F46E5" />}
          </G>
        );
      case 'fast_slow':
        return (
          <G>
            {side !== 'right' && <Polygon points={side === 'left' ? '14,32 48,18 40,32 48,46' : '10,32 30,22 25,32 30,42'} fill="#EA580C" />}
            {side !== 'left' && <Circle cx={side === 'right' ? 32 : 46} cy="35" r="10" fill="#16A34A" />}
          </G>
        );
      case 'happy_sad':
        return (
          <G>
            {side !== 'right' && (
              <G>
                <Circle cx={side === 'left' ? 32 : 20} cy="32" r="13" fill="#FDE047" stroke="#A16207" strokeWidth="1.8" />
                <Path d={side === 'left' ? 'M26 35 Q32 40 38 35' : 'M15 35 Q20 39 25 35'} fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
              </G>
            )}
            {side !== 'left' && (
              <G>
                <Circle cx={side === 'right' ? 32 : 44} cy="32" r="13" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.8" />
                <Path d={side === 'right' ? 'M26 38 Q32 33 38 38' : 'M39 37 Q44 33 49 37'} fill="none" stroke="#0C4A6E" strokeWidth="2" strokeLinecap="round" />
              </G>
            )}
          </G>
        );
      case 'tall_short':
        return (
          <G>
            {side !== 'right' && <Rect x={side === 'left' ? 24 : 14} y="12" width="14" height="40" rx="3" fill="#16A34A" />}
            {side !== 'left' && <Rect x={side === 'right' ? 24 : 38} y="34" width="14" height="18" rx="3" fill="#F59E0B" />}
          </G>
        );
      case 'open_closed':
        return (
          <G>
            {side !== 'right' && <Path d={side === 'left' ? 'M14 20 H50 V48 H14 Z' : 'M10 22 H30 V44 H10 Z'} fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />}
            {side !== 'left' && <Rect x={side === 'right' ? 18 : 36} y="24" width="20" height="22" rx="4" fill="#334155" />}
          </G>
        );
      case 'full_empty':
      default:
        return (
          <G>
            {side !== 'right' && <Rect x={side === 'left' ? 20 : 12} y="18" width="18" height="32" rx="3" fill="#7C3AED" />}
            {side !== 'left' && <Rect x={side === 'right' ? 20 : 36} y="18" width="18" height="32" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />}
          </G>
        );
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      {renderPair()}
    </Svg>
  );
};

export const KidsStoryBannerSvg: React.FC<{ storyId: string }> = ({ storyId }) => {
  switch (storyId) {
    case 'story1':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#E0F2FE" />
          <Rect y="86" width="320" height="34" fill="#4ADE80" />
          <Circle cx="54" cy="30" r="16" fill="#FACC15" />
          <Polygon points="210,16 244,44 210,74 176,44" fill="#E11D48" stroke="#881337" strokeWidth="2.5" />
          <Path d="M210 74 Q225 90 198 104" fill="none" stroke="#881337" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'story2':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#DBEAFE" />
          <Ellipse cx="160" cy="84" rx="82" ry="18" fill="#16A34A" />
          <Circle cx="160" cy="64" r="18" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          <Circle cx="151" cy="51" r="6" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.5" />
          <Circle cx="169" cy="51" r="6" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.5" />
          <Circle cx="235" cy="40" r="8" fill="#FFFFFF" fillOpacity={0.7} />
        </Svg>
      );
    case 'story3':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#FEF3C7" />
          <Rect y="86" width="320" height="34" fill="#22C55E" />
          <Rect x="118" y="64" width="84" height="30" rx="6" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <Circle cx="145" cy="56" r="11" fill="#EF4444" />
          <Circle cx="174" cy="56" r="11" fill="#EF4444" />
        </Svg>
      );
    case 'story4':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#0EA5E9" />
          <Path d="M88 74 C88 40 184 40 190 74 L218 58 V84 L190 76 C178 96 88 96 88 74 Z" fill="#0369A1" stroke="#0C4A6E" strokeWidth="2" />
          <Path d="M138 42 Q128 20 116 26" fill="none" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M144 42 Q154 20 166 26" fill="none" stroke="#E0F2FE" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'story5':
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#1E1B4B" />
          <Circle cx="65" cy="34" r="14" fill="#FDE047" />
          <Circle cx="265" cy="30" r="4" fill="#FFFFFF" />
          <Circle cx="235" cy="80" r="3" fill="#FFFFFF" />
          <Path d="M160 22 C176 40 176 66 170 82 H150 C144 66 144 40 160 22 Z" fill="#F8FAFC" stroke="#EF4444" strokeWidth="2.5" />
          <Polygon points="152,82 168,82 160,104" fill="#F97316" />
        </Svg>
      );
    case 'story6':
    default:
      return (
        <Svg width="100%" height={120} viewBox="0 0 320 120">
          <Rect width="320" height="120" rx="14" fill="#FFEDD5" />
          <Circle cx="95" cy="70" r="16" fill="#F472B6" />
          <Circle cx="95" cy="70" r="6" fill="#FACC15" />
          <Circle cx="220" cy="68" r="18" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <Circle cx="220" cy="68" r="8" fill="#78350F" />
          <Ellipse cx="160" cy="40" rx="16" ry="11" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
        </Svg>
      );
  }
};
