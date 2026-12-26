import React from 'react';
import Svg, { Circle, Path, Polygon, Rect } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export const BrandMark: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <Rect width="32" height="32" rx="9" fill="#171714" />
    <Path
      d="M9 11.5C9 10.119 10.119 9 11.5 9H18.5C19.881 9 21 10.119 21 11.5V15.5C21 16.881 19.881 18 18.5 18H13.5L9.5 21.5V18V11.5Z"
      fill="#FAF9F6"
    />
    <Rect x="17" y="15" width="6" height="6" rx="2.2" fill="#0F766E" stroke="#171714" strokeWidth="1.5" />
    <Circle cx="13" cy="13.5" r="1.2" fill="#171714" />
    <Circle cx="16.6" cy="13.5" r="1.2" fill="#171714" />
  </Svg>
);

export const IconRoute: React.FC<IconProps> = ({ size = 20, color = '#171714', strokeWidth = 1.8 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx="6" cy="18" r="2.5" />
    <Circle cx="18" cy="6" r="2.5" />
    <Path d="M8.5 18H12a3.5 3.5 0 0 0 3.5-3.5V9.5A3.5 3.5 0 0 1 19 6h-1" />
  </Svg>
);

export const IconPuzzle: React.FC<IconProps> = ({ size = 20, color = '#171714', strokeWidth = 1.8 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M10 4a2 2 0 1 1 4 0v1.5h4.5A1.5 1.5 0 0 1 20 7v4h-1.5a2 2 0 1 0 0 4H20v4a1.5 1.5 0 0 1-1.5 1.5H14V19a2 2 0 1 0-4 0v1.5H5.5A1.5 1.5 0 0 1 4 19v-4.5h1.5a2 2 0 1 0 0-4H4V7a1.5 1.5 0 0 1 1.5-1.5H10V4z" />
  </Svg>
);

export const IconUsers: React.FC<IconProps> = ({ size = 20, color = '#171714', strokeWidth = 1.8 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx="9.5" cy="8.5" r="3.25" />
    <Path d="M3.5 19.5c0-3.1 2.6-5.2 6-5.2s6 2.1 6 5.2" />
    <Circle cx="17" cy="9.5" r="2.5" />
    <Path d="M17 14.5c2.2 0 3.8 1.4 3.8 3.8" />
  </Svg>
);

export const IconMessage: React.FC<IconProps> = ({ size = 20, color = '#171714', strokeWidth = 1.8 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5v-7z" />
  </Svg>
);

export const IconBook: React.FC<IconProps> = ({ size = 20, color = '#171714', strokeWidth = 1.8 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16H7a2.5 2.5 0 0 0-2.5 2.5v-16z" />
    <Path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5" />
    <Path d="M9 7.5h6.5M9 11h4.5" />
  </Svg>
);

export const IconSearch: React.FC<IconProps> = ({ size = 18, color = '#171714', strokeWidth = 1.8 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx="11" cy="11" r="6.5" />
    <Path d="m16 16 4.2 4.2" />
  </Svg>
);

export const IconClose: React.FC<IconProps> = ({ size = 18, color = '#171714', strokeWidth = 1.9 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
    <Path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);

export const IconCheck: React.FC<IconProps> = ({ size = 14, color = '#0F766E', strokeWidth = 2.4 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);

export const IconDoubleCheck: React.FC<IconProps> = ({ size = 14, color = '#0F766E', strokeWidth = 2.2 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="m2.5 13 4 4L15 8.5" />
    <Path d="m9.5 15 2 2L21 7.5" />
  </Svg>
);

export const IconClock: React.FC<IconProps> = ({ size = 12, color = '#0F766E', strokeWidth = 2.1 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx="12" cy="12" r="8.5" />
    <Path d="M12 7.5v4.8l3 1.8" />
  </Svg>
);

export const IconChevronRight: React.FC<IconProps> = ({ size = 16, color = '#989388', strokeWidth = 2 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="m9 6 6 6-6 6" />
  </Svg>
);

export const IconArrowLeft: React.FC<IconProps> = ({ size = 18, color = '#171714', strokeWidth = 2 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M19 12H5M10.5 6.5 5 12l5.5 5.5" />
  </Svg>
);

export const IconPlay: React.FC<IconProps> = ({ size = 14, color = '#FAF9F6' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Polygon points="7,5 19,12 7,19" />
  </Svg>
);

export const IconVolume: React.FC<IconProps> = ({ size = 16, color = '#0F766E', strokeWidth = 1.85 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M4.5 9.5H8l4.5-4v13L8 14.5H4.5z" />
    <Path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
  </Svg>
);

export const IconSend: React.FC<IconProps> = ({ size = 17, color = '#FAF9F6', strokeWidth = 1.9 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="m21 3-9.5 18-2.8-7.7L1 10.5 21 3z" />
    <Path d="M21 3 8.7 13.3" />
  </Svg>
);

export const IconPlus: React.FC<IconProps> = ({ size = 14, color = '#FAF9F6', strokeWidth = 2.2 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
    <Path d="M12 5v14M5 12h14" />
  </Svg>
);

export const IconGrid: React.FC<IconProps> = ({ size = 15, color = '#171714', strokeWidth = 1.8 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth}>
    <Rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <Rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <Rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <Rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </Svg>
);

export const IconList: React.FC<IconProps> = ({ size = 15, color = '#171714', strokeWidth = 1.8 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
    <Circle cx="6.5" cy="6.5" r="2" />
    <Circle cx="6.5" cy="17.5" r="2" />
    <Path d="M6.5 8.5v7M11.5 6.5H20M11.5 12H18M11.5 17.5H20" />
  </Svg>
);

export const ProgressRing: React.FC<{ progress: number; size?: number; color?: string }> = ({
  progress,
  size = 18,
  color = '#0F766E',
}) => {
  const stroke = 2.4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.max(0, Math.min(1, progress)));
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle cx={size / 2} cy={size / 2} r={r} stroke="#DDD8CE" strokeWidth={stroke} fill="none" />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${c} ${c}`}
        strokeDashoffset={offset}
        fill="none"
        rotation={-90}
        origin={`${size / 2}, ${size / 2}`}
      />
    </Svg>
  );
};

export const IconCloud: React.FC<IconProps> = ({ size = 15, color = '#0F766E', strokeWidth = 1.9 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M17.5 19H9a5 5 0 1 1 .8-9.9A6 6 0 0 1 21 12a4 4 0 0 1-3.5 7z" />
  </Svg>
);

export const IconRefresh: React.FC<IconProps> = ({ size = 14, color = '#0F766E', strokeWidth = 2 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M20 11a8 8 0 0 0-14.6-4.4M4 4v4h4" />
    <Path d="M4 13a8 8 0 0 0 14.6 4.4M20 20v-4h-4" />
  </Svg>
);

export const IconCards: React.FC<IconProps> = ({ size = 20, color = '#171714', strokeWidth = 1.8 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Rect x="4" y="6" width="13" height="14" rx="2.2" />
    <Path d="M9 4h9.5A1.5 1.5 0 0 1 20 5.5V16" />
    <Path d="M7.5 11h6M7.5 14.5h4" />
  </Svg>
);

export const IconKids: React.FC<IconProps> = ({ size = 20, color = '#0F291E', strokeWidth = 1.8 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Polygon points="12,3 14.9,8.7 21.2,9.6 16.6,14 17.7,20.3 12,17.3 6.3,20.3 7.4,14 2.8,9.6 9.1,8.7" />
    <Circle cx="10" cy="11.5" r="0.8" fill={color} />
    <Circle cx="14" cy="11.5" r="0.8" fill={color} />
    <Path d="M10.2 14.2c1.1.9 2.5.9 3.6 0" />
  </Svg>
);

export const IconHome: React.FC<IconProps> = ({ size = 20, color = '#0F291E', strokeWidth = 1.9 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M3.5 10.5 12 3.5l8.5 7v8.5a1.5 1.5 0 0 1-1.5 1.5h-4.5v-5.5h-5V20.5H5A1.5 1.5 0 0 1 3.5 19v-8.5z" />
  </Svg>
);

export const IconGridApps: React.FC<IconProps> = ({ size = 19, color = '#0F291E', strokeWidth = 1.85 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth}>
    <Circle cx="7.5" cy="7.5" r="2.75" />
    <Circle cx="16.5" cy="7.5" r="2.75" />
    <Circle cx="7.5" cy="16.5" r="2.75" />
    <Circle cx="16.5" cy="16.5" r="2.75" />
  </Svg>
);

export const IconBell: React.FC<IconProps> = ({ size = 19, color = '#0F291E', strokeWidth = 1.85 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M18 10a6 6 0 1 0-12 0c0 4.5-2 6-2 6h16s-2-1.5-2-6z" />
    <Path d="M10.3 19.5a2 2 0 0 0 3.4 0" />
  </Svg>
);

export const IconFlame: React.FC<IconProps> = ({ size = 18, color = '#F97316' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12.5 2.5c.8 3.2-1.2 5-2.6 6.8C8.4 11.2 8 12.6 8 14a4.5 4.5 0 0 0 9 0c0-3.2-2.2-6.1-4.5-11.5z"
      fill={color}
    />
    <Path
      d="M12.2 12c.4 1.6-.6 2.5-1.2 3.3a2.2 2.2 0 0 0 4.2.2c0-1.6-1.2-2.8-3-3.5z"
      fill="#FDE047"
    />
  </Svg>
);

export const IconGem: React.FC<IconProps> = ({ size = 17, color = '#F59E0B' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Polygon points="6.5,4.5 17.5,4.5 21,9.5 12,20.5 3,9.5" fill={color} stroke="#B45309" strokeWidth="1.2" />
    <Polygon points="8.5,5.5 15.5,5.5 18,9.5 12,17.5 6,9.5" fill="#FDE68A" opacity={0.48} />
  </Svg>
);

export const IconTarget: React.FC<IconProps> = ({ size = 22 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9.5" fill="#FED7AA" stroke="#F97316" strokeWidth="1.5" />
    <Circle cx="12" cy="12" r="5.5" fill="#FFFFFF" stroke="#F97316" strokeWidth="1.5" />
    <Circle cx="12" cy="12" r="2.2" fill="#EA580C" />
  </Svg>
);

export const IconMedal: React.FC<IconProps> = ({ size = 22 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M8.5 3h7l-1.5 6h-4L8.5 3z" fill="#3B82F6" />
    <Circle cx="12" cy="14" r="6" fill="#FBBF24" stroke="#D97706" strokeWidth="1.4" />
    <Polygon points="12,10.5 13,12.7 15.4,13 13.7,14.6 14.1,17 12,15.8 9.9,17 10.3,14.6 8.6,13 11,12.7" fill="#FEF3C7" />
  </Svg>
);

export const IconHeadphones: React.FC<IconProps> = ({ size = 20, color = '#FFFFFF', strokeWidth = 2 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
    <Rect x="3.5" y="13" width="3.5" height="6" rx="1.5" />
    <Rect x="17" y="13" width="3.5" height="6" rx="1.5" />
  </Svg>
);

export const IconSwapSpeak: React.FC<IconProps> = ({ size = 20, color = '#FFFFFF', strokeWidth = 2 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="m7 7 10 0m-3-3 3 3-3 3" />
    <Path d="m17 17-10 0m3 3-3-3 3-3" />
  </Svg>
);

export const IconLock: React.FC<IconProps> = ({ size = 19, color = '#8FA99C', strokeWidth = 2 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Rect x="5.5" y="11" width="13" height="9" rx="2.5" />
    <Path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
  </Svg>
);

export const IconChevronDown: React.FC<IconProps> = ({ size = 15, color = '#FFFFFF', strokeWidth = 2.2 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Path d="m6 9 6 6 6-6" />
  </Svg>
);

export const IconSyllabus: React.FC<IconProps> = ({ size = 18, color = '#FFFFFF', strokeWidth = 1.9 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <Rect x="5" y="4" width="14" height="16" rx="2" />
    <Path d="M8.5 9h7M8.5 13h7M8.5 17h4.5" />
  </Svg>
);
