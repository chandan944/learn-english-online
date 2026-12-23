import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

/** Live interactive analog clock with exact rotating hands & quarter/half sector arc. */
export const AnalogClockSvg: React.FC<{
  hours: number;
  minutes: number;
  size?: number;
  accent?: string;
  isNight?: boolean;
}> = ({ hours, minutes, size = 148, accent = '#6D28D9', isNight = false }) => {
  const cx = 64;
  const cy = 64;
  const r = 52;
  const minuteAngle = (minutes % 60) * 6;
  const hourAngle = ((hours % 12) + minutes / 60) * 30;

  // Polar helper (0 deg = 12 o'clock)
  const pt = (deg: number, radius: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  const mTip = pt(minuteAngle, 36);
  const hTip = pt(hourAngle, 24);

  // Shade past-the-hour sector up to 30m, or to-the-hour after 30m
  const sectorPath = (() => {
    if (minutes === 0) return null;
    if (minutes <= 30) {
      const end = pt(minuteAngle, 46);
      return `M ${cx} ${cy} L ${cx} ${cy - 46} A 46 46 0 0 1 ${end.x} ${end.y} Z`;
    }
    const start = pt(minuteAngle, 46);
    return `M ${cx} ${cy} L ${start.x} ${start.y} A 46 46 0 0 1 ${cx} ${cy - 46} Z`;
  })();

  return (
    <Svg width={size} height={size} viewBox="0 0 128 128">
      <Circle cx={cx} cy={cy} r={r + 5} fill={isNight ? '#1E293B' : '#FFFFFF'} stroke={accent} strokeWidth={2.5} />
      {sectorPath && <Path d={sectorPath} fill={accent} opacity={0.14} />}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = pt(i * 30, i % 3 === 0 ? 41 : 44);
        const b = pt(i * 30, 48);
        return (
          <Line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={isNight ? '#CBD5E1' : '#535048'}
            strokeWidth={i % 3 === 0 ? 2.6 : 1.4}
            strokeLinecap="round"
          />
        );
      })}
      <SvgText x={cx} y={28} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isNight ? '#F8FAFC' : '#171714'}>12</SvgText>
      <SvgText x={102} y={67} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isNight ? '#F8FAFC' : '#171714'}>3</SvgText>
      <SvgText x={cx} y={107} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isNight ? '#F8FAFC' : '#171714'}>6</SvgText>
      <SvgText x={26} y={67} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isNight ? '#F8FAFC' : '#171714'}>9</SvgText>
      <Line x1={cx} y1={cy} x2={hTip.x} y2={hTip.y} stroke={isNight ? '#F8FAFC' : '#171714'} strokeWidth={4.5} strokeLinecap="round" />
      <Line x1={cx} y1={cy} x2={mTip.x} y2={mTip.y} stroke={accent} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={cx} cy={cy} r={4.2} fill={accent} />
      <Circle cx={cx} cy={cy} r={1.8} fill="#FFFFFF" />
    </Svg>
  );
};

/* =====================================================================
   Editorial Full-Width Scene Banners for Units 06–11
   ===================================================================== */
export const Unit06SceneBanner: React.FC<{ height?: number }> = ({ height = 160 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 160" preserveAspectRatio="xMidYMid slice">
    <Defs>
      <LinearGradient id="u6bg" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0" stopColor="#E7F4F2" />
        <Stop offset="1" stopColor="#FAF9F6" />
      </LinearGradient>
    </Defs>
    <Rect width="384" height="160" fill="url(#u6bg)" />
    <Circle cx="312" cy="34" r="64" fill="#FCF0E9" opacity={0.85} />
    {/* Mother & daughter + pet */}
    <Circle cx="116" cy="54" r="13" fill="#C88B65" />
    <Path d="M98 142c2-34 9-54 18-54s16 20 18 54z" fill="#0F766E" />
    <Circle cx="156" cy="78" r="10" fill="#E6B89C" />
    <Path d="M142 142c2-22 6-34 14-34s12 12 14 34z" fill="#C2410C" />
    {/* Giant editorial apostrophe motif */}
    <Path d="M250 38c14 0 22 10 22 24 0 18-10 34-26 42l-5-8c11-6 16-14 17-24h-8c-9 0-16-7-16-17s7-17 16-17z" fill="#0F766E" opacity={0.85} />
    <Path d="M300 44c10 0 18 8 18 18 0 6-3 10-8 12l8 16h-10l-7-14h-6v14h-9V44h14z" fill="#C2410C" opacity={0.85} />
    <Ellipse cx="196" cy="144" rx="164" ry="8" fill="#DDD8CE" opacity={0.65} />
  </Svg>
);

export const Unit07SceneBanner: React.FC<{ height?: number }> = ({ height = 160 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 160" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="160" fill="#E7F5EF" />
    {/* Overhead desk flat-lay */}
    <Rect x="24" y="24" width="112" height="112" rx="14" fill="#FFFFFF" stroke="#B4DFC9" strokeWidth="2" />
    <Rect x="38" y="42" width="84" height="10" rx="5" fill="#047857" opacity={0.35} />
    <Rect x="38" y="60" width="60" height="8" rx="4" fill="#DDD8CE" />
    <Rect x="160" y="28" width="90" height="62" rx="10" fill="#171714" />
    <Rect x="168" y="36" width="74" height="46" rx="4" fill="#BAE6FD" />
    <Circle cx="308" cy="64" r="30" fill="#FCF0E9" stroke="#C2410C" strokeWidth="2.5" />
    <Circle cx="308" cy="64" r="18" fill="#0F766E" opacity={0.3} />
    <Rect x="168" y="106" width="150" height="28" rx="8" fill="#EAB308" opacity={0.85} />
  </Svg>
);

export const Unit08SceneBanner: React.FC<{ height?: number }> = ({ height = 160 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 160" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="160" fill="#E8F3FA" />
    <Rect y="114" width="384" height="46" fill="#D4E8F5" />
    {/* Near plural bags */}
    <Rect x="42" y="76" width="44" height="44" rx="8" fill="#0369A1" />
    <Rect x="94" y="84" width="38" height="36" rx="8" fill="#0F766E" />
    <Path d="M52 76c0-10 24-10 24 0M102 84c0-9 22-9 22 0" stroke="#171714" strokeWidth="3" fill="none" />
    {/* Dashed distance arrows */}
    <Path d="M150 96H246" stroke="#0369A1" strokeWidth="2.2" strokeDasharray="6 6" />
    {/* Far plural bags */}
    <Rect x="266" y="86" width="30" height="30" rx="6" fill="#C2410C" />
    <Rect x="304" y="92" width="26" height="24" rx="6" fill="#6D28D9" />
  </Svg>
);

export const Unit09SceneBanner: React.FC<{ height?: number }> = ({ height = 160 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 160" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="160" fill="#EFF6E3" />
    {/* City skyline */}
    <Rect x="24" y="54" width="46" height="106" rx="4" fill="#CBE0AB" />
    <Rect x="82" y="34" width="58" height="126" rx="4" fill="#A3C774" />
    <Rect x="156" y="68" width="52" height="92" rx="4" fill="#CBE0AB" />
    <Rect x="224" y="42" width="60" height="118" rx="4" fill="#B1CE88" />
    <Rect x="300" y="60" width="58" height="100" rx="4" fill="#CBE0AB" />
    {/* Hospital cross accent */}
    <Rect x="103" y="48" width="16" height="5" fill="#FFFFFF" />
    <Rect x="108.5" y="42.5" width="5" height="16" fill="#FFFFFF" />
    {/* Hardhat silhouette foreground */}
    <Path d="M148 142a44 36 0 0 1 88 0z" fill="#EAB308" />
    <Rect x="136" y="138" width="112" height="10" rx="5" fill="#CA8A04" />
  </Svg>
);

export const Unit10SceneBanner: React.FC<{ height?: number }> = ({ height = 160 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 160" preserveAspectRatio="xMidYMid slice">
    {/* Inside / Outside split */}
    <Rect width="192" height="160" fill="#E7F4F2" />
    <Rect x="192" width="192" height="160" fill="#EFF6E3" />
    {/* Left: indoor building */}
    <Rect x="42" y="44" width="108" height="96" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
    <Rect x="62" y="64" width="22" height="22" rx="4" fill="#BAE6FD" />
    <Rect x="108" y="64" width="22" height="22" rx="4" fill="#BAE6FD" />
    <Rect x="86" y="104" width="20" height="36" rx="2" fill="#0F766E" />
    {/* Right: outdoor sun & barn */}
    <Circle cx="332" cy="40" r="18" fill="#FDE68A" />
    <Polygon points="236,86 286,48 336,86" fill="#C2410C" />
    <Rect x="246" y="86" width="80" height="54" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2" />
    <Rect x="272" y="106" width="28" height="34" fill="#4D7C0F" />
  </Svg>
);

export const Unit11SceneBanner: React.FC<{ height?: number }> = ({ height = 160 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 160" preserveAspectRatio="xMidYMid slice">
    <Defs>
      <LinearGradient id="u11sky" x1="0" y1="0" x2="1" y2="0">
        <Stop offset="0" stopColor="#FDE68A" />
        <Stop offset="0.5" stopColor="#F2EDFD" />
        <Stop offset="1" stopColor="#1E293B" />
      </LinearGradient>
    </Defs>
    <Rect width="384" height="160" fill="url(#u11sky)" />
    <Circle cx="66" cy="54" r="22" fill="#F59E0B" />
    <Circle cx="192" cy="80" r="46" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="3" />
    <Line x1="192" y1="80" x2="192" y2="48" stroke="#171714" strokeWidth="4" strokeLinecap="round" />
    <Line x1="192" y1="80" x2="218" y2="80" stroke="#6D28D9" strokeWidth="3" strokeLinecap="round" />
    <Circle cx="192" cy="80" r="4" fill="#6D28D9" />
    <Path d="M318 34a20 20 0 1 0 14 34 15 15 0 1 1-14-34z" fill="#F8FAFC" />
  </Svg>
);
