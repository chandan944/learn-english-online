import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

const NumTile: React.FC<{
  size: number;
  label: string;
  bg: string;
  fg: string;
  dots?: number;
}> = ({ size, label, bg, fg, dots = 0 }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    <Rect x="7" y="7" width="50" height="50" rx="12" fill="#FFFFFF" stroke={fg} strokeWidth="2.5" />
    <SvgText
      x="32"
      y={dots > 0 ? 35 : 41}
      textAnchor="middle"
      fontSize={label.length >= 4 ? '14' : label.length === 3 ? '18' : '24'}
      fontWeight="800"
      fill={fg}
    >
      {label}
    </SvgText>
    {dots > 0 &&
      Array.from({ length: Math.min(dots, 5) }, (_, i) => {
        const total = Math.min(dots, 5);
        const startX = 32 - ((total - 1) * 8) / 2;
        return <Circle key={i} cx={startX + i * 8} cy="47" r="2.6" fill={fg} />;
      })}
  </Svg>
);

const DayTile: React.FC<{
  size: number;
  label: string;
  headColor: string;
  sub?: string;
}> = ({ size, label, headColor, sub }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
    <Rect x="10" y="12" width="44" height="42" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
    <Rect x="10" y="12" width="44" height="13" rx="6" fill={headColor} />
    <Circle cx="21" cy="11" r="2.5" fill="#1E293B" />
    <Circle cx="43" cy="11" r="2.5" fill="#1E293B" />
    <SvgText
      x="32"
      y={sub ? 39 : 43}
      textAnchor="middle"
      fontSize={label.length > 3 ? '12.5' : '15'}
      fontWeight="800"
      fill="#171714"
    >
      {label}
    </SvgText>
    {sub ? (
      <SvgText x="32" y="50" textAnchor="middle" fontSize="8" fontWeight="700" fill={headColor}>
        {sub}
      </SvgText>
    ) : null}
  </Svg>
);

const ClockTile: React.FC<{
  size: number;
  bg: string;
  ring: string;
  hAngle: number;
  mAngle: number;
  badge?: string;
  night?: boolean;
}> = ({ size, bg, ring, hAngle, mAngle, badge, night }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    <Circle cx="32" cy="32" r="20" fill={night ? '#1E293B' : '#FFFFFF'} stroke={ring} strokeWidth="3.5" />
    <Line
      x1="32"
      y1="32"
      x2={32 + Math.sin((hAngle * Math.PI) / 180) * 10}
      y2={32 - Math.cos((hAngle * Math.PI) / 180) * 10}
      stroke={night ? '#F8FAFC' : '#171714'}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <Line
      x1="32"
      y1="32"
      x2={32 + Math.sin((mAngle * Math.PI) / 180) * 14}
      y2={32 - Math.cos((mAngle * Math.PI) / 180) * 14}
      stroke={ring}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <Circle cx="32" cy="32" r="3" fill={ring} />
    {badge ? (
      <>
        <Rect x="16" y="47" width="32" height="12" rx="6" fill={ring} />
        <SvgText x="32" y="55.5" textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#FFFFFF">
          {badge}
        </SvgText>
      </>
    ) : null}
  </Svg>
);

const FreqTile: React.FC<{ size: number; filled: number; color: string; pct: string }> = ({
  size,
  filled,
  color,
  pct,
}) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
    {[0, 1, 2, 3].map((i) => (
      <Rect
        key={i}
        x={12 + i * 11}
        y={34 - i * 5}
        width="8"
        height={14 + i * 5}
        rx="2.5"
        fill={i < filled ? color : '#CBD5E1'}
      />
    ))}
    <SvgText x="32" y="18" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={color}>
      {pct}
    </SvgText>
  </Svg>
);

const PortraitTile: React.FC<{
  size: number;
  bg: string;
  hair: string;
  shirt: string;
  glasses?: boolean;
  hat?: string;
  bow?: boolean;
  mustache?: boolean;
  pacifier?: boolean;
  double?: boolean;
}> = ({ size, bg, hair, shirt, glasses, hat, bow, mustache, pacifier, double }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    {double ? (
      <>
        <Circle cx="23" cy="26" r="9" fill="#FDE68A" />
        <Path d="M14 23c2-6 16-6 18 0" fill={hair} />
        <Path d="M13 52c0-8 20-8 20 0" fill={shirt} />
        <Circle cx="41" cy="26" r="9" fill="#FDE68A" />
        <Path d="M32 23c2-6 16-6 18 0" fill={hair} />
        <Path d="M31 52c0-8 20-8 20 0" fill={shirt} />
      </>
    ) : (
      <>
        <Path d="M15 54c0-11 34-11 34 0Z" fill={shirt} />
        <Circle cx="32" cy="28" r="13" fill="#FDE68A" />
        <Path d="M19 25c2-9 24-9 26 0" fill={hair} />
        {hat ? <Rect x="18" y="12" width="28" height="8" rx="4" fill={hat} /> : null}
        {bow ? (
          <>
            <Circle cx="41" cy="18" r="4" fill="#EC4899" />
            <Circle cx="45" cy="21" r="3" fill="#DB2777" />
          </>
        ) : null}
        <Circle cx="27" cy="28" r="1.8" fill="#1E293B" />
        <Circle cx="37" cy="28" r="1.8" fill="#1E293B" />
        {glasses ? (
          <>
            <Circle cx="27" cy="28" r="4.5" stroke="#334155" strokeWidth="1.8" fill="none" />
            <Circle cx="37" cy="28" r="4.5" stroke="#334155" strokeWidth="1.8" fill="none" />
            <Line x1="31.5" y1="28" x2="32.5" y2="28" stroke="#334155" strokeWidth="1.8" />
          </>
        ) : null}
        {mustache ? <Path d="M26 33c2 2 10 2 12 0" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" /> : null}
        {pacifier ? (
          <Circle cx="32" cy="34" r="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
        ) : (
          <Path d="M28 34c2 2 6 2 8 0" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
        )}
      </>
    )}
  </Svg>
);

/** Dedicated per-word high-accuracy SVG artwork for Wave 1 (Categories 01-03). */
export const Wave01WordSvg: React.FC<{ svgKey: string; size?: number }> = ({
  svgKey,
  size = 48,
}) => {
  switch (svgKey) {
    // ===== CATEGORY 01: GREETINGS & BASICS =====
    case 'c1:hello':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="24" y="24" width="18" height="22" rx="8" fill="#F59E0B" />
          <Line x1="26" y1="16" x2="26" y2="27" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <Line x1="31" y1="13" x2="31" y2="26" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <Line x1="36" y1="15" x2="36" y2="27" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <Line x1="41" y1="19" x2="41" y2="29" stroke="#F59E0B" strokeWidth="3.8" strokeLinecap="round" />
          <Path d="M16 17c-2 4-2 8 0 12M48 16c2 4 2 8 0 12" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c1:hi':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M13 18a7 7 0 0 1 7-7h24a7 7 0 0 1 7 7v16a7 7 0 0 1-7 7H25l-9 7v-7h-1a2 2 0 0 1-2-2Z" fill="#0369A1" />
          <SvgText x="32" y="32" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">HI!</SvgText>
        </Svg>
      );
    case 'c1:goodbye':
    case 'c1:bye':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="16" y="13" width="24" height="38" rx="3" fill="#B45309" />
          <Circle cx="35" cy="33" r="2.2" fill="#FDE047" />
          <Line x1="43" y1="32" x2="54" y2="32" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
          <Polygon points="56,32 49,26 49,38" fill="#0F766E" />
        </Svg>
      );
    case 'c1:please':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M18 36c6-4 22-4 28 0v8H18Z" fill="#F59E0B" />
          <Path d="M32 16c3-4 9-3 9 2 0 5-9 10-9 10s-9-5-9-10c0-5 6-6 9-2Z" fill="#6D28D9" />
        </Svg>
      );
    case 'c1:thank_you':
    case 'c1:thanks':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M32 48s-16-10-16-21a9 9 0 0 1 16-5 9 9 0 0 1 16 5c0 11-16 21-16 21Z" fill="#BE123C" />
          <Path d="M26 30l4 4 8-8" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c1:sorry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Circle cx="32" cy="32" r="18" fill="#FFFFFF" stroke="#C2410C" strokeWidth="3" />
          <Circle cx="26" cy="28" r="2" fill="#171714" />
          <Circle cx="38" cy="28" r="2" fill="#171714" />
          <Path d="M25 40c4-4 10-4 14 0" fill="none" stroke="#C2410C" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c1:excuse_me':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="24" cy="32" r="9" fill="#0369A1" />
          <Path d="M36 32h14m-5-5 6 5-6 5" fill="none" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c1:welcome':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Rect x="12" y="22" width="40" height="24" rx="6" fill="#047857" />
          <SvgText x="32" y="38" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">OPEN</SvgText>
        </Svg>
      );
    case 'c1:yes':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#DCFCE7" />
          <Circle cx="32" cy="32" r="19" fill="#16A34A" />
          <Path d="M22 32l7 7 13-14" fill="none" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c1:no':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="32" cy="32" r="19" fill="#DC2626" />
          <Line x1="23" y1="23" x2="41" y2="41" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
          <Line x1="41" y1="23" x2="23" y2="41" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c1:okay':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="32" cy="32" r="19" fill="#0F766E" />
          <SvgText x="32" y="38" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF">OK</SvgText>
        </Svg>
      );
    case 'c1:maybe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Line x1="16" y1="36" x2="48" y2="28" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="32" cy="32" r="5" fill="#D97706" />
          <SvgText x="32" y="21" textAnchor="middle" fontSize="12" fontWeight="800" fill="#475569">? / !</SvgText>
        </Svg>
      );
    case 'c1:morning':
    case 'c1:sunrise':
    case 'c1:dawn':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M16 42a16 16 0 0 1 32 0Z" fill="#F59E0B" />
          <Line x1="10" y1="42" x2="54" y2="42" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <Line x1="32" y1="12" x2="32" y2="20" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <Polygon points="32,9 28,15 36,15" fill="#D97706" />
        </Svg>
      );
    case 'c1:afternoon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="32" cy="28" r="14" fill="#F59E0B" />
          <SvgText x="32" y="53" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">14:00</SvgText>
        </Svg>
      );
    case 'c1:evening':
    case 'c1:sunset':
    case 'c1:dusk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FED7AA" />
          <Path d="M16 42a16 16 0 0 1 32 0Z" fill="#EA580C" />
          <Line x1="10" y1="42" x2="54" y2="42" stroke="#7C2D12" strokeWidth="4" strokeLinecap="round" />
          <Polygon points="32,23 28,16 36,16" fill="#9A3412" />
        </Svg>
      );
    case 'c1:night':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Path d="M36 16a14 14 0 1 0 10 24 11 11 0 0 1-10-24Z" fill="#FDE047" />
          <Circle cx="18" cy="20" r="2" fill="#FFFFFF" />
          <Circle cx="46" cy="20" r="1.8" fill="#FFFFFF" />
        </Svg>
      );
    case 'c1:help':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="32" cy="32" r="18" stroke="#EA580C" strokeWidth="8" fill="none" />
          <Circle cx="32" cy="32" r="18" stroke="#FFFFFF" strokeWidth="8" strokeDasharray="8 19" fill="none" />
        </Svg>
      );
    case 'c1:stop':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Polygon points="23,12 41,12 52,23 52,41 41,52 23,52 12,41 12,23" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
          <SvgText x="32" y="36" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#FFFFFF">STOP</SvgText>
        </Svg>
      );
    case 'c1:start':
    case 'c1:go':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#DCFCE7" />
          <Circle cx="32" cy="32" r="19" fill="#16A34A" />
          <Polygon points="26,21 44,32 26,43" fill="#FFFFFF" />
        </Svg>
      );
    case 'c1:wait':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="20" y1="15" x2="44" y2="15" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="20" y1="49" x2="44" y2="49" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <Polygon points="22,17 42,17 32,32 42,47 22,47 32,32" fill="#F59E0B" />
        </Svg>
      );
    case 'c1:hurry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M16 20l12 12-12 12M32 20l12 12-12 12" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c1:look':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M11 32c6-12 36-12 42 0-6 12-36 12-42 0Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="3" />
          <Circle cx="32" cy="32" r="8" fill="#0284C7" />
          <Circle cx="32" cy="32" r="3.5" fill="#0F172A" />
        </Svg>
      );
    case 'c1:listen':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M26 42c-6 0-10-6-10-13a11 11 0 0 1 21-4" fill="none" stroke="#6D28D9" strokeWidth="4" strokeLinecap="round" />
          <Path d="M40 24a8 8 0 0 1 0 16M46 20a14 14 0 0 1 0 24" fill="none" stroke="#0369A1" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c1:speak':
    case 'c1:tell':
    case 'c1:whisper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="24" cy="32" r="11" fill="#0F766E" />
          <Path d="M39 24c4 4 4 12 0 16M46 19c6 7 6 19 0 26" fill="none" stroke="#0F766E" strokeWidth="3.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c1:shout':
    case 'c1:loud':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Polygon points="14,27 25,27 40,16 40,48 25,37 14,37" fill="#C2410C" />
          <Path d="M46 24c3 4 3 12 0 16M51 19c5 7 5 19 0 26" fill="none" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c1:quiet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Polygon points="16,27 25,27 36,18 36,46 25,37 16,37" fill="#64748B" />
          <Line x1="42" y1="25" x2="52" y2="39" stroke="#BE123C" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="52" y1="25" x2="42" y2="39" stroke="#BE123C" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c1:question':
    case 'c1:ask':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="19" fill="#0369A1" />
          <SvgText x="32" y="42" textAnchor="middle" fontSize="26" fontWeight="800" fill="#FFFFFF">?</SvgText>
        </Svg>
      );
    case 'c1:answer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="27" r="12" fill="#F59E0B" />
          <Rect x="27" y="40" width="10" height="8" rx="2" fill="#475569" />
        </Svg>
      );
    case 'c1:agree':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#DCFCE7" />
          <Path d="M18 34l9 9 19-20" fill="none" stroke="#15803D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c1:disagree':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M26 24H14l5-5m-5 5 5 5" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M38 40h12l-5-5m5 5-5 5" fill="none" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c1:repeat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M18 28a14 14 0 0 1 25-7M46 36a14 14 0 0 1-25 7" fill="none" stroke="#6D28D9" strokeWidth="4" strokeLinecap="round" />
          <Polygon points="45,16 45,25 36,24" fill="#6D28D9" />
        </Svg>
      );
    case 'c1:meet':
    case 'c1:shake_hands':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="13" y="27" width="22" height="12" rx="6" fill="#0F766E" />
          <Rect x="29" y="25" width="22" height="12" rx="6" fill="#F59E0B" />
        </Svg>
      );
    case 'c1:wave':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M12 36c6-8 12 8 18 0s12 8 22 0" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c1:name_tag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="12" y="18" width="40" height="28" rx="6" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <Rect x="12" y="18" width="40" height="10" rx="4" fill="#0369A1" />
          <Line x1="20" y1="36" x2="44" y2="36" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );

    // ===== CATEGORY 02: NUMBERS & TIME =====
    case 'c2:num_0': return <NumTile size={size} label="0" bg="#F1F5F9" fg="#475569" />;
    case 'c2:num_1': return <NumTile size={size} label="1" bg="#E7F4F2" fg="#0F766E" dots={1} />;
    case 'c2:num_2': return <NumTile size={size} label="2" bg="#E8F3FA" fg="#0369A1" dots={2} />;
    case 'c2:num_3': return <NumTile size={size} label="3" bg="#F2EDFD" fg="#6D28D9" dots={3} />;
    case 'c2:num_4': return <NumTile size={size} label="4" bg="#EFF6E3" fg="#4D7C0F" dots={4} />;
    case 'c2:num_5': return <NumTile size={size} label="5" bg="#FCF0E9" fg="#C2410C" dots={5} />;
    case 'c2:num_6': return <NumTile size={size} label="6" bg="#FCEDF0" fg="#BE123C" />;
    case 'c2:num_7': return <NumTile size={size} label="7" bg="#FEF3C7" fg="#B45309" />;
    case 'c2:num_8': return <NumTile size={size} label="8" bg="#E7F5EF" fg="#047857" />;
    case 'c2:num_9': return <NumTile size={size} label="9" bg="#E0F2FE" fg="#0284C7" />;
    case 'c2:num_10': return <NumTile size={size} label="10" bg="#E7F4F2" fg="#0F766E" />;
    case 'c2:num_20': return <NumTile size={size} label="20" bg="#E8F3FA" fg="#0369A1" />;
    case 'c2:num_50': return <NumTile size={size} label="50" bg="#F2EDFD" fg="#6D28D9" />;
    case 'c2:num_100': return <NumTile size={size} label="100" bg="#EFF6E3" fg="#4D7C0F" />;
    case 'c2:num_1000': return <NumTile size={size} label="1000" bg="#FCF0E9" fg="#C2410C" />;
    case 'c2:ord_1': return <NumTile size={size} label="1st" bg="#FEF3C7" fg="#B45309" />;
    case 'c2:ord_2': return <NumTile size={size} label="2nd" bg="#E2E8F0" fg="#475569" />;
    case 'c2:ord_3': return <NumTile size={size} label="3rd" bg="#FCF0E9" fg="#C2410C" />;
    case 'c2:half':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="18" fill="#CBD5E1" />
          <Path d="M32 14a18 18 0 0 1 0 36Z" fill="#0369A1" />
        </Svg>
      );
    case 'c2:quarter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="32" r="18" fill="#DDD6FE" />
          <Path d="M32 32V14a18 18 0 0 1 18 18Z" fill="#6D28D9" />
        </Svg>
      );
    case 'c2:clock': return <ClockTile size={size} bg="#E7F4F2" ring="#0F766E" hAngle={60} mAngle={180} />;
    case 'c2:watch':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="25" y="10" width="14" height="44" rx="4" fill="#475569" />
          <Circle cx="32" cy="32" r="13" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          <Line x1="32" y1="32" x2="32" y2="24" stroke="#171714" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="32" y1="32" x2="38" y2="32" stroke="#BE123C" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c2:hour': return <ClockTile size={size} bg="#E8F3FA" ring="#0369A1" hAngle={0} mAngle={360} badge="60 MIN" />;
    case 'c2:minute': return <ClockTile size={size} bg="#EFF6E3" ring="#4D7C0F" hAngle={0} mAngle={90} badge="60 SEC" />;
    case 'c2:midday': return <ClockTile size={size} bg="#FEF3C7" ring="#D97706" hAngle={0} mAngle={0} badge="12:00" />;
    case 'c2:midnight': return <ClockTile size={size} bg="#CBD5E1" ring="#6D28D9" hAngle={0} mAngle={0} badge="00:00" night />;
    case 'c2:early': return <ClockTile size={size} bg="#E7F5EF" ring="#047857" hAngle={180} mAngle={0} badge="06:00" />;
    case 'c2:late': return <ClockTile size={size} bg="#FCEDF0" ring="#BE123C" hAngle={330} mAngle={180} badge="23:30" night />;
    case 'c2:soon': return <ClockTile size={size} bg="#FCF0E9" ring="#C2410C" hAngle={90} mAngle={150} badge="+5 MIN" />;
    case 'c2:calendar': return <DayTile size={size} label="31" headColor="#0F766E" sub="DATE" />;
    case 'c2:day_mon': return <DayTile size={size} label="MON" headColor="#0369A1" sub="DAY 1" />;
    case 'c2:day_tue': return <DayTile size={size} label="TUE" headColor="#0F766E" sub="DAY 2" />;
    case 'c2:day_wed': return <DayTile size={size} label="WED" headColor="#4D7C0F" sub="DAY 3" />;
    case 'c2:day_thu': return <DayTile size={size} label="THU" headColor="#C2410C" sub="DAY 4" />;
    case 'c2:day_fri': return <DayTile size={size} label="FRI" headColor="#6D28D9" sub="DAY 5" />;
    case 'c2:day_sat': return <DayTile size={size} label="SAT" headColor="#BE123C" sub="WEEKEND" />;
    case 'c2:day_sun': return <DayTile size={size} label="SUN" headColor="#D97706" sub="REST" />;
    case 'c2:week': return <DayTile size={size} label="7D" headColor="#0F766E" sub="WEEK" />;
    case 'c2:weekend': return <DayTile size={size} label="S+S" headColor="#BE123C" sub="OFF" />;
    case 'c2:month': return <DayTile size={size} label="30D" headColor="#0369A1" sub="MONTH" />;
    case 'c2:year': return <DayTile size={size} label="12M" headColor="#6D28D9" sub="YEAR" />;
    case 'c2:yesterday':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M44 32H18l10-10m-10 10 10 10" fill="none" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c2:today':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#DCFCE7" />
          <Circle cx="32" cy="32" r="14" fill="#16A34A" />
          <Circle cx="32" cy="32" r="5" fill="#FFFFFF" />
        </Svg>
      );
    case 'c2:tomorrow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M20 32h26l-10-10m10 10-10 10" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c2:freq_always': return <FreqTile size={size} filled={4} color="#047857" pct="100%" />;
    case 'c2:freq_often': return <FreqTile size={size} filled={3} color="#0369A1" pct="75%" />;
    case 'c2:freq_sometimes': return <FreqTile size={size} filled={2} color="#D97706" pct="40%" />;
    case 'c2:freq_never': return <FreqTile size={size} filled={0} color="#BE123C" pct="0%" />;
    case 'c2:season_spring':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Circle cx="32" cy="21" r="7" fill="#EC4899" />
          <Circle cx="22" cy="31" r="7" fill="#F472B6" />
          <Circle cx="42" cy="31" r="7" fill="#F472B6" />
          <Circle cx="32" cy="39" r="7" fill="#EC4899" />
          <Circle cx="32" cy="31" r="5" fill="#FACC15" />
        </Svg>
      );
    case 'c2:season_winter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Line x1="32" y1="14" x2="32" y2="50" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="16" y1="23" x2="48" y2="41" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="16" y1="41" x2="48" y2="23" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );

    // ===== CATEGORY 03: FAMILY & FEELINGS =====
    case 'c3:person': return <PortraitTile size={size} bg="#E8F3FA" hair="#334155" shirt="#0369A1" />;
    case 'c3:people':
    case 'c3:twins': return <PortraitTile size={size} bg="#F2EDFD" hair="#475569" shirt="#6D28D9" double />;
    case 'c3:man': return <PortraitTile size={size} bg="#E7F4F2" hair="#1E293B" shirt="#0F766E" />;
    case 'c3:woman': return <PortraitTile size={size} bg="#FCEDF0" hair="#92400E" shirt="#BE123C" bow />;
    case 'c3:boy': return <PortraitTile size={size} bg="#E0F2FE" hair="#78350F" shirt="#0284C7" hat="#0369A1" />;
    case 'c3:girl': return <PortraitTile size={size} bg="#FCE7F3" hair="#B45309" shirt="#EC4899" bow />;
    case 'c3:baby': return <PortraitTile size={size} bg="#FEF3C7" hair="#D97706" shirt="#F59E0B" pacifier />;
    case 'c3:mother':
    case 'c3:aunt': return <PortraitTile size={size} bg="#EFF6E3" hair="#78350F" shirt="#4D7C0F" bow />;
    case 'c3:father':
    case 'c3:uncle': return <PortraitTile size={size} bg="#E8F3FA" hair="#1E293B" shirt="#1E293B" glasses />;
    case 'c3:parents':
    case 'c3:couple': return <PortraitTile size={size} bg="#FCF0E9" hair="#78350F" shirt="#C2410C" double />;
    case 'c3:brother':
    case 'c3:son': return <PortraitTile size={size} bg="#DCFCE7" hair="#334155" shirt="#16A34A" hat="#15803D" />;
    case 'c3:sister':
    case 'c3:daughter': return <PortraitTile size={size} bg="#F3E8FF" hair="#7C2D12" shirt="#9333EA" bow />;
    case 'c3:grandmother': return <PortraitTile size={size} bg="#F2EDFD" hair="#CBD5E1" shirt="#6D28D9" glasses bow />;
    case 'c3:grandfather': return <PortraitTile size={size} bg="#F1F5F9" hair="#CBD5E1" shirt="#475569" glasses mustache />;
    case 'c3:family':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Polygon points="32,12 12,28 52,28" fill="#C2410C" />
          <Rect x="16" y="28" width="32" height="22" rx="3" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <Circle cx="26" cy="37" r="4" fill="#0F766E" />
          <Circle cx="38" cy="37" r="4" fill="#0369A1" />
        </Svg>
      );
    case 'c3:friend':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="23" cy="28" r="8" fill="#0F766E" />
          <Circle cx="41" cy="28" r="8" fill="#0369A1" />
          <Path d="M13 48c0-7 20-7 20 0M31 48c0-7 20-7 20 0" fill="#1E293B" />
        </Svg>
      );
    case 'c3:neighbor':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="10" y="28" width="18" height="18" rx="3" fill="#0F766E" />
          <Polygon points="19,18 8,28 30,28" fill="#14B8A6" />
          <Rect x="36" y="28" width="18" height="18" rx="3" fill="#C2410C" />
          <Polygon points="45,18 34,28 56,28" fill="#EA580C" />
        </Svg>
      );
    case 'c3:birthday':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Rect x="16" y="30" width="32" height="18" rx="4" fill="#EC4899" />
          <Rect x="29" y="18" width="6" height="12" rx="1.5" fill="#FFFFFF" />
          <Circle cx="32" cy="14" r="3.5" fill="#F59E0B" />
        </Svg>
      );
    case 'c3:mood_happy':
    case 'c3:mood_smile':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="32" r="19" fill="#FACC15" stroke="#B45309" strokeWidth="2.2" />
          <Circle cx="25" cy="28" r="2.5" fill="#171714" />
          <Circle cx="39" cy="28" r="2.5" fill="#171714" />
          <Path d="M23 36c3 5 15 5 18 0" stroke="#171714" strokeWidth="3" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'c3:mood_laugh':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#DCFCE7" />
          <Circle cx="32" cy="32" r="19" fill="#FACC15" stroke="#047857" strokeWidth="2.2" />
          <Path d="M22 27c2-2 4-2 6 0M36 27c2-2 4-2 6 0" fill="none" stroke="#171714" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M22 35h20c0 7-4 10-10 10s-10-3-10-10Z" fill="#BE123C" />
        </Svg>
      );
    case 'c3:mood_sad':
    case 'c3:mood_cry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="32" cy="32" r="19" fill="#93C5FD" stroke="#0369A1" strokeWidth="2.2" />
          <Circle cx="25" cy="28" r="2.2" fill="#171714" />
          <Circle cx="39" cy="28" r="2.2" fill="#171714" />
          <Path d="M25 41c4-4 10-4 14 0" stroke="#171714" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <Circle cx="39" cy="35" r="2.8" fill="#0284C7" />
        </Svg>
      );
    case 'c3:mood_angry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="32" cy="32" r="19" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2.5" />
          <Line x1="21" y1="24" x2="29" y2="27" stroke="#7F1D1D" strokeWidth="2.8" strokeLinecap="round" />
          <Line x1="43" y1="24" x2="35" y2="27" stroke="#7F1D1D" strokeWidth="2.8" strokeLinecap="round" />
          <Path d="M25 41c4-3 10-3 14 0" stroke="#7F1D1D" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'c3:mood_tired':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="34" r="18" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="2.2" />
          <Line x1="23" y1="32" x2="28" y2="32" stroke="#4C1D95" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="36" y1="32" x2="41" y2="32" stroke="#4C1D95" strokeWidth="2.5" strokeLinecap="round" />
          <Ellipse cx="32" cy="41" rx="3" ry="2.2" fill="#4C1D95" />
          <SvgText x="47" y="19" fontSize="11" fontWeight="800" fill="#6D28D9">Zz</SvgText>
        </Svg>
      );
    case 'c3:mood_surprised':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="32" r="19" fill="#FDE047" stroke="#C2410C" strokeWidth="2.2" />
          <Circle cx="25" cy="27" r="3" fill="#171714" />
          <Circle cx="39" cy="27" r="3" fill="#171714" />
          <Circle cx="32" cy="40" r="4.5" fill="#171714" />
        </Svg>
      );
    case 'c3:mood_worried':
    case 'c3:mood_scared':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Circle cx="32" cy="32" r="19" fill="#FED7AA" stroke="#EA580C" strokeWidth="2.2" />
          <Circle cx="25" cy="28" r="2.2" fill="#171714" />
          <Circle cx="39" cy="28" r="2.2" fill="#171714" />
          <Path d="M23 39c3-2 6 2 9 0s6 2 9 0" stroke="#7C2D12" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'c3:mood_shy':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Circle cx="32" cy="32" r="19" fill="#FDE68A" stroke="#DB2777" strokeWidth="2.2" />
          <Circle cx="25" cy="28" r="2" fill="#171714" />
          <Circle cx="39" cy="28" r="2" fill="#171714" />
          <Circle cx="21" cy="34" r="3.5" fill="#F472B6" />
          <Circle cx="43" cy="34" r="3.5" fill="#F472B6" />
          <Path d="M28 37c2 2 6 2 8 0" stroke="#171714" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'c3:mood_proud':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Polygon points="32,12 37,24 50,24 40,32 43,45 32,37 21,45 24,32 14,24 27,24" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
        </Svg>
      );
    case 'c3:mood_bored':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Circle cx="32" cy="32" r="19" fill="#CBD5E1" stroke="#475569" strokeWidth="2.2" />
          <Line x1="22" y1="28" x2="28" y2="28" stroke="#1E293B" strokeWidth="2.5" />
          <Line x1="36" y1="28" x2="42" y2="28" stroke="#1E293B" strokeWidth="2.5" />
          <Line x1="25" y1="39" x2="39" y2="39" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c3:mood_calm':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Circle cx="32" cy="32" r="19" fill="#A7F3D0" stroke="#047857" strokeWidth="2.2" />
          <Path d="M22 28c2 2 4 2 6 0M36 28c2 2 4 2 6 0" fill="none" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M26 37c4 3 8 3 12 0" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'c3:mood_excited':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="32" r="19" fill="#FDE047" stroke="#0F766E" strokeWidth="2.2" />
          <Circle cx="25" cy="27" r="3" fill="#0F766E" />
          <Circle cx="39" cy="27" r="3" fill="#0F766E" />
          <Path d="M22 36c4 7 16 7 20 0" stroke="#0F766E" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'c3:mood_hungry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Circle cx="32" cy="32" r="18" fill="#FFFFFF" stroke="#C2410C" strokeWidth="3" />
          <Rect x="22" y="21" width="4" height="22" rx="2" fill="#475569" />
          <Rect x="38" y="21" width="4" height="22" rx="2" fill="#C2410C" />
        </Svg>
      );
    case 'c3:mood_thirsty':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M32 13s14 16 14 25a14 14 0 1 1-28 0c0-9 14-25 14-25Z" fill="#0284C7" />
          <Circle cx="27" cy="38" r="3" fill="#BAE6FD" />
        </Svg>
      );
    case 'c3:love':
    case 'c3:hug':
    case 'c3:kind':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M32 49s-17-10-17-22a9.5 9.5 0 0 1 17-5.5A9.5 9.5 0 0 1 49 27c0 12-17 22-17 22Z" fill="#E11D48" />
        </Svg>
      );
    case 'c3:brave':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M32 12l17 6v14c0 11-8 17-17 20-9-3-17-9-17-20V18Z" fill="#0369A1" />
          <Path d="M26 32l4 4 8-9" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c3:smart':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="26" r="13" fill="#FACC15" />
          <Rect x="27" y="40" width="10" height="8" rx="2" fill="#475569" />
        </Svg>
      );
    case 'c3:funny':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="32" r="18" fill="#6D28D9" />
          <Path d="M22 33c3 6 17 6 20 0Z" fill="#FDE047" />
          <Circle cx="26" cy="25" r="2.5" fill="#FFFFFF" />
          <Circle cx="38" cy="25" r="2.5" fill="#FFFFFF" />
        </Svg>
      );
    case 'c3:young':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Line x1="32" y1="48" x2="32" y2="26" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <Ellipse cx="24" cy="24" rx="8" ry="5" transform="rotate(-25 24 24)" fill="#22C55E" />
          <Ellipse cx="40" cy="22" rx="8" ry="5" transform="rotate(25 40 22)" fill="#16A34A" />
        </Svg>
      );
    case 'c1:polite':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Circle cx="32" cy="22" r="8" fill="#DB2777" />
          <Path d="M18 46 C18 35 46 35 46 46 Z" fill="#F472B6" />
          <Path d="M32 39 s-6-4-6-8 a3.5 3.5 0 0 1 6-2 a3.5 3.5 0 0 1 6 2 c0 4-6 8-6 8Z" fill="#BE185D" />
        </Svg>
      );
    case 'c1:show':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="18" y="14" width="32" height="24" rx="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
          <Circle cx="38" cy="25" r="5" fill="#F59E0B" />
          <Path d="M14 48 L28 34 M28 34 L20 34 M28 34 L28 42" fill="none" stroke="#1D4ED8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c1:check':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="16" y="12" width="32" height="40" rx="5" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
          <Rect x="25" y="9" width="14" height="6" rx="2" fill="#059669" />
          <Path d="M22 25 l3 3 6-6" fill="none" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="35" y1="25" x2="43" y2="25" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M22 37 l3 3 6-6" fill="none" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="35" y1="37" x2="43" y2="37" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c1:welcomeback':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="22" y="14" width="24" height="34" rx="3" fill="#0F766E" />
          <Rect x="25" y="17" width="14" height="28" rx="2" fill="#CCFBF1" />
          <Circle cx="36" cy="31" r="2" fill="#0F766E" />
          <Path d="M12 32 H30 M24 26 L30 32 L24 38" fill="none" stroke="#D97706" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <Rect x="16" y="48" width="32" height="6" rx="2" fill="#F59E0B" />
        </Svg>
      );
    case 'c3:old':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="20" y1="14" x2="44" y2="14" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="20" y1="50" x2="44" y2="50" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M23 14 C23 26 41 26 41 14 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <Path d="M23 50 C23 38 41 38 41 50 Z" fill="#D97706" stroke="#B45309" strokeWidth="2" />
        </Svg>
      );
    case 'c3:guest':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="14" y="16" width="36" height="32" rx="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <Circle cx="26" cy="30" r="5" fill="#0F766E" />
          <Path d="M19 42 C19 37 33 37 33 42" fill="#14B8A6" />
          <Line x1="37" y1="27" x2="45" y2="27" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="37" y1="34" x2="45" y2="34" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    default:
      return <PortraitTile size={size} bg="#E7F4F2" hair="#334155" shirt="#0F766E" />;
  }
};
