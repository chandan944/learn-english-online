import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { ModalCertaintySvg } from '../../../components/Level2Wave3Svg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave2Locale } from '../../../i18n/curriculum/level2.wave2';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const MODAL_QS: Array<{ icon: WordIconRef; q: string; opts: string[]; ans: string }> = [
  { icon: 'atlas:rain', q: 'Advice: "It\'s raining. You ___ take an umbrella."', opts: ['should', 'mustn\'t'], ans: 'should' },
  { icon: 'town:police', q: 'Law/Rule: "Drivers ___ stop at red lights."', opts: ['must', 'might'], ans: 'must' },
  { icon: 'atlas:cloud', q: 'Uncertain possibility: "She ___ come to the party later."', opts: ['might', 'have to'], ans: 'might' },
  { icon: 'obj:laptop', q: 'Zero obligation: "Saturday is free! You ___ go to work."', opts: ["don't have to", "mustn't"], ans: "don't have to" },
];

export const L2Unit40AdviceRules: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u40 } = useLevel2Wave2Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [modal, setModal] = useState<'must' | 'should' | 'might'>('should');
  const [ans, setAns] = useState<Record<number, string>>({});

  const modalLine =
    modal === 'must'
      ? 'You must wear a seatbelt. (100% rule)'
      : modal === 'should'
      ? 'You should drink more water. (75% advice)'
      : 'It might rain this evening. (40% possibility)';

  const allOk = MODAL_QS.every((m, i) => ans[i] === m.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <Text style={styles.title}>{u40.title}</Text>
      <ModalCertaintySvg modal={modal} />

      <Pressable style={styles.sayBox} onPress={() => speakText(modalLine)}>
        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
          <Text style={styles.bold}>{modalLine}</Text>
          {sourceLang !== 'en' && showNativeHints ? (
            <Text style={styles.clue}>{u40.modalNotes[modal]}</Text>
          ) : null}
        </View>
        <IconVolume size={17} color={COLORS.abilities} />
      </Pressable>

      <View style={styles.row}>
        {(['must', 'should', 'might'] as const).map((m) => (
          <Pressable key={m} style={[styles.btn, { minWidth: 74 }, modal === m && styles.ok]} onPress={() => { setModal(m); tapHaptic('light'); }}>
            <Text style={styles.btnTxt}>{m}</Text>
          </Pressable>
        ))}
      </View>

      {MODAL_QS.map((q, i) => (
        <View key={q.q} style={styles.vCard}>
          <IllustratedWordSvg icon={q.icon} size={46} />
          <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
            <Text style={styles.bold}>{q.q}</Text>
            {sourceLang !== 'en' && showNativeHints ? (
              <Text style={styles.clue}>{u40.modalHints[i]}</Text>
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
          <Text style={ui.feedbackTextOk}>{u40.done}</Text>
        </View>
      )}
      <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
        <Text style={ui.btnPrimaryText}>{u40.complete}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.abilities },
  sayBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 92, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.abilities, backgroundColor: COLORS.abilitiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
