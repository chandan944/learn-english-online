import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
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
  const [stage, setStage] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});
  const [readAns, setReadAns] = useState<string | null>(null);

  const allOk = GAPS.every((g, i) => ans[i] === g.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['16.1 don\'t / doesn\'t', '16.2 Gap-Fill (6)', '16.3 Reading Check'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Present simple negatives</Text>
          {[
            { top: 'I / You / We / They', mid: "do not  ->  don't", ex: 'I do not work outside. / I don\'t work outside.' },
            { top: 'He / She / It', mid: "does not  ->  doesn't", ex: "He doesn't work outside. (Main verb drops -s!)" },
          ].map((r) => (
            <Pressable key={r.top} style={styles.ruleCard} onPress={() => { tapHaptic('light'); speakText(r.ex); }}>
              <Text style={styles.eyebrow}>{r.top}</Text>
              <Text style={styles.big}>{r.mid}</Text>
              <Text style={ui.screenSub}>{r.ex}</Text>
            </Pressable>
          ))}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: 6-Item Gap-Fill</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Pick “don't” or “doesn't”</Text>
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
              <Text style={ui.feedbackTextOk}>All 6 negatives correct!</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>Next: Workers Reading Check</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Workers Around the World</Text>
          {WORKERS.map((w) => (
            <Pressable key={w.name} style={styles.ruleCard} onPress={() => speakText(`${w.name}. ${w.clue}`)}>
              <View style={styles.rowBetween}>
                <Text style={styles.txt}>{w.name} — {w.role}</Text>
                <IconVolume size={15} color={COLORS.questions} />
              </View>
              <Text style={ui.screenSub}>{w.clue}</Text>
            </Pressable>
          ))}
          <Text style={styles.txt}>Who doesn't eat lunch?</Text>
          <View style={styles.row}>
            {WORKERS.map((w) => (
              <Pressable key={w.name} style={[styles.btn, readAns === w.name && (w.name === 'Selma' ? styles.ok : styles.bad)]} onPress={() => { setReadAns(w.name); tapHaptic(w.name === 'Selma' ? 'success' : 'light'); }}>
                <Text style={styles.txt}>{w.name}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={[ui.btnPrimary, readAns !== 'Selma' && { opacity: 0.45 }]} disabled={readAns !== 'Selma'} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete Unit 16</Text>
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
  row: { flexDirection: 'row', gap: 7 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  btn: { flex: 1, height: 42, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
