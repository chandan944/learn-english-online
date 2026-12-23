import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const PLACES = [
  { job: 'Doctor', place: 'a hospital', prep: 'in', inside: true },
  { job: 'Chef', place: 'a restaurant', prep: 'in', inside: true },
  { job: 'Scientist', place: 'a laboratory', prep: 'in', inside: true },
  { job: 'Farmer', place: 'a farm', prep: 'on', inside: false },
  { job: 'Builder', place: 'construction sites', prep: 'on', inside: false },
  { job: 'Gardener', place: 'gardens', prep: 'in', inside: false },
];

const WORK_WITH = [
  { role: 'A vet', with: 'animals' },
  { role: 'A teacher', with: 'children' },
  { role: 'A nurse', with: 'patients' },
  { role: 'A gardener', with: 'plants' },
  { role: 'A chef', with: 'food' },
  { role: 'A judge', with: 'people' },
];

export const Unit10Workplaces: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [sortAns, setSortAns] = useState<Record<string, boolean>>({});
  const [pickedWith, setPickedWith] = useState(WORK_WITH[0]);
  const [artPick, setArtPick] = useState<string | null>(null);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['10.1 a / an', '10.2 Inside/Out', '10.3 work with'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Using “a”, “an”, or no article</Text>
          {[
            { ex: 'I am a police officer.', note: 'Use "a" before a consonant sound.' },
            { ex: 'He is an engineer.', note: 'Use "an" before a vowel sound (a, e, i, o, u).' },
            { ex: 'They are scientists.', note: 'Drop "a / an" for plurals.' },
          ].map((r) => (
            <Pressable key={r.ex} style={styles.card} onPress={() => speakText(r.ex)}>
              <View style={{ flex: 1 }}>
                <Text style={styles.main}>{r.ex}</Text>
                <Text style={ui.screenSub}>{r.note}</Text>
              </View>
              <IconVolume size={16} color={COLORS.routines} />
            </Pressable>
          ))}
          <Text style={styles.subHead}>Quick check: I am ___ actor.</Text>
          <View style={styles.row}>
            {['a', 'an', 'no article'].map((o) => (
              <Pressable key={o} style={[styles.btn, artPick === o && (o === 'an' ? styles.ok : styles.bad)]} onPress={() => { setArtPick(o); tapHaptic(o === 'an' ? 'success' : 'light'); }}>
                <Text style={styles.main}>{o}</Text>
              </Pressable>
            ))}
          </View>
          {artPick === 'an' && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Correct — "actor" starts with a vowel sound.</Text>
            </View>
          )}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Inside vs Outside</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Inside (“in”) or Outside (“on”)?</Text>
          {PLACES.map((p) => {
            const ans = sortAns[p.job];
            const right = ans === p.inside;
            return (
              <View key={p.job} style={styles.sortRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.main}>{p.job}</Text>
                  <Text style={ui.screenSub}>Works {p.prep} {p.place}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 5 }}>
                  <Pressable
                    style={[styles.miniBtn, ans === true && (right ? styles.ok : styles.bad)]}
                    onPress={() => { setSortAns((s) => ({ ...s, [p.job]: true })); tapHaptic(p.inside ? 'success' : 'light'); }}
                  >
                    <Text style={styles.miniTxt}>Inside</Text>
                  </Pressable>
                  <Pressable
                    style={[styles.miniBtn, ans === false && (right ? styles.ok : styles.bad)]}
                    onPress={() => { setSortAns((s) => ({ ...s, [p.job]: false })); tapHaptic(!p.inside ? 'success' : 'light'); }}
                  >
                    <Text style={styles.miniTxt}>Outside</Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>Next: “work with...”</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <View style={styles.hero}>
            <Text style={styles.heroLine}>{pickedWith.role} works with {pickedWith.with}.</Text>
            <Pressable onPress={() => speakText(`${pickedWith.role} works with ${pickedWith.with}.`)}>
              <IconVolume size={18} color={COLORS.routines} />
            </Pressable>
          </View>
          <View style={styles.grid2}>
            {WORK_WITH.map((w) => (
              <Pressable
                key={w.with}
                style={[styles.opt, pickedWith.with === w.with && styles.ok]}
                onPress={() => {
                  setPickedWith(w);
                  tapHaptic('light');
                  speakText(`${w.role} works with ${w.with}.`);
                }}
              >
                <Text style={styles.main}>{w.with}</Text>
                <Text style={ui.screenSub}>{w.role}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete Unit 10</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  subHead: { fontSize: 13.5, fontWeight: '700', color: COLORS.inkSecondary, marginTop: 4 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  main: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', gap: 7 },
  btn: { flex: 1, height: 42, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.routines, backgroundColor: COLORS.routinesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  sortRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  miniBtn: { paddingHorizontal: 10, paddingVertical: 7, borderRadius: RADIUS.sm, borderWidth: 1, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated },
  miniTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderRadius: RADIUS.lg, backgroundColor: COLORS.routinesSoft, borderWidth: 1, borderColor: COLORS.routinesBorder },
  heroLine: { fontSize: 17.5, fontWeight: '700', color: COLORS.ink, flex: 1 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opt: { width: '48.6%', padding: 12, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.canvas, alignItems: 'center' },
});
