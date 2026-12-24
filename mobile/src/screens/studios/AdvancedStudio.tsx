import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../core/adapters';
import {
  ConditionalMeterSvg,
  InversionFlipSvg,
  PassiveShiftSvg,
  PastPerfectTimelineSvg,
} from '../../components/AdvancedVisuals';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

interface SyllabusUnit {
  code: string;
  title: string;
  focus: string;
  icon: WordIconRef;
}

const L3_UNITS: SyllabusUnit[] = [
  { code: 'B1.1', title: 'Making conversation', focus: 'Question tags & small talk openers', icon: 'town:cafe' },
  { code: 'B1.2', title: 'Past continuous vs simple', focus: 'Interrupted stories & backgrounds', icon: 'atlas:rain' },
  { code: 'B1.3', title: 'Present perfect duration', focus: 'for (period) vs since (start point)', icon: 'obj:watch' },
  { code: 'B1.4', title: 'Active vs passive voice', focus: 'Focusing on the action & result', icon: 'mat:wood' },
  { code: 'B1.5', title: 'Modal deduction', focus: 'must / might / can\'t be', icon: 'atlas:lightbulb' },
  { code: 'B1.6', title: 'First & second conditionals', focus: 'Real future vs hypothetical situations', icon: 'atlas:compass' },
  { code: 'B1.7', title: 'Phrasal verbs in daily life', focus: 'give up, look after, turn down, figure out', icon: 'vb:wifi' },
  { code: 'B1.8', title: 'Reported speech', focus: 'Reporting statements & questions accurately', icon: 'subj:english' },
];

const L4_UNITS: SyllabusUnit[] = [
  { code: 'C1.1', title: 'Cleft sentences & focus', focus: 'It was... who / What mattered was...', icon: 'atlas:planet' },
  { code: 'C1.2', title: 'Negative inversion', focus: 'Never have I..., Not only did..., Seldom...', icon: 'vb:atom' },
  { code: 'C1.3', title: 'Mixed conditionals', focus: 'Past unreal cause with present impact', icon: 'atlas:rocket' },
  { code: 'C1.4', title: 'Participle clauses', focus: 'Having finished the draft, she sent it.', icon: 'obj:laptop' },
  { code: 'C1.5', title: 'Academic hedging & stance', focus: 'Arguably, tends to, ostensibly', icon: 'atlas:microscope' },
  { code: 'C1.6', title: 'Subjunctive & formal proposals', focus: 'We recommend that he attend immediately.', icon: 'town:bank' },
  { code: 'C1.7', title: 'Diplomatic disagreement', focus: 'Softening critiques in meetings', icon: 'inst:saxophone' },
  { code: 'C1.8', title: 'Business & native idioms', focus: 'Ballpark figure, move the goalposts, red tape', icon: 'vb:printer' },
];

export const AdvancedStudio: React.FC<{ level: '3' | '4' }> = ({ level }) => {
  const [ans, setAns] = useState<Record<number, string>>({});
  const [tab, setTab] = useState<'lab' | 'syllabus'>('lab');
  const [timelineFocus, setTimelineFocus] = useState<'perfect' | 'continuous' | 'simple'>('perfect');
  const [isPassive, setIsPassive] = useState(true);
  const [condTier, setCondTier] = useState<0 | 1 | 2 | 3>(2);
  const [isInverted, setIsInverted] = useState(true);

  const syllabus = level === '3' ? L3_UNITS : L4_UNITS;

  const labs =
    level === '3'
      ? [
          { icon: 'atlas:rain' as WordIconRef, title: 'Narrative Tenses', focus: 'Past simple vs continuous', q: 'While I ___ home, it started to rain.', opts: ['was walking', 'walked'], ans: 'was walking' },
          { icon: 'obj:watch' as WordIconRef, title: 'For vs Since', focus: 'Duration vs starting point', q: 'We have lived here ___ 2019.', opts: ['since', 'for'], ans: 'since' },
          { icon: 'atlas:lightbulb' as WordIconRef, title: 'Modal Deduction', focus: 'Logical certainty', q: 'Her lights are off. She ___ be asleep.', opts: ['must', 'can'], ans: 'must' },
          { icon: 'vb:wifi' as WordIconRef, title: 'Phrasal Verbs', focus: 'Natural idioms', q: 'Never ___ until tomorrow what you can do today.', opts: ['put off', 'put on'], ans: 'put off' },
          { icon: 'mat:wood' as WordIconRef, title: 'Passive Focus', focus: 'be + past participle', q: 'These violins ___ made in Italy in 1890.', opts: ['were', 'was'], ans: 'were' },
          { icon: 'subj:english' as WordIconRef, title: 'Reported Speech', focus: 'tell + listener + backshift', q: 'He told me he ___ busy the next day.', opts: ['was', 'is'], ans: 'was' },
        ]
      : [
          { icon: 'vb:atom' as WordIconRef, title: 'Inversion for Emphasis', focus: 'Not only / Rarely + aux + subj', q: 'Not only ___ he speak Spanish, he writes poetry.', opts: ['does', 'is'], ans: 'does' },
          { icon: 'atlas:rocket' as WordIconRef, title: 'Mixed Conditionals', focus: 'Past condition + present result', q: 'If I had caught that train, I ___ in Tokyo now.', opts: ['would be', 'would have been'], ans: 'would be' },
          { icon: 'atlas:planet' as WordIconRef, title: 'Cleft Sentences', focus: 'Spotlight main reason', q: 'What stood out most ___ the visual clarity.', opts: ['was', 'were'], ans: 'was' },
          { icon: 'obj:laptop' as WordIconRef, title: 'Participle Clauses', focus: 'Compact narrative transitions', q: '___ finished the report, Ava took a break.', opts: ['Having', 'Have'], ans: 'Having' },
          { icon: 'town:bank' as WordIconRef, title: 'Formal Subjunctive', focus: 'recommend that + bare infinitive', q: 'The board insisted that Sam ___ present.', opts: ['be', 'is'], ans: 'be' },
          { icon: 'inst:saxophone' as WordIconRef, title: 'Diplomatic Nuance', focus: 'Professional softening', q: 'With all due ___, I think the data suggests otherwise.', opts: ['respect', 'feeling'], ans: 'respect' },
        ];

  const solved = labs.filter((m, i) => ans[i] === m.ans).length;

  return (
    <View style={{ gap: 11 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        <Pressable style={[ui.chip, tab === 'lab' && ui.chipActive]} onPress={() => setTab('lab')}>
          <Text style={[ui.chipText, tab === 'lab' && ui.chipTextActive]}>
            Visual Mastery Lab ({solved}/{labs.length})
          </Text>
        </Pressable>
        <Pressable style={[ui.chip, tab === 'syllabus' && ui.chipActive]} onPress={() => setTab('syllabus')}>
          <Text style={[ui.chipText, tab === 'syllabus' && ui.chipTextActive]}>
            {level === '3' ? 'B1 Syllabus (8)' : 'C1 Syllabus (8)'}
          </Text>
        </Pressable>
      </ScrollView>

      {tab === 'lab' && (
        <View style={[ui.card, { gap: 12 }]}>
          <Text style={advStyles.eyebrow}>
            {level === '3' ? 'B1 VISUAL GRAMMAR ARCHITECTURE' : 'C1 SYNTAX TRANSFORMATION LAB'}
          </Text>

          {level === '3' ? (
            <>
              <View style={{ gap: 8 }}>
                <View style={advStyles.rowBetween}>
                  <Text style={advStyles.blockTitle}>Past Tenses Timeline</Text>
                  <Pressable
                    style={advStyles.listenBtn}
                    onPress={() => {
                      tapHaptic();
                      speakText(
                        timelineFocus === 'perfect'
                          ? 'She had already packed before the taxi arrived.'
                          : timelineFocus === 'continuous'
                          ? 'Rain was pouring while they waited outside.'
                          : 'The taxi arrived at nine sharp.'
                      );
                    }}
                  >
                    <IconVolume size={15} color={COLORS.hobbies} />
                  </Pressable>
                </View>
                <PastPerfectTimelineSvg focus={timelineFocus} />
                <View style={advStyles.pillRow}>
                  {(
                    [
                      ['perfect', 'Earlier: had + V3'],
                      ['continuous', 'Ongoing: was + -ing'],
                      ['simple', 'Event: V2'],
                    ] as const
                  ).map(([key, label]) => (
                    <Pressable
                      key={key}
                      onPress={() => {
                        tapHaptic();
                        setTimelineFocus(key);
                      }}
                      style={[advStyles.pill, timelineFocus === key && advStyles.pillActive]}
                    >
                      <Text style={[advStyles.pillTxt, timelineFocus === key && advStyles.pillTxtActive]}>
                        {label}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View style={advStyles.divider} />

              <View style={{ gap: 8 }}>
                <View style={advStyles.rowBetween}>
                  <Text style={advStyles.blockTitle}>Active vs Passive Object Fronting</Text>
                  <Pressable
                    style={advStyles.listenBtn}
                    onPress={() => {
                      tapHaptic();
                      speakText(isPassive ? 'This cake was baked by Maya.' : 'Maya baked this cake.');
                    }}
                  >
                    <IconVolume size={15} color={COLORS.hobbies} />
                  </Pressable>
                </View>
                <PassiveShiftSvg passive={isPassive} />
                <View style={advStyles.pillRow}>
                  <Pressable
                    onPress={() => {
                      tapHaptic();
                      setIsPassive(false);
                    }}
                    style={[advStyles.pill, !isPassive && advStyles.pillActive]}
                  >
                    <Text style={[advStyles.pillTxt, !isPassive && advStyles.pillTxtActive]}>
                      Active Focus
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      tapHaptic();
                      setIsPassive(true);
                    }}
                    style={[advStyles.pill, isPassive && advStyles.pillActive]}
                  >
                    <Text style={[advStyles.pillTxt, isPassive && advStyles.pillTxtActive]}>
                      Passive Focus
                    </Text>
                  </Pressable>
                </View>
              </View>
            </>
          ) : (
            <View style={{ gap: 8 }}>
              <View style={advStyles.rowBetween}>
                <Text style={advStyles.blockTitle}>C1 Negative Adverb Inversion</Text>
                <Pressable
                  style={advStyles.listenBtn}
                  onPress={() => {
                    tapHaptic();
                    speakText(isInverted ? 'Never have I seen such craft.' : 'I have never seen such craft.');
                  }}
                >
                  <IconVolume size={15} color={COLORS.hobbies} />
                </Pressable>
              </View>
              <InversionFlipSvg inverted={isInverted} />
              <View style={advStyles.pillRow}>
                <Pressable
                  onPress={() => {
                    tapHaptic();
                    setIsInverted(false);
                  }}
                  style={[advStyles.pill, !isInverted && advStyles.pillActive]}
                >
                  <Text style={[advStyles.pillTxt, !isInverted && advStyles.pillTxtActive]}>
                    Standard Order
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    tapHaptic();
                    setIsInverted(true);
                  }}
                  style={[advStyles.pill, isInverted && advStyles.pillActive]}
                >
                  <Text style={[advStyles.pillTxt, isInverted && advStyles.pillTxtActive]}>
                    C1 Inversion
                  </Text>
                </Pressable>
              </View>
            </View>
          )}

          <View style={advStyles.divider} />

          <View style={{ gap: 8 }}>
            <View style={advStyles.rowBetween}>
              <Text style={advStyles.blockTitle}>Conditional Probability Meter</Text>
              <Pressable
                style={advStyles.listenBtn}
                onPress={() => {
                  tapHaptic();
                  speakText(
                    condTier === 0
                      ? 'If you heat water, it boils.'
                      : condTier === 1
                      ? 'If it rains later, we will stay inside.'
                      : condTier === 2
                      ? 'If I had a studio, I would record every day.'
                      : 'If she had left earlier, she would have caught the train.'
                  );
                }}
              >
                <IconVolume size={15} color={COLORS.hobbies} />
              </Pressable>
            </View>
            <ConditionalMeterSvg tier={condTier} />
            <View style={advStyles.pillRow}>
              {(
                [
                  [0, '0 Fact'],
                  [1, '1 Likely'],
                  [2, '2 Imagine'],
                  [3, '3 Regret'],
                ] as const
              ).map(([tier, label]) => (
                <Pressable
                  key={tier}
                  onPress={() => {
                    tapHaptic();
                    setCondTier(tier);
                  }}
                  style={[advStyles.pill, condTier === tier && advStyles.pillActive]}
                >
                  <Text style={[advStyles.pillTxt, condTier === tier && advStyles.pillTxtActive]}>
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      )}
      {tab === 'lab' &&
        labs.map((m, i) => (
          <View key={m.title} style={[ui.card, { gap: 9 }]}>
            <View style={styles.row}>
              <IllustratedWordSvg icon={m.icon} size={48} />
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>LEVEL {level} VISUAL LAB</Text>
                <Text style={styles.title}>{m.title}</Text>
                <Text style={ui.screenSub}>{m.focus}</Text>
              </View>
            </View>
            <Text style={styles.bold}>{m.q}</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {m.opts.map((o) => (
                <Pressable
                  key={o}
                  style={[styles.btn, ans[i] === o && (o === m.ans ? styles.ok : styles.bad)]}
                  onPress={() => {
                    setAns((p) => ({ ...p, [i]: o }));
                    tapHaptic(o === m.ans ? 'success' : 'light');
                  }}
                >
                  <Text style={styles.bold}>{o}</Text>
                </Pressable>
              ))}
            </View>
            {ans[i] === m.ans && (
              <View style={ui.feedbackOk}>
                <IconCheck size={13} color={COLORS.foundations} />
                <Text style={ui.feedbackTextOk}>Solved! Tap any unit in Syllabus to hear structures.</Text>
              </View>
            )}
          </View>
        ))}

      {tab === 'syllabus' && (
        <View style={[ui.card, { gap: 8 }]}>
          <Text style={styles.title}>
            {level === '3' ? 'Level 3 Intermediate (B1) Modules' : 'Level 4 Advanced (C1) Modules'}
          </Text>
          {syllabus.map((u) => (
            <Pressable
              key={u.code}
              style={styles.uRow}
              onPress={() => { tapHaptic('light'); speakText(`${u.title}. ${u.focus}`); }}
            >
              <IllustratedWordSvg icon={u.icon} size={42} />
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>{u.code}</Text>
                <Text style={styles.bold}>{u.title}</Text>
                <Text style={ui.screenSub}>{u.focus}</Text>
              </View>
              <IconVolume size={15} color={COLORS.hobbies} />
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6 },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.ink },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  btn: { flex: 1, height: 37, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  uRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 9, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});

const advStyles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6 },
  blockTitle: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  listenBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
  },
  pillActive: {
    backgroundColor: COLORS.hobbies,
    borderColor: COLORS.hobbies,
  },
  pillTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.ink },
  pillTxtActive: { color: '#FFFFFF' },
  divider: { height: 1, backgroundColor: COLORS.borderSubtle },
});
