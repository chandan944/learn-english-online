import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { HomeItemSvg, type HomeItemId } from '../../components/HomeFoodVisuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh05Locale } from '../../i18n/curriculum/ch05.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const KITCHEN_ITEMS: Array<{ id: HomeItemId; label: string; note?: string }> = [
  { id: 'toaster', label: 'Toaster' },
  { id: 'microwave', label: 'Microwave' },
  { id: 'washing_machine', label: 'Washing machine' },
  { id: 'dishwasher', label: 'Dishwasher' },
  { id: 'kettle', label: 'Kettle' },
  { id: 'plate', label: 'Plate' },
  { id: 'bowl', label: 'Bowl' },
  { id: 'cup', label: 'Cup' },
  { id: 'cutlery', label: 'Silverware', note: 'Cutlery (UK)' },
  { id: 'knife', label: 'Knife' },
  { id: 'fork', label: 'Fork' },
  { id: 'spoon', label: 'Spoon' },
];

const DO_DOES = [
  { s: 'They have a toaster.', opts: ['Do they have a toaster?', 'Does they have a toaster?'], ans: 'Do they have a toaster?' },
  { s: 'Ben has a washing machine.', opts: ['Do Ben have a washing machine?', 'Does Ben have a washing machine?'], ans: 'Does Ben have a washing machine?' },
  { s: 'Karen has a large TV.', opts: ['Does Karen have a large TV?', 'Does Karen has a large TV?'], ans: 'Does Karen have a large TV?' },
  { s: 'Does Noah have a bookcase? (no)', opts: ["No, he don't.", "No, he doesn't."], ans: "No, he doesn't." },
];

const HAVE_GOT_QS = [
  { q: 'Has she got a toaster?', opts: ['Yes, she has.', 'Yes, she does.'], ans: 'Yes, she has.' },
  { q: 'Have they got a new refrigerator?', opts: ["No, they don't.", "No, they haven't."], ans: "No, they haven't." },
  { q: 'Has it got a large kitchen?', opts: ["No, it hasn't.", "No, it haven't."], ans: "No, it hasn't." },
  { q: 'Do you have a cat? (rewrite with UK got)', opts: ['Have you got a cat?', 'Do you got a cat?'], ans: 'Have you got a cat?' },
];

export const Unit29HaveQuestions: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh05Locale();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(KITCHEN_ITEMS[0]);
  const [qAns, setQAns] = useState<Record<number, string>>({});
  const [ukAns, setUkAns] = useState<Record<number, string>>({});

  const doOk = DO_DOES.every((d, i) => qAns[i] === d.ans);
  const ukOk = HAVE_GOT_QS.every((u, i) => ukAns[i] === u.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u29.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <HomeItemSvg id={active.id} size={68} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.u29.heroTag}</Text>
              <Text style={styles.bigName}>{active.label}</Text>
              {loc.u29.kitchenNative?.[active.id as keyof NonNullable<typeof loc.u29.kitchenNative>] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.hobbies, lineHeight: 19 }]}>
                  {loc.u29.kitchenNative[active.id as keyof NonNullable<typeof loc.u29.kitchenNative>]}
                </Text>
              ) : null}
              {active.note && <Text style={ui.screenSub}>{loc.u29.ukPrefix} {active.note}</Text>}
            </View>
            <Pressable onPress={() => speakText(`Do you have a ${active.label}?`)}>
              <IconVolume size={18} color={COLORS.hobbies} />
            </Pressable>
          </View>

          <View style={styles.grid4}>
            {KITCHEN_ITEMS.map((item) => {
              const kn = loc.u29.kitchenNative?.[item.id as keyof NonNullable<typeof loc.u29.kitchenNative>];
              return (
                <Pressable
                  key={item.id}
                  style={[styles.tile, active.id === item.id && styles.active]}
                  onPress={() => { setActive(item); tapHaptic('light'); speakText(item.label); }}
                >
                  <HomeItemSvg id={item.id} size={46} />
                  <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{item.label}</Text>
                  {kn ? (
                    <Text style={[styles.tileLbl, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, lineHeight: 13 }]} numberOfLines={2}>
                      {kn}
                    </Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u29.nextDo}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u29.s1Title}</Text>
          <View style={styles.ruleBox}>
            <Text style={styles.bold}>{loc.u29.ruleBanner}</Text>
          </View>
          {DO_DOES.map((d, i) => (
            <View key={d.s} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {d.s}</Text>
              {d.opts.map((opt) => (
                <Pressable
                  key={opt}
                  style={[styles.opt, qAns[i] === opt && (opt === d.ans ? styles.active : styles.bad)]}
                  onPress={() => { setQAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === d.ans ? 'success' : 'light'); }}
                >
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !doOk && { opacity: 0.45 }]} disabled={!doOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u29.nextGot}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u29.s2Title}</Text>
          <Text style={ui.screenSub}>{loc.u29.s2Sub}</Text>
          {HAVE_GOT_QS.map((item, i) => (
            <View key={item.q} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {item.q}</Text>
              <View style={styles.row}>
                {item.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, ukAns[i] === opt && (opt === item.ans ? styles.active : styles.bad)]}
                    onPress={() => { setUkAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === item.ans ? 'success' : 'light'); }}
                  >
                    <Text style={[styles.bold, { textAlign: 'center' }]}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {ukOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.home} />
              <Text style={ui.feedbackTextOk}>{loc.u29.ukOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !ukOk && { opacity: 0.45 }]} disabled={!ukOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u29.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6 },
  bigName: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  ruleBox: { padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  bold: { fontSize: 13.2, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 72, paddingVertical: 10, paddingHorizontal: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  active: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
