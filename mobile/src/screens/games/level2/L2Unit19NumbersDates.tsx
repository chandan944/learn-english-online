import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { speakText, tapHaptic } from '../../../core/adapters';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const BIG_NUMS = [
  { digits: '2,876', words: 'two thousand, eight hundred and seventy-six' },
  { digits: '54,041', words: 'fifty-four thousand and forty-one' },
  { digits: '296,308', words: 'two hundred and ninety-six thousand, three hundred and eight' },
  { digits: '1,098,283', words: 'one million, ninety-eight thousand, two hundred and eighty-three' },
];

const DATE_QS = [
  { q: 'Never add -s to hundred/thousand/million with numbers:', opts: ['two hundred', 'two hundreds'], ans: 'two hundred' },
  { q: 'Say US date "May 10":', opts: ['May tenth', 'May ten'], ans: 'May tenth' },
  { q: 'Birth year "1975":', opts: ['nineteen seventy-five', 'one thousand nine seven five'], ans: 'nineteen seventy-five' },
  { q: 'Time before now: "She arrived two hours ___."', opts: ['ago', 'before ago'], ans: 'ago' },
];

export const L2Unit19NumbersDates: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [num, setNum] = useState(BIG_NUMS[0]);
  const [ukDate, setUkDate] = useState(false);
  const [ans, setAns] = useState<Record<number, string>>({});

  const allOk = DATE_QS.every((d, i) => ans[i] === d.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['L2.19 Large Numbers', 'L2.20-21 Dates & Ago (4)'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>Saying Large Numbers Aloud</Text>
          <View style={styles.numCard}>
            <Text style={styles.bigDigits}>{num.digits}</Text>
            <Text style={styles.wordOut}>{num.words}</Text>
            <Pressable style={ui.chip} onPress={() => speakText(num.words)}>
              <IconVolume size={14} color={COLORS.town} />
              <Text style={ui.chipText}>Hear Number</Text>
            </Pressable>
          </View>
          <View style={styles.grid2}>
            {BIG_NUMS.map((b) => (
              <Pressable key={b.digits} style={[styles.tile, num.digits === b.digits && styles.ok]} onPress={() => { setNum(b); tapHaptic('light'); speakText(b.words); }}>
                <Text style={styles.bold}>{b.digits}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Dates, Months & "ago"</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.dateBanner} onPress={() => { setUkDate((v) => !v); speakText(ukDate ? 'His meeting is on May tenth.' : 'His meeting is on the tenth of May.'); }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>{ukDate ? 'UK DATE STYLE (TAP TO SWITCH)' : 'US DATE STYLE (TAP TO SWITCH)'}</Text>
              <Text style={styles.bold}>
                {ukDate ? 'His meeting is on the 10th of May.' : 'His meeting is on May 10.'}
              </Text>
            </View>
            <IconVolume size={17} color={COLORS.questions} />
          </Pressable>

          {DATE_QS.map((d, i) => (
            <View key={d.q} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {d.q}</Text>
              <View style={styles.row}>
                {d.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === d.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === d.ans ? 'success' : 'light'); }}>
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Large numbers, calendar & dates complete!</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete L2 Units 19–21</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.questions, letterSpacing: 0.5 },
  bigDigits: { fontSize: 28, fontWeight: '800', color: COLORS.town, letterSpacing: -0.5 },
  wordOut: { fontSize: 14, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  numCard: { alignItems: 'center', gap: 9, padding: 16, borderRadius: RADIUS.lg, backgroundColor: COLORS.townSoft, borderWidth: 1, borderColor: COLORS.townBorder },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { width: '48%', paddingVertical: 12, alignItems: 'center', borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  dateBanner: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.questionsSoft, borderWidth: 1, borderColor: COLORS.questionsBorder },
  row: { flexDirection: 'row', gap: 7 },
  btn: { flex: 1, minHeight: 37, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
