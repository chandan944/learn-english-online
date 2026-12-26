import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh02Locale } from '../../i18n/curriculum/ch02.localized';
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
  const loc = useCh02Locale();
  const [stage, setStage] = useState(0);
  const [sortAns, setSortAns] = useState<Record<string, boolean>>({});
  const [pickedWith, setPickedWith] = useState(WORK_WITH[0]);
  const [artPick, setArtPick] = useState<string | null>(null);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u10.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u10.s0Title}</Text>
          {[
            { ex: 'I am a police officer.', note: loc.u10.artNotes[0] },
            { ex: 'He is an engineer.', note: loc.u10.artNotes[1] },
            { ex: 'They are scientists.', note: loc.u10.artNotes[2] },
          ].map((r) => (
            <Pressable key={r.ex} style={styles.card} onPress={() => speakText(r.ex)}>
              <View style={{ flex: 1 }}>
                <Text style={styles.main}>{r.ex}</Text>
                <Text style={ui.screenSub}>{r.note}</Text>
              </View>
              <IconVolume size={16} color={COLORS.routines} />
            </Pressable>
          ))}
          <Text style={styles.subHead}>{loc.u10.quickCheck}</Text>
          <View style={styles.row}>
            {[
              { val: 'a', label: 'a' },
              { val: 'an', label: 'an' },
              { val: 'no article', label: loc.u10.noArticleOpt },
            ].map((o) => (
              <Pressable key={o.val} style={[styles.btn, artPick === o.val && (o.val === 'an' ? styles.ok : styles.bad)]} onPress={() => { setArtPick(o.val); tapHaptic(o.val === 'an' ? 'success' : 'light'); }}>
                <Text style={[styles.main, { textAlign: 'center', fontSize: 13 }]}>{o.label}</Text>
              </Pressable>
            ))}
          </View>
          {artPick === 'an' && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u10.actorCorrect}</Text>
            </View>
          )}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u10.nextInside}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u10.s1Title}</Text>
          {PLACES.map((p) => {
            const ans = sortAns[p.job];
            const right = ans === p.inside;
            return (
              <View key={p.job} style={styles.sortRow}>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.main}>{p.job}</Text>
                  <Text style={ui.screenSub}>{loc.u10.worksWord} {p.prep} {p.place}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 5, flexShrink: 0 }}>
                  <Pressable
                    style={[styles.miniBtn, ans === true && (right ? styles.ok : styles.bad)]}
                    onPress={() => { setSortAns((s) => ({ ...s, [p.job]: true })); tapHaptic(p.inside ? 'success' : 'light'); }}
                  >
                    <Text style={styles.miniTxt}>{loc.u10.insideBtn}</Text>
                  </Pressable>
                  <Pressable
                    style={[styles.miniBtn, ans === false && (right ? styles.ok : styles.bad)]}
                    onPress={() => { setSortAns((s) => ({ ...s, [p.job]: false })); tapHaptic(!p.inside ? 'success' : 'light'); }}
                  >
                    <Text style={styles.miniTxt}>{loc.u10.outsideBtn}</Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u10.nextWorkWith}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <View style={styles.hero}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.heroLine}>{pickedWith.role} works with {pickedWith.with}.</Text>
              {loc.u10.workWithNative?.[pickedWith.with] ? (
                <Text style={[ui.screenSub, { lineHeight: 20, marginTop: 2 }]}>{loc.u10.workWithNative[pickedWith.with]}</Text>
              ) : null}
            </View>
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
                {loc.u10.workWithNative?.[w.with] ? (
                  <Text style={[ui.screenSub, { fontSize: 11.5, lineHeight: 17, textAlign: 'center', marginTop: 2 }]}>{loc.u10.workWithNative[w.with]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u10.completeBtn}</Text>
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
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 68, minHeight: 42, paddingVertical: 8, paddingHorizontal: 6, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.routines, backgroundColor: COLORS.routinesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  sortRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  miniBtn: { paddingHorizontal: 10, paddingVertical: 7, borderRadius: RADIUS.sm, borderWidth: 1, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated },
  miniTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: 15, borderRadius: RADIUS.lg, backgroundColor: COLORS.routinesSoft, borderWidth: 1, borderColor: COLORS.routinesBorder },
  heroLine: { fontSize: 17.5, fontWeight: '700', color: COLORS.ink },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opt: { width: '47.5%', padding: 12, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.canvas, alignItems: 'center' },
});
