import React from 'react';

export interface IconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

const baseProps = (size: number, strokeWidth: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true as const,
});

/** Learn English online geometric brand mark — two balanced dialogue cards interlocking */
export const BrandMark: React.FC<{ size?: number; className?: string }> = ({
  size = 28,
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect width="32" height="32" rx="9" fill="currentColor" />
    <path
      d="M9 11.5C9 10.119 10.119 9 11.5 9H18.5C19.881 9 21 10.119 21 11.5V15.5C21 16.881 19.881 18 18.5 18H13.5L9.5 21.5V18V11.5Z"
      fill="#FAF9F6"
    />
    <rect x="17" y="15" width="6" height="6" rx="2.2" fill="#0F766E" stroke="#171714" strokeWidth="1.5" />
    <circle cx="13" cy="13.5" r="1.2" fill="#171714" />
    <circle cx="16.6" cy="13.5" r="1.2" fill="#171714" />
  </svg>
);

export const IconRoute: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <circle cx="6" cy="18" r="2.5" />
    <circle cx="18" cy="6" r="2.5" />
    <path d="M8.5 18H12a3.5 3.5 0 0 0 3.5-3.5V9.5A3.5 3.5 0 0 1 19 6h-1" />
  </svg>
);

export const IconPuzzle: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M10 4a2 2 0 1 1 4 0v1.5h4.5A1.5 1.5 0 0 1 20 7v4h-1.5a2 2 0 1 0 0 4H20v4a1.5 1.5 0 0 1-1.5 1.5H14V19a2 2 0 1 0-4 0v1.5H5.5A1.5 1.5 0 0 1 4 19v-4.5h1.5a2 2 0 1 0 0-4H4V7a1.5 1.5 0 0 1 1.5-1.5H10V4z" />
  </svg>
);

export const IconUsers: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <circle cx="9.5" cy="8.5" r="3.25" />
    <path d="M3.5 19.5c0-3.1 2.6-5.2 6-5.2s6 2.1 6 5.2" />
    <circle cx="17" cy="9.5" r="2.5" />
    <path d="M17 14.5c2.2 0 3.8 1.4 3.8 3.8" />
  </svg>
);

export const IconMessage: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5v-7z" />
  </svg>
);

export const IconBook: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16H7a2.5 2.5 0 0 0-2.5 2.5v-16z" />
    <path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5" />
    <path d="M9 7.5h6.5M9 11h4.5" />
  </svg>
);

export const IconSearch: React.FC<IconProps> = ({ size = 16, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.2 4.2" />
  </svg>
);

export const IconClose: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const IconArrowRight: React.FC<IconProps> = ({ size = 16, strokeWidth = 1.85, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5" />
  </svg>
);

export const IconChevronRight: React.FC<IconProps> = ({ size = 15, strokeWidth = 1.85, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const IconChevronDown: React.FC<IconProps> = ({ size = 15, strokeWidth = 1.85, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const IconGrid: React.FC<IconProps> = ({ size = 16, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </svg>
);

export const IconListPath: React.FC<IconProps> = ({ size = 16, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <circle cx="6.5" cy="6.5" r="2" />
    <circle cx="6.5" cy="17.5" r="2" />
    <path d="M6.5 8.5v7M11.5 6.5H20M11.5 12H18M11.5 17.5H20" />
  </svg>
);

export const IconMenu: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconLock: React.FC<IconProps> = ({ size = 14, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ size = 14, strokeWidth = 2.2, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IconPlay: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M7.5 5.2v13.6c0 .8.88 1.28 1.56.86l10.6-6.8a1.02 1.02 0 0 0 0-1.72l-10.6-6.8c-.68-.42-1.56.06-1.56.86z" />
  </svg>
);

/* Game-mechanic icons */
export const IconBlocks: React.FC<IconProps> = ({ size = 14, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <rect x="3.5" y="7" width="8" height="10" rx="1.8" />
    <path d="M11.5 10.5H13a1.5 1.5 0 0 1 0 3h-1.5" />
    <rect x="13" y="7" width="7.5" height="10" rx="1.8" />
  </svg>
);

export const IconMorph: React.FC<IconProps> = ({ size = 14, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M4 12h4M16 12h4" />
    <path d="m10 8-3 4 3 4M14 8l3 4-3 4" />
  </svg>
);

export const IconFlow: React.FC<IconProps> = ({ size = 14, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <rect x="3" y="9" width="5" height="6" rx="1.2" />
    <rect x="16" y="4" width="5" height="5" rx="1.2" />
    <rect x="16" y="15" width="5" height="5" rx="1.2" />
    <path d="M8 12h3c1.5 0 1.5-5.5 3.5-5.5H16M11 12c1.5 0 1.5 5.5 3.5 5.5H16" />
  </svg>
);

export const IconHeadphones: React.FC<IconProps> = ({ size = 14, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
    <rect x="3.5" y="12.5" width="4" height="6.5" rx="1.5" />
    <rect x="16.5" y="12.5" width="4" height="6.5" rx="1.5" />
  </svg>
);

export const IconLayers: React.FC<IconProps> = ({ size = 14, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4z" />
    <path d="m3.5 13 8.5 4.5 8.5-4.5" />
    <path d="m3.5 17 8.5 4.5 8.5-4.5" />
  </svg>
);

export const IconPen: React.FC<IconProps> = ({ size = 14, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M15.5 4.5 19.5 8.5 9 19H5v-4L15.5 4.5z" />
    <path d="m13.5 6.5 4 4" />
  </svg>
);

export const IconVolume: React.FC<IconProps> = ({ size = 15, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M4.5 9.5H8l4.5-4v13L8 14.5H4.5z" />
    <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
  </svg>
);

/* Chapter emblems — clean geometric icons matching stroke system */
export const IconWave: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <circle cx="12" cy="12" r="8" />
    <path d="M8.5 12.5c1.2 1.8 5.8 1.8 7 0" />
    <circle cx="9.25" cy="9.75" r="0.75" fill="currentColor" stroke="none" />
    <circle cx="14.75" cy="9.75" r="0.75" fill="currentColor" stroke="none" />
  </svg>
);

export const IconClock: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3.2 2" />
  </svg>
);

export const IconHelpCircle: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.6 9.5a2.4 2.4 0 0 1 4.6.9c0 1.6-2.2 2-2.2 3.3" />
    <circle cx="12" cy="16.75" r="0.85" fill="currentColor" stroke="none" />
  </svg>
);

export const IconCompass: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <circle cx="12" cy="12" r="8.5" />
    <polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" />
  </svg>
);

export const IconHome: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M4 11.2 12 4.5l8 6.7V19a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 19v-7.8z" />
    <path d="M9.5 20.5V14h5v6.5" />
  </svg>
);

export const IconActivity: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M3.5 12h3.5l2.6-6.5 4.6 13 2.8-6.5h3.5" />
  </svg>
);

export const IconSpark: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M12 3.5l2.1 5.9L20 11.5l-5.9 2.1L12 19.5l-2.1-5.9L4 11.5l5.9-2.1L12 3.5z" />
  </svg>
);

export const IconUser: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <circle cx="12" cy="8.5" r="3.5" />
    <path d="M5 19.5c0-3.4 3.1-5.5 7-5.5s7 2.1 7 5.5" />
  </svg>
);

export const IconFileText: React.FC<IconProps> = ({ size = 16, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M6.5 3.5h7.5l4.5 4.5v11a1.5 1.5 0 0 1-1.5 1.5h-10.5A1.5 1.5 0 0 1 5 19V5A1.5 1.5 0 0 1 6.5 3.5z" />
    <path d="M13.5 3.5v5h5M8.5 12.5h7M8.5 16h5" />
  </svg>
);

export const IconExternal: React.FC<IconProps> = ({ size = 14, strokeWidth = 1.75, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M14 5h5v5M19 5l-8 8" />
    <path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
  </svg>
);

export const IconArrowLeft: React.FC<IconProps> = ({ size = 18, strokeWidth = 1.85, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M19 12H5M10.5 6.5 5 12l5.5 5.5" />
  </svg>
);

export const IconSend: React.FC<IconProps> = ({ size = 17, strokeWidth = 1.85, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="m21 3-9.5 18-2.8-7.7L1 10.5 21 3z" />
    <path d="M21 3 8.7 13.3" />
  </svg>
);

export const IconPlus: React.FC<IconProps> = ({ size = 16, strokeWidth = 2, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconDownload: React.FC<IconProps> = ({ size = 15, strokeWidth = 1.8, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M12 4v11m0 0-4-4m4 4 4-4" />
    <path d="M4.5 17.5V19a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-1.5" />
  </svg>
);

export const IconLogOut: React.FC<IconProps> = ({ size = 15, strokeWidth = 1.8, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M9 20H5.5A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4H9" />
    <path d="m16 16 4-4-4-4M20 12H9" />
  </svg>
);

export const IconShield: React.FC<IconProps> = ({ size = 14, strokeWidth = 1.8, className }) => (
  <svg {...baseProps(size, strokeWidth, className)}>
    <path d="M12 3.5 5.5 6.2v5.3c0 4.2 2.8 7.8 6.5 9 3.7-1.2 6.5-4.8 6.5-9V6.2L12 3.5z" />
    <path d="m9.5 12.2 1.8 1.8 3.4-3.6" />
  </svg>
);

export const IconProgressRing: React.FC<{
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
}> = ({ progress, size = 20, strokeWidth = 2.2, color = 'currentColor' }) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - clamped);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--border-default)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
};
