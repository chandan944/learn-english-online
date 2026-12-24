import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

export type SportId =
  | 'swimming'
  | 'sailing'
  | 'skateboarding'
  | 'running'
  | 'skiing'
  | 'snowboarding'
  | 'surfing'
  | 'tennis'
  | 'golf'
  | 'baseball'
  | 'basketball'
  | 'soccer'
  | 'football'
  | 'rugby'
  | 'volleyball'
  | 'cycling'
  | 'hockey'
  | 'riding'
  | 'badminton'
  | 'roller_skating';

export type VenueId =
  | 'stadium'
  | 'field'
  | 'court'
  | 'golf_course'
  | 'track'
  | 'pool'
  | 'racket'
  | 'surfboard';

export type HobbyId =
  | 'puzzles'
  | 'chess'
  | 'gaming'
  | 'read'
  | 'paint'
  | 'photo'
  | 'piano'
  | 'hike'
  | 'cook'
  | 'bake'
  | 'sew'
  | 'knit'
  | 'yoga'
  | 'music'
  | 'camping'
  | 'travel';

export type InstrumentId =
  | 'guitar'
  | 'electric_guitar'
  | 'piano'
  | 'violin'
  | 'saxophone'
  | 'harmonica'
  | 'trumpet'
  | 'drum'
  | 'flute'
  | 'microphone';

/** 20 Sports Pictograms from Unit 36.1. */
export const SportSvg: React.FC<{ id: SportId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'swimming':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M10 42q7-5 14 0t14 0 16 0" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <Circle cx="36" cy="24" r="5" fill="#0369A1" />
          <Path d="M18 33l14-4 10 8" stroke="#0369A1" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'sailing':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Polygon points="32,12 49,38 32,38" fill="#0369A1" />
          <Polygon points="30,17 18,38 30,38" fill="#38BDF8" />
          <Polygon points="14,42 50,42 44,50 20,50" fill="#0F766E" />
        </Svg>
      );
    case 'skateboarding':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="34" width="40" height="6" rx="3" fill="#C2410C" />
          <Circle cx="20" cy="44" r="4" fill="#171714" />
          <Circle cx="44" cy="44" r="4" fill="#171714" />
          <Circle cx="32" cy="20" r="5" fill="#0369A1" />
        </Svg>
      );
    case 'running':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Circle cx="36" cy="17" r="5" fill="#4D7C0F" />
          <Path d="M22 30l11-4 4 11 10 9M33 26l-8 14-9 3" stroke="#15803D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'skiing':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Polygon points="12,50 52,32 54,50" fill="#BAE6FD" />
          <Line x1="16" y1="44" x2="48" y2="30" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
          <Circle cx="34" cy="18" r="5" fill="#BE123C" />
        </Svg>
      );
    case 'snowboarding':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="13" y="39" width="38" height="8" rx="4" transform="rotate(-14 32 43)" fill="#6D28D9" />
          <Circle cx="32" cy="20" r="5" fill="#C2410C" />
        </Svg>
      );
    case 'surfing':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M10 46c12-16 32-16 44 0z" fill="#0EA5E9" />
          <Ellipse cx="32" cy="33" rx="17" ry="4" fill="#F59E0B" />
        </Svg>
      );
    case 'tennis':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Circle cx="34" cy="26" r="12" stroke="#047857" strokeWidth="3" fill="#FFFFFF" />
          <Line x1="25" y1="35" x2="15" y2="49" stroke="#171714" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="46" cy="44" r="6" fill="#A3E635" stroke="#4D7C0F" strokeWidth="1.5" />
        </Svg>
      );
    case 'golf':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Ellipse cx="34" cy="48" rx="18" ry="5" fill="#16A34A" />
          <Line x1="34" y1="14" x2="34" y2="46" stroke="#171714" strokeWidth="2.5" />
          <Polygon points="34,14 49,20 34,26" fill="#DC2626" />
          <Circle cx="24" cy="45" r="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        </Svg>
      );
    case 'baseball':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Circle cx="36" cy="30" r="13" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <Path d="M29 20c4 6 4 14 0 20M43 20c-4 6-4 14 0 20" stroke="#DC2626" strokeWidth="2" fill="none" />
          <Line x1="14" y1="48" x2="30" y2="34" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
        </Svg>
      );
    case 'basketball':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Circle cx="32" cy="32" r="17" fill="#EA580C" />
          <Line x1="15" y1="32" x2="49" y2="32" stroke="#171714" strokeWidth="2" />
          <Line x1="32" y1="15" x2="32" y2="49" stroke="#171714" strokeWidth="2" />
          <Path d="M21 19c6 8 6 18 0 26M43 19c-6 8-6 18 0 26" stroke="#171714" strokeWidth="1.8" fill="none" />
        </Svg>
      );
    case 'soccer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Circle cx="32" cy="32" r="17" fill="#FFFFFF" stroke="#171714" strokeWidth="2" />
          <Polygon points="32,23 39,28 36,36 28,36 25,28" fill="#171714" />
          <Circle cx="32" cy="17" r="2.5" fill="#171714" />
          <Circle cx="18" cy="32" r="2.5" fill="#171714" />
          <Circle cx="46" cy="32" r="2.5" fill="#171714" />
        </Svg>
      );
    case 'football':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="32" rx="19" ry="11" fill="#78350F" />
          <Line x1="22" y1="32" x2="42" y2="32" stroke="#FFFFFF" strokeWidth="2.5" />
          <Line x1="27" y1="28" x2="27" y2="36" stroke="#FFFFFF" strokeWidth="2" />
          <Line x1="32" y1="28" x2="32" y2="36" stroke="#FFFFFF" strokeWidth="2" />
          <Line x1="37" y1="28" x2="37" y2="36" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'rugby':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Ellipse cx="32" cy="32" rx="18" ry="12" transform="rotate(-24 32 32)" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
          <Line x1="24" y1="35" x2="40" y2="29" stroke="#047857" strokeWidth="2" />
        </Svg>
      );
    case 'volleyball':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="17" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Path d="M18 24c10 4 18 4 28 0M24 47c4-11 4-20 0-31M41 47c-4-11-4-20 0-31" stroke="#F59E0B" strokeWidth="2.2" fill="none" />
        </Svg>
      );
    case 'cycling':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="20" cy="40" r="9" stroke="#0369A1" strokeWidth="3" />
          <Circle cx="44" cy="40" r="9" stroke="#0369A1" strokeWidth="3" />
          <Path d="M20 40l10-14h11l3 14M30 26l4 14" stroke="#C2410C" strokeWidth="2.8" strokeLinejoin="round" />
        </Svg>
      );
    case 'hockey':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M40 14L26 44c-2 4-7 4-10 2" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <Ellipse cx="43" cy="46" rx="7" ry="4" fill="#171714" />
        </Svg>
      );
    case 'riding':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M18 46V32c0-6 6-10 14-10l10-8 4 8-5 8v16h-6V37H25v9z" fill="#78350F" />
        </Svg>
      );
    case 'badminton':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Polygon points="24,18 40,18 35,34 29,34" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2" />
          <Circle cx="32" cy="39" r="5" fill="#6D28D9" />
        </Svg>
      );
    case 'roller_skating':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M20 18h12v14l12 4v6H20z" fill="#BE123C" />
          <Circle cx="24" cy="47" r="4" fill="#171714" />
          <Circle cx="40" cy="47" r="4" fill="#171714" />
        </Svg>
      );
  }
};

/** 8 Sport Venues & Equipment SVGs (Unit 36.2-36.3). */
export const VenueSvg: React.FC<{ id: VenueId; size?: number }> = ({ id, size = 56 }) => {
  switch (id) {
    case 'stadium':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Ellipse cx="32" cy="34" rx="22" ry="13" fill="#475569" />
          <Ellipse cx="32" cy="33" rx="14" ry="7" fill="#16A34A" />
        </Svg>
      );
    case 'field':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="12" y="18" width="40" height="28" rx="3" fill="#16A34A" />
          <Line x1="32" y1="18" x2="32" y2="46" stroke="#FFFFFF" strokeWidth="1.5" />
          <Circle cx="32" cy="32" r="5" stroke="#FFFFFF" strokeWidth="1.5" />
        </Svg>
      );
    case 'court':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Rect x="12" y="16" width="40" height="32" rx="3" fill="#0F766E" />
          <Line x1="12" y1="32" x2="52" y2="32" stroke="#FFFFFF" strokeWidth="2" />
          <Rect x="18" y="21" width="28" height="22" stroke="#FFFFFF" strokeWidth="1.3" />
        </Svg>
      );
    case 'golf_course':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Path d="M10 46c10-16 34-16 44 0z" fill="#4D7C0F" />
          <Line x1="36" y1="14" x2="36" y2="38" stroke="#171714" strokeWidth="2" />
          <Polygon points="36,14 48,19 36,24" fill="#DC2626" />
        </Svg>
      );
    case 'track':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Ellipse cx="32" cy="32" rx="22" ry="13" stroke="#C2410C" strokeWidth="7" />
          <Ellipse cx="32" cy="32" rx="13" ry="6" fill="#16A34A" />
        </Svg>
      );
    case 'pool':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="12" y="18" width="40" height="28" rx="4" fill="#0EA5E9" />
          <Line x1="12" y1="27" x2="52" y2="27" stroke="#BAE6FD" strokeWidth="1.5" strokeDasharray="3 3" />
          <Line x1="12" y1="36" x2="52" y2="36" stroke="#BAE6FD" strokeWidth="1.5" strokeDasharray="3 3" />
        </Svg>
      );
    case 'racket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Ellipse cx="36" cy="24" rx="11" ry="13" stroke="#0369A1" strokeWidth="3" fill="#FFFFFF" />
          <Line x1="27" y1="35" x2="16" y2="49" stroke="#171714" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'surfboard':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M32 10c8 10 8 34 0 44c-8-10-8-34 0-44z" fill="#0F766E" />
          <Line x1="32" y1="12" x2="32" y2="52" stroke="#FDE047" strokeWidth="3" />
        </Svg>
      );
  }
};

/** 16 Hobby & Pastime Pictograms (Unit 38.1). */
export const HobbySvg: React.FC<{ id: HobbyId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'puzzles':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="18" y="20" width="26" height="26" rx="4" fill="#6D28D9" />
          <Circle cx="31" cy="18" r="5" fill="#6D28D9" />
          <Circle cx="46" cy="33" r="5" fill="#6D28D9" />
        </Svg>
      );
    case 'chess':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Polygon points="22,48 42,48 36,24 28,24" fill="#171714" />
          <Circle cx="32" cy="18" r="6" fill="#171714" />
        </Svg>
      );
    case 'gaming':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="14" y="24" width="36" height="18" rx="9" fill="#1E293B" />
          <Circle cx="40" cy="33" r="2.5" fill="#22C55E" />
          <Circle cx="44" cy="29" r="2.5" fill="#EF4444" />
        </Svg>
      );
    case 'read':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M12 20c8 0 16 2 20 5v25c-4-3-12-5-20-5z" fill="#0F766E" />
          <Path d="M52 20c-8 0-16 2-20 5v25c4-3 12-5 20-5z" fill="#14B8A6" />
        </Svg>
      );
    case 'paint':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="33" rx="19" ry="15" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <Circle cx="24" cy="27" r="3.5" fill="#DC2626" />
          <Circle cx="35" cy="24" r="3.5" fill="#0284C7" />
          <Circle cx="42" cy="32" r="3.5" fill="#16A34A" />
        </Svg>
      );
    case 'photo':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="14" y="22" width="36" height="24" rx="5" fill="#334155" />
          <Circle cx="32" cy="34" r="8" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'piano':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="14" y="20" width="36" height="24" rx="3" fill="#FFFFFF" stroke="#171714" strokeWidth="2" />
          <Rect x="21" y="20" width="5" height="14" fill="#171714" />
          <Rect x="30" y="20" width="5" height="14" fill="#171714" />
          <Rect x="39" y="20" width="5" height="14" fill="#171714" />
        </Svg>
      );
    case 'hike':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Polygon points="10,48 28,20 46,48" fill="#4D7C0F" />
          <Polygon points="28,48 42,24 54,48" fill="#15803D" />
        </Svg>
      );
    case 'cook':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="18" y="30" width="28" height="16" rx="4" fill="#C2410C" />
          <Line x1="12" y1="33" x2="18" y2="33" stroke="#171714" strokeWidth="3" strokeLinecap="round" />
          <Line x1="46" y1="33" x2="52" y2="33" stroke="#171714" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'bake':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Polygon points="20,34 44,34 40,49 24,49" fill="#92400E" />
          <Circle cx="32" cy="27" r="11" fill="#F472B6" />
        </Svg>
      );
    case 'sew':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="22" y="18" width="20" height="28" rx="3" fill="#0F766E" />
          <Rect x="18" y="15" width="28" height="5" rx="2" fill="#92400E" />
          <Rect x="18" y="44" width="28" height="5" rx="2" fill="#92400E" />
        </Svg>
      );
    case 'knit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Circle cx="32" cy="34" r="13" fill="#BE123C" />
          <Line x1="18" y1="16" x2="46" y2="48" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <Line x1="46" y1="16" x2="18" y2="48" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'yoga':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Circle cx="32" cy="18" r="5" fill="#047857" />
          <Path d="M18 44c6-12 22-12 28 0z" fill="#047857" />
        </Svg>
      );
    case 'music':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M26 42V20l18-4v22" stroke="#6D28D9" strokeWidth="3.5" fill="none" />
          <Circle cx="22" cy="43" r="5" fill="#6D28D9" />
          <Circle cx="40" cy="39" r="5" fill="#6D28D9" />
        </Svg>
      );
    case 'camping':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Polygon points="12,48 32,18 52,48" fill="#047857" />
          <Polygon points="26,48 32,33 38,48" fill="#FDE047" />
        </Svg>
      );
    case 'travel':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="20" y="22" width="24" height="28" rx="4" fill="#0369A1" />
          <Rect x="26" y="15" width="12" height="7" rx="2" stroke="#171714" strokeWidth="2.5" />
        </Svg>
      );
  }
};

/** 10 Musical Instruments (Unit 41.1). */
export const InstrumentSvg: React.FC<{ id: InstrumentId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'guitar':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="25" cy="40" r="11" fill="#D97706" />
          <Circle cx="33" cy="32" r="7" fill="#D97706" />
          <Line x1="35" y1="29" x2="48" y2="15" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'electric_guitar':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Polygon points="14,44 28,28 38,38 22,50" fill="#DC2626" />
          <Line x1="34" y1="32" x2="49" y2="15" stroke="#171714" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'piano':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="14" y="20" width="36" height="24" rx="3" fill="#FFFFFF" stroke="#171714" strokeWidth="2" />
          <Rect x="21" y="20" width="5" height="14" fill="#171714" />
          <Rect x="30" y="20" width="5" height="14" fill="#171714" />
          <Rect x="39" y="20" width="5" height="14" fill="#171714" />
        </Svg>
      );
    case 'violin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Ellipse cx="26" cy="39" rx="10" ry="8" fill="#9A3412" />
          <Line x1="32" y1="33" x2="47" y2="16" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'saxophone':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M22 16l6 2v24c0 5 10 5 10-1v-6h6v7c0 10-22 10-22-1z" fill="#EAB308" />
        </Svg>
      );
    case 'harmonica':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="14" y="26" width="36" height="12" rx="3" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <Line x1="22" y1="26" x2="22" y2="38" stroke="#1E293B" strokeWidth="2" />
          <Line x1="32" y1="26" x2="32" y2="38" stroke="#1E293B" strokeWidth="2" />
          <Line x1="42" y1="26" x2="42" y2="38" stroke="#1E293B" strokeWidth="2" />
        </Svg>
      );
    case 'trumpet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="14" y1="32" x2="42" y2="32" stroke="#D97706" strokeWidth="4" />
          <Polygon points="40,26 52,19 52,45 40,38" fill="#F59E0B" />
        </Svg>
      );
    case 'drum':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="16" y="26" width="32" height="20" rx="4" fill="#DC2626" />
          <Ellipse cx="32" cy="26" rx="16" ry="5" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2" />
        </Svg>
      );
    case 'flute':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Line x1="14" y1="42" x2="50" y2="20" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        </Svg>
      );
    case 'microphone':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="23" r="9" fill="#6D28D9" />
          <Rect x="29" y="32" width="6" height="18" rx="3" fill="#171714" />
        </Svg>
      );
  }
};

/** Interactive Frequency Gauge (100% Always -> 0% Never) for Unit 39. */
export const FrequencyMeterSvg: React.FC<{ level: number; label: string }> = ({
  level,
  label,
}) => (
  <Svg width="100%" height={86} viewBox="0 0 300 86">
    <Rect width="300" height="86" rx="14" fill="#E8F3FA" />
    <Defs>
      <LinearGradient id="freqGrad" x1="0" y1="0" x2="1" y2="0">
        <Stop offset="0" stopColor="#0F766E" />
        <Stop offset="0.5" stopColor="#0284C7" />
        <Stop offset="1" stopColor="#C2410C" />
      </LinearGradient>
    </Defs>
    <Rect x="20" y="24" width="260" height="16" rx="8" fill="#CBD5E1" />
    <Rect x="20" y="24" width={(260 * Math.max(4, level)) / 100} height="16" rx="8" fill="url(#freqGrad)" />
    <SvgText x="150" y="64" textAnchor="middle" fontSize="14" fontWeight="800" fill="#171714">
      {label} ({level}%)
    </SvgText>
  </Svg>
);

/* Rich Layered Scene Banners for Chapter 6 (Units 36–42) */
export const Unit36SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Defs>
      <LinearGradient id="u36" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#E0F2FE" />
        <Stop offset="1" stopColor="#EFF6E3" />
      </LinearGradient>
    </Defs>
    <Rect width="384" height="148" fill="url(#u36)" />
    <Rect x="0" y="96" width="384" height="52" fill="#4D7C0F" />
    <Ellipse cx="192" cy="116" rx="140" ry="22" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
    <Circle cx="104" cy="70" r="24" fill="#FFFFFF" stroke="#171714" strokeWidth="2.2" />
    <Circle cx="204" cy="64" r="24" fill="#EA580C" />
    <Circle cx="294" cy="72" r="20" fill="#A3E635" stroke="#4D7C0F" strokeWidth="2" />
  </Svg>
);

export const Unit37SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E7F5EF" />
    <Rect x="34" y="34" width="144" height="80" rx="14" fill="#0F766E" />
    <SvgText x="106" y="81" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFFFFF">GO + -ing</SvgText>
    <Rect x="206" y="34" width="144" height="80" rx="14" fill="#0369A1" />
    <SvgText x="278" y="81" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFFFFF">PLAY</SvgText>
  </Svg>
);

export const Unit38SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FEF3C7" />
    <Circle cx="94" cy="74" r="34" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
    <Circle cx="82" cy="64" r="6" fill="#DC2626" />
    <Circle cx="104" cy="62" r="6" fill="#0284C7" />
    <Rect x="162" y="42" width="70" height="64" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
    <Polygon points="266,110 318,36 356,110" fill="#047857" />
  </Svg>
);

export const Unit39SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E8F3FA" />
    <Rect x="40" y="96" width="52" height="24" rx="6" fill="#C2410C" />
    <Rect x="108" y="76" width="52" height="44" rx="6" fill="#D97706" />
    <Rect x="176" y="56" width="52" height="64" rx="6" fill="#0284C7" />
    <Rect x="244" y="34" width="52" height="86" rx="6" fill="#0F766E" />
    <Rect x="312" y="22" width="42" height="98" rx="6" fill="#047857" />
  </Svg>
);

export const Unit40SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FCEDF0" />
    <Path d="M124 106 C90 80 76 58 96 44 C112 33 124 46 124 54 C124 46 136 33 152 44 C172 58 158 80 124 106z" fill="#BE123C" />
    <Circle cx="268" cy="74" r="34" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
    <Line x1="246" y1="96" x2="290" y2="52" stroke="#C2410C" strokeWidth="4" />
  </Svg>
);

export const Unit41SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#F2EDFD" />
    <Circle cx="102" cy="84" r="32" fill="#D97706" />
    <Line x1="122" y1="62" x2="156" y2="28" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
    <Rect x="188" y="42" width="94" height="64" rx="6" fill="#FFFFFF" stroke="#171714" strokeWidth="2.5" />
    <Rect x="206" y="42" width="12" height="36" fill="#171714" />
    <Rect x="234" y="42" width="12" height="36" fill="#171714" />
    <Path d="M312 88V44l32-8v44" stroke="#6D28D9" strokeWidth="4" fill="none" />
  </Svg>
);

export const Unit42SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#EFF6E3" />
    <Rect x="64" y="68" width="76" height="58" rx="8" fill="#94A3B8" />
    <Rect x="154" y="34" width="76" height="92" rx="8" fill="#0369A1" />
    <Rect x="244" y="84" width="76" height="42" rx="8" fill="#C2410C" />
    <SvgText x="192" y="88" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFFFFF">#1</SvgText>
  </Svg>
);
