import React from 'react';
import Svg, {
  Circle,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

export type RouteMode = 'straight' | 'left' | 'right' | 'second_right';
export type CompassPoint = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';

const COMPASS_ANGLES: Record<CompassPoint, number> = {
  N: 0,
  NE: 45,
  E: 90,
  SE: 135,
  S: 180,
  SW: 225,
  W: 270,
  NW: 315,
};

/** Interactive 8-Point Compass + DK Route Turn Map (Vocabulary Builder Unit 46). */
export const DirectionsCompassSvg: React.FC<{
  route: RouteMode;
  heading: CompassPoint;
}> = ({ route, heading }) => {
  const deg = COMPASS_ANGLES[heading];
  const caption =
    route === 'straight'
      ? 'Go straight ahead (US) / straight on (UK)'
      : route === 'left'
      ? 'Take the first left past the corner cafe'
      : route === 'right'
      ? 'Turn right at the crossroads by the bank'
      : 'Go past the first street and take the second right';

  return (
    <Svg width="100%" height={148} viewBox="0 0 320 148">
      <Rect width="320" height="148" rx="14" fill="#E7F4F2" />

      {/* Left: 8-Point Compass Rose */}
      <Circle cx="66" cy="64" r="42" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
      <Circle cx="66" cy="64" r="31" fill="none" stroke="#B8DDD7" strokeWidth="1.2" />
      <SvgText x="66" y="33" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={heading === 'N' ? '#BE123C' : '#0F766E'}>N</SvgText>
      <SvgText x="66" y="102" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={heading === 'S' ? '#BE123C' : '#535048'}>S</SvgText>
      <SvgText x="32" y="67" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={heading === 'W' ? '#BE123C' : '#535048'}>W</SvgText>
      <SvgText x="100" y="67" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={heading === 'E' ? '#BE123C' : '#535048'}>E</SvgText>
      <G transform={`rotate(${deg} 66 64)`}>
        <Polygon points="66,38 71,64 61,64" fill="#BE123C" />
        <Polygon points="66,90 71,64 61,64" fill="#94A3B8" />
        <Circle cx="66" cy="64" r="4" fill="#171714" />
      </G>

      {/* Right: Street Intersection Grid */}
      <Rect x="130" y="14" width="176" height="100" rx="10" fill="#DDE8E4" />
      {/* Roads */}
      <Rect x="176" y="14" width="24" height="100" fill="#FFFFFF" />
      <Rect x="130" y="64" width="176" height="20" fill="#FFFFFF" />
      <Rect x="130" y="28" width="176" height="18" fill="#FFFFFF" />
      {/* Landmark blocks */}
      <Rect x="138" y="89" width="30" height="18" rx="4" fill="#0F766E" />
      <SvgText x="153" y="101" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FFFFFF">CAFE</SvgText>
      <Rect x="208" y="50" width="32" height="11" rx="3" fill="#0369A1" />
      <SvgText x="224" y="58" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#FFFFFF">BANK</SvgText>

      {/* Active Route Arrow */}
      {route === 'straight' && (
        <G>
          <Line x1="188" y1="106" x2="188" y2="24" stroke="#0369A1" strokeWidth="4.5" strokeLinecap="round" />
          <Polygon points="188,16 181,27 195,27" fill="#0369A1" />
        </G>
      )}
      {route === 'left' && (
        <G>
          <Path d="M188 106 L188 74 L142 74" stroke="#0369A1" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Polygon points="134,74 145,67 145,81" fill="#0369A1" />
        </G>
      )}
      {route === 'right' && (
        <G>
          <Path d="M188 106 L188 74 L268 74" stroke="#0369A1" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Polygon points="278,74 267,67 267,81" fill="#0369A1" />
        </G>
      )}
      {route === 'second_right' && (
        <G>
          <Path d="M188 106 L188 37 L276 37" stroke="#6D28D9" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Polygon points="286,37 275,30 275,44" fill="#6D28D9" />
        </G>
      )}

      <SvgText x="160" y="135" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F766E">
        {caption}
      </SvgText>
    </Svg>
  );
};

export type IdiomVisualKind =
  | 'book'
  | 'page'
  | 'goalposts'
  | 'red_tape'
  | 'clock'
  | 'fence'
  | 'box'
  | 'court'
  | 'snow'
  | 'mile';

/** Custom Flat-Vector Visual Metaphor Icon for Idioms & Collocations. */
export const IdiomContrastSvg: React.FC<{
  kind: IdiomVisualKind;
  size?: number;
}> = ({ kind, size = 50 }) => {
  switch (kind) {
    case 'clock':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="32" cy="34" r="18" fill="#FFFFFF" stroke="#BE123C" strokeWidth="3.5" />
          <Line x1="32" y1="34" x2="32" y2="22" stroke="#171714" strokeWidth="3" strokeLinecap="round" />
          <Line x1="32" y1="34" x2="42" y2="38" stroke="#BE123C" strokeWidth="3" strokeLinecap="round" />
          <Rect x="27" y="11" width="10" height="4" rx="2" fill="#BE123C" />
        </Svg>
      );
    case 'fence':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="13" y="28" width="38" height="5" rx="2" fill="#B45309" />
          <Rect x="13" y="40" width="38" height="5" rx="2" fill="#B45309" />
          <Rect x="18" y="20" width="6" height="30" rx="2" fill="#D97706" />
          <Rect x="29" y="20" width="6" height="30" rx="2" fill="#D97706" />
          <Rect x="40" y="20" width="6" height="30" rx="2" fill="#D97706" />
          <Circle cx="32" cy="17" r="7" fill="#0369A1" />
          <SvgText x="32" y="20.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">?</SvgText>
        </Svg>
      );
    case 'box':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="15" y="28" width="24" height="22" rx="4" stroke="#6D28D9" strokeWidth="3" fill="#DDD6FE" />
          <Circle cx="46" cy="19" r="8" fill="#F59E0B" />
          <Line x1="46" y1="8" x2="46" y2="10" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="56" y1="19" x2="54" y2="19" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'court':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#DCFCE7" />
          <Rect x="12" y="18" width="40" height="28" rx="4" fill="#15803D" />
          <Line x1="32" y1="18" x2="32" y2="46" stroke="#FFFFFF" strokeWidth="2.5" />
          <Circle cx="42" cy="29" r="6" fill="#D9F99D" stroke="#4D7C0F" strokeWidth="2" />
        </Svg>
      );
    case 'snow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="14" y="38" width="36" height="8" rx="2" fill="#94A3B8" />
          <Rect x="16" y="30" width="32" height="7" rx="2" fill="#CBD5E1" />
          <Rect x="19" y="22" width="26" height="7" rx="2" fill="#FFFFFF" />
          <Rect x="22" y="14" width="20" height="7" rx="2" fill="#38BDF8" />
        </Svg>
      );
    case 'mile':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M16 48 C24 38, 40 38, 48 18" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" fill="none" />
          <Polygon points="49,13 42,20 52,23" fill="#0F766E" />
          <Rect x="14" y="14" width="20" height="14" rx="4" fill="#047857" />
          <SvgText x="24" y="24" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">+1M</SvgText>
        </Svg>
      );
    case 'goalposts':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Path d="M16 44V20h24v24" stroke="#171714" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <Line x1="42" y1="32" x2="53" y2="32" stroke="#4D7C0F" strokeWidth="3" strokeLinecap="round" />
          <Polygon points="56,32 49,27 49,37" fill="#4D7C0F" />
        </Svg>
      );
    case 'red_tape':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="18" y="14" width="28" height="36" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <Line x1="14" y1="24" x2="50" y2="34" stroke="#BE123C" strokeWidth="4" strokeLinecap="round" />
          <Line x1="14" y1="38" x2="50" y2="28" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'page':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="18" y="14" width="28" height="36" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <Line x1="24" y1="25" x2="40" y2="25" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          <Line x1="24" y1="33" x2="40" y2="33" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <Line x1="24" y1="41" x2="34" y2="41" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'book':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="16" y="14" width="32" height="36" rx="5" fill="#0F766E" />
          <Rect x="22" y="14" width="24" height="36" rx="3" fill="#14B8A6" />
          <Rect x="26" y="21" width="16" height="6" rx="2" fill="#FFFFFF" />
        </Svg>
      );
  }
};

/** Interactive Grammar Guide Unit 61 Deduction Certainty Scale (99% MUST -> 50% MIGHT -> 0% CAN'T). */
export const GrammarModalScaleSvg: React.FC<{
  mode: 'must' | 'might' | 'cant';
}> = ({ mode }) => {
  const cfg =
    mode === 'must'
      ? { x: 268, col: '#047857', label: '99% CERTAIN: He MUST be at work (desk lights on).' }
      : mode === 'might'
      ? { x: 160, col: '#D97706', label: '50% UNSURE: She MIGHT be on the train right now.' }
      : { x: 52, col: '#BE123C', label: '0% IMPOSSIBLE: That CAN\'T be Sam (he is in Tokyo!).' };

  return (
    <Svg width="100%" height={98} viewBox="0 0 320 98">
      <Rect width="320" height="98" rx="14" fill="#FCF0E9" />
      <Rect x="24" y="26" width="272" height="14" rx="7" fill="#E2E8F0" />
      <Rect x="24" y="26" width="90" height="14" rx="7" fill="#FDA4AF" />
      <Rect x="114" y="26" width="92" height="14" fill="#FDE68A" />
      <Rect x="206" y="26" width="90" height="14" rx="7" fill="#6EE7B7" />

      <Circle cx={cfg.x} cy="33" r="10" fill={cfg.col} stroke="#FFFFFF" strokeWidth="3" />
      <SvgText x="52" y="56" textAnchor="middle" fontSize="9" fontWeight="800" fill="#BE123C">0% CAN'T</SvgText>
      <SvgText x="160" y="56" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B45309">50% MIGHT</SvgText>
      <SvgText x="268" y="56" textAnchor="middle" fontSize="9" fontWeight="800" fill="#047857">99% MUST</SvgText>

      <SvgText x="160" y="81" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#171714">
        {cfg.label}
      </SvgText>
    </Svg>
  );
};
