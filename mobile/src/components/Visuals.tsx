import React from 'react';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  Ellipse,
  G,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

export type CountryCode =
  | 'in'
  | 'jp'
  | 'fr'
  | 'de'
  | 'it'
  | 'es'
  | 'br'
  | 'ca'
  | 'gb'
  | 'us'
  | 'ch'
  | 'kr';

export type PetId =
  | 'cat'
  | 'dog'
  | 'rabbit'
  | 'fish'
  | 'parrot'
  | 'tortoise'
  | 'snake'
  | 'horse';

export const FlagSvg: React.FC<{ code: CountryCode; width?: number; height?: number }> = ({
  code,
  width = 54,
  height = 36,
}) => {
  const wrap = (children: React.ReactNode) => (
    <Svg width={width} height={height} viewBox="0 0 60 40">
      <Defs>
        <ClipPath id={`fc-${code}-${width}`}>
          <Rect width="60" height="40" rx="5" />
        </ClipPath>
      </Defs>
      <G clipPath={`url(#fc-${code}-${width})`}>{children}</G>
      <Rect x="0.5" y="0.5" width="59" height="39" rx="4.5" fill="none" stroke="rgba(23,23,20,0.12)" />
    </Svg>
  );

  switch (code) {
    case 'in':
      return wrap(
        <>
          <Rect width="60" height="13.4" fill="#FF9933" />
          <Rect y="13.3" width="60" height="13.4" fill="#FFFFFF" />
          <Rect y="26.6" width="60" height="13.4" fill="#138808" />
          <Circle cx="30" cy="20" r="4.6" fill="none" stroke="#000080" strokeWidth="1.2" />
          <Circle cx="30" cy="20" r="1.2" fill="#000080" />
        </>
      );
    case 'jp':
      return wrap(
        <>
          <Rect width="60" height="40" fill="#FFFFFF" />
          <Circle cx="30" cy="20" r="10.5" fill="#BC002D" />
        </>
      );
    case 'fr':
      return wrap(
        <>
          <Rect width="20" height="40" fill="#002654" />
          <Rect x="20" width="20" height="40" fill="#FFFFFF" />
          <Rect x="40" width="20" height="40" fill="#CE1126" />
        </>
      );
    case 'de':
      return wrap(
        <>
          <Rect width="60" height="13.4" fill="#171714" />
          <Rect y="13.3" width="60" height="13.4" fill="#DD0000" />
          <Rect y="26.6" width="60" height="13.4" fill="#FFCE00" />
        </>
      );
    case 'it':
      return wrap(
        <>
          <Rect width="20" height="40" fill="#009246" />
          <Rect x="20" width="20" height="40" fill="#FFFFFF" />
          <Rect x="40" width="20" height="40" fill="#CE2B37" />
        </>
      );
    case 'es':
      return wrap(
        <>
          <Rect width="60" height="10" fill="#AA151B" />
          <Rect y="10" width="60" height="20" fill="#F1BF00" />
          <Rect y="30" width="60" height="10" fill="#AA151B" />
          <Rect x="13" y="15" width="7" height="10" rx="2" fill="#AA151B" />
          <Rect x="14.5" y="17" width="4" height="5" rx="1" fill="#F1BF00" />
        </>
      );
    case 'br':
      return wrap(
        <>
          <Rect width="60" height="40" fill="#009C3B" />
          <Polygon points="30,5 54,20 30,35 6,20" fill="#FFDF00" />
          <Circle cx="30" cy="20" r="7.5" fill="#002776" />
          <Path d="M23 19c4-2 10-2 14 2" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
        </>
      );
    case 'ca':
      return wrap(
        <>
          <Rect width="15" height="40" fill="#D80621" />
          <Rect x="15" width="30" height="40" fill="#FFFFFF" />
          <Rect x="45" width="15" height="40" fill="#D80621" />
          <Path d="M30 10l2.2 5.4 4.4-1.2-1.6 4.4 3.4 2.2-2.6 1.4.4 3-3.2-.6v4.6h-6v-4.6l-3.2.6.4-3-2.6-1.4 3.4-2.2-1.6-4.4 4.4 1.2L30 10z" fill="#D80621" />
        </>
      );
    case 'gb':
      return wrap(
        <>
          <Rect width="60" height="40" fill="#012169" />
          <Path d="M0 0L60 40M60 0L0 40" stroke="#FFFFFF" strokeWidth="7" />
          <Path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3.2" />
          <Path d="M30 0V40M0 20H60" stroke="#FFFFFF" strokeWidth="10" />
          <Path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="6" />
        </>
      );
    case 'us':
      return wrap(
        <>
          <Rect width="60" height="40" fill="#FFFFFF" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <Rect key={i} y={i * 6.15} width="60" height="3.1" fill="#B22234" />
          ))}
          <Rect width="26" height="21.5" fill="#3C3B6E" />
          {[4, 10, 16, 22].map((cx) =>
            [4.5, 10.5, 16.5].map((cy) => (
              <Circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.15" fill="#FFFFFF" />
            ))
          )}
        </>
      );
    case 'ch':
      return wrap(
        <>
          <Rect width="60" height="40" fill="#DA291C" />
          <Rect x="25.5" y="9" width="9" height="22" fill="#FFFFFF" />
          <Rect x="19" y="15.5" width="22" height="9" fill="#FFFFFF" />
        </>
      );
    case 'kr':
      return wrap(
        <>
          <Rect width="60" height="40" fill="#FFFFFF" />
          <Path d="M22 20a8 8 0 0 1 16 0z" fill="#CD2E3A" />
          <Path d="M22 20a8 8 0 0 0 16 0z" fill="#0047A0" />
          <G stroke="#171714" strokeWidth="1.6">
            <Path d="M10 10l5-5M12 12l5-5M14 14l5-5" />
            <Path d="M45 26l5 5M43 28l5 5M41 30l5 5" />
          </G>
        </>
      );
  }
};

export const PetSvg: React.FC<{ id: PetId; size?: number }> = ({ id, size = 56 }) => {
  switch (id) {
    case 'cat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#F2F0EA" />
          <Path d="M19 30l2-13 9 7h4l9-7 2 13c0 10-6 18-13 18s-13-8-13-18z" fill="#535048" />
          <Path d="M22 24l1-4.5 5 3.5M42 24l-1-4.5-5 3.5" fill="#E7C2B8" />
          <Circle cx="27" cy="34" r="2.2" fill="#FFFFFF" />
          <Circle cx="37" cy="34" r="2.2" fill="#FFFFFF" />
          <Circle cx="27" cy="34" r="1.1" fill="#171714" />
          <Circle cx="37" cy="34" r="1.1" fill="#171714" />
          <Polygon points="32,37 29.5,40 34.5,40" fill="#E09F98" />
          <Path d="M21 39h6M37 39h6" stroke="#FAF9F6" strokeWidth="1.2" strokeLinecap="round" />
        </Svg>
      );
    case 'dog':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCF0E9" />
          <Ellipse cx="18" cy="31" rx="6" ry="12" rotation={14} origin="18, 31" fill="#8C5230" />
          <Ellipse cx="46" cy="31" rx="6" ry="12" rotation={-14} origin="46, 31" fill="#8C5230" />
          <Circle cx="32" cy="33" r="14.5" fill="#D29A6C" />
          <Ellipse cx="32" cy="40" rx="8.5" ry="6.5" fill="#FAF9F6" />
          <Circle cx="26.5" cy="30.5" r="2" fill="#171714" />
          <Circle cx="37.5" cy="30.5" r="2" fill="#171714" />
          <Ellipse cx="32" cy="37.5" rx="3.4" ry="2.4" fill="#171714" />
        </Svg>
      );
    case 'rabbit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E7F4F2" />
          <Ellipse cx="25" cy="20" rx="5" ry="12" fill="#FAF9F6" stroke="#C8C1B4" strokeWidth="1.4" />
          <Ellipse cx="39" cy="20" rx="5" ry="12" fill="#FAF9F6" stroke="#C8C1B4" strokeWidth="1.4" />
          <Ellipse cx="25" cy="21" rx="2.4" ry="7.5" fill="#F0C7C2" />
          <Ellipse cx="39" cy="21" rx="2.4" ry="7.5" fill="#F0C7C2" />
          <Circle cx="32" cy="39" r="13.5" fill="#FAF9F6" stroke="#C8C1B4" strokeWidth="1.4" />
          <Circle cx="27" cy="36.5" r="1.9" fill="#171714" />
          <Circle cx="37" cy="36.5" r="1.9" fill="#171714" />
          <Circle cx="32" cy="40.5" r="2.2" fill="#E5989B" />
        </Svg>
      );
    case 'fish':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E8F3FA" />
          <Polygon points="43,32 54,22 54,42" fill="#0284C7" />
          <Ellipse cx="29" cy="32" rx="16.5" ry="11.5" fill="#0EA5E9" />
          <Path d="M27 21c2.5-4 7-4 9 0M28 43c2.5 3.5 6 3.5 8 0" fill="#F59E0B" />
          <Path d="M31 22c-3 6-3 14 0 20" stroke="#FAF9F6" strokeWidth="2.5" opacity={0.7} />
          <Circle cx="20.5" cy="29.5" r="2.2" fill="#FFFFFF" />
          <Circle cx="20" cy="29.5" r="1.2" fill="#171714" />
        </Svg>
      );
    case 'parrot':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#EFF6E3" />
          <Path d="M20 46c0-15 6-27 16-27 6 0 10 4 10 10 0 14-8 23-18 23H20v-6z" fill="#16A34A" />
          <Path d="M30 28c6 0 10 5 10 13-6 2-11-1-13-7 0-4 1-6 3-6z" fill="#0284C7" />
          <Circle cx="34" cy="25" r="7" fill="#EAB308" />
          <Path d="M40.5 24c4.5 0 6.5 3 5 6.5-2.5-.5-4.5-1.8-5.5-4z" fill="#171714" />
          <Circle cx="35.5" cy="24" r="1.8" fill="#FFFFFF" />
          <Circle cx="36" cy="24" r="1" fill="#171714" />
          <Rect x="18" y="48" width="28" height="3.2" rx="1.6" fill="#8C5230" />
        </Svg>
      );
    case 'tortoise':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E7F5EF" />
          <Rect x="18" y="38" width="7" height="9" rx="3" fill="#65A30D" />
          <Rect x="35" y="38" width="7" height="9" rx="3" fill="#65A30D" />
          <Circle cx="49" cy="37" r="6" fill="#65A30D" />
          <Circle cx="51" cy="35.5" r="1.2" fill="#171714" />
          <Path d="M13 40a18 16 0 0 1 34 0H13z" fill="#047857" />
          <Rect x="11" y="39" width="37" height="4" rx="2" fill="#065F46" />
        </Svg>
      );
    case 'snake':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCEDF0" />
          <Path d="M14 44c0-5 5-8 12-8h14c5 0 8-3 8-7s-3-7-8-7H25" stroke="#15803D" strokeWidth="7.5" strokeLinecap="round" fill="none" />
          <Circle cx="23" cy="22" r="6.2" fill="#16A34A" />
          <Circle cx="21.5" cy="20.5" r="1.3" fill="#171714" />
          <Path d="M17 22.5h-4.5l-2-1.8m2 1.8-2 1.8" stroke="#BE123C" strokeWidth="1.5" strokeLinecap="round" />
        </Svg>
      );
    case 'horse':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#F2EDFD" />
          <Path d="M22 48V24l6-10 4 4 12 7c3 2 4 6 2 9l-5 1-3-3-3 16H22z" fill="#92400E" />
          <Path d="M20 46c-2-10-1-20 7-28" stroke="#451A03" strokeWidth="4.5" strokeLinecap="round" />
          <Circle cx="35" cy="25" r="1.6" fill="#171714" />
          <Circle cx="43.5" cy="30.5" r="1.3" fill="#451A03" />
        </Svg>
      );
  }
};

export const AgeCakeSvg: React.FC<{ age: number; size?: number }> = ({ age, size = 120 }) => (
  <Svg width={size} height={size} viewBox="0 0 120 110" fill="none">
    <Rect x="20" y="64" width="80" height="30" rx="8" fill="#FCF0E9" stroke="#C2410C" strokeWidth="2" />
    <Path d="M20 72c6 6 14 6 20 0 6 6 14 6 20 0 6 6 14 6 20 0 6 6 14 6 20 0" stroke="#C2410C" strokeWidth="2.4" fill="none" />
    <Rect x="36" y="42" width="48" height="24" rx="6" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2" />
    <Rect x="49" y="24" width="4" height="18" rx="2" fill="#0F766E" />
    <Rect x="67" y="24" width="4" height="18" rx="2" fill="#6D28D9" />
    <Path d="M51 16c2 2.5 3 4.5 0 7-3-2.5-2-4.5 0-7z" fill="#F59E0B" />
    <Path d="M69 16c2 2.5 3 4.5 0 7-3-2.5-2-4.5 0-7z" fill="#F59E0B" />
    <SvgText x="60" y="60" textAnchor="middle" fill="#C2410C" fontSize="16" fontWeight="700">
      {String(age)}
    </SvgText>
    <Rect x="12" y="94" width="96" height="6" rx="3" fill="#DDD8CE" />
  </Svg>
);

export const DistanceSvg: React.FC<{ mode: 'this' | 'that' }> = ({ mode }) => (
  <Svg width="100%" height={92} viewBox="0 0 280 86" fill="none">
    <Rect x="1" y="1" width="278" height="84" rx="12" fill="#FAF9F6" stroke="#E8E4DB" />
    <Circle cx="42" cy="28" r="9" fill="#0F766E" />
    <Path d="M28 66c1.5-12 6.5-19 14-19s12.5 7 14 19" fill="#0F766E" />
    <G opacity={mode === 'this' ? 1 : 0.32}>
      <Rect x="86" y="34" width="38" height="32" rx="7" fill="#E7F4F2" stroke="#0F766E" strokeWidth="2" />
      <SvgText x="105" y="54" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="700">
        NEAR
      </SvgText>
    </G>
    <Path d="M134 50H202" stroke={mode === 'that' ? '#C2410C' : '#C8C1B4'} strokeWidth="2" strokeDasharray="5 5" />
    <G opacity={mode === 'that' ? 1 : 0.32}>
      <Rect x="210" y="34" width="44" height="32" rx="7" fill="#FCF0E9" stroke="#C2410C" strokeWidth="2" />
      <SvgText x="232" y="54" textAnchor="middle" fill="#C2410C" fontSize="10" fontWeight="700">
        FAR
      </SvgText>
    </G>
    <SvgText
      x={mode === 'this' ? 105 : 232}
      y="22"
      textAnchor="middle"
      fill={mode === 'this' ? '#0F766E' : '#C2410C'}
      fontSize="12"
      fontWeight="700"
    >
      {mode === 'this' ? 'THIS' : 'THAT'}
    </SvgText>
  </Svg>
);

export const UnitCoverSvg: React.FC<{ code: string }> = ({ code }) => {
  switch (code) {
    case '01':
      return (
        <Svg width={48} height={48} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#E7F4F2" />
          <Rect x="9" y="13" width="22" height="14" rx="5" fill="#0F766E" />
          <Rect x="17" y="21" width="22" height="14" rx="5" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.8" />
          <Circle cx="24" cy="28" r="1.5" fill="#0F766E" />
          <Circle cx="29" cy="28" r="1.5" fill="#0F766E" />
        </Svg>
      );
    case '02':
      return (
        <Svg width={48} height={48} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#E8F3FA" />
          <Circle cx="24" cy="24" r="13" stroke="#0369A1" strokeWidth="2" fill="#FFFFFF" />
          <Ellipse cx="24" cy="24" rx="6" ry="13" stroke="#0369A1" strokeWidth="1.6" />
          <Path d="M11 24h26M14 17h20M14 31h20" stroke="#0369A1" strokeWidth="1.4" />
        </Svg>
      );
    case '03':
      return (
        <Svg width={48} height={48} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#FCF0E9" />
          <Rect x="12" y="25" width="24" height="11" rx="4" fill="#C2410C" />
          <Rect x="16" y="17" width="16" height="9" rx="3" fill="#FFFFFF" stroke="#C2410C" strokeWidth="1.6" />
          <Rect x="23" y="11" width="2" height="6" rx="1" fill="#0F766E" />
          <Circle cx="24" cy="9.5" r="2" fill="#F59E0B" />
        </Svg>
      );
    case '04':
      return (
        <Svg width={48} height={48} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#EFF6E3" />
          <Circle cx="24" cy="14" r="4.5" fill="#4D7C0F" />
          <Path d="M24 18.5V26M15 26h18M15 26v4M33 26v4" stroke="#4D7C0F" strokeWidth="2" strokeLinecap="round" />
          <Circle cx="15" cy="34" r="4" fill="#FFFFFF" stroke="#4D7C0F" strokeWidth="1.8" />
          <Circle cx="33" cy="34" r="4" fill="#FFFFFF" stroke="#4D7C0F" strokeWidth="1.8" />
        </Svg>
      );
    default:
      return (
        <Svg width={48} height={48} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#F2EDFD" />
          <Rect x="10" y="18" width="11" height="12" rx="3.5" fill="#6D28D9" />
          <Path d="M24 24h5" stroke="#6D28D9" strokeWidth="2" strokeDasharray="3 2" />
          <Rect x="31" y="18" width="9" height="12" rx="3.5" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.8" />
        </Svg>
      );
  }
};
