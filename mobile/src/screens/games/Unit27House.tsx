import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  HomeItemSvg,
  HouseCutawaySvg,
  type HomeItemId,
  type RoomKey,
} from '../../components/HomeFoodVisuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh05Locale } from '../../i18n/curriculum/ch05.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const ROOMS: Array<{ id: RoomKey; name: string; items: string; uk?: string }> = [
  { id: 'study', name: 'Study & Attic', items: 'door, bookcase, desk' },
  { id: 'bedroom', name: 'Bedroom', items: 'bed, lamp, closet', uk: 'wardrobe (UK)' },
  { id: 'bathroom', name: 'Bathroom', items: 'shower, toilet, bathtub' },
  { id: 'living', name: 'Living room', items: 'armchair, couch, television', uk: 'sofa (UK)' },
  { id: 'kitchen', name: 'Kitchen', items: 'refrigerator, stove, sink', uk: 'fridge / cooker (UK)' },
  { id: 'dining', name: 'Dining room', items: 'table, chairs, window' },
  { id: 'garage', name: 'Garage', items: 'car & storage space' },
  { id: 'yard', name: 'Yard', items: 'trees & outdoor grass', uk: 'garden (UK)' },
];

const FURNITURE: Array<{ id: HomeItemId; label: string; uk?: string }> = [
  { id: 'house', label: 'House' },
  { id: 'apartment', label: 'Apartment block', uk: 'Block of flats (UK)' },
  { id: 'garage', label: 'Garage' },
  { id: 'yard', label: 'Yard', uk: 'Garden (UK)' },
  { id: 'couch', label: 'Couch', uk: 'Sofa (UK)' },
  { id: 'armchair', label: 'Armchair' },
  { id: 'bed', label: 'Bed' },
  { id: 'closet', label: 'Closet', uk: 'Wardrobe (UK)' },
  { id: 'fridge', label: 'Refrigerator', uk: 'Fridge (UK)' },
  { id: 'stove', label: 'Stove', uk: 'Cooker (UK)' },
  { id: 'tv', label: 'Television' },
  { id: 'bathtub', label: 'Bathtub' },
];

const QUIZ: Array<{ target: HomeItemId; label: string; opts: HomeItemId[] }> = [
  { target: 'bathtub', label: 'Bathtub', opts: ['couch', 'bathtub', 'fridge', 'bed'] },
  { target: 'fridge', label: 'Refrigerator', opts: ['stove', 'closet', 'fridge', 'tv'] },
  { target: 'closet', label: 'Closet (Wardrobe)', opts: ['closet', 'garage', 'armchair', 'house'] },
  { target: 'couch', label: 'Couch (Sofa)', opts: ['bed', 'yard', 'apartment', 'couch'] },
];

export const Unit27House: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh05Locale();
  const [stage, setStage] = useState(0);
  const [room, setRoom] = useState<RoomKey>('living');
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<HomeItemId | null>(null);
  const [score, setScore] = useState(0);

  const activeRoom = ROOMS.find((r) => r.id === room) ?? ROOMS[0];
  const q = QUIZ[qIdx];

  const selectRoom = (r: RoomKey) => {
    setRoom(r);
    tapHaptic('light');
    const found = ROOMS.find((x) => x.id === r);
    if (found) speakText(`${found.name}. ${found.items}`);
  };

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u27.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (() => {
        const roomLoc = loc.u27.rooms[activeRoom.id];
        return (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u27.s0Title}</Text>
          <HouseCutawaySvg activeRoom={room} onSelectRoom={selectRoom} />

          <View style={styles.infoBox}>
            <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
              <Text style={styles.eyebrow}>{loc.u27.activeRoomWord}</Text>
              <Text style={styles.roomName}>{activeRoom.name}</Text>
              {roomLoc?.native ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.home, lineHeight: 20 }]}>{roomLoc.native}</Text>
              ) : null}
              <Text style={ui.screenSub}>{loc.u27.itemsPrefix} {activeRoom.items}</Text>
              {roomLoc?.itemsNote ? (
                <Text style={[ui.screenSub, { fontSize: 11.5, lineHeight: 17 }]}>{roomLoc.itemsNote}</Text>
              ) : null}
              {activeRoom.uk && <Text style={styles.ukTag}>{loc.u27.ukPrefix} {activeRoom.uk}</Text>}
            </View>
            <Pressable onPress={() => speakText(activeRoom.name)}>
              <IconVolume size={18} color={COLORS.home} />
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {ROOMS.map((r) => (
              <Pressable key={r.id} style={[ui.chip, room === r.id && ui.chipActive]} onPress={() => selectRoom(r.id)}>
                <Text style={[ui.chipText, room === r.id && ui.chipTextActive]}>{r.name}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u27.nextFurniture}</Text>
          </Pressable>
        </View>
        );
      })()}

      {stage === 1 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>{loc.u27.s1Title}</Text>
          <View style={styles.grid4}>
            {FURNITURE.map((f) => {
              const furnNative = loc.u27.furnitureNative?.[f.id as keyof NonNullable<typeof loc.u27.furnitureNative>];
              return (
                <Pressable
                  key={f.id}
                  style={styles.tile}
                  onPress={() => { tapHaptic('light'); speakText(f.label); }}
                >
                  <HomeItemSvg id={f.id} size={46} />
                  <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{f.label}</Text>
                  {furnNative ? (
                    <Text style={[styles.tileLbl, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, lineHeight: 13 }]} numberOfLines={2}>
                      {furnNative}
                    </Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          <View style={styles.quizBox}>
            <View style={styles.rowBetween}>
              <Text style={styles.eyebrow}>{loc.u27.roundWord} {qIdx + 1}/{QUIZ.length} · {loc.u27.scoreWord} {score}</Text>
              <Pressable onPress={() => speakText(q.label)}>
                <IconVolume size={16} color={COLORS.home} />
              </Pressable>
            </View>
            <Text style={styles.roomName}>{loc.u27.tapPromptPrefix} “{q.label}”</Text>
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
                    <HomeItemSvg id={id} size={60} />
                    {picked === id && (
                      <Text style={{ fontSize: 11.5, fontWeight: '700', color: ok ? COLORS.home : COLORS.questions }}>
                        {ok ? loc.u27.okWord : loc.u27.tryNextWord}
                      </Text>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>

          {score >= 2 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.home} />
              <Text style={ui.feedbackTextOk}>{loc.u27.progressOk}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.home, letterSpacing: 0.6 },
  roomName: { fontSize: 17, fontWeight: '800', color: COLORS.ink },
  ukTag: { fontSize: 11.5, fontWeight: '600', color: COLORS.hobbies },
  infoBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  quizBox: { padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.subtle, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 9 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  qTile: { width: '47.5%', alignItems: 'center', gap: 4, paddingVertical: 10, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
