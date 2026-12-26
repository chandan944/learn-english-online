import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave2Locale } from '../../../i18n/curriculum/level2.wave2';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const ACHIEVE_QS: Array<{ icon: WordIconRef; q: string; opts: string[]; ans: string }> = [
  { icon: 'atlas:whale', q: 'Desire vs Plan: "No, ___ work in Asia one day."', opts: ["I'd like to", "I didn't like"], ans: "I'd like to" },
  { icon: 'atlas:volcano', q: 'Definite plan already set: "No, ___ climb Mount Fuji this summer."', opts: ["I'm going to", "I've been"], ans: "I'm going to" },
  { icon: 'atlas:helicopter', q: 'Intention for later: "I haven\'t flown in a helicopter ___."', opts: ['yet', 'already'], ans: 'yet' },
  { icon: 'atlas:elephant', q: 'John\'s email to Jo: "I\'ve never seen a lion, so I want to go on ___."', opts: ['safari', 'a cruise'], ans: 'safari' },
];

export const L2Unit49Achievements: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u49 } = useLevel2Wave2Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [wishMode, setWishMode] = useState<'desire' | 'plan'>('desire');
  const [ans, setAns] = useState<Record<number, string>>({});

  const line =
    wishMode === 'desire'
      ? "I'd like to work in Asia. (Dream / Wish)"
      : "I'm going to work in Asia next year. (Definite Plan)";

  const allOk = ACHIEVE_QS.every((a, i) => ans[i] === a.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <Text style={styles.title}>{u49.title}</Text>
      <Pressable style={styles.heroBox} onPress={() => speakText(line)}>
        <IllustratedWordSvg icon="atlas:rocket" size={56} />
        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
          <Text style={styles.eyebrow}>{u49.eyebrow}</Text>
          <Text style={styles.bold}>{line}</Text>
          {sourceLang !== 'en' && showNativeHints ? (
            <Text style={styles.clue}>{wishMode === 'desire' ? u49.lineDesireNative : u49.linePlanNative}</Text>
          ) : null}
        </View>
        <IconVolume size={17} color={COLORS.foundations} />
      </Pressable>

      <View style={styles.row}>
        <Pressable style={[styles.btn, wishMode === 'desire' && styles.ok]} onPress={() => { setWishMode('desire'); speakText("I'd like to work in Asia."); }}>
          <Text style={styles.btnTxt}>{u49.wishPill}</Text>
        </Pressable>
        <Pressable style={[styles.btn, wishMode === 'plan' && styles.ok]} onPress={() => { setWishMode('plan'); speakText("I'm going to work in Asia next year."); }}>
          <Text style={styles.btnTxt}>{u49.planPill}</Text>
        </Pressable>
      </View>

      {ACHIEVE_QS.map((q, i) => (
        <View key={q.q} style={styles.vCard}>
          <IllustratedWordSvg icon={q.icon} size={46} />
          <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
            <Text style={styles.bold}>{q.q}</Text>
            {sourceLang !== 'en' && showNativeHints ? (
              <Text style={styles.clue}>{u49.achieveHints[i]}</Text>
            ) : null}
            <View style={styles.row}>
              {q.opts.map((opt) => (
                <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === q.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}>
                  <Text style={styles.btnTxt}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      ))}
      {allOk && (
        <View style={ui.feedbackOk}>
          <IconCheck size={14} color={COLORS.foundations} />
          <Text style={ui.feedbackTextOk}>{u49.done}</Text>
        </View>
      )}
      <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
        <Text style={ui.btnPrimaryText}>{u49.complete}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.5 },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.foundations },
  heroBox: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 96, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
