import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FoodItemSvg, type FoodId } from '../../components/HomeFoodVisuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh05Locale } from '../../i18n/curriculum/ch05.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type Cat = 'All' | 'Meals & Drinks' | 'Savory' | 'Fruit & Sweet';

const FOODS: Array<{ id: FoodId; name: string; cat: Exclude<Cat, 'All'>; uk?: string }> = [
  { id: 'breakfast', name: 'Breakfast', cat: 'Meals & Drinks' },
  { id: 'lunch', name: 'Lunch', cat: 'Meals & Drinks' },
  { id: 'dinner', name: 'Dinner', cat: 'Meals & Drinks' },
  { id: 'coffee', name: 'Coffee', cat: 'Meals & Drinks' },
  { id: 'tea', name: 'Tea', cat: 'Meals & Drinks' },
  { id: 'juice', name: 'Juice', cat: 'Meals & Drinks' },
  { id: 'water', name: 'Water', cat: 'Meals & Drinks' },
  { id: 'lemonade', name: 'Lemonade', cat: 'Meals & Drinks' },
  { id: 'bread', name: 'Bread', cat: 'Savory' },
  { id: 'pasta', name: 'Pasta', cat: 'Savory' },
  { id: 'rice', name: 'Rice', cat: 'Savory' },
  { id: 'potatoes', name: 'Potatoes', cat: 'Savory' },
  { id: 'meat', name: 'Meat', cat: 'Savory' },
  { id: 'fish', name: 'Fish', cat: 'Savory' },
  { id: 'eggs', name: 'Eggs', cat: 'Savory' },
  { id: 'cheese', name: 'Cheese', cat: 'Savory' },
  { id: 'sandwich', name: 'Sandwich', cat: 'Savory' },
  { id: 'burger', name: 'Burger', cat: 'Savory' },
  { id: 'fries', name: 'Fries', cat: 'Savory', uk: 'Chips (UK)' },
  { id: 'salad', name: 'Salad', cat: 'Savory' },
  { id: 'apple', name: 'Apple', cat: 'Fruit & Sweet' },
  { id: 'banana', name: 'Banana', cat: 'Fruit & Sweet' },
  { id: 'strawberry', name: 'Strawberry', cat: 'Fruit & Sweet' },
  { id: 'cookie', name: 'Cookie', cat: 'Fruit & Sweet', uk: 'Biscuit (UK)' },
  { id: 'cake', name: 'Cake', cat: 'Fruit & Sweet' },
];

const QUIZ: Array<{ target: FoodId; label: string; opts: FoodId[] }> = [
  { target: 'strawberry', label: 'Strawberry', opts: ['apple', 'strawberry', 'orange', 'mango'] },
  { target: 'cheese', label: 'Cheese', opts: ['butter', 'bread', 'cheese', 'milk'] },
  { target: 'lemonade', label: 'Lemonade', opts: ['coffee', 'water', 'tea', 'lemonade'] },
  { target: 'fries', label: 'Fries (Chips)', opts: ['fries', 'burger', 'sandwich', 'pasta'] },
  { target: 'cookie', label: 'Cookie (Biscuit)', opts: ['cake', 'chocolate', 'cookie', 'salad'] },
];

export const Unit30FoodDrink: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh05Locale();
  const [stage, setStage] = useState(0);
  const [cat, setCat] = useState<Cat>('All');
  const [active, setActive] = useState(FOODS[0]);
  const [meal, setMeal] = useState<'breakfast' | 'lunch' | 'dinner'>('lunch');
  const [mainItem, setMainItem] = useState<FoodId>('sandwich');
  const [fruitItem, setFruitItem] = useState<FoodId>('apple');
  const [drinkItem, setDrinkItem] = useState<FoodId>('lemonade');
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<FoodId | null>(null);
  const [score, setScore] = useState(0);

  const visible = useMemo(
    () => (cat === 'All' ? FOODS : FOODS.filter((f) => f.cat === cat)),
    [cat]
  );
  const q = QUIZ[qIdx];
  const trayLine = `For ${meal}, I would like ${mainItem}, an ${fruitItem === 'apple' || fruitItem === 'orange' ? fruitItem : fruitItem}, and ${drinkItem}.`
    .replace('an banana', 'a banana')
    .replace('an strawberry', 'a strawberry')
    .replace('an mango', 'a mango');

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u30.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <FoodItemSvg id={active.id} size={70} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.u30.cats[active.cat]}</Text>
              <Text style={styles.big}>{active.name}</Text>
              {loc.u30.foodsNative?.[active.id] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.home, lineHeight: 19 }]}>
                  {loc.u30.foodsNative[active.id]}
                </Text>
              ) : null}
              {active.uk && <Text style={ui.screenSub}>{loc.u30.ukPrefix} {active.uk}</Text>}
            </View>
            <Pressable onPress={() => speakText(active.name)}>
              <IconVolume size={18} color={COLORS.home} />
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {(['All', 'Meals & Drinks', 'Savory', 'Fruit & Sweet'] as Cat[]).map((c) => (
              <Pressable key={c} style={[ui.chip, cat === c && ui.chipActive]} onPress={() => setCat(c)}>
                <Text style={[ui.chipText, cat === c && ui.chipTextActive]}>{loc.u30.cats[c]}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.grid4}>
            {visible.map((f) => (
              <Pressable
                key={f.id}
                style={[styles.tile, active.id === f.id && styles.ok]}
                onPress={() => { setActive(f); tapHaptic('light'); speakText(f.name); }}
              >
                <FoodItemSvg id={f.id} size={44} />
                <Text style={styles.tileName} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{f.name}</Text>
                {loc.u30.foodsNative?.[f.id] ? (
                  <Text style={[styles.tileName, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, lineHeight: 13 }]} numberOfLines={2}>
                    {loc.u30.foodsNative[f.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u30.nextTray}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u30.s1Title}</Text>
          <View style={styles.trayBox}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              <FoodItemSvg id={meal} size={58} />
              <FoodItemSvg id={mainItem} size={58} />
              <FoodItemSvg id={fruitItem} size={58} />
              <FoodItemSvg id={drinkItem} size={58} />
            </View>
            <Text style={styles.bold}>{trayLine}</Text>
            <Pressable style={ui.chip} onPress={() => speakText(trayLine)}>
              <IconVolume size={13} color={COLORS.home} />
              <Text style={ui.chipText}>{loc.u30.orderAloud}</Text>
            </Pressable>
          </View>

          <Text style={styles.eyebrow}>{loc.u30.mealTimeTag}</Text>
          <View style={styles.row}>
            {(['breakfast', 'lunch', 'dinner'] as const).map((m) => (
              <Pressable key={m} style={[styles.btn, meal === m && styles.ok]} onPress={() => { setMeal(m); tapHaptic('light'); }}>
                <Text style={styles.bold}>{m}</Text>
                {loc.u30.foodsNative?.[m] ? (
                  <Text style={{ fontSize: 10, color: COLORS.inkSecondary, lineHeight: 14 }}>{loc.u30.foodsNative[m]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>

          <Text style={styles.eyebrow}>{loc.u30.itemsTag}</Text>
          <View style={styles.row}>
            {(['sandwich', 'burger', 'pasta'] as FoodId[]).map((m) => (
              <Pressable key={m} style={[styles.btn, mainItem === m && styles.ok]} onPress={() => setMainItem(m)}>
                <Text style={styles.bold}>{m}</Text>
                {loc.u30.foodsNative?.[m] ? (
                  <Text style={{ fontSize: 10, color: COLORS.inkSecondary, lineHeight: 14 }}>{loc.u30.foodsNative[m]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <View style={styles.row}>
            {(['apple', 'banana', 'mango'] as FoodId[]).map((fr) => (
              <Pressable key={fr} style={[styles.btn, fruitItem === fr && styles.ok]} onPress={() => setFruitItem(fr)}>
                <Text style={styles.bold}>{fr}</Text>
                {loc.u30.foodsNative?.[fr] ? (
                  <Text style={{ fontSize: 10, color: COLORS.inkSecondary, lineHeight: 14 }}>{loc.u30.foodsNative[fr]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <View style={styles.row}>
            {(['water', 'lemonade', 'tea'] as FoodId[]).map((d) => (
              <Pressable key={d} style={[styles.btn, drinkItem === d && styles.ok]} onPress={() => setDrinkItem(d)}>
                <Text style={styles.bold}>{d}</Text>
                {loc.u30.foodsNative?.[d] ? (
                  <Text style={{ fontSize: 10, color: COLORS.inkSecondary, lineHeight: 14 }}>{loc.u30.foodsNative[d]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u30.nextQuiz}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 11 }}>
          <View style={styles.rowBetween}>
            <Text style={styles.eyebrow}>{loc.u30.roundWord} {qIdx + 1}/{QUIZ.length} · {loc.u30.scoreWord} {score}</Text>
            <Pressable onPress={() => speakText(q.label)}>
              <IconVolume size={17} color={COLORS.home} />
            </Pressable>
          </View>
          <Text style={styles.big}>{loc.u30.tapPromptPrefix} “{q.label}”</Text>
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
                  <FoodItemSvg id={id} size={64} />
                  {picked === id && (
                    <Text style={{ fontSize: 12, fontWeight: '700', color: ok ? COLORS.home : COLORS.questions }}>
                      {ok ? loc.u30.okWord : loc.u30.keepGoingWord}
                    </Text>
                  )}
                </Pressable>
              );
            })}
          </View>
          {score >= 3 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.home} />
              <Text style={ui.feedbackTextOk}>{loc.u30.streakOk}</Text>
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
  big: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileName: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  trayBox: { alignItems: 'center', gap: 10, padding: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 40, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  qTile: { width: '47.5%', alignItems: 'center', gap: 5, paddingVertical: 12, paddingHorizontal: 6, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
