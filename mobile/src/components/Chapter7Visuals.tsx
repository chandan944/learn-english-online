import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

export type AbilityId =
  | 'jump'
  | 'climb'
  | 'fly'
  | 'ride'
  | 'drive'
  | 'kick'
  | 'throw'
  | 'catch'
  | 'cook'
  | 'paint'
  | 'sing'
  | 'swim'
  | 'ski'
  | 'dance'
  | 'draw'
  | 'carry';

export type SubjectId =
  | 'art'
  | 'drama'
  | 'pe'
  | 'english'
  | 'music'
  | 'math'
  | 'science'
  | 'chemistry'
  | 'biology'
  | 'physics'
  | 'geography'
  | 'history';

/** 16 Ability Action Pictograms (Unit 43-46). */
export const AbilitySvg: React.FC<{ id: AbilityId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'jump':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Circle cx="32" cy="18" r="5" fill="#BE123C" />
          <Path d="M20 34l12-8 12 8M25 46l7-12 7 12" stroke="#BE123C" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'climb':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Polygon points="12,50 38,14 54,50" fill="#4D7C0F" />
          <Circle cx="28" cy="24" r="4" fill="#171714" />
        </Svg>
      );
    case 'fly':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M12 36l16-4 14-14 4 2-6 14 10 2v5l-12-1-8 10-4-1 5-9-19-2z" fill="#0369A1" />
        </Svg>
      );
    case 'ride':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Circle cx="20" cy="40" r="8" stroke="#047857" strokeWidth="3" />
          <Circle cx="44" cy="40" r="8" stroke="#047857" strokeWidth="3" />
          <Path d="M20 40l10-14h11l3 14" stroke="#047857" strokeWidth="2.8" />
        </Svg>
      );
    case 'drive':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="16" stroke="#1E293B" strokeWidth="4" />
          <Circle cx="32" cy="32" r="4" fill="#1E293B" />
          <Line x1="16" y1="32" x2="48" y2="32" stroke="#1E293B" strokeWidth="3" />
          <Line x1="32" y1="32" x2="32" y2="48" stroke="#1E293B" strokeWidth="3" />
        </Svg>
      );
    case 'kick':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Circle cx="42" cy="42" r="7" fill="#FFFFFF" stroke="#171714" strokeWidth="2" />
          <Path d="M20 20v18l13 4" stroke="#047857" strokeWidth="4.5" strokeLinecap="round" />
        </Svg>
      );
    case 'throw':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Circle cx="46" cy="20" r="6" fill="#EA580C" />
          <Path d="M18 44l10-16 10-4" stroke="#C2410C" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'catch':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="24" r="7" fill="#DC2626" />
          <Path d="M18 38c6 10 22 10 28 0" stroke="#D97706" strokeWidth="5" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'cook':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="18" y="30" width="28" height="16" rx="4" fill="#C2410C" />
          <Circle cx="32" cy="22" r="6" fill="#FDBA74" />
        </Svg>
      );
    case 'paint':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="34" rx="18" ry="13" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <Circle cx="25" cy="30" r="3" fill="#DC2626" />
          <Circle cx="37" cy="29" r="3" fill="#0284C7" />
        </Svg>
      );
    case 'sing':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="22" r="8" fill="#6D28D9" />
          <Rect x="29" y="30" width="6" height="20" rx="3" fill="#171714" />
        </Svg>
      );
    case 'swim':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M10 40q7-5 14 0t14 0 16 0" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <Circle cx="36" cy="24" r="5" fill="#0369A1" />
        </Svg>
      );
    case 'ski':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Line x1="16" y1="46" x2="48" y2="30" stroke="#0369A1" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="34" cy="20" r="5" fill="#BE123C" />
        </Svg>
      );
    case 'dance':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Circle cx="32" cy="17" r="5" fill="#BE123C" />
          <Path d="M22 28l10-3 12 6M26 48l6-14 8 14" stroke="#BE123C" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'draw':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="18" y1="46" x2="44" y2="20" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
          <Polygon points="14,50 22,48 16,42" fill="#171714" />
        </Svg>
      );
    case 'carry':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="18" y="24" width="28" height="22" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2" />
        </Svg>
      );
  }
};

/** 5-Step Skill Equalizer Bar (Unit 46). */
export const SkillBarSvg: React.FC<{ level: 1 | 2 | 3 | 4 | 5; label: string }> = ({
  level,
  label,
}) => (
  <Svg width="100%" height={78} viewBox="0 0 280 78">
    <Rect width="280" height="78" rx="14" fill="#FCEDF0" />
    {[1, 2, 3, 4, 5].map((i) => {
      const on = i <= level;
      return (
        <Rect
          key={i}
          x={26 + (i - 1) * 46}
          y={44 - i * 6}
          width="36"
          height={12 + i * 6}
          rx="4"
          fill={on ? '#BE123C' : '#F0BDC9'}
        />
      );
    })}
    <SvgText x="140" y="71" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#171714">
      {label}
    </SvgText>
  </Svg>
);

/** 12 Academic Subject SVGs (Unit 48.1). */
export const SubjectSvg: React.FC<{ id: SubjectId; size?: number }> = ({ id, size = 52 }) => {
  switch (id) {
    case 'art':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Ellipse cx="32" cy="34" rx="17" ry="13" fill="#FDE68A" />
          <Circle cx="26" cy="29" r="3" fill="#BE123C" />
          <Circle cx="37" cy="29" r="3" fill="#0369A1" />
        </Svg>
      );
    case 'drama':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="26" cy="32" r="10" fill="#6D28D9" />
          <Circle cx="38" cy="32" r="10" fill="#F59E0B" />
        </Svg>
      );
    case 'pe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Circle cx="32" cy="32" r="15" fill="#16A34A" />
          <Circle cx="32" cy="32" r="7" fill="#FFFFFF" />
        </Svg>
      );
    case 'english':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="16" y="18" width="32" height="28" rx="4" fill="#0F766E" />
          <SvgText x="32" y="38" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">ABC</SvgText>
        </Svg>
      );
    case 'music':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M26 42V20l16-4v22" stroke="#0369A1" strokeWidth="3.5" fill="none" />
          <Circle cx="22" cy="43" r="4.5" fill="#0369A1" />
          <Circle cx="39" cy="39" r="4.5" fill="#0369A1" />
        </Svg>
      );
    case 'math':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="16" y="16" width="32" height="32" rx="6" fill="#C2410C" />
          <SvgText x="32" y="39" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF">+/-</SvgText>
        </Svg>
      );
    case 'chemistry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Polygon points="28,16 36,16 46,48 18,48" fill="#10B981" stroke="#047857" strokeWidth="2" />
        </Svg>
      );
    case 'biology':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Circle cx="32" cy="32" r="14" fill="#4D7C0F" />
          <Circle cx="32" cy="32" r="6" fill="#ECFCCB" />
        </Svg>
      );
    case 'physics':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="15" stroke="#0284C7" strokeWidth="2.5" />
          <Circle cx="32" cy="32" r="4" fill="#0369A1" />
        </Svg>
      );
    case 'geography':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="32" cy="32" r="16" fill="#0EA5E9" />
          <Circle cx="28" cy="28" r="6" fill="#16A34A" />
          <Circle cx="38" cy="38" r="5" fill="#16A34A" />
        </Svg>
      );
    case 'history':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="18" y="18" width="28" height="30" rx="3" fill="#B45309" />
          <Line x1="24" y1="26" x2="40" y2="26" stroke="#FEF3C7" strokeWidth="2.5" />
          <Line x1="24" y1="34" x2="40" y2="34" stroke="#FEF3C7" strokeWidth="2.5" />
        </Svg>
      );
    case 'science':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="32" cy="32" r="15" stroke="#0F766E" strokeWidth="3" />
          <Circle cx="32" cy="32" r="5" fill="#0F766E" />
        </Svg>
      );
  }
};

/* Rich Scene Banners for Chapter 7 (Units 43–48) */
export const Unit43SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FCEDF0" />
    <Circle cx="94" cy="74" r="32" fill="#BE123C" />
    <Circle cx="192" cy="74" r="32" fill="#0F766E" />
    <Circle cx="290" cy="74" r="32" fill="#0369A1" />
    <Path d="M84 74l8 8 16-16" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" />
  </Svg>
);

export const Unit44SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E7F5EF" />
    <Rect x="44" y="38" width="136" height="72" rx="14" fill="#047857" />
    <SvgText x="112" y="81" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFFFFF">CAN</SvgText>
    <Rect x="204" y="38" width="136" height="72" rx="14" fill="#BE123C" />
    <SvgText x="272" y="81" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFFFFF">CAN'T</SvgText>
  </Svg>
);

export const Unit45SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E8F3FA" />
    <Rect x="46" y="42" width="134" height="64" rx="12" fill="#0369A1" />
    <SvgText x="113" y="81" textAnchor="middle" fontSize="20" fontWeight="800" fill="#FFFFFF">+ -LY</SvgText>
    <Rect x="204" y="42" width="134" height="64" rx="12" fill="#C2410C" />
    <SvgText x="271" y="81" textAnchor="middle" fontSize="18" fontWeight="800" fill="#FFFFFF">WELL</SvgText>
  </Svg>
);

export const Unit46SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FEF3C7" />
    {[1, 2, 3, 4, 5].map((i) => (
      <Rect key={i} x={52 + (i - 1) * 58} y={118 - i * 16} width="44" height={i * 16} rx="6" fill={i >= 4 ? '#047857' : '#D97706'} />
    ))}
  </Svg>
);

export const Unit47SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#F2EDFD" />
    <Ellipse cx="192" cy="70" rx="116" ry="42" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.5" />
    <SvgText x="192" y="76" textAnchor="middle" fontSize="19" fontWeight="800" fill="#6D28D9">I'D LIKE TO...</SvgText>
  </Svg>
);

export const Unit48SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E7F4F2" />
    <Polygon points="84,64 192,28 300,64 192,100" fill="#171714" />
    <Rect x="132" y="84" width="120" height="32" rx="6" fill="#0F766E" />
    <SvgText x="192" y="106" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">LEVEL 1 DONE</SvgText>
  </Svg>
);
