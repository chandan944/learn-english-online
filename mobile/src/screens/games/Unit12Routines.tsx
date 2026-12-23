import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SkyPhaseSvg, type SkyPhase } from '../../components/Chapter3Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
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
  const [stage, setStage] = useState(0);
  const [part, setPart] = useState<TimePart>('All');
  const [active, setActive] = useState(ROUTINES[0]);
  const [order, setOrder] = useState<string[]>([]);

  const visible = part === 'All' ? ROUTINES : ROUTINES.filter((r) => r.part === part);
  const orderOk = order.length === 4 && order.every((w, i) => w === ORDER_ANS[i]);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['12.1 Sky Phases (7)', '12.2 Routines (16)', '12.3 Sequence'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Times of the day (Sky gradients)</Text>
          <View style={styles.skyGrid}>
            {SKY_ITEMS.map((s) => (
              <Pressable key={s.phase} style={styles.skyCard} onPress={() => { tapHaptic('light'); speakText(`${s.label}. ${s.note}.`); }}>
                <SkyPhaseSvg phase={s.phase} width={96} height={58} />
                <Text style={styles.bold}>{s.label}</Text>
                <Text style={styles.sub}>{s.note}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: 16 Daily Routines</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <View style={styles.hero}>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>{active.part} · {active.time}</Text>
              <Text style={styles.title}>{active.phrase}</Text>
              {active.uk && <Text style={ui.screenSub}>UK: {active.uk}</Text>}
            </View>
            <Pressable onPress={() => speakText(active.phrase)}>
              <IconVolume size={18} color={COLORS.routines} />
            </Pressable>
          </View>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {(['All', 'Morning', 'Work', 'Evening'] as TimePart[]).map((p) => (
              <Pressable key={p} style={[ui.chip, part === p && ui.chipActive]} onPress={() => setPart(p)}>
                <Text style={[ui.chipText, part === p && ui.chipTextActive]}>{p}</Text>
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
                <Text style={styles.sub}>{r.time}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>Next: Order a Day</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>Tap in order from morning to night</Text>
          <View style={styles.slotBox}>
            <Text style={styles.bold}>{order.length > 0 ? order.join('  ->  ') : 'Choose 4 steps below...'}</Text>
          </View>
          <View style={styles.grid2}>
            {['Go to bed', 'Start work', 'Wake up', 'Have breakfast'].map((item) => {
              const idx = order.indexOf(item);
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
                </Pressable>
              );
            })}
          </View>
          {orderOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Clean daily timeline!</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !orderOk && { opacity: 0.45 }]} disabled={!orderOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete Unit 12</Text>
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
  opt: { width: '48.6%', height: 48, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
});
