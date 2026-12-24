import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Line,
  Path,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { IconVolume } from '../Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { VocabCategorySpec } from '../../data/vocabs/types';
import { COLORS, RADIUS } from '../../theme/tokens';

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
    <SvgText x={48} y={108} textAnchor="middle" fill="#92400E" fontSize={9.5} fontWeight="800">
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
    <Rect x={48} y={32} width={146} height={26} rx={8} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={1.2} />
    <SvgText x={121} y={48} textAnchor="middle" fill="#5B21B6" fontSize={9.5} fontWeight="800">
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

export const VocabCategoryDiagramCard: React.FC<VocabCategoryDiagramCardProps> = ({
  category,
  onSelectWord,
}) => {
  const handlePick = (word: string) => speakAndSelect(word, onSelectWord);

  return (
    <View style={[uiCardBox.card, { borderColor: category.color }]}>
      <View style={uiCardBox.header}>
        <View style={[uiCardBox.numBadge, { backgroundColor: category.soft }]}>
          <Text style={[uiCardBox.numText, { color: category.color }]}>
            TOPIC {category.num}
          </Text>
        </View>
        <Text style={uiCardBox.title}>{category.title}</Text>
      </View>

      <Text style={uiCardBox.subtitle}>
        Visual Topic Map - tap any label below to hear and inspect the word
      </Text>

      <View style={uiCardBox.diagramWrap}>
        {category.id === 'cat01' ? (
          <Cat01GreetingsDiagram onPick={handlePick} />
        ) : category.id === 'cat02' ? (
          <Cat02NumbersTimeDiagram onPick={handlePick} />
        ) : category.id === 'cat03' ? (
          <Cat03FamilyFeelingsDiagram onPick={handlePick} />
        ) : (
          <View style={uiCardBox.comingBox}>
            <Text style={uiCardBox.comingTitle}>
              Scheduled for Wave {category.wave}
            </Text>
            <Text style={uiCardBox.comingSub}>
              Each topic receives its own bespoke scene diagram and 50 custom illustrations.
            </Text>
          </View>
        )}
      </View>

      <View style={uiCardBox.wordRow}>
        {category.diagramWords.map((word) => (
          <Pressable
            key={word}
            onPress={() => handlePick(word)}
            style={({ pressed }) => [
              uiCardBox.wordChip,
              {
                backgroundColor: category.soft,
                borderColor: category.color,
                opacity: pressed ? 0.78 : 1,
              },
            ]}
          >
            <IconVolume size={13} color={category.color} />
            <Text style={[uiCardBox.wordChipText, { color: category.color }]}>
              {word}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
  },
  wordChipText: {
    fontSize: 12.5,
    fontWeight: '700',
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
