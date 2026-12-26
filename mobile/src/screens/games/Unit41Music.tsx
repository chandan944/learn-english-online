import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { InstrumentSvg, type InstrumentId } from '../../components/Chapter6Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh06Locale } from '../../i18n/curriculum/ch06.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const INSTRUMENTS: Array<{ id: InstrumentId; name: string; genre: string }> = [
  { id: 'guitar', name: 'Acoustic guitar', genre: 'folk / country' },
  { id: 'electric_guitar', name: 'Electric guitar', genre: 'rock' },
  { id: 'piano', name: 'Piano', genre: 'classical / jazz' },
  { id: 'violin', name: 'Violin', genre: 'classical' },
  { id: 'saxophone', name: 'Saxophone', genre: 'jazz' },
  { id: 'harmonica', name: 'Harmonica', genre: 'blues' },
  { id: 'trumpet', name: 'Trumpet', genre: 'jazz / brass' },
  { id: 'drum', name: 'Drums', genre: 'rock / pop' },
  { id: 'flute', name: 'Flute', genre: 'orchestra' },
  { id: 'microphone', name: 'Vocals / Sing', genre: 'pop / soul' },
];

const QUIZ: Array<{ target: InstrumentId; label: string; opts: InstrumentId[] }> = [
  { target: 'saxophone', label: 'Saxophone', opts: ['trumpet', 'saxophone', 'flute', 'harmonica'] },
  { target: 'electric_guitar', label: 'Electric guitar', opts: ['guitar', 'violin', 'electric_guitar', 'piano'] },
  { target: 'drum', label: 'Drums', opts: ['piano', 'microphone', 'drum', 'violin'] },
  { target: 'harmonica', label: 'Harmonica', opts: ['harmonica', 'flute', 'trumpet', 'guitar'] },
];

export const Unit41Music: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh06Locale();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(INSTRUMENTS[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<InstrumentId | null>(null);
  const [score, setScore] = useState(0);

  const q = QUIZ[qIdx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u41.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <InstrumentSvg id={active.id} size={70} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.u41.playTagPrefix} {active.name.toUpperCase()}</Text>
              <Text style={styles.big}>{active.name}</Text>
              {loc.u41.instrumentsNative?.[active.id] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.town, lineHeight: 19 }]}>
                  {loc.u41.instrumentsNative[active.id]}
                </Text>
              ) : null}
              <Text style={ui.screenSub}>{loc.u41.genrePrefix} {active.genre}</Text>
            </View>
            <Pressable onPress={() => speakText(`I play the ${active.name}. I listen to ${active.genre} music.`)}>
              <IconVolume size={18} color={COLORS.town} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {INSTRUMENTS.map((ins) => (
              <Pressable key={ins.id} style={[styles.tile, active.id === ins.id && styles.ok]} onPress={() => { setActive(ins); tapHaptic('light'); speakText(ins.name); }}>
                <InstrumentSvg id={ins.id} size={46} />
                <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{ins.name}</Text>
                {loc.u41.instrumentsNative?.[ins.id] ? (
                  <Text style={[styles.tileLbl, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, lineHeight: 13 }]} numberOfLines={2}>
                    {loc.u41.instrumentsNative[ins.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u41.nextQuiz}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <View style={styles.rowBetween}>
            <Text style={styles.eyebrow}>{loc.u41.roundWord} {qIdx + 1}/{QUIZ.length} · {loc.u41.scoreWord} {score}</Text>
            <Pressable onPress={() => speakText(q.label)}>
              <IconVolume size={17} color={COLORS.town} />
            </Pressable>
          </View>
          <Text style={styles.big}>{loc.u41.tapPromptPrefix} “{q.label}”</Text>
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
                  <InstrumentSvg id={id} size={62} />
                </Pressable>
              );
            })}
          </View>
          {score >= 2 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u41.quizOk}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.town, letterSpacing: 0.6 },
  big: { fontSize: 17.5, fontWeight: '800', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.townSoft, borderWidth: 1, borderColor: COLORS.townBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 9.5, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  qTile: { width: '47.5%', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 6, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
