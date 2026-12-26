import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { TransportSvg, type TransportId } from '../../../components/Level2BodyWeatherSvg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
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
  const { u08 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(VEHICLES[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<TransportId | null>(null);
  const [score, setScore] = useState(0);

  const q = QUIZ[qIdx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u08.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <TransportSvg id={active.id} size={70} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u08.eyebrow}</Text>
              <Text style={styles.big}>{active.name}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.nativeSub}>{u08.vehicles[active.id]}</Text>
              ) : null}
              {active.uk && <Text style={ui.screenSub}>{u08.ukPrefix} {active.uk}</Text>}
              <Text style={ui.screenSub}>
                {u08.byNoteFmt(sourceLang !== 'en' && showNativeHints ? u08.vehicles[active.id] : active.name.toLowerCase())}
              </Text>
            </View>
            <Pressable onPress={() => speakText(`I go to work by ${active.name}`)}>
              <IconVolume size={18} color={COLORS.home} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {VEHICLES.map((v) => (
              <Pressable key={v.id} style={[styles.tile, active.id === v.id && styles.ok]} onPress={() => { setActive(v); tapHaptic('light'); speakText(v.name); }}>
                <TransportSvg id={v.id} size={46} />
                <Text style={styles.tileLbl} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.75}>{v.name}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.tileNative} numberOfLines={2}>{u08.vehicles[v.id]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u08.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.eyebrow}>{u08.roundFmt(qIdx + 1, QUIZ.length, score)}</Text>
          <Text style={styles.big}>
            {u08.tapPromptFmt(
              q.label,
              sourceLang !== 'en' && showNativeHints ? u08.vehicles[q.target] : undefined
            )}
          </Text>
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
              <Text style={ui.feedbackTextOk}>{u08.done}</Text>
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
  nativeSub: { fontSize: 13.5, fontWeight: '700', color: COLORS.home },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { width: '100%', fontSize: 9.8, lineHeight: 13.5, fontWeight: '600', color: COLORS.ink, textAlign: 'center' },
  tileNative: { width: '100%', fontSize: 9, lineHeight: 13, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center' },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  qTile: { width: '47.5%', alignItems: 'center', paddingVertical: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
