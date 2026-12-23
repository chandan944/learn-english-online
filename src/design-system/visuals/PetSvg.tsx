import React from 'react';

export type PetId =
  | 'cat'
  | 'dog'
  | 'rabbit'
  | 'fish'
  | 'parrot'
  | 'tortoise'
  | 'snake'
  | 'horse';

interface PetSvgProps {
  id: PetId;
  size?: number;
}

/** Minimal editorial flat-vector animal illustrations — zero emojis, zero CDN cost. */
export const PetSvg: React.FC<PetSvgProps> = ({ id, size = 56 }) => {
  switch (id) {
    case 'cat':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#F2F0EA" />
          <path d="M19 30l2-13 9 7h4l9-7 2 13c0 10-6 18-13 18s-13-8-13-18z" fill="#535048" />
          <path d="M22 24l1-4.5 5 3.5M42 24l-1-4.5-5 3.5" fill="#E7C2B8" />
          <circle cx="27" cy="34" r="2.2" fill="#FFFFFF" />
          <circle cx="37" cy="34" r="2.2" fill="#FFFFFF" />
          <circle cx="27" cy="34" r="1.1" fill="#171714" />
          <circle cx="37" cy="34" r="1.1" fill="#171714" />
          <polygon points="32,37 29.5,40 34.5,40" fill="#E09F98" />
          <path d="M21 39h6M37 39h6M21 42l6-1M43 42l-6-1" stroke="#FAF9F6" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
        </svg>
      );
    case 'dog':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#FCF0E9" />
          <ellipse cx="18" cy="31" rx="6" ry="12" transform="rotate(14 18 31)" fill="#8C5230" />
          <ellipse cx="46" cy="31" rx="6" ry="12" transform="rotate(-14 46 31)" fill="#8C5230" />
          <circle cx="32" cy="33" r="14.5" fill="#D29A6C" />
          <ellipse cx="32" cy="40" rx="8.5" ry="6.5" fill="#FAF9F6" />
          <circle cx="26.5" cy="30.5" r="2" fill="#171714" />
          <circle cx="37.5" cy="30.5" r="2" fill="#171714" />
          <ellipse cx="32" cy="37.5" rx="3.4" ry="2.4" fill="#171714" />
          <path d="M28.5 42c1.8 1.8 5.2 1.8 7 0" stroke="#171714" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'rabbit':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#E7F4F2" />
          <ellipse cx="25" cy="20" rx="5" ry="12" fill="#FAF9F6" stroke="#C8C1B4" strokeWidth="1.4" />
          <ellipse cx="39" cy="20" rx="5" ry="12" fill="#FAF9F6" stroke="#C8C1B4" strokeWidth="1.4" />
          <ellipse cx="25" cy="21" rx="2.4" ry="7.5" fill="#F0C7C2" />
          <ellipse cx="39" cy="21" rx="2.4" ry="7.5" fill="#F0C7C2" />
          <circle cx="32" cy="39" r="13.5" fill="#FAF9F6" stroke="#C8C1B4" strokeWidth="1.4" />
          <circle cx="27" cy="36.5" r="1.9" fill="#171714" />
          <circle cx="37" cy="36.5" r="1.9" fill="#171714" />
          <circle cx="32" cy="40.5" r="2.2" fill="#E5989B" />
          <path d="M29 44c1.4 1.3 4.6 1.3 6 0" stroke="#736F65" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'fish':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#E8F3FA" />
          <polygon points="43,32 54,22 54,42" fill="#0284C7" />
          <ellipse cx="29" cy="32" rx="16.5" ry="11.5" fill="#0EA5E9" />
          <path d="M27 21c2.5-4 7-4 9 0" fill="#F59E0B" />
          <path d="M28 43c2.5 3.5 6 3.5 8 0" fill="#F59E0B" />
          <path d="M31 22c-3 6-3 14 0 20" stroke="#FAF9F6" strokeWidth="2.5" opacity="0.7" />
          <circle cx="20.5" cy="29.5" r="2.2" fill="#FFFFFF" />
          <circle cx="20" cy="29.5" r="1.2" fill="#171714" />
          <circle cx="11" cy="22" r="2" fill="#FFFFFF" opacity="0.7" />
          <circle cx="14.5" cy="17" r="1.4" fill="#FFFFFF" opacity="0.6" />
        </svg>
      );
    case 'parrot':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#EFF6E3" />
          <path d="M20 46c0-15 6-27 16-27 6 0 10 4 10 10 0 14-8 23-18 23H20v-6z" fill="#16A34A" />
          <path d="M30 28c6 0 10 5 10 13-6 2-11-1-13-7 0-4 1-6 3-6z" fill="#0284C7" />
          <circle cx="34" cy="25" r="7" fill="#EAB308" />
          <path d="M40.5 24c4.5 0 6.5 3 5 6.5-2.5-.5-4.5-1.8-5.5-4z" fill="#171714" />
          <circle cx="35.5" cy="24" r="1.8" fill="#FFFFFF" />
          <circle cx="36" cy="24" r="1" fill="#171714" />
          <rect x="18" y="48" width="28" height="3.2" rx="1.6" fill="#8C5230" />
        </svg>
      );
    case 'tortoise':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#E7F5EF" />
          <rect x="18" y="38" width="7" height="9" rx="3" fill="#65A30D" />
          <rect x="35" y="38" width="7" height="9" rx="3" fill="#65A30D" />
          <circle cx="49" cy="37" r="6" fill="#65A30D" />
          <circle cx="51" cy="35.5" r="1.2" fill="#171714" />
          <path d="M13 40a18 16 0 0 1 34 0H13z" fill="#047857" />
          <path d="M21 31h18M30 24v16" stroke="#A7F3D0" strokeWidth="1.6" opacity="0.7" />
          <rect x="11" y="39" width="37" height="4" rx="2" fill="#065F46" />
        </svg>
      );
    case 'snake':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#FCEDF0" />
          <path
            d="M14 44c0-5 5-8 12-8h14c5 0 8-3 8-7s-3-7-8-7H25"
            stroke="#15803D"
            strokeWidth="7.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="23" cy="22" r="6.2" fill="#16A34A" />
          <circle cx="21.5" cy="20.5" r="1.3" fill="#171714" />
          <path d="M17 22.5h-4.5l-2-1.8m2 1.8-2 1.8" stroke="#BE123C" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'horse':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="18" fill="#F2EDFD" />
          <path d="M22 48V24l6-10 4 4 12 7c3 2 4 6 2 9l-5 1-3-3-3 16H22z" fill="#92400E" />
          <path d="M20 46c-2-10-1-20 7-28" stroke="#451A03" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="35" cy="25" r="1.6" fill="#171714" />
          <circle cx="43.5" cy="30.5" r="1.3" fill="#451A03" />
        </svg>
      );
  }
};
