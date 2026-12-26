import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FrequencyMeterSvg, HobbySvg, SportSvg } from '../../components/Chapter6Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh06Locale } from '../../i18n/curriculum/ch06.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const LEVELS = [
  { label: 'Always', pct: 100, line: 'I always go running before work.' },
  { label: 'Usually', pct: 80, line: 'I usually play tennis on Fridays.' },
  { label: 'Often', pct: 65, line: 'We often go hiking at the weekend.' },
  { label: 'Sometimes', pct: 40, line: 'She sometimes bakes on Sundays.' },
  { label: 'Never', pct: 0, line: 'He is never late for dinner.' },
];

const ORDER_QS = [
  { s: 'Rule: BEFORE main verb, AFTER "to be"', opts: ['He always plays soccer.', 'He plays always soccer.'], ans: 'He always plays soccer.' },
  { s: 'With verb "to be" (is / are)', opts: ['They always are happy.', 'They are always happy.'], ans: 'They are always happy.' },
  { s: 'Question form with "How often"', opts: ['How often do you swim?', 'How often swim you?'], ans: 'How often do you swim?' },
  { s: 'Negative with "never" (no double negative)', opts: ['She never eats meat.', "She doesn't never eat meat."], ans: 'She never eats meat.' },
];

const PEOPLE = [
  { name: 'Nico', hobby: 'cook' as const, q: 'Nico often cooks.', opts: ['often', 'never'], ans: 'often' },
  { name: 'Meg', hobby: 'read' as const, q: 'Meg ___ reads before bed.', opts: ['always', 'never'], ans: 'always' },
  { name: 'Carrie', hobby: 'yoga' as const, q: 'Carrie does yoga twice a week.', opts: ['sometimes', 'never'], ans: 'sometimes' },
];

export const Unit39FreeTime: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh06Locale();
  const [stage, setStage] = useState(0);
  const [lvl, setLvl] = useState(LEVELS[0]);
  const [orders, setOrders] = useState<Record<number, string>>({});
  const [pAns, setPAns] = useState<Record<number, string>>({});

  const ordersOk = ORDER_QS.every((o, i) => orders[i] === o.ans);
  const peopleOk = PEOPLE.every((p, i) => pAns[i] === p.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u39.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u39.s0Title}</Text>
          <FrequencyMeterSvg level={lvl.pct} label={lvl.label} />
          <View style={styles.sayBox}>
            <SportSvg id="running" size={44} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.bold}>{lvl.line}</Text>
              {loc.u39.freqNative?.[lvl.label] ? (
                <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 18 }]}>{loc.u39.freqNative[lvl.label]}</Text>
              ) : null}
            </View>
            <Pressable onPress={() => speakText(lvl.line)}>
              <IconVolume size={17} color={COLORS.hobbies} />
            </Pressable>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {LEVELS.map((l) => (
              <Pressable key={l.label} style={[ui.chip, lvl.label === l.label && ui.chipActive]} onPress={() => { setLvl(l); tapHaptic('light'); speakText(l.line); }}>
                <Text style={[ui.chipText, lvl.label === l.label && ui.chipTextActive]}>{l.label} ({l.pct}%)</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u39.nextOrder}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u39.s1Title}</Text>
          {ORDER_QS.map((o, i) => (
            <View key={o.s} style={{ gap: 5 }}>
              <Text style={styles.eyebrow}>{loc.u39.orderHints[i] ?? o.s}</Text>
              {o.opts.map((opt) => (
                <Pressable key={opt} style={[styles.opt, orders[i] === opt && (opt === o.ans ? styles.ok : styles.bad)]} onPress={() => { setOrders((p) => ({ ...p, [i]: opt })); tapHaptic(opt === o.ans ? 'success' : 'light'); }}>
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !ordersOk && { opacity: 0.45 }]} disabled={!ordersOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u39.nextPeople}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u39.s2Title}</Text>
          {PEOPLE.map((p, i) => (
            <View key={p.name} style={styles.vRow}>
              <HobbySvg id={p.hobby} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{p.name}: {p.q}</Text>
                {loc.u39.peopleQNative?.[i] ? (
                  <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 17 }]}>{loc.u39.peopleQNative[i]}</Text>
                ) : null}
                <View style={styles.row}>
                  {p.opts.map((opt) => (
                    <Pressable key={opt} style={[styles.btn, pAns[i] === opt && (opt === p.ans ? styles.ok : styles.bad)]} onPress={() => { setPAns((prev) => ({ ...prev, [i]: opt })); tapHaptic(opt === p.ans ? 'success' : 'light'); }}>
                      <Text style={styles.bold}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
          {peopleOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u39.peopleOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !peopleOk && { opacity: 0.45 }]} disabled={!peopleOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u39.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10.5, fontWeight: '700', color: COLORS.hobbies },
  bold: { fontSize: 13.2, fontWeight: '700', color: COLORS.ink },
  sayBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  vRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 38, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
