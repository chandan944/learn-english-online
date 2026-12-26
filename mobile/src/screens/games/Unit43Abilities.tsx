import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AbilitySvg, type AbilityId } from '../../components/Chapter7Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh07Locale } from '../../i18n/curriculum/ch07.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const ABILITIES: Array<{ id: AbilityId; verb: string; example: string }> = [
  { id: 'jump', verb: 'Jump', example: 'jump high' },
  { id: 'climb', verb: 'Climb', example: 'climb a mountain' },
  { id: 'fly', verb: 'Fly', example: 'fly an airplane' },
  { id: 'ride', verb: 'Ride', example: 'ride a bicycle' },
  { id: 'drive', verb: 'Drive', example: 'drive a car' },
  { id: 'kick', verb: 'Kick', example: 'kick a ball' },
  { id: 'throw', verb: 'Throw', example: 'throw a ball' },
  { id: 'catch', verb: 'Catch', example: 'catch a ball' },
  { id: 'cook', verb: 'Cook', example: 'cook a meal' },
  { id: 'paint', verb: 'Paint', example: 'paint a picture' },
  { id: 'sing', verb: 'Sing', example: 'sing a song' },
  { id: 'swim', verb: 'Swim', example: 'swim fast' },
  { id: 'ski', verb: 'Ski', example: 'ski down hills' },
  { id: 'dance', verb: 'Dance', example: 'dance well' },
  { id: 'draw', verb: 'Draw', example: 'draw a portrait' },
  { id: 'carry', verb: 'Carry', example: 'carry a heavy box' },
];

const QUIZ: Array<{ target: AbilityId; label: string; opts: AbilityId[] }> = [
  { target: 'climb', label: 'Climb', opts: ['jump', 'climb', 'fly', 'ski'] },
  { target: 'catch', label: 'Catch', opts: ['kick', 'throw', 'catch', 'carry'] },
  { target: 'drive', label: 'Drive', opts: ['ride', 'fly', 'drive', 'swim'] },
  { target: 'draw', label: 'Draw', opts: ['paint', 'sing', 'dance', 'draw'] },
];

export const Unit43Abilities: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh07Locale();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(ABILITIES[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<AbilityId | null>(null);
  const [score, setScore] = useState(0);

  const q = QUIZ[qIdx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u43.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <AbilitySvg id={active.id} size={68} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.u43.heroTag}</Text>
              <Text style={styles.big}>{active.verb}</Text>
              {loc.u43.abilitiesNative?.[active.id] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.abilities, lineHeight: 19 }]}>
                  {loc.u43.abilitiesNative[active.id]}
                </Text>
              ) : null}
              <Text style={ui.screenSub}>I can {active.example}.</Text>
            </View>
            <Pressable onPress={() => speakText(`I can ${active.example}`)}>
              <IconVolume size={18} color={COLORS.abilities} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {ABILITIES.map((a) => (
              <Pressable key={a.id} style={[styles.tile, active.id === a.id && styles.ok]} onPress={() => { setActive(a); tapHaptic('light'); speakText(a.example); }}>
                <AbilitySvg id={a.id} size={44} />
                <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{a.verb}</Text>
                {loc.u43.abilitiesNative?.[a.id] ? (
                  <Text style={[styles.tileLbl, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, lineHeight: 13 }]} numberOfLines={2}>
                    {loc.u43.abilitiesNative[a.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u43.nextMatch}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <View style={styles.rowBetween}>
            <Text style={styles.eyebrow}>{loc.u43.roundWord} {qIdx + 1}/{QUIZ.length} · {loc.u43.scoreWord} {score}</Text>
            <Pressable onPress={() => speakText(q.label)}>
              <IconVolume size={17} color={COLORS.abilities} />
            </Pressable>
          </View>
          <Text style={styles.big}>{loc.u43.tapPromptPrefix} “{q.label}”</Text>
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
                  <AbilitySvg id={id} size={62} />
                </Pressable>
              );
            })}
          </View>
          {score >= 2 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u43.quizOk}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.abilities, letterSpacing: 0.6 },
  big: { fontSize: 17.5, fontWeight: '800', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.abilitiesSoft, borderWidth: 1, borderColor: COLORS.abilitiesBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  qTile: { width: '47.5%', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 6, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.abilities, backgroundColor: COLORS.abilitiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
