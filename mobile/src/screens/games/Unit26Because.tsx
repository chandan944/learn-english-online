import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const REASONS = [
  { main: 'I work in a theater because', opts: ["I'm an actor.", "she's a farmer.", "it's quiet."], ans: "I'm an actor." },
  { main: 'She lives on a farm because', opts: ["they're students.", "she's a farmer.", "you're busy."], ans: "she's a farmer." },
  { main: 'She works in a hotel because', opts: ["she's a receptionist.", "I'm a gardener.", "we're teachers."], ans: "she's a receptionist." },
  { main: 'We work with children because', opts: ["they're students.", "we're teachers.", "you're busy."], ans: "we're teachers." },
  { main: 'My parents go to the countryside because', opts: ["it's quiet.", "I'm an actor.", "she's a farmer."], ans: "it's quiet." },
];

export const Unit26Because: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const item = REASONS[idx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <Text style={ui.kicker}>Cause & Reason · {idx + 1}/{REASONS.length} · Score {score}</Text>
      <Text style={styles.title}>Connect the reason using “because”</Text>
      <Text style={ui.screenSub}>Use “because” to answer Why? and join a result to its reason.</Text>

      <Pressable style={styles.hero} onPress={() => speakText(`${item.main} ${picked ?? ''}`)}>
        <Text style={styles.main}>{item.main} {picked ?? '___'}</Text>
        <IconVolume size={17} color={COLORS.town} />
      </Pressable>

      <View style={{ gap: 8 }}>
        {item.opts.map((opt) => (
          <Pressable
            key={opt}
            style={[
              styles.optBtn,
              picked === opt && (opt === item.ans ? styles.ok : styles.bad),
            ]}
            onPress={() => {
              if (picked) return;
              setPicked(opt);
              if (opt === item.ans) {
                setScore((s) => s + 1);
                tapHaptic('success');
                speakText(`${item.main} ${opt}`);
              } else {
                tapHaptic('light');
              }
            }}
          >
            <Text style={styles.optTxt}>{opt}</Text>
          </Pressable>
        ))}
      </View>

      {picked && (
        <View style={picked === item.ans ? ui.feedbackOk : ui.feedbackWarn}>
          <IconCheck size={14} color={picked === item.ans ? COLORS.foundations : COLORS.questions} />
          <Text style={picked === item.ans ? ui.feedbackTextOk : ui.feedbackTextWarn}>
            “{item.main} {item.ans}”
          </Text>
        </View>
      )}

      <Pressable
        style={[ui.btnPrimary, !picked && { opacity: 0.45 }]}
        disabled={!picked}
        onPress={() => {
          if (idx < REASONS.length - 1) {
            setIdx((i) => i + 1);
            setPicked(null);
          } else {
            onFinish();
          }
        }}
      >
        <Text style={ui.btnPrimaryText}>
          {idx < REASONS.length - 1 ? 'Next Reason' : `Complete Unit 26 (All of Ch. 4! · ${score}/${REASONS.length})`}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: 15, borderRadius: RADIUS.lg, backgroundColor: COLORS.townSoft, borderWidth: 1, borderColor: COLORS.townBorder },
  main: { fontSize: 16.5, fontWeight: '700', color: COLORS.ink, flex: 1 },
  optBtn: { paddingVertical: 13, paddingHorizontal: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  optTxt: { fontSize: 14.5, fontWeight: '700', color: COLORS.ink },
});
