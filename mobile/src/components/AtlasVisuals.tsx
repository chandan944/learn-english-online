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

export type AtlasSvgId =
  | 'eye'
  | 'ear'
  | 'tooth'
  | 'hand'
  | 'heart_organ'
  | 'headache'
  | 'sun'
  | 'cloud'
  | 'rain'
  | 'snow'
  | 'storm'
  | 'wind'
  | 'rainbow'
  | 'tornado'
  | 'thermometer'
  | 'volcano'
  | 'lion'
  | 'elephant'
  | 'whale'
  | 'octopus'
  | 'owl'
  | 'butterfly'
  | 'turtle'
  | 'penguin'
  | 'bee'
  | 'rocket'
  | 'helicopter'
  | 'ship'
  | 'submarine'
  | 'planet'
  | 'compass'
  | 'laptop'
  | 'robot'
  | 'microscope'
  | 'lightbulb'
  | 'camera_pro';

/** 36 Flat-Vector Atlas SVGs for Body/Health, Weather/Earth, Animals, Space/Transport & Tech. */
export const AtlasSvg: React.FC<{ id: AtlasSvgId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'eye':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M12 32c6-11 34-11 40 0-6 11-34 11-40 0z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.4" />
          <Circle cx="32" cy="32" r="8" fill="#0F766E" />
          <Circle cx="34" cy="30" r="2.5" fill="#FFFFFF" />
        </Svg>
      );
    case 'ear':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M24 22c0-7 16-7 16 4 0 8-6 11-6 18 0 4-6 5-9 2" stroke="#C2410C" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <Path d="M29 27c3-2 6 0 6 4 0 4-4 6-4 10" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'tooth':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M21 18c-3 0-5 4-4 10l4 20c1 2 4 2 5-1l4-10h4l4 10c1 3 4 3 5 1l4-20c1-6-1-10-4-10-5 0-8 2-11 2s-6-2-11-2z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
        </Svg>
      );
    case 'hand':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Rect x="22" y="26" width="20" height="22" rx="6" fill="#047857" />
          <Line x1="25" y1="15" x2="25" y2="27" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
          <Line x1="31" y1="13" x2="31" y2="27" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
          <Line x1="37" y1="15" x2="37" y2="27" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
          <Line x1="43" y1="22" x2="46" y2="33" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'heart_organ':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M32 49 C18 39 14 29 20 22 C25 17 31 20 32 25 C33 20 39 17 44 22 C50 29 46 39 32 49z" fill="#BE123C" />
        </Svg>
      );
    case 'headache':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="30" cy="30" r="12" fill="#6D28D9" />
          <Path d="M22 49c0-6 16-6 16 0" fill="#6D28D9" />
          <Polygon points="44,14 48,22 42,22 46,30 39,20 44,20" fill="#F59E0B" />
        </Svg>
      );
    case 'sun':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Circle cx="32" cy="32" r="12" fill="#F59E0B" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <Line
              key={a}
              x1="32"
              y1="11"
              x2="32"
              y2="16"
              stroke="#EA580C"
              strokeWidth="2.8"
              strokeLinecap="round"
              transform={`rotate(${a} 32 32)`}
            />
          ))}
        </Svg>
      );
    case 'cloud':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M18 42h28a8 8 0 0 0 1-16 12 12 0 0 0-23-2 9 9 0 0 0-6 18z" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
        </Svg>
      );
    case 'rain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M18 36h28a7 7 0 0 0 1-14 11 11 0 0 0-22-2 8 8 0 0 0-7 16z" fill="#64748B" />
          <Line x1="23" y1="41" x2="20" y2="50" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <Line x1="33" y1="41" x2="30" y2="50" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <Line x1="43" y1="41" x2="40" y2="50" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'snow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M18 35h28a7 7 0 0 0 1-14 11 11 0 0 0-22-2 8 8 0 0 0-7 16z" fill="#94A3B8" />
          <Circle cx="23" cy="45" r="2.6" fill="#0284C7" />
          <Circle cx="32" cy="48" r="2.6" fill="#0284C7" />
          <Circle cx="41" cy="44" r="2.6" fill="#0284C7" />
        </Svg>
      );
    case 'storm':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M18 35h28a7 7 0 0 0 1-14 11 11 0 0 0-22-2 8 8 0 0 0-7 16z" fill="#475569" />
          <Polygon points="34,34 25,45 31,45 27,54 39,42 33,42" fill="#F59E0B" />
        </Svg>
      );
    case 'wind':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M12 26h28a5 5 0 1 0-5-5" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" fill="none" />
          <Path d="M12 36h36a5 5 0 1 1-5 5" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'rainbow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M12 46a20 20 0 0 1 40 0" stroke="#DC2626" strokeWidth="4" fill="none" />
          <Path d="M17 46a15 15 0 0 1 30 0" stroke="#FACC15" strokeWidth="4" fill="none" />
          <Path d="M22 46a10 10 0 0 1 20 0" stroke="#0284C7" strokeWidth="4" fill="none" />
        </Svg>
      );
    case 'tornado':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Line x1="16" y1="18" x2="48" y2="18" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <Line x1="20" y1="27" x2="44" y2="27" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <Line x1="24" y1="36" x2="40" y2="36" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="29" y1="45" x2="36" y2="45" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'thermometer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="27" y="12" width="10" height="30" rx="5" fill="#FFFFFF" stroke="#535048" strokeWidth="2" />
          <Circle cx="32" cy="43" r="8" fill="#DC2626" />
          <Rect x="30" y="22" width="4" height="19" fill="#DC2626" />
        </Svg>
      );
    case 'volcano':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Polygon points="10,50 26,24 38,24 54,50" fill="#78350F" />
          <Polygon points="26,24 32,14 38,24" fill="#EA580C" />
        </Svg>
      );
    case 'lion':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="32" r="18" fill="#D97706" />
          <Circle cx="32" cy="32" r="12" fill="#FDE68A" />
          <Circle cx="28" cy="30" r="2" fill="#171714" />
          <Circle cx="36" cy="30" r="2" fill="#171714" />
          <Polygon points="30,35 34,35 32,38" fill="#78350F" />
        </Svg>
      );
    case 'elephant':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Circle cx="20" cy="30" r="8" fill="#94A3B8" />
          <Circle cx="44" cy="30" r="8" fill="#94A3B8" />
          <Circle cx="32" cy="31" r="12" fill="#64748B" />
          <Path d="M32 34v13c0 3 5 3 5 0" stroke="#64748B" strokeWidth="5" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'whale':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M12 36c0-10 10-14 22-14 10 0 16 6 16 14v5H12z" fill="#0284C7" />
          <Polygon points="48,38 56,30 56,42" fill="#0369A1" />
          <Circle cx="21" cy="33" r="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'octopus':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="26" r="12" fill="#7C3AED" />
          <Path d="M20 36v12M28 38v11M36 38v11M44 36v12" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'owl':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="35" rx="14" ry="16" fill="#92400E" />
          <Circle cx="27" cy="28" r="5" fill="#FFFFFF" />
          <Circle cx="37" cy="28" r="5" fill="#FFFFFF" />
          <Circle cx="27" cy="28" r="2" fill="#171714" />
          <Circle cx="37" cy="28" r="2" fill="#171714" />
        </Svg>
      );
    case 'butterfly':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Ellipse cx="22" cy="28" rx="9" ry="11" fill="#EC4899" />
          <Ellipse cx="42" cy="28" rx="9" ry="11" fill="#EC4899" />
          <Ellipse cx="23" cy="40" rx="6" ry="7" fill="#F59E0B" />
          <Ellipse cx="41" cy="40" rx="6" ry="7" fill="#F59E0B" />
          <Rect x="30" y="20" width="4" height="26" rx="2" fill="#171714" />
        </Svg>
      );
    case 'turtle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Path d="M16 38a16 14 0 0 1 32 0z" fill="#047857" />
          <Circle cx="50" cy="34" r="5" fill="#16A34A" />
          <Rect x="18" y="38" width="28" height="5" rx="2" fill="#D97706" />
        </Svg>
      );
    case 'penguin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Ellipse cx="32" cy="34" rx="13" ry="17" fill="#1E293B" />
          <Ellipse cx="32" cy="37" rx="8" ry="12" fill="#FFFFFF" />
          <Polygon points="29,25 35,25 32,29" fill="#F59E0B" />
        </Svg>
      );
    case 'bee':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Ellipse cx="26" cy="22" rx="7" ry="5" fill="#BAE6FD" />
          <Ellipse cx="38" cy="22" rx="7" ry="5" fill="#BAE6FD" />
          <Ellipse cx="32" cy="36" rx="13" ry="9" fill="#FACC15" />
          <Line x1="28" y1="28" x2="28" y2="44" stroke="#171714" strokeWidth="3.5" />
          <Line x1="36" y1="28" x2="36" y2="44" stroke="#171714" strokeWidth="3.5" />
        </Svg>
      );
    case 'rocket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Path d="M32 11c7 8 9 18 8 30H24c-1-12 1-22 8-30z" fill="#FFFFFF" />
          <Circle cx="32" cy="27" r="4.5" fill="#0284C7" />
          <Polygon points="24,35 16,44 24,42" fill="#DC2626" />
          <Polygon points="40,35 48,44 40,42" fill="#DC2626" />
          <Polygon points="28,42 36,42 32,53" fill="#F59E0B" />
        </Svg>
      );
    case 'helicopter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Line x1="16" y1="18" x2="48" y2="18" stroke="#171714" strokeWidth="3.5" strokeLinecap="round" />
          <Ellipse cx="32" cy="33" rx="14" ry="9" fill="#0369A1" />
          <Line x1="44" y1="33" x2="54" y2="33" stroke="#0369A1" strokeWidth="3" />
          <Line x1="22" y1="45" x2="42" y2="45" stroke="#171714" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'ship':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="22" y="20" width="20" height="14" rx="2" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Polygon points="12,34 52,34 45,48 19,48" fill="#0F766E" />
        </Svg>
      );
    case 'submarine':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Ellipse cx="32" cy="37" rx="19" ry="9" fill="#EAB308" />
          <Rect x="27" y="22" width="10" height="9" rx="2" fill="#CA8A04" />
          <Circle cx="24" cy="37" r="3" fill="#0284C7" />
          <Circle cx="34" cy="37" r="3" fill="#0284C7" />
        </Svg>
      );
    case 'planet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Circle cx="32" cy="32" r="13" fill="#F59E0B" />
          <Ellipse cx="32" cy="32" rx="24" ry="6" transform="rotate(-18 32 32)" stroke="#38BDF8" strokeWidth="3" />
        </Svg>
      );
    case 'compass':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="32" cy="32" r="17" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <Polygon points="32,18 36,32 32,32 28,32" fill="#DC2626" />
          <Polygon points="32,46 36,32 32,32 28,32" fill="#1E293B" />
        </Svg>
      );
    case 'laptop':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="18" width="32" height="22" rx="3" fill="#1E293B" />
          <Rect x="19" y="21" width="26" height="16" rx="1.5" fill="#38BDF8" />
          <Rect x="11" y="42" width="42" height="5" rx="2" fill="#64748B" />
        </Svg>
      );
    case 'robot':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="18" y="22" width="28" height="24" rx="6" fill="#6D28D9" />
          <Circle cx="26" cy="32" r="3" fill="#FDE047" />
          <Circle cx="38" cy="32" r="3" fill="#FDE047" />
          <Line x1="32" y1="14" x2="32" y2="22" stroke="#171714" strokeWidth="2.5" />
        </Svg>
      );
    case 'microscope':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Line x1="25" y1="16" x2="34" y2="32" stroke="#047857" strokeWidth="6" strokeLinecap="round" />
          <Path d="M36 22c6 4 7 18-3 24" stroke="#334155" strokeWidth="3.5" fill="none" />
          <Rect x="18" y="46" width="28" height="5" rx="2" fill="#171714" />
        </Svg>
      );
    case 'lightbulb':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Circle cx="32" cy="27" r="12" fill="#FACC15" />
          <Rect x="26" y="38" width="12" height="9" rx="3" fill="#64748B" />
        </Svg>
      );
    case 'camera_pro':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="14" y="21" width="36" height="25" rx="5" fill="#171714" />
          <Circle cx="32" cy="34" r="9" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
  }
};
