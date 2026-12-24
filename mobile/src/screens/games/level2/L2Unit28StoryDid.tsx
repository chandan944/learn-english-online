import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const STORY_QS: Array<{ icon: WordIconRef; q: string; opts: string[]; ans: string }> = [
  { icon: 'town:cinema', q: 'The movie is ___ two police officers.', opts: ['about', 'of'], ans: 'about' },
  { icon: 'subj:drama', q: 'Kahil didn\'t enjoy the show because it was ___:', opts: ['boring', 'thrilling'], ans: 'boring' },
  { icon: 'inst:saxophone', q: 'What kind of show is "Millie\'s Magic"?', opts: ['A musical', 'A horror movie'], ans: 'A musical' },
  { icon: 'subj:music', q: 'Who is the villain trying to stop Millie singing?', opts: ['Miss Graham', 'Miss Cafferty'], ans: 'Miss Cafferty' },
];

const DID_QS = [
  { s: 'Question: "Did you ___ the Taj Mahal?"', opts: ['visit', 'visited'], ans: 'visit' },
  { s: 'Match: "Did they go to Venezuela?"', opts: ['Yes, they did.', 'No, he didn\'t.'], ans: 'Yes, they did.' },
  { s: 'Rewrite: "They gave Ellie a present."', opts: ['Did they give Ellie a present?', 'Did they gave Ellie a present?'], ans: 'Did they give Ellie a present?' },
];

export const L2Unit28StoryDid: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});
  const [dAns, setDAns] = useState<Record<number, string>>({});

  const sOk = STORY_QS.every((q, i) => ans[i] === q.ans);
  const dOk = DID_QS.every((q, i) => dAns[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['L2.28 Millie\'s Magic! (4)', 'L2.29 Did Questions (3)'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.revBox} onPress={() => speakText("Millie's Magic is a wonderful musical about singing and hope. Miss Graham helps her, while Miss Cafferty is the villain.")}>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>STAGE REVIEW · MILLIE'S MAGIC!</Text>
              <Text style={ui.screenSub}>A new musical about Millie learning to sing with Miss Graham, while strict Miss Cafferty tries to stop her.</Text>
            </View>
            <IconVolume size={17} color={COLORS.town} />
          </Pressable>
          {STORY_QS.map((q, i) => (
            <View key={q.q} style={styles.vCard}>
              <IllustratedWordSvg icon={q.icon} size={46} />
              <View style={{ flex: 1, gap: 5 }}>
                <Text style={styles.bold}>{q.q}</Text>
                <View style={styles.row}>
                  {q.opts.map((opt) => (
                    <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === q.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}>
                      <Text style={styles.bold}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !sOk && { opacity: 0.45 }]} disabled={!sOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Asking About the Past</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {DID_QS.map((d, i) => (
            <View key={d.s} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {d.s}</Text>
              {d.opts.map((opt) => (
                <Pressable key={opt} style={[styles.opt, dAns[i] === opt && (opt === d.ans ? styles.ok : styles.bad)]} onPress={() => { setDAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === d.ans ? 'success' : 'light'); }}>
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          {dOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Culture opinions & "Did...?" mastered!</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !dOk && { opacity: 0.45 }]} disabled={!dOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete L2 Units 28–29</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.town, letterSpacing: 0.5 },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  revBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.townSoft, borderWidth: 1, borderColor: COLORS.townBorder },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', gap: 7 },
  btn: { flex: 1, height: 36, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
