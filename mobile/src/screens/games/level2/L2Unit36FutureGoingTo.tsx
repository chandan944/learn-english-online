import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { FutureChoiceSvg } from '../../../components/Level2Wave3Svg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave2Locale } from '../../../i18n/curriculum/level2.wave2';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const PLAN_QS: Array<{ icon: WordIconRef; q: string; opts: string[]; ans: string }> = [
  { icon: 'home:house', q: 'Jack will finish before June: "I am going to paint the house ___ June."', opts: ['by', 'yesterday'], ans: 'by' },
  { icon: 'atlas:storm', q: 'Evidence right now: "Look at those dark clouds. It ___ rain soon."', opts: ['is going to', 'are going to'], ans: 'is going to' },
  { icon: 'subj:art', q: 'Marco has 92% in Art: "Marco ___ study art at college."', opts: ['is going to', 'is not going to'], ans: 'is going to' },
  { icon: 'subj:music', q: 'Marco hates singing (25%): "He ___ be the main character in a musical."', opts: ['is going to', 'is not going to'], ans: 'is not going to' },
];

export const L2Unit36FutureGoingTo: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u36 } = useLevel2Wave2Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [mode, setMode] = useState<'plan' | 'instant'>('plan');
  const [ans, setAns] = useState<Record<number, string>>({});

  const allOk = PLAN_QS.every((q, i) => ans[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <Text style={styles.title}>{u36.title}</Text>
      <FutureChoiceSvg mode={mode} />
      <View style={styles.row}>
        <Pressable style={[styles.btn, mode === 'plan' && styles.ok]} onPress={() => { setMode('plan'); speakText('I am going to paint the house by June.'); }}>
          <Text style={styles.btnTxt}>{u36.planPill}</Text>
        </Pressable>
        <Pressable style={[styles.btn, mode === 'instant' && styles.ok]} onPress={() => { setMode('instant'); speakText("It's hot! I'll open the window."); }}>
          <Text style={styles.btnTxt}>{u36.instantPill}</Text>
        </Pressable>
      </View>

      <Pressable style={styles.reportBox} onPress={() => speakText("Marco's Report: Art 92 percent, History 95 percent, English 33 percent, Music 25 percent.")}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.eyebrow}>{u36.reportEyebrow}</Text>
          <Text style={ui.screenSub}>History 95% · Art 92% · Gym 55% · English 33% · Music 25%</Text>
          {sourceLang !== 'en' && showNativeHints ? (
            <Text style={[styles.clue, { marginTop: 2 }]}>{u36.reportSubNative}</Text>
          ) : null}
        </View>
        <IconVolume size={17} color={COLORS.home} />
      </Pressable>

      {PLAN_QS.map((q, i) => (
        <View key={q.q} style={styles.vCard}>
          <IllustratedWordSvg icon={q.icon} size={46} />
          <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
            <Text style={styles.bold}>{q.q}</Text>
            {sourceLang !== 'en' && showNativeHints ? (
              <Text style={styles.clue}>{u36.planHints[i]}</Text>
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
          <Text style={ui.feedbackTextOk}>{u36.done}</Text>
        </View>
      )}
      <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
        <Text style={ui.btnPrimaryText}>{u36.complete}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.home, letterSpacing: 0.5 },
  bold: { fontSize: 12.6, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.home },
  reportBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 96, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 12.6, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
