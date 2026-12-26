import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { TownPlaceSvg, type PlaceId } from '../../components/TownVisuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh04Locale } from '../../i18n/curriculum/ch04.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const GAPS = [
  { s: '___ two churches in Oldtown.', opts: ['There is', 'There are'], ans: 'There are' },
  { s: '___ a swimming pool near here.', opts: ['There is', 'There are'], ans: 'There is' },
  { s: 'There ___ any factories.', opts: ["isn't", "aren't"], ans: "aren't" },
  { s: 'There ___ no airports in our village.', opts: ['is', 'are'], ans: 'are' },
];

const LITTLETON_QS = [
  { q: 'There are two schools in Littleton.', ans: false, note: 'Email says: "There are three schools."' },
  { q: 'There is a big swimming pool.', ans: true, note: 'Joanne goes there every evening!' },
  { q: 'There is a train station.', ans: false, note: '"There isn\'t an airport or a train station."' },
];

export const Unit21ThereIsAre: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh04Locale();
  const [stage, setStage] = useState(0);
  const [count, setCount] = useState(1);
  const [place, setPlace] = useState<PlaceId>('hospital');
  const [ans, setAns] = useState<Record<number, string>>({});
  const [tf, setTf] = useState<Record<number, boolean>>({});

  const label = place === 'hospital' ? 'hospital' : place === 'cafe' ? 'cafe' : 'school';
  const countLine =
    count === 0
      ? `There are no ${label}s in my town.`
      : count === 1
      ? `There is a ${label} in my town.`
      : `There are ${count} ${label}s in my town.`;

  const gapsOk = GAPS.every((g, i) => ans[i] === g.ans);
  const readingOk = LITTLETON_QS.every((q, i) => tf[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u21.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>{loc.u21.s0Title}</Text>
          <View style={styles.townBox}>
            <View style={{ flexDirection: 'row', gap: 6, minHeight: 54, alignItems: 'center' }}>
              {count === 0 ? (
                <Text style={styles.zero}>{loc.u21.zeroNone}</Text>
              ) : (
                Array.from({ length: count }).map((_, i) => (
                  <TownPlaceSvg key={i} id={place} size={50} />
                ))
              )}
            </View>
            <Text style={styles.bigLine}>{countLine}</Text>
            <Pressable style={ui.chip} onPress={() => speakText(countLine)}>
              <IconVolume size={13} color={COLORS.foundations} />
              <Text style={ui.chipText}>{loc.u21.speakBtn}</Text>
            </Pressable>
          </View>
          <View style={styles.row}>
            {[0, 1, 2, 3].map((n) => (
              <Pressable key={n} style={[styles.btn, count === n && styles.active]} onPress={() => { setCount(n); tapHaptic('light'); }}>
                <Text style={styles.bold}>{n === 0 ? loc.u21.zeroBtn : n}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.row}>
            {(['hospital', 'cafe', 'school'] as Array<'hospital' | 'cafe' | 'school'>).map((p) => (
              <Pressable key={p} style={[styles.btn, place === p && styles.active]} onPress={() => setPlace(p)}>
                <Text style={styles.bold}>{p}</Text>
                {loc.u21.placeNative?.[p] ? (
                  <Text style={{ fontSize: 10.5, color: COLORS.inkSecondary, lineHeight: 15 }}>{loc.u21.placeNative[p]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u21.nextGaps}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u21.s1Title}</Text>
          {GAPS.map((g, i) => (
            <View key={g.s} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {g.s}</Text>
              <View style={styles.row}>
                {g.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, ans[i] === opt && (opt === g.ans ? styles.active : styles.bad)]}
                    onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === g.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {gapsOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u21.gapsOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !gapsOk && { opacity: 0.45 }]} disabled={!gapsOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u21.nextReading}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <View style={styles.emailCard}>
            <Text style={styles.eyebrow}>{loc.u21.emailHeader}</Text>
            <Text style={styles.emailText}>
              “We're in Littleton and it's great! There are three schools in town and a big swimming pool. There isn't an airport or a train station, but there's a bus station.”
            </Text>
            {loc.u21.emailNative ? (
              <Text style={[ui.screenSub, { lineHeight: 19, marginTop: 4 }]}>{loc.u21.emailNative}</Text>
            ) : null}
          </View>
          {LITTLETON_QS.map((q, i) => (
            <View key={q.q} style={{ gap: 5 }}>
              <Text style={styles.bold}>{q.q}</Text>
              {loc.u21.tfNative?.[i] ? (
                <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 18 }]}>{loc.u21.tfNative[i]}</Text>
              ) : null}
              <View style={styles.row}>
                {[true, false].map((val) => (
                  <Pressable
                    key={String(val)}
                    style={[styles.btn, tf[i] === val && (val === q.ans ? styles.active : styles.bad)]}
                    onPress={() => { setTf((p) => ({ ...p, [i]: val })); tapHaptic(val === q.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.bold}>{val ? loc.u21.tfLabels.trueOpt : loc.u21.tfLabels.falseOpt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !readingOk && { opacity: 0.45 }]} disabled={!readingOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u21.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.6 },
  townBox: { alignItems: 'center', gap: 10, padding: 16, borderRadius: RADIUS.lg, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  zero: { fontSize: 15, fontWeight: '700', color: COLORS.inkTertiary },
  bigLine: { fontSize: 17.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  active: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  bold: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  emailCard: { padding: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 5 },
  emailText: { fontSize: 13.5, lineHeight: 20, color: COLORS.ink },
});
