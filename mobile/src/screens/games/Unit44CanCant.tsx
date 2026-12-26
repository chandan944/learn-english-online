import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AbilitySvg, type AbilityId } from '../../components/Chapter7Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh07Locale } from '../../i18n/curriculum/ch07.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const RULES: Array<{ id: AbilityId; s: string; opts: string[]; ans: string }> = [
  { id: 'ski', s: 'She ___ ski down the mountain.', opts: ['can', 'cans'], ans: 'can' },
  { id: 'fly', s: 'They ___ fly an airplane.', opts: ["can't", "don't can"], ans: "can't" },
  { id: 'swim', s: '___ you swim under water?', opts: ['Do can', 'Can'], ans: 'Can' },
  { id: 'cook', s: 'Can Mark cook? (no)', opts: ["No, he can't.", "No, he doesn't."], ans: "No, he can't." },
];

export const Unit44CanCant: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh07Locale();
  const [stage, setStage] = useState(0);
  const [canDo, setCanDo] = useState(true);
  const [skill, setSkill] = useState<AbilityId>('drive');
  const [ans, setAns] = useState<Record<number, string>>({});

  const line = canDo ? `I can ${skill}.` : `I cannot / can't ${skill}.`;
  const allOk = RULES.every((r, i) => ans[i] === r.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u44.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u44.s0Title}</Text>
          <View style={styles.demoBox}>
            <AbilitySvg id={skill} size={64} />
            <Text style={styles.big}>{line}</Text>
            {loc.u44.skillsNative?.[skill] ? (
              <Text style={[ui.screenSub, { textAlign: 'center', lineHeight: 19 }]}>{loc.u44.skillsNative[skill]}</Text>
            ) : null}
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Pressable style={[ui.chip, canDo && ui.chipActive]} onPress={() => { setCanDo(true); speakText(`I can ${skill}`); }}>
                <Text style={[ui.chipText, canDo && ui.chipTextActive]}>can</Text>
              </Pressable>
              <Pressable style={[ui.chip, !canDo && ui.chipActive]} onPress={() => { setCanDo(false); speakText(`I can't ${skill}`); }}>
                <Text style={[ui.chipText, !canDo && ui.chipTextActive]}>cannot / can't</Text>
              </Pressable>
            </View>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {(['drive', 'ride', 'paint', 'sing', 'dance'] as AbilityId[]).map((a) => (
              <Pressable key={a} style={[ui.chip, skill === a && ui.chipActive]} onPress={() => setSkill(a)}>
                <Text style={[ui.chipText, skill === a && ui.chipTextActive]}>{a}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u44.nextFix}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {RULES.map((r, i) => (
            <View key={r.s} style={styles.vCard}>
              <AbilitySvg id={r.id} size={44} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.bold, { flex: 1, minWidth: 0 }]}>{r.s}</Text>
                  <Pressable onPress={() => speakText(r.ans)}>
                    <IconVolume size={15} color={COLORS.abilities} />
                  </Pressable>
                </View>
                {loc.u44.ruleNative?.[i] ? (
                  <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 17 }]}>{loc.u44.ruleNative[i]}</Text>
                ) : null}
                <View style={styles.row}>
                  {r.opts.map((opt) => (
                    <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === r.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === r.ans ? 'success' : 'light'); }}>
                      <Text style={styles.bold}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u44.allOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u44.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  big: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  demoBox: { alignItems: 'center', gap: 10, padding: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.abilitiesSoft, borderWidth: 1, borderColor: COLORS.abilitiesBorder },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 72, minHeight: 38, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.abilities, backgroundColor: COLORS.abilitiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
