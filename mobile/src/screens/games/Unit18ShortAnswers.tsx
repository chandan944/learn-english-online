import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const REPLIES = [
  { q: 'Are you American?', opts: ['Yes, I am.', 'Yes, I do.'], ans: 'Yes, I am.' },
  { q: 'Is your name Maisy?', opts: ["No, it isn't.", "No, it doesn't."], ans: "No, it isn't." },
  { q: 'Is this your laptop?', opts: ['Yes, it is.', 'Yes, it does.'], ans: 'Yes, it is.' },
  { q: 'Does she work in your office?', opts: ['Yes, she is.', 'Yes, she does.'], ans: 'Yes, she does.' },
  { q: 'Do you eat a big breakfast?', opts: ["No, I'm not.", "No, I don't."], ans: "No, I don't." },
];

export const Unit18ShortAnswers: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const item = REPLIES[idx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <Text style={ui.kicker}>Echo Match · {idx + 1}/{REPLIES.length} · Score {score}</Text>
      <Text style={styles.title}>Pick the matching short reply</Text>
      <Text style={ui.screenSub}>
        Rule: If the question uses “to be”, answer with “to be”. If it uses “do / does”, echo “do / does”.
      </Text>

      <Pressable style={styles.qBubble} onPress={() => speakText(item.q)}>
        <Text style={styles.qText}>{item.q}</Text>
        <IconVolume size={17} color={COLORS.foundations} />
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
                speakText(opt);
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
            Correct echo: “{item.ans}”
          </Text>
        </View>
      )}

      <Pressable
        style={[ui.btnPrimary, !picked && { opacity: 0.45 }]}
        disabled={!picked}
        onPress={() => {
          if (idx < REPLIES.length - 1) {
            setIdx((i) => i + 1);
            setPicked(null);
          } else {
            onFinish();
          }
        }}
      >
        <Text style={ui.btnPrimaryText}>
          {idx < REPLIES.length - 1 ? 'Next Question' : `Complete Unit 18 (${score}/${REPLIES.length})`}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 19, fontWeight: '700', color: COLORS.ink },
  qBubble: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: RADIUS.lg, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  qText: { fontSize: 19, fontWeight: '800', color: COLORS.ink },
  optBtn: { paddingVertical: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center' },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  optTxt: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
});
