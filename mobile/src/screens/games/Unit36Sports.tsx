import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SportSvg, VenueSvg, type SportId, type VenueId } from '../../components/Chapter6Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh06Locale } from '../../i18n/curriculum/ch06.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type Cat = 'All' | 'Water & Board' | 'Ball' | 'Track & Outdoor';

const SPORTS: Array<{ id: SportId; name: string; cat: Exclude<Cat, 'All'>; uk?: string }> = [
  { id: 'swimming', name: 'Swimming', cat: 'Water & Board' },
  { id: 'sailing', name: 'Sailing', cat: 'Water & Board' },
  { id: 'surfing', name: 'Surfing', cat: 'Water & Board' },
  { id: 'skateboarding', name: 'Skateboarding', cat: 'Water & Board' },
  { id: 'skiing', name: 'Skiing', cat: 'Water & Board' },
  { id: 'snowboarding', name: 'Snowboarding', cat: 'Water & Board' },
  { id: 'tennis', name: 'Tennis', cat: 'Ball' },
  { id: 'badminton', name: 'Badminton', cat: 'Ball' },
  { id: 'golf', name: 'Golf', cat: 'Ball' },
  { id: 'baseball', name: 'Baseball', cat: 'Ball' },
  { id: 'basketball', name: 'Basketball', cat: 'Ball' },
  { id: 'soccer', name: 'Soccer', cat: 'Ball', uk: 'Football (UK)' },
  { id: 'football', name: 'Football (US)', cat: 'Ball', uk: 'American football (UK)' },
  { id: 'rugby', name: 'Rugby', cat: 'Ball' },
  { id: 'volleyball', name: 'Volleyball', cat: 'Ball' },
  { id: 'hockey', name: 'Ice hockey', cat: 'Ball' },
  { id: 'running', name: 'Running', cat: 'Track & Outdoor' },
  { id: 'cycling', name: 'Cycling', cat: 'Track & Outdoor' },
  { id: 'riding', name: 'Horseback riding', cat: 'Track & Outdoor', uk: 'Horse riding (UK)' },
  { id: 'roller_skating', name: 'Roller skating', cat: 'Track & Outdoor' },
];

const VENUES: Array<{ id: VenueId; name: string }> = [
  { id: 'stadium', name: 'Stadium' },
  { id: 'field', name: 'Field / Pitch' },
  { id: 'court', name: 'Tennis court' },
  { id: 'golf_course', name: 'Golf course' },
  { id: 'track', name: 'Running track' },
  { id: 'pool', name: 'Swimming pool' },
  { id: 'racket', name: 'Racket' },
  { id: 'surfboard', name: 'Surfboard' },
];

const QUIZ: Array<{ target: SportId; label: string; opts: SportId[] }> = [
  { target: 'surfing', label: 'Surfing', opts: ['sailing', 'surfing', 'swimming', 'skiing'] },
  { target: 'badminton', label: 'Badminton', opts: ['tennis', 'baseball', 'badminton', 'golf'] },
  { target: 'cycling', label: 'Cycling', opts: ['running', 'cycling', 'riding', 'skateboarding'] },
  { target: 'basketball', label: 'Basketball', opts: ['soccer', 'rugby', 'volleyball', 'basketball'] },
  { target: 'hockey', label: 'Ice hockey', opts: ['hockey', 'football', 'tennis', 'skiing'] },
];

export const Unit36Sports: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh06Locale();
  const [stage, setStage] = useState(0);
  const [cat, setCat] = useState<Cat>('All');
  const [active, setActive] = useState(SPORTS[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<SportId | null>(null);
  const [score, setScore] = useState(0);

  const visible = useMemo(() => (cat === 'All' ? SPORTS : SPORTS.filter((s) => s.cat === cat)), [cat]);
  const q = QUIZ[qIdx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u36.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <SportSvg id={active.id} size={70} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.u36.cats[active.cat]}</Text>
              <Text style={styles.big}>{active.name}</Text>
              {loc.u36.sportsNative?.[active.id] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.hobbies, lineHeight: 19 }]}>
                  {loc.u36.sportsNative[active.id]}
                </Text>
              ) : null}
              {active.uk && <Text style={ui.screenSub}>{loc.u36.ukPrefix} {active.uk}</Text>}
            </View>
            <Pressable onPress={() => speakText(active.name)}>
              <IconVolume size={18} color={COLORS.hobbies} />
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {(['All', 'Water & Board', 'Ball', 'Track & Outdoor'] as Cat[]).map((c) => (
              <Pressable key={c} style={[ui.chip, cat === c && ui.chipActive]} onPress={() => setCat(c)}>
                <Text style={[ui.chipText, cat === c && ui.chipTextActive]}>{loc.u36.cats[c]}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.grid4}>
            {visible.map((s) => (
              <Pressable
                key={s.id}
                style={[styles.tile, active.id === s.id && styles.ok]}
                onPress={() => { setActive(s); tapHaptic('light'); speakText(s.name); }}
              >
                <SportSvg id={s.id} size={44} />
                <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{s.name}</Text>
                {loc.u36.sportsNative?.[s.id] ? (
                  <Text style={[styles.tileLbl, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, lineHeight: 13 }]} numberOfLines={2}>
                    {loc.u36.sportsNative[s.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>

          <Text style={styles.eyebrow}>{loc.u36.venuesTag}</Text>
          <View style={styles.grid4}>
            {VENUES.map((v) => (
              <Pressable key={v.id} style={styles.tile} onPress={() => { tapHaptic('light'); speakText(v.name); }}>
                <VenueSvg id={v.id} size={44} />
                <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{v.name}</Text>
                {loc.u36.venuesNative?.[v.id] ? (
                  <Text style={[styles.tileLbl, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, lineHeight: 13 }]} numberOfLines={2}>
                    {loc.u36.venuesNative[v.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u36.nextMatch}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <View style={styles.rowBetween}>
            <Text style={styles.eyebrow}>{loc.u36.roundWord} {qIdx + 1}/{QUIZ.length} · {loc.u36.scoreWord} {score}</Text>
            <Pressable onPress={() => speakText(q.label)}>
              <IconVolume size={17} color={COLORS.hobbies} />
            </Pressable>
          </View>
          <Text style={styles.big}>{loc.u36.tapPromptPrefix} “{q.label}”</Text>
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
                  <SportSvg id={id} size={62} />
                </Pressable>
              );
            })}
          </View>
          {score >= 3 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u36.quizOk}</Text>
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
