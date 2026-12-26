import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { InstrumentSvg, SportSvg } from '../../components/Chapter6Visuals';
import { FoodItemSvg } from '../../components/HomeFoodVisuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh06Locale } from '../../i18n/curriculum/ch06.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const FIX_QS = [
  { s: 'US/UK spelling:', opts: ['favorite (US) / favourite (UK)', 'favrit (US) / favrite (UK)'], ans: 'favorite (US) / favourite (UK)' },
  { s: 'Question form:', opts: ["What's your favorite food?", "What favorite is food yours?"], ans: "What's your favorite food?" },
  { s: 'With "like best":', opts: ['Which cafe do you like best?', 'Which cafe you like most best?'], ans: 'Which cafe do you like best?' },
  { s: 'Cafe Stanton review:', opts: ['Stanton has the best coffee.', 'Stanton has the goodest coffee.'], ans: 'Stanton has the best coffee.' },
];

export const Unit42Favorite: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh06Locale();
  const [stage, setStage] = useState(0);
  const [food, setFood] = useState<'pizza' | 'burger' | 'salad'>('burger');
  const [sport, setSport] = useState<'tennis' | 'soccer' | 'swimming'>('tennis');
  const [music, setMusic] = useState<'jazz' | 'rock' | 'classical'>('jazz');
  const [ans, setAns] = useState<Record<number, string>>({});

  const podiumLine = `My favorite food is ${food === 'pizza' ? 'pasta' : food}, my favorite sport is ${sport}, and I love ${music} music best.`;
  const allOk = FIX_QS.every((f, i) => ans[i] === f.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u42.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u42.s0Title}</Text>
          <View style={styles.podiumBox}>
            <View style={{ flexDirection: 'row', gap: 12, justifyContent: 'center' }}>
              <FoodItemSvg id={food === 'pizza' ? 'pasta' : food} size={56} />
              <SportSvg id={sport} size={56} />
              <InstrumentSvg id={music === 'jazz' ? 'saxophone' : music === 'rock' ? 'electric_guitar' : 'violin'} size={56} />
            </View>
            <Text style={styles.bold}>{podiumLine}</Text>
            <Pressable style={ui.chip} onPress={() => speakText(podiumLine)}>
              <IconVolume size={13} color={COLORS.hobbies} />
              <Text style={ui.chipText}>{loc.u42.speakTop3}</Text>
            </Pressable>
          </View>

          <View style={styles.row}>
            {(['burger', 'pizza', 'salad'] as const).map((f) => {
              const key = f === 'pizza' ? 'pasta' : f;
              return (
                <Pressable key={f} style={[styles.btn, food === f && styles.ok]} onPress={() => setFood(f)}>
                  <Text style={styles.bold}>{key}</Text>
                  {loc.u42.picksNative?.[key] ? (
                    <Text style={{ fontSize: 10, color: COLORS.inkSecondary, lineHeight: 14 }}>{loc.u42.picksNative[key]}</Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
          <View style={styles.row}>
            {(['tennis', 'soccer', 'swimming'] as const).map((s) => (
              <Pressable key={s} style={[styles.btn, sport === s && styles.ok]} onPress={() => setSport(s)}>
                <Text style={styles.bold}>{s}</Text>
                {loc.u42.picksNative?.[s] ? (
                  <Text style={{ fontSize: 10, color: COLORS.inkSecondary, lineHeight: 14 }}>{loc.u42.picksNative[s]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <View style={styles.row}>
            {(['jazz', 'rock', 'classical'] as const).map((m) => (
              <Pressable key={m} style={[styles.btn, music === m && styles.ok]} onPress={() => setMusic(m)}>
                <Text style={styles.bold}>{m}</Text>
                {loc.u42.picksNative?.[m] ? (
                  <Text style={{ fontSize: 10, color: COLORS.inkSecondary, lineHeight: 14 }}>{loc.u42.picksNative[m]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u42.nextRules}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u42.s1Title}</Text>
          {FIX_QS.map((f, i) => (
            <View key={f.s} style={{ gap: 5 }}>
              <Text style={styles.eyebrow}>{loc.u42.fixLabels[i] ?? f.s}</Text>
              {f.opts.map((opt) => (
                <Pressable key={opt} style={[styles.opt, ans[i] === opt && (opt === f.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === f.ans ? 'success' : 'light'); }}>
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u42.allOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u42.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies },
  bold: { fontSize: 13.2, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  podiumBox: { alignItems: 'center', gap: 10, padding: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
