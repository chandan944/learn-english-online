import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave2Locale } from '../../../i18n/curriculum/level2.wave2';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const PP_QS: Array<{ icon: WordIconRef; q: string; opts: string[]; ans: string }> = [
  { icon: 'town:airport', q: 'Joan went to Florida and is STILL there:', opts: ["She's gone to Florida.", "She's been to Florida."], ans: "She's gone to Florida." },
  { icon: 'obj:passport', q: 'Sam visited Paris last month and is BACK home now:', opts: ["He's gone to Paris.", "He's been to Paris."], ans: "He's been to Paris." },
  { icon: 'food:coffee', q: 'Unfinished time (today/this year):', opts: ["I haven't had coffee today.", "I didn't had coffee today."], ans: "I haven't had coffee today." },
  { icon: 'food:burger', q: 'Already happened before expected:', opts: ["I've already ordered dinner.", "I've yet ordered dinner."], ans: "I've already ordered dinner." },
];

const SANTIAGO = [
  { task: 'Has Santiago fed the cat yet? (crossed out)', opts: ["Yes, he's already fed the cat.", "No, he hasn't fed the cat yet."], ans: "Yes, he's already fed the cat." },
  { task: 'Has he mailed the letter yet? (not crossed out)', opts: ["Yes, he's already mailed it.", "No, he hasn't mailed it yet."], ans: "No, he hasn't mailed it yet." },
  { task: 'Has he bought milk and bread yet? (crossed out)', opts: ["Yes, he's already bought them.", "No, not yet."], ans: "Yes, he's already bought them." },
];

export const L2Unit46PresentPerfect: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u46 } = useLevel2Wave2Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});
  const [todoAns, setTodoAns] = useState<Record<number, string>>({});

  const ppOk = PP_QS.every((q, i) => ans[i] === q.ans);
  const todoOk = SANTIAGO.every((s, i) => todoAns[i] === s.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u46.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.ruleBox} onPress={() => speakText("She's gone to Florida means she is still there. I've been to Florida means I went and came back.")}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u46.eyebrow}</Text>
              <Text style={styles.bold}>{u46.ruleLine}</Text>
            </View>
            <IconVolume size={17} color={COLORS.town} />
          </Pressable>

          {PP_QS.map((q, i) => (
            <View key={q.q} style={styles.vCard}>
              <IllustratedWordSvg icon={q.icon} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{q.q}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.clue}>{u46.ppHints[i]}</Text>
                ) : null}
                {q.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.opt, ans[i] === opt && (opt === q.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}>
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !ppOk && { opacity: 0.45 }]} disabled={!ppOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u46.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <View style={styles.todoCard}>
            <Text style={styles.eyebrow}>{u46.todoEyebrow}</Text>
            <Text style={ui.screenSub}>{u46.todoLines[0]}</Text>
            <Text style={ui.screenSub}>{u46.todoLines[1]}</Text>
          </View>

          {SANTIAGO.map((s, i) => (
            <View key={s.task} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {s.task}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.clue}>{u46.santiagoHints[i]}</Text>
              ) : null}
              {s.opts.map((opt) => (
                <Pressable key={opt} style={[styles.opt, todoAns[i] === opt && (opt === s.ans ? styles.ok : styles.bad)]} onPress={() => { setTodoAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === s.ans ? 'success' : 'light'); }}>
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          {todoOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u46.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !todoOk && { opacity: 0.45 }]} disabled={!todoOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u46.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.town, letterSpacing: 0.5 },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.town },
  ruleBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.townSoft, borderWidth: 1, borderColor: COLORS.townBorder },
  todoCard: { padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder, gap: 3 },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  opt: { paddingVertical: 8, paddingHorizontal: 11, borderRadius: RADIUS.sm, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
