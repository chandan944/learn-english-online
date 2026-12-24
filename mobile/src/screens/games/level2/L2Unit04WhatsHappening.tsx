import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const GADGETS: Array<{ icon: WordIconRef; name: string; action: string }> = [
  { icon: 'obj:tablet', name: 'Tablet', action: 'Jack is holding his tablet.' },
  { icon: 'obj:laptop', name: 'Laptop', action: 'Rochelle is carrying her laptop.' },
  { icon: 'obj:phone', name: 'Smartphone', action: 'I am using my smartphone.' },
  { icon: 'obj:earphones', name: 'Headphones', action: 'You are listening to headphones.' },
  { icon: 'hobby:gaming', name: 'Games console', action: 'Orla is using a games console.' },
  { icon: 'obj:book', name: 'E-reader', action: 'Jack is reading on an e-reader.' },
];

const FLIP_QS = [
  { icon: 'cloth:coat' as WordIconRef, bad: 'What wearing is Alvita?', good: 'What is Alvita wearing?', alt: 'What does Alvita wearing?' },
  { icon: 'town:train' as WordIconRef, bad: 'Where Emir is going?', good: 'Where is Emir going?', alt: 'Where going is Emir?' },
  { icon: 'obj:laptop' as WordIconRef, bad: 'Using what is Jack?', good: 'What is Jack using?', alt: 'What does Jack using?' },
  { icon: 'cloth:purse' as WordIconRef, bad: 'Is what carrying Marge?', good: 'What is Marge carrying?', alt: 'What Marge is carrying?' },
];

export const L2Unit04WhatsHappening: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(GADGETS[0]);
  const [ans, setAns] = useState<Record<number, string>>({});

  const allOk = FLIP_QS.every((q, i) => ans[i] === q.good);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['L2.4 Gadgets & Actions (6)', 'Question Flipper (4)'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <IllustratedWordSvg icon={active.icon} size={68} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.eyebrow}>WHAT IS HAPPENING NOW?</Text>
              <Text style={styles.big}>{active.name}</Text>
              <Text style={ui.screenSub}>{active.action}</Text>
            </View>
            <Pressable onPress={() => speakText(active.action)}>
              <IconVolume size={18} color={COLORS.hobbies} />
            </Pressable>
          </View>
          <View style={styles.grid3}>
            {GADGETS.map((g) => (
              <Pressable key={g.name} style={[styles.tile, active.name === g.name && styles.ok]} onPress={() => { setActive(g); tapHaptic('light'); speakText(g.action); }}>
                <IllustratedWordSvg icon={g.icon} size={46} />
                <Text style={styles.tileLbl}>{g.name}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Fix Continuous Questions</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <View style={styles.ruleBox}>
            <Text style={styles.bold}>[Wh- Word] + [am / is / are] + [Subject] + [verb-ing]?</Text>
          </View>
          {FLIP_QS.map((q, i) => (
            <View key={q.good} style={styles.vCard}>
              <IllustratedWordSvg icon={q.icon} size={46} />
              <View style={{ flex: 1, gap: 5 }}>
                <Text style={styles.eyebrow}>FIX: “{q.bad}”</Text>
                {[q.good, q.alt].map((opt) => (
                  <Pressable key={opt} style={[styles.opt, ans[i] === opt && (opt === q.good ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.good ? 'success' : 'light'); }}>
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Present continuous questions mastered!</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete L2 Unit 04</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.5 },
  big: { fontSize: 17.5, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  grid3: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { width: '31.5%', alignItems: 'center', gap: 5, paddingVertical: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 10.5, fontWeight: '600', color: COLORS.ink },
  ruleBox: { padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  opt: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: RADIUS.sm, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
