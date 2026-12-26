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

/** Interactive Narrative Timeline Contrast: Background Past Continuous vs Earlier Past Perfect. */
export const TenseClashSvg: React.FC<{ mode: 'interrupted' | 'earlier' }> = ({ mode }) => (
  <Svg width="100%" height={122} viewBox="0 0 320 122">
    <Rect width="320" height="122" rx="14" fill="#E8F3FA" />
    <Line x1="22" y1="62" x2="296" y2="62" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />

    {mode === 'interrupted' ? (
      <G>
        <Rect x="44" y="48" width="128" height="28" rx="14" fill="#0369A1" />
        <SvgText x="108" y="66" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">was walking home</SvgText>
        <Circle cx="152" cy="62" r="12" fill="#BE123C" stroke="#FFFFFF" strokeWidth="3" />
        <SvgText x="152" y="34" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#BE123C">RAIN STARTED (V2)</SvgText>
        <SvgText x="160" y="103" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0369A1">
          ONGOING ACTION INTERRUPTED BY SHORT EVENT
        </SvgText>
      </G>
    ) : (
      <G>
        <Circle cx="68" cy="62" r="14" fill="#6D28D9" stroke="#FFFFFF" strokeWidth="3" />
        <SvgText x="68" y="32" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6D28D9">HAD LOCKED (1st)</SvgText>
        <Line x1="86" y1="62" x2="174" y2="62" stroke="#6D28D9" strokeWidth="3" strokeDasharray="5 4" />
        <Circle cx="192" cy="62" r="13" fill="#0F766E" stroke="#FFFFFF" strokeWidth="3" />
        <SvgText x="192" y="32" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F766E">LEFT HOUSE (2nd)</SvgText>
        <SvgText x="160" y="103" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6D28D9">
          PAST PERFECT = COMPLETED EARLIER THAN V2
        </SvgText>
      </G>
    )}
    <Circle cx="286" cy="62" r="6" fill="#171714" />
    <SvgText x="286" y="84" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#171714">NOW</SvgText>
  </Svg>
);

/** Visual Clue Spotlight Card for Unit 43 Modal Deduction. */
export const DeductionSpotlightSvg: React.FC<{ clue: 'lights' | 'empty' | 'dark' }> = ({ clue }) => {
  const meta =
    clue === 'lights'
      ? {
          bg: '#E7F5EF',
          col: '#047857',
          pct: '99% MUST BE',
          line1: 'Warm lights glow inside —',
          line2: 'Sam is definitely at home.',
        }
      : clue === 'empty'
      ? {
          bg: '#FCEDF0',
          col: '#BE123C',
          pct: "0% CAN'T BE",
          line1: 'Suitcase gone and flight boarded —',
          line2: 'she cannot be here.',
        }
      : {
          bg: '#FEF3C7',
          col: '#B45309',
          pct: '50% MIGHT BE',
          line1: 'Grey clouds gathering —',
          line2: 'it could rain later today.',
        };

  return (
    <Svg width="100%" height={116} viewBox="0 0 320 116">
      <Rect width="320" height="116" rx="14" fill={meta.bg} />
      <Circle cx="52" cy="54" r="28" fill="#FFFFFF" stroke={meta.col} strokeWidth="3" />
      {clue === 'lights' && (
        <G>
          <Circle cx="52" cy="51" r="11" fill="#F59E0B" />
          <Rect x="46" y="64" width="12" height="7" rx="2" fill="#475569" />
        </G>
      )}
      {clue === 'empty' && (
        <G>
          <Line x1="40" y1="42" x2="64" y2="66" stroke="#BE123C" strokeWidth="4.5" strokeLinecap="round" />
          <Line x1="64" y1="42" x2="40" y2="66" stroke="#BE123C" strokeWidth="4.5" strokeLinecap="round" />
        </G>
      )}
      {clue === 'dark' && (
        <G>
          <Path d="M38 60a10 10 0 0 1 8-16 11 11 0 0 1 19 4 8 8 0 0 1-1 14H40Z" fill="#94A3B8" />
        </G>
      )}
      <SvgText x="94" y="48" fontSize="14" fontWeight="800" fill={meta.col}>{meta.pct}</SvgText>
      <SvgText x="94" y="68" fontSize="9.4" fontWeight="700" fill="#171714">{meta.line1}</SvgText>
      <SvgText x="94" y="83" fontSize="9.4" fontWeight="700" fill="#171714">{meta.line2}</SvgText>
    </Svg>
  );
};

/** Separable Phrasal Verb Pronoun-Center Slot Track (Unit 16). */
export const SeparableSlotSvg: React.FC<{ split: boolean }> = ({ split }) => (
  <Svg width="100%" height={98} viewBox="0 0 320 98">
    <Rect width="320" height="98" rx="14" fill="#F2EDFD" />
    {split ? (
      <G>
        <Rect x="22" y="18" width="84" height="38" rx="10" fill="#0F766E" />
        <SvgText x="64" y="41" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">Turn</SvgText>
        <Rect x="116" y="18" width="86" height="38" rx="10" fill="#047857" />
        <SvgText x="159" y="41" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">it (pronoun)</SvgText>
        <Rect x="212" y="18" width="86" height="38" rx="10" fill="#6D28D9" />
        <SvgText x="255" y="41" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">off</SvgText>
        <SvgText x="160" y="79" textAnchor="middle" fontSize="10" fontWeight="800" fill="#047857">
          NATURAL: Pronouns (it / them) sit BETWEEN verb and particle
        </SvgText>
      </G>
    ) : (
      <G>
        <Rect x="22" y="18" width="84" height="38" rx="10" fill="#0F766E" />
        <SvgText x="64" y="41" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">Turn</SvgText>
        <Rect x="116" y="18" width="76" height="38" rx="10" fill="#6D28D9" />
        <SvgText x="154" y="41" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">off</SvgText>
        <Rect x="202" y="18" width="96" height="38" rx="10" fill="#0369A1" />
        <SvgText x="250" y="41" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">the lamp</SvgText>
        <SvgText x="160" y="79" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6D28D9">
          NOUN OBJECTS can sit after particle, or split in the middle
        </SvgText>
      </G>
    )}
  </Svg>
);

/** Reported Speech Tense Backshift Mirror Diagram (Unit 69). */
export const ReportedMirrorSvg: React.FC<{ reported: boolean }> = ({ reported }) => (
  <Svg width="100%" height={106} viewBox="0 0 320 106">
    <Rect width="320" height="106" rx="14" fill="#FCF0E9" />
    <Rect x="18" y="18" width="132" height="52" rx="12" fill="#FFFFFF" stroke={!reported ? '#C2410C' : '#DDD8CE'} strokeWidth="2" />
    <SvgText x="84" y="37" textAnchor="middle" fontSize="9" fontWeight="800" fill="#C2410C">DIRECT QUOTE</SvgText>
    <SvgText x="84" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#171714">"I am tired."</SvgText>

    <Polygon points="156,44 166,44 161,39" fill="#0F766E" transform="rotate(90 161 44)" />

    <Rect x="166" y="18" width="138" height="52" rx="12" fill={reported ? '#0F766E' : '#FFFFFF'} stroke="#0F766E" strokeWidth="2" />
    <SvgText x="235" y="37" textAnchor="middle" fontSize="9" fontWeight="800" fill={reported ? '#B8DDD7' : '#0F766E'}>REPORTED</SvgText>
    <SvgText x="235" y="56" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={reported ? '#FFFFFF' : '#171714'}>She said she was tired</SvgText>

    <SvgText x="160" y="91" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#C2410C">
      {"Backshift rule: am/is -> was | will -> would | can -> could"}
    </SvgText>
  </Svg>
);

/** C1 Mixed Conditional Past-Cause-to-Present-Result Bridge. */
export const MixedBridgeSvg: React.FC<{ mixed: boolean }> = ({ mixed }) => (
  <Svg width="100%" height={112} viewBox="0 0 320 112">
    <Rect width="320" height="112" rx="14" fill="#E7F4F2" />
    <Rect x="16" y="20" width="134" height="52" rx="12" fill="#6D28D9" />
    <SvgText x="83" y="40" textAnchor="middle" fontSize="9" fontWeight="800" fill="#D5C4F8">UNREAL PAST (3rd)</SvgText>
    <SvgText x="83" y="58" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FFFFFF">If I had booked earlier</SvgText>

    <Rect x="170" y="20" width="134" height="52" rx="12" fill={mixed ? '#0F766E' : '#BE123C'} />
    <SvgText x="237" y="40" textAnchor="middle" fontSize="9" fontWeight="800" fill="#E2E8F0">
      {mixed ? 'RESULT NOW (2nd)' : 'PAST RESULT (3rd)'}
    </SvgText>
    <SvgText x="237" y="58" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FFFFFF">
      {mixed ? 'I would be in Paris now' : 'I would have flown then'}
    </SvgText>

    <SvgText x="160" y="94" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#171714">
      {mixed ? 'C1 Mixed: Past condition + present state (would + base)' : 'Pure 3rd: Past condition + completed past outcome'}
    </SvgText>
  </Svg>
);

/** C1 Diplomatic Tone & Academic Hedging Register Slider. */
export const C1HedgeScaleSvg: React.FC<{ hedged: boolean }> = ({ hedged }) => (
  <Svg width="100%" height={106} viewBox="0 0 320 106">
    <Rect width="320" height="106" rx="14" fill="#F2EDFD" />
    <Rect x="22" y="22" width="276" height="14" rx="7" fill="#DDD6FE" />
    <Rect x="22" y="22" width={hedged ? 250 : 68} height="14" rx="7" fill={hedged ? '#047857' : '#BE123C'} />
    <Circle cx={hedged ? 268 : 88} cy="29" r="9" fill="#FFFFFF" stroke={hedged ? '#047857' : '#BE123C'} strokeWidth="3" />

    <SvgText x="160" y="60" textAnchor="middle" fontSize="12" fontWeight="800" fill={hedged ? '#047857' : '#BE123C'}>
      {hedged ? '"With respect, we may want to revisit Q3."' : '"Your Q3 plan is completely wrong."'}
    </SvgText>
    <SvgText x="160" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#535048">
      {hedged ? 'C1 DIPLOMATIC REGISTER: Softens friction while staying firm' : 'TOO BLUNT: Can trigger defensiveness in meetings'}
    </SvgText>
  </Svg>
);
