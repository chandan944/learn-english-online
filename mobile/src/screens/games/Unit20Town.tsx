import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { TownPlaceSvg, type PlaceId } from '../../components/TownVisuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh04Locale } from '../../i18n/curriculum/ch04.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type Group = 'All' | 'Services' | 'Travel' | 'Culture';

const PLACES: Array<{ id: PlaceId; name: string; group: Exclude<Group, 'All'>; uk?: string }> = [
  { id: 'hospital', name: 'Hospital', group: 'Services' },
  { id: 'police', name: 'Police station', group: 'Services' },
  { id: 'pharmacy', name: 'Pharmacy', group: 'Services' },
  { id: 'bank', name: 'Bank', group: 'Services' },
  { id: 'post', name: 'Post office', group: 'Services' },
  { id: 'school', name: 'School', group: 'Services' },
  { id: 'bus_stop', name: 'Bus station', group: 'Travel' },
  { id: 'train', name: 'Train station', group: 'Travel' },
  { id: 'airport', name: 'Airport', group: 'Travel' },
  { id: 'supermarket', name: 'Supermarket', group: 'Services' },
  { id: 'shop', name: 'Store', group: 'Services', uk: 'Shop (UK)' },
  { id: 'library', name: 'Library', group: 'Culture' },
  { id: 'museum', name: 'Museum', group: 'Culture' },
  { id: 'park', name: 'Park', group: 'Culture' },
  { id: 'cafe', name: 'Cafe', group: 'Culture' },
  { id: 'cinema', name: 'Movie theater', group: 'Culture', uk: 'Cinema (UK)' },
];

const QUIZ: Array<{ target: PlaceId; opts: PlaceId[] }> = [
  { target: 'museum', opts: ['library', 'museum', 'bank', 'school'] },
  { target: 'airport', opts: ['train', 'bus_stop', 'airport', 'police'] },
  { target: 'pharmacy', opts: ['hospital', 'pharmacy', 'post', 'cafe'] },
  { target: 'cinema', opts: ['park', 'cinema', 'shop', 'supermarket'] },
];

export const Unit20Town: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh04Locale();
  const [stage, setStage] = useState(0);
  const [group, setGroup] = useState<Group>('All');
  const [active, setActive] = useState(PLACES[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<PlaceId | null>(null);
  const [score, setScore] = useState(0);

  const visible = useMemo(
    () => (group === 'All' ? PLACES : PLACES.filter((p) => p.group === group)),
    [group]
  );
  const q = QUIZ[qIdx];
  const byId = (id: PlaceId) => PLACES.find((p) => p.id === id) ?? PLACES[0];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u20.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <View style={styles.hero}>
            <TownPlaceSvg id={active.id} size={74} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.u20.groups[active.group]} · {loc.u20.scaleTag}</Text>
              <Text style={styles.title}>{active.name}</Text>
              {loc.u20.placesNative?.[active.id] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.town, lineHeight: 20 }]}>
                  {loc.u20.placesNative[active.id]}
                </Text>
              ) : null}
              {active.uk && <Text style={ui.screenSub}>{loc.u20.ukPrefix} {active.uk}</Text>}
            </View>
            <Pressable onPress={() => speakText(active.name)}>
              <IconVolume size={18} color={COLORS.town} />
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {(['All', 'Services', 'Travel', 'Culture'] as Group[]).map((g) => (
              <Pressable key={g} style={[ui.chip, group === g && ui.chipActive]} onPress={() => setGroup(g)}>
                <Text style={[ui.chipText, group === g && ui.chipTextActive]}>{loc.u20.groups[g]}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.grid4}>
            {visible.map((p) => (
              <Pressable
                key={p.id}
                style={[styles.tile, active.id === p.id && styles.active]}
                onPress={() => { setActive(p); tapHaptic('light'); speakText(p.name); }}
              >
                <TownPlaceSvg id={p.id} size={46} />
                <Text style={styles.tileName} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{p.name}</Text>
              </Pressable>
            ))}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u20.nextQuiz}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.eyebrow}>{loc.u20.roundWord} {qIdx + 1}/{QUIZ.length} · {loc.u20.scoreWord} {score}</Text>
          <View style={styles.rowBetween}>
            <Text style={[styles.title, { flex: 1, minWidth: 0 }]}>{loc.u20.tapPromptPrefix} “{byId(q.target).name}”</Text>
            <Pressable onPress={() => speakText(byId(q.target).name)}>
              <IconVolume size={17} color={COLORS.town} />
            </Pressable>
          </View>
          <View style={styles.grid2}>
            {q.opts.map((id) => {
              const ok = picked === id && id === q.target;
              const bad = picked === id && id !== q.target;
              return (
                <Pressable
                  key={id}
                  style={[styles.qTile, ok && styles.active, bad && styles.bad]}
                  onPress={() => {
                    if (picked) return;
                    setPicked(id);
                    if (id === q.target) { setScore((s) => s + 1); tapHaptic('success'); speakText(byId(id).name); }
                    else tapHaptic('light');
                  }}
                >
                  <TownPlaceSvg id={id} size={74} />
                </Pressable>
              );
            })}
          </View>
          {picked && (
            <View style={picked === q.target ? ui.feedbackOk : ui.feedbackWarn}>
              <IconCheck size={14} color={picked === q.target ? COLORS.foundations : COLORS.questions} />
              <Text style={picked === q.target ? ui.feedbackTextOk : ui.feedbackTextWarn}>
                {byId(q.target).name}{loc.u20.placesNative?.[q.target] ? ` — ${loc.u20.placesNative[q.target]}` : ''}
              </Text>
            </View>
          )}
          <Pressable
            style={[ui.btnPrimary, !picked && { opacity: 0.45 }]}
            disabled={!picked}
            onPress={() => {
              if (qIdx < QUIZ.length - 1) { setQIdx((i) => i + 1); setPicked(null); }
              else onFinish();
            }}
          >
            <Text style={ui.btnPrimaryText}>
              {qIdx < QUIZ.length - 1 ? loc.u20.nextPlace : `${loc.u20.completePrefix} (${score}/${QUIZ.length})`}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.town, letterSpacing: 0.6, textTransform: 'uppercase' },
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileName: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  qTile: { width: '47.5%', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  active: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
