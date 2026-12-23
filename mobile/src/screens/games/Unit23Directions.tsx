import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { DirectionsMapSvg } from '../../components/TownVisuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type RouteKey = 'cafe' | 'station' | 'hospital' | 'hotel';

const ROUTES: Array<{ id: RouteKey; label: string; guide: string }> = [
  { id: 'cafe', label: 'Cafe', guide: 'Take the first right. The cafe is on the left.' },
  { id: 'station', label: 'Station', guide: 'Take the second right. The station is on the left.' },
  { id: 'hospital', label: 'Hospital', guide: 'Take the second left. The hospital is on the right.' },
  { id: 'hotel', label: 'Hotel', guide: 'Take the first left. The hotel is on the right.' },
];

const PREPS = [
  { word: 'next to', note: 'Right beside a building' },
  { word: 'opposite', note: 'Across the street from' },
  { word: 'between', note: 'In the middle of two places' },
  { word: 'on the corner', note: 'Where two streets meet' },
  { word: 'behind', note: 'At the back of a place' },
  { word: 'in front of', note: 'Facing the entrance' },
];

export const Unit23Directions: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [route, setRoute] = useState<RouteKey>('cafe');
  const [quizAns, setQuizAns] = useState<string | null>(null);
  const [negAns, setNegAns] = useState<string | null>(null);

  const active = ROUTES.find((r) => r.id === route)!;

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['23.1 Live Street Map', '23.2 Positions (6)', '23.3 Don\'t!'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>Tap a destination to trace directions</Text>
          <DirectionsMapSvg route={route} />
          <View style={styles.guideCard}>
            <Text style={styles.bold}>{active.guide}</Text>
            <Pressable onPress={() => speakText(active.guide)}>
              <IconVolume size={17} color={COLORS.town} />
            </Pressable>
          </View>
          <View style={styles.row}>
            {ROUTES.map((r) => (
              <Pressable
                key={r.id}
                style={[styles.btn, route === r.id && styles.active]}
                onPress={() => { setRoute(r.id); tapHaptic('light'); speakText(r.guide); }}
              >
                <Text style={styles.btnTxt}>{r.label}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Direction Words</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Where is it?</Text>
          <View style={styles.grid2}>
            {PREPS.map((p) => (
              <Pressable key={p.word} style={styles.prepCard} onPress={() => { tapHaptic('light'); speakText(p.word); }}>
                <Text style={styles.bold}>{p.word}</Text>
                <Text style={ui.screenSub}>{p.note}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.bold}>Quiz: The post office is ___ the cafe and supermarket.</Text>
          <View style={styles.row}>
            {['opposite', 'between', 'behind'].map((opt) => (
              <Pressable
                key={opt}
                style={[styles.btn, quizAns === opt && (opt === 'between' ? styles.active : styles.bad)]}
                onPress={() => { setQuizAns(opt); tapHaptic(opt === 'between' ? 'success' : 'light'); }}
              >
                <Text style={styles.btnTxt}>{opt}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={[ui.btnPrimary, quizAns !== 'between' && { opacity: 0.45 }]} disabled={quizAns !== 'between'} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>Next: Negative Imperatives</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>Add “Do not / Don't” before a base verb</Text>
          <Pressable style={styles.guideCard} onPress={() => speakText("Don't turn right. Don't eat that cake.")}>
            <Text style={styles.bold}>Don't turn right!  /  Do not sit there.</Text>
            <IconVolume size={17} color={COLORS.questions} />
          </Pressable>
          <Text style={styles.bold}>Make negative: “Take the first left.”</Text>
          <View style={{ gap: 7 }}>
            {["Not take the first left.", "Don't take the first left.", "Doesn't take the first left."].map((opt) => (
              <Pressable
                key={opt}
                style={[styles.opt, negAns === opt && (opt === "Don't take the first left." ? styles.active : styles.bad)]}
                onPress={() => { setNegAns(opt); tapHaptic(opt.startsWith("Don't") ? 'success' : 'light'); }}
              >
                <Text style={styles.bold}>{opt}</Text>
              </Pressable>
            ))}
          </View>
          {negAns === "Don't take the first left." && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Exact negative imperative!</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, negAns !== "Don't take the first left." && { opacity: 0.45 }]} disabled={negAns !== "Don't take the first left."} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete Unit 23</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  guideCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  bold: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink, flex: 1 },
  row: { flexDirection: 'row', gap: 6 },
  btn: { flex: 1, height: 40, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.ink },
  active: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  prepCard: { width: '48.6%', padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 2 },
  opt: { paddingVertical: 12, paddingHorizontal: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
});
