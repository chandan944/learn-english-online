import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh03Locale } from '../../i18n/curriculum/ch03.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const SHORT_FORMS = [
  { full: 'I am not a teacher.', s1: "I'm not a teacher.", note: "You cannot say \"I amn't\"." },
  { full: 'You are not a doctor.', s1: "You're not", s2: "You aren't" },
  { full: 'He is not a farmer.', s1: "He's not", s2: "He isn't" },
  { full: 'We are not waiters.', s1: "We're not", s2: "We aren't" },
  { full: 'They are not British.', s1: "They're not", s2: "They aren't" },
];

const ERROR_FIX = [
  { bad: "Louis aren't Hayley's uncle.", opts: ["isn't", "aren't"], ans: "isn't" },
  { bad: "You isn't 35 years old.", opts: ["isn't", "aren't"], ans: "aren't" },
  { bad: "I aren't Australian.", opts: ["aren't", "am not"], ans: 'am not' },
  { bad: "Tom and Angela isn't builders.", opts: ["isn't", "aren't"], ans: "aren't" },
];

export const Unit15NegativesToBe: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh03Locale();
  const [stage, setStage] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});
  const allOk = ERROR_FIX.every((q, i) => ans[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u15.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u15.s0Title}</Text>
          {SHORT_FORMS.map((item) => (
            <Pressable
              key={item.full}
              style={styles.card}
              onPress={() => { tapHaptic('light'); speakText(`${item.full} ${item.s1}`); }}
            >
              <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                <Text style={styles.full}>{item.full}</Text>
                <Text style={styles.short}>
                  {item.s1}{item.s2 ? `  /  ${item.s2}` : ''}
                </Text>
                {loc.u15.shortFormsNative?.[item.full] ? (
                  <Text style={[ui.screenSub, { lineHeight: 19 }]}>{loc.u15.shortFormsNative[item.full]}</Text>
                ) : null}
                {item.note && <Text style={[styles.note, { lineHeight: 16 }]}>{loc.u15.shortFormNote}</Text>}
              </View>
              <IconVolume size={16} color={COLORS.questions} />
            </Pressable>
          ))}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u15.nextFix}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u15.s1Title}</Text>
          {ERROR_FIX.map((q, idx) => (
            <View key={q.bad} style={{ gap: 6 }}>
              <Text style={styles.full}>{idx + 1}. {q.bad}</Text>
              <View style={styles.row}>
                {q.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, ans[idx] === opt && (opt === q.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setAns((p) => ({ ...p, [idx]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.full}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u15.allOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u15.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  card: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  full: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  short: { fontSize: 13, fontWeight: '700', color: COLORS.questions },
  note: { fontSize: 11, color: COLORS.inkTertiary, fontStyle: 'italic' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingVertical: 8, paddingHorizontal: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
