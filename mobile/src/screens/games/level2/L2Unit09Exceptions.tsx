import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const EXCEPTIONS: Array<{ icon: WordIconRef; line: string; opts: [string, string]; ans: string }> = [
  { icon: 'sport:cycling', line: 'Phil usually runs, but today he ___ cycling.', opts: ['cycles', 'is cycling'], ans: 'is cycling' },
  { icon: 'sport:soccer', line: 'Sally usually swims, but right now she ___ soccer.', opts: ['is playing', 'plays'], ans: 'is playing' },
  { icon: 'hobby:music', line: 'Abe normally reads, but tonight he ___ to music.', opts: ['listens', 'is listening'], ans: 'is listening' },
  { icon: 'food:coffee', line: 'Today you are drinking water, but you often ___ coffee.', opts: ['have', 'are having'], ans: 'have' },
];

const CHAT_QS = [
  { q: 'Chrissy says: "I\'m watching a movie with friends."', opts: ['Chrissy is studying.', 'Chrissy is watching a movie.'], ans: 'Chrissy is watching a movie.' },
  { q: 'Marlow says: "I\'m playing hockey in the park now."', opts: ['Marlow is playing hockey.', 'Marlow is at a show.'], ans: 'Marlow is playing hockey.' },
  { q: 'Roxy says: "I\'m making dinner for my parents right now."', opts: ['Roxy is playing hockey.', 'Roxy is cooking dinner.'], ans: 'Roxy is cooking dinner.' },
];

export const L2Unit09Exceptions: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u09 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});
  const [chatAns, setChatAns] = useState<Record<number, string>>({});

  const exOk = EXCEPTIONS.every((e, i) => ans[i] === e.ans);
  const chatOk = CHAT_QS.every((c, i) => chatAns[i] === c.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u09.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.ruleBox} onPress={() => speakText('I usually drive to work, but today I am walking.')}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u09.eyebrow}</Text>
              <Text style={styles.bold}>I usually drive to work, but today I'm walking.</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.clue}>{u09.ruleLine}</Text>
              ) : null}
            </View>
            <IconVolume size={17} color={COLORS.routines} />
          </Pressable>
          {EXCEPTIONS.map((e, i) => (
            <View key={e.line} style={styles.vCard}>
              <IllustratedWordSvg icon={e.icon} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{e.line}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.clue}>{u09.exHints[i]}</Text>
                ) : null}
                <View style={styles.row}>
                  {e.opts.map((opt) => (
                    <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === e.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === e.ans ? 'success' : 'light'); }}>
                      <Text style={styles.btnTxt}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !exOk && { opacity: 0.45 }]} disabled={!exOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u09.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <View style={styles.chatBox}>
            <Text style={styles.chatMsg}><Text style={styles.bold}>Chrissy: </Text>I'm not studying tonight—I'm watching a movie!</Text>
            <Text style={styles.chatMsg}><Text style={styles.bold}>Marlow: </Text>I'm playing hockey in the park right now.</Text>
            <Text style={styles.chatMsg}><Text style={styles.bold}>Roxy: </Text>Sorry, I'm making dinner for my parents right now.</Text>
            {sourceLang !== 'en' && showNativeHints ? (
              <View style={{ borderTopWidth: 1, borderTopColor: COLORS.borderSubtle, paddingTop: 6, gap: 3 }}>
                {u09.chatLines.map((cl) => (
                  <Text key={cl} style={styles.clue}>{cl}</Text>
                ))}
              </View>
            ) : null}
          </View>
          {CHAT_QS.map((c, i) => (
            <View key={c.q} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {c.q}</Text>
              {c.opts.map((opt) => (
                <Pressable key={opt} style={[styles.opt, chatAns[i] === opt && (opt === c.ans ? styles.ok : styles.bad)]} onPress={() => { setChatAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === c.ans ? 'success' : 'light'); }}>
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          {chatOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u09.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !chatOk && { opacity: 0.45 }]} disabled={!chatOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u09.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.routines, letterSpacing: 0.5 },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.routines },
  ruleBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.routinesSoft, borderWidth: 1, borderColor: COLORS.routinesBorder },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 74, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 13, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  chatBox: { padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 6 },
  chatMsg: { fontSize: 12.5, color: COLORS.inkSecondary },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.routines, backgroundColor: COLORS.routinesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
