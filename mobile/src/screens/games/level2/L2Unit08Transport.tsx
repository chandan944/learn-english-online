import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { TransportSvg, type TransportId } from '../../../components/Level2BodyWeatherSvg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const VEHICLES: Array<{ id: TransportId; name: string; uk?: string }> = [
  { id: 'car', name: 'Car' },
  { id: 'taxi', name: 'Taxi' },
  { id: 'bus', name: 'Bus' },
  { id: 'train', name: 'Train' },
  { id: 'subway', name: 'Subway', uk: 'Underground (UK)' },
  { id: 'bicycle', name: 'Bicycle' },
  { id: 'motorbike', name: 'Motorcycle', uk: 'Motorbike (UK)' },
  { id: 'airplane', name: 'Airplane', uk: 'Aeroplane (UK)' },
  { id: 'helicopter', name: 'Helicopter' },
  { id: 'ferry', name: 'Ferry / Boat' },
  { id: 'truck', name: 'Truck', uk: 'Lorry (UK)' },
  { id: 'ambulance', name: 'Ambulance' },
];

const QUIZ: Array<{ target: TransportId; label: string; opts: TransportId[] }> = [
  { target: 'helicopter', label: 'Helicopter', opts: ['airplane', 'helicopter', 'ferry', 'train'] },
  { target: 'subway', label: 'Subway (Underground)', opts: ['bus', 'taxi', 'subway', 'car'] },
  { target: 'truck', label: 'Truck (Lorry)', opts: ['truck', 'ambulance', 'motorbike', 'bicycle'] },
  { target: 'ferry', label: 'Ferry / Boat', opts: ['train', 'car', 'ferry', 'helicopter'] },
];

export const L2Unit08Transport: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(VEHICLES[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<TransportId | null>(null);
  const [score, setScore] = useState(0);

  const q = QUIZ[qIdx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['L2.8 Vehicles (12)', 'Match Quiz (4)'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <TransportSvg id={active.id} size={70} />
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>BY TRANSPORT · ON FOOT</Text>
              <Text style={styles.big}>{active.name}</Text>
              {active.uk && <Text style={ui.screenSub}>UK: {active.uk}</Text>}
              <Text style={ui.screenSub}>Go by {active.name.toLowerCase()} (car parts: trunk/boot, hood/bonnet)</Text>
            </View>
            <Pressable onPress={() => speakText(`I go to work by ${active.name}`)}>
              <IconVolume size={18} color={COLORS.home} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {VEHICLES.map((v) => (
              <Pressable key={v.id} style={[styles.tile, active.id === v.id && styles.ok]} onPress={() => { setActive(v); tapHaptic('light'); speakText(v.name); }}>
                <TransportSvg id={v.id} size={46} />
                <Text style={styles.tileLbl} numberOfLines={1}>{v.name}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Transport Match</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.eyebrow}>ROUND {qIdx + 1}/{QUIZ.length} · SCORE {score}</Text>
          <Text style={styles.big}>Tap the “{q.label}”</Text>
          <View style={styles.grid2}>
            {q.opts.map((id) => {
              const ok = picked === id && id === q.target;
              const bad = picked === id && id !== q.target;
              return (
                <Pressable
                  key={id}
                  style={[styles.qTile, ok && styles.ok, bad && styles.bad]}
                  onPress={() => {
                    if (picked) return;
                    setPicked(id);
                    const right = id === q.target;
                    tapHaptic(right ? 'success' : 'light');
                    if (right) setScore((s) => s + 1);
                    setTimeout(() => {
                      setPicked(null);
                      if (qIdx + 1 < QUIZ.length) setQIdx((i) => i + 1);
                      else onFinish();
                    }, 750);
                  }}
                >
                  <TransportSvg id={id} size={62} />
                </Pressable>
              );
            })}
          </View>
          {score >= 2 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>All 12 transport words unlocked!</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.home, letterSpacing: 0.6 },
  big: { fontSize: 17.5, fontWeight: '800', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '23%', alignItems: 'center', gap: 4, paddingVertical: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  qTile: { width: '48%', alignItems: 'center', paddingVertical: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
