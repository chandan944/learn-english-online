import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

export type ToolId =
  | 'hammer'
  | 'screwdriver'
  | 'wrench'
  | 'drill'
  | 'saw'
  | 'pliers'
  | 'tape_measure'
  | 'spade'
  | 'whisk'
  | 'peeler'
  | 'grater'
  | 'ladle';

/** 12 Workshop Tools & Kitchen Implements directly from LEVEL 2.pdf pp. 92-93. */
export const ToolImplementSvg: React.FC<{ id: ToolId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'hammer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="29" y="24" width="6" height="28" rx="2" fill="#D97706" />
          <Rect x="18" y="15" width="28" height="11" rx="3" fill="#475569" />
        </Svg>
      );
    case 'screwdriver':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="28" y="34" width="8" height="18" rx="3" fill="#0284C7" />
          <Line x1="32" y1="14" x2="32" y2="34" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'wrench':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Line x1="20" y1="44" x2="44" y2="20" stroke="#64748B" strokeWidth="7" strokeLinecap="round" />
          <Circle cx="44" cy="20" r="7" fill="#64748B" />
          <Circle cx="46" cy="18" r="3" fill="#F2F0EA" />
        </Svg>
      );
    case 'drill':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Rect x="18" y="20" width="24" height="14" rx="4" fill="#EAB308" />
          <Rect x="22" y="34" width="8" height="15" rx="2" fill="#171714" />
          <Line x1="42" y1="27" x2="53" y2="27" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'saw':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Polygon points="12,34 44,24 44,38 12,42" fill="#94A3B8" />
          <Rect x="44" y="23" width="10" height="17" rx="3" fill="#D97706" />
        </Svg>
      );
    case 'pliers':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M26 48l6-18M38 48l-6-18" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
          <Path d="M27 30l5-14 5 14" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'tape_measure':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="16" y="20" width="26" height="24" rx="6" fill="#EAB308" />
          <Circle cx="29" cy="32" r="5" fill="#171714" />
          <Line x1="42" y1="40" x2="52" y2="40" stroke="#171714" strokeWidth="4" />
        </Svg>
      );
    case 'spade':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Line x1="32" y1="14" x2="32" y2="34" stroke="#92400E" strokeWidth="4" />
          <Polygon points="23,34 41,34 38,49 32,53 26,49" fill="#1E293B" />
        </Svg>
      );
    case 'whisk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Ellipse cx="32" cy="24" rx="9" ry="12" stroke="#475569" strokeWidth="2.5" />
          <Line x1="32" y1="36" x2="32" y2="52" stroke="#171714" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'peeler':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Rect x="28" y="34" width="8" height="18" rx="4" fill="#16A34A" />
          <Path d="M24 28V16h16v12z" stroke="#475569" strokeWidth="3" fill="none" />
        </Svg>
      );
    case 'grater':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Polygon points="22,18 42,18 46,48 18,48" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <Circle cx="28" cy="28" r="1.8" fill="#334155" />
          <Circle cx="36" cy="28" r="1.8" fill="#334155" />
          <Circle cx="28" cy="36" r="1.8" fill="#334155" />
          <Circle cx="36" cy="36" r="1.8" fill="#334155" />
        </Svg>
      );
    case 'ladle':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Line x1="22" y1="14" x2="36" y2="40" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M30 40h18a9 9 0 0 1-18 0z" fill="#475569" />
        </Svg>
      );
  }
};

/** Future Visual Compare: Pre-Planned ("going to") vs Instant Decision ("will"). */
export const FutureChoiceSvg: React.FC<{ mode: 'plan' | 'instant' }> = ({ mode }) => (
  <Svg width="100%" height={98} viewBox="0 0 300 98">
    <Rect width="300" height="98" rx="14" fill="#E7F4F2" />
    <G>
      <Rect
        x="16"
        y="16"
        width="126"
        height="66"
        rx="12"
        fill={mode === 'plan' ? '#0F766E' : '#FFFFFF'}
        stroke="#0F766E"
        strokeWidth="2"
      />
      <SvgText x="79" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill={mode === 'plan' ? '#FFFFFF' : '#0F766E'}>
        GOING TO
      </SvgText>
      <SvgText x="79" y="64" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={mode === 'plan' ? '#E7F4F2' : '#535048'}>
        Planned in advance
      </SvgText>
    </G>
    <G>
      <Rect
        x="158"
        y="16"
        width="126"
        height="66"
        rx="12"
        fill={mode === 'instant' ? '#6D28D9' : '#FFFFFF'}
        stroke="#6D28D9"
        strokeWidth="2"
      />
      <SvgText x="221" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill={mode === 'instant' ? '#FFFFFF' : '#6D28D9'}>
        WILL / 'LL
      </SvgText>
      <SvgText x="221" y="64" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={mode === 'instant' ? '#F2EDFD' : '#535048'}>
        Spoken on the spot
      </SvgText>
    </G>
  </Svg>
);

/** Modal Certainty Meter (must 100% -> should 75% -> might 40% -> can't 0%). */
export const ModalCertaintySvg: React.FC<{ modal: 'must' | 'should' | 'might' }> = ({ modal }) => {
  const pct = modal === 'must' ? 100 : modal === 'should' ? 75 : 40;
  const col = modal === 'must' ? '#BE123C' : modal === 'should' ? '#047857' : '#0284C7';
  const desc =
    modal === 'must'
      ? 'Rule / Obligation (must / have to)'
      : modal === 'should'
      ? 'Helpful Advice (should / shouldn\'t)'
      : 'Possibility (might / may)';

  return (
    <Svg width="100%" height={78} viewBox="0 0 300 78">
      <Rect width="300" height="78" rx="14" fill="#F2F0EA" />
      <Rect x="20" y="20" width="260" height="16" rx="8" fill="#DDD8CE" />
      <Rect x="20" y="20" width={(260 * pct) / 100} height="16" rx="8" fill={col} />
      <SvgText x="150" y="58" textAnchor="middle" fontSize="12" fontWeight="800" fill="#171714">
        {desc}
      </SvgText>
    </Svg>
  );
};
