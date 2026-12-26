import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ClothingSvg, type ClothingId } from '../../components/ClothesShopVisuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh05Locale } from '../../i18n/curriculum/ch05.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const SWATCHES = [
  { name: 'red', hex: '#DC2626' },
  { name: 'orange', hex: '#EA580C' },
  { name: 'yellow', hex: '#EAB308' },
  { name: 'green', hex: '#15803D' },
  { name: 'blue', hex: '#0284C7' },
  { name: 'purple', hex: '#7C3AED' },
  { name: 'pink', hex: '#DB2777' },
  { name: 'white', hex: '#E2E8F0' },
  { name: 'gray', hex: '#64748B', note: 'grey (UK)' },
  { name: 'black', hex: '#171714' },
];

const ITEMS: Array<{ id: ClothingId; label: string; plural?: boolean; uk?: string }> = [
  { id: 'tshirt', label: 'T-shirt' },
  { id: 'blouse', label: 'Blouse' },
  { id: 'shirt', label: 'Shirt' },
  { id: 'dress', label: 'Dress' },
  { id: 'skirt', label: 'Skirt' },
  { id: 'pants', label: 'Pants', plural: true, uk: 'Trousers (UK)' },
  { id: 'jeans', label: 'Jeans', plural: true },
  { id: 'jacket', label: 'Jacket' },
  { id: 'coat', label: 'Coat' },
  { id: 'raincoat', label: 'Raincoat' },
  { id: 'socks', label: 'Socks', plural: true },
  { id: 'boots', label: 'Boots', plural: true },
  { id: 'shoes', label: 'Shoes', plural: true },
  { id: 'sandals', label: 'Sandals', plural: true },
  { id: 'sneakers', label: 'Sneakers', plural: true, uk: 'Trainers (UK)' },
  { id: 'scarf', label: 'Scarf' },
  { id: 'hat', label: 'Hat' },
  { id: 'gloves', label: 'Gloves', plural: true },
  { id: 'belt', label: 'Belt' },
  { id: 'purse', label: 'Purse', uk: 'Handbag (UK)' },
];

const SIZES = [
  { tag: 'XS', name: 'extra small', px: 34 },
  { tag: 'S', name: 'small', px: 42 },
  { tag: 'M', name: 'medium', px: 50 },
  { tag: 'L', name: 'large', px: 58 },
  { tag: 'XL', name: 'extra large', px: 66 },
] as const;

const QUIZ: Array<{ id: ClothingId; color: string; hex: string; opts: ClothingId[] }> = [
  { id: 'raincoat', color: 'blue', hex: '#0284C7', opts: ['shirt', 'raincoat', 'dress', 'coat'] },
  { id: 'hat', color: 'red', hex: '#DC2626', opts: ['hat', 'scarf', 'gloves', 'purse'] },
  { id: 'scarf', color: 'green', hex: '#15803D', opts: ['belt', 'socks', 'scarf', 'boots'] },
  { id: 'sneakers', color: 'purple', hex: '#7C3AED', opts: ['shoes', 'sandals', 'boots', 'sneakers'] },
];

export const Unit33Clothes: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh05Locale();
  const [stage, setStage] = useState(0);
  const [swatch, setSwatch] = useState(SWATCHES[4]);
  const [item, setItem] = useState(ITEMS[0]);
  const [sizeIdx, setSizeIdx] = useState(2);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<ClothingId | null>(null);
  const [score, setScore] = useState(0);

  const phrase = item.plural
    ? `${swatch.name} ${item.label.toLowerCase()}`
    : `a ${swatch.name} ${item.label.toLowerCase()}`;
  const q = QUIZ[qIdx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u33.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <View style={styles.hero}>
            <ClothingSvg id={item.id} tint={swatch.hex} size={74} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.u33.studioTag}</Text>
              <Text style={styles.big}>{phrase}</Text>
              {(loc.u33.colorsNative?.[swatch.name] || loc.u33.clothesNative?.[item.id]) ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.abilities, lineHeight: 19 }]}>
                  {[loc.u33.colorsNative?.[swatch.name], loc.u33.clothesNative?.[item.id]].filter(Boolean).join(' ')}
                </Text>
              ) : null}
              {item.uk && <Text style={ui.screenSub}>{loc.u33.ukPrefix} {item.uk}</Text>}
              {swatch.note && <Text style={ui.screenSub}>{loc.u33.colorPrefix} {swatch.name} / {swatch.note}</Text>}
            </View>
            <Pressable onPress={() => speakText(phrase)}>
              <IconVolume size={18} color={COLORS.abilities} />
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}>
            {SWATCHES.map((s) => (
              <Pressable
                key={s.name}
                style={[styles.dotWrap, swatch.name === s.name && styles.dotActive]}
                onPress={() => { setSwatch(s); tapHaptic('light'); speakText(`${s.name} ${item.label}`); }}
              >
                <View style={[styles.dot, { backgroundColor: s.hex }]} />
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.grid4}>
            {ITEMS.map((c) => (
              <Pressable
                key={c.id}
                style={[styles.tile, item.id === c.id && styles.ok]}
                onPress={() => { setItem(c); tapHaptic('light'); speakText(c.label); }}
              >
                <ClothingSvg id={c.id} tint={item.id === c.id ? swatch.hex : undefined} size={44} />
                <Text style={styles.tileLbl} numberOfLines={1}>{c.label}</Text>
                {loc.u33.clothesNative?.[c.id] ? (
                  <Text style={[styles.tileLbl, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 13 }]} numberOfLines={2}>
                    {loc.u33.clothesNative[c.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u33.nextSizes}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u33.s1Title}</Text>
          <View style={styles.sizeBox}>
            <ClothingSvg id="tshirt" tint="#0369A1" size={SIZES[sizeIdx].px + 12} />
            <Text style={styles.big}>{SIZES[sizeIdx].tag} · {SIZES[sizeIdx].name}</Text>
            {loc.u33.sizesNative?.[SIZES[sizeIdx].tag] ? (
              <Text style={[ui.screenSub, { textAlign: 'center', lineHeight: 19 }]}>{loc.u33.sizesNative[SIZES[sizeIdx].tag]}</Text>
            ) : null}
          </View>
          <View style={styles.row}>
            {SIZES.map((s, idx) => (
              <Pressable
                key={s.tag}
                style={[styles.btn, sizeIdx === idx && styles.ok]}
                onPress={() => { setSizeIdx(idx); tapHaptic('light'); speakText(s.name); }}
              >
                <Text style={styles.bold}>{s.tag}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.eyebrow}>{loc.u33.stylesTag}</Text>
          <View style={styles.tagWrap}>
            {['smart', 'casual', 'suit', 'uniform', 'short sleeves', 'long sleeves', 'cheap', 'expensive'].map((w) => (
              <Pressable key={w} style={ui.chip} onPress={() => speakText(w)}>
                <IconVolume size={12} color={COLORS.abilities} />
                <Text style={ui.chipText}>
                  {w}{loc.u33.styleNative?.[w] ? ` (${loc.u33.styleNative[w]})` : ''}
                </Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u33.nextQuiz}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.eyebrow}>{loc.u33.roundWord} {qIdx + 1}/{QUIZ.length} · {loc.u33.scoreWord} {score}</Text>
          <View style={styles.rowBetween}>
            <Text style={[styles.big, { flex: 1, minWidth: 0 }]}>{loc.u33.tapPromptPrefix} {q.color} {q.id}</Text>
            <Pressable onPress={() => speakText(`${q.color} ${q.id}`)}>
              <IconVolume size={17} color={COLORS.abilities} />
            </Pressable>
          </View>
          <View style={styles.grid2}>
            {q.opts.map((opt) => {
              const ok = picked === opt && opt === q.id;
              const bad = picked === opt && opt !== q.id;
              return (
                <Pressable
                  key={opt}
                  style={[styles.qTile, ok && styles.ok, bad && styles.bad]}
                  onPress={() => {
                    if (picked) return;
                    setPicked(opt);
                    const right = opt === q.id;
                    tapHaptic(right ? 'success' : 'light');
                    if (right) setScore((s) => s + 1);
                    setTimeout(() => {
                      setPicked(null);
                      if (qIdx + 1 < QUIZ.length) setQIdx((i) => i + 1);
                      else onFinish();
                    }, 750);
                  }}
                >
                  <ClothingSvg id={opt} tint={q.hex} size={62} />
                </Pressable>
              );
            })}
          </View>
          {score >= 2 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.home} />
              <Text style={ui.feedbackTextOk}>{loc.u33.quizOk}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.abilities, letterSpacing: 0.6 },
  big: { fontSize: 17, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.abilitiesSoft, borderWidth: 1, borderColor: COLORS.abilitiesBorder },
  dotWrap: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' },
  dotActive: { borderColor: COLORS.ink },
  dot: { width: 22, height: 22, borderRadius: 11, borderWidth: 1, borderColor: COLORS.borderDefault },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  sizeBox: { alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, minHeight: 112, borderRadius: RADIUS.lg, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 40, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  qTile: { width: '47.5%', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 6, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
