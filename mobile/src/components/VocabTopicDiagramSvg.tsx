import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { IconVolume } from './Icons';
import { speakText, tapHaptic } from '../core/adapters';
import { COLORS, RADIUS } from '../theme/tokens';

export type VocabTopicId =
  | 'basics'
  | 'family'
  | 'body'
  | 'health'
  | 'house'
  | 'food'
  | 'fruit'
  | 'clothes'
  | 'shopping'
  | 'town'
  | 'travel'
  | 'jobs'
  | 'school'
  | 'tech'
  | 'animals'
  | 'weather'
  | 'garden'
  | 'sports'
  | 'actions'
  | 'describing';

const renderSceneSvg = (topic: VocabTopicId, activeLabel: string) => {
  const hi = (w: string) => activeLabel.toLowerCase() === w.toLowerCase();

  switch (topic) {
    case 'body':
      return (
        <Svg width="100%" height={158} viewBox="0 0 320 158">
          <Rect width="320" height="158" rx="16" fill="#FCEDF0" />
          {/* Human Body Outline Diagram */}
          <Circle cx="160" cy="36" r="18" fill="#FDE68A" stroke={hi('head') ? '#BE123C' : '#171714'} strokeWidth="2.5" />
          <Circle cx="154" cy="33" r="2.3" fill={hi('eye') ? '#BE123C' : '#171714'} />
          <Circle cx="166" cy="33" r="2.3" fill={hi('eye') ? '#BE123C' : '#171714'} />
          <Path d="M155 43c3 3 7 3 10 0" stroke="#171714" strokeWidth="2" strokeLinecap="round" fill="none" />
          <Rect x="142" y="56" width="36" height="44" rx="10" fill="#0F766E" />
          <Line x1="142" y1="62" x2="112" y2="88" stroke="#F59E0B" strokeWidth="9" strokeLinecap="round" />
          <Line x1="178" y1="62" x2="208" y2="88" stroke="#F59E0B" strokeWidth="9" strokeLinecap="round" />
          <Line x1="150" y1="100" x2="148" y2="140" stroke="#0369A1" strokeWidth="10" strokeLinecap="round" />
          <Line x1="170" y1="100" x2="172" y2="140" stroke="#0369A1" strokeWidth="10" strokeLinecap="round" />

          {/* Pointer Callout Lines */}
          <Line x1="178" y1="28" x2="232" y2="20" stroke="#BE123C" strokeWidth="1.8" />
          <SvgText x="236" y="23" fontSize="10.5" fontWeight="800" fill={hi('head') ? '#BE123C' : '#171714'}>Head & Eye</SvgText>
          <Line x1="140" y1="36" x2="88" y2="36" stroke="#BE123C" strokeWidth="1.8" />
          <SvgText x="38" y="40" fontSize="10.5" fontWeight="800" fill={hi('ear') ? '#BE123C' : '#171714'}>Ear</SvgText>
          <Line x1="210" y1="88" x2="246" y2="88" stroke="#BE123C" strokeWidth="1.8" />
          <SvgText x="250" y="92" fontSize="10.5" fontWeight="800" fill={hi('hand') ? '#BE123C' : '#171714'}>Hand</SvgText>
          <Line x1="146" y1="132" x2="94" y2="132" stroke="#BE123C" strokeWidth="1.8" />
          <SvgText x="32" y="136" fontSize="10.5" fontWeight="800" fill={hi('leg') || hi('foot') ? '#BE123C' : '#171714'}>Leg & Foot</SvgText>
        </Svg>
      );

    case 'house':
      return (
        <Svg width="100%" height={158} viewBox="0 0 320 158">
          <Rect width="320" height="158" rx="16" fill="#EFF6E3" />
          <Polygon points="160,12 52,58 268,58" fill="#C2410C" />
          <Rect x="64" y="58" width="192" height="86" fill="#FFFFFF" stroke="#171714" strokeWidth="2.5" />
          <Line x1="160" y1="58" x2="160" y2="144" stroke="#171714" strokeWidth="2" />
          <Line x1="64" y1="100" x2="256" y2="100" stroke="#171714" strokeWidth="2" />
          {/* Bedroom */}
          <Rect x="74" y="74" width="44" height="18" rx="4" fill="#6D28D9" />
          <SvgText x="74" y="69" fontSize="8.5" fontWeight="800" fill="#6D28D9">BEDROOM</SvgText>
          {/* Bathroom */}
          <Rect x="172" y="74" width="38" height="18" rx="6" fill="#0369A1" />
          <SvgText x="172" y="69" fontSize="8.5" fontWeight="800" fill="#0369A1">BATHROOM</SvgText>
          {/* Kitchen */}
          <Rect x="74" y="114" width="38" height="22" rx="3" fill="#047857" />
          <SvgText x="74" y="111" fontSize="8.5" fontWeight="800" fill="#047857">KITCHEN</SvgText>
          {/* Living Room */}
          <Rect x="172" y="116" width="52" height="18" rx="5" fill="#D97706" />
          <SvgText x="172" y="111" fontSize="8.5" fontWeight="800" fill="#D97706">LIVING ROOM</SvgText>
        </Svg>
      );

    case 'weather':
    case 'garden':
      return (
        <Svg width="100%" height={158} viewBox="0 0 320 158">
          <Rect width="320" height="158" rx="16" fill="#E0F2FE" />
          <Circle cx="58" cy="40" r="20" fill="#F59E0B" />
          <Path d="M126 50a14 14 0 0 1 11-22 16 16 0 0 1 28 5 10 10 0 0 1-2 17H128Z" fill="#FFFFFF" />
          <Line x1="138" y1="56" x2="134" y2="70" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="154" y1="56" x2="150" y2="70" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M210 118 L252 46 L294 118 Z" fill="#0F766E" />
          <Polygon points="252,46 239,68 265,68" fill="#FFFFFF" />
          <Rect x="0" y="118" width="320" height="40" rx="0" fill="#16A34A" />
          <SvgText x="58" y="75" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#B45309">SUN</SvgText>
          <SvgText x="148" y="84" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">CLOUD & RAIN</SvgText>
          <SvgText x="252" y="140" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">MOUNTAIN & GRASS</SvgText>
        </Svg>
      );

    case 'town':
    case 'travel':
      return (
        <Svg width="100%" height={158} viewBox="0 0 320 158">
          <Rect width="320" height="158" rx="16" fill="#E7F4F2" />
          <Rect x="20" y="96" width="280" height="30" rx="8" fill="#334155" />
          <Line x1="34" y1="111" x2="286" y2="111" stroke="#FDE047" strokeWidth="2.5" strokeDasharray="10 8" />
          <Rect x="32" y="34" width="66" height="54" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <SvgText x="65" y="64" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F766E">SCHOOL</SvgText>
          <Rect x="126" y="24" width="68" height="64" rx="8" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2" />
          <SvgText x="160" y="60" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#BE123C">HOSPITAL</SvgText>
          <Rect x="220" y="38" width="68" height="50" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <SvgText x="254" y="66" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">STATION</SvgText>
          <SvgText x="160" y="146" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F766E">
            STREET · PLACES · TRANSPORT DIAGRAM
          </SvgText>
        </Svg>
      );

    case 'food':
    case 'fruit':
      return (
        <Svg width="100%" height={158} viewBox="0 0 320 158">
          <Rect width="320" height="158" rx="16" fill="#FEF3C7" />
          <Circle cx="160" cy="78" r="46" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" />
          <Circle cx="160" cy="78" r="32" fill="none" stroke="#E2E8F0" strokeWidth="2" />
          {/* Fork Left */}
          <Rect x="78" y="46" width="6" height="64" rx="3" fill="#475569" />
          <SvgText x="81" y="128" textAnchor="middle" fontSize="9" fontWeight="800" fill="#171714">FORK</SvgText>
          {/* Knife Right */}
          <Rect x="236" y="46" width="7" height="64" rx="3" fill="#475569" />
          <SvgText x="240" y="128" textAnchor="middle" fontSize="9" fontWeight="800" fill="#171714">KNIFE</SvgText>
          {/* Food & Drink */}
          <Circle cx="146" cy="78" r="13" fill="#DC2626" />
          <Circle cx="174" cy="82" r="11" fill="#16A34A" />
          <Rect x="258" y="28" width="28" height="36" rx="5" fill="#0284C7" />
          <SvgText x="272" y="80" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0284C7">CUP</SvgText>
          <SvgText x="160" y="144" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#B45309">
            PLATE · MEAL · DRINKS DIAGRAM
          </SvgText>
        </Svg>
      );

    case 'tech':
    case 'school':
    case 'jobs':
      return (
        <Svg width="100%" height={158} viewBox="0 0 320 158">
          <Rect width="320" height="158" rx="16" fill="#E8F3FA" />
          <Rect x="40" y="96" width="240" height="12" rx="4" fill="#B45309" />
          <Rect x="108" y="34" width="104" height="58" rx="6" fill="#1E293B" />
          <Rect x="115" y="40" width="90" height="44" rx="3" fill="#38BDF8" />
          <SvgText x="160" y="66" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">LAPTOP</SvgText>
          <Rect x="52" y="64" width="38" height="32" rx="4" fill="#0F766E" />
          <SvgText x="71" y="84" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFFFFF">BOOK</SvgText>
          <Circle cx="250" cy="60" r="18" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <Line x1="250" y1="60" x2="250" y2="49" stroke="#171714" strokeWidth="2.5" />
          <Line x1="250" y1="60" x2="258" y2="62" stroke="#BE123C" strokeWidth="2" />
          <SvgText x="250" y="90" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0369A1">CLOCK</SvgText>
          <SvgText x="160" y="138" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">
            DESK · STUDY · WORKSPACE DIAGRAM
          </SvgText>
        </Svg>
      );

    case 'clothes':
    case 'shopping':
      return (
        <Svg width="100%" height={158} viewBox="0 0 320 158">
          <Rect width="320" height="158" rx="16" fill="#F2EDFD" />
          <Line x1="36" y1="30" x2="284" y2="30" stroke="#6D28D9" strokeWidth="3.5" strokeLinecap="round" />
          <Rect x="48" y="42" width="56" height="54" rx="8" fill="#0284C7" />
          <SvgText x="76" y="73" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">SHIRT</SvgText>
          <Rect x="132" y="42" width="52" height="68" rx="6" fill="#1E293B" />
          <SvgText x="158" y="79" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">PANTS</SvgText>
          <Rect x="212" y="42" width="60" height="48" rx="10" fill="#BE123C" />
          <SvgText x="242" y="70" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">JACKET</SvgText>
          <SvgText x="160" y="138" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6D28D9">
            CLOTHES · SIZES · SHOPPING DIAGRAM
          </SvgText>
        </Svg>
      );

    case 'animals':
    case 'sports':
      return (
        <Svg width="100%" height={158} viewBox="0 0 320 158">
          <Rect width="320" height="158" rx="16" fill="#DCFCE7" />
          <Rect x="0" y="92" width="320" height="66" fill="#0284C7" />
          <Circle cx="76" cy="58" r="24" fill="#F59E0B" />
          <SvgText x="76" y="62" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">LAND</SvgText>
          <Ellipse cx="212" cy="122" rx="44" ry="18" fill="#0369A1" />
          <SvgText x="212" y="126" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">OCEAN</SvgText>
          <Path d="M180 42 L198 34 L190 48 Z" fill="#15803D" />
          <SvgText x="190" y="68" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">SKY & ACTION</SvgText>
        </Svg>
      );

    default:
      return (
        <Svg width="100%" height={158} viewBox="0 0 320 158">
          <Rect width="320" height="158" rx="16" fill="#F2F0EA" />
          <Circle cx="74" cy="72" r="32" fill="#0F766E" />
          <SvgText x="74" y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">WHO</SvgText>
          <Circle cx="160" cy="72" r="32" fill="#0369A1" />
          <SvgText x="160" y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">DOES</SvgText>
          <Circle cx="246" cy="72" r="32" fill="#6D28D9" />
          <SvgText x="246" y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">HOW</SvgText>
          <SvgText x="160" y="136" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#535048">
            CORE EVERYDAY ENGLISH DIAGRAM
          </SvgText>
        </Svg>
      );
  }
};

export interface VocabTopicDiagramProps {
  topic: VocabTopicId;
  title: string;
  keyWords: string[];
  activeWord: string;
  onSelectWord: (word: string) => void;
}

/** Interactive Labeled Visual Diagram Card for every Vocabulary Topic. */
export const VocabTopicDiagramCard: React.FC<VocabTopicDiagramProps> = ({
  topic,
  title,
  keyWords,
  activeWord,
  onSelectWord,
}) => (
  <View style={styles.card}>
    <View style={styles.headRow}>
      <Text style={styles.title}>{title} Diagram</Text>
      <Pressable
        style={styles.listenAll}
        onPress={() => {
          tapHaptic('light');
          speakText(`${title}. Key words: ${keyWords.join(', ')}`);
        }}
      >
        <IconVolume size={14} color={COLORS.foundations} />
        <Text style={styles.listenTxt}>Listen</Text>
      </Pressable>
    </View>
    {renderSceneSvg(topic, activeWord)}
    <View style={styles.chipRow}>
      {keyWords.map((kw) => {
        const active = kw.toLowerCase() === activeWord.toLowerCase();
        return (
          <Pressable
            key={kw}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => {
              tapHaptic('light');
              speakText(kw);
              onSelectWord(kw);
            }}
          >
            <Text style={[styles.chipTxt, active && styles.chipTxtActive]}>{kw}</Text>
          </Pressable>
        );
      })}
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.lg,
    padding: 13,
    gap: 10,
  },
  headRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  listenAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.foundationsSoft,
  },
  listenTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.foundations },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  chipActive: { backgroundColor: COLORS.foundations, borderColor: COLORS.foundations },
  chipTxt: { fontSize: 12, fontWeight: '700', color: COLORS.ink },
  chipTxtActive: { color: '#FFFFFF' },
});
