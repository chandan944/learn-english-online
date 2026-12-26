import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh04Locale } from '../../i18n/curriculum/ch04.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const CHOICES = [
  { s: 'Lu reads books ___ magazines.', opts: ['and', 'but'], ans: 'and' },
  { s: 'I work every weekday, ___ not on weekends.', opts: ['and', 'but'], ans: 'but' },
  { s: 'There is a cinema, ___ no theater.', opts: ['and', 'but'], ans: 'but' },
  { s: "There isn't a gym, ___ there is a pool.", opts: ['and', 'but'], ans: 'but' },
  { s: 'Jim is a husband ___ a father.', opts: ['and', 'but'], ans: 'and' },
];

const COMMA_CHECK = [
  { a: 'There are hotels and bars and stores.', b: 'There are hotels, bars, and stores.', ans: 'b' },
  { a: 'Sam eats breakfast, lunch, and dinner.', b: 'Sam eats, breakfast lunch and dinner.', ans: 'a' },
  { a: 'There is a pencil, a bag, and a cell phone.', b: 'There is a pencil, a bag and, a cell phone.', ans: 'a' },
];

export const Unit24AndBut: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh04Locale();
  const [stage, setStage] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});
  const [commas, setCommas] = useState<Record<number, string>>({});

  const allChoicesOk = CHOICES.every((c, i) => ans[i] === c.ans);
  const allCommasOk = COMMA_CHECK.every((c, i) => commas[i] === c.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u24.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.ruleBox} onPress={() => speakText("There's a hotel, but there isn't a store.")}>
            <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
              <Text style={styles.eyebrow}>{loc.u24.ruleTag}</Text>
              <Text style={styles.bold}>There's a library and a cafe, but there isn't a bank.</Text>
              {loc.u24.ruleExNative ? (
                <Text style={[ui.screenSub, { lineHeight: 19 }]}>{loc.u24.ruleExNative}</Text>
              ) : null}
            </View>
            <IconVolume size={17} color={COLORS.questions} />
          </Pressable>
          {CHOICES.map((c, i) => (
            <View key={c.s} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {c.s}</Text>
              <View style={styles.row}>
                {c.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, ans[i] === opt && (opt === c.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === c.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allChoicesOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u24.all5Ok}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allChoicesOk && { opacity: 0.45 }]} disabled={!allChoicesOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u24.nextCommas}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u24.s1Title}</Text>
          <Text style={ui.screenSub}>{loc.u24.s1Rule}</Text>
          {COMMA_CHECK.map((c, i) => (
            <View key={c.a} style={{ gap: 6 }}>
              {[
                { key: 'a', txt: c.a },
                { key: 'b', txt: c.b },
              ].map((opt) => (
                <Pressable
                  key={opt.key}
                  style={[styles.opt, commas[i] === opt.key && (opt.key === c.ans ? styles.ok : styles.bad)]}
                  onPress={() => { setCommas((p) => ({ ...p, [i]: opt.key })); tapHaptic(opt.key === c.ans ? 'success' : 'light'); }}
                >
                  <Text style={styles.bold}>{opt.txt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !allCommasOk && { opacity: 0.45 }]} disabled={!allCommasOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u24.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.questions, letterSpacing: 0.6 },
  ruleBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.questionsSoft, borderWidth: 1, borderColor: COLORS.questionsBorder },
  bold: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 40, paddingVertical: 8, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  opt: { paddingVertical: 11, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
