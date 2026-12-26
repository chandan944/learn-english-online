import React from 'react';
import Svg, {
  Circle,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

/** Interactive Past Timeline Diagram: Past Perfect <- Past Continuous -> Past Simple -> Now. */
export const PastPerfectTimelineSvg: React.FC<{
  focus: 'perfect' | 'continuous' | 'simple';
}> = ({ focus }) => {
  const act = (k: 'perfect' | 'continuous' | 'simple') => focus === k;
  return (
    <Svg width="100%" height={116} viewBox="0 0 320 116">
      <Rect width="320" height="116" rx="14" fill="#E8F3FA" />
      <Line x1="22" y1="54" x2="296" y2="54" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />

      {/* Past Perfect: Earliest Event */}
      <G>
        <Circle cx="52" cy="54" r={act('perfect') ? 13 : 9} fill={act('perfect') ? '#6D28D9' : '#CBD5E1'} />
        <SvgText x="52" y="26" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6D28D9">HAD + V3</SvgText>
        <SvgText x="52" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#171714">Earlier</SvgText>
      </G>

      {/* Past Continuous: Ongoing Background */}
      <G>
        <Rect
          x="104"
          y="46"
          width="66"
          height="16"
          rx="8"
          fill={act('continuous') ? '#0284C7' : '#CBD5E1'}
        />
        <SvgText x="137" y="26" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0284C7">WAS + -ING</SvgText>
        <SvgText x="137" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#171714">Background</SvgText>
      </G>

      {/* Past Simple: Completed Point */}
      <G>
        <Circle cx="218" cy="54" r={act('simple') ? 13 : 9} fill={act('simple') ? '#0F766E' : '#CBD5E1'} />
        <SvgText x="218" y="26" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F766E">V2 / DID</SvgText>
        <SvgText x="218" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#171714">Main Event</SvgText>
      </G>

      {/* Now */}
      <Circle cx="288" cy="54" r="6" fill="#171714" />
      <SvgText x="288" y="84" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#171714">NOW</SvgText>
    </Svg>
  );
};

/** Active -> Passive Object Fronting Visual Diagram. */
export const PassiveShiftSvg: React.FC<{ passive: boolean }> = ({ passive }) => (
  <Svg width="100%" height={104} viewBox="0 0 320 104">
    <Rect width="320" height="104" rx="14" fill="#E7F5EF" />
    {passive ? (
      <G>
        <Rect x="16" y="24" width="96" height="40" rx="10" fill="#047857" />
        <SvgText x="64" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">This cake</SvgText>
        <Rect x="120" y="24" width="96" height="40" rx="10" fill="#0369A1" />
        <SvgText x="168" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">was baked</SvgText>
        <Rect x="224" y="24" width="80" height="40" rx="10" fill="#535048" />
        <SvgText x="264" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">by Maya</SvgText>
        <SvgText x="160" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">PASSIVE: Focus shifts onto the result</SvgText>
      </G>
    ) : (
      <G>
        <Rect x="16" y="24" width="82" height="40" rx="10" fill="#C2410C" />
        <SvgText x="57" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">Maya</SvgText>
        <Rect x="108" y="24" width="96" height="40" rx="10" fill="#0369A1" />
        <SvgText x="156" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">baked</SvgText>
        <Rect x="214" y="24" width="90" height="40" rx="10" fill="#047857" />
        <SvgText x="259" y="48" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">this cake</SvgText>
        <SvgText x="160" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#C2410C">ACTIVE: Focus is on who did the action</SvgText>
      </G>
    )}
  </Svg>
);

/** Conditional Probability Meter (0/1/2/3). */
export const ConditionalMeterSvg: React.FC<{ tier: 0 | 1 | 2 | 3 }> = ({ tier }) => {
  const meta =
    tier === 0
      ? { pct: 100, col: '#047857', text: 'Zero Conditional (100% Fact): If + Present -> Present' }
      : tier === 1
      ? { pct: 75, col: '#0284C7', text: 'First Conditional (Likely): If + Present -> will + Base' }
      : tier === 2
      ? { pct: 25, col: '#6D28D9', text: 'Second Conditional (Imaginary): If + Past -> would + Base' }
      : { pct: 6, col: '#BE123C', text: 'Third Conditional (Past Regret): If + had V3 -> would have V3' };

  return (
    <Svg width="100%" height={84} viewBox="0 0 320 84">
      <Rect width="320" height="84" rx="14" fill="#F2EDFD" />
      <Rect x="18" y="20" width="284" height="16" rx="8" fill="#DDD6FE" />
      <Rect x="18" y="20" width={(284 * meta.pct) / 100} height="16" rx="8" fill={meta.col} />
      <SvgText x="160" y="59" textAnchor="middle" fontSize="8.6" fontWeight="800" fill="#171714">
        {meta.text}
      </SvgText>
    </Svg>
  );
};

/** C1 Negative Inversion Auxiliary-Before-Subject Flip Diagram. */
export const InversionFlipSvg: React.FC<{ inverted: boolean }> = ({ inverted }) => (
  <Svg width="100%" height={98} viewBox="0 0 320 98">
    <Rect width="320" height="98" rx="14" fill="#FCEDF0" />
    {inverted ? (
      <G>
        <Rect x="14" y="20" width="70" height="38" rx="9" fill="#BE123C" />
        <SvgText x="49" y="43" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">Never</SvgText>
        <Rect x="90" y="20" width="60" height="38" rx="9" fill="#0369A1" />
        <SvgText x="120" y="43" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">HAVE</SvgText>
        <Rect x="156" y="20" width="44" height="38" rx="9" fill="#0F766E" />
        <SvgText x="178" y="43" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">I</SvgText>
        <Rect x="206" y="20" width="100" height="38" rx="9" fill="#171714" />
        <SvgText x="256" y="43" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">seen such craft</SvgText>
        <SvgText x="160" y="81" textAnchor="middle" fontSize="10" fontWeight="800" fill="#BE123C">C1 INVERSION: Negative adverb + Auxiliary + Subject</SvgText>
      </G>
    ) : (
      <G>
        <Rect x="14" y="20" width="52" height="38" rx="9" fill="#0F766E" />
        <SvgText x="40" y="43" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">I</SvgText>
        <Rect x="72" y="20" width="124" height="38" rx="9" fill="#0369A1" />
        <SvgText x="134" y="43" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">have never</SvgText>
        <Rect x="202" y="20" width="104" height="38" rx="9" fill="#171714" />
        <SvgText x="254" y="43" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">seen such craft</SvgText>
        <SvgText x="160" y="81" textAnchor="middle" fontSize="10" fontWeight="700" fill="#535048">STANDARD ORDER: Subject + Auxiliary + Adverb</SvgText>
      </G>
    )}
  </Svg>
);
