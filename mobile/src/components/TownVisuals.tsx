import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

export type PlaceId =
  | 'hospital'
  | 'police'
  | 'bus_stop'
  | 'train'
  | 'airport'
  | 'school'
  | 'supermarket'
  | 'shop'
  | 'pharmacy'
  | 'bank'
  | 'post'
  | 'library'
  | 'museum'
  | 'park'
  | 'cafe'
  | 'cinema';

export type SceneryId =
  | 'beach'
  | 'sea'
  | 'countryside'
  | 'tree'
  | 'hill'
  | 'river'
  | 'mountain'
  | 'lake';

/** 16 bespoke flat-vector Town Place SVGs — zero emojis, 100% offline. */
export const TownPlaceSvg: React.FC<{ id: PlaceId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'hospital':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCEDF0" />
          <Rect x="14" y="18" width="36" height="34" rx="5" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2" />
          <Rect x="29" y="23" width="6" height="14" rx="1.5" fill="#BE123C" />
          <Rect x="25" y="27" width="14" height="6" rx="1.5" fill="#BE123C" />
          <Rect x="27" y="42" width="10" height="10" rx="2" fill="#0F766E" />
        </Svg>
      );
    case 'police':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E8F3FA" />
          <Rect x="12" y="20" width="40" height="30" rx="5" fill="#1E3A8A" />
          <Circle cx="32" cy="18" r="6" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
          <Rect x="18" y="28" width="8" height="8" rx="2" fill="#BAE6FD" />
          <Rect x="38" y="28" width="8" height="8" rx="2" fill="#BAE6FD" />
          <Rect x="28" y="38" width="8" height="12" fill="#FDE047" />
        </Svg>
      );
    case 'bus_stop':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#EFF6E3" />
          <Rect x="12" y="22" width="40" height="22" rx="6" fill="#16A34A" />
          <Rect x="16" y="26" width="13" height="9" rx="2" fill="#ECFCCB" />
          <Rect x="33" y="26" width="15" height="9" rx="2" fill="#ECFCCB" />
          <Circle cx="22" cy="46" r="4.5" fill="#171714" />
          <Circle cx="42" cy="46" r="4.5" fill="#171714" />
        </Svg>
      );
    case 'train':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCF0E9" />
          <Rect x="18" y="13" width="28" height="32" rx="6" fill="#C2410C" />
          <Rect x="23" y="19" width="18" height="11" rx="3" fill="#FAF9F6" />
          <Circle cx="25" cy="37" r="2.5" fill="#FDE68A" />
          <Circle cx="39" cy="37" r="2.5" fill="#FDE68A" />
          <Path d="M18 52l6-7M46 52l-6-7" stroke="#535048" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'airport':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E8F3FA" />
          <Path d="M12 36l14-4 14-16 6 2-7 14 11 2 4-5 3 2-3 8 3 6-3 2-5-4-11 2 5 11-5 2-12-13-14-3z" fill="#0369A1" />
        </Svg>
      );
    case 'school':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCF0E9" />
          <Polygon points="12,30 32,14 52,30" fill="#C2410C" />
          <Rect x="16" y="30" width="32" height="22" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2" />
          <Circle cx="32" cy="24" r="4" fill="#FDE68A" stroke="#C2410C" strokeWidth="1.5" />
          <Rect x="27" y="39" width="10" height="13" rx="2" fill="#0F766E" />
        </Svg>
      );
    case 'supermarket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#EFF6E3" />
          <Rect x="12" y="22" width="40" height="28" rx="5" fill="#4D7C0F" />
          <Rect x="12" y="16" width="40" height="9" rx="3" fill="#F59E0B" />
          <Circle cx="32" cy="35" r="7" fill="#FFFFFF" />
          <Circle cx="32" cy="35" r="4" fill="#16A34A" />
        </Svg>
      );
    case 'shop':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#F2EDFD" />
          <Rect x="14" y="24" width="36" height="26" rx="4" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2" />
          <Rect x="12" y="16" width="40" height="10" rx="3" fill="#6D28D9" />
          <Rect x="20" y="32" width="11" height="10" rx="2" fill="#DDD6FE" />
          <Rect x="36" y="32" width="8" height="18" rx="2" fill="#0F766E" />
        </Svg>
      );
    case 'pharmacy':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E7F5EF" />
          <Rect x="14" y="18" width="36" height="32" rx="6" fill="#047857" />
          <Rect x="29" y="24" width="6" height="20" rx="2" fill="#FFFFFF" />
          <Rect x="22" y="31" width="20" height="6" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'bank':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#F2F0EA" />
          <Polygon points="12,26 32,14 52,26" fill="#535048" />
          <Rect x="16" y="28" width="6" height="18" fill="#736F65" />
          <Rect x="29" y="28" width="6" height="18" fill="#736F65" />
          <Rect x="42" y="28" width="6" height="18" fill="#736F65" />
          <Rect x="12" y="46" width="40" height="5" rx="2" fill="#171714" />
        </Svg>
      );
    case 'post':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCEDF0" />
          <Rect x="14" y="20" width="36" height="26" rx="5" fill="#BE123C" />
          <Rect x="20" y="26" width="24" height="14" rx="2" fill="#FFFFFF" />
          <Path d="M20 27l12 8 12-8" stroke="#BE123C" strokeWidth="2" fill="none" />
        </Svg>
      );
    case 'library':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E7F4F2" />
          <Rect x="14" y="18" width="36" height="30" rx="5" fill="#0F766E" />
          <Path d="M20 27h10v14H20zM34 27h10v14H34z" fill="#FAF9F6" />
          <Path d="M32 27v14" stroke="#0F766E" strokeWidth="2" />
        </Svg>
      );
    case 'museum':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCF0E9" />
          <Polygon points="14,24 32,14 50,24" fill="#92400E" />
          <Rect x="16" y="26" width="32" height="22" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <Ellipse cx="32" cy="37" rx="6" ry="8" fill="#C2410C" />
        </Svg>
      );
    case 'park':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#EFF6E3" />
          <Circle cx="24" cy="26" r="10" fill="#4D7C0F" />
          <Circle cx="40" cy="28" r="8" fill="#16A34A" />
          <Rect x="22.5" y="34" width="3" height="14" fill="#78350F" />
          <Rect x="38.5" y="34" width="3" height="14" fill="#78350F" />
          <Rect x="20" y="46" width="24" height="4" rx="2" fill="#92400E" />
        </Svg>
      );
    case 'cafe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCF0E9" />
          <Rect x="18" y="26" width="24" height="18" rx="5" fill="#C2410C" />
          <Path d="M42 29c6 0 6 10 0 10" stroke="#C2410C" strokeWidth="3" fill="none" />
          <Path d="M25 18c0-3 3-3 3-6M32 18c0-3 3-3 3-6" stroke="#736F65" strokeWidth="2" strokeLinecap="round" />
          <Rect x="14" y="45" width="34" height="4" rx="2" fill="#535048" />
        </Svg>
      );
    case 'cinema':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#F2EDFD" />
          <Rect x="14" y="20" width="36" height="26" rx="6" fill="#6D28D9" />
          <Polygon points="28,27 28,39 39,33" fill="#FFFFFF" />
        </Svg>
      );
  }
};

/** 8 flat-vector Scenery SVGs for Unit 25 Describing Places. */
export const ScenerySvg: React.FC<{ id: SceneryId; size?: number }> = ({ id, size = 62 }) => {
  switch (id) {
    case 'beach':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#BAE6FD" />
          <Rect y="34" width="64" height="12" fill="#0284C7" />
          <Path d="M0 44 Q32 38 64 46 V64 H0 Z" fill="#FDE68A" />
          <Circle cx="46" cy="18" r="6" fill="#F59E0B" />
        </Svg>
      );
    case 'sea':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect y="30" width="64" height="34" fill="#0369A1" />
          <Path d="M6 38 Q16 32 26 38 T46 38 T62 38" stroke="#FFFFFF" strokeWidth="2.4" fill="none" />
        </Svg>
      );
    case 'countryside':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M0 42 Q20 26 42 38 T64 34 V64 H0 Z" fill="#65A30D" />
          <Path d="M0 48 Q28 40 64 50 V64 H0 Z" fill="#4D7C0F" />
        </Svg>
      );
    case 'tree':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="29" y="38" width="6" height="16" rx="2" fill="#78350F" />
          <Polygon points="32,12 16,40 48,40" fill="#15803D" />
        </Svg>
      );
    case 'hill':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M4 52 Q32 14 60 52 Z" fill="#4D7C0F" />
        </Svg>
      );
    case 'river':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Path d="M22 6 C40 22, 16 40, 42 64 H20 C6 42, 26 24, 12 6 Z" fill="#0EA5E9" />
        </Svg>
      );
    case 'mountain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Polygon points="8,54 32,14 56,54" fill="#64748B" />
          <Polygon points="32,14 23,29 30,26 35,30 41,29" fill="#FFFFFF" />
        </Svg>
      );
    case 'lake':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Ellipse cx="32" cy="40" rx="22" ry="11" fill="#0284C7" />
          <Polygon points="14,34 26,18 38,34" fill="#65A30D" />
        </Svg>
      );
  }
};

/** Interactive GPS Street Grid for Unit 23 Directions. */
export const DirectionsMapSvg: React.FC<{ route: 'cafe' | 'station' | 'hospital' | 'hotel' }> = ({
  route,
}) => {
  const pathD =
    route === 'cafe'
      ? 'M185 154 V120 H260'
      : route === 'station'
      ? 'M185 154 V58 H260'
      : route === 'hospital'
      ? 'M185 154 V58 H115'
      : 'M185 154 V120 H92';

  return (
    <Svg width="100%" height={176} viewBox="0 0 320 176">
      <Rect width="320" height="176" rx="14" fill="#EFF6E3" />
      {/* Roads */}
      <Rect x="172" y="10" width="26" height="156" fill="#E5E1D8" />
      <Rect x="18" y="46" width="284" height="24" fill="#E5E1D8" />
      <Rect x="18" y="108" width="284" height="24" fill="#E5E1D8" />
      {/* Buildings */}
      <Rect x="72" y="18" width="48" height="24" rx="5" fill="#BE123C" />
      <SvgText x="96" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">HOSPITAL</SvgText>

      <Rect x="226" y="18" width="60" height="24" rx="5" fill="#C2410C" />
      <SvgText x="256" y="34" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">STATION</SvgText>

      <Rect x="62" y="80" width="54" height="24" rx="5" fill="#0369A1" />
      <SvgText x="89" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">HOTEL</SvgText>

      <Rect x="228" y="80" width="56" height="24" rx="5" fill="#0F766E" />
      <SvgText x="256" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">CAFE</SvgText>

      {/* Active glowing route */}
      <Path d={pathD} stroke="#6D28D9" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Start Pin */}
      <Circle cx="185" cy="154" r="7" fill="#6D28D9" stroke="#FFFFFF" strokeWidth="2.5" />
      <SvgText x="224" y="158" fontSize="9.5" fontWeight="800" fill="#6D28D9">YOU ARE HERE</SvgText>
    </Svg>
  );
};

/* Editorial Full-Width Scene Banners for Units 20–26 */
export const Unit20SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#F2EDFD" />
    <Rect x="26" y="42" width="54" height="106" rx="5" fill="#D5C4F8" />
    <Rect x="94" y="24" width="66" height="124" rx="5" fill="#6D28D9" />
    <Rect x="174" y="54" width="58" height="94" rx="5" fill="#0F766E" />
    <Rect x="246" y="34" width="62" height="114" rx="5" fill="#C2410C" />
    <Circle cx="342" cy="70" r="24" fill="#4D7C0F" />
    <Rect x="340" y="90" width="5" height="58" fill="#78350F" />
  </Svg>
);

export const Unit21SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E7F4F2" />
    <Rect x="28" y="38" width="144" height="72" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
    <SvgText x="100" y="68" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F766E">1 HOSPITAL</SvgText>
    <SvgText x="100" y="90" textAnchor="middle" fontSize="15" fontWeight="800" fill="#171714">There is a ...</SvgText>
    <Rect x="196" y="38" width="160" height="72" rx="14" fill="#0F766E" />
    <SvgText x="276" y="68" textAnchor="middle" fontSize="13" fontWeight="700" fill="#E7F4F2">3 CAFES</SvgText>
    <SvgText x="276" y="90" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">There are ...</SvgText>
  </Svg>
);

export const Unit22SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#F2EDFD" />
    <Rect x="34" y="42" width="140" height="64" rx="14" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.2" />
    <SvgText x="104" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#736F65">GENERAL</SvgText>
    <SvgText x="104" y="92" textAnchor="middle" fontSize="17" fontWeight="800" fill="#6D28D9">a / an / some</SvgText>
    <Rect x="210" y="42" width="140" height="64" rx="14" fill="#6D28D9" />
    <SvgText x="280" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#EDE9FE">SPECIFIC</SvgText>
    <SvgText x="280" y="92" textAnchor="middle" fontSize="17" fontWeight="800" fill="#FFFFFF">the</SvgText>
  </Svg>
);

export const Unit23SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#EFF6E3" />
    <Rect x="16" y="64" width="352" height="20" fill="#E5E1D8" />
    <Rect x="176" y="16" width="24" height="116" fill="#E5E1D8" />
    <Path d="M188 124 V74 H292" stroke="#6D28D9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <Polygon points="288,63 308,74 288,85" fill="#6D28D9" />
    <Circle cx="188" cy="124" r="8" fill="#0F766E" />
  </Svg>
);

export const Unit24SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FCF0E9" />
    <Rect x="32" y="42" width="136" height="64" rx="14" fill="#0F766E" />
    <SvgText x="100" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#E7F4F2">ADD IDEAS</SvgText>
    <SvgText x="100" y="92" textAnchor="middle" fontSize="19" fontWeight="800" fill="#FFFFFF">and</SvgText>
    <Rect x="216" y="42" width="136" height="64" rx="14" fill="#C2410C" />
    <SvgText x="284" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FCF0E9">CONTRAST</SvgText>
    <SvgText x="284" y="92" textAnchor="middle" fontSize="19" fontWeight="800" fill="#FFFFFF">but</SvgText>
  </Svg>
);

export const Unit25SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E8F3FA" />
    <Polygon points="28,128 112,34 196,128" fill="#64748B" />
    <Polygon points="112,34 86,64 110,56 124,66 138,64" fill="#FFFFFF" />
    <Path d="M160 120 Q240 60 364 108 V148 H0 V124 Z" fill="#4D7C0F" />
    <Circle cx="308" cy="44" r="18" fill="#FDE047" />
  </Svg>
);

export const Unit26SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#F2EDFD" />
    <Rect x="24" y="44" width="118" height="60" rx="12" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2" />
    <SvgText x="83" y="78" textAnchor="middle" fontSize="13" fontWeight="700" fill="#171714">RESULT</SvgText>
    <Rect x="152" y="54" width="80" height="40" rx="20" fill="#6D28D9" />
    <SvgText x="192" y="79" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#FFFFFF">because</SvgText>
    <Rect x="242" y="44" width="118" height="60" rx="12" fill="#E7F4F2" stroke="#0F766E" strokeWidth="2" />
    <SvgText x="301" y="78" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F766E">REASON</SvgText>
  </Svg>
);
