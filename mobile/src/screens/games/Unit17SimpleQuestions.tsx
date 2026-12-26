import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IntonationSvg } from '../../components/Chapter3Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh03Locale } from '../../i18n/curriculum/ch03.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const DO_GAPS = [
  { s: '___ you get up at 7am?', ans: 'Do' },
  { s: '___ she play tennis on Tuesdays?', ans: 'Does' },
  { s: '___ they live in New York?', ans: 'Do' },
  { s: '___ the parrot talk all day?', ans: 'Does' },
];

export const Unit17SimpleQuestions: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh03Locale();
  const [stage, setStage] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const [ans, setAns] = useState<Record<number, string>>({});
  const allOk = DO_GAPS.every((g, i) => ans[i] === g.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u17.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>{loc.u17.s0Title}</Text>
          <View style={[styles.swapStage, swapped && styles.swapStageQ]}>
            <Text style={styles.swapSentence}>
              {swapped ? 'Are you Canadian?' : 'You are Canadian.'}
            </Text>
            {(swapped ? loc.u17.quesNative : loc.u17.stmtNative) ? (
              <Text style={[ui.screenSub, { textAlign: 'center', lineHeight: 20 }]}>
                {swapped ? loc.u17.quesNative : loc.u17.stmtNative}
              </Text>
            ) : null}
            <IntonationSvg rising={swapped} />
            <Pressable style={ui.chip} onPress={() => speakText(swapped ? 'Are you Canadian?' : 'You are Canadian.')}>
              <IconVolume size={13} color={swapped ? COLORS.foundations : COLORS.questions} />
              <Text style={ui.chipText}>{loc.u17.hearTone}</Text>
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
              {swapped ? loc.u17.toStatementBtn : loc.u17.toQuestionBtn}
            </Text>
          </Pressable>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u17.nextDoDoes}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u17.s1Title}</Text>
          <Text style={ui.screenSub}>{loc.u17.doRule}</Text>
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
              <Text style={ui.feedbackTextOk}>{loc.u17.all4Ok}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u17.completeBtn}</Text>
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
  swapSentence: { fontSize: 22, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  txt: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingVertical: 8, paddingHorizontal: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
