import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const TRAVEL_WORDS: Array<{ icon: WordIconRef; word: string; line: string }> = [
  { icon: 'town:airport', word: 'Terminal', line: 'Arrive at the airport terminal on time.' },
  { icon: 'obj:passport', word: 'Passport control', line: 'Show your boarding card at passport control.' },
  { icon: 'hobby:travel', word: 'Luggage', line: 'Pack your luggage before check-in.' },
  { icon: 'atlas:ship', word: 'Cruise ship', line: 'Go sightseeing or take a cruise.' },
  { icon: 'town:bus_stop', word: 'Get on a bus', line: 'Get on the bus with your ticket.' },
  { icon: 'atlas:helicopter', word: 'Fly on time', line: 'Board a plane with zero delay.' },
];

const COMPARE_QS: Array<{ icon: WordIconRef; q: string; opts: string[]; ans: string }> = [
  { icon: 'atlas:sun', q: 'Greece is ___ than France. (warm)', opts: ['more warm', 'warmer'], ans: 'warmer' },
  { icon: 'atlas:elephant', q: 'An elephant is ___ than a lion. (big -> double g!)', opts: ['biger', 'bigger'], ans: 'bigger' },
  { icon: 'scene:beach', q: 'This beach is ___ than that one. (3 syllables!)', opts: ['beautifuler', 'more beautiful'], ans: 'more beautiful' },
  { icon: 'atlas:laptop', q: 'This laptop is ___ than this phone. (expensive)', opts: ['more expensive', 'expensiver'], ans: 'more expensive' },
];

export const L2Unit15Comparisons: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u15 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});

  const active = TRAVEL_WORDS[activeIdx];
  const activeLoc = u15.travel[activeIdx];
  const allOk = COMPARE_QS.every((c, i) => ans[i] === c.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u15.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <IllustratedWordSvg icon={active.icon} size={66} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u15.eyebrow}</Text>
              <Text style={styles.big}>{active.word}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.clue}>{activeLoc.native} — {activeLoc.lineNative}</Text>
              ) : null}
              <Text style={ui.screenSub}>{active.line}</Text>
            </View>
            <Pressable onPress={() => speakText(active.line)}>
              <IconVolume size={18} color={COLORS.hobbies} />
            </Pressable>
          </View>
          <View style={styles.grid3}>
            {TRAVEL_WORDS.map((t, tIdx) => (
              <Pressable key={t.word} style={[styles.tile, active.word === t.word && styles.ok]} onPress={() => { setActiveIdx(tIdx); tapHaptic('light'); speakText(t.word); }}>
                <IllustratedWordSvg icon={t.icon} size={44} />
                <Text style={styles.tileLbl} numberOfLines={2}>{t.word}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.tileNative} numberOfLines={2}>{u15.travel[tIdx].native}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u15.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <View style={styles.ruleBox}>
            <Text style={styles.bold}>{u15.ruleText}</Text>
          </View>
          {COMPARE_QS.map((c, i) => (
            <View key={c.q} style={styles.vCard}>
              <IllustratedWordSvg icon={c.icon} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{c.q}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.clue}>{u15.compareHints[i]}</Text>
                ) : null}
                <View style={styles.row}>
                  {c.opts.map((opt) => (
                    <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === c.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === c.ans ? 'success' : 'light'); }}>
                      <Text style={styles.btnTxt}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u15.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u15.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6 },
  big: { fontSize: 17.5, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  grid3: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { width: '30.8%', alignItems: 'center', gap: 4, paddingVertical: 10, paddingHorizontal: 4, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { width: '100%', fontSize: 10, lineHeight: 14, fontWeight: '600', color: COLORS.ink, textAlign: 'center' },
  tileNative: { width: '100%', fontSize: 9.2, lineHeight: 13.5, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center' },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.hobbies },
  ruleBox: { padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 92, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
