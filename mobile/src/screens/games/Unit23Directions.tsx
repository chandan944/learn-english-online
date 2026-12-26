import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { DirectionsMapSvg } from '../../components/TownVisuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh04Locale } from '../../i18n/curriculum/ch04.localized';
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
  const loc = useCh04Locale();
  const [stage, setStage] = useState(0);
  const [route, setRoute] = useState<RouteKey>('cafe');
  const [quizAns, setQuizAns] = useState<string | null>(null);
  const [negAns, setNegAns] = useState<string | null>(null);

  const active = ROUTES.find((r) => r.id === route)!;

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u23.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u23.s0Title}</Text>
          <DirectionsMapSvg route={route} />
          <View style={styles.guideCard}>
            <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
              <Text style={styles.bold}>{active.guide}</Text>
              {loc.u23.routes[route].guideNative ? (
                <Text style={[ui.screenSub, { lineHeight: 19 }]}>{loc.u23.routes[route].guideNative}</Text>
              ) : null}
            </View>
            <Pressable onPress={() => speakText(active.guide)}>
              <IconVolume size={17} color={COLORS.town} />
            </Pressable>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {ROUTES.map((r) => (
              <Pressable
                key={r.id}
                style={[styles.routeBtn, route === r.id && styles.active]}
                onPress={() => { setRoute(r.id); tapHaptic('light'); speakText(r.guide); }}
              >
                <Text style={styles.btnTxt}>{loc.u23.routes[r.id].label}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u23.nextDirs}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u23.s1Title}</Text>
          <View style={styles.grid2}>
            {PREPS.map((p) => (
              <Pressable key={p.word} style={styles.prepCard} onPress={() => { tapHaptic('light'); speakText(p.word); }}>
                <Text style={styles.bold}>{p.word}</Text>
                <Text style={ui.screenSub}>{loc.u23.preps[p.word as keyof typeof loc.u23.preps]?.note ?? p.note}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.bold}>{loc.u23.quizPrompt}</Text>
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
            <Text style={ui.btnPrimaryText}>{loc.u23.nextNeg}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u23.s2Title}</Text>
          <Pressable style={styles.guideCard} onPress={() => speakText("Don't turn right. Don't eat that cake.")}>
            <Text style={[styles.bold, { flex: 1, minWidth: 0 }]}>Don't turn right!  /  Do not sit there.</Text>
            <IconVolume size={17} color={COLORS.questions} />
          </Pressable>
          <Text style={styles.bold}>{loc.u23.makeNegPrompt}</Text>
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
              <Text style={ui.feedbackTextOk}>{loc.u23.negOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, negAns !== "Don't take the first left." && { opacity: 0.45 }]} disabled={negAns !== "Don't take the first left."} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u23.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  guideCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  bold: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  btn: { flex: 1, minWidth: 72, minHeight: 40, paddingVertical: 8, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  routeBtn: { width: '47.5%', minHeight: 40, paddingVertical: 8, paddingHorizontal: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  active: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  prepCard: { width: '47.5%', padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 2 },
  opt: { paddingVertical: 12, paddingHorizontal: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
});
