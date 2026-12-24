import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SportSvg, type SportId } from '../../components/Chapter6Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const SORT_ITEMS: Array<{ id: SportId; label: string; ans: 'go' | 'play' }> = [
  { id: 'swimming', label: 'swimming', ans: 'go' },
  { id: 'tennis', label: 'tennis', ans: 'play' },
  { id: 'surfing', label: 'surfing', ans: 'go' },
  { id: 'soccer', label: 'soccer', ans: 'play' },
  { id: 'cycling', label: 'cycling', ans: 'go' },
  { id: 'basketball', label: 'basketball', ans: 'play' },
];

const NEWS_QS = [
  { q: 'People play baseball on Saturday mornings.', ans: false, note: 'Saturday mornings are for running!' },
  { q: 'Kids play soccer in the park on Tuesdays.', ans: true, note: 'Kids join soccer in the park every Tuesday.' },
  { q: 'Adults go swimming on Wednesday nights.', ans: true, note: 'Littleton pool is open Wednesday evenings.' },
  { q: 'There are cycling races on Sundays.', ans: false, note: 'Sundays are for golf at Littleton Club.' },
];

export const Unit37GoPlay: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [picked, setPicked] = useState<Record<string, 'go' | 'play'>>({});
  const [spell, setSpell] = useState<Record<number, string>>({});
  const [tf, setTf] = useState<Record<number, boolean>>({});

  const sortOk = SORT_ITEMS.every((s) => picked[s.id] === s.ans);
  const spellOk = spell[0] === 'running' && spell[1] === 'skating' && spell[2] === 'swimming';
  const newsOk = NEWS_QS.every((n, i) => tf[i] === n.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['37.1 go vs play (6)', '37.2 -ing Spelling', '37.3 Sports News (4)'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <View style={styles.rule}>
            <Text style={styles.bold}>GO + activity ending in -ing  ·  PLAY + ball / team game</Text>
          </View>
          {SORT_ITEMS.map((item) => (
            <View key={item.id} style={styles.vRow}>
              <SportSvg id={item.id} size={42} />
              <Text style={[styles.bold, { flex: 1 }]}>{item.label}</Text>
              {(['go', 'play'] as const).map((verb) => (
                <Pressable
                  key={verb}
                  style={[styles.pillBtn, picked[item.id] === verb && (verb === item.ans ? styles.ok : styles.bad)]}
                  onPress={() => {
                    setPicked((p) => ({ ...p, [item.id]: verb }));
                    tapHaptic(verb === item.ans ? 'success' : 'light');
                    speakText(`${verb} ${item.label}`);
                  }}
                >
                  <Text style={styles.bold}>{verb}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !sortOk && { opacity: 0.45 }]} disabled={!sortOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Gerund Spelling</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Forming “go + -ing”</Text>
          {[
            { base: 'run (double n)', opts: ['runing', 'running'], ans: 'running' },
            { base: 'skate (drop silent -e)', opts: ['skateing', 'skating'], ans: 'skating' },
            { base: 'swim (double m)', opts: ['swimming', 'swiming'], ans: 'swimming' },
          ].map((s, i) => (
            <View key={s.base} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {s.base}</Text>
              <View style={styles.row}>
                {s.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.btn, spell[i] === opt && (opt === s.ans ? styles.ok : styles.bad)]} onPress={() => { setSpell((p) => ({ ...p, [i]: opt })); tapHaptic(opt === s.ans ? 'success' : 'light'); }}>
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !spellOk && { opacity: 0.45 }]} disabled={!spellOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>Next: Littleton Sports News</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.newsBox} onPress={() => speakText('Littleton Sports Scene: Running Saturdays, Kids soccer Tuesdays, Swimming Wednesday nights, Golf on Sundays.')}>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>LITTLETON SPORTS SCENE</Text>
              <Text style={ui.screenSub}>Sat: Running · Tue: Kids soccer · Wed night: Swimming · Sun: Golf</Text>
            </View>
            <IconVolume size={17} color={COLORS.hobbies} />
          </Pressable>

          {NEWS_QS.map((q, i) => (
            <View key={q.q} style={styles.tfCard}>
              <Text style={styles.bold}>{i + 1}. {q.q}</Text>
              <View style={styles.row}>
                {[true, false].map((val) => (
                  <Pressable key={String(val)} style={[styles.btn, tf[i] === val && (val === q.ans ? styles.ok : styles.bad)]} onPress={() => { setTf((p) => ({ ...p, [i]: val })); tapHaptic(val === q.ans ? 'success' : 'light'); }}>
                    <Text style={styles.bold}>{val ? 'True' : 'False'}</Text>
                  </Pressable>
                ))}
              </View>
              {tf[i] !== undefined && <Text style={{ fontSize: 11.5, color: COLORS.inkSecondary }}>{q.note}</Text>}
            </View>
          ))}
          {newsOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Sports verbs & reading complete!</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !newsOk && { opacity: 0.45 }]} disabled={!newsOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete Unit 37</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6 },
  bold: { fontSize: 13.2, fontWeight: '700', color: COLORS.ink },
  rule: { padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  vRow: { flexDirection: 'row', alignItems: 'center', gap: 9, padding: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  pillBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADIUS.sm, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated },
  row: { flexDirection: 'row', gap: 8 },
  btn: { flex: 1, height: 38, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  newsBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  tfCard: { padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 6 },
  ok: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
