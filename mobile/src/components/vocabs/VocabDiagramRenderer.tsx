import React, { memo } from 'react';
import { ExtraVocabCategoryDiagram } from './VocabExtraDiagrams';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Polygon,
  Polyline,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { IconVolume } from '../Icons';
import { VocabArtwork } from './VocabArtwork';
import { VocabWordSvg } from './VocabWordSvg';
import { speakText, tapHaptic } from '../../core/adapters';
import { useI18n } from '../../i18n/I18nContext';
import { getVocabGloss } from '../../i18n/vocabs/resolveVocab';
import { ALL_VOCAB_WORDS } from '../../data/vocabs/allWords';
import type { ModularVocabEntry, VocabCategorySpec } from '../../data/vocabs/types';
import { COLORS, RADIUS } from '../../theme/tokens';

const DIAGRAM_ENTRY_BY_WORD = new Map<string, ModularVocabEntry>();
for (const entry of ALL_VOCAB_WORDS) {
  const key = entry.word.toLowerCase();
  if (!DIAGRAM_ENTRY_BY_WORD.has(key)) {
    DIAGRAM_ENTRY_BY_WORD.set(key, entry);
  }
}

interface VocabCategoryDiagramCardProps {
  category: VocabCategorySpec;
  onSelectWord?: (word: string) => void;
}

const WEEK_DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

function speakAndSelect(word: string, onSelectWord?: (word: string) => void) {
  tapHaptic('light');
  speakText(word);
  onSelectWord?.(word);
}

const Cat01GreetingsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={192} viewBox="0 0 360 192">
    {/* Soft sky-to-night progression panels */}
    <Rect x={6} y={8} width={84} height={116} rx={12} fill="#FEF3C7" stroke="#F59E0B" strokeWidth={1.5} />
    <Rect x={94} y={8} width={84} height={116} rx={12} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.5} />
    <Rect x={182} y={8} width={84} height={116} rx={12} fill="#DCFCE7" stroke="#16A34A" strokeWidth={1.5} />
    <Rect x={270} y={8} width={84} height={116} rx={12} fill="#1E293B" stroke="#334155" strokeWidth={1.5} />

    {/* Panel 1: Good morning (Sunrise) */}
    <Circle cx={48} cy={52} r={16} fill="#F59E0B" />
    <Path d="M16 66 Q48 54 80 66 L80 86 L16 86 Z" fill="#86EFAC" />
    <Line x1={48} y1={24} x2={48} y2={30} stroke="#D97706" strokeWidth={2.2} strokeLinecap="round" />
    <Line x1={28} y1={34} x2={33} y2={39} stroke="#D97706" strokeWidth={2.2} strokeLinecap="round" />
    <Line x1={68} y1={34} x2={63} y2={39} stroke="#D97706" strokeWidth={2.2} strokeLinecap="round" />
    <Rect x={14} y={94} width={68} height={22} rx={7} fill="#FFFFFF" />
    <SvgText x={48} y={108} textAnchor="middle" fill="#92400E" fontSize={8.8} fontWeight="800">
      Good morning
    </SvgText>

    {/* Panel 2: Hello (Two people meeting) */}
    <Circle cx={122} cy={42} r={9} fill="#0284C7" />
    <Path d="M110 66 C110 56 134 56 134 66" fill="#0284C7" />
    <Circle cx={150} cy={42} r={9} fill="#0F766E" />
    <Path d="M138 66 C138 56 162 56 162 66" fill="#0F766E" />
    <Rect x={115} y={16} width={42} height={16} rx={8} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.2} />
    <SvgText x={136} y={27} textAnchor="middle" fill="#0369A1" fontSize={9} fontWeight="800">
      Hello
    </SvgText>
    <Rect x={102} y={94} width={68} height={22} rx={7} fill="#FFFFFF" />
    <SvgText x={136} y={108} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight="800">
      Greet first
    </SvgText>

    {/* Panel 3: Polite exchange (Please -> Thank you) */}
    <Rect x={198} y={24} width={52} height={26} rx={6} fill="#FFFFFF" stroke="#16A34A" strokeWidth={1.5} />
    <SvgText x={224} y={40} textAnchor="middle" fill="#15803D" fontSize={10} fontWeight="800">
      Please
    </SvgText>
    <Path d="M224 54 L224 66 M219 61 L224 67 L229 61" stroke="#15803D" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Rect x={194} y={70} width={60} height={24} rx={6} fill="#15803D" />
    <SvgText x={224} y={85} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800">
      Thank you
    </SvgText>
    <SvgText x={224} y={114} textAnchor="middle" fill="#166534" fontSize={8.5} fontWeight="700">
      Ask + Thanks
    </SvgText>

    {/* Panel 4: Night / Goodbye */}
    <Circle cx={312} cy={44} r={14} fill="#FDE047" />
    <Circle cx={318} cy={40} r={12} fill="#1E293B" />
    <Circle cx={288} cy={30} r={2} fill="#F8FAFC" />
    <Circle cx={336} cy={58} r={2} fill="#F8FAFC" />
    <Circle cx={292} cy={64} r={1.6} fill="#CBD5E1" />
    <Rect x={278} y={94} width={68} height={22} rx={7} fill="#334155" />
    <SvgText x={312} y={108} textAnchor="middle" fill="#F8FAFC" fontSize={10} fontWeight="800">
      Goodbye
    </SvgText>

    {/* Bottom quick-tap polite strip */}
    <Rect x={6} y={132} width={348} height={52} rx={12} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
    <SvgText x={18} y={150} fill="#475569" fontSize={9.5} fontWeight="700">
      Polite Manners Flow
    </SvgText>
    <Rect x={18} y={158} width={76} height={18} rx={9} fill="#FEF3C7" onPress={() => onPick('Good morning')} />
    <SvgText x={56} y={170} textAnchor="middle" fill="#92400E" fontSize={9} fontWeight="800" onPress={() => onPick('Good morning')}>
      Morning
    </SvgText>
    <Rect x={102} y={158} width={76} height={18} rx={9} fill="#E0F2FE" onPress={() => onPick('Hello')} />
    <SvgText x={140} y={170} textAnchor="middle" fill="#0369A1" fontSize={9} fontWeight="800" onPress={() => onPick('Hello')}>
      Hello
    </SvgText>
    <Rect x={186} y={158} width={76} height={18} rx={9} fill="#FEE2E2" onPress={() => onPick('Sorry')} />
    <SvgText x={224} y={170} textAnchor="middle" fill="#B91C1C" fontSize={9} fontWeight="800" onPress={() => onPick('Sorry')}>
      Sorry
    </SvgText>
    <Rect x={270} y={158} width={72} height={18} rx={9} fill="#DCFCE7" onPress={() => onPick('Thank you')} />
    <SvgText x={306} y={170} textAnchor="middle" fill="#15803D" fontSize={9} fontWeight="800" onPress={() => onPick('Thank you')}>
      Thank you
    </SvgText>
  </Svg>
);

const Cat02NumbersTimeDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={192} viewBox="0 0 360 192">
    {/* Left Card: Base-10 Number Stairs */}
    <Rect x={6} y={8} width={116} height={124} rx={12} fill="#EEF2FF" stroke="#6366F1" strokeWidth={1.5} />
    <SvgText x={64} y={24} textAnchor="middle" fill="#3730A3" fontSize={10} fontWeight="800">
      Number Scale
    </SvgText>
    {/* 1 single cube */}
    <Rect x={18} y={88} width={16} height={16} rx={3} fill="#4F46E5" onPress={() => onPick('One')} />
    <SvgText x={26} y={118} textAnchor="middle" fill="#312E81" fontSize={9.5} fontWeight="800">
      1
    </SvgText>
    {/* 10 bar */}
    <Rect x={44} y={56} width={16} height={48} rx={3} fill="#4338CA" onPress={() => onPick('Ten')} />
    <Line x1={44} y1={68} x2={60} y2={68} stroke="#E0E7FF" strokeWidth={1} />
    <Line x1={44} y1={80} x2={60} y2={80} stroke="#E0E7FF" strokeWidth={1} />
    <Line x1={44} y1={92} x2={60} y2={92} stroke="#E0E7FF" strokeWidth={1} />
    <SvgText x={52} y={118} textAnchor="middle" fill="#312E81" fontSize={9.5} fontWeight="800">
      10
    </SvgText>
    {/* 100 grid */}
    <Rect x={70} y={40} width={40} height={64} rx={4} fill="#312E81" onPress={() => onPick('Hundred')} />
    <Line x1={83} y1={40} x2={83} y2={104} stroke="#818CF8" strokeWidth={1} />
    <Line x1={97} y1={40} x2={97} y2={104} stroke="#818CF8" strokeWidth={1} />
    <Line x1={70} y1={62} x2={110} y2={62} stroke="#818CF8" strokeWidth={1} />
    <Line x1={70} y1={84} x2={110} y2={84} stroke="#818CF8" strokeWidth={1} />
    <SvgText x={90} y={118} textAnchor="middle" fill="#312E81" fontSize={9.5} fontWeight="800">
      100
    </SvgText>

    {/* Center Card: Precision Analog Clock 3:15 */}
    <Rect x={128} y={8} width={104} height={124} rx={12} fill="#FFF7ED" stroke="#EA580C" strokeWidth={1.5} />
    <SvgText x={180} y={24} textAnchor="middle" fill="#9A3412" fontSize={10} fontWeight="800">
      Clock Time
    </SvgText>
    <Circle cx={180} cy={66} r={32} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2.5} onPress={() => onPick('Clock')} />
    <SvgText x={180} y={44} textAnchor="middle" fill="#334155" fontSize={8} fontWeight="800">
      12
    </SvgText>
    <SvgText x={204} y={69} textAnchor="middle" fill="#334155" fontSize={8} fontWeight="800">
      3
    </SvgText>
    <SvgText x={180} y={93} textAnchor="middle" fill="#334155" fontSize={8} fontWeight="800">
      6
    </SvgText>
    <SvgText x={156} y={69} textAnchor="middle" fill="#334155" fontSize={8} fontWeight="800">
      9
    </SvgText>
    {/* Hour hand toward 3 */}
    <Line x1={180} y1={66} x2={198} y2={66} stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
    {/* Minute hand toward 12/2 */}
    <Line x1={180} y1={66} x2={180} y2={46} stroke="#EA580C" strokeWidth={2.2} strokeLinecap="round" />
    <Circle cx={180} cy={66} r={3} fill="#EA580C" />
    <Rect x={154} y={104} width={52} height={18} rx={6} fill="#EA580C" onPress={() => onPick('Clock')} />
    <SvgText x={180} y={116} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800">
      3:00
    </SvgText>

    {/* Right Card: Today / Day Highlight */}
    <Rect x={238} y={8} width={116} height={124} rx={12} fill="#ECFDF5" stroke="#059669" strokeWidth={1.5} />
    <SvgText x={296} y={24} textAnchor="middle" fill="#065F46" fontSize={10} fontWeight="800">
      Calendar Flow
    </SvgText>
    <Rect x={252} y={36} width={88} height={22} rx={6} fill="#FFFFFF" stroke="#A7F3D0" strokeWidth={1.2} />
    <SvgText x={296} y={50} textAnchor="middle" fill="#64748B" fontSize={9} fontWeight="700">
      Yesterday
    </SvgText>
    <Rect x={250} y={64} width={92} height={26} rx={7} fill="#059669" onPress={() => onPick('Today')} />
    <SvgText x={296} y={81} textAnchor="middle" fill="#FFFFFF" fontSize={10.5} fontWeight="800">
      Today
    </SvgText>
    <Rect x={252} y={96} width={88} height={22} rx={6} fill="#FFFFFF" stroke="#A7F3D0" strokeWidth={1.2} />
    <SvgText x={296} y={110} textAnchor="middle" fill="#0F766E" fontSize={9} fontWeight="700">
      Tomorrow
    </SvgText>

    {/* Bottom Strip: 7-Day Week Calendar */}
    <Rect x={6} y={140} width={348} height={44} rx={10} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    {WEEK_DAYS.map((day, idx) => {
      const boxX = 14 + idx * 48;
      const isMonday = idx === 0;
      const isWeekend = idx >= 5;
      return (
        <React.Fragment key={day}>
          <Rect
            x={boxX}
            y={148}
            width={42}
            height={28}
            rx={7}
            fill={isMonday ? '#0F766E' : isWeekend ? '#FEF3C7' : '#E2E8F0'}
            onPress={() => onPick(isMonday ? 'Monday' : 'Today')}
          />
          <SvgText
            x={boxX + 21}
            y={166}
            textAnchor="middle"
            fill={isMonday ? '#FFFFFF' : isWeekend ? '#92400E' : '#1E293B'}
            fontSize={9.5}
            fontWeight="800"
            onPress={() => onPick(isMonday ? 'Monday' : 'Today')}
          >
            {day}
          </SvgText>
        </React.Fragment>
      );
    })}
  </Svg>
);

const Cat03FamilyFeelingsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={196} viewBox="0 0 360 196">
    {/* Left Panel: 3-Generation Family Tree */}
    <Rect x={6} y={8} width={230} height={180} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    <SvgText x={121} y={24} textAnchor="middle" fill="#0F172A" fontSize={10} fontWeight="800">
      Family Tree
    </SvgText>

    {/* Generation 1: Grandparents */}
    <Rect x={30} y={32} width={182} height={26} rx={8} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={1.2} />
    <SvgText x={121} y={48} textAnchor="middle" fill="#5B21B6" fontSize={9} fontWeight="800">
      Grandmother + Grandfather
    </SvgText>

    {/* Tree connector Gen 1 to Gen 2 */}
    <Line x1={121} y1={58} x2={121} y2={70} stroke="#64748B" strokeWidth={1.6} />
    <Line x1={74} y1={70} x2={168} y2={70} stroke="#64748B" strokeWidth={1.6} />
    <Line x1={74} y1={70} x2={74} y2={78} stroke="#64748B" strokeWidth={1.6} />
    <Line x1={168} y1={70} x2={168} y2={78} stroke="#64748B" strokeWidth={1.6} />

    {/* Generation 2: Mother & Father */}
    <Rect x={32} y={78} width={84} height={28} rx={8} fill="#FCE7F3" stroke="#DB2777" strokeWidth={1.4} onPress={() => onPick('Mother')} />
    <SvgText x={74} y={96} textAnchor="middle" fill="#9D174D" fontSize={10} fontWeight="800" onPress={() => onPick('Mother')}>
      Mother
    </SvgText>
    <Rect x={126} y={78} width={84} height={28} rx={8} fill="#DBEAFE" stroke="#2563EB" strokeWidth={1.4} onPress={() => onPick('Father')} />
    <SvgText x={168} y={96} textAnchor="middle" fill="#1E40AF" fontSize={10} fontWeight="800" onPress={() => onPick('Father')}>
      Father
    </SvgText>

    {/* Tree connector Gen 2 to Gen 3 */}
    <Line x1={121} y1={106} x2={121} y2={118} stroke="#64748B" strokeWidth={1.6} />
    <Line x1={54} y1={118} x2={188} y2={118} stroke="#64748B" strokeWidth={1.6} />
    <Line x1={54} y1={118} x2={54} y2={126} stroke="#64748B" strokeWidth={1.6} />
    <Line x1={121} y1={118} x2={121} y2={126} stroke="#64748B" strokeWidth={1.6} />
    <Line x1={188} y1={118} x2={188} y2={126} stroke="#64748B" strokeWidth={1.6} />

    {/* Generation 3: Child, Baby, Friend */}
    <Rect x={18} y={126} width={72} height={26} rx={8} fill="#DCFCE7" stroke="#16A34A" strokeWidth={1.3} onPress={() => onPick('Friend')} />
    <SvgText x={54} y={142} textAnchor="middle" fill="#166534" fontSize={9.5} fontWeight="800" onPress={() => onPick('Friend')}>
      Child
    </SvgText>
    <Rect x={96} y={126} width={50} height={26} rx={8} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.3} onPress={() => onPick('Baby')} />
    <SvgText x={121} y={142} textAnchor="middle" fill="#92400E" fontSize={9.5} fontWeight="800" onPress={() => onPick('Baby')}>
      Baby
    </SvgText>
    <Rect x={152} y={126} width={72} height={26} rx={8} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.3} strokeDasharray="4 2" onPress={() => onPick('Friend')} />
    <SvgText x={188} y={142} textAnchor="middle" fill="#0369A1" fontSize={9.5} fontWeight="800" onPress={() => onPick('Friend')}>
      Friend
    </SvgText>
    <SvgText x={121} y={173} textAnchor="middle" fill="#64748B" fontSize={8.5} fontWeight="700">
      Solid lines = Family   |   Dashed = Friend
    </SvgText>

    {/* Right Panel: Feelings */}
    <Rect x={244} y={8} width={110} height={180} rx={12} fill="#FFFBEB" stroke="#F59E0B" strokeWidth={1.5} />
    <SvgText x={299} y={24} textAnchor="middle" fill="#92400E" fontSize={10} fontWeight="800">
      Feelings
    </SvgText>

    {/* Happy Face */}
    <Circle cx={299} cy={62} r={22} fill="#FDE047" stroke="#CA8A04" strokeWidth={2} onPress={() => onPick('Happy')} />
    <Circle cx={291} cy={57} r={2.5} fill="#0F172A" />
    <Circle cx={307} cy={57} r={2.5} fill="#0F172A" />
    <Path d="M289 67 Q299 77 309 67" stroke="#0F172A" strokeWidth={2.5} fill="none" strokeLinecap="round" />
    <Rect x={265} y={89} width={68} height={18} rx={9} fill="#16A34A" onPress={() => onPick('Happy')} />
    <SvgText x={299} y={101} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Happy')}>
      Happy
    </SvgText>

    {/* Sad Face */}
    <Circle cx={299} cy={136} r={22} fill="#BAE6FD" stroke="#0284C7" strokeWidth={2} onPress={() => onPick('Sad')} />
    <Circle cx={291} cy={131} r={2.5} fill="#0F172A" />
    <Circle cx={307} cy={131} r={2.5} fill="#0F172A" />
    <Path d="M289 146 Q299 138 309 146" stroke="#0F172A" strokeWidth={2.5} fill="none" strokeLinecap="round" />
    <Circle cx={314} cy={140} r={2.5} fill="#0284C7" />
    <Rect x={265} y={163} width={68} height={18} rx={9} fill="#0284C7" onPress={() => onPick('Sad')} />
    <SvgText x={299} y={175} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Sad')}>
      Sad
    </SvgText>
  </Svg>
);

const Cat04BodyPartsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    <Rect x={6} y={6} width={348} height={186} rx={12} fill="#FFF1F2" stroke="#FDA4AF" strokeWidth={1.5} />
    <SvgText x={180} y={22} textAnchor="middle" fill="#9F1239" fontSize={10} fontWeight="800">
      Human Body Anatomy Map
    </SvgText>

    {/* Central Human Figure */}
    <Circle cx={180} cy={38} r={11} fill="#FDE6D2" stroke="#BE123C" strokeWidth={1.8} onPress={() => onPick('Head')} />
    <Rect x={175} y={48} width={10} height={7} fill="#FDE6D2" />
    <Path d="M158 56 Q180 51 202 56 L195 106 L165 106 Z" fill="#FB7185" stroke="#BE123C" strokeWidth={1.6} />
    {/* Arms */}
    <Path d="M158 56 L142 84 L148 106" fill="none" stroke="#BE123C" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M202 56 L218 84 L212 106" fill="none" stroke="#BE123C" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx={148} cy={109} r={4.5} fill="#FDE6D2" stroke="#BE123C" strokeWidth={1.5} onPress={() => onPick('Hand')} />
    <Circle cx={212} cy={109} r={4.5} fill="#FDE6D2" stroke="#BE123C" strokeWidth={1.5} onPress={() => onPick('Hand')} />
    {/* Legs & Feet */}
    <Path d="M170 106 L168 170 H156" fill="none" stroke="#881337" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M190 106 L192 170 H204" fill="none" stroke="#881337" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    {/* Joint markers */}
    <Circle cx={160} cy={56} r={3.5} fill="#FACC15" />
    <Circle cx={142} cy={84} r={3.5} fill="#FACC15" />
    <Circle cx={169} cy={138} r={3.5} fill="#FACC15" />

    {/* Left Side Callouts */}
    <Line x1={114} y1={38} x2={167} y2={38} stroke="#BE123C" strokeWidth={1.2} />
    <Rect x={18} y={29} width={96} height={18} rx={6} fill="#FFFFFF" stroke="#BE123C" strokeWidth={1.2} onPress={() => onPick('Head')} />
    <SvgText x={66} y={41} textAnchor="middle" fill="#9F1239" fontSize={9.5} fontWeight="800" onPress={() => onPick('Head')}>
      Head
    </SvgText>

    <Line x1={114} y1={58} x2={157} y2={58} stroke="#BE123C" strokeWidth={1.2} />
    <Rect x={18} y={49} width={96} height={18} rx={6} fill="#FFFFFF" stroke="#BE123C" strokeWidth={1.2} onPress={() => onPick('Shoulder')} />
    <SvgText x={66} y={61} textAnchor="middle" fill="#9F1239" fontSize={9.5} fontWeight="800" onPress={() => onPick('Shoulder')}>
      Shoulder
    </SvgText>

    <Line x1={114} y1={84} x2={139} y2={84} stroke="#BE123C" strokeWidth={1.2} />
    <Rect x={18} y={75} width={96} height={18} rx={6} fill="#FFFFFF" stroke="#BE123C" strokeWidth={1.2} onPress={() => onPick('Elbow')} />
    <SvgText x={66} y={87} textAnchor="middle" fill="#9F1239" fontSize={9.5} fontWeight="800" onPress={() => onPick('Elbow')}>
      Elbow
    </SvgText>

    <Line x1={114} y1={138} x2={166} y2={138} stroke="#BE123C" strokeWidth={1.2} />
    <Rect x={18} y={129} width={96} height={18} rx={6} fill="#FFFFFF" stroke="#BE123C" strokeWidth={1.2} onPress={() => onPick('Knee')} />
    <SvgText x={66} y={141} textAnchor="middle" fill="#9F1239" fontSize={9.5} fontWeight="800" onPress={() => onPick('Knee')}>
      Knee
    </SvgText>

    {/* Right Side Callouts */}
    <Line x1={202} y1={66} x2={246} y2={66} stroke="#BE123C" strokeWidth={1.2} />
    <Rect x={246} y={57} width={96} height={18} rx={6} fill="#FFFFFF" stroke="#BE123C" strokeWidth={1.2} onPress={() => onPick('Arm')} />
    <SvgText x={294} y={69} textAnchor="middle" fill="#9F1239" fontSize={9.5} fontWeight="800" onPress={() => onPick('Arm')}>
      Arm
    </SvgText>

    <Line x1={216} y1={109} x2={246} y2={109} stroke="#BE123C" strokeWidth={1.2} />
    <Rect x={246} y={100} width={96} height={18} rx={6} fill="#FFFFFF" stroke="#BE123C" strokeWidth={1.2} onPress={() => onPick('Hand')} />
    <SvgText x={294} y={112} textAnchor="middle" fill="#9F1239" fontSize={9.5} fontWeight="800" onPress={() => onPick('Hand')}>
      Hand
    </SvgText>

    <Line x1={194} y1={132} x2={246} y2={132} stroke="#BE123C" strokeWidth={1.2} />
    <Rect x={246} y={123} width={96} height={18} rx={6} fill="#FFFFFF" stroke="#BE123C" strokeWidth={1.2} onPress={() => onPick('Leg')} />
    <SvgText x={294} y={135} textAnchor="middle" fill="#9F1239" fontSize={9.5} fontWeight="800" onPress={() => onPick('Leg')}>
      Leg
    </SvgText>

    <Line x1={206} y1={170} x2={246} y2={170} stroke="#BE123C" strokeWidth={1.2} />
    <Rect x={246} y={161} width={96} height={18} rx={6} fill="#FFFFFF" stroke="#BE123C" strokeWidth={1.2} onPress={() => onPick('Foot')} />
    <SvgText x={294} y={173} textAnchor="middle" fill="#9F1239" fontSize={9.5} fontWeight="800" onPress={() => onPick('Foot')}>
      Foot
    </SvgText>
  </Svg>
);

const Cat05FaceSensesDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Face Anatomy */}
    <Rect x={6} y={6} width={196} height={186} rx={12} fill="#FCF0E9" stroke="#FB923C" strokeWidth={1.5} />
    <SvgText x={104} y={22} textAnchor="middle" fill="#9A3412" fontSize={10} fontWeight="800">
      Face Parts
    </SvgText>

    {/* Ears & Head Oval */}
    <Circle cx={63} cy={92} r={8} fill="#FDE6D2" stroke="#C2410C" strokeWidth={1.6} onPress={() => onPick('Ear')} />
    <Circle cx={145} cy={92} r={8} fill="#FDE6D2" stroke="#C2410C" strokeWidth={1.6} onPress={() => onPick('Ear')} />
    <Rect x={68} y={40} width={72} height={96} rx={36} fill="#FDE6D2" stroke="#C2410C" strokeWidth={1.8} />
    {/* Hair */}
    <Path d="M68 72 C68 38 140 38 140 72 C126 55 82 55 68 72 Z" fill="#334155" />
    {/* Eyebrows & Eyes */}
    <Path d="M80 78 Q88 73 96 78" stroke="#334155" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    <Path d="M112 78 Q120 73 128 78" stroke="#334155" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    <Circle cx={88} cy={87} r={5} fill="#FFFFFF" stroke="#0369A1" strokeWidth={1.5} onPress={() => onPick('Eye')} />
    <Circle cx={88} cy={87} r={2.2} fill="#0F172A" />
    <Circle cx={120} cy={87} r={5} fill="#FFFFFF" stroke="#0369A1" strokeWidth={1.5} onPress={() => onPick('Eye')} />
    <Circle cx={120} cy={87} r={2.2} fill="#0F172A" />
    {/* Nose & Mouth + Tongue */}
    <Path d="M104 86 L99 102 H109 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth={1.2} onPress={() => onPick('Nose')} />
    <Path d="M88 113 Q104 127 120 113 Z" fill="#9F1239" onPress={() => onPick('Mouth')} />
    <Ellipse cx={104} cy={121} rx={7} ry={4} fill="#FB7185" onPress={() => onPick('Tongue')} />

    {/* Face labels */}
    <Rect x={14} y={32} width={44} height={17} rx={5} fill="#FFFFFF" stroke="#C2410C" strokeWidth={1} onPress={() => onPick('Eye')} />
    <SvgText x={36} y={44} textAnchor="middle" fill="#9A3412" fontSize={8.5} fontWeight="800" onPress={() => onPick('Eye')}>
      Eye
    </SvgText>
    <Line x1={58} y1={41} x2={83} y2={85} stroke="#C2410C" strokeWidth={1.1} />

    <Rect x={14} y={102} width={44} height={17} rx={5} fill="#FFFFFF" stroke="#C2410C" strokeWidth={1} onPress={() => onPick('Ear')} />
    <SvgText x={36} y={114} textAnchor="middle" fill="#9A3412" fontSize={8.5} fontWeight="800" onPress={() => onPick('Ear')}>
      Ear
    </SvgText>

    <Rect x={156} y={76} width={40} height={17} rx={5} fill="#FFFFFF" stroke="#C2410C" strokeWidth={1} onPress={() => onPick('Nose')} />
    <SvgText x={176} y={88} textAnchor="middle" fill="#9A3412" fontSize={8.5} fontWeight="800" onPress={() => onPick('Nose')}>
      Nose
    </SvgText>
    <Line x1={156} y1={85} x2={110} y2={98} stroke="#C2410C" strokeWidth={1.1} />

    <Rect x={156} y={118} width={40} height={17} rx={5} fill="#FFFFFF" stroke="#C2410C" strokeWidth={1} onPress={() => onPick('Mouth')} />
    <SvgText x={176} y={130} textAnchor="middle" fill="#9A3412" fontSize={8.5} fontWeight="800" onPress={() => onPick('Mouth')}>
      Mouth
    </SvgText>
    <Line x1={148} y1={126} x2={121} y2={117} stroke="#C2410C" strokeWidth={1.1} />

    <Rect x={66} y={154} width={76} height={22} rx={7} fill="#C2410C" onPress={() => onPick('Tongue')} />
    <SvgText x={104} y={168} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Tongue')}>
      Tongue
    </SvgText>
    <Line x1={104} y1={125} x2={104} y2={154} stroke="#C2410C" strokeWidth={1.3} />

    {/* Right Panel: The 5 Senses */}
    <Rect x={208} y={6} width={146} height={186} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    <SvgText x={281} y={22} textAnchor="middle" fill="#0F172A" fontSize={10} fontWeight="800">
      5 Human Senses
    </SvgText>

    <Rect x={218} y={32} width={126} height={26} rx={7} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.2} onPress={() => onPick('Sight')} />
    <SvgText x={281} y={48} textAnchor="middle" fill="#0369A1" fontSize={9.5} fontWeight="800" onPress={() => onPick('Sight')}>
      Sight  -  Eye
    </SvgText>

    <Rect x={218} y={63} width={126} height={26} rx={7} fill="#F2EDFD" stroke="#7C3AED" strokeWidth={1.2} onPress={() => onPick('Hearing')} />
    <SvgText x={281} y={79} textAnchor="middle" fill="#6D28D9" fontSize={9.5} fontWeight="800" onPress={() => onPick('Hearing')}>
      Hearing  -  Ear
    </SvgText>

    <Rect x={218} y={94} width={126} height={26} rx={7} fill="#ECFDF5" stroke="#16A34A" strokeWidth={1.2} onPress={() => onPick('Smell')} />
    <SvgText x={281} y={110} textAnchor="middle" fill="#15803D" fontSize={9.5} fontWeight="800" onPress={() => onPick('Smell')}>
      Smell  -  Nose
    </SvgText>

    <Rect x={218} y={125} width={126} height={26} rx={7} fill="#FFF1F2" stroke="#E11D48" strokeWidth={1.2} onPress={() => onPick('Taste')} />
    <SvgText x={281} y={141} textAnchor="middle" fill="#BE123C" fontSize={9.5} fontWeight="800" onPress={() => onPick('Taste')}>
      Taste  -  Tongue
    </SvgText>

    <Rect x={218} y={156} width={126} height={26} rx={7} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.2} onPress={() => onPick('Touch')} />
    <SvgText x={281} y={172} textAnchor="middle" fill="#92400E" fontSize={9.5} fontWeight="800" onPress={() => onPick('Touch')}>
      Touch  -  Hand
    </SvgText>
  </Svg>
);

const Cat06HealthClinicDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Top Left: Hospital & Ambulance */}
    <Rect x={6} y={6} width={170} height={124} rx={12} fill="#EFF6FF" stroke="#3B82F6" strokeWidth={1.5} />
    <Rect x={18} y={18} width={80} height={66} rx={6} fill="#FFFFFF" stroke="#1E293B" strokeWidth={1.8} onPress={() => onPick('Hospital')} />
    <Path d="M58 26 V40 M51 33 H65" fill="none" stroke="#DC2626" strokeWidth={4} strokeLinecap="round" />
    <Rect x={34} y={50} width={14} height={12} rx={2} fill="#93C5FD" />
    <Rect x={68} y={50} width={14} height={12} rx={2} fill="#93C5FD" />
    <Rect x={50} y={64} width={16} height={20} fill="#1D4ED8" />
    <SvgText x={58} y={98} textAnchor="middle" fill="#1E3A8A" fontSize={9.5} fontWeight="800" onPress={() => onPick('Hospital')}>
      Hospital
    </SvgText>

    {/* Mini Ambulance */}
    <Path d="M108 58 H144 L158 68 V82 H108 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth={1.6} onPress={() => onPick('Ambulance')} />
    <Path d="M122 63 V75 M116 69 H128" fill="none" stroke="#DC2626" strokeWidth={2.5} />
    <Circle cx={118} cy={83} r={4.5} fill="#0F172A" />
    <Circle cx={148} cy={83} r={4.5} fill="#0F172A" />
    <SvgText x={134} y={100} textAnchor="middle" fill="#991B1B" fontSize={9} fontWeight="800" onPress={() => onPick('Ambulance')}>
      Ambulance
    </SvgText>

    {/* Top Right: Doctor + Nurse Care Room */}
    <Rect x={184} y={6} width={170} height={124} rx={12} fill="#ECFDF5" stroke="#0F766E" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#065F46" fontSize={10} fontWeight="800">
      Clinic Care Team
    </SvgText>

    {/* Doctor */}
    <Circle cx={224} cy={46} r={10} fill="#FDE6D2" />
    <Path d="M204 82 C204 64 244 64 244 82 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth={1.8} onPress={() => onPick('Doctor')} />
    <Path d="M214 68 C214 78 234 78 234 68" fill="none" stroke="#0369A1" strokeWidth={2} />
    <Rect x={198} y={90} width={52} height={18} rx={6} fill="#0F766E" onPress={() => onPick('Doctor')} />
    <SvgText x={224} y={102} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Doctor')}>
      Doctor
    </SvgText>

    {/* Nurse */}
    <Circle cx={312} cy={46} r={10} fill="#FDE6D2" />
    <Rect x={302} y={31} width={20} height={7} rx={2} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.2} />
    <Path d="M292 82 C292 64 332 64 332 82 Z" fill="#0284C7" onPress={() => onPick('Nurse')} />
    <Rect x={286} y={90} width={52} height={18} rx={6} fill="#0284C7" onPress={() => onPick('Nurse')} />
    <SvgText x={312} y={102} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Nurse')}>
      Nurse
    </SvgText>

    {/* Bottom Strip: Symptoms & Care Tools */}
    <Rect x={6} y={138} width={348} height={54} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    <SvgText x={180} y={154} textAnchor="middle" fill="#475569" fontSize={9} fontWeight="700">
      Symptom Check and Medicine Recovery
    </SvgText>

    <Rect x={14} y={160} width={78} height={22} rx={8} fill="#FEE2E2" onPress={() => onPick('Fever')} />
    <SvgText x={53} y={174} textAnchor="middle" fill="#B91C1C" fontSize={9.5} fontWeight="800" onPress={() => onPick('Fever')}>
      Fever
    </SvgText>

    <Rect x={100} y={160} width={78} height={22} rx={8} fill="#FEF3C7" onPress={() => onPick('Bandage')} />
    <SvgText x={139} y={174} textAnchor="middle" fill="#92400E" fontSize={9.5} fontWeight="800" onPress={() => onPick('Bandage')}>
      Bandage
    </SvgText>

    <Rect x={186} y={160} width={78} height={22} rx={8} fill="#F2EDFD" onPress={() => onPick('Pill')} />
    <SvgText x={225} y={174} textAnchor="middle" fill="#6D28D9" fontSize={9.5} fontWeight="800" onPress={() => onPick('Pill')}>
      Pill
    </SvgText>

    <Rect x={272} y={160} width={74} height={22} rx={8} fill="#DCFCE7" onPress={() => onPick('Healthy')} />
    <SvgText x={309} y={174} textAnchor="middle" fill="#15803D" fontSize={9.5} fontWeight="800" onPress={() => onPick('Healthy')}>
      Healthy
    </SvgText>
  </Svg>
);

const Cat07HouseRoomsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={200} viewBox="0 0 360 200">
    {/* Sky background */}
    <Rect x={6} y={6} width={348} height={188} rx={12} fill="#F0FDF4" stroke="#84CC16" strokeWidth={1.5} />

    {/* Roof + Chimney + Attic */}
    <Rect x={252} y={14} width={16} height={22} rx={2} fill="#B91C1C" onPress={() => onPick('Chimney')} />
    <Path d="M40 54 L180 14 L320 54 Z" fill="#C2410C" stroke="#7C2D12" strokeWidth={2} onPress={() => onPick('Roof')} />
    <SvgText x={180} y={40} textAnchor="middle" fill="#FFFFFF" fontSize={10} fontWeight="800" onPress={() => onPick('Roof')}>
      Roof and Attic
    </SvgText>

    {/* Upper Floor: Bedroom & Bathroom */}
    <Rect x={54} y={54} width={132} height={60} fill="#E0F2FE" stroke="#475569" strokeWidth={2} onPress={() => onPick('Bedroom')} />
    <Rect x={66} y={84} width={44} height={16} rx={3} fill="#0284C7" />
    <Rect x={68} y={78} width={14} height={6} rx={2} fill="#FFFFFF" />
    <Rect x={144} y={64} width={28} height={24} rx={2} fill="#BAE6FD" stroke="#0369A1" strokeWidth={1.8} onPress={() => onPick('Window')} />
    <SvgText x={118} y={73} textAnchor="middle" fill="#0369A1" fontSize={9.5} fontWeight="800" onPress={() => onPick('Bedroom')}>
      Bedroom
    </SvgText>

    <Rect x={186} y={54} width={120} height={60} fill="#ECFDF5" stroke="#475569" strokeWidth={2} onPress={() => onPick('Bathroom')} />
    <Path d="M210 86 H266 V94 C266 101 256 104 238 104 C220 104 210 101 210 94 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth={1.8} />
    <SvgText x={246} y={73} textAnchor="middle" fill="#0F766E" fontSize={9.5} fontWeight="800" onPress={() => onPick('Bathroom')}>
      Bathroom
    </SvgText>

    {/* Ground Floor: Living room + Kitchen + Stairs + Door */}
    <Rect x={54} y={114} width={124} height={62} fill="#FEF3C7" stroke="#475569" strokeWidth={2} onPress={() => onPick('Living room')} />
    <Rect x={64} y={142} width={46} height={18} rx={4} fill="#D97706" />
    <Rect x={136} y={136} width={24} height={38} rx={2} fill="#92400E" onPress={() => onPick('Door')} />
    <Circle cx={155} cy={156} r={2} fill="#FACC15" />
    <SvgText x={100} y={131} textAnchor="middle" fill="#92400E" fontSize={9.5} fontWeight="800" onPress={() => onPick('Living room')}>
      Living room
    </SvgText>

    <Rect x={178} y={114} width={128} height={62} fill="#FCF0E9" stroke="#475569" strokeWidth={2} onPress={() => onPick('Kitchen')} />
    <Rect x="228" y="146" width="66" height="24" rx="2" fill="#EA580C" />
    <SvgText x={254} y={131} textAnchor="middle" fill="#9A3412" fontSize={9.5} fontWeight="800" onPress={() => onPick('Kitchen')}>
      Kitchen
    </SvgText>

    {/* Stairs connecting floors */}
    <Path d="M180 174 H194 V162 H206 V150 H218 V174 Z" fill="#4D7C0F" onPress={() => onPick('Stairs')} />
    <Rect x={182} y={176} width={44} height={14} rx={4} fill="#4D7C0F" onPress={() => onPick('Stairs')} />
    <SvgText x={204} y={186} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight="800" onPress={() => onPick('Stairs')}>
      Stairs
    </SvgText>

    {/* Front Door & Window callouts */}
    <Rect x={62} y={176} width={54} height={14} rx={4} fill="#92400E" onPress={() => onPick('Door')} />
    <SvgText x={89} y={186} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight="800" onPress={() => onPick('Door')}>
      Door
    </SvgText>
    <Rect x={242} y={176} width={60} height={14} rx={4} fill="#0369A1" onPress={() => onPick('Window')} />
    <SvgText x={272} y={186} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight="800" onPress={() => onPick('Window')}>
      Window
    </SvgText>
  </Svg>
);

const Cat08BedroomBathDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Bedroom */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#EFF6FF" stroke="#0284C7" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight="800">
      Bedroom Zone
    </SvgText>

    {/* Bed + Pillow + Blanket */}
    <Rect x={20} y={50} width={8} height={54} rx={2} fill="#78350F" />
    <Rect x={28} y={68} width={104} height={24} rx={4} fill="#0284C7" onPress={() => onPick('Bed')} />
    <Rect x={32} y={58} width={28} height={10} rx={3} fill="#FFFFFF" stroke="#0369A1" strokeWidth={1.2} onPress={() => onPick('Pillow')} />
    <Rect x={74} y={68} width={58} height={24} rx={4} fill="#E11D48" onPress={() => onPick('Blanket')} />
    <Rect x={140} y={40} width={28} height={62} rx={3} fill="#92400E" onPress={() => onPick('Wardrobe')} />
    <Line x1={154} y1={40} x2={154} y2={102} stroke="#FDE68A" strokeWidth={1.5} />

    <Rect x={16} y={114} width={70} height={22} rx={7} fill="#0369A1" onPress={() => onPick('Bed')} />
    <SvgText x={51} y={128} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Bed')}>
      Bed
    </SvgText>
    <Rect x={92} y={114} width={74} height={22} rx={7} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.2} onPress={() => onPick('Pillow')} />
    <SvgText x={129} y={128} textAnchor="middle" fill="#0369A1" fontSize={9.5} fontWeight="800" onPress={() => onPick('Pillow')}>
      Pillow
    </SvgText>
    <Rect x={16} y={146} width={70} height={22} rx={7} fill="#E11D48" onPress={() => onPick('Blanket')} />
    <SvgText x={51} y={160} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Blanket')}>
      Blanket
    </SvgText>
    <Rect x={92} y={146} width={74} height={22} rx={7} fill="#92400E" onPress={() => onPick('Wardrobe')} />
    <SvgText x={129} y={160} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Wardrobe')}>
      Wardrobe
    </SvgText>

    {/* Right Panel: Bathroom */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#ECFDF5" stroke="#0F766E" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#065F46" fontSize={10} fontWeight="800">
      Bath and Hygiene
    </SvgText>

    {/* Shower + Mirror + Bathtub */}
    <Path d="M204 42 H222 L230 50 H210 Z" fill="#475569" onPress={() => onPick('Shower')} />
    <Line x1={215} y1={52} x2={212} y2={68} stroke="#0284C7" strokeWidth={2} strokeDasharray="3 2" />
    <Line x1={222} y1={52} x2={224} y2={68} stroke="#0284C7" strokeWidth={2} strokeDasharray="3 2" />

    <Ellipse cx={274} cy={52} rx={16} ry={18} fill="#BAE6FD" stroke="#B45309" strokeWidth={2.2} onPress={() => onPick('Mirror')} />
    <Rect x={312} y={38} width={28} height={36} rx={3} fill="#0D9488" onPress={() => onPick('Towel')} />
    <Path d="M198 78 H292 V86 C292 98 276 102 245 102 C214 102 198 98 198 86 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth={2} onPress={() => onPick('Bathtub')} />

    <Rect x={194} y={114} width={72} height={22} rx={7} fill="#0284C7" onPress={() => onPick('Bathtub')} />
    <SvgText x={230} y={128} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Bathtub')}>
      Bathtub
    </SvgText>
    <Rect x={272} y={114} width={72} height={22} rx={7} fill="#0F766E" onPress={() => onPick('Shower')} />
    <SvgText x={308} y={128} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Shower')}>
      Shower
    </SvgText>
    <Rect x={194} y={146} width={72} height={22} rx={7} fill="#FCE7F3" stroke="#E11D48" strokeWidth={1.2} onPress={() => onPick('Soap')} />
    <SvgText x={230} y={160} textAnchor="middle" fill="#BE123C" fontSize={9.5} fontWeight="800" onPress={() => onPick('Soap')}>
      Soap
    </SvgText>
    <Rect x={272} y={146} width={72} height={22} rx={7} fill="#14B8A6" onPress={() => onPick('Towel')} />
    <SvgText x={308} y={160} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Towel')}>
      Towel
    </SvgText>
  </Svg>
);

const Cat09LivingChoresDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Top Living Lounge Scene */}
    <Rect x={6} y={6} width={348} height={124} rx={12} fill="#FFFBEB" stroke="#F59E0B" strokeWidth={1.5} />
    <SvgText x={180} y={22} textAnchor="middle" fill="#92400E" fontSize={10} fontWeight="800">
      Living Lounge and Daily Care
    </SvgText>

    {/* Bookshelf */}
    <Rect x={20} y={32} width={54} height={68} rx={3} fill="#78350F" onPress={() => onPick('Bookshelf')} />
    <Rect x={26} y={38} width={42} height={22} fill="#FDE68A" />
    <Rect x={30} y={42} width={8} height={18} fill="#E11D48" />
    <Rect x={41} y={40} width={8} height={20} fill="#0369A1" />
    <Rect x={52} y={43} width={8} height={17} fill="#16A34A" />
    <SvgText x={47} y={114} textAnchor="middle" fill="#78350F" fontSize={9} fontWeight="800" onPress={() => onPick('Bookshelf')}>
      Bookshelf
    </SvgText>

    {/* Sofa + Rug + Coffee Table */}
    <Rect x={92} y={96} width={118} height={16} rx={4} fill="#FDBA74" />
    <Rect x={98} y={44} width={106} height={36} rx={6} fill="#D97706" onPress={() => onPick('Sofa')} />
    <Rect x={90} y={56} width={122} height={28} rx={5} fill="#B45309" onPress={() => onPick('Sofa')} />
    <Rect x={120} y={84} width={62} height={12} rx={3} fill="#78350F" onPress={() => onPick('Coffee table')} />
    <SvgText x={151} y={39} textAnchor="middle" fill="#92400E" fontSize={9.5} fontWeight="800" onPress={() => onPick('Sofa')}>
      Sofa
    </SvgText>

    {/* Lamp */}
    <Path d="M226 42 H250 L256 60 H220 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth={1.5} onPress={() => onPick('Lamp')} />
    <Line x1={238} y1={60} x2={238} y2={92} stroke="#334155" strokeWidth={3} />
    <Rect x={226} y={92} width={24} height={6} rx={2} fill="#334155" />
    <SvgText x={238} y={114} textAnchor="middle" fill="#92400E" fontSize={9} fontWeight="800" onPress={() => onPick('Lamp')}>
      Lamp
    </SvgText>

    {/* Television */}
    <Rect x={274} y={38} width={66} height={42} rx={4} fill="#1E293B" onPress={() => onPick('Television')} />
    <Rect x={280} y={44} width={54} height={30} rx={2} fill="#38BDF8" />
    <Line x1={307} y1={80} x2={307} y2={92} stroke="#1E293B" strokeWidth={3} />
    <Rect x={293} y={92} width={28} height={5} rx={2} fill="#1E293B" />
    <SvgText x={307} y={114} textAnchor="middle" fill="#0F172A" fontSize={9} fontWeight="800" onPress={() => onPick('Television')}>
      Television
    </SvgText>

    {/* Bottom Strip: Daily Cleaning & Security Chores */}
    <Rect x={6} y={138} width={348} height={54} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    <SvgText x={180} y={154} textAnchor="middle" fill="#475569" fontSize={9} fontWeight="700">
      Daily Cleaning and Home Tools
    </SvgText>

    <Rect x={14} y={160} width={64} height={22} rx={8} fill="#EFF6E3" onPress={() => onPick('Broom')} />
    <SvgText x={46} y={174} textAnchor="middle" fill="#4D7C0F" fontSize={9} fontWeight="800" onPress={() => onPick('Broom')}>
      Broom
    </SvgText>

    <Rect x={84} y={160} width={60} height={22} rx={8} fill="#E0F2FE" onPress={() => onPick('Mop')} />
    <SvgText x={114} y={174} textAnchor="middle" fill="#0369A1" fontSize={9} fontWeight="800" onPress={() => onPick('Mop')}>
      Mop
    </SvgText>

    <Rect x={150} y={160} width={68} height={22} rx={8} fill="#FEE2E2" onPress={() => onPick('Vacuum')} />
    <SvgText x={184} y={174} textAnchor="middle" fill="#DC2626" fontSize={9} fontWeight="800" onPress={() => onPick('Vacuum')}>
      Vacuum
    </SvgText>

    <Rect x={224} y={160} width={68} height={22} rx={8} fill="#DCFCE7" onPress={() => onPick('Recycle')} />
    <SvgText x={258} y={174} textAnchor="middle" fill="#15803D" fontSize={9} fontWeight="800" onPress={() => onPick('Recycle')}>
      Recycle
    </SvgText>

    <Rect x={298} y={160} width={48} height={22} rx={8} fill="#FEF3C7" onPress={() => onPick('Key')} />
    <SvgText x={322} y={174} textAnchor="middle" fill="#B45309" fontSize={9} fontWeight="800" onPress={() => onPick('Key')}>
      Key
    </SvgText>
  </Svg>
);

const Cat10KitchenToolsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Table Place Setting */}
    <Rect x={6} y={6} width={170} height={124} rx={12} fill="#FFF7ED" stroke="#EA580C" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#9A3412" fontSize={10} fontWeight="800">
      Table Setting
    </SvgText>

    {/* Fork */}
    <Line x1={32} y1={38} x2={32} y2={88} stroke="#475569" strokeWidth={3.5} strokeLinecap="round" onPress={() => onPick('Fork')} />
    <Line x1={27} y1={38} x2={27} y2={52} stroke="#475569" strokeWidth={2} />
    <Line x1={37} y1={38} x2={37} y2={52} stroke="#475569" strokeWidth={2} />
    <SvgText x={32} y={104} textAnchor="middle" fill="#C2410C" fontSize={9} fontWeight="800" onPress={() => onPick('Fork')}>
      Fork
    </SvgText>

    {/* Plate */}
    <Circle cx={88} cy={62} r={24} fill="#FFFFFF" stroke="#0369A1" strokeWidth={2.2} onPress={() => onPick('Plate')} />
    <Circle cx={88} cy={62} r={15} fill="#E0F2FE" />
    <SvgText x={88} y={104} textAnchor="middle" fill="#0369A1" fontSize={9} fontWeight="800" onPress={() => onPick('Plate')}>
      Plate
    </SvgText>

    {/* Knife & Spoon */}
    <Path d="M126 38 C132 40 132 54 130 62 V88" fill="none" stroke="#475569" strokeWidth={3.5} strokeLinecap="round" onPress={() => onPick('Knife')} />
    <SvgText x={128} y={104} textAnchor="middle" fill="#C2410C" fontSize={9} fontWeight="800" onPress={() => onPick('Knife')}>
      Knife
    </SvgText>

    <Ellipse cx={154} cy={46} rx={6} ry={9} fill="#CBD5E1" stroke="#475569" strokeWidth={1.6} onPress={() => onPick('Spoon')} />
    <Line x1={154} y1={55} x2={154} y2={88} stroke="#475569" strokeWidth={3.2} strokeLinecap="round" onPress={() => onPick('Spoon')} />
    <SvgText x={154} y={104} textAnchor="middle" fill="#C2410C" fontSize={9} fontWeight="800" onPress={() => onPick('Spoon')}>
      Spoon
    </SvgText>

    {/* Right Panel: Cooking Zone */}
    <Rect x={184} y={6} width={170} height={124} rx={12} fill="#FEF2F2" stroke="#DC2626" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#991B1B" fontSize={10} fontWeight="800">
      Cooking Station
    </SvgText>

    {/* Kettle */}
    <Path d="M204 78 L210 50 H238 L244 78 Z" fill="#DC2626" onPress={() => onPick('Kettle')} />
    <Path d="M210 50 A14 14 0 0 1 238 50" fill="none" stroke="#1E293B" strokeWidth={3} />
    <Path d="M240 60 L252 51 L250 64 Z" fill="#DC2626" />
    <SvgText x={224} y={104} textAnchor="middle" fill="#991B1B" fontSize={9} fontWeight="800" onPress={() => onPick('Kettle')}>
      Kettle
    </SvgText>

    {/* Oven */}
    <Rect x={274} y={40} width={58} height={46} rx={4} fill="#475569" onPress={() => onPick('Oven')} />
    <Circle cx={288} cy={46} r={2} fill="#FFFFFF" />
    <Circle cx={303} cy={46} r={2} fill="#FFFFFF" />
    <Circle cx={318} cy={46} r={2} fill="#FFFFFF" />
    <Rect x={281} y={53} width={44} height={27} rx={3} fill="#F97316" stroke="#1E293B" strokeWidth={1.6} />
    <SvgText x={303} y={104} textAnchor="middle" fill="#0F172A" fontSize={9} fontWeight="800" onPress={() => onPick('Oven')}>
      Oven
    </SvgText>

    {/* Bottom Strip: Prep Tools */}
    <Rect x={6} y={138} width={348} height={54} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    <SvgText x={180} y={154} textAnchor="middle" fill="#475569" fontSize={9} fontWeight="700">
      Prep Utensils and Appliances
    </SvgText>

    <Rect x={14} y={160} width={78} height={22} rx={8} fill="#FCF0E9" onPress={() => onPick('Frying pan')} />
    <SvgText x={53} y={174} textAnchor="middle" fill="#C2410C" fontSize={9} fontWeight="800" onPress={() => onPick('Frying pan')}>
      Frying pan
    </SvgText>

    <Rect x={100} y={160} width={76} height={22} rx={8} fill="#FEF3C7" onPress={() => onPick('Cutting board')} />
    <SvgText x={138} y={174} textAnchor="middle" fill="#B45309" fontSize={9} fontWeight="800" onPress={() => onPick('Cutting board')}>
      Cut board
    </SvgText>

    <Rect x={184} y={160} width={78} height={22} rx={8} fill="#ECFDF5" onPress={() => onPick('Blender')} />
    <SvgText x={223} y={174} textAnchor="middle" fill="#047857" fontSize={9} fontWeight="800" onPress={() => onPick('Blender')}>
      Blender
    </SvgText>

    <Rect x={270} y={160} width={76} height={22} rx={8} fill="#E0F2FE" onPress={() => onPick('Refrigerator')} />
    <SvgText x={308} y={174} textAnchor="middle" fill="#0369A1" fontSize={9} fontWeight="800" onPress={() => onPick('Refrigerator')}>
      Fridge
    </SvgText>
  </Svg>
);

const Cat11MealsDishesDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Daily Meal Times Timeline */}
    <Rect x={6} y={6} width={348} height={74} rx={12} fill="#ECFDF5" stroke="#059669" strokeWidth={1.5} />
    <SvgText x={180} y={21} textAnchor="middle" fill="#065F46" fontSize={10} fontWeight="800">
      Daily Meal Schedule
    </SvgText>

    <Rect x={16} y={28} width={104} height={42} rx={8} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.2} onPress={() => onPick('Breakfast')} />
    <SvgText x={68} y={45} textAnchor="middle" fill="#92400E" fontSize={10} fontWeight="800" onPress={() => onPick('Breakfast')}>
      Breakfast
    </SvgText>
    <SvgText x={68} y={60} textAnchor="middle" fill="#B45309" fontSize={8.5} fontWeight="700">
      08:00 Morning
    </SvgText>

    <Rect x={128} y={28} width={104} height={42} rx={8} fill="#FFFFFF" stroke="#047857" strokeWidth={1.4} onPress={() => onPick('Lunch')} />
    <SvgText x={180} y={45} textAnchor="middle" fill="#047857" fontSize={10} fontWeight="800" onPress={() => onPick('Lunch')}>
      Lunch
    </SvgText>
    <SvgText x={180} y={60} textAnchor="middle" fill="#0F766E" fontSize={8.5} fontWeight="700">
      12:30 Midday
    </SvgText>

    <Rect x={240} y={28} width={104} height={42} rx={8} fill="#F2EDFD" stroke="#6D28D9" strokeWidth={1.2} onPress={() => onPick('Dinner')} />
    <SvgText x={292} y={45} textAnchor="middle" fill="#5B21B6" fontSize={10} fontWeight="800" onPress={() => onPick('Dinner')}>
      Dinner
    </SvgText>
    <SvgText x={292} y={60} textAnchor="middle" fill="#6D28D9" fontSize={8.5} fontWeight="700">
      19:00 Evening
    </SvgText>

    {/* Lower Dishes Showcase */}
    <Rect x={6} y={88} width={348} height={104} rx={12} fill="#FFFBEB" stroke="#D97706" strokeWidth={1.5} />
    <SvgText x={180} y={104} textAnchor="middle" fill="#92400E" fontSize={10} fontWeight="800">
      Everyday Staples and Dishes
    </SvgText>

    {/* Bread */}
    <Path d="M22 134 C22 120 62 120 62 134 L58 156 H26 Z" fill="#FDE68A" stroke="#B45309" strokeWidth={2} onPress={() => onPick('Bread')} />
    <Rect x={14} y={162} width={56} height={20} rx={7} fill="#B45309" onPress={() => onPick('Bread')} />
    <SvgText x={42} y={175} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Bread')}>
      Bread
    </SvgText>

    {/* Egg */}
    <Circle cx={106} cy={138} r={18} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.6} onPress={() => onPick('Egg')} />
    <Circle cx={106} cy={138} r={8} fill="#FACC15" />
    <Rect x={78} y={162} width={56} height={20} rx={7} fill="#D97706" onPress={() => onPick('Egg')} />
    <SvgText x={106} y={175} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Egg')}>
      Egg
    </SvgText>

    {/* Rice */}
    <Path d="M150 138 C150 124 190 124 190 138 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.4} onPress={() => onPick('Rice')} />
    <Path d="M144 138 H196 C194 152 184 156 170 156 C156 156 146 152 144 138 Z" fill="#0F766E" onPress={() => onPick('Rice')} />
    <Rect x={142} y={162} width={56} height={20} rx={7} fill="#0F766E" onPress={() => onPick('Rice')} />
    <SvgText x={170} y={175} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Rice')}>
      Rice
    </SvgText>

    {/* Soup */}
    <Path d="M210 136 H262 C260 151 250 156 236 156 C222 156 212 151 210 136 Z" fill="#047857" onPress={() => onPick('Soup')} />
    <Ellipse cx={236} cy={136} rx={22} ry={5} fill="#EA580C" />
    <Rect x={208} y={162} width={56} height={20} rx={7} fill="#EA580C" onPress={() => onPick('Soup')} />
    <SvgText x={236} y={175} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Soup')}>
      Soup
    </SvgText>

    {/* Pizza */}
    <Path d="M288 122 Q312 115 336 122 L312 156 Z" fill="#FACC15" stroke="#B45309" strokeWidth={1.8} onPress={() => onPick('Pizza')} />
    <Circle cx={312} cy={133} r={3.5} fill="#DC2626" />
    <Rect x={284} y={162} width={58} height={20} rx={7} fill="#DC2626" onPress={() => onPick('Pizza')} />
    <SvgText x={313} y={175} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Pizza')}>
      Pizza
    </SvgText>
  </Svg>
);

const Cat12DrinksSnacksDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Drinks */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight="800">
      Hot and Cold Drinks
    </SvgText>

    {/* Water Glass */}
    <Path d="M28 40 H62 L58 84 H32 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth={2} onPress={() => onPick('Water')} />
    <Path d="M30 56 H60 L58 82 H32 Z" fill="#38BDF8" />
    <Rect x={16} y={94} width={58} height={20} rx={7} fill="#0284C7" onPress={() => onPick('Water')} />
    <SvgText x={45} y={107} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Water')}>
      Water
    </SvgText>

    {/* Tea Cup */}
    <Path d="M84 48 H120 L116 78 H88 Z" fill="#0F766E" onPress={() => onPick('Tea')} />
    <Path d="M120 53 H126 C129 53 129 67 120 67" fill="none" stroke="#0F766E" strokeWidth={2.5} />
    <Rect x={78} y={94} width={48} height={20} rx={7} fill="#0F766E" onPress={() => onPick('Tea')} />
    <SvgText x={102} y={107} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Tea')}>
      Tea
    </SvgText>

    {/* Juice */}
    <Rect x={136} y={44} width={28} height={40} rx={4} fill="#EA580C" onPress={() => onPick('Juice')} />
    <Circle cx={150} cy={64} r={7} fill="#FACC15" />
    <Rect x={130} y={94} width={40} height={20} rx={7} fill="#EA580C" onPress={() => onPick('Juice')} />
    <SvgText x={150} y={107} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Juice')}>
      Juice
    </SvgText>

    {/* Bottom Left Row: Coffee & Ice cream / Soda */}
    <Rect x={16} y={128} width={72} height={24} rx={8} fill="#78350F" onPress={() => onPick('Coffee')} />
    <SvgText x={52} y={143} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Coffee')}>
      Coffee
    </SvgText>
    <Rect x={94} y={128} width={74} height={24} rx={8} fill="#FACC15" onPress={() => onPick('Lemonade')} />
    <SvgText x={131} y={143} textAnchor="middle" fill="#78350F" fontSize={9} fontWeight="800" onPress={() => onPick('Lemonade')}>
      Lemonade
    </SvgText>
    <Rect x={16} y={160} width={152} height={22} rx={7} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.2} onPress={() => onPick('Milkshake')} />
    <SvgText x={92} y={174} textAnchor="middle" fill="#0369A1" fontSize={9} fontWeight="800" onPress={() => onPick('Milkshake')}>
      Smoothie and Milkshake
    </SvgText>

    {/* Right Panel: Snacks & Treats */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#FDF2F8" stroke="#6D28D9" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#5B21B6" fontSize={10} fontWeight="800">
      Treats and Snacks
    </SvgText>

    {/* Cake */}
    <Path d="M198 62 L242 44 V78 H198 Z" fill="#FDE68A" stroke="#D97706" strokeWidth={1.6} onPress={() => onPick('Cake')} />
    <Line x1={198} y1={70} x2={242} y2={70} stroke="#F43F5E" strokeWidth={3} />
    <Circle cx={228} cy={46} r={4} fill="#DC2626" />
    <Rect x={194} y={94} width={54} height={20} rx={7} fill="#6D28D9" onPress={() => onPick('Cake')} />
    <SvgText x={221} y={107} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Cake')}>
      Cake
    </SvgText>

    {/* Cookie */}
    <Circle cx={274} cy={62} r={19} fill="#D97706" stroke="#92400E" strokeWidth={1.6} onPress={() => onPick('Cookie')} />
    <Circle cx={268} cy={56} r={2.5} fill="#451A03" />
    <Circle cx={280} cy={59} r={2.5} fill="#451A03" />
    <Circle cx={272} cy={68} r={2.5} fill="#451A03" />
    <Rect x={252} y={94} width={48} height={20} rx={7} fill="#B45309" onPress={() => onPick('Cookie')} />
    <SvgText x={276} y={107} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Cookie')}>
      Cookie
    </SvgText>

    {/* Ice cream */}
    <Path d="M316 58 H338 L327 84 Z" fill="#F59E0B" onPress={() => onPick('Ice cream')} />
    <Circle cx={327} cy={50} r={11} fill="#F472B6" onPress={() => onPick('Ice cream')} />
    <Rect x={304} y={94} width={44} height={20} rx={7} fill="#DB2777" onPress={() => onPick('Ice cream')} />
    <SvgText x={326} y={107} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight="800" onPress={() => onPick('Ice cream')}>
      Cone
    </SvgText>

    <Rect x={194} y={128} width={72} height={24} rx={8} fill="#EC4899" onPress={() => onPick('Donut')} />
    <SvgText x={230} y={143} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Donut')}>
      Donut
    </SvgText>
    <Rect x={272} y={128} width={72} height={24} rx={8} fill="#DC2626" onPress={() => onPick('Popcorn')} />
    <SvgText x={308} y={143} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Popcorn')}>
      Popcorn
    </SvgText>
    <Rect x={194} y={160} width={150} height={22} rx={7} fill="#FFFFFF" stroke="#6D28D9" strokeWidth={1.2} onPress={() => onPick('Chocolate')} />
    <SvgText x={269} y={174} textAnchor="middle" fill="#5B21B6" fontSize={9} fontWeight="800" onPress={() => onPick('Chocolate')}>
      Chocolate and Honey
    </SvgText>
  </Svg>
);

const Cat13FruitsNutsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Top Stall: Fresh Orchard Fruits */}
    <Rect x={6} y={6} width={348} height={124} rx={12} fill="#FFF1F2" stroke="#E11D48" strokeWidth={1.5} />
    <SvgText x={180} y={22} textAnchor="middle" fill="#9F1239" fontSize={10} fontWeight="800">
      Orchard and Tropical Fruits
    </SvgText>

    {/* Apple */}
    <Path d="M40 42 C32 42 30 56 38 66 C42 70 46 67 48 67 C50 67 54 70 58 66 C66 56 64 42 56 42 Z" fill="#DC2626" onPress={() => onPick('Apple')} />
    <Ellipse cx={53} cy={36} rx={5} ry={2.5} fill="#16A34A" />
    <Rect x={20} y={96} width={56} height={20} rx={7} fill="#DC2626" onPress={() => onPick('Apple')} />
    <SvgText x={48} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Apple')}>
      Apple
    </SvgText>

    {/* Banana */}
    <Path d="M126 36 C130 54 114 70 96 68 C106 64 116 54 118 39 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth={1.5} onPress={() => onPick('Banana')} />
    <Rect x={82} y={96} width={60} height={20} rx={7} fill="#CA8A04" onPress={() => onPick('Banana')} />
    <SvgText x={112} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Banana')}>
      Banana
    </SvgText>

    {/* Mango */}
    <Ellipse cx={180} cy={55} rx={15} ry={18} transform="rotate(20 180 55)" fill="#F59E0B" onPress={() => onPick('Mango')} />
    <Rect x={148} y={96} width={64} height={20} rx={7} fill="#D97706" onPress={() => onPick('Mango')} />
    <SvgText x={180} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Mango')}>
      Mango
    </SvgText>

    {/* Lemon */}
    <Path d="M224 55 C230 43 262 43 268 55 C262 67 230 67 224 55 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth={1.5} onPress={() => onPick('Lemon')} />
    <Rect x={218} y={96} width={56} height={20} rx={7} fill="#EAB308" onPress={() => onPick('Lemon')} />
    <SvgText x={246} y={109} textAnchor="middle" fill="#422006" fontSize={9.5} fontWeight="800" onPress={() => onPick('Lemon')}>
      Lemon
    </SvgText>

    {/* Grapes */}
    <Circle cx={304} cy={46} r={6} fill="#7C3AED" onPress={() => onPick('Grapes')} />
    <Circle cx={318} cy={46} r={6} fill="#6D28D9" onPress={() => onPick('Grapes')} />
    <Circle cx={311} cy={58} r={6} fill="#7C3AED" onPress={() => onPick('Grapes')} />
    <Circle cx={311} cy={69} r={6} fill="#5B21B6" onPress={() => onPick('Grapes')} />
    <Rect x={280} y={96} width={62} height={20} rx={7} fill="#6D28D9" onPress={() => onPick('Grapes')} />
    <SvgText x={311} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Grapes')}>
      Grapes
    </SvgText>

    {/* Bottom Strip: Nuts & Berries */}
    <Rect x={6} y={138} width={348} height={54} rx={12} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.5} />
    <SvgText x={180} y={154} textAnchor="middle" fill="#92400E" fontSize={9} fontWeight="700">
      Berries and Crunchy Tree Nuts
    </SvgText>

    <Rect x={14} y={160} width={80} height={22} rx={8} fill="#FFE4E6" onPress={() => onPick('Strawberry')} />
    <SvgText x={54} y={174} textAnchor="middle" fill="#BE123C" fontSize={9} fontWeight="800" onPress={() => onPick('Strawberry')}>
      Strawberry
    </SvgText>

    <Rect x={102} y={160} width={76} height={22} rx={8} fill="#FFFFFF" onPress={() => onPick('Almond')} />
    <SvgText x={140} y={174} textAnchor="middle" fill="#92400E" fontSize={9} fontWeight="800" onPress={() => onPick('Almond')}>
      Almond
    </SvgText>

    <Rect x={186} y={160} width={76} height={22} rx={8} fill="#FFFFFF" onPress={() => onPick('Walnut')} />
    <SvgText x={224} y={174} textAnchor="middle" fill="#78350F" fontSize={9} fontWeight="800" onPress={() => onPick('Walnut')}>
      Walnut
    </SvgText>

    <Rect x={270} y={160} width={76} height={22} rx={8} fill="#ECFDF5" onPress={() => onPick('Pistachio')} />
    <SvgText x={308} y={174} textAnchor="middle" fill="#15803D" fontSize={9} fontWeight="800" onPress={() => onPick('Pistachio')}>
      Pistachio
    </SvgText>
  </Svg>
);

const Cat14VegetablesHerbsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Upper Garden Soil Cross-Section */}
    <Rect x={6} y={6} width={348} height={124} rx={12} fill="#ECFDF5" stroke="#047857" strokeWidth={1.5} />
    <SvgText x={180} y={22} textAnchor="middle" fill="#065F46" fontSize={10} fontWeight="800">
      Above Ground vs Root Vegetables
    </SvgText>

    {/* Soil line */}
    <Rect x={10} y={68} width={340} height={58} rx={8} fill="#FDE68A" />
    <Line x1={12} y1={68} x2={348} y2={68} stroke="#16A34A" strokeWidth={2.5} />

    {/* Carrot (root) */}
    <Path d="M46 42 L50 56 M54 42 L50 56 M50 38 V56" fill="none" stroke="#16A34A" strokeWidth={2.5} strokeLinecap="round" />
    <Path d="M40 58 H60 L50 92 Z" fill="#EA580C" onPress={() => onPick('Carrot')} />
    <Rect x={20} y={98} width={60} height={20} rx={7} fill="#EA580C" onPress={() => onPick('Carrot')} />
    <SvgText x={50} y={111} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Carrot')}>
      Carrot
    </SvgText>

    {/* Potato (underground) */}
    <Ellipse cx={120} cy={80} rx={17} ry={11} fill="#B45309" onPress={() => onPick('Potato')} />
    <Rect x={90} y={98} width={60} height={20} rx={7} fill="#92400E" onPress={() => onPick('Potato')} />
    <SvgText x={120} y={111} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Potato')}>
      Potato
    </SvgText>

    {/* Onion (bulb) */}
    <Line x1={188} y1={42} x2={188} y2={58} stroke="#16A34A" strokeWidth={2.5} />
    <Circle cx={188} cy={74} r={14} fill="#A855F7" onPress={() => onPick('Onion')} />
    <Rect x={160} y={98} width={56} height={20} rx={7} fill="#7C3AED" onPress={() => onPick('Onion')} />
    <SvgText x={188} y={111} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Onion')}>
      Onion
    </SvgText>

    {/* Tomato (above ground) */}
    <Circle cx={254} cy={49} r={14} fill="#DC2626" onPress={() => onPick('Tomato')} />
    <Path d="M248 36 L254 40 L260 36 Z" fill="#16A34A" />
    <Rect x={224} y={98} width={60} height={20} rx={7} fill="#DC2626" onPress={() => onPick('Tomato')} />
    <SvgText x={254} y={111} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Tomato')}>
      Tomato
    </SvgText>

    {/* Corn (above ground) */}
    <Ellipse cx={318} cy={48} rx={9} ry={15} fill="#FACC15" stroke="#CA8A04" strokeWidth={1.5} onPress={() => onPick('Corn')} />
    <Rect x={292} y={98} width={54} height={20} rx={7} fill="#CA8A04" onPress={() => onPick('Corn')} />
    <SvgText x={319} y={111} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Corn')}>
      Corn
    </SvgText>

    {/* Bottom Strip: Aromatics & Herbs */}
    <Rect x={6} y={138} width={348} height={54} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    <SvgText x={180} y={154} textAnchor="middle" fill="#475569" fontSize={9} fontWeight="700">
      Greens, Aromatics and Cooking Herbs
    </SvgText>

    <Rect x={14} y={160} width={76} height={22} rx={8} fill="#E2E8F0" onPress={() => onPick('Garlic')} />
    <SvgText x={52} y={174} textAnchor="middle" fill="#1E293B" fontSize={9.5} fontWeight="800" onPress={() => onPick('Garlic')}>
      Garlic
    </SvgText>

    <Rect x={98} y={160} width={80} height={22} rx={8} fill="#DCFCE7" onPress={() => onPick('Broccoli')} />
    <SvgText x={138} y={174} textAnchor="middle" fill="#15803D" fontSize={9.5} fontWeight="800" onPress={() => onPick('Broccoli')}>
      Broccoli
    </SvgText>

    <Rect x={186} y={160} width={76} height={22} rx={8} fill="#ECFDF5" onPress={() => onPick('Spinach')} />
    <SvgText x={224} y={174} textAnchor="middle" fill="#047857" fontSize={9.5} fontWeight="800" onPress={() => onPick('Spinach')}>
      Spinach
    </SvgText>

    <Rect x={270} y={160} width={76} height={22} rx={8} fill="#EFF6E3" onPress={() => onPick('Basil')} />
    <SvgText x={308} y={174} textAnchor="middle" fill="#4D7C0F" fontSize={9.5} fontWeight="800" onPress={() => onPick('Basil')}>
      Basil
    </SvgText>
  </Svg>
);

const Cat15MeatFishDairyDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Fresh Dairy Fridge */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#EFF6FF" stroke="#0284C7" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight="800">
      Chilled Dairy Shelf
    </SvgText>

    {/* Milk */}
    <Path d="M30 42 H54 L58 54 V88 H26 V54 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth={2} onPress={() => onPick('Milk')} />
    <Rect x={26} y={62} width={32} height={16} fill="#0284C7" />
    <Rect x={16} y={96} width={52} height={20} rx={7} fill="#0369A1" onPress={() => onPick('Milk')} />
    <SvgText x={42} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Milk')}>
      Milk
    </SvgText>

    {/* Cheese */}
    <Path d="M74 62 L114 46 L116 84 H74 Z" fill="#FACC15" stroke="#B45309" strokeWidth={1.8} onPress={() => onPick('Cheese')} />
    <Circle cx={88} cy={73} r={3.5} fill="#B45309" />
    <Circle cx={104} cy={67} r={3} fill="#B45309" />
    <Rect x={74} y={96} width={52} height={20} rx={7} fill="#CA8A04" onPress={() => onPick('Cheese')} />
    <SvgText x={100} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Cheese')}>
      Cheese
    </SvgText>

    {/* Butter */}
    <Rect x={130} y={62} width={36} height={16} rx={3} fill="#FDE047" stroke="#B45309" strokeWidth={1.5} onPress={() => onPick('Butter')} />
    <Rect x={130} y={96} width={40} height={20} rx={7} fill="#D97706" onPress={() => onPick('Butter')} />
    <SvgText x={150} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight="800" onPress={() => onPick('Butter')}>
      Butter
    </SvgText>

    <Rect x={16} y={128} width={72} height={24} rx={8} fill="#FDF2F8" stroke="#DB2777" strokeWidth={1.2} onPress={() => onPick('Yogurt')} />
    <SvgText x={52} y={143} textAnchor="middle" fill="#BE185D" fontSize={9.5} fontWeight="800" onPress={() => onPick('Yogurt')}>
      Yogurt
    </SvgText>
    <Rect x={94} y={128} width={74} height={24} rx={8} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.2} onPress={() => onPick('Mozzarella')} />
    <SvgText x={131} y={143} textAnchor="middle" fill="#0369A1" fontSize={9} fontWeight="800" onPress={() => onPick('Mozzarella')}>
      Mozzarella
    </SvgText>
    <Rect x={16} y={160} width={152} height={22} rx={7} fill="#ECFDF5" stroke="#16A34A" strokeWidth={1.2} onPress={() => onPick('Soy milk')} />
    <SvgText x={92} y={174} textAnchor="middle" fill="#15803D" fontSize={9} fontWeight="800" onPress={() => onPick('Soy milk')}>
      Soy milk and Oat milk
    </SvgText>

    {/* Right Panel: Meat, Poultry & Seafood */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#FFF7ED" stroke="#C2410C" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#9A3412" fontSize={10} fontWeight="800">
      Meat, Poultry and Fish
    </SvgText>

    {/* Chicken */}
    <Ellipse cx={218} cy={64} rx={16} ry={12} fill="#D97706" onPress={() => onPick('Chicken')} />
    <Line x1={232} y1={58} x2={242} y2={50} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />
    <Rect x={194} y={96} width={54} height={20} rx={7} fill="#D97706" onPress={() => onPick('Chicken')} />
    <SvgText x={221} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Chicken')}>
      Chicken
    </SvgText>

    {/* Fish */}
    <Path d="M332 64 L344 54 V74 Z" fill="#0369A1" onPress={() => onPick('Fish')} />
    <Ellipse cx={312} cy={64} rx={20} ry={12} fill="#0284C7" onPress={() => onPick('Fish')} />
    <Circle cx={300} cy={61} r={2.2} fill="#FFFFFF" />
    <Rect x={256} y={96} width={44} height={20} rx={7} fill="#0284C7" onPress={() => onPick('Fish')} />
    <SvgText x={278} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Fish')}>
      Fish
    </SvgText>
    <Rect x={304} y={96} width={44} height={20} rx={7} fill="#FB7185" onPress={() => onPick('Salmon')} />
    <SvgText x={326} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight="800" onPress={() => onPick('Salmon')}>
      Salmon
    </SvgText>

    <Rect x={194} y={128} width={72} height={24} rx={8} fill="#991B1B" onPress={() => onPick('Beef')} />
    <SvgText x={230} y={143} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Beef')}>
      Beef
    </SvgText>
    <Rect x={272} y={128} width={72} height={24} rx={8} fill="#E11D48" onPress={() => onPick('Shrimp')} />
    <SvgText x={308} y={143} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Shrimp')}>
      Shrimp
    </SvgText>
    <Rect x={194} y={160} width={150} height={22} rx={7} fill="#FFFFFF" stroke="#C2410C" strokeWidth={1.2} onPress={() => onPick('Seafood')} />
    <SvgText x={269} y={174} textAnchor="middle" fill="#9A3412" fontSize={9} fontWeight="800" onPress={() => onPick('Seafood')}>
      Steak, Crab and Seafood
    </SvgText>
  </Svg>
);

const Cat16ClothesShoesDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Top Rack: Daily Clothing */}
    <Rect x={6} y={6} width={348} height={124} rx={12} fill="#E8F3FA" stroke="#0369A1" strokeWidth={1.5} />
    <SvgText x={180} y={22} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight="800">
      Wardrobe Outfit Map
    </SvgText>

    {/* Shirt */}
    <Path d="M38 36 L24 46 L31 53 L36 48 V78 H62 V48 L67 53 L74 46 L60 36 L49 43 Z" fill="#0369A1" onPress={() => onPick('Shirt')} />
    <Rect x={20} y={96} width={58} height={20} rx={7} fill="#0369A1" onPress={() => onPick('Shirt')} />
    <SvgText x={49} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Shirt')}>
      Shirt
    </SvgText>

    {/* Jacket */}
    <Path d="M122 36 L108 58 L115 62 L120 49 V78 H148 V49 L153 62 L160 58 L146 36 Z" fill="#EA580C" onPress={() => onPick('Jacket')} />
    <Rect x={102} y={96} width={64} height={20} rx={7} fill="#EA580C" onPress={() => onPick('Jacket')} />
    <SvgText x={134} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Jacket')}>
      Jacket
    </SvgText>

    {/* Pants */}
    <Path d="M202 36 H232 L236 80 H223 L217 55 L211 80 H198 Z" fill="#1E3A8A" onPress={() => onPick('Pants')} />
    <Rect x={186} y={96} width={62} height={20} rx={7} fill="#1E3A8A" onPress={() => onPick('Pants')} />
    <SvgText x={217} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Pants')}>
      Pants
    </SvgText>

    {/* Dress */}
    <Path d="M294 34 L289 50 L278 80 H322 L311 50 L306 34 L300 40 Z" fill="#DB2777" onPress={() => onPick('Dress')} />
    <Rect x={268} y={96} width={66} height={20} rx={7} fill="#DB2777" onPress={() => onPick('Dress')} />
    <SvgText x={301} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Dress')}>
      Dress
    </SvgText>

    {/* Bottom Rack: Footwear */}
    <Rect x={6} y={138} width={348} height={54} rx={12} fill="#FFFBEB" stroke="#D97706" strokeWidth={1.5} />
    <SvgText x={180} y={154} textAnchor="middle" fill="#92400E" fontSize={9} fontWeight="700">
      Footwear and Warm Layers
    </SvgText>

    <Rect x={14} y={160} width={76} height={22} rx={8} fill="#78350F" onPress={() => onPick('Shoes')} />
    <SvgText x={52} y={174} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Shoes')}>
      Shoes
    </SvgText>

    <Rect x={98} y={160} width={80} height={22} rx={8} fill="#2563EB" onPress={() => onPick('Sneakers')} />
    <SvgText x={138} y={174} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Sneakers')}>
      Sneakers
    </SvgText>

    <Rect x={186} y={160} width={76} height={22} rx={8} fill="#92400E" onPress={() => onPick('Boots')} />
    <SvgText x={224} y={174} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Boots')}>
      Boots
    </SvgText>

    <Rect x={270} y={160} width={76} height={22} rx={8} fill="#E11D48" onPress={() => onPick('Socks')} />
    <SvgText x={308} y={174} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Socks')}>
      Socks
    </SvgText>
  </Svg>
);

const Cat17WearablesCareDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Head & Weather Wearables */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#F2EDFD" stroke="#6D28D9" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#5B21B6" fontSize={10} fontWeight="800">
      Head and Weather Gear
    </SvgText>

    {/* Hat */}
    <Path d="M30 62 L35 42 H61 L66 62 Z" fill="#92400E" onPress={() => onPick('Hat')} />
    <Ellipse cx={48} cy={64} rx={24} ry={5} fill="#78350F" onPress={() => onPick('Hat')} />
    <Rect x={16} y={92} width={64} height={20} rx={7} fill="#92400E" onPress={() => onPick('Hat')} />
    <SvgText x={48} y={105} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Hat')}>
      Hat
    </SvgText>

    {/* Umbrella */}
    <Path d="M104 54 A24 20 0 0 1 152 54 Z" fill="#6D28D9" onPress={() => onPick('Umbrella')} />
    <Path d="M128 54 V74 C128 79 121 79 121 74" fill="none" stroke="#1E293B" strokeWidth={2.5} strokeLinecap="round" />
    <Rect x={92} y={92} width={72} height={20} rx={7} fill="#6D28D9" onPress={() => onPick('Umbrella')} />
    <SvgText x={128} y={105} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Umbrella')}>
      Umbrella
    </SvgText>

    <Rect x={16} y={128} width={72} height={24} rx={8} fill="#FFFFFF" stroke="#0369A1" strokeWidth={1.3} onPress={() => onPick('Glasses')} />
    <SvgText x={52} y={143} textAnchor="middle" fill="#0369A1" fontSize={9.5} fontWeight="800" onPress={() => onPick('Glasses')}>
      Glasses
    </SvgText>
    <Rect x={94} y={128} width={74} height={24} rx={8} fill="#DC2626" onPress={() => onPick('Scarf')} />
    <SvgText x={131} y={143} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Scarf')}>
      Scarf
    </SvgText>
    <Rect x={16} y={160} width={152} height={22} rx={7} fill="#FEFCE8" stroke="#CA8A04" strokeWidth={1.2} onPress={() => onPick('Sunglasses')} />
    <SvgText x={92} y={174} textAnchor="middle" fill="#92400E" fontSize={9} fontWeight="800" onPress={() => onPick('Sunglasses')}>
      Sunglasses and Sun hat
    </SvgText>

    {/* Right Panel: Bags, Belts & Care */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#EFF6FF" stroke="#2563EB" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#1E40AF" fontSize={10} fontWeight="800">
      Bags and Jewelry
    </SvgText>

    {/* Backpack */}
    <Rect x={204} y={40} width={38} height={42} rx={9} fill="#2563EB" onPress={() => onPick('Backpack')} />
    <Rect x={210} y={58} width={26} height={16} rx={4} fill="#1D4ED8" />
    <Rect x={194} y={92} width={64} height={20} rx={7} fill="#2563EB" onPress={() => onPick('Backpack')} />
    <SvgText x={226} y={105} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Backpack')}>
      Backpack
    </SvgText>

    {/* Bag */}
    <Path d="M294 46 A9 9 0 0 1 312 46" fill="none" stroke="#0F766E" strokeWidth={2.5} />
    <Rect x={282} y={46} width={42} height={36} rx={4} fill="#14B8A6" onPress={() => onPick('Bag')} />
    <Rect x={274} y={92} width={60} height={20} rx={7} fill="#0F766E" onPress={() => onPick('Bag')} />
    <SvgText x={304} y={105} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Bag')}>
      Bag
    </SvgText>

    <Rect x={194} y={128} width={72} height={24} rx={8} fill="#78350F" onPress={() => onPick('Belt')} />
    <SvgText x={230} y={143} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Belt')}>
      Belt
    </SvgText>
    <Rect x={272} y={128} width={72} height={24} rx={8} fill="#F59E0B" onPress={() => onPick('Ring')} />
    <SvgText x={308} y={143} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Ring')}>
      Ring
    </SvgText>
    <Rect x={194} y={160} width={150} height={22} rx={7} fill="#FFFFFF" stroke="#2563EB" strokeWidth={1.2} onPress={() => onPick('Necklace')} />
    <SvgText x={269} y={174} textAnchor="middle" fill="#1E40AF" fontSize={9} fontWeight="800" onPress={() => onPick('Necklace')}>
      Necklace and Watch Care
    </SvgText>
  </Svg>
);

const Cat18ColorsMaterialsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Top Panel: Primary & Spectrum Swatches */}
    <Rect x={6} y={6} width={348} height={96} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    <SvgText x={180} y={22} textAnchor="middle" fill="#0F172A" fontSize={10} fontWeight="800">
      Color Palette Swatches
    </SvgText>

    <Circle cx={42} cy={52} r={18} fill="#DC2626" onPress={() => onPick('Red')} />
    <SvgText x={42} y={88} textAnchor="middle" fill="#991B1B" fontSize={9.5} fontWeight="800" onPress={() => onPick('Red')}>
      Red
    </SvgText>

    <Circle cx={111} cy={52} r={18} fill="#2563EB" onPress={() => onPick('Blue')} />
    <SvgText x={111} y={88} textAnchor="middle" fill="#1E40AF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Blue')}>
      Blue
    </SvgText>

    <Circle cx={180} cy={52} r={18} fill="#16A34A" onPress={() => onPick('Green')} />
    <SvgText x={180} y={88} textAnchor="middle" fill="#14532D" fontSize={9.5} fontWeight="800" onPress={() => onPick('Green')}>
      Green
    </SvgText>

    <Circle cx={249} cy={52} r={18} fill="#FACC15" stroke="#CA8A04" strokeWidth={1.5} onPress={() => onPick('Yellow')} />
    <SvgText x={249} y={88} textAnchor="middle" fill="#92400E" fontSize={9.5} fontWeight="800" onPress={() => onPick('Yellow')}>
      Yellow
    </SvgText>

    <Circle cx={318} cy={52} r={18} fill="#7C3AED" onPress={() => onPick('Purple')} />
    <SvgText x={318} y={88} textAnchor="middle" fill="#5B21B6" fontSize={9.5} fontWeight="800" onPress={() => onPick('Purple')}>
      Purple
    </SvgText>

    {/* Bottom Panel: Materials */}
    <Rect x={6} y={108} width={348} height={84} rx={12} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.5} />
    <SvgText x={180} y={124} textAnchor="middle" fill="#92400E" fontSize={10} fontWeight="800">
      Real-World Materials
    </SvgText>

    <Rect x={14} y={134} width={78} height={46} rx={8} fill="#92400E" onPress={() => onPick('Wood')} />
    <SvgText x={53} y={161} textAnchor="middle" fill="#FEF3C7" fontSize={10} fontWeight="800" onPress={() => onPick('Wood')}>
      Wood
    </SvgText>

    <Rect x={100} y={134} width={78} height={46} rx={8} fill="#BAE6FD" stroke="#0284C7" strokeWidth={1.6} onPress={() => onPick('Glass')} />
    <SvgText x={139} y={161} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight="800" onPress={() => onPick('Glass')}>
      Glass
    </SvgText>

    <Rect x={186} y={134} width={78} height={46} rx={8} fill="#94A3B8" stroke="#334155" strokeWidth={1.6} onPress={() => onPick('Metal')} />
    <SvgText x={225} y={161} textAnchor="middle" fill="#0F172A" fontSize={10} fontWeight="800" onPress={() => onPick('Metal')}>
      Metal
    </SvgText>

    <Rect x={272} y={134} width={74} height={46} rx={8} fill="#FFFFFF" stroke="#64748B" strokeWidth={1.4} onPress={() => onPick('Cotton')} />
    <SvgText x={309} y={161} textAnchor="middle" fill="#0F172A" fontSize={10} fontWeight="800" onPress={() => onPick('Cotton')}>
      Cotton
    </SvgText>
  </Svg>
);

const Cat19ShoppingStoreDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Shop & Market */}
    <Rect x={6} y={6} width={170} height={124} rx={12} fill="#E7F4F2" stroke="#0F766E" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#0F766E" fontSize={10} fontWeight="800">
      Local Shops
    </SvgText>

    {/* Shop Awning Building */}
    <Path d="M18 46 L24 32 H76 L82 46 Z" fill="#0F766E" onPress={() => onPick('Shop')} />
    <Rect x={22} y={46} width={56} height={38} fill="#FFFFFF" stroke="#0F766E" strokeWidth={1.6} onPress={() => onPick('Shop')} />
    <Rect x={30} y={54} width={18} height={16} fill="#BAE6FD" />
    <Rect x={54} y={56} width={14} height={28} fill="#334155" />
    <Rect x={16} y={92} width={64} height={20} rx={7} fill="#0F766E" onPress={() => onPick('Shop')} />
    <SvgText x={48} y={105} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Shop')}>
      Shop
    </SvgText>

    {/* Market Stall */}
    <Path d="M96 46 L104 32 H160 L166 46 Z" fill="#DC2626" onPress={() => onPick('Market')} />
    <Rect x={102} y={64} width={58} height={20} rx={2} fill="#D97706" onPress={() => onPick('Market')} />
    <Circle cx={116} cy={58} r={5} fill="#16A34A" />
    <Circle cx={132} cy={58} r={5} fill="#FACC15" />
    <Circle cx={148} cy={58} r={5} fill="#EA580C" />
    <Rect x={96} y={92} width={68} height={20} rx={7} fill="#DC2626" onPress={() => onPick('Market')} />
    <SvgText x={130} y={105} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Market')}>
      Market
    </SvgText>

    {/* Right Panel: Cart & Checkout */}
    <Rect x={184} y={6} width={170} height={124} rx={12} fill="#EFF6FF" stroke="#0369A1" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight="800">
      Cart and Price Check
    </SvgText>

    <Path d="M198 42 H210 L218 72 H250 L256 50 H214" fill="none" stroke="#0369A1" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" onPress={() => onPick('Cart')} />
    <Circle cx={222} cy={80} r={4.5} fill="#1E293B" />
    <Circle cx={246} cy={80} r={4.5} fill="#1E293B" />
    <Rect x={196} y={92} width={64} height={20} rx={7} fill="#0369A1" onPress={() => onPick('Cart')} />
    <SvgText x={228} y={105} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Cart')}>
      Cart
    </SvgText>

    <Rect x={274} y={40} width={66} height={36} rx={7} fill="#16A34A" onPress={() => onPick('Price')} />
    <SvgText x={307} y={63} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight="800" onPress={() => onPick('Price')}>
      $10
    </SvgText>
    <Rect x={274} y={92} width={66} height={20} rx={7} fill="#16A34A" onPress={() => onPick('Price')} />
    <SvgText x={307} y={105} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Price')}>
      Price
    </SvgText>

    {/* Bottom Strip */}
    <Rect x={6} y={138} width={348} height={54} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    <SvgText x={180} y={154} textAnchor="middle" fill="#475569" fontSize={9} fontWeight="700">
      Promotions, Checkout and Shipping
    </SvgText>

    <Rect x={14} y={160} width={78} height={22} rx={8} fill="#DCFCE7" onPress={() => onPick('Discount')} />
    <SvgText x={53} y={174} textAnchor="middle" fill="#15803D" fontSize={9.5} fontWeight="800" onPress={() => onPick('Discount')}>
      Discount
    </SvgText>

    <Rect x={100} y={160} width={76} height={22} rx={8} fill="#E0F2FE" onPress={() => onPick('Receipt')} />
    <SvgText x={138} y={174} textAnchor="middle" fill="#0369A1" fontSize={9.5} fontWeight="800" onPress={() => onPick('Receipt')}>
      Receipt
    </SvgText>

    <Rect x={184} y={160} width={78} height={22} rx={8} fill="#FEF3C7" onPress={() => onPick('Coupon')} />
    <SvgText x={223} y={174} textAnchor="middle" fill="#92400E" fontSize={9.5} fontWeight="800" onPress={() => onPick('Coupon')}>
      Coupon
    </SvgText>

    <Rect x={270} y={160} width={76} height={22} rx={8} fill="#FFF7ED" onPress={() => onPick('Delivery')} />
    <SvgText x={308} y={174} textAnchor="middle" fill="#C2410C" fontSize={9.5} fontWeight="800" onPress={() => onPick('Delivery')}>
      Delivery
    </SvgText>
  </Svg>
);

const Cat20MoneyBankDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Payment Methods */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#ECFDF5" stroke="#4D7C0F" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#3F6212" fontSize={10} fontWeight="800">
      Cash, Coin and Cards
    </SvgText>

    {/* Cash */}
    <Rect x={18} y={42} width={58} height={32} rx={4} fill="#16A34A" onPress={() => onPick('Cash')} />
    <Circle cx={47} cy={58} r={8} fill="#DCFCE7" />
    <Rect x={16} y={88} width={60} height={20} rx={7} fill="#16A34A" onPress={() => onPick('Cash')} />
    <SvgText x={46} y={101} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Cash')}>
      Cash
    </SvgText>

    {/* Coin */}
    <Circle cx={126} cy={58} r={18} fill="#FACC15" stroke="#B45309" strokeWidth={2.5} onPress={() => onPick('Coin')} />
    <SvgText x={126} y={63} textAnchor="middle" fill="#78350F" fontSize={14} fontWeight="800" onPress={() => onPick('Coin')}>
      $
    </SvgText>
    <Rect x={96} y={88} width={64} height={20} rx={7} fill="#CA8A04" onPress={() => onPick('Coin')} />
    <SvgText x={128} y={101} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Coin')}>
      Coin
    </SvgText>

    <Rect x={16} y={124} width={72} height={24} rx={8} fill="#2563EB" onPress={() => onPick('Card')} />
    <SvgText x={52} y={139} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Card')}>
      Card
    </SvgText>
    <Rect x={94} y={124} width={72} height={24} rx={8} fill="#78350F" onPress={() => onPick('Wallet')} />
    <SvgText x={130} y={139} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Wallet')}>
      Wallet
    </SvgText>
    <Rect x={16} y={156} width={150} height={24} rx={7} fill="#FFFFFF" stroke="#4D7C0F" strokeWidth={1.2} onPress={() => onPick('Currency')} />
    <SvgText x={91} y={171} textAnchor="middle" fill="#3F6212" fontSize={9} fontWeight="800" onPress={() => onPick('Currency')}>
      Dollar, Euro and Pound
    </SvgText>

    {/* Right Panel: Banking & Saving */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#EFF6FF" stroke="#0369A1" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight="800">
      Banking and Saving
    </SvgText>

    {/* Pillared Bank */}
    <Path d="M214 52 L269 30 L324 52 Z" fill="#4D7C0F" onPress={() => onPick('Bank')} />
    <Rect x={228} y={52} width={10} height={30} fill="#65A30D" />
    <Rect x={264} y={52} width={10} height={30} fill="#65A30D" />
    <Rect x={300} y={52} width={10} height={30} fill="#65A30D" />
    <Rect x={214} y={82} width={110} height={6} fill="#3F6212" />

    <Rect x={196} y={96} width={68} height={20} rx={7} fill="#4D7C0F" onPress={() => onPick('Bank')} />
    <SvgText x={230} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Bank')}>
      Bank
    </SvgText>
    <Rect x={274} y={96} width={68} height={20} rx={7} fill="#0369A1" onPress={() => onPick('ATM')} />
    <SvgText x={308} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('ATM')}>
      ATM
    </SvgText>

    <Rect x={194} y={128} width={72} height={24} rx={8} fill="#16A34A" onPress={() => onPick('Save')} />
    <SvgText x={230} y={143} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Save')}>
      Save
    </SvgText>
    <Rect x={272} y={128} width={72} height={24} rx={8} fill="#DB2777" onPress={() => onPick('Piggy bank')} />
    <SvgText x={308} y={143} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Piggy bank')}>
      Piggy bank
    </SvgText>
    <Rect x={194} y={158} width={150} height={22} rx={7} fill="#FFFFFF" stroke="#0369A1" strokeWidth={1.2} onPress={() => onPick('Deposit')} />
    <SvgText x={269} y={172} textAnchor="middle" fill="#0369A1" fontSize={9} fontWeight="800" onPress={() => onPick('Deposit')}>
      Deposit and Withdraw
    </SvgText>
  </Svg>
);

const Cat21TownBuildingsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Town Block Map */}
    <Rect x={6} y={6} width={348} height={186} rx={12} fill="#EFF6FF" stroke="#C2410C" strokeWidth={1.5} />
    <SvgText x={180} y={22} textAnchor="middle" fill="#9A3412" fontSize={10} fontWeight="800">
      Town Block Street Map
    </SvgText>

    {/* Upper Row Buildings */}
    {/* School */}
    <Path d="M20 52 L54 30 L88 52 V88 H20 Z" fill="#DC2626" onPress={() => onPick('School')} />
    <Circle cx={54} cy={46} r={6} fill="#FFFFFF" />
    <Rect x={46} y={68} width={16} height={20} fill="#78350F" />
    <Rect x={18} y={92} width={72} height={18} rx={6} fill="#DC2626" onPress={() => onPick('School')} />
    <SvgText x={54} y={104} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('School')}>
      School
    </SvgText>

    {/* Library */}
    <Rect x={106} y={36} width={68} height={52} rx={4} fill="#B45309" onPress={() => onPick('Library')} />
    <Rect x={118} y={48} width={10} height={24} fill="#DC2626" />
    <Rect x={134} y={44} width={10} height={28} fill="#0284C7" />
    <Rect x={150} y={48} width={10} height={24} fill="#16A34A" />
    <Rect x={104} y={92} width={72} height={18} rx={6} fill="#92400E" onPress={() => onPick('Library')} />
    <SvgText x={140} y={104} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Library')}>
      Library
    </SvgText>

    {/* Park */}
    <Rect x={190} y={36} width={68} height={52} rx={8} fill="#DCFCE7" stroke="#16A34A" strokeWidth={1.6} onPress={() => onPick('Park')} />
    <Circle cx={212} cy={56} r={11} fill="#16A34A" />
    <Rect x={228} y={68} width={22} height={5} fill="#92400E" />
    <Rect x={188} y={92} width={72} height={18} rx={6} fill="#16A34A" onPress={() => onPick('Park')} />
    <SvgText x={224} y={104} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Park')}>
      Park
    </SvgText>

    {/* Museum */}
    <Path d="M270 50 L306 30 L342 50 Z" fill="#6D28D9" onPress={() => onPick('Museum')} />
    <Rect x={274} y={50} width={64} height={38} fill="#FFFFFF" stroke="#6D28D9" strokeWidth={1.8} onPress={() => onPick('Museum')} />
    <Rect x={298} y={64} width={16} height={24} fill="#6D28D9" />
    <Rect x={270} y={92} width={72} height={18} rx={6} fill="#6D28D9" onPress={() => onPick('Museum')} />
    <SvgText x={306} y={104} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Museum')}>
      Museum
    </SvgText>

    {/* Street Roadway Strip */}
    <Rect x={14} y={118} width={332} height={30} rx={6} fill="#334155" onPress={() => onPick('Street')} />
    <Line x1={26} y1={133} x2={334} y2={133} stroke="#FACC15" strokeWidth={2.5} strokeDasharray="10 8" />
    <SvgText x={180} y={136} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Street')}>
      Main Street
    </SvgText>

    {/* Bottom Civic Badges */}
    <Rect x={16} y={158} width={78} height={22} rx={8} fill="#FEF3C7" onPress={() => onPick('Bakery')} />
    <SvgText x={55} y={172} textAnchor="middle" fill="#92400E" fontSize={9} fontWeight="800" onPress={() => onPick('Bakery')}>
      Bakery
    </SvgText>

    <Rect x={102} y={158} width={78} height={22} rx={8} fill="#DCFCE7" onPress={() => onPick('Post office')} />
    <SvgText x={141} y={172} textAnchor="middle" fill="#15803D" fontSize={9} fontWeight="800" onPress={() => onPick('Post office')}>
      Post office
    </SvgText>

    <Rect x={188} y={158} width={76} height={22} rx={8} fill="#E0F2FE" onPress={() => onPick('Cinema')} />
    <SvgText x={226} y={172} textAnchor="middle" fill="#0369A1" fontSize={9} fontWeight="800" onPress={() => onPick('Cinema')}>
      Cinema
    </SvgText>

    <Rect x={272} y={158} width={72} height={22} rx={8} fill="#FEE2E2" onPress={() => onPick('City')} />
    <SvgText x={308} y={172} textAnchor="middle" fill="#B91C1C" fontSize={9} fontWeight="800" onPress={() => onPick('City')}>
      City
    </SvgText>
  </Svg>
);

const Cat22TravelAirportDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Top Panel: Airport Runway & Flight */}
    <Rect x={6} y={6} width={348} height={124} rx={12} fill="#E0F2FE" stroke="#0369A1" strokeWidth={1.5} />
    <SvgText x={180} y={22} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight="800">
      Airport Check-in to Takeoff
    </SvgText>

    {/* Passport */}
    <Rect x={24} y={34} width={34} height={46} rx={4} fill="#1E3A8A" onPress={() => onPick('Passport')} />
    <Circle cx={41} cy={52} r={8} fill="none" stroke="#FACC15" strokeWidth={1.8} />
    <Rect x={14} y={96} width={58} height={20} rx={7} fill="#1E3A8A" onPress={() => onPick('Passport')} />
    <SvgText x={43} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Passport')}>
      Passport
    </SvgText>

    {/* Ticket */}
    <Rect x={82} y={42} width={54} height={28} rx={4} fill="#F59E0B" onPress={() => onPick('Ticket')} />
    <Line x1={120} y1={42} x2={120} y2={70} stroke="#FFFFFF" strokeWidth={2} strokeDasharray="3 2" />
    <Rect x={82} y={96} width={54} height={20} rx={7} fill="#D97706" onPress={() => onPick('Ticket')} />
    <SvgText x={109} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Ticket')}>
      Ticket
    </SvgText>

    {/* Suitcase */}
    <Rect x={156} y={38} width={36} height={38} rx={5} fill="#EA580C" onPress={() => onPick('Suitcase')} />
    <Path d="M167 38 V31 H181 V38" fill="none" stroke="#475569" strokeWidth={2.5} />
    <Rect x={146} y={96} width={58} height={20} rx={7} fill="#EA580C" onPress={() => onPick('Suitcase')} />
    <SvgText x={175} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Suitcase')}>
      Suitcase
    </SvgText>

    {/* Airport Tower & Flight */}
    <Path d="M218 58 L272 34 L252 54 L260 62 L244 60 L232 54 Z" fill="#0369A1" onPress={() => onPick('Flight')} />
    <Rect x={214} y={96} width={58} height={20} rx={7} fill="#0284C7" onPress={() => onPick('Flight')} />
    <SvgText x={243} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Flight')}>
      Flight
    </SvgText>

    {/* Hotel */}
    <Rect x={294} y={34} width={44} height={46} rx={4} fill="#0F766E" onPress={() => onPick('Hotel')} />
    <SvgText x={316} y={59} textAnchor="middle" fill="#FACC15" fontSize={18} fontWeight="800" onPress={() => onPick('Hotel')}>
      H
    </SvgText>
    <Rect x={286} y={96} width={58} height={20} rx={7} fill="#0F766E" onPress={() => onPick('Hotel')} />
    <SvgText x={315} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Hotel')}>
      Hotel
    </SvgText>

    {/* Bottom Strip */}
    <Rect x={6} y={138} width={348} height={54} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    <SvgText x={180} y={154} textAnchor="middle" fill="#475569" fontSize={9} fontWeight="700">
      Terminal Stages and Stay
    </SvgText>

    <Rect x={14} y={160} width={78} height={22} rx={8} fill="#E0F2FE" onPress={() => onPick('Airport')} />
    <SvgText x={53} y={174} textAnchor="middle" fill="#0369A1" fontSize={9.5} fontWeight="800" onPress={() => onPick('Airport')}>
      Airport
    </SvgText>

    <Rect x={100} y={160} width={78} height={22} rx={8} fill="#DCFCE7" onPress={() => onPick('On time')} />
    <SvgText x={139} y={174} textAnchor="middle" fill="#15803D" fontSize={9.5} fontWeight="800" onPress={() => onPick('On time')}>
      On time
    </SvgText>

    <Rect x={186} y={160} width={78} height={22} rx={8} fill="#FEF3C7" onPress={() => onPick('Delay')} />
    <SvgText x={225} y={174} textAnchor="middle" fill="#92400E" fontSize={9.5} fontWeight="800" onPress={() => onPick('Delay')}>
      Delay
    </SvgText>

    <Rect x={272} y={160} width={74} height={22} rx={8} fill="#F2EDFD" onPress={() => onPick('Vacation')} />
    <SvgText x={309} y={174} textAnchor="middle" fill="#6D28D9" fontSize={9.5} fontWeight="800" onPress={() => onPick('Vacation')}>
      Vacation
    </SvgText>
  </Svg>
);

const Cat23VehiclesRoadsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Upper Panel: Vehicles */}
    <Rect x={6} y={6} width={348} height={124} rx={12} fill="#FFF1F2" stroke="#BE123C" strokeWidth={1.5} />
    <SvgText x={180} y={22} textAnchor="middle" fill="#9F1239" fontSize={10} fontWeight="800">
      Land and Rail Transport
    </SvgText>

    {/* Car */}
    <Path d="M22 60 L28 48 H56 L62 60 H68 V72 H16 V60 Z" fill="#DC2626" onPress={() => onPick('Car')} />
    <Circle cx={28} cy={74} r={5} fill="#1E293B" />
    <Circle cx={56} cy={74} r={5} fill="#1E293B" />
    <Rect x={16} y={96} width={56} height={20} rx={7} fill="#DC2626" onPress={() => onPick('Car')} />
    <SvgText x={44} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Car')}>
      Car
    </SvgText>

    {/* Bus */}
    <Rect x={92} y={44} width={68} height={28} rx={5} fill="#0284C7" onPress={() => onPick('Bus')} />
    <Rect x={98} y={49} width={16} height={10} fill="#BAE6FD" />
    <Rect x={118} y={49} width={16} height={10} fill="#BAE6FD" />
    <Rect x={138} y={49} width={14} height={10} fill="#BAE6FD" />
    <Circle cx={106} cy={74} r={5} fill="#1E293B" />
    <Circle cx={144} cy={74} r={5} fill="#1E293B" />
    <Rect x={94} y={96} width={62} height={20} rx={7} fill="#0284C7" onPress={() => onPick('Bus')} />
    <SvgText x={125} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Bus')}>
      Bus
    </SvgText>

    {/* Train */}
    <Rect x={182} y={40} width={50} height={36} rx={6} fill="#0369A1" onPress={() => onPick('Train')} />
    <Rect x={190} y={46} width={34} height={12} fill="#BAE6FD" />
    <Circle cx={194} cy={66} r={3} fill="#FACC15" />
    <Circle cx={220} cy={66} r={3} fill="#FACC15" />
    <Rect x={176} y={96} width={62} height={20} rx={7} fill="#0369A1" onPress={() => onPick('Train')} />
    <SvgText x={207} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Train')}>
      Train
    </SvgText>

    {/* Bike */}
    <Circle cx={274} cy={70} r={10} fill="none" stroke="#0F766E" strokeWidth={3} onPress={() => onPick('Bike')} />
    <Circle cx={308} cy={70} r={10} fill="none" stroke="#0F766E" strokeWidth={3} onPress={() => onPick('Bike')} />
    <Path d="M274 70 L286 52 H300 L308 70" fill="none" stroke="#0F766E" strokeWidth={2.5} />
    <Rect x={262} y={96} width={64} height={20} rx={7} fill="#0F766E" onPress={() => onPick('Bike')} />
    <SvgText x={294} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Bike')}>
      Bike
    </SvgText>

    {/* Bottom Strip: Road Signs & Rules */}
    <Rect x={6} y={138} width={348} height={54} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
    <SvgText x={180} y={154} textAnchor="middle" fill="#475569" fontSize={9} fontWeight="700">
      Roads and Safety Signals
    </SvgText>

    <Rect x={14} y={160} width={84} height={22} rx={8} fill="#1E293B" onPress={() => onPick('Traffic light')} />
    <SvgText x={56} y={174} textAnchor="middle" fill="#FACC15" fontSize={9} fontWeight="800" onPress={() => onPick('Traffic light')}>
      Traffic light
    </SvgText>

    <Rect x={106} y={160} width={72} height={22} rx={8} fill="#475569" onPress={() => onPick('Road')} />
    <SvgText x={142} y={174} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Road')}>
      Road
    </SvgText>

    <Rect x={186} y={160} width={80} height={22} rx={8} fill="#DC2626" onPress={() => onPick('Stop sign')} />
    <SvgText x={226} y={174} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Stop sign')}>
      Stop sign
    </SvgText>

    <Rect x={274} y={160} width={72} height={22} rx={8} fill="#0284C7" onPress={() => onPick('Crosswalk')} />
    <SvgText x={310} y={174} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Crosswalk')}>
      Crosswalk
    </SvgText>
  </Svg>
);

const Cat24MapsDirectionsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Compass Rose */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#E7F4F2" stroke="#0F766E" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#0F766E" fontSize={10} fontWeight="800">
      Compass Rose
    </SvgText>

    <Circle cx={91} cy={104} r={44} fill="#FFFFFF" stroke="#0F766E" strokeWidth={2.2} />
    <Path d="M91 66 L99 104 H83 Z" fill="#DC2626" />
    <Path d="M91 142 L99 104 H83 Z" fill="#0369A1" />

    <Rect x={73} y={32} width={36} height={19} rx={6} fill="#DC2626" onPress={() => onPick('North')} />
    <SvgText x={91} y={45} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('North')}>
      North
    </SvgText>

    <Rect x={73} y={156} width={36} height={19} rx={6} fill="#0369A1" onPress={() => onPick('South')} />
    <SvgText x={91} y={169} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('South')}>
      South
    </SvgText>

    <Rect x={12} y={94} width={32} height={19} rx={6} fill="#6D28D9" onPress={() => onPick('West')} />
    <SvgText x={28} y={107} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight="800" onPress={() => onPick('West')}>
      West
    </SvgText>

    <Rect x={138} y={94} width={32} height={19} rx={6} fill="#D97706" onPress={() => onPick('East')} />
    <SvgText x={154} y={107} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight="800" onPress={() => onPick('East')}>
      East
    </SvgText>

    {/* Right Panel: Turns & Route Landmarks */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#ECFDF5" stroke="#16A34A" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#15803D" fontSize={10} fontWeight="800">
      Directions and Landmarks
    </SvgText>

    {/* Mini Map with River + Bridge */}
    <Rect x={196} y={32} width={146} height={58} rx={8} fill="#D1FAE5" stroke="#059669" strokeWidth={1.2} onPress={() => onPick('Map')} />
    <Rect x={256} y={32} width={22} height={58} fill="#38BDF8" />
    <Rect x={236} y={54} width={62} height={12} rx={2} fill="#475569" onPress={() => onPick('Bridge')} />
    <SvgText x={267} y={48} textAnchor="middle" fill="#0F172A" fontSize={8.5} fontWeight="800" onPress={() => onPick('Bridge')}>
      Bridge
    </SvgText>

    <Rect x={194} y={100} width={72} height={22} rx={7} fill="#0369A1" onPress={() => onPick('Left')} />
    <SvgText x={230} y={114} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Left')}>
      Left
    </SvgText>
    <Rect x={272} y={100} width={72} height={22} rx={7} fill="#0F766E" onPress={() => onPick('Right')} />
    <SvgText x={308} y={114} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight="800" onPress={() => onPick('Right')}>
      Right
    </SvgText>

    <Rect x={194} y={130} width={72} height={22} rx={7} fill="#16A34A" onPress={() => onPick('Straight')} />
    <SvgText x={230} y={144} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Straight')}>
      Straight
    </SvgText>
    <Rect x={272} y={130} width={72} height={22} rx={7} fill="#DC2626" onPress={() => onPick('Location pin')} />
    <SvgText x={308} y={144} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Location pin')}>
      Pin
    </SvgText>

    <Rect x={194} y={160} width={150} height={22} rx={7} fill="#FFFFFF" stroke="#16A34A" strokeWidth={1.2} onPress={() => onPick('Map')} />
    <SvgText x={269} y={174} textAnchor="middle" fill="#15803D" fontSize={9} fontWeight="800" onPress={() => onPick('Map')}>
      Map, Bridge and Compass
    </SvgText>
  </Svg>
);

const Cat25JobsWorkDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Classroom, Sky & Engineering */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#EFF6E3" stroke="#4D7C0F" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#3F6212" fontSize={10} fontWeight="800">
      Skills and Service
    </SvgText>

    {/* Mini Chalkboard for Teacher */}
    <Rect x={20} y={32} width={66} height={38} rx={4} fill="#14532D" stroke="#92400E" strokeWidth={1.8} onPress={() => onPick('Teacher')} />
    <SvgText x={53} y={53} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Teacher')}>
      ABC
    </SvgText>
    <Rect x={18} y={76} width={70} height={22} rx={7} fill="#4D7C0F" onPress={() => onPick('Teacher')} />
    <SvgText x={53} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Teacher')}>
      Teacher
    </SvgText>

    {/* Mini Pilot Crest */}
    <Path d="M100 50 L132 40 L164 50 L154 60 H110 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth={1.5} onPress={() => onPick('Pilot')} />
    <Circle cx={132} cy={50} r={4} fill="#FACC15" onPress={() => onPick('Pilot')} />
    <Rect x={100} y={76} width={64} height={22} rx={7} fill="#1D4ED8" onPress={() => onPick('Pilot')} />
    <SvgText x={132} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Pilot')}>
      Pilot
    </SvgText>

    {/* Engineer Hard Hat & Card */}
    <Path d="M26 142 C26 116 74 116 74 142 Z" fill="#FACC15" stroke="#A16207" strokeWidth={1.8} onPress={() => onPick('Engineer')} />
    <Line x1={20} y1={142} x2={80} y2={142} stroke="#A16207" strokeWidth={3} strokeLinecap="round" />
    <Rect x={88} y={122} width={78} height={26} rx={7} fill="#B45309" onPress={() => onPick('Engineer')} />
    <SvgText x={127} y={139} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Engineer')}>
      Engineer
    </SvgText>

    <Rect x={18} y={160} width={146} height={22} rx={7} fill="#FFFFFF" stroke="#4D7C0F" strokeWidth={1.2} onPress={() => onPick('Career')} />
    <SvgText x={91} y={174} textAnchor="middle" fill="#3F6212" fontSize={8.5} fontWeight="800" onPress={() => onPick('Career')}>
      Tap any role to learn
    </SvgText>

    {/* Right Panel: Kitchen, Road & Farm */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#FFFBEB" stroke="#D97706" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#92400E" fontSize={10} fontWeight="800">
      Kitchen, Road and Field
    </SvgText>

    {/* Chef Toque */}
    <Path d="M206 54 C198 54 196 42 204 39 C206 31 218 30 226 35 C234 30 244 31 246 39 C254 42 252 54 244 54 Z" fill="#FFFFFF" stroke="#475569" strokeWidth={1.6} onPress={() => onPick('Chef')} />
    <Rect x={206} y={54} width={38} height={10} rx={2} fill="#F1F5F9" stroke="#475569" strokeWidth={1.4} onPress={() => onPick('Chef')} />
    <Rect x={196} y={76} width={64} height={22} rx={7} fill="#DC2626" onPress={() => onPick('Chef')} />
    <SvgText x={228} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Chef')}>
      Chef
    </SvgText>

    {/* Driver Steering Wheel */}
    <Circle cx={308} cy={51} r={16} fill="none" stroke="#1E293B" strokeWidth={4} onPress={() => onPick('Driver')} />
    <Circle cx={308} cy={51} r={4.5} fill="#475569" onPress={() => onPick('Driver')} />
    <Line x1={294} y1={51} x2={322} y2={51} stroke="#334155" strokeWidth={2.5} />
    <Rect x={274} y={76} width={68} height={22} rx={7} fill="#0F766E" onPress={() => onPick('Driver')} />
    <SvgText x={308} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Driver')}>
      Driver
    </SvgText>

    {/* Farmer Sun Hat & Wheat */}
    <Ellipse cx={232} cy={136} rx={24} ry={5.5} fill="#FDE047" stroke="#A16207" strokeWidth={1.6} onPress={() => onPick('Farmer')} />
    <Path d="M218 135 C218 122 246 122 246 135 Z" fill="#FACC15" stroke="#A16207" strokeWidth={1.6} onPress={() => onPick('Farmer')} />
    <Rect x={268} y={122} width={74} height={26} rx={7} fill="#15803D" onPress={() => onPick('Farmer')} />
    <SvgText x={305} y={139} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Farmer')}>
      Farmer
    </SvgText>

    <Rect x={196} y={160} width={146} height={22} rx={7} fill="#FFFFFF" stroke="#D97706" strokeWidth={1.2} onPress={() => onPick('Job')} />
    <SvgText x={269} y={174} textAnchor="middle" fill="#92400E" fontSize={8.5} fontWeight="800" onPress={() => onPick('Job')}>
      Chef, Driver and Farmer
    </SvgText>
  </Svg>
);

const Cat26OfficeMeetingsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Workstation & Office Gear */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#F2EDFD" stroke="#6D28D9" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#4C1D95" fontSize={10} fontWeight="800">
      Desk and Office Tools
    </SvgText>

    {/* Mini Monitor Desk */}
    <Rect x={32} y={32} width={40} height={24} rx={3} fill="#0F172A" stroke="#334155" strokeWidth={1.6} onPress={() => onPick('Desk')} />
    <Rect x={36} y={36} width={32} height={16} fill="#38BDF8" onPress={() => onPick('Desk')} />
    <Rect x={18} y={59} width={68} height={7} rx={2} fill="#B45309" onPress={() => onPick('Desk')} />
    <Rect x={20} y={76} width={64} height={22} rx={7} fill="#6D28D9" onPress={() => onPick('Desk')} />
    <SvgText x={52} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Desk')}>
      Desk
    </SvgText>

    {/* Envelope for Email */}
    <Rect x={102} y={34} width={56} height={34} rx={4} fill="#FFFFFF" stroke="#6D28D9" strokeWidth={1.8} onPress={() => onPick('Email')} />
    <Polyline points="103,35 130,54 157,35" fill="none" stroke="#6D28D9" strokeWidth={2} />
    <Rect x={98} y={76} width={64} height={22} rx={7} fill="#0284C7" onPress={() => onPick('Email')} />
    <SvgText x={130} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Email')}>
      Email
    </SvgText>

    {/* Printer Illustration */}
    <Rect x={24} y={118} width={44} height={24} rx={4} fill="#6D28D9" stroke="#4C1D95" strokeWidth={1.6} onPress={() => onPick('Printer')} />
    <Rect x={31} y={110} width={30} height={10} rx={2} fill="#FFFFFF" stroke="#475569" strokeWidth={1.4} onPress={() => onPick('Printer')} />
    <Rect x={31} y={136} width={30} height={14} rx={2} fill="#FFFFFF" stroke="#475569" strokeWidth={1.4} onPress={() => onPick('Printer')} />
    <Rect x={82} y={122} width={82} height={26} rx={7} fill="#4C1D95" onPress={() => onPick('Printer')} />
    <SvgText x={123} y={139} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Printer')}>
      Printer
    </SvgText>

    <Rect x={18} y={160} width={146} height={22} rx={7} fill="#FFFFFF" stroke="#6D28D9" strokeWidth={1.2} onPress={() => onPick('Office')} />
    <SvgText x={91} y={174} textAnchor="middle" fill="#4C1D95" fontSize={8.5} fontWeight="800" onPress={() => onPick('Office')}>
      Desk, Email and Printer
    </SvgText>

    {/* Right Panel: Collaboration & Planning */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#EFF6FF" stroke="#1D4ED8" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#1E3A8A" fontSize={10} fontWeight="800">
      Teamwork and Meetings
    </SvgText>

    {/* Conference Table */}
    <Ellipse cx={230} cy={52} rx={24} ry={11} fill="#92400E" stroke="#451A03" strokeWidth={1.6} onPress={() => onPick('Meeting')} />
    <Circle cx={216} cy={38} r={4} fill="#6D28D9" />
    <Circle cx={230} cy={35} r={4} fill="#0284C7" />
    <Circle cx={244} cy={38} r={4} fill="#16A34A" />
    <Rect x={196} y={76} width={68} height={22} rx={7} fill="#1D4ED8" onPress={() => onPick('Meeting')} />
    <SvgText x={230} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Meeting')}>
      Meeting
    </SvgText>

    {/* Team Trio */}
    <Circle cx={308} cy={43} r={5.5} fill="#6D28D9" onPress={() => onPick('Team')} />
    <Circle cx={293} cy={49} r={4.5} fill="#0EA5E9" onPress={() => onPick('Team')} />
    <Circle cx={323} cy={49} r={4.5} fill="#10B981" onPress={() => onPick('Team')} />
    <Path d="M298 63 C298 54 318 54 318 63 Z" fill="#6D28D9" onPress={() => onPick('Team')} />
    <Rect x={276} y={76} width={64} height={22} rx={7} fill="#0F766E" onPress={() => onPick('Team')} />
    <SvgText x={308} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Team')}>
      Team
    </SvgText>

    {/* Roadmap Plan Chart */}
    <Rect x={196} y={114} width={66} height={36} rx={4} fill="#FFFFFF" stroke="#1D4ED8" strokeWidth={1.5} onPress={() => onPick('Plan')} />
    <Path d="M204 141 C216 141 218 124 232 124 C244 124 246 132 254 122" fill="none" stroke="#6D28D9" strokeWidth={2.5} strokeLinecap="round" />
    <Circle cx={204} cy={141} r={3} fill="#16A34A" />
    <Circle cx={254} cy={122} r={3} fill="#DC2626" />
    <Rect x={274} y={122} width={68} height={26} rx={7} fill="#16A34A" onPress={() => onPick('Plan')} />
    <SvgText x={308} y={139} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Plan')}>
      Plan
    </SvgText>

    <Rect x={196} y={160} width={146} height={22} rx={7} fill="#FFFFFF" stroke="#1D4ED8" strokeWidth={1.2} onPress={() => onPick('Goal')} />
    <SvgText x={269} y={174} textAnchor="middle" fill="#1E3A8A" fontSize={8.5} fontWeight="800" onPress={() => onPick('Goal')}>
      Team, Plan and Meeting
    </SvgText>
  </Svg>
);

const Cat27SchoolStudyDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Classroom, Student & Supplies */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#E8F3FA" stroke="#0369A1" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#0C4A6E" fontSize={10} fontWeight="800">
      Classroom Essentials
    </SvgText>

    {/* Mini Classroom Board */}
    <Rect x={18} y={32} width={68} height={36} rx={3} fill="#14532D" stroke="#92400E" strokeWidth={1.8} onPress={() => onPick('Classroom')} />
    <Line x1={28} y1={46} x2={72} y2={46} stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" />
    <Line x1={28} y1={56} x2={58} y2={56} stroke="#86EFAC" strokeWidth={2} strokeLinecap="round" />
    <Rect x={16} y={76} width={72} height={22} rx={7} fill="#0369A1" onPress={() => onPick('Classroom')} />
    <SvgText x={52} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight="800" onPress={() => onPick('Classroom')}>
      Classroom
    </SvgText>

    {/* Student Icon */}
    <Circle cx={130} cy={43} r={7} fill="#FDBA74" stroke="#7C2D12" strokeWidth={1.5} onPress={() => onPick('Student')} />
    <Path d="M114 68 C114 54 146 54 146 68 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth={1.5} onPress={() => onPick('Student')} />
    <Rect x={96} y={76} width={68} height={22} rx={7} fill="#15803D" onPress={() => onPick('Student')} />
    <SvgText x={130} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Student')}>
      Student
    </SvgText>

    {/* Book & Pen Icons */}
    <Rect x={22} y={114} width={28} height={32} rx={3} fill="#DC2626" stroke="#7F1D1D" strokeWidth={1.6} onPress={() => onPick('Book')} />
    <Rect x={28} y={120} width={14} height={7} rx={1} fill="#FEF08A" onPress={() => onPick('Book')} />
    <Rect x={18} y={154} width={64} height={24} rx={7} fill="#DC2626" onPress={() => onPick('Book')} />
    <SvgText x={50} y={169} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Book')}>
      Book
    </SvgText>

    <Polygon points="116,144 120,136 142,114 146,118 124,140" fill="#0284C7" stroke="#0C4A6E" strokeWidth={1.5} onPress={() => onPick('Pen')} />
    <Rect x={96} y={154} width={68} height={24} rx={7} fill="#0F766E" onPress={() => onPick('Pen')} />
    <SvgText x={130} y={169} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Pen')}>
      Pen
    </SvgText>

    {/* Right Panel: Subjects & Quizzes */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#F0FDF4" stroke="#16A34A" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#14532D" fontSize={10} fontWeight="800">
      Subjects and Practice
    </SvgText>

    {/* Math Grid */}
    <Rect x={200} y={32} width={24} height={18} rx={3} fill="#0284C7" onPress={() => onPick('Math')} />
    <Rect x={228} y={32} width={24} height={18} rx={3} fill="#EF4444" onPress={() => onPick('Math')} />
    <Rect x={200} y={52} width={24} height={18} rx={3} fill="#16A34A" onPress={() => onPick('Math')} />
    <Rect x={228} y={52} width={24} height={18} rx={3} fill="#F59E0B" onPress={() => onPick('Math')} />
    <SvgText x={212} y={45} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight="800">+</SvgText>
    <SvgText x={240} y={45} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight="800">-</SvgText>
    <SvgText x={212} y={65} textAnchor="middle" fill="#FFFFFF" fontSize={10} fontWeight="800">x</SvgText>
    <SvgText x={240} y={65} textAnchor="middle" fill="#FFFFFF" fontSize={10} fontWeight="800">=</SvgText>
    <Rect x={196} y={76} width={64} height={22} rx={7} fill="#0284C7" onPress={() => onPick('Math')} />
    <SvgText x={228} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Math')}>
      Math
    </SvgText>

    {/* Quiz Card */}
    <Rect x={282} y={33} width={52} height={36} rx={7} fill="#6D28D9" stroke="#4C1D95" strokeWidth={1.6} onPress={() => onPick('Quiz')} />
    <SvgText x={308} y={58} textAnchor="middle" fill="#FDE047" fontSize={20} fontWeight="800" onPress={() => onPick('Quiz')}>
      ?
    </SvgText>
    <Rect x={276} y={76} width={64} height={22} rx={7} fill="#6D28D9" onPress={() => onPick('Quiz')} />
    <SvgText x={308} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Quiz')}>
      Quiz
    </SvgText>

    {/* Interactive Homework & Grade Row */}
    <Rect x={200} y={114} width={48} height={32} rx={4} fill="#FFFFFF" stroke="#0369A1" strokeWidth={1.6} onPress={() => onPick('Notebook')} />
    <Line x1={209} y1={124} x2={240} y2={124} stroke="#93C5FD" strokeWidth={2} />
    <Line x1={209} y1={133} x2={236} y2={133} stroke="#93C5FD" strokeWidth={2} />
    <Circle cx={308} cy={130} r={16} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1.8} onPress={() => onPick('Grade')} />
    <SvgText x={308} y={135} textAnchor="middle" fill="#DC2626" fontSize={12} fontWeight="800" onPress={() => onPick('Grade')}>
      A+
    </SvgText>

    <Rect x={196} y={154} width={146} height={24} rx={7} fill="#16A34A" onPress={() => onPick('Exam')} />
    <SvgText x={269} y={169} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Exam')}>
      Math, Quiz and Exam
    </SvgText>
  </Svg>
);

const Cat28TechMediaDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Devices and Audio */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#E7F4F2" stroke="#0F766E" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#134E4A" fontSize={10} fontWeight="800">
      Devices and Audio
    </SvgText>

    {/* Mini Phone */}
    <Rect x={36} y={31} width={28} height={42} rx={5} fill="#1E293B" stroke="#0F172A" strokeWidth={1.6} onPress={() => onPick('Phone')} />
    <Rect x={40} y={36} width={20} height={29} rx={2} fill="#38BDF8" onPress={() => onPick('Phone')} />
    <Rect x={18} y={77} width={64} height={22} rx={7} fill="#0F766E" onPress={() => onPick('Phone')} />
    <SvgText x={50} y={91} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Phone')}>
      Phone
    </SvgText>

    {/* Mini Laptop */}
    <Rect x={108} y={34} width={44} height={27} rx={3} fill="#1E293B" stroke="#0F172A" strokeWidth={1.5} onPress={() => onPick('Laptop')} />
    <Rect x={112} y={38} width={36} height={19} fill="#14B8A6" onPress={() => onPick('Laptop')} />
    <Polygon points="101,67 108,62 152,62 159,67 156,72 104,72" fill="#94A3B8" onPress={() => onPick('Laptop')} />
    <Rect x={96} y={77} width={68} height={22} rx={7} fill="#0369A1" onPress={() => onPick('Laptop')} />
    <SvgText x={130} y={91} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Laptop')}>
      Laptop
    </SvgText>

    {/* Headphones */}
    <Path d="M26 142 V132 A20 20 0 0 1 66 132 V142" fill="none" stroke="#0F766E" strokeWidth={4} strokeLinecap="round" onPress={() => onPick('Headphones')} />
    <Rect x={21} y={136} width={9} height={15} rx={4} fill="#14B8A6" onPress={() => onPick('Headphones')} />
    <Rect x={62} y={136} width={9} height={15} rx={4} fill="#14B8A6" onPress={() => onPick('Headphones')} />
    <Rect x={82} y={122} width={82} height={26} rx={7} fill="#0D9488" onPress={() => onPick('Headphones')} />
    <SvgText x={123} y={139} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight="800" onPress={() => onPick('Headphones')}>
      Headphones
    </SvgText>

    <Rect x={18} y={160} width={146} height={22} rx={7} fill="#FFFFFF" stroke="#0F766E" strokeWidth={1.2} onPress={() => onPick('Internet')} />
    <SvgText x={91} y={174} textAnchor="middle" fill="#134E4A" fontSize={8.5} fontWeight="800" onPress={() => onPick('Internet')}>
      Phone, Laptop and Internet
    </SvgText>

    {/* Right Panel: Camera, Wi-Fi and Web */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#EFF6FF" stroke="#0284C7" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#0C4A6E" fontSize={10} fontWeight="800">
      Media and Network
    </SvgText>

    {/* Mini Camera */}
    <Rect x={206} y={40} width={44} height={28} rx={5} fill="#0F766E" stroke="#134E4A" strokeWidth={1.5} onPress={() => onPick('Camera')} />
    <Circle cx={228} cy={54} r={8.5} fill="#0F172A" stroke="#FFFFFF" strokeWidth={2} onPress={() => onPick('Camera')} />
    <Circle cx={228} cy={54} r={4} fill="#38BDF8" onPress={() => onPick('Camera')} />
    <Rect x={196} y={77} width={64} height={22} rx={7} fill="#1E293B" onPress={() => onPick('Camera')} />
    <SvgText x={228} y={91} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Camera')}>
      Camera
    </SvgText>

    {/* Wi-Fi Arcs */}
    <Path d="M291 49 Q308 35 325 49" fill="none" stroke="#0284C7" strokeWidth={3.5} strokeLinecap="round" onPress={() => onPick('Wi-Fi')} />
    <Path d="M297 56 Q308 47 319 56" fill="none" stroke="#0EA5E9" strokeWidth={3.5} strokeLinecap="round" onPress={() => onPick('Wi-Fi')} />
    <Circle cx={308} cy={64} r={3.5} fill="#0284C7" onPress={() => onPick('Wi-Fi')} />
    <Rect x={276} y={77} width={64} height={22} rx={7} fill="#0284C7" onPress={() => onPick('Wi-Fi')} />
    <SvgText x={308} y={91} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Wi-Fi')}>
      Wi-Fi
    </SvgText>

    {/* Browser Window */}
    <Rect x={196} y={114} width={64} height={36} rx={4} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.6} onPress={() => onPick('Browser')} />
    <Rect x={196} y={114} width={64} height={9} rx={3} fill="#0284C7" onPress={() => onPick('Browser')} />
    <Circle cx={228} cy={136} r={6} fill="#38BDF8" onPress={() => onPick('Browser')} />
    <Rect x={272} y={122} width={70} height={26} rx={7} fill="#6D28D9" onPress={() => onPick('Browser')} />
    <SvgText x={307} y={139} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Browser')}>
      Browser
    </SvgText>

    <Rect x={196} y={160} width={146} height={22} rx={7} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.2} onPress={() => onPick('Search')} />
    <SvgText x={269} y={174} textAnchor="middle" fill="#0C4A6E" fontSize={8.5} fontWeight="800" onPress={() => onPick('Search')}>
      Search, Wi-Fi and Browser
    </SvgText>
  </Svg>
);

const Cat29AnimalsOceanDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Land Wildlife and Pets */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#E7F5EF" stroke="#047857" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#065F46" fontSize={10} fontWeight="800">
      Pets and Wildlife
    </SvgText>

    {/* Mini Dog */}
    <Ellipse cx={34} cy={52} rx={4} ry={8} fill="#92400E" />
    <Ellipse cx={64} cy={52} rx={4} ry={8} fill="#92400E" />
    <Circle cx={49} cy={52} r={12} fill="#F59E0B" stroke="#78350F" strokeWidth={1.6} onPress={() => onPick('Dog')} />
    <Circle cx={49} cy={55} r={3} fill="#0F172A" />
    <Rect x={18} y={76} width={64} height={22} rx={7} fill="#B45309" onPress={() => onPick('Dog')} />
    <SvgText x={50} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Dog')}>
      Dog
    </SvgText>

    {/* Mini Cat */}
    <Polygon points="116,46 118,34 126,42" fill="#CBD5E1" stroke="#475569" strokeWidth={1.4} />
    <Polygon points="144,46 142,34 134,42" fill="#CBD5E1" stroke="#475569" strokeWidth={1.4} />
    <Circle cx={130} cy={53} r={12} fill="#FFFFFF" stroke="#475569" strokeWidth={1.6} onPress={() => onPick('Cat')} />
    <Polygon points="128,55 132,55 130,58" fill="#EC4899" />
    <Rect x={96} y={76} width={68} height={22} rx={7} fill="#475569" onPress={() => onPick('Cat')} />
    <SvgText x={130} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Cat')}>
      Cat
    </SvgText>

    {/* Lion & Eagle */}
    <Circle cx={46} cy={128} r={16} fill="#B45309" stroke="#78350F" strokeWidth={1.5} onPress={() => onPick('Lion')} />
    <Circle cx={46} cy={128} r={10} fill="#FDE047" onPress={() => onPick('Lion')} />
    <Rect x={18} y={154} width={64} height={24} rx={7} fill="#D97706" onPress={() => onPick('Lion')} />
    <SvgText x={50} y={169} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Lion')}>
      Lion
    </SvgText>

    <Path d="M104 126 Q119 116 130 129 Q141 116 156 126 L141 138 H119 Z" fill="#78350F" onPress={() => onPick('Eagle')} />
    <Rect x={96} y={154} width={68} height={24} rx={7} fill="#047857" onPress={() => onPick('Eagle')} />
    <SvgText x={130} y={169} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Eagle')}>
      Eagle
    </SvgText>

    {/* Right Panel: Deep Ocean Creatures */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#0C4A6E" fontSize={10} fontWeight="800">
      Ocean Creatures
    </SvgText>

    {/* Whale */}
    <Path d="M200 58 C200 40 242 40 246 58 L256 50 V64 L246 60 C240 69 200 69 200 58 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth={1.6} onPress={() => onPick('Whale')} />
    <Rect x={196} y={76} width={66} height={22} rx={7} fill="#0369A1" onPress={() => onPick('Whale')} />
    <SvgText x={229} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Whale')}>
      Whale
    </SvgText>

    {/* Shark */}
    <Polygon points="304,50 311,36 316,50" fill="#475569" onPress={() => onPick('Shark')} />
    <Ellipse cx={309} cy={58} rx={22} ry={10} fill="#64748B" stroke="#1E293B" strokeWidth={1.6} onPress={() => onPick('Shark')} />
    <Rect x={274} y={76} width={68} height={22} rx={7} fill="#334155" onPress={() => onPick('Shark')} />
    <SvgText x={308} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Shark')}>
      Shark
    </SvgText>

    {/* Ocean Waves */}
    <Rect x={196} y={114} width={146} height={36} rx={8} fill="#0EA5E9" onPress={() => onPick('Ocean')} />
    <Path d="M204 128 Q220 121 236 128 T268 128 T300 128 T332 128" fill="none" stroke="#FFFFFF" strokeWidth={2.5} strokeLinecap="round" onPress={() => onPick('Ocean')} />
    <Path d="M204 139 Q220 132 236 139 T268 139 T300 139 T332 139" fill="none" stroke="#BAE6FD" strokeWidth={2.5} strokeLinecap="round" onPress={() => onPick('Ocean')} />

    <Rect x={196} y={154} width={146} height={24} rx={7} fill="#0284C7" onPress={() => onPick('Ocean')} />
    <SvgText x={269} y={169} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Ocean')}>
      Whale, Shark and Ocean
    </SvgText>
  </Svg>
);

const Cat30WeatherGardenActionsDiagram: React.FC<{
  onPick: (word: string) => void;
}> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Weather and Garden */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#92400E" fontSize={10} fontWeight="800">
      Weather and Garden
    </SvgText>

    {/* Mini Sun */}
    <Circle cx={50} cy={52} r={14} fill="#FACC15" stroke="#D97706" strokeWidth={1.8} onPress={() => onPick('Sun')} />
    <Line x1={50} y1={31} x2={50} y2={35} stroke="#D97706" strokeWidth={2.5} strokeLinecap="round" />
    <Line x1={50} y1={69} x2={50} y2={73} stroke="#D97706" strokeWidth={2.5} strokeLinecap="round" />
    <Rect x={18} y={76} width={64} height={22} rx={7} fill="#D97706" onPress={() => onPick('Sun')} />
    <SvgText x={50} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Sun')}>
      Sun
    </SvgText>

    {/* Mini Rain */}
    <Path d="M110 56 H146 A7 7 0 0 0 145 43 A10 10 0 0 0 120 42 A6 6 0 0 0 110 56 Z" fill="#94A3B8" stroke="#475569" strokeWidth={1.5} onPress={() => onPick('Rain')} />
    <Line x1={120} y1={61} x2={117} y2={69} stroke="#0284C7" strokeWidth={2.5} strokeLinecap="round" />
    <Line x1={134} y1={61} x2={131} y2={69} stroke="#0284C7" strokeWidth={2.5} strokeLinecap="round" />
    <Rect x={96} y={76} width={68} height={22} rx={7} fill="#0284C7" onPress={() => onPick('Rain')} />
    <SvgText x={130} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Rain')}>
      Rain
    </SvgText>

    {/* Tree & Flower */}
    <Rect x={46} y={133} width={7} height={15} fill="#92400E" onPress={() => onPick('Tree')} />
    <Circle cx={49.5} cy={123} r={13} fill="#16A34A" stroke="#14532D" strokeWidth={1.5} onPress={() => onPick('Tree')} />
    <Rect x={18} y={154} width={64} height={24} rx={7} fill="#15803D" onPress={() => onPick('Tree')} />
    <SvgText x={50} y={169} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Tree')}>
      Tree
    </SvgText>

    <Line x1={130} y1={130} x2={130} y2={148} stroke="#15803D" strokeWidth={2.5} onPress={() => onPick('Flower')} />
    <Circle cx={130} cy={122} r={8} fill="#F472B6" onPress={() => onPick('Flower')} />
    <Circle cx={130} cy={122} r={4} fill="#FACC15" onPress={() => onPick('Flower')} />
    <Rect x={96} y={154} width={68} height={24} rx={7} fill="#DB2777" onPress={() => onPick('Flower')} />
    <SvgText x={130} y={169} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Flower')}>
      Flower
    </SvgText>

    {/* Right Panel: Everyday Actions */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#F0FDF4" stroke="#16A34A" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#14532D" fontSize={10} fontWeight="800">
      Everyday Actions
    </SvgText>

    {/* Walk Figure */}
    <Circle cx={228} cy={38} r={4.5} fill="#D97706" onPress={() => onPick('Walk')} />
    <Line x1={228} y1={43} x2={228} y2={57} stroke="#1E293B" strokeWidth={3} strokeLinecap="round" onPress={() => onPick('Walk')} />
    <Line x1={228} y1={57} x2={219} y2={70} stroke="#0F766E" strokeWidth={3} strokeLinecap="round" onPress={() => onPick('Walk')} />
    <Line x1={228} y1={57} x2={237} y2={70} stroke="#0F766E" strokeWidth={3} strokeLinecap="round" onPress={() => onPick('Walk')} />
    <Rect x={196} y={76} width={64} height={22} rx={7} fill="#0F766E" onPress={() => onPick('Walk')} />
    <SvgText x={228} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Walk')}>
      Walk
    </SvgText>

    {/* Jump Figure */}
    <Circle cx={308} cy={38} r={4.5} fill="#D97706" onPress={() => onPick('Jump')} />
    <Polyline points="297,42 308,48 319,42" fill="none" stroke="#1E293B" strokeWidth={2.5} strokeLinecap="round" />
    <Line x1={308} y1={44} x2={308} y2={56} stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
    <Polyline points="299,64 308,56 317,64" fill="none" stroke="#0284C7" strokeWidth={3} strokeLinecap="round" />
    <Rect x={276} y={76} width={64} height={22} rx={7} fill="#6D28D9" onPress={() => onPick('Jump')} />
    <SvgText x={308} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Jump')}>
      Jump
    </SvgText>

    {/* Garden Sprout Box */}
    <Rect x={198} y={112} width={142} height={36} rx={8} fill="#DCFCE7" stroke="#16A34A" strokeWidth={1.3} onPress={() => onPick('Garden')} />
    <Line x1={269} y1={142} x2={269} y2={121} stroke="#15803D" strokeWidth={2.8} onPress={() => onPick('Garden')} />
    <Ellipse cx={260} cy={128} rx={7} ry={4} fill="#22C55E" onPress={() => onPick('Garden')} />
    <Ellipse cx={278} cy={125} rx={7} ry={4} fill="#16A34A" onPress={() => onPick('Garden')} />

    <Rect x={196} y={154} width={146} height={24} rx={7} fill="#16A34A" onPress={() => onPick('Garden')} />
    <SvgText x={269} y={169} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Garden')}>
      Garden, Walk and Jump
    </SvgText>
  </Svg>
);

export const VocabCategoryDiagramCard: React.FC<VocabCategoryDiagramCardProps> = memo(function VocabCategoryDiagramCard({
  category,
  onSelectWord,
}) {
  const { sourceLang, showNativeHints, t } = useI18n();
  const handlePick = (word: string) => speakAndSelect(word, onSelectWord);

  return (
    <View style={[uiCardBox.card, { borderColor: category.color }]}>
      <Text style={uiCardBox.subtitle}>
        {t('vocabDiagramSub')}
      </Text>

      <View style={uiCardBox.diagramWrap}>
        {category.id === 'cat01' ? (
          <Cat01GreetingsDiagram onPick={handlePick} />
        ) : category.id === 'cat02' ? (
          <Cat02NumbersTimeDiagram onPick={handlePick} />
        ) : category.id === 'cat03' ? (
          <Cat03FamilyFeelingsDiagram onPick={handlePick} />
        ) : category.id === 'cat04' ? (
          <Cat04BodyPartsDiagram onPick={handlePick} />
        ) : category.id === 'cat05' ? (
          <Cat05FaceSensesDiagram onPick={handlePick} />
        ) : category.id === 'cat06' ? (
          <Cat06HealthClinicDiagram onPick={handlePick} />
        ) : category.id === 'cat07' ? (
          <Cat07HouseRoomsDiagram onPick={handlePick} />
        ) : category.id === 'cat08' ? (
          <Cat08BedroomBathDiagram onPick={handlePick} />
        ) : category.id === 'cat09' ? (
          <Cat09LivingChoresDiagram onPick={handlePick} />
        ) : category.id === 'cat10' ? (
          <Cat10KitchenToolsDiagram onPick={handlePick} />
        ) : category.id === 'cat11' ? (
          <Cat11MealsDishesDiagram onPick={handlePick} />
        ) : category.id === 'cat12' ? (
          <Cat12DrinksSnacksDiagram onPick={handlePick} />
        ) : category.id === 'cat13' ? (
          <Cat13FruitsNutsDiagram onPick={handlePick} />
        ) : category.id === 'cat14' ? (
          <Cat14VegetablesHerbsDiagram onPick={handlePick} />
        ) : category.id === 'cat15' ? (
          <Cat15MeatFishDairyDiagram onPick={handlePick} />
        ) : category.id === 'cat16' ? (
          <Cat16ClothesShoesDiagram onPick={handlePick} />
        ) : category.id === 'cat17' ? (
          <Cat17WearablesCareDiagram onPick={handlePick} />
        ) : category.id === 'cat18' ? (
          <Cat18ColorsMaterialsDiagram onPick={handlePick} />
        ) : category.id === 'cat19' ? (
          <Cat19ShoppingStoreDiagram onPick={handlePick} />
        ) : category.id === 'cat20' ? (
          <Cat20MoneyBankDiagram onPick={handlePick} />
        ) : category.id === 'cat21' ? (
          <Cat21TownBuildingsDiagram onPick={handlePick} />
        ) : category.id === 'cat22' ? (
          <Cat22TravelAirportDiagram onPick={handlePick} />
        ) : category.id === 'cat23' ? (
          <Cat23VehiclesRoadsDiagram onPick={handlePick} />
        ) : category.id === 'cat24' ? (
          <Cat24MapsDirectionsDiagram onPick={handlePick} />
        ) : category.id === 'cat25' ? (
          <Cat25JobsWorkDiagram onPick={handlePick} />
        ) : category.id === 'cat26' ? (
          <Cat26OfficeMeetingsDiagram onPick={handlePick} />
        ) : category.id === 'cat27' ? (
          <Cat27SchoolStudyDiagram onPick={handlePick} />
        ) : category.id === 'cat28' ? (
          <Cat28TechMediaDiagram onPick={handlePick} />
        ) : category.id === 'cat29' ? (
          <Cat29AnimalsOceanDiagram onPick={handlePick} />
        ) : category.id === 'cat30' ? (
          <Cat30WeatherGardenActionsDiagram onPick={handlePick} />
        ) : (
          category.id === 'cat31' ||
          category.id === 'cat32' ||
          category.id === 'cat33' ||
          category.id === 'cat34' ||
          category.id === 'cat35' ||
          category.id === 'cat36'
        ) ? (
          <ExtraVocabCategoryDiagram catId={category.id} onPick={handlePick} />
        ) : (
          <View style={uiCardBox.sceneGridWrap}>
            {category.diagramWords.map((w) => {
              const entry = DIAGRAM_ENTRY_BY_WORD.get(w.toLowerCase());
              return (
                <Pressable
                  key={w}
                  onPress={() => handlePick(w)}
                  style={({ pressed }) => [
                    uiCardBox.sceneTile,
                    { borderColor: `${category.color}30`, opacity: pressed ? 0.8 : 1 },
                  ]}
                >
                  {entry ? (
                    <VocabArtwork entry={entry} size={58} fallbackSize={50} borderRadius={10} />
                  ) : (
                    <VocabWordSvg svgKey="c1:hello" size={48} />
                  )}
                  <Text style={uiCardBox.sceneTileWord} numberOfLines={2}>
                    {w}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>

      <View style={uiCardBox.wordRow}>
        {category.diagramWords.map((word) => {
          const entry = DIAGRAM_ENTRY_BY_WORD.get(word.toLowerCase());
          const iconKey = entry?.svg;
          const gloss =
            entry && sourceLang !== 'en' && showNativeHints
              ? getVocabGloss(entry.id, sourceLang)
              : null;
          return (
            <Pressable
              key={word}
              onPress={() => handlePick(word)}
              style={({ pressed }) => [
                uiCardBox.wordChip,
                {
                  backgroundColor: category.soft,
                  borderColor: `${category.color}66`,
                  opacity: pressed ? 0.78 : 1,
                },
              ]}
            >
              {entry ? (
                <VocabArtwork entry={entry} size={20} fallbackSize={18} borderRadius={5} />
              ) : iconKey ? (
                <VocabWordSvg svgKey={iconKey} size={18} />
              ) : null}
              <Text style={[uiCardBox.wordChipText, { color: category.color }]} numberOfLines={1}>
                {word}
                {gloss ? ` · ${gloss.native}` : ''}
              </Text>
              <IconVolume size={12} color={category.color} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
});

const uiCardBox = StyleSheet.create({
  card: {
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 14,
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  numBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  numText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
  },
  subtitle: {
    fontSize: 12.5,
    color: COLORS.inkSecondary,
  },
  diagramWrap: {
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 4,
  },
  wordRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  wordChip: {
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
  },
  wordChipText: {
    flexShrink: 1,
    fontSize: 12.5,
    fontWeight: '700',
  },
  sceneGridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    padding: 8,
    justifyContent: 'space-between',
  },
  sceneTile: {
    width: '31%',
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    gap: 6,
  },
  sceneTileWord: {
    fontSize: 11.5,
    lineHeight: 15,
    fontWeight: '700',
    color: COLORS.ink,
    textAlign: 'center',
  },
  comingBox: {
    padding: 20,
    alignItems: 'center',
    gap: 6,
  },
  comingTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.ink,
  },
  comingSub: {
    fontSize: 12.5,
    color: COLORS.inkSecondary,
    textAlign: 'center',
  },
});
