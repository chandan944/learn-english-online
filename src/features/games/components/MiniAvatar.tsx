import React from 'react';
import type { AvatarId } from '../types';

interface MiniAvatarProps {
  id: AvatarId;
  size?: number;
}

/** Minimal geometric flat SVG portraits — zero emojis, zero external image requests. */
export const MiniAvatar: React.FC<MiniAvatarProps> = ({ id, size = 44 }) => {
  switch (id) {
    case 'maya':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#E7F4F2" />
          <path d="M12 42c1.2-7.5 6-11 12-11s10.8 3.5 12 11" fill="#0F766E" />
          <path d="M15 21c0-6 4-10.5 9-10.5s9 4.5 9 10.5v5c0 2-1.5 3.5-3 4h-12c-1.5-.5-3-2-3-4v-5z" fill="#1F2937" />
          <circle cx="24" cy="22.5" r="7.2" fill="#E6B89C" />
          <circle cx="21.5" cy="22.2" r="1" fill="#171714" />
          <circle cx="26.5" cy="22.2" r="1" fill="#171714" />
          <path d="M21.5 25.5c1.3 1.2 3.7 1.2 5 0" stroke="#7C4F38" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'devon':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#F2EDFD" />
          <path d="M11 42c1.4-7.5 6.4-11 13-11s11.6 3.5 13 11" fill="#6D28D9" />
          <circle cx="24" cy="22.5" r="7.6" fill="#9D6B53" />
          <path d="M16.5 20.5c0-5 3.4-8.5 7.5-8.5s7.5 3.5 7.5 8.5c-2.2-2-12.8-2-15 0z" fill="#171714" />
          <circle cx="21.4" cy="22.5" r="1" fill="#171714" />
          <circle cx="26.6" cy="22.5" r="1" fill="#171714" />
          <path d="M21.7 25.7c1.4 1.1 3.2 1.1 4.6 0" stroke="#533223" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'priya':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#FCF0E9" />
          <path d="M12 42c1.2-7.5 6-11 12-11s10.8 3.5 12 11" fill="#C2410C" />
          <path d="M15.5 21.5c0-5.8 3.8-10.2 8.5-10.2s8.5 4.4 8.5 10.2v7.5h-17v-7.5z" fill="#231D1A" />
          <circle cx="24" cy="22.5" r="7" fill="#C88B65" />
          <circle cx="21.6" cy="22.2" r="1" fill="#171714" />
          <circle cx="26.4" cy="22.2" r="1" fill="#171714" />
          <circle cx="24" cy="19.6" r="0.8" fill="#BE123C" />
          <path d="M21.8 25.4c1.2 1.1 3.2 1.1 4.4 0" stroke="#6E412A" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'lucas':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#E8F3FA" />
          <path d="M11 42c1.4-7.5 6.4-11 13-11s11.6 3.5 13 11" fill="#0369A1" />
          <circle cx="24" cy="22.5" r="7.4" fill="#F0C9B0" />
          <path d="M16.6 20c.8-5.2 4-8.4 7.8-8.4 4.2 0 7 2.8 7 8-2.6-2.4-10.5-2.6-14.8.4z" fill="#7C5230" />
          <rect x="18.8" y="20.6" width="4.4" height="3.2" rx="1.2" stroke="#171714" strokeWidth="1.2" />
          <rect x="24.8" y="20.6" width="4.4" height="3.2" rx="1.2" stroke="#171714" strokeWidth="1.2" />
          <path d="M23.2 22.1h1.6" stroke="#171714" strokeWidth="1.2" />
          <path d="M21.8 26c1.2 1 3.2 1 4.4 0" stroke="#8C5E44" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
};
