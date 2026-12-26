import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { HobbySvg, type HobbyId } from '../../components/Chapter6Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh06Locale } from '../../i18n/curriculum/ch06.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const HOBBIES: Array<{ id: HobbyId; name: string; phrase: string }> = [
  { id: 'puzzles', name: 'Puzzles', phrase: 'do puzzles' },
  { id: 'chess', name: 'Chess', phrase: 'play chess' },
  { id: 'gaming', name: 'Video games', phrase: 'play video games' },
  { id: 'read', name: 'Reading', phrase: 'read a book' },
  { id: 'paint', name: 'Painting', phrase: 'paint pictures' },
  { id: 'photo', name: 'Photography', phrase: 'take photos' },
  { id: 'piano', name: 'Piano', phrase: 'play the piano' },
  { id: 'hike', name: 'Hiking', phrase: 'go hiking' },
  { id: 'cook', name: 'Cooking', phrase: 'cook dinner' },
  { id: 'bake', name: 'Baking', phrase: 'bake cakes' },
  { id: 'sew', name: 'Sewing', phrase: 'sew clothes' },
  { id: 'knit', name: 'Knitting', phrase: 'knit a scarf' },
  { id: 'yoga', name: 'Yoga', phrase: 'do yoga' },
  { id: 'music', name: 'Music', phrase: 'listen to music' },
  { id: 'camping', name: 'Camping', phrase: 'go camping' },
  { id: 'travel', name: 'Traveling', phrase: 'travel abroad' },
];

const QUIZ: Array<{ target: HobbyId; label: string; opts: HobbyId[] }> = [
  { target: 'knit', label: 'Knitting', opts: ['sew', 'knit', 'bake', 'paint'] },
  { target: 'camping', label: 'Camping', opts: ['hike', 'travel', 'camping', 'yoga'] },
  { target: 'photo', label: 'Take photos', opts: ['gaming', 'photo', 'read', 'music'] },
  { target: 'chess', label: 'Play chess', opts: ['puzzles', 'piano', 'chess', 'cook'] },
];

export const Unit38Hobbies: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh06Locale();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(HOBBIES[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<HobbyId | null>(null);
  const [score, setScore] = useState(0);

  const q = QUIZ[qIdx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u38.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <HobbySvg id={active.id} size={68} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.u38.heroTag}</Text>
              <Text style={styles.big}>{active.name}</Text>
              {loc.u38.hobbiesNative?.[active.id] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.hobbies, lineHeight: 19 }]}>
                  {loc.u38.hobbiesNative[active.id]}
                </Text>
              ) : null}
              <Text style={ui.screenSub}>{active.phrase}</Text>
            </View>
            <Pressable onPress={() => speakText(active.phrase)}>
              <IconVolume size={18} color={COLORS.hobbies} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {HOBBIES.map((h) => (
              <Pressable key={h.id} style={[styles.tile, active.id === h.id && styles.ok]} onPress={() => { setActive(h); tapHaptic('light'); speakText(h.phrase); }}>
                <HobbySvg id={h.id} size={44} />
                <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{h.name}</Text>
                {loc.u38.hobbiesNative?.[h.id] ? (
                  <Text style={[styles.tileLbl, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, lineHeight: 13 }]} numberOfLines={2}>
                    {loc.u38.hobbiesNative[h.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u38.nextMatch}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <View style={styles.rowBetween}>
            <Text style={styles.eyebrow}>{loc.u38.roundWord} {qIdx + 1}/{QUIZ.length} · {loc.u38.scoreWord} {score}</Text>
            <Pressable onPress={() => speakText(q.label)}>
              <IconVolume size={17} color={COLORS.hobbies} />
            </Pressable>
          </View>
          <Text style={styles.big}>{loc.u38.tapPromptPrefix} “{q.label}”</Text>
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
                  <HobbySvg id={id} size={62} />
                </Pressable>
              );
            })}
          </View>
          {score >= 2 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u38.quizOk}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6 },
  big: { fontSize: 17.5, fontWeight: '800', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  qTile: { width: '47.5%', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 6, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
