import React from 'react';
import Svg, { Circle, Ellipse, Path, Polygon, Rect } from 'react-native-svg';

export type ObjectId =
  | 'wallet'
  | 'keys'
  | 'bottle'
  | 'apple'
  | 'sandwich'
  | 'phone'
  | 'camera'
  | 'earphones'
  | 'tablet'
  | 'laptop'
  | 'notebook'
  | 'umbrella'
  | 'glasses'
  | 'watch'
  | 'passport'
  | 'book';

/** 16 editorial flat-vector Everyday Object illustrations — zero emojis, 100% offline. */
export const ObjectSvg: React.FC<{ id: ObjectId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'wallet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCF0E9" />
          <Rect x="13" y="20" width="38" height="27" rx="6" fill="#C2410C" />
          <Path d="M18 20l4-6h20l4 6" fill="#0F766E" />
          <Rect x="34" y="29" width="19" height="9" rx="3" fill="#9A3412" />
          <Circle cx="40" cy="33.5" r="2.2" fill="#FDE68A" />
        </Svg>
      );
    case 'keys':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#EFF6E3" />
          <Circle cx="24" cy="24" r="9" stroke="#D97706" strokeWidth="4" />
          <Path d="M30 30L48 48M43 43l-4 4M38 38l-4 4" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="21" cy="23" r="10" stroke="#0F766E" strokeWidth="2" opacity={0.5} />
        </Svg>
      );
    case 'bottle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E8F3FA" />
          <Rect x="27" y="10" width="10" height="6" rx="2" fill="#0369A1" />
          <Path d="M26 16h12l4 8v24a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6V24l4-8z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
          <Rect x="22" y="31" width="20" height="10" fill="#0284C7" opacity={0.65} />
        </Svg>
      );
    case 'apple':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCEDF0" />
          <Path d="M32 22c-10-4-17 4-15 16 2 10 8 15 15 12 7 3 13-2 15-12 2-12-5-20-15-16z" fill="#E11D48" />
          <Path d="M32 21v-7" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <Ellipse cx="38" cy="15" rx="6" ry="3.5" rotation={-25} origin="38, 15" fill="#16A34A" />
          <Path d="M24 29c-2 4-2 8 0 11" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity={0.5} />
        </Svg>
      );
    case 'sandwich':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#EFF6E3" />
          <Polygon points="12,42 36,16 54,42" fill="#EAB308" stroke="#A16207" strokeWidth="2" />
          <Path d="M12 42h42v4H12z" fill="#D97706" />
          <Path d="M14 37h38" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M16 33h34" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'phone':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#F2F0EA" />
          <Rect x="20" y="10" width="24" height="44" rx="5" fill="#171714" />
          <Rect x="23" y="15" width="18" height="31" rx="2" fill="#E7F4F2" />
          <Circle cx="32" cy="49.5" r="1.8" fill="#FAF9F6" />
          <Rect x="26" y="22" width="12" height="5" rx="2" fill="#0F766E" />
          <Rect x="26" y="30" width="9" height="4" rx="2" fill="#C2410C" opacity={0.75} />
        </Svg>
      );
    case 'camera':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#F2EDFD" />
          <Path d="M23 20l3-5h12l3 5" fill="#535048" />
          <Rect x="12" y="20" width="40" height="28" rx="6" fill="#1F2937" />
          <Circle cx="32" cy="34" r="9.5" fill="#FAF9F6" />
          <Circle cx="32" cy="34" r="6" fill="#6D28D9" />
          <Circle cx="34" cy="32" r="2" fill="#FFFFFF" opacity={0.8} />
          <Circle cx="44" cy="26" r="2.2" fill="#F59E0B" />
        </Svg>
      );
    case 'earphones':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E7F4F2" />
          <Path d="M18 35V30a14 14 0 0 1 28 0v5" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" fill="none" />
          <Rect x="13" y="31" width="9" height="16" rx="4.5" fill="#171714" />
          <Rect x="42" y="31" width="9" height="16" rx="4.5" fill="#171714" />
        </Svg>
      );
    case 'tablet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E8F3FA" />
          <Rect x="15" y="11" width="34" height="42" rx="5" fill="#1F2937" />
          <Rect x="19" y="16" width="26" height="30" rx="2" fill="#FFFFFF" />
          <Rect x="22" y="20" width="20" height="8" rx="2" fill="#0369A1" opacity={0.25} />
          <Rect x="22" y="31" width="14" height="4" rx="2" fill="#DDD8CE" />
          <Circle cx="32" cy="49.2" r="1.4" fill="#FAF9F6" />
        </Svg>
      );
    case 'laptop':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#F2F0EA" />
          <Rect x="15" y="16" width="34" height="24" rx="4" fill="#171714" />
          <Rect x="18" y="19" width="28" height="18" rx="2" fill="#E7F4F2" />
          <Path d="M10 42h44l-3 5H13l-3-5z" fill="#736F65" />
          <Rect x="27" y="42" width="10" height="2" rx="1" fill="#FAF9F6" />
        </Svg>
      );
    case 'notebook':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#FCF0E9" />
          <Rect x="18" y="12" width="30" height="40" rx="4" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2" />
          <Rect x="18" y="12" width="7" height="40" rx="2" fill="#C2410C" />
          <Path d="M29 22h14M29 29h14M29 36h10" stroke="#DDD8CE" strokeWidth="2.2" strokeLinecap="round" />
        </Svg>
      );
    case 'umbrella':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#F2EDFD" />
          <Path d="M12 34a20 18 0 0 1 40 0H12z" fill="#6D28D9" />
          <Path d="M32 16v30a4 4 0 0 0 8 0" stroke="#171714" strokeWidth="3" strokeLinecap="round" fill="none" />
          <Path d="M22 34a10 18 0 0 1 20 0" fill="#8B5CF6" opacity={0.5} />
        </Svg>
      );
    case 'glasses':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E7F5EF" />
          <Rect x="10" y="25" width="18" height="14" rx="6" fill="#FFFFFF" stroke="#171714" strokeWidth="2.8" />
          <Rect x="36" y="25" width="18" height="14" rx="6" fill="#FFFFFF" stroke="#171714" strokeWidth="2.8" />
          <Path d="M28 31h8" stroke="#171714" strokeWidth="2.8" />
        </Svg>
      );
    case 'watch':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#F2F0EA" />
          <Rect x="25" y="10" width="14" height="44" rx="4" fill="#535048" />
          <Circle cx="32" cy="32" r="13" fill="#FFFFFF" stroke="#171714" strokeWidth="2.6" />
          <Path d="M32 24v8l5 3" stroke="#C2410C" strokeWidth="2.4" strokeLinecap="round" />
        </Svg>
      );
    case 'passport':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E8F3FA" />
          <Rect x="17" y="11" width="30" height="42" rx="4" fill="#1E3A8A" />
          <Circle cx="32" cy="29" r="8" stroke="#FDE68A" strokeWidth="1.8" fill="none" />
          <Ellipse cx="32" cy="29" rx="3.8" ry="8" stroke="#FDE68A" strokeWidth="1.4" fill="none" />
          <Path d="M24 29h16M25 43h14" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'book':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="18" fill="#E7F4F2" />
          <Rect x="16" y="12" width="32" height="40" rx="4" fill="#0F766E" />
          <Rect x="21" y="12" width="4" height="40" fill="#115E59" />
          <Rect x="29" y="21" width="13" height="5" rx="2" fill="#FAF9F6" opacity={0.9} />
          <Rect x="29" y="29" width="9" height="3" rx="1.5" fill="#FAF9F6" opacity={0.6} />
        </Svg>
      );
  }
};
