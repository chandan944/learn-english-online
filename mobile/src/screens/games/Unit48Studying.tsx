import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SubjectSvg, type SubjectId } from '../../components/Chapter7Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh07Locale } from '../../i18n/curriculum/ch07.localized';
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
  const loc = useCh07Locale();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(SUBJECTS[0]);
  const [ans, setAns] = useState<Record<number, string>>({});

  const allOk = STUDY_QS.every((q, i) => ans[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u48.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <SubjectSvg id={active.id} size={68} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.u48.heroTag}</Text>
              <Text style={styles.big}>{active.name}</Text>
              {loc.u48.subjectsNative?.[active.id] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.foundations, lineHeight: 19 }]}>
                  {loc.u48.subjectsNative[active.id]}
                </Text>
              ) : null}
              {active.uk && <Text style={ui.screenSub}>{loc.u48.ukPrefix} {active.uk}</Text>}
            </View>
            <Pressable onPress={() => speakText(`I study ${active.name} at college.`)}>
              <IconVolume size={18} color={COLORS.foundations} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {SUBJECTS.map((s) => (
              <Pressable key={s.id} style={[styles.tile, active.id === s.id && styles.ok]} onPress={() => { setActive(s); tapHaptic('light'); speakText(s.name); }}>
                <SubjectSvg id={s.id} size={44} />
                <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{s.name}</Text>
                {loc.u48.subjectsNative?.[s.id] ? (
                  <Text style={[styles.tileLbl, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, lineHeight: 13 }]} numberOfLines={2}>
                    {loc.u48.subjectsNative[s.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u48.nextFinal}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u48.s1Title}</Text>
          {STUDY_QS.map((q, i) => (
            <View key={q.s} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {loc.u48.studyQPrompts[i] ?? q.s}</Text>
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
              <Text style={ui.feedbackTextOk}>{loc.u48.allOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u48.completeBtn}</Text>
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
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
