import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave2Locale } from '../../../i18n/curriculum/level2.wave2';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const SPELL_QS = [
  { base: 'stop (double p)', opts: ['stoped', 'stopped'], ans: 'stopped' },
  { base: 'dance (ends in -e -> +d)', opts: ['danced', 'danceed'], ans: 'danced' },
  { base: 'try (consonant + y -> -ied)', opts: ['tried', 'tryed'], ans: 'tried' },
  { base: 'carry (y -> -ied)', opts: ['carried', 'carryed'], ans: 'carried' },
];

const DIARY_QS: Array<{ icon: WordIconRef; s: string; opts: string[]; ans: string }> = [
  { icon: 'hobby:cook', s: 'Last Friday, I ___ a meal for my friends.', opts: ['cook', 'cooked'], ans: 'cooked' },
  { icon: 'inst:drum', s: "My friend ___ to the band. (negative)", opts: ["didn't listen", "didn't listened"], ans: "didn't listen" },
  { icon: 'town:cinema', s: 'Did you ___ a fun movie last night?', opts: ['watch', 'watched'], ans: 'watch' },
  { icon: 'town:airport', s: 'She moved to the US ___ she was 19.', opts: ['when', 'where'], ans: 'when' },
];

export const L2Unit23PastRegular: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u23 } = useLevel2Wave2Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [spell, setSpell] = useState<Record<number, string>>({});
  const [ans, setAns] = useState<Record<number, string>>({});

  const spOk = SPELL_QS.every((q, i) => spell[i] === q.ans);
  const diaryOk = DIARY_QS.every((d, i) => ans[i] === d.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u23.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.ruleBox} onPress={() => speakText('I visited Luke last Friday. He did not play tennis.')}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u23.eyebrow}</Text>
              <Text style={styles.bold}>
                {"wash -> washed · stop -> stopped · dance -> danced · try -> tried"}
              </Text>
            </View>
            <IconVolume size={17} color={COLORS.town} />
          </Pressable>

          {SPELL_QS.map((q, i) => (
            <View key={q.base} style={{ gap: 4 }}>
              <Text style={styles.bold}>{i + 1}. {u23.spellHints[i] ?? q.base}</Text>
              <View style={styles.row}>
                {q.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.btn, spell[i] === opt && (opt === q.ans ? styles.ok : styles.bad)]} onPress={() => { setSpell((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}>
                    <Text style={styles.btnTxt}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !spOk && { opacity: 0.45 }]} disabled={!spOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u23.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {DIARY_QS.map((d, i) => (
            <View key={d.s} style={styles.vCard}>
              <IllustratedWordSvg icon={d.icon} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{d.s}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.clue}>{u23.diaryHints[i]}</Text>
                ) : null}
                <View style={styles.row}>
                  {d.opts.map((opt) => (
                    <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === d.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === d.ans ? 'success' : 'light'); }}>
                      <Text style={styles.btnTxt}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
          {diaryOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u23.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !diaryOk && { opacity: 0.45 }]} disabled={!diaryOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u23.complete}</Text>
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
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 90, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
