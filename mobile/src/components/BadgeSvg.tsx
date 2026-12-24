import React from 'react';
import Svg, { Circle, Path, Polygon, Rect } from 'react-native-svg';

export type BadgeId =
  | 'first_step'
  | 'chapter_ace'
  | 'social_circle'
  | 'chat_spark'
  | 'vocab_collector'
  | 'daily_habit';

/** Minimalist Flat-Vector Streak Flame SVG (zero emojis). */
export const StreakFlameSvg: React.FC<{ active?: boolean; size?: number }> = ({
  active = true,
  size = 24,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12.5 2.5c.8 3.2-.6 5-2.2 6.8C8.8 11 8 12.6 8 14.5a4 4 0 0 0 8 0c0-2-1.1-3.6-2-5.1-.5 1.1-1.3 1.8-2.2 2 .8-2.5 1.2-5.4.7-8.9z"
      fill={active ? '#EA580C' : '#C8C1B4'}
    />
    <Circle cx="12" cy="15.2" r="2" fill={active ? '#FDE047' : '#E6E2D9'} />
  </Svg>
);

/** Hexagonal Achievement Badges for Profile & Gamification Milestones. */
export const AchievementBadgeSvg: React.FC<{
  id: BadgeId;
  unlocked: boolean;
  size?: number;
}> = ({ id, unlocked, size = 48 }) => {
  const fill = unlocked
    ? id === 'first_step'
      ? '#0F766E'
      : id === 'chapter_ace'
      ? '#4D7C0F'
      : id === 'social_circle'
      ? '#6D28D9'
      : id === 'chat_spark'
      ? '#0369A1'
      : id === 'vocab_collector'
      ? '#C2410C'
      : '#BE123C'
    : '#DDD8CE';

  const bg = unlocked ? '#FFFFFF' : '#F2F0EA';

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <Rect width="64" height="64" rx="16" fill={bg} stroke={fill} strokeWidth="2.2" />
      <Polygon points="32,10 49,20 49,44 32,54 15,44 15,20" fill={fill} />
      {id === 'first_step' && (
        <Path d="M23 33l6 6 12-13" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {id === 'chapter_ace' && (
        <Polygon points="32,20 35,28 43,28 37,33 39,41 32,36 25,41 27,33 21,28 29,28" fill="#FDE047" />
      )}
      {id === 'social_circle' && (
        <Path d="M23 38c1.5-4 4-6 9-6s7.5 2 9 6M32 28a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      )}
      {id === 'chat_spark' && (
        <Path d="M21 25h22v12H31l-7 5v-5h-3z" fill="#FFFFFF" />
      )}
      {id === 'vocab_collector' && (
        <Path d="M22 22h9l3 3v15h-12zM42 22h-9l-3 3v15h12z" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
      )}
      {id === 'daily_habit' && (
        <Circle cx="32" cy="32" r="8" stroke="#FFFFFF" strokeWidth="3" />
      )}
    </Svg>
  );
};
