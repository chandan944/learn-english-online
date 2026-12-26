import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SkyPhaseSvg, type SkyPhase } from '../../components/Chapter3Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh02Locale } from '../../i18n/curriculum/ch02.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type TimePart = 'All' | 'Morning' | 'Work' | 'Evening';

const ROUTINES: Array<{ phrase: string; part: Exclude<TimePart, 'All'>; uk?: string; time: string }> = [
  { phrase: 'Wake up', part: 'Morning', time: '6:30 am' },
  { phrase: 'Get up', part: 'Morning', time: '6:45 am' },
  { phrase: 'Take a shower', part: 'Morning', uk: 'Have a shower (UK)', time: '7:00 am' },
  { phrase: 'Brush your teeth', part: 'Morning', time: '7:15 am' },
  { phrase: 'Get dressed', part: 'Morning', time: '7:20 am' },
  { phrase: 'Have breakfast', part: 'Morning', time: '7:30 am' },
  { phrase: 'Go to work', part: 'Work', time: '8:15 am' },
  { phrase: 'Start work', part: 'Work', time: '9:00 am' },
  { phrase: 'Have lunch', part: 'Work', time: '12:30 pm' },
  { phrase: 'Finish work', part: 'Work', time: '5:00 pm' },
  { phrase: 'Go home', part: 'Evening', time: '5:30 pm' },
  { phrase: 'Cook dinner', part: 'Evening', time: '7:00 pm' },
  { phrase: 'Have dinner', part: 'Evening', time: '7:30 pm' },
  { phrase: 'Do the dishes', part: 'Evening', uk: 'Wash the dishes (UK)', time: '8:15 pm' },
  { phrase: 'Walk the dog', part: 'Evening', time: '8:45 pm' },
  { phrase: 'Go to bed', part: 'Evening', time: '10:30 pm' },
];

const SKY_ITEMS: Array<{ phase: SkyPhase; label: string; note: string }> = [
  { phase: 'dawn', label: 'Dawn', note: 'First light' },
  { phase: 'morning', label: 'Morning', note: '6 am – 12 pm' },
  { phase: 'noon', label: 'Noon', note: '12 pm sun high' },
  { phase: 'afternoon', label: 'Afternoon', note: '12 pm – 5 pm' },
  { phase: 'dusk', label: 'Dusk', note: 'Sunset glow' },
  { phase: 'evening', label: 'Evening', note: '6 pm – 9 pm' },
  { phase: 'night', label: 'Night', note: 'Stars & sleep' },
];

const ORDER_ANS = ['Wake up', 'Have breakfast', 'Start work', 'Go to bed'];

export const Unit12Routines: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh02Locale();
  const [stage, setStage] = useState(0);
  const [part, setPart] = useState<TimePart>('All');
  const [active, setActive] = useState(ROUTINES[0]);
  const [order, setOrder] = useState<string[]>([]);

  const visible = part === 'All' ? ROUTINES : ROUTINES.filter((r) => r.part === part);
  const orderOk = order.length === 4 && order.every((w, i) => w === ORDER_ANS[i]);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u12.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u12.s0Title}</Text>
          <View style={styles.skyGrid}>
            {SKY_ITEMS.map((s) => {
              const sky = loc.u12.skyLabels[s.phase];
              return (
                <Pressable key={s.phase} style={styles.skyCard} onPress={() => { tapHaptic('light'); speakText(`${s.label}. ${s.note}.`); }}>
                  <SkyPhaseSvg phase={s.phase} width={96} height={58} />
                  <Text style={styles.bold}>{s.label}</Text>
                  {sky?.native ? (
                    <Text style={[styles.sub, { color: COLORS.inkSecondary, fontWeight: '600', textAlign: 'center', lineHeight: 16 }]}>{sky.native}</Text>
                  ) : null}
                  <Text style={[styles.sub, { textAlign: 'center', lineHeight: 16 }]}>{sky?.note ?? s.note}</Text>
                </Pressable>
              );
            })}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u12.nextRoutines}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <View style={styles.hero}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.u12.parts[active.part]} · {active.time}</Text>
              <Text style={styles.title}>{active.phrase}</Text>
              {loc.u12.routineNative?.[active.phrase] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', lineHeight: 20 }]}>{loc.u12.routineNative[active.phrase]}</Text>
              ) : null}
              {active.uk && <Text style={ui.screenSub}>{loc.u12.ukPrefix} {active.uk}</Text>}
            </View>
            <Pressable onPress={() => speakText(active.phrase)}>
              <IconVolume size={18} color={COLORS.routines} />
            </Pressable>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {(['All', 'Morning', 'Work', 'Evening'] as TimePart[]).map((p) => (
              <Pressable key={p} style={[ui.chip, part === p && ui.chipActive]} onPress={() => setPart(p)}>
                <Text style={[ui.chipText, part === p && ui.chipTextActive]}>{loc.u12.parts[p]}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.grid2}>
            {visible.map((r) => (
              <Pressable
                key={r.phrase}
                style={[styles.rCard, active.phrase === r.phrase && styles.active]}
                onPress={() => { setActive(r); tapHaptic('light'); speakText(r.phrase); }}
              >
                <Text style={styles.bold}>{r.phrase}</Text>
                {loc.u12.routineNative?.[r.phrase] ? (
                  <Text style={[styles.sub, { color: COLORS.inkSecondary, lineHeight: 17, marginTop: 1 }]}>{loc.u12.routineNative[r.phrase]}</Text>
                ) : null}
                <Text style={styles.sub}>{r.time}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u12.nextSeq}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>{loc.u12.s2Title}</Text>
          <View style={styles.slotBox}>
            <Text style={styles.bold}>{order.length > 0 ? order.join('  ->  ') : loc.u12.choose4Hint}</Text>
          </View>
          <View style={styles.grid2}>
            {['Go to bed', 'Start work', 'Wake up', 'Have breakfast'].map((item) => {
              const idx = order.indexOf(item);
              const nativeStep = loc.u12.routineNative?.[item];
              return (
                <Pressable
                  key={item}
                  style={[styles.opt, idx !== -1 && styles.active]}
                  onPress={() => {
                    tapHaptic('light');
                    setOrder((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
                  }}
                >
                  <Text style={styles.bold}>{idx !== -1 ? `${idx + 1}. ` : ''}{item}</Text>
                  {nativeStep ? (
                    <Text style={[styles.sub, { color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 16 }]}>{nativeStep}</Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
          {orderOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u12.timelineOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !orderOk && { opacity: 0.45 }]} disabled={!orderOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u12.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.routines, letterSpacing: 0.6, textTransform: 'uppercase' },
  skyGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  skyCard: { width: '31.4%', alignItems: 'center', gap: 3, padding: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 13, borderRadius: RADIUS.lg, backgroundColor: COLORS.routinesSoft, borderWidth: 1, borderColor: COLORS.routinesBorder },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  rCard: { width: '48.6%', padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  active: { borderColor: COLORS.routines, backgroundColor: COLORS.routinesSoft },
  bold: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 11, color: COLORS.inkTertiary },
  slotBox: { padding: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderStyle: 'dashed', borderColor: COLORS.borderStrong },
  opt: { width: '48.6%', minHeight: 52, paddingVertical: 8, paddingHorizontal: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center', gap: 2 },
});
