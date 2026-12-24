import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AbilitySvg, type AbilityId } from '../../../components/Chapter7Visuals';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { speakText, tapHaptic } from '../../../core/adapters';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const COULD_QS: Array<{ id: AbilityId; q: string; opts: string[]; ans: string }> = [
  { id: 'climb', q: "I can't climb trees now, but I ___ when I was young.", opts: ['can', 'could'], ans: 'could' },
  { id: 'ski', q: 'Past ability negative: "Last year she ___ run far."', opts: ["couldn't", "didn't could"], ans: "couldn't" },
  { id: 'paint', q: 'Rewrite in past: "She can paint a picture."', opts: ['She could paint.', 'She coulded paint.'], ans: 'She could paint.' },
  { id: 'ride', q: 'When Imelda was seven, she ___ a horse.', opts: ['could ride', 'could rode'], ans: 'could ride' },
];

export const L2Unit24PastCould: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [age, setAge] = useState<'younger' | 'now'>('younger');
  const [ans, setAns] = useState<Record<number, string>>({});

  const line =
    age === 'younger'
      ? 'When I was younger, I could climb tall trees!'
      : "Now I can't climb trees, but I can drive a car.";

  const allOk = COULD_QS.every((c, i) => ans[i] === c.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <Text style={styles.title}>Past Abilities with “could / couldn't”</Text>
      <View style={styles.demoBox}>
        <AbilitySvg id={age === 'younger' ? 'climb' : 'drive'} size={62} />
        <Text style={styles.big}>{line}</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pressable style={[ui.chip, age === 'younger' && ui.chipActive]} onPress={() => { setAge('younger'); speakText(line); }}>
            <Text style={[ui.chipText, age === 'younger' && ui.chipTextActive]}>When I was younger (could)</Text>
          </Pressable>
          <Pressable style={[ui.chip, age === 'now' && ui.chipActive]} onPress={() => { setAge('now'); speakText(line); }}>
            <Text style={[ui.chipText, age === 'now' && ui.chipTextActive]}>Now (can't)</Text>
          </Pressable>
        </View>
      </View>

      {COULD_QS.map((c, i) => (
        <View key={c.q} style={styles.vCard}>
          <AbilitySvg id={c.id} size={44} />
          <View style={{ flex: 1, gap: 5 }}>
            <Text style={styles.bold}>{c.q}</Text>
            <View style={styles.row}>
              {c.opts.map((opt) => (
                <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === c.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === c.ans ? 'success' : 'light'); }}>
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      ))}
      {allOk && (
        <View style={ui.feedbackOk}>
          <IconCheck size={14} color={COLORS.foundations} />
          <Text style={ui.feedbackTextOk}>Past "could / couldn't" mastered!</Text>
        </View>
      )}
      <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
        <Text style={ui.btnPrimaryText}>Complete L2 Unit 24</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  big: { fontSize: 16, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  demoBox: { alignItems: 'center', gap: 9, padding: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.abilitiesSoft, borderWidth: 1, borderColor: COLORS.abilitiesBorder },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', gap: 7 },
  btn: { flex: 1, height: 36, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
