import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FoodItemSvg, KitchenScaleSvg } from '../../components/HomeFoodVisuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh05Locale } from '../../i18n/curriculum/ch05.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const RECIPE_QS = [
  { s: 'Recipe needs 4 oranges. You have 4 oranges:', opts: ["aren't enough", 'are enough'], ans: 'are enough' },
  { s: 'Recipe needs 1 mango. You have 3 mangoes:', opts: ['enough', 'too many'], ans: 'too many' },
  { s: 'Sugar (uncountable) overflow:', opts: ['too much sugar', 'too many sugar'], ans: 'too much sugar' },
  { s: 'John has too many ___:', opts: ['egg', 'eggs'], ans: 'eggs' },
  { s: 'Butter (uncountable) missing:', opts: ["don't have enough butter", "aren't enough butter"], ans: "don't have enough butter" },
];

export const Unit32Measuring: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh05Locale();
  const [stage, setStage] = useState(0);
  const [eggs, setEggs] = useState(4);
  const [oz, setOz] = useState(8);
  const [ans, setAns] = useState<Record<number, string>>({});

  const eggLine =
    eggs < 4
      ? `We have ${eggs} eggs. That is not enough.`
      : eggs === 4
      ? 'We have four eggs. That is enough.'
      : `We have ${eggs} eggs. That is too many.`;

  const ozLine =
    oz < 8
      ? 'Four ounces is not enough flour.'
      : oz === 8
      ? 'Eight ounces is enough flour.'
      : 'Twelve ounces is too much flour.';

  const allOk = RECIPE_QS.every((r, i) => ans[i] === r.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u32.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u32.s0Title}</Text>
          <View style={styles.tray}>
            <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
              {Array.from({ length: eggs / 2 }).map((_, i) => (
                <FoodItemSvg key={i} id="eggs" size={50} />
              ))}
            </View>
            <Text style={styles.big}>{eggLine}</Text>
            {loc.u32.eggStateNotes ? (
              <Text style={[ui.screenSub, { textAlign: 'center', lineHeight: 19 }]}>
                {eggs < 4 ? loc.u32.eggStateNotes.low : eggs === 4 ? loc.u32.eggStateNotes.ok : loc.u32.eggStateNotes.high}
              </Text>
            ) : null}
            <Pressable style={ui.chip} onPress={() => speakText(eggLine)}>
              <IconVolume size={13} color={COLORS.home} />
              <Text style={ui.chipText}>{loc.u32.hearBtn}</Text>
            </Pressable>
          </View>
          <View style={styles.row}>
            {[2, 4, 6].map((n) => (
              <Pressable key={n} style={[styles.btn, eggs === n && styles.ok]} onPress={() => { setEggs(n); tapHaptic('light'); }}>
                <Text style={styles.bold}>{n} {loc.u32.eggBtnWord}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u32.nextScale}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u32.s1Title}</Text>
          <KitchenScaleSvg ounces={oz} />
          <Pressable style={[ui.chip, { alignSelf: 'center' }]} onPress={() => speakText(ozLine)}>
            <IconVolume size={13} color={COLORS.questions} />
            <Text style={ui.chipText}>{ozLine}</Text>
          </Pressable>
          {loc.u32.ozStateNotes ? (
            <Text style={[ui.screenSub, { textAlign: 'center', lineHeight: 19 }]}>
              {oz < 8 ? loc.u32.ozStateNotes.low : oz === 8 ? loc.u32.ozStateNotes.ok : loc.u32.ozStateNotes.high}
            </Text>
          ) : null}
          <View style={styles.row}>
            {[4, 8, 12].map((w) => (
              <Pressable key={w} style={[styles.btn, oz === w && styles.ok]} onPress={() => { setOz(w); tapHaptic('light'); }}>
                <Text style={styles.bold}>{w} oz</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u32.nextRecipe}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u32.s2Title}</Text>
          {RECIPE_QS.map((r, i) => (
            <View key={r.s} style={{ gap: 4 }}>
              <Text style={styles.bold}>{i + 1}. {r.s}</Text>
              {loc.u32.recipeNative?.[i] ? (
                <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 18 }]}>{loc.u32.recipeNative[i]}</Text>
              ) : null}
              <View style={styles.row}>
                {r.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, ans[i] === opt && (opt === r.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === r.ans ? 'success' : 'light'); }}
                  >
                    <Text style={[styles.bold, { textAlign: 'center' }]}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.home} />
              <Text style={ui.feedbackTextOk}>{loc.u32.allOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u32.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  big: { fontSize: 15.5, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  tray: { alignItems: 'center', gap: 9, padding: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingVertical: 8, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
