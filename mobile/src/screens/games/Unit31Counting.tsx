import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ContainerSvg, FoodItemSvg, type ContainerId } from '../../components/HomeFoodVisuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh05Locale } from '../../i18n/curriculum/ch05.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const FIX_NOUNS = [
  { s: 'Michael has ___ milk.', opts: ['two', 'some'], ans: 'some' },
  { s: 'Jake has ___ apple.', opts: ['an', 'some'], ans: 'an' },
  { s: 'Reena eats ___ spaghetti.', opts: ['a', 'some'], ans: 'some' },
  { s: 'There are ___ eggs.', opts: ['two', 'a'], ans: 'two' },
];

const CONTAINERS: Array<{ id: ContainerId; label: string; pair: string }> = [
  { id: 'box', label: 'Box', pair: 'a box of cereal' },
  { id: 'bottle', label: 'Bottle', pair: 'three bottles of water' },
  { id: 'bag', label: 'Bag', pair: 'a bag of sugar' },
  { id: 'bar', label: 'Bar', pair: 'a bar of chocolate' },
  { id: 'tube', label: 'Tube', pair: 'a tube of paste' },
  { id: 'glass', label: 'Glass', pair: 'two glasses of milk' },
  { id: 'carton', label: 'Carton', pair: 'a carton of juice' },
  { id: 'jar', label: 'Jar', pair: 'a jar of coffee' },
];

const HOW_MUCH_MANY = [
  { s: 'How ___ glasses of juice are there?', opts: ['much', 'many'], ans: 'many' },
  { s: 'How ___ water is there?', opts: ['much', 'many'], ans: 'much' },
  { s: 'How ___ potatoes are there?', opts: ['much', 'many'], ans: 'many' },
  { s: 'How ___ pasta is there?', opts: ['much', 'many'], ans: 'much' },
  { s: 'How ___ bars of chocolate are there?', opts: ['much', 'many'], ans: 'many' },
];

export const Unit31Counting: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh05Locale();
  const [stage, setStage] = useState(0);
  const [mode, setMode] = useState<'egg' | 'eggs' | 'rice'>('egg');
  const [nounAns, setNounAns] = useState<Record<number, string>>({});
  const [cPick, setCPick] = useState<ContainerId>('carton');
  const [qtyAns, setQtyAns] = useState<Record<number, string>>({});

  const activeContainer = CONTAINERS.find((c) => c.id === cPick) ?? CONTAINERS[0];
  const nounsOk = FIX_NOUNS.every((f, i) => nounAns[i] === f.ans);
  const qtyOk = HOW_MUCH_MANY.every((q, i) => qtyAns[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u31.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u31.s0Title}</Text>
          <View style={styles.demoBox}>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {mode === 'egg' && <FoodItemSvg id="eggs" size={50} />}
              {mode === 'eggs' && [0, 1].map((k) => <FoodItemSvg key={k} id="eggs" size={48} />)}
              {mode === 'rice' && <FoodItemSvg id="rice" size={54} />}
            </View>
            <Text style={styles.big}>{loc.u31.modeNotes[mode]}</Text>
          </View>
          <View style={styles.row}>
            {[
              ['egg', 'an egg'],
              ['eggs', 'four eggs'],
              ['rice', 'some rice'],
            ].map(([k, lbl]) => (
              <Pressable key={k} style={[styles.btn, mode === k && styles.ok]} onPress={() => { setMode(k as 'egg' | 'eggs' | 'rice'); speakText(`There is ${lbl}`); }}>
                <Text style={styles.bold}>{lbl}</Text>
              </Pressable>
            ))}
          </View>

          {FIX_NOUNS.map((f, i) => (
            <View key={f.s} style={{ gap: 4 }}>
              <Text style={styles.bold}>{i + 1}. {f.s}</Text>
              <View style={styles.row}>
                {f.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, nounAns[i] === opt && (opt === f.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setNounAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === f.ans ? 'success' : 'light'); }}
                  >
                    <Text style={[styles.bold, { textAlign: 'center' }]}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !nounsOk && { opacity: 0.45 }]} disabled={!nounsOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u31.nextContainers}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u31.s1Title}</Text>
          <View style={styles.hero}>
            <ContainerSvg id={activeContainer.id} size={64} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>
                {activeContainer.label.toUpperCase()}
                {loc.u31.containersNative?.[activeContainer.id] ? ` · ${loc.u31.containersNative[activeContainer.id]}` : ''}
              </Text>
              <Text style={styles.big}>{activeContainer.pair}</Text>
              <Text style={ui.screenSub}>{loc.u31.containerSub}</Text>
            </View>
            <Pressable onPress={() => speakText(activeContainer.pair)}>
              <IconVolume size={18} color={COLORS.home} />
            </Pressable>
          </View>

          <View style={styles.grid4}>
            {CONTAINERS.map((c) => (
              <Pressable
                key={c.id}
                style={[styles.tile, cPick === c.id && styles.ok]}
                onPress={() => { setCPick(c.id); tapHaptic('light'); speakText(c.pair); }}
              >
                <ContainerSvg id={c.id} size={46} />
                <Text style={styles.tileName}>{c.label}</Text>
                {loc.u31.containersNative?.[c.id] ? (
                  <Text style={[styles.tileName, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 13 }]}>
                    {loc.u31.containersNative[c.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u31.nextHow}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u31.s2Title}</Text>
          <View style={styles.demoBox}>
            <Text style={[styles.bold, { textAlign: 'center' }]}>{loc.u31.howRule}</Text>
          </View>
          {HOW_MUCH_MANY.map((q, i) => (
            <View key={q.s} style={{ gap: 4 }}>
              <Text style={styles.bold}>{i + 1}. {q.s}</Text>
              <View style={styles.row}>
                {q.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, qtyAns[i] === opt && (opt === q.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setQtyAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}
                  >
                    <Text style={[styles.bold, { textAlign: 'center' }]}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {qtyOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.home} />
              <Text style={ui.feedbackTextOk}>{loc.u31.qtyOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !qtyOk && { opacity: 0.45 }]} disabled={!qtyOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u31.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.home, letterSpacing: 0.6 },
  big: { fontSize: 16, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  bold: { fontSize: 13.2, fontWeight: '700', color: COLORS.ink },
  demoBox: { alignItems: 'center', gap: 8, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileName: { fontSize: 10, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 40, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
