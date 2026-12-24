import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AbilitySvg, type AbilityId } from '../../components/Chapter7Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const PAIRS = [
  { adj: 'loud', adv: 'loudly', id: 'sing' as AbilityId, line: 'The band plays loudly.' },
  { adj: 'quick', adv: 'quickly', id: 'swim' as AbilityId, line: 'She swims quickly.' },
  { adj: 'easy', adv: 'easily (-y -> -ily)', id: 'climb' as AbilityId, line: 'He climbs easily.' },
  { adj: 'good (irregular!)', adv: 'well', id: 'cook' as AbilityId, line: 'Ana cooks well.' },
];

const QUIZ = [
  { s: 'The turtle walks ___:', opts: ['slowly', 'slow'], ans: 'slowly' },
  { s: 'He speaks English ___ (good -> ?):', opts: ['goodly', 'well'], ans: 'well' },
  { s: 'She is good ___ playing the piano.', opts: ['at', 'in'], ans: 'at' },
  { s: 'He is bad at ___ (cook):', opts: ['cook', 'cooking'], ans: 'cooking' },
];

export const Unit45Adverbs: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});

  const allOk = QUIZ.every((q, i) => ans[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['45.1 Adjective -> Adverb', '45.2 Good at + -ing (4)'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Adverbs describe HOW you do an action</Text>
          {PAIRS.map((p) => (
            <Pressable key={p.adj} style={styles.pairCard} onPress={() => { tapHaptic('light'); speakText(p.line); }}>
              <AbilitySvg id={p.id} size={46} />
              <View style={{ flex: 1 }}>
                <Text style={styles.bold}>{p.adj}  {'->'}  {p.adv}</Text>
                <Text style={ui.screenSub}>{p.line}</Text>
              </View>
              <IconVolume size={16} color={COLORS.hobbies} />
            </Pressable>
          ))}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Regular & Irregular Quiz</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {QUIZ.map((q, i) => (
            <View key={q.s} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {q.s}</Text>
              <View style={styles.row}>
                {q.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === q.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}>
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Adverbs of manner nailed!</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete Unit 45</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  pairCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  bold: { fontSize: 13.2, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', gap: 8 },
  btn: { flex: 1, height: 38, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
