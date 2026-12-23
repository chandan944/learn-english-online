import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

export type SkyPhase = 'dawn' | 'morning' | 'noon' | 'afternoon' | 'dusk' | 'evening' | 'night';

/** Visual sky gradient tile for Unit 12 Times of the Day. */
export const SkyPhaseSvg: React.FC<{ phase: SkyPhase; width?: number; height?: number }> = ({
  phase,
  width = 86,
  height = 56,
}) => {
  const palette: Record<SkyPhase, [string, string, string, number, boolean]> = {
    dawn: ['#FED7AA', '#FDE68A', '#0F766E', 38, false],
    morning: ['#BAE6FD', '#FEF3C7', '#047857', 24, false],
    noon: ['#7DD3FC', '#E0F2FE', '#4D7C0F', 15, false],
    afternoon: ['#FDE68A', '#BAE6FD', '#4D7C0F', 26, false],
    dusk: ['#FDBA74', '#C4B5FD', '#3F6212', 40, false],
    evening: ['#334155', '#1E3A8A', '#1E293B', 16, true],
    night: ['#0F172A', '#1E293B', '#090D16', 18, true],
  };
  const [c1, c2, hill, orbY, isMoon] = palette[phase];
  return (
    <Svg width={width} height={height} viewBox="0 0 90 56">
      <Defs>
        <LinearGradient id={`sky-${phase}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={c1} />
          <Stop offset="1" stopColor={c2} />
        </LinearGradient>
      </Defs>
      <Rect width="90" height="56" rx="8" fill={`url(#sky-${phase})`} />
      {isMoon ? (
        <>
          <Circle cx="66" cy={orbY} r="7" fill="#F8FAFC" />
          <Circle cx="69" cy={orbY - 2} r="6" fill={c1} />
          <Circle cx="24" cy="14" r="1.3" fill="#F8FAFC" />
          <Circle cx="44" cy="10" r="1" fill="#F8FAFC" />
          <Circle cx="36" cy="22" r="1.1" fill="#F8FAFC" />
        </>
      ) : (
        <Circle cx="45" cy={orbY} r="9" fill="#FDE047" />
      )}
      <Path d="M0 44 Q28 32 56 42 T90 38 V56 H0 Z" fill={hill} />
    </Svg>
  );
};

/* Rising / Falling Intonation Wave SVG for Unit 17 */
export const IntonationSvg: React.FC<{ rising: boolean }> = ({ rising }) => (
  <Svg width="100%" height={36} viewBox="0 0 260 36">
    <Path
      d={
        rising
          ? 'M12 28 C90 26, 170 22, 238 8'
          : 'M12 12 C90 12, 170 16, 238 28'
      }
      stroke={rising ? '#0F766E' : '#C2410C'}
      strokeWidth={3}
      strokeLinecap="round"
      fill="none"
    />
    <Polygon
      points={rising ? '234,3 248,6 239,16' : '238,20 248,30 233,31'}
      fill={rising ? '#0F766E' : '#C2410C'}
    />
    <SvgText
      x="14"
      y={rising ? 16 : 30}
      fontSize="10.5"
      fontWeight="700"
      fill={rising ? '#0F766E' : '#C2410C'}
    >
      {rising ? 'VOICE RISES (QUESTION)' : 'VOICE FALLS (STATEMENT)'}
    </SvgText>
  </Svg>
);

/* Full-width Editorial Scene Banners for Units 12–19 */
export const Unit12SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Defs>
      <LinearGradient id="u12bg" x1="0" y1="0" x2="1" y2="0">
        <Stop offset="0" stopColor="#FEF3C7" />
        <Stop offset="0.5" stopColor="#EFF6E3" />
        <Stop offset="1" stopColor="#1E293B" />
      </LinearGradient>
    </Defs>
    <Rect width="384" height="148" fill="url(#u12bg)" />
    <Circle cx="76" cy="56" r="24" fill="#FDE047" />
    <Circle cx="192" cy="74" r="32" fill="#FFFFFF" stroke="#4D7C0F" strokeWidth="2.5" />
    <Path d="M192 74v-18M192 74l14 9" stroke="#4D7C0F" strokeWidth="3" strokeLinecap="round" />
    <Circle cx="310" cy="48" r="18" fill="#F8FAFC" />
    <Circle cx="317" cy="42" r="15" fill="#1E293B" />
    <Path d="M0 120 Q120 100 240 122 T384 112 V148 H0 Z" fill="#4D7C0F" opacity={0.45} />
  </Svg>
);

export const Unit13SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#EFF6E3" />
    <Rect x="26" y="42" width="128" height="64" rx="12" fill="#FFFFFF" stroke="#4D7C0F" strokeWidth="2.2" />
    <SvgText x="90" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4D7C0F">I / YOU / WE</SvgText>
    <SvgText x="90" y="90" textAnchor="middle" fontSize="15" fontWeight="800" fill="#171714">work</SvgText>
    <Rect x="228" y="42" width="130" height="64" rx="12" fill="#4D7C0F" />
    <SvgText x="293" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="#EFF6E3">HE / SHE / IT</SvgText>
    <SvgText x="293" y="90" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">works</SvgText>
    <Path d="M164 74 H218" stroke="#4D7C0F" strokeWidth="2.5" strokeDasharray="5 4" />
  </Svg>
);

export const Unit14SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#EFF6E3" />
    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => {
      const wknd = i >= 5;
      const x = 22 + i * 50;
      return (
        <React.Fragment key={`${d}-${i}`}>
          <Rect x={x} y={40} width={42} height={68} rx={9} fill={wknd ? '#6D28D9' : '#FFFFFF'} stroke={wknd ? '#6D28D9' : '#B1CE88'} strokeWidth="2" />
          <Circle cx={x + 12} cy={40} r={3} fill="#171714" />
          <Circle cx={x + 30} cy={40} r={3} fill="#171714" />
          <SvgText x={x + 21} y={78} textAnchor="middle" fontSize="16" fontWeight="800" fill={wknd ? '#FFFFFF' : '#4D7C0F'}>
            {d}
          </SvgText>
        </React.Fragment>
      );
    })}
    <Path d="M272 118 H364" stroke="#6D28D9" strokeWidth="3" strokeLinecap="round" />
    <SvgText x="318" y="134" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6D28D9">WEEKEND</SvgText>
  </Svg>
);

export const Unit15SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FCF0E9" />
    <Circle cx="122" cy="74" r="38" fill="#E7F4F2" stroke="#0F766E" strokeWidth="2.5" />
    <Path d="M106 74l10 10 22-22" stroke="#0F766E" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <Circle cx="262" cy="74" r="38" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2.5" />
    <Path d="M248 60l28 28M276 60l-28 28" stroke="#C2410C" strokeWidth="4.5" strokeLinecap="round" />
    <SvgText x="192" y="132" textAnchor="middle" fontSize="13" fontWeight="800" fill="#C2410C">IS  /  IS NOT  /  ISN'T</SvgText>
  </Svg>
);

export const Unit16SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FCF0E9" />
    <Rect x="28" y="40" width="144" height="68" rx="14" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2.2" />
    <SvgText x="100" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#736F65">DO NOT</SvgText>
    <SvgText x="100" y="92" textAnchor="middle" fontSize="18" fontWeight="800" fill="#C2410C">don't</SvgText>
    <Rect x="212" y="40" width="144" height="68" rx="14" fill="#C2410C" />
    <SvgText x="284" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FCF0E9">DOES NOT</SvgText>
    <SvgText x="284" y="92" textAnchor="middle" fontSize="18" fontWeight="800" fill="#FFFFFF">doesn't</SvgText>
  </Svg>
);

export const Unit17SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#FCF0E9" />
    <Rect x="56" y="28" width="108" height="40" rx="10" fill="#0F766E" />
    <SvgText x="110" y="53" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">YOU</SvgText>
    <Rect x="220" y="28" width="108" height="40" rx="10" fill="#C2410C" />
    <SvgText x="274" y="53" textAnchor="middle" fontSize="15" fontWeight="800" fill="#FFFFFF">ARE</SvgText>
    {/* Swap arcs */}
    <Path d="M110 74 C150 96, 234 96, 274 74" stroke="#171714" strokeWidth="2.4" fill="none" strokeDasharray="5 4" />
    <SvgText x="192" y="122" textAnchor="middle" fontSize="18" fontWeight="800" fill="#171714">Are you ...?</SvgText>
  </Svg>
);

export const Unit18SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#E7F4F2" />
    <Rect x="28" y="34" width="166" height="48" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
    <SvgText x="111" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#171714">Do you work?</SvgText>
    <Rect x="218" y="26" width="138" height="36" rx="12" fill="#0F766E" />
    <SvgText x="287" y="49" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#FFFFFF">Yes, I do.</SvgText>
    <Rect x="218" y="74" width="138" height="36" rx="12" fill="#C2410C" />
    <SvgText x="287" y="97" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#FFFFFF">No, I don't.</SvgText>
  </Svg>
);

export const Unit19SceneBanner: React.FC<{ height?: number }> = ({ height = 148 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 148" preserveAspectRatio="xMidYMid slice">
    <Rect width="384" height="148" fill="#F2EDFD" />
    {[
      ['WHO', 56, 48, '#6D28D9'],
      ['WHAT', 152, 42, '#0F766E'],
      ['WHEN', 250, 50, '#C2410C'],
      ['WHERE', 332, 44, '#0369A1'],
      ['WHY', 102, 102, '#BE123C'],
      ['WHICH', 198, 106, '#4D7C0F'],
      ['HOW', 292, 100, '#171714'],
    ].map(([w, x, y, c]) => (
      <React.Fragment key={String(w)}>
        <Ellipse cx={Number(x)} cy={Number(y)} rx={38} ry={20} fill={String(c)} />
        <SvgText x={Number(x)} y={Number(y) + 5} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#FFFFFF">
          {String(w)}
        </SvgText>
      </React.Fragment>
    ))}
  </Svg>
);
