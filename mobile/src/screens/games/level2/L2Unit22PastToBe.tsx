import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { PastTimelineSvg } from '../../../components/Level2Wave2Svg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const GAPS = [
  { s: 'You ___ at the museum last week.', opts: ['was', 'were'], ans: 'were' },
  { s: 'My mom ___ an artist in the 1990s.', opts: ['was', 'were'], ans: 'was' },
  { s: "We ___ in our house last year. (negative)", opts: ["wasn't", "weren't"], ans: "weren't" },
  { s: '___ they late for school yesterday?', opts: ['Was', 'Were'], ans: 'Were' },
];

const LA_EMAIL = [
  { q: 'Annie was at Manhattan Beach.', ans: true, note: 'Email: "I was at Manhattan Beach."' },
  { q: 'It was cold there.', ans: false, note: 'Email says: "It was very hot there!"' },
  { q: 'She was at a cafe called Ocean View.', ans: true, note: 'Malcolm was with Stacey at Ocean View cafe.' },
];

export const L2Unit22PastToBe: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u22 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [tense, setTense] = useState<'present' | 'past'>('past');
  const [ans, setAns] = useState<Record<number, string>>({});
  const [tf, setTf] = useState<Record<number, boolean>>({});

  const gapsOk = GAPS.every((g, i) => ans[i] === g.ans);
  const emailOk = LA_EMAIL.every((e, i) => tf[i] === e.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u22.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <PastTimelineSvg tense={tense} />
          <View style={styles.row}>
            <Pressable style={[styles.btn, tense === 'present' && styles.ok]} onPress={() => { setTense('present'); speakText('Jill is a businesswoman now.'); }}>
              <Text style={styles.btnTxt}>{u22.nowPill}</Text>
            </Pressable>
            <Pressable style={[styles.btn, tense === 'past' && styles.ok]} onPress={() => { setTense('past'); speakText('She was a student in 1985.'); }}>
              <Text style={styles.btnTxt}>{u22.pastPill}</Text>
            </Pressable>
          </View>
          {GAPS.map((g, i) => (
            <View key={g.s} style={{ gap: 4 }}>
              <Text style={styles.bold}>{i + 1}. {g.s}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.clue}>{u22.gapHints[i]}</Text>
              ) : null}
              <View style={styles.row}>
                {g.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === g.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === g.ans ? 'success' : 'light'); }}>
                    <Text style={styles.btnTxt}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !gapsOk && { opacity: 0.45 }]} disabled={!gapsOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u22.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.emailBox} onPress={() => speakText('I was in Los Angeles on the weekend at Manhattan Beach. It was very hot and we were at Ocean View cafe.')}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u22.emailEyebrow}</Text>
              <Text style={ui.screenSub}>
                I was at Manhattan Beach. It was very hot and there were many cafes. I was in Ocean View cafe and Malcolm was there with Stacey!
              </Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={[styles.clue, { marginTop: 4 }]}>{u22.emailNative}</Text>
              ) : null}
            </View>
            <IconVolume size={17} color={COLORS.questions} />
          </Pressable>

          {LA_EMAIL.map((e, i) => (
            <View key={e.q} style={styles.tfCard}>
              <Text style={styles.bold}>{i + 1}. {u22.laQs[i]?.q ?? e.q}</Text>
              <View style={styles.row}>
                {[true, false].map((val) => (
                  <Pressable key={String(val)} style={[styles.btn, tf[i] === val && (val === e.ans ? styles.ok : styles.bad)]} onPress={() => { setTf((p) => ({ ...p, [i]: val })); tapHaptic(val === e.ans ? 'success' : 'light'); }}>
                    <Text style={styles.btnTxt}>{val ? u22.trueBtn : u22.falseBtn}</Text>
                  </Pressable>
                ))}
              </View>
              {tf[i] !== undefined && (
                <Text style={{ fontSize: 11.5, color: COLORS.inkSecondary }}>
                  {u22.laQs[i]?.note ?? e.note}
                </Text>
              )}
            </View>
          ))}
          {emailOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u22.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !emailOk && { opacity: 0.45 }]} disabled={!emailOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u22.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.questions, letterSpacing: 0.5 },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.town },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 96, minHeight: 37, paddingHorizontal: 10, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 13, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  emailBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.questionsSoft, borderWidth: 1, borderColor: COLORS.questionsBorder },
  tfCard: { padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 6 },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
