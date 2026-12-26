import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { FoodItemSvg, type FoodId } from '../../components/HomeFoodVisuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh06Locale } from '../../i18n/curriculum/ch06.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const LEVELS = [
  { verb: 'love', stars: 5, food: 'cake' as FoodId, line: 'I love chocolate cake.' },
  { verb: 'like', stars: 4, food: 'coffee' as FoodId, line: 'I like morning coffee.' },
  { verb: 'quite like', stars: 3, food: 'salad' as FoodId, line: 'I quite like green salad.' },
  { verb: "don't like", stars: 2, food: 'cheese' as FoodId, line: "I don't like strong cheese." },
  { verb: 'hate', stars: 1, food: 'fish' as FoodId, line: 'I hate cold fish.' },
];

const AGREES = [
  { prompt: '“I love pasta.” -> Disagree naturally:', opts: ['So do I.', "Really? I don't."], ans: "Really? I don't." },
  { prompt: '“Do you like tea or coffee?”', opts: ['I like neither tea or coffee.', 'I like both tea and coffee.'], ans: 'I like both tea and coffee.' },
  { prompt: '“He ___ horror movies.” (singular)', opts: ['hate', 'hates'], ans: 'hates' },
  { prompt: 'After love / like / hate + action:', opts: ['I love swimming.', 'I love swim.'], ans: 'I love swimming.' },
];

export const Unit40LikesDislikes: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh06Locale();
  const [stage, setStage] = useState(0);
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});

  const cur = LEVELS[idx];
  const allOk = AGREES.every((a, i) => ans[i] === a.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u40.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u40.s0Title}</Text>
          <View style={styles.hero}>
            <FoodItemSvg id={cur.food} size={68} />
            <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
              <View style={{ flexDirection: 'row', gap: 4 }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Svg key={s} width={15} height={15} viewBox="0 0 24 24">
                    <Path
                      d="M12 21s-7-4.5-9-9.5C1.5 7 5 4 8.5 5.5 10.5 6.4 11.5 8 12 9c.5-1 1.5-2.6 3.5-3.5C19 4 22.5 7 21 11.5 19 16.5 12 21 12 21z"
                      fill={s <= cur.stars ? COLORS.abilities : COLORS.borderDefault}
                    />
                  </Svg>
                ))}
              </View>
              <Text style={styles.big}>{cur.verb.toUpperCase()}</Text>
              {loc.u40.verbsNative?.[cur.verb] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.abilities, lineHeight: 19 }]}>
                  {loc.u40.verbsNative[cur.verb]}
                </Text>
              ) : null}
              <Text style={ui.screenSub}>{cur.line}</Text>
            </View>
            <Pressable onPress={() => speakText(cur.line)}>
              <IconVolume size={18} color={COLORS.abilities} />
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {LEVELS.map((l, i) => (
              <Pressable key={l.verb} style={[ui.chip, idx === i && ui.chipActive]} onPress={() => { setIdx(i); tapHaptic('light'); speakText(l.line); }}>
                <Text style={[ui.chipText, idx === i && ui.chipTextActive]}>{l.verb}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u40.nextRules}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u40.s1Title}</Text>
          {AGREES.map((a, i) => (
            <View key={a.prompt} style={styles.qBox}>
              <Text style={styles.bold}>{i + 1}. {loc.u40.agreePrompts[i] ?? a.prompt}</Text>
              {a.opts.map((opt) => (
                <Pressable key={opt} style={[styles.opt, ans[i] === opt && (opt === a.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === a.ans ? 'success' : 'light'); }}>
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u40.allOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u40.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  big: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 13.2, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.abilitiesSoft, borderWidth: 1, borderColor: COLORS.abilitiesBorder },
  qBox: { gap: 5 },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
