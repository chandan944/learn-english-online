import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { PeaksCompareSvg } from '../../../components/Level2Wave2Svg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const SUP_QS: Array<{ icon: WordIconRef; q: string; opts: string[]; ans: string }> = [
  { icon: 'atlas:elephant', q: 'The African elephant is ___ animal on land.', opts: ['the heavyest', 'the heaviest'], ans: 'the heaviest' },
  { icon: 'atlas:whale', q: 'Blue whales are ___ animals in the ocean.', opts: ['the largest', 'largest'], ans: 'the largest' },
  { icon: 'town:museum', q: 'The science museum is ___ museum in town.', opts: ['the most interesting', 'most interestingest'], ans: 'the most interesting' },
  { icon: 'home:couch', q: 'This is ___ chair in the room.', opts: ['the comfortablest', 'the most comfortable'], ans: 'the most comfortable' },
];

const HOTEL_QS = [
  { q: 'Which hotel is closest to the beach? (The Grand: <1 mile, Plaza: 1 mile, Rialto: 2 miles)', opts: ['The Rialto', 'The Grand'], ans: 'The Grand' },
  { q: 'Which hotel is the tallest? (Plaza 600 ft, Rialto 500 ft, Grand 300 ft)', opts: ['The Plaza', 'The Rialto'], ans: 'The Plaza' },
  { q: 'Which hotel has the most rooms? (Plaza 500, Rialto 300, Grand 200)', opts: ['The Plaza', 'The Grand'], ans: 'The Plaza' },
];

export const L2Unit16Superlatives: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u16 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [hl, setHl] = useState<'comp' | 'sup'>('sup');
  const [ans, setAns] = useState<Record<number, string>>({});
  const [hAns, setHAns] = useState<Record<number, string>>({});

  const supOk = SUP_QS.every((q, i) => ans[i] === q.ans);
  const hotelOk = HOTEL_QS.every((q, i) => hAns[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u16.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <PeaksCompareSvg highlight={hl} />
          <View style={styles.row}>
            <Pressable style={[styles.btn, hl === 'comp' && styles.ok]} onPress={() => { setHl('comp'); speakText('K2 is higher than Annapurna.'); }}>
              <Text style={styles.btnTxt}>{u16.compare2}</Text>
            </Pressable>
            <Pressable style={[styles.btn, hl === 'sup' && styles.ok]} onPress={() => { setHl('sup'); speakText('Everest is the highest mountain in the world.'); }}>
              <Text style={styles.btnTxt}>{u16.topExtreme}</Text>
            </Pressable>
          </View>

          {SUP_QS.map((q, i) => (
            <View key={q.q} style={styles.vCard}>
              <IllustratedWordSvg icon={q.icon} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{q.q}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.clue}>{u16.supHints[i]}</Text>
                ) : null}
                <View style={styles.row}>
                  {q.opts.map((opt) => (
                    <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === q.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}>
                      <Text style={styles.btnTxt}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !supOk && { opacity: 0.45 }]} disabled={!supOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u16.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.blogBox} onPress={() => speakText('Compare The Rialto, The Plaza, and The Grand hotels by height, rooms, and beach distance.')}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u16.blogEyebrow}</Text>
              <Text style={ui.screenSub}>Rialto: 500ft · 2mi beach · $500 · 300 rooms</Text>
              <Text style={ui.screenSub}>Plaza: 600ft · 1mi beach · $400 · 500 rooms</Text>
              <Text style={ui.screenSub}>Grand: 300ft · &lt;1mi beach · $515 · 200 rooms</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={[styles.clue, { marginTop: 3 }]}>{u16.blogHint}</Text>
              ) : null}
            </View>
            <IconVolume size={17} color={COLORS.foundations} />
          </Pressable>

          {HOTEL_QS.map((q, i) => (
            <View key={q.q} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {u16.hotelQs[i] ?? q.q}</Text>
              <View style={styles.row}>
                {q.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.btn, hAns[i] === opt && (opt === q.ans ? styles.ok : styles.bad)]} onPress={() => { setHAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}>
                    <Text style={styles.btnTxt}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {hotelOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u16.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !hotelOk && { opacity: 0.45 }]} disabled={!hotelOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u16.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.5 },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.foundations },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  blogBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 96, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
