import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh03Locale } from '../../i18n/curriculum/ch03.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const GAPS = [
  { s: 'I ___ read papers on Saturday.', ans: "don't" },
  { s: 'The dog ___ eat fish.', ans: "doesn't" },
  { s: 'They ___ go to the theater often.', ans: "don't" },
  { s: 'Theo ___ cycle to work.', ans: "doesn't" },
  { s: 'Claire ___ watch TV in the evening.', ans: "doesn't" },
  { s: 'We ___ play football at home.', ans: "don't" },
];

const WORKERS = [
  { name: 'Maria', role: 'City office worker', clue: 'Cycles to work Mon–Fri. Goes to the gym.' },
  { name: 'Kim', role: 'Countryside gardener', clue: 'Works outside. Drives to work. Swims in lakes.' },
  { name: 'Selma', role: 'Chef in New York', clue: 'Starts at 2pm, skips lunch, eats dinner at 6pm.' },
];

export const Unit16MoreNegatives: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh03Locale();
  const [stage, setStage] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});
  const [readAns, setReadAns] = useState<string | null>(null);

  const allOk = GAPS.every((g, i) => ans[i] === g.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u16.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u16.s0Title}</Text>
          {[
            { top: 'I / You / We / They', mid: "do not  ->  don't", ex: 'I do not work outside. / I don\'t work outside.' },
            { top: 'He / She / It', mid: "does not  ->  doesn't", ex: "He doesn't work outside." },
          ].map((r, idx) => (
            <Pressable key={r.top} style={styles.ruleCard} onPress={() => { tapHaptic('light'); speakText(r.ex); }}>
              <Text style={styles.eyebrow}>{r.top}</Text>
              <Text style={styles.big}>{r.mid}</Text>
              <Text style={ui.screenSub}>{r.ex}</Text>
              <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 18 }]}>{loc.u16.ruleNotes[idx]}</Text>
              {loc.u16.ruleNative?.[idx] ? (
                <Text style={[ui.screenSub, { fontSize: 12, fontWeight: '600', lineHeight: 18 }]}>{loc.u16.ruleNative[idx]}</Text>
              ) : null}
            </Pressable>
          ))}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u16.nextGaps}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u16.s1Title}</Text>
          {GAPS.map((g, i) => (
            <View key={g.s} style={{ gap: 5 }}>
              <Text style={styles.txt}>{i + 1}. {g.s}</Text>
              <View style={styles.row}>
                {["don't", "doesn't"].map((o) => (
                  <Pressable
                    key={o}
                    style={[styles.btn, ans[i] === o && (o === g.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setAns((p) => ({ ...p, [i]: o })); tapHaptic(o === g.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.txt}>{o}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u16.all6Ok}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u16.nextRead}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u16.s2Title}</Text>
          {WORKERS.map((w) => {
            const wLoc = loc.u16.workers[w.name as keyof typeof loc.u16.workers];
            return (
              <Pressable key={w.name} style={styles.ruleCard} onPress={() => speakText(`${w.name}. ${w.clue}`)}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.txt, { flex: 1, minWidth: 0 }]}>{w.name} — {wLoc?.role ?? w.role}</Text>
                  <IconVolume size={15} color={COLORS.questions} />
                </View>
                <Text style={ui.screenSub}>{w.clue}</Text>
                {wLoc?.clueNote ? (
                  <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 18 }]}>{wLoc.clueNote}</Text>
                ) : null}
              </Pressable>
            );
          })}
          <Text style={styles.txt}>{loc.u16.readQ}</Text>
          <View style={styles.row}>
            {WORKERS.map((w) => (
              <Pressable key={w.name} style={[styles.btn, readAns === w.name && (w.name === 'Selma' ? styles.ok : styles.bad)]} onPress={() => { setReadAns(w.name); tapHaptic(w.name === 'Selma' ? 'success' : 'light'); }}>
                <Text style={styles.txt}>{w.name}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={[ui.btnPrimary, readAns !== 'Selma' && { opacity: 0.45 }]} disabled={readAns !== 'Selma'} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u16.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.questions, letterSpacing: 0.6 },
  ruleCard: { padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 3 },
  big: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  txt: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingVertical: 8, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
