import React, { memo } from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type AvatarId = 'maya' | 'devon' | 'priya' | 'lucas' | 'nora' | 'arun';

export const ALL_AVATARS: AvatarId[] = ['maya', 'devon', 'priya', 'lucas', 'nora', 'arun'];

export const AvatarSvg: React.FC<{ id: AvatarId; size?: number }> = memo(({ id, size = 44 }) => {
  switch (id) {
    case 'maya':
      return (
        <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#E7F4F2" />
          <Path d="M12 42c1.2-7.5 6-11 12-11s10.8 3.5 12 11" fill="#0F766E" />
          <Path d="M15 21c0-6 4-10.5 9-10.5s9 4.5 9 10.5v5c0 2-1.5 3.5-3 4h-12c-1.5-.5-3-2-3-4v-5z" fill="#1F2937" />
          <Circle cx="24" cy="22.5" r="7.2" fill="#E6B89C" />
          <Circle cx="21.5" cy="22.2" r="1.1" fill="#171714" />
          <Circle cx="26.5" cy="22.2" r="1.1" fill="#171714" />
          <Path d="M21.5 25.5c1.3 1.2 3.7 1.2 5 0" fill="none" stroke="#7C4F38" strokeWidth="1.3" strokeLinecap="round" />
        </Svg>
      );
    case 'devon':
      return (
        <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#F2EDFD" />
          <Path d="M11 42c1.4-7.5 6.4-11 13-11s11.6 3.5 13 11" fill="#6D28D9" />
          <Circle cx="24" cy="22.5" r="7.6" fill="#9D6B53" />
          <Path d="M16.5 20.5c0-5 3.4-8.5 7.5-8.5s7.5 3.5 7.5 8.5c-2.2-2-12.8-2-15 0z" fill="#171714" />
          <Circle cx="21.4" cy="22.5" r="1.1" fill="#171714" />
          <Circle cx="26.6" cy="22.5" r="1.1" fill="#171714" />
          <Path d="M21.7 25.7c1.4 1.1 3.2 1.1 4.6 0" fill="none" stroke="#533223" strokeWidth="1.3" strokeLinecap="round" />
        </Svg>
      );
    case 'priya':
      return (
        <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#FCF0E9" />
          <Path d="M12 42c1.2-7.5 6-11 12-11s10.8 3.5 12 11" fill="#C2410C" />
          <Path d="M15.5 21.5c0-5.8 3.8-10.2 8.5-10.2s8.5 4.4 8.5 10.2v7.5h-17v-7.5z" fill="#231D1A" />
          <Circle cx="24" cy="22.5" r="7" fill="#C88B65" />
          <Circle cx="21.6" cy="22.2" r="1.1" fill="#171714" />
          <Circle cx="26.4" cy="22.2" r="1.1" fill="#171714" />
          <Circle cx="24" cy="19.6" r="0.8" fill="#BE123C" />
          <Path d="M21.8 25.4c1.2 1.1 3.2 1.1 4.4 0" fill="none" stroke="#6E412A" strokeWidth="1.3" strokeLinecap="round" />
        </Svg>
      );
    case 'lucas':
      return (
        <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#E8F3FA" />
          <Path d="M11 42c1.4-7.5 6.4-11 13-11s11.6 3.5 13 11" fill="#0369A1" />
          <Circle cx="24" cy="22.5" r="7.4" fill="#F0C9B0" />
          <Path d="M16.6 20c.8-5.2 4-8.4 7.8-8.4 4.2 0 7 2.8 7 8-2.6-2.4-10.5-2.6-14.8.4z" fill="#7C5230" />
          <Rect x="18.8" y="20.6" width="4.4" height="3.2" rx="1.2" fill="none" stroke="#171714" strokeWidth="1.2" />
          <Rect x="24.8" y="20.6" width="4.4" height="3.2" rx="1.2" fill="none" stroke="#171714" strokeWidth="1.2" />
          <Path d="M23.2 22.1h1.6" fill="none" stroke="#171714" strokeWidth="1.2" />
          <Path d="M21.8 26c1.2 1 3.2 1 4.4 0" fill="none" stroke="#8C5E44" strokeWidth="1.3" strokeLinecap="round" />
        </Svg>
      );
    case 'nora':
      return (
        <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#EFF6E3" />
          <Path d="M12 42c1.2-7.5 6-11 12-11s10.8 3.5 12 11" fill="#4D7C0F" />
          <Path d="M16 20c0-5.4 3.6-9.5 8-9.5s8 4.1 8 9.5v8.5h-16V20z" fill="#5A3921" />
          <Circle cx="24" cy="22.5" r="7" fill="#EAC3A8" />
          <Circle cx="21.5" cy="22.2" r="1.1" fill="#171714" />
          <Circle cx="26.5" cy="22.2" r="1.1" fill="#171714" />
          <Path d="M21.8 25.5c1.2 1.1 3.2 1.1 4.4 0" fill="none" stroke="#8C5E44" strokeWidth="1.3" strokeLinecap="round" />
        </Svg>
      );
    case 'arun':
      return (
        <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <Rect width="48" height="48" rx="14" fill="#FCEDF0" />
          <Path d="M11 42c1.4-7.5 6.4-11 13-11s11.6 3.5 13 11" fill="#BE123C" />
          <Circle cx="24" cy="22.5" r="7.4" fill="#BC815C" />
          <Path d="M16.5 20.5c.6-5.2 3.8-8.6 7.5-8.6 4.1 0 7.1 3.1 7.4 8.2-2.2-2.6-11.6-2.8-14.9.4z" fill="#1A1817" />
          <Circle cx="21.5" cy="22.3" r="1.1" fill="#171714" />
          <Circle cx="26.5" cy="22.3" r="1.1" fill="#171714" />
          <Path d="M21.8 25.8c1.3 1.1 3.1 1.1 4.4 0" fill="none" stroke="#5A3623" strokeWidth="1.3" strokeLinecap="round" />
        </Svg>
      );
  }
});
