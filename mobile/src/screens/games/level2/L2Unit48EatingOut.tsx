import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FoodItemSvg, type FoodId } from '../../../components/HomeFoodVisuals';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave2Locale } from '../../../i18n/curriculum/level2.wave2';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const DINING_QS = [
  { q: 'Start of a meal (US vs UK):', opts: ['appetizer (US) / starter (UK)', 'dessert (US) / main course (UK)'], ans: 'appetizer (US) / starter (UK)' },
  { q: 'Asking for the final total:', opts: ['Excuse me! Can we have the check, please?', 'Excuse me! Where is the reservation?'], ans: 'Excuse me! Can we have the check, please?' },
  { q: 'Bill & Janet dinner check: What did they order to start?', opts: ['Tomato soup', 'Garlic bread'], ans: 'Garlic bread' },
  { q: 'Cooking method on a hot metal rack:', opts: ['boil in water', 'broil (US) / grill (UK)'], ans: 'broil (US) / grill (UK)' },
];

export const L2Unit48EatingOut: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u48 } = useLevel2Wave2Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [starter, setStarter] = useState<'salad' | 'bread'>('salad');
  const [main, setMain] = useState<'fish' | 'meat' | 'pasta'>('fish');
  const [dessert, setDessert] = useState<'cake' | 'strawberry'>('cake');
  const [ukTerms, setUkTerms] = useState(false);
  const [ans, setAns] = useState<Record<number, string>>({});

  const orderLine = ukTerms
    ? `For my starter, I'd like ${starter}. For my main course, I'll have ${main}. For dessert, ${dessert}. Could we have the bill?`
    : `For my appetizer, I'd like ${starter}. For my entree, I'll have ${main}. For dessert, ${dessert}. Can we have the check?`;

  const allOk = DINING_QS.every((d, i) => ans[i] === d.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <Text style={styles.title}>{u48.title}</Text>
      <View style={styles.menuCard}>
        <View style={{ flexDirection: 'row', gap: 12, justifyContent: 'center' }}>
          <FoodItemSvg id={starter as FoodId} size={52} />
          <FoodItemSvg id={main as FoodId} size={52} />
          <FoodItemSvg id={dessert as FoodId} size={52} />
        </View>
        <Text style={styles.bold}>{orderLine}</Text>
        {sourceLang !== 'en' && showNativeHints ? (
          <Text style={styles.clue}>{u48.courseSummaryFmt(starter, main, dessert)}</Text>
        ) : null}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
          <Pressable style={ui.chip} onPress={() => setUkTerms((v) => !v)}>
            <Text style={ui.chipText}>{ukTerms ? u48.ukChip : u48.usChip}</Text>
          </Pressable>
          <Pressable style={ui.chip} onPress={() => speakText(orderLine)}>
            <IconVolume size={13} color={COLORS.questions} />
            <Text style={ui.chipText}>{u48.speakOrderBtn}</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.row}>
        {(['salad', 'bread'] as const).map((s) => (
          <Pressable key={s} style={[styles.btn, starter === s && styles.ok]} onPress={() => setStarter(s)}>
            <Text style={styles.bold}>{s}</Text>
          </Pressable>
        ))}
        {(['fish', 'meat', 'pasta'] as const).map((m) => (
          <Pressable key={m} style={[styles.btn, main === m && styles.ok]} onPress={() => setMain(m)}>
            <Text style={styles.bold}>{m}</Text>
          </Pressable>
        ))}
        {(['cake', 'strawberry'] as const).map((d) => (
          <Pressable key={d} style={[styles.btn, dessert === d && styles.ok]} onPress={() => setDessert(d)}>
            <Text style={styles.bold}>{d}</Text>
          </Pressable>
        ))}
      </View>

      {DINING_QS.map((d, i) => (
        <View key={d.q} style={{ gap: 4 }}>
          <Text style={[styles.bold, { textAlign: 'left' }]}>{i + 1}. {d.q}</Text>
          {sourceLang !== 'en' && showNativeHints ? (
            <Text style={[styles.clue, { textAlign: 'left' }]}>{u48.diningHints[i]}</Text>
          ) : null}
          {d.opts.map((opt) => (
            <Pressable key={opt} style={[styles.opt, ans[i] === opt && (opt === d.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === d.ans ? 'success' : 'light'); }}>
              <Text style={styles.bold}>{opt}</Text>
            </Pressable>
          ))}
        </View>
      ))}
      {allOk && (
        <View style={ui.feedbackOk}>
          <IconCheck size={14} color={COLORS.foundations} />
          <Text style={ui.feedbackTextOk}>{u48.done}</Text>
        </View>
      )}
      <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
        <Text style={ui.btnPrimaryText}>{u48.complete}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  bold: { fontSize: 12.6, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.questions, textAlign: 'center' },
  menuCard: { alignItems: 'center', gap: 9, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.questionsSoft, borderWidth: 1, borderColor: COLORS.questionsBorder },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  btn: { paddingHorizontal: 10, minHeight: 34, paddingVertical: 6, borderRadius: RADIUS.sm, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  opt: { paddingVertical: 9, paddingHorizontal: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
