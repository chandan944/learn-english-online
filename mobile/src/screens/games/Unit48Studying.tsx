import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SubjectSvg, type SubjectId } from '../../components/Chapter7Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const SUBJECTS: Array<{ id: SubjectId; name: string; uk?: string }> = [
  { id: 'art', name: 'Art' },
  { id: 'drama', name: 'Drama' },
  { id: 'pe', name: 'PE (Phys Ed)' },
  { id: 'english', name: 'English' },
  { id: 'music', name: 'Music' },
  { id: 'math', name: 'Math', uk: 'Maths (UK)' },
  { id: 'science', name: 'Science' },
  { id: 'chemistry', name: 'Chemistry' },
  { id: 'biology', name: 'Biology' },
  { id: 'physics', name: 'Physics' },
  { id: 'geography', name: 'Geography' },
  { id: 'history', name: 'History' },
];

const STUDY_QS = [
  { s: 'No article before subjects:', opts: ['I study geography.', 'I study the geography.'], ans: 'I study geography.' },
  { s: 'You want good grades, so you work ___:', opts: ['hard', 'hardly'], ans: 'hard' },
  { s: 'She wants to ___ her English exam.', opts: ['pass', 'fail'], ans: 'pass' },
  { s: 'He takes notes ___ in science class.', opts: ['carefully', 'careful'], ans: 'carefully' },
];

export const Unit48Studying: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(SUBJECTS[0]);
  const [ans, setAns] = useState<Record<number, string>>({});

  const allOk = STUDY_QS.every((q, i) => ans[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['48.1 Academic Subjects (12)', '48.2 Study Rules (4)'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <SubjectSvg id={active.id} size={68} />
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>ACADEMIC SUBJECT</Text>
              <Text style={styles.big}>{active.name}</Text>
              {active.uk && <Text style={ui.screenSub}>UK: {active.uk}</Text>}
            </View>
            <Pressable onPress={() => speakText(`I study ${active.name} at college.`)}>
              <IconVolume size={18} color={COLORS.foundations} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {SUBJECTS.map((s) => (
              <Pressable key={s.id} style={[styles.tile, active.id === s.id && styles.ok]} onPress={() => { setActive(s); tapHaptic('light'); speakText(s.name); }}>
                <SubjectSvg id={s.id} size={44} />
                <Text style={styles.tileLbl} numberOfLines={1}>{s.name}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Final Level 1 Study Check</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Adverbs & Articles in Studying</Text>
          {STUDY_QS.map((q, i) => (
            <View key={q.s} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {q.s}</Text>
              {q.opts.map((opt) => (
                <Pressable key={opt} style={[styles.opt, ans[i] === opt && (opt === q.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}>
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Level 1 (All 48 Units) finished! Unlock Level 2 & Vocabulary Atlas.</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Finish Unit 48 & Graduate Level 1</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.6 },
  big: { fontSize: 17.5, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 13.2, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '23%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
