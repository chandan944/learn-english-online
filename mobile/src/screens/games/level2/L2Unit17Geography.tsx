import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { GeoFeatureSvg, type GeoId } from '../../../components/Level2Wave2Svg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const FEATURES: Array<{ id: GeoId; name: string; fact: string }> = [
  { id: 'island', name: 'Island', fact: 'Land completely surrounded by sea.' },
  { id: 'cliff', name: 'Cliff', fact: 'High vertical rock beside the coast.' },
  { id: 'cave', name: 'Cave', fact: 'Large hollow opening inside rock.' },
  { id: 'waterfall', name: 'Waterfall', fact: 'River dropping over a steep cliff.' },
  { id: 'valley', name: 'Valley', fact: 'Low green area between hills or peaks.' },
  { id: 'canyon', name: 'Canyon', fact: 'Deep narrow gorge carved by a river.' },
  { id: 'desert', name: 'Desert', fact: 'Dry region covered in sand dunes.' },
  { id: 'oasis', name: 'Oasis', fact: 'Fresh water and palm trees in a desert.' },
  { id: 'volcano', name: 'Volcano', fact: 'Mountain that erupts hot lava.' },
  { id: 'glacier', name: 'Glacier', fact: 'Slow-moving river of ancient ice.' },
  { id: 'iceberg', name: 'Iceberg', fact: 'Floating mountain of ice in polar seas.' },
  { id: 'rainforest', name: 'Rainforest', fact: 'Dense warm forest with heavy rain.' },
];

const QUIZ: Array<{ target: GeoId; label: string; opts: GeoId[] }> = [
  { target: 'waterfall', label: 'Waterfall', opts: ['cliff', 'waterfall', 'canyon', 'valley'] },
  { target: 'volcano', label: 'Volcano', opts: ['desert', 'island', 'volcano', 'cave'] },
  { target: 'iceberg', label: 'Iceberg', opts: ['glacier', 'iceberg', 'oasis', 'rainforest'] },
  { target: 'canyon', label: 'Canyon', opts: ['valley', 'canyon', 'cliff', 'desert'] },
];

export const L2Unit17Geography: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u17 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(FEATURES[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<GeoId | null>(null);
  const [score, setScore] = useState(0);

  const q = QUIZ[qIdx];
  const fLoc = u17.features[active.id];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u17.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <GeoFeatureSvg id={active.id} size={70} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u17.eyebrow}</Text>
              <Text style={styles.big}>{active.name}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.nativeSub}>{fLoc.native}</Text>
              ) : null}
              <Text style={ui.screenSub}>{fLoc.fact}</Text>
            </View>
            <Pressable onPress={() => speakText(`${active.name}. ${active.fact}`)}>
              <IconVolume size={18} color={COLORS.home} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {FEATURES.map((f) => (
              <Pressable key={f.id} style={[styles.tile, active.id === f.id && styles.ok]} onPress={() => { setActive(f); tapHaptic('light'); speakText(f.name); }}>
                <GeoFeatureSvg id={f.id} size={46} />
                <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{f.name}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.tileNative} numberOfLines={2}>{u17.features[f.id].native}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u17.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.eyebrow}>{u17.roundFmt(qIdx + 1, QUIZ.length, score)}</Text>
          <Text style={styles.big}>
            {u17.tapPromptFmt(
              q.label,
              sourceLang !== 'en' && showNativeHints ? u17.features[q.target].native : undefined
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
                  <GeoFeatureSvg id={id} size={62} />
                </Pressable>
              );
            })}
          </View>
          {score >= 2 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u17.done}</Text>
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
