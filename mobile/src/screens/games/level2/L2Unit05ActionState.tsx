import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const VERBS: Array<{ verb: string; icon: WordIconRef; type: 'Action' | 'State' }> = [
  { verb: 'eat', icon: 'food:burger', type: 'Action' },
  { verb: 'want', icon: 'atlas:laptop', type: 'State' },
  { verb: 'love', icon: 'atlas:heart_organ', type: 'State' },
  { verb: 'swim', icon: 'sport:swimming', type: 'Action' },
  { verb: 'know', icon: 'subj:english', type: 'State' },
  { verb: 'cook', icon: 'hobby:cook', type: 'Action' },
];

const FIX_STATE = [
  { icon: 'atlas:heart_organ' as WordIconRef, q: 'Fix: "He is liking the book."', opts: ['He likes the book.', 'He is liking the book.'], ans: 'He likes the book.' },
  { icon: 'home:house' as WordIconRef, q: 'Fix: "I am having a big house by the ocean."', opts: ['I have a big house.', 'I am having a big house.'], ans: 'I have a big house.' },
  { icon: 'atlas:laptop' as WordIconRef, q: 'Fix: "Finn is wanting a new bike."', opts: ['Finn wants a new bike.', 'Finn is wanting a new bike.'], ans: 'Finn wants a new bike.' },
  { icon: 'sport:tennis' as WordIconRef, q: 'Action verb right now: "Li ___ tennis at the moment."', opts: ['is playing', 'plays'], ans: 'is playing' },
];

export const L2Unit05ActionState: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u05 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [picked, setPicked] = useState<Record<string, 'Action' | 'State'>>({});
  const [ans, setAns] = useState<Record<number, string>>({});

  const sortOk = VERBS.every((v) => picked[v.verb] === v.type);
  const fixOk = FIX_STATE.every((f, i) => ans[i] === f.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u05.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.ruleBox} onPress={() => speakText('I am reading a book is an action. I love books is a state.')}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u05.eyebrow}</Text>
              <Text style={styles.bold}>{u05.ruleText}</Text>
            </View>
            <IconVolume size={17} color={COLORS.foundations} />
          </Pressable>
          {VERBS.map((v) => (
            <View key={v.verb} style={styles.vRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9, flex: 1, minWidth: 96 }}>
                <IllustratedWordSvg icon={v.icon} size={42} />
                <Text style={styles.bold}>{v.verb}</Text>
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                {(['Action', 'State'] as const).map((t) => (
                  <Pressable key={t} style={[styles.pillBtn, picked[v.verb] === t && (t === v.type ? styles.ok : styles.bad)]} onPress={() => { setPicked((p) => ({ ...p, [v.verb]: t })); tapHaptic(t === v.type ? 'success' : 'light'); }}>
                    <Text style={styles.bold}>{u05.typeLabels[t]}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !sortOk && { opacity: 0.45 }]} disabled={!sortOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u05.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {FIX_STATE.map((f, i) => (
            <View key={f.q} style={styles.vCard}>
              <IllustratedWordSvg icon={f.icon} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{f.q}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.clue}>{u05.fixHints[i]}</Text>
                ) : null}
                {f.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.opt, ans[i] === opt && (opt === f.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === f.ans ? 'success' : 'light'); }}>
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {fixOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u05.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !fixOk && { opacity: 0.45 }]} disabled={!fixOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u05.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.5 },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.foundations },
  ruleBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  vRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 9, padding: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  pillBtn: { paddingHorizontal: 11, paddingVertical: 8, borderRadius: RADIUS.sm, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  opt: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: RADIUS.sm, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
