import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh04Locale } from '../../i18n/curriculum/ch04.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const CHOSEN_GAPS = [
  { s: '___ new teacher is called Miss Jones.', opts: ['A', 'The'], ans: 'The' },
  { s: 'Is there ___ swimming pool near your office?', opts: ['a', 'an'], ans: 'a' },
  { s: 'Janie is ___ artist at the gallery.', opts: ['a', 'an'], ans: 'an' },
  { s: 'Are there ___ hotels on Elm Road?', opts: ['some', 'any'], ans: 'any' },
  { s: 'There are ___ cakes on the table.', opts: ['a', 'some'], ans: 'some' },
];

const SHORT_QA = [
  { q: 'Is there a bank near here?', opts: ['Yes, there is.', 'Yes, there are.'], ans: 'Yes, there is.' },
  { q: 'Are there any theaters in Littleton?', opts: ["No, there isn't.", "No, there aren't."], ans: "No, there aren't." },
];

export const Unit22Articles: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh04Locale();
  const [stage, setStage] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});
  const [qa, setQa] = useState<Record<number, string>>({});

  const gapsOk = CHOSEN_GAPS.every((g, i) => ans[i] === g.ans);
  const qaOk = SHORT_QA.every((q, i) => qa[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u22.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u22.s0Title}</Text>
          {[
            { tag: 'GENERAL (A / AN)', ex: 'I work in a library.', note: 'Any library — not one specific building.' },
            { tag: 'SPECIFIC (THE)', ex: 'I work in the library on Main Street.', note: 'Both speakers know which exact library.' },
            { tag: 'PLURAL STATEMENT (SOME)', ex: 'There are some hotels in the town.', note: 'Use "some" for plural positive statements.' },
            { tag: 'QUESTION / NEGATIVE (ANY)', ex: 'Are there any hotels in the town?', note: 'Switch "some" to "any" in questions & negatives.' },
          ].map((r, idx) => {
            const ruleLoc = loc.u22.rules[idx];
            return (
              <Pressable key={r.tag} style={styles.card} onPress={() => { tapHaptic('light'); speakText(r.ex); }}>
                <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                  <Text style={styles.eyebrow}>{ruleLoc.tag}</Text>
                  <Text style={styles.bold}>{r.ex}</Text>
                  {ruleLoc.exNative ? (
                    <Text style={[ui.screenSub, { fontWeight: '600', lineHeight: 19 }]}>{ruleLoc.exNative}</Text>
                  ) : null}
                  <Text style={ui.screenSub}>{ruleLoc.note}</Text>
                </View>
                <IconVolume size={16} color={COLORS.town} />
              </Pressable>
            );
          })}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u22.nextDrill}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u22.s1Title}</Text>
          {CHOSEN_GAPS.map((g, i) => (
            <View key={g.s} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {g.s}</Text>
              <View style={styles.row}>
                {g.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, ans[i] === opt && (opt === g.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === g.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {gapsOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u22.gapsOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !gapsOk && { opacity: 0.45 }]} disabled={!gapsOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u22.nextShort}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u22.s2Title}</Text>
          {SHORT_QA.map((item, i) => (
            <View key={item.q} style={{ gap: 6 }}>
              <Text style={styles.bold}>{item.q}</Text>
              <View style={styles.row}>
                {item.opts.map((o) => (
                  <Pressable
                    key={o}
                    style={[styles.btn, qa[i] === o && (o === item.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setQa((p) => ({ ...p, [i]: o })); tapHaptic(o === item.ans ? 'success' : 'light'); speakText(o); }}
                  >
                    <Text style={[styles.bold, { fontSize: 12.5, textAlign: 'center' }]}>{o}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !qaOk && { opacity: 0.45 }]} disabled={!qaOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u22.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.town, letterSpacing: 0.6 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  bold: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingVertical: 8, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
