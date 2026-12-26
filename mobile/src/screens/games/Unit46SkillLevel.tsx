import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AbilitySvg, SkillBarSvg } from '../../components/Chapter7Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh07Locale } from '../../i18n/curriculum/ch07.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const LEVELS: Array<{ lv: 1 | 2 | 3 | 4 | 5; mod: string; line: string }> = [
  { lv: 5, mod: 'very well', line: 'She can paint very well.' },
  { lv: 4, mod: 'well', line: 'He can drive well.' },
  { lv: 3, mod: 'quite well', line: 'I can cook quite well.' },
  { lv: 2, mod: 'not very well', line: 'He cannot sing very well.' },
  { lv: 1, mod: 'not at all', line: 'I cannot ski at all.' },
];

const CHECKS = [
  { q: 'Modifier placement: "She can swim ___"', opts: ['very well', 'well very'], ans: 'very well' },
  { q: 'With negative "cannot / can\'t": "I can\'t dance ___."', opts: ['at all', 'very much no'], ans: 'at all' },
  { q: 'Middle skill level:', opts: ['quite well', 'very bad'], ans: 'quite well' },
];

export const Unit46SkillLevel: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh07Locale();
  const [stage, setStage] = useState(0);
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});

  const cur = LEVELS[idx];
  const allOk = CHECKS.every((c, i) => ans[i] === c.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u46.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u46.s0Title}</Text>
          <SkillBarSvg level={cur.lv} label={cur.mod.toUpperCase()} />
          <View style={styles.sayBox}>
            <AbilitySvg id="paint" size={44} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.bold}>{cur.line}</Text>
              {loc.u46.modNative?.[cur.mod] ? (
                <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 18 }]}>{loc.u46.modNative[cur.mod]}</Text>
              ) : null}
            </View>
            <Pressable onPress={() => speakText(cur.line)}>
              <IconVolume size={17} color={COLORS.abilities} />
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {LEVELS.map((l, i) => (
              <Pressable key={l.mod} style={[ui.chip, idx === i && ui.chipActive]} onPress={() => { setIdx(i); tapHaptic('light'); speakText(l.line); }}>
                <Text style={[ui.chipText, idx === i && ui.chipTextActive]}>{l.mod}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u46.nextRules}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {CHECKS.map((c, i) => (
            <View key={c.q} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {loc.u46.checksPrompts[i] ?? c.q}</Text>
              <View style={styles.row}>
                {c.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === c.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === c.ans ? 'success' : 'light'); }}>
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u46.allOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u46.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  bold: { fontSize: 13.2, fontWeight: '700', color: COLORS.ink },
  sayBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 40, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.abilities, backgroundColor: COLORS.abilitiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
