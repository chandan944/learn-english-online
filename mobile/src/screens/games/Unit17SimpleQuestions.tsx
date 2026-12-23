import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IntonationSvg } from '../../components/Chapter3Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const DO_GAPS = [
  { s: '___ you get up at 7am?', ans: 'Do' },
  { s: '___ she play tennis on Tuesdays?', ans: 'Does' },
  { s: '___ they live in New York?', ans: 'Do' },
  { s: '___ the parrot talk all day?', ans: 'Does' },
];

export const Unit17SimpleQuestions: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const [ans, setAns] = useState<Record<number, string>>({});
  const allOk = DO_GAPS.every((g, i) => ans[i] === g.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['17.1 Swap & Tone', '17.2 Do / Does (4)'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>Swap subject & verb to ask a question</Text>
          <View style={[styles.swapStage, swapped && styles.swapStageQ]}>
            <Text style={styles.swapSentence}>
              {swapped ? 'Are you Canadian?' : 'You are Canadian.'}
            </Text>
            <IntonationSvg rising={swapped} />
            <Pressable style={ui.chip} onPress={() => speakText(swapped ? 'Are you Canadian?' : 'You are Canadian.')}>
              <IconVolume size={13} color={swapped ? COLORS.foundations : COLORS.questions} />
              <Text style={ui.chipText}>Hear tone</Text>
            </Pressable>
          </View>
          <Pressable
            style={ui.btnSecondary}
            onPress={() => {
              const next = !swapped;
              setSwapped(next);
              tapHaptic('light');
              speakText(next ? 'Are you Canadian?' : 'You are Canadian.');
            }}
          >
            <Text style={ui.btnSecondaryText}>
              {swapped ? 'Swap back to Statement' : 'Swap into Question'}
            </Text>
          </Pressable>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Do / Does Questions</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Start with “Do” or “Does”</Text>
          <Text style={ui.screenSub}>Use Do (I/you/we/they) or Does (he/she/it) + base verb.</Text>
          {DO_GAPS.map((g, i) => (
            <View key={g.s} style={{ gap: 5 }}>
              <Text style={styles.txt}>{i + 1}. {g.s}</Text>
              <View style={styles.row}>
                {['Do', 'Does'].map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, ans[i] === opt && (opt === g.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === g.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.txt}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>All 4 questions formed perfectly!</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete Unit 17</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  swapStage: { alignItems: 'center', gap: 10, padding: 18, borderRadius: RADIUS.lg, backgroundColor: COLORS.questionsSoft, borderWidth: 1, borderColor: COLORS.questionsBorder },
  swapStageQ: { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundationsBorder },
  swapSentence: { fontSize: 22, fontWeight: '800', color: COLORS.ink },
  txt: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', gap: 8 },
  btn: { flex: 1, height: 42, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
