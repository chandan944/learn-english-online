import React from 'react';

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

interface FlagSvgProps {
  code: CountryCode;
  width?: number;
  height?: number;
}

/** Crisp, accurate flat-vector SVG flags — zero CDN cost, sharp at any DPI. */
export const FlagSvg: React.FC<FlagSvgProps> = ({ code, width = 54, height = 36 }) => {
  const wrap = (children: React.ReactNode) => (
    <svg
      width={width}
      height={height}
      viewBox="0 0 60 40"
      className="flag-svg"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`fc-${code}`}>
          <rect width="60" height="40" rx="5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#fc-${code})`}>{children}</g>
      <rect
        x="0.5"
        y="0.5"
        width="59"
        height="39"
        rx="4.5"
        fill="none"
        stroke="rgba(23,23,20,0.12)"
      />
    </svg>
  );

  switch (code) {
    case 'in':
      return wrap(
        <>
          <rect width="60" height="13.4" fill="#FF9933" />
          <rect y="13.3" width="60" height="13.4" fill="#FFFFFF" />
          <rect y="26.6" width="60" height="13.4" fill="#138808" />
          <circle cx="30" cy="20" r="4.6" fill="none" stroke="#000080" strokeWidth="1.2" />
          <circle cx="30" cy="20" r="1.2" fill="#000080" />
        </>
      );
    case 'jp':
      return wrap(
        <>
          <rect width="60" height="40" fill="#FFFFFF" />
          <circle cx="30" cy="20" r="10.5" fill="#BC002D" />
        </>
      );
    case 'fr':
      return wrap(
        <>
          <rect width="20" height="40" fill="#002654" />
          <rect x="20" width="20" height="40" fill="#FFFFFF" />
          <rect x="40" width="20" height="40" fill="#CE1126" />
        </>
      );
    case 'de':
      return wrap(
        <>
          <rect width="60" height="13.4" fill="#171714" />
          <rect y="13.3" width="60" height="13.4" fill="#DD0000" />
          <rect y="26.6" width="60" height="13.4" fill="#FFCE00" />
        </>
      );
    case 'it':
      return wrap(
        <>
          <rect width="20" height="40" fill="#009246" />
          <rect x="20" width="20" height="40" fill="#FFFFFF" />
          <rect x="40" width="20" height="40" fill="#CE2B37" />
        </>
      );
    case 'es':
      return wrap(
        <>
          <rect width="60" height="10" fill="#AA151B" />
          <rect y="10" width="60" height="20" fill="#F1BF00" />
          <rect y="30" width="60" height="10" fill="#AA151B" />
          <rect x="13" y="15" width="7" height="10" rx="2" fill="#AA151B" opacity="0.85" />
          <rect x="14.5" y="17" width="4" height="5" rx="1" fill="#F1BF00" />
        </>
      );
    case 'br':
      return wrap(
        <>
          <rect width="60" height="40" fill="#009C3B" />
          <polygon points="30,5 54,20 30,35 6,20" fill="#FFDF00" />
          <circle cx="30" cy="20" r="7.5" fill="#002776" />
          <path d="M23 19c4-2 10-2 14 2" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
        </>
      );
    case 'ca':
      return wrap(
        <>
          <rect width="15" height="40" fill="#D80621" />
          <rect x="15" width="30" height="40" fill="#FFFFFF" />
          <rect x="45" width="15" height="40" fill="#D80621" />
          <path
            d="M30 10l2.2 5.4 4.4-1.2-1.6 4.4 3.4 2.2-2.6 1.4.4 3-3.2-.6v4.6h-6v-4.6l-3.2.6.4-3-2.6-1.4 3.4-2.2-1.6-4.4 4.4 1.2L30 10z"
            fill="#D80621"
          />
        </>
      );
    case 'gb':
      return wrap(
        <>
          <rect width="60" height="40" fill="#012169" />
          <path d="M0 0L60 40M60 0L0 40" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3.2" />
          <path d="M30 0V40M0 20H60" stroke="#FFFFFF" strokeWidth="10" />
          <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="6" />
        </>
      );
    case 'us':
      return wrap(
        <>
          <rect width="60" height="40" fill="#FFFFFF" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} y={i * 6.15} width="60" height="3.1" fill="#B22234" />
          ))}
          <rect width="26" height="21.5" fill="#3C3B6E" />
          {[4, 10, 16, 22].map((cx) =>
            [4.5, 10.5, 16.5].map((cy) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.15" fill="#FFFFFF" />
            ))
          )}
        </>
      );
    case 'ch':
      return wrap(
        <>
          <rect width="60" height="40" fill="#DA291C" />
          <rect x="25.5" y="9" width="9" height="22" fill="#FFFFFF" />
          <rect x="19" y="15.5" width="22" height="9" fill="#FFFFFF" />
        </>
      );
    case 'kr':
      return wrap(
        <>
          <rect width="60" height="40" fill="#FFFFFF" />
          <path d="M22 20a8 8 0 0 1 16 0z" fill="#CD2E3A" />
          <path d="M22 20a8 8 0 0 0 16 0z" fill="#0047A0" />
          <g stroke="#171714" strokeWidth="1.6">
            <path d="M10 10l5-5M12 12l5-5M14 14l5-5" />
            <path d="M45 26l5 5M43 28l5 5M41 30l5 5" />
          </g>
        </>
      );
  }
};
