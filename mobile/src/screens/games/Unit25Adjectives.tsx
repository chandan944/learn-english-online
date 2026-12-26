import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { ScenerySvg, TownPlaceSvg, type SceneryId } from '../../components/TownVisuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh04Locale } from '../../i18n/curriculum/ch04.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const ADJ_PAIRS = [
  { left: 'old', right: 'new', line: 'an old house / a new house' },
  { left: 'beautiful', right: 'horrible', line: 'a beautiful town / a horrible street' },
  { left: 'busy', right: 'quiet', line: 'a busy city / a quiet village' },
  { left: 'small', right: 'big', line: 'a small cafe / a big park' },
];

const SCENERY: Array<{ id: SceneryId; label: string }> = [
  { id: 'beach', label: 'Beach' },
  { id: 'sea', label: 'Sea' },
  { id: 'countryside', label: 'Countryside' },
  { id: 'tree', label: 'Tree' },
  { id: 'hill', label: 'Hill' },
  { id: 'river', label: 'River' },
  { id: 'mountain', label: 'Mountain' },
  { id: 'lake', label: 'Lake' },
];

export const Unit25Adjectives: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh04Locale();
  const [stage, setStage] = useState(0);
  const [qty, setQty] = useState<'few' | 'some' | 'lots'>('few');
  const [orderPick, setOrderPick] = useState<string | null>(null);

  const qtyCount = qty === 'few' ? 2 : qty === 'some' ? 4 : 6;
  const qtyText =
    qty === 'few'
      ? 'There are a few buildings.'
      : qty === 'some'
      ? 'There are some buildings.'
      : 'There are lots of buildings.';

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u25.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u25.s0Title}</Text>
          {ADJ_PAIRS.map((p) => {
            const pairNative = loc.u25.pairNative?.[p.left as keyof NonNullable<typeof loc.u25.pairNative>];
            return (
              <Pressable key={p.left} style={styles.pairCard} onPress={() => { tapHaptic('light'); speakText(p.line); }}>
                <View style={styles.rowBetween}>
                  <Text style={styles.adj}>{p.left}  {'<->'}  {p.right}</Text>
                  <IconVolume size={15} color={COLORS.hobbies} />
                </View>
                <Text style={ui.screenSub}>{p.line}</Text>
                {pairNative ? (
                  <Text style={[ui.screenSub, { fontSize: 12, fontWeight: '600', lineHeight: 18 }]}>{pairNative}</Text>
                ) : null}
              </Pressable>
            );
          })}
          <Text style={styles.bold}>{loc.u25.orderPrompt}</Text>
          <View style={styles.row}>
            {['town beautiful', 'beautiful town'].map((o) => (
              <Pressable key={o} style={[styles.btn, orderPick === o && (o === 'beautiful town' ? styles.ok : styles.bad)]} onPress={() => { setOrderPick(o); tapHaptic(o === 'beautiful town' ? 'success' : 'light'); }}>
                <Text style={styles.bold}>{o}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={[ui.btnPrimary, orderPick !== 'beautiful town' && { opacity: 0.45 }]} disabled={orderPick !== 'beautiful town'} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u25.nextScenery}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>{loc.u25.s1Title}</Text>
          <View style={styles.grid4}>
            {SCENERY.map((s) => (
              <Pressable key={s.id} style={styles.scCard} onPress={() => { tapHaptic('light'); speakText(s.label); }}>
                <ScenerySvg id={s.id} size={48} />
                <Text style={styles.scLbl}>{s.label}</Text>
                {loc.u25.sceneryNative?.[s.id] ? (
                  <Text style={[styles.scLbl, { fontWeight: '500', color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 14 }]}>
                    {loc.u25.sceneryNative[s.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u25.nextQty}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>{loc.u25.s2Title}</Text>
          <View style={styles.qtyBox}>
            <View style={styles.qtyGrid}>
              {Array.from({ length: qtyCount }).map((_, i) => (
                <TownPlaceSvg key={i} id={i % 2 === 0 ? 'shop' : 'cafe'} size={44} />
              ))}
            </View>
            <Text style={styles.adj}>{qtyText}</Text>
            <Pressable style={ui.chip} onPress={() => speakText(qtyText)}>
              <IconVolume size={13} color={COLORS.hobbies} />
              <Text style={ui.chipText}>{loc.u25.speakBtn}</Text>
            </Pressable>
          </View>
          <View style={styles.row}>
            {(['few', 'some', 'lots'] as const).map((k) => (
              <Pressable key={k} style={[styles.btn, qty === k && styles.ok]} onPress={() => { setQty(k); tapHaptic('light'); }}>
                <Text style={[styles.bold, { fontSize: 11.5, textAlign: 'center' }]}>{loc.u25.qtyBtns[k]}</Text>
              </Pressable>
            ))}
          </View>
          <View style={ui.feedbackOk}>
            <IconCheck size={14} color={COLORS.foundations} />
            <Text style={ui.feedbackTextOk}>a few {'<'} some {'<'} lots of</Text>
          </View>
          <Pressable style={ui.btnPrimary} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u25.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  pairCard: { padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 3 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  adj: { fontSize: 16, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 72, minHeight: 46, paddingVertical: 8, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  scCard: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  scLbl: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  qtyBox: { alignItems: 'center', gap: 10, padding: 16, borderRadius: RADIUS.lg, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  qtyGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6 },
});
