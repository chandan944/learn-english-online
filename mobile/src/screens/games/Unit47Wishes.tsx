import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { HobbySvg } from '../../components/Chapter6Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh07Locale } from '../../i18n/curriculum/ch07.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const WISH_QS = [
  { s: '“Would you like to go to India?”', opts: ['Yes, I would.', 'Yes, I do.'], ans: 'Yes, I would.' },
  { s: 'Short form of “I would like to climb a mountain”:', opts: ["I'd like to climb a mountain.", "I'll like to climb a mountain."], ans: "I'd like to climb a mountain." },
  { s: 'Present desire / want:', opts: ['She wants a new camera.', 'She would wants a new camera.'], ans: 'She wants a new camera.' },
  { s: 'Negative with "would not":', opts: ["I wouldn't like to live in Alaska.", "I don't would like to live there."], ans: "I wouldn't like to live in Alaska." },
];

export const Unit47Wishes: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh07Locale();
  const [stage, setStage] = useState(0);
  const [shortForm, setShortForm] = useState(true);
  const [dream, setDream] = useState<'travel' | 'camping' | 'cook'>('travel');
  const [ans, setAns] = useState<Record<number, string>>({});

  const phrase =
    dream === 'travel'
      ? shortForm
        ? "I'd like to travel to Japan."
        : 'I would like to travel to Japan.'
      : dream === 'camping'
      ? shortForm
        ? "I'd like to go camping."
        : 'I would like to go camping.'
      : shortForm
      ? "I'd like to cook Italian pasta."
      : 'I would like to cook Italian pasta.';

  const allOk = WISH_QS.every((w, i) => ans[i] === w.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u47.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u47.s0Title}</Text>
          <View style={styles.wishBox}>
            <HobbySvg id={dream} size={64} />
            <Text style={styles.big}>{phrase}</Text>
            {loc.u47.dreamsNative?.[dream]?.line ? (
              <Text style={[ui.screenSub, { textAlign: 'center', lineHeight: 19 }]}>{loc.u47.dreamsNative[dream].line}</Text>
            ) : null}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
              <Pressable style={ui.chip} onPress={() => setShortForm((v) => !v)}>
                <Text style={ui.chipText}>{shortForm ? loc.u47.showFullBtn : loc.u47.foldShortBtn}</Text>
              </Pressable>
              <Pressable style={ui.chip} onPress={() => speakText(phrase)}>
                <IconVolume size={13} color={COLORS.town} />
                <Text style={ui.chipText}>{loc.u47.hearBtn}</Text>
              </Pressable>
            </View>
          </View>
          <View style={styles.row}>
            {(['travel', 'camping', 'cook'] as const).map((d) => (
              <Pressable key={d} style={[styles.btn, dream === d && styles.ok]} onPress={() => setDream(d)}>
                <Text style={styles.bold}>{d}</Text>
                {loc.u47.dreamsNative?.[d]?.pill ? (
                  <Text style={{ fontSize: 10, color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 14 }}>{loc.u47.dreamsNative[d].pill}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u47.nextCheck}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {WISH_QS.map((w, i) => (
            <View key={w.s} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {loc.u47.wishQPrompts[i] ?? w.s}</Text>
              {w.opts.map((opt) => (
                <Pressable key={opt} style={[styles.opt, ans[i] === opt && (opt === w.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === w.ans ? 'success' : 'light'); }}>
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u47.allOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u47.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  big: { fontSize: 17, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  bold: { fontSize: 13.2, fontWeight: '700', color: COLORS.ink },
  wishBox: { alignItems: 'center', gap: 10, padding: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.townSoft, borderWidth: 1, borderColor: COLORS.townBorder },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
