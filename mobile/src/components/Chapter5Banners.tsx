import React from 'react';
import Svg, { Circle, Ellipse, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';

/* Editorial Full-Width Scene Banners for Chapter 5 (Units 27–35) */
export const Unit27SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E7F5EF" />
    <Polygon points="76,58 192,16 308,58" fill="#C2410C" />
    <Rect x="90" y="58" width="204" height="90" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
    <Line x1="192" y1="58" x2="192" y2="148" stroke="#047857" strokeWidth="2" />
    <Line x1="90" y1="102" x2="294" y2="102" stroke="#047857" strokeWidth="2" />
    <Rect x="114" y="116" width="54" height="18" rx="4" fill="#047857" />
    <Rect x="218" y="68" width="46" height="24" rx="4" fill="#BAE6FD" />
  </Svg>
);

export const Unit28SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#F2EDFD" />
    <Rect x="32" y="38" width="96" height="72" rx="14" fill="#6D28D9" />
    <SvgText x="80" y="80" textAnchor="middle" fontSize="20" fontWeight="800" fill="#FFFFFF">HAVE</SvgText>
    <Rect x="148" y="38" width="96" height="72" rx="14" fill="#047857" />
    <SvgText x="196" y="80" textAnchor="middle" fontSize="20" fontWeight="800" fill="#FFFFFF">HAS</SvgText>
    <Rect x="268" y="44" width="84" height="60" rx="12" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2.5" />
    <SvgText x="310" y="79" textAnchor="middle" fontSize="14" fontWeight="800" fill="#C2410C">I'VE GOT</SvgText>
  </Svg>
);

export const Unit29SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E8F3FA" />
    <Rect x="38" y="96" width="308" height="12" rx="4" fill="#D97706" />
    <Rect x="58" y="54" width="66" height="42" rx="10" fill="#10B981" />
    <Rect x="144" y="44" width="52" height="52" rx="8" fill="#0369A1" />
    <Rect x="218" y="52" width="76" height="44" rx="6" fill="#C2410C" />
    <Circle cx="322" cy="74" r="18" fill="#DC2626" />
  </Svg>
);

export const Unit30SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FEF3C7" />
    <Circle cx="86" cy="74" r="42" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
    <Circle cx="86" cy="74" r="22" fill="#DC2626" />
    <Circle cx="192" cy="74" r="42" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
    <Rect x="174" y="56" width="36" height="20" rx="8" fill="#F59E0B" />
    <Circle cx="298" cy="74" r="36" fill="#F97316" />
    <Path d="M298 38c4-10 14-10 16-4-4 7-10 8-16 4z" fill="#16A34A" />
  </Svg>
);

export const Unit31SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E7F4F2" />
    <Rect x="50" y="42" width="48" height="72" rx="6" fill="#0F766E" />
    <Polygon points="50,42 74,24 98,42" fill="#14B8A6" />
    <Rect x="128" y="34" width="46" height="80" rx="14" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" />
    <Rect x="202" y="46" width="54" height="68" rx="10" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
    <Rect x="284" y="38" width="54" height="76" rx="6" fill="#F59E0B" />
  </Svg>
);

export const Unit32SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FCF0E9" />
    <Ellipse cx="96" cy="76" rx="22" ry="30" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2.5" />
    <Ellipse cx="144" cy="76" rx="22" ry="30" fill="#FDE68A" stroke="#C2410C" strokeWidth="2.5" />
    <Polygon points="248,68 292,28 336,68" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
    <Rect x="240" y="68" width="104" height="48" rx="10" fill="#047857" />
    <SvgText x="292" y="98" textAnchor="middle" fontSize="18" fontWeight="800" fill="#FFFFFF">8 OZ</SvgText>
  </Svg>
);

export const Unit33SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FCEDF0" />
    <Line x1="28" y1="26" x2="356" y2="26" stroke="#171714" strokeWidth="4" strokeLinecap="round" />
    <Path d="M62 34h36l12 18-9 8-5-5v46H58V55l-5 5-9-8z" fill="#0369A1" />
    <Polygon points="172,34 210,34 203,64 226,118 156,118 179,64" fill="#0F766E" />
    <Path d="M268 34h42l12 24v46h-12V66l-4 38h-34l-4-38v38h-12V58z" fill="#DC2626" />
  </Svg>
);

export const Unit34SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E7F5EF" />
    <Rect x="44" y="26" width="136" height="96" rx="12" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
    <Polygon points="34,34 190,34 180,14 44,14" fill="#047857" />
    <Rect x="220" y="34" width="118" height="44" rx="10" fill="#6D28D9" />
    <SvgText x="279" y="62" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">TOO BIG</SvgText>
    <Rect x="220" y="88" width="118" height="34" rx="10" fill="#C2410C" />
    <SvgText x="279" y="110" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">FITS ME</SvgText>
  </Svg>
);

export const Unit35SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FEF3C7" />
    <Rect x="28" y="42" width="104" height="64" rx="12" fill="#BE123C" />
    <SvgText x="80" y="79" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">OPINION</SvgText>
    <Rect x="144" y="42" width="104" height="64" rx="12" fill="#0369A1" />
    <SvgText x="196" y="79" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">FACT</SvgText>
    <Rect x="260" y="42" width="96" height="64" rx="12" fill="#047857" />
    <SvgText x="308" y="79" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">NOUN</SvgText>
  </Svg>
);
