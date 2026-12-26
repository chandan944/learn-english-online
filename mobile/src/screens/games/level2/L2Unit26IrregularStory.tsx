import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave2Locale } from '../../../i18n/curriculum/level2.wave2';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const IRREG_PAIRS: Array<{ base: string; past: string; icon: WordIconRef }> = [
  { base: 'go', past: 'went', icon: 'town:cinema' },
  { base: 'begin', past: 'began', icon: 'obj:watch' },
  { base: 'break', past: 'broke', icon: 'cloth:shoes' },
  { base: 'take', past: 'took', icon: 'obj:camera' },
  { base: 'buy', past: 'bought', icon: 'food:apple' },
  { base: 'write', past: 'wrote', icon: 'obj:notebook' },
  { base: 'make', past: 'made', icon: 'hobby:camping' },
  { base: 'eat', past: 'ate', icon: 'food:sandwich' },
];

const BEAR_QS = [
  { q: 'Negative rule: "I went last night, but I ___ last week."', opts: ["didn't go", "didn't went"], ans: "didn't go" },
  { q: 'In Redwood Park journal: "We ___ a fire and slept well."', opts: ['made', 'maked'], ans: 'made' },
  { q: '“When we got back, we ___ a big brown bear!”', opts: ['saw', 'seed'], ans: 'saw' },
  { q: 'Best sequence starter -> middle -> end:', opts: ['First ... Then ... Finally', 'Finally ... First ... Next'], ans: 'First ... Then ... Finally' },
];

export const L2Unit26IrregularStory: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u26 } = useLevel2Wave2Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});

  const active = IRREG_PAIRS[activeIdx];
  const allOk = BEAR_QS.every((b, i) => ans[i] === b.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u26.tabs.map((lbl, i) => (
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
              <Text style={styles.eyebrow}>{u26.eyebrow}</Text>
              <Text style={styles.big}>{active.base}  {'->'}  {active.past}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.clue}>{u26.verbs[activeIdx]}</Text>
              ) : null}
              <Text style={ui.screenSub}>{u26.negNoteFmt(active.base, active.past)}</Text>
            </View>
            <Pressable onPress={() => speakText(`${active.base}, ${active.past}. I ${active.past} yesterday, I didn't ${active.base} last week.`)}>
              <IconVolume size={18} color={COLORS.home} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {IRREG_PAIRS.map((p, pIdx) => (
              <Pressable key={p.base} style={[styles.tile, active.base === p.base && styles.ok]} onPress={() => { setActiveIdx(pIdx); tapHaptic('light'); speakText(`${p.base}, ${p.past}`); }}>
                <IllustratedWordSvg icon={p.icon} size={42} />
                <Text style={styles.tileLbl}>{p.base} / {p.past}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u26.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Pressable style={styles.storyBox} onPress={() => speakText('First Jack and I bought food and camped in Redwood Park. Then in the morning we saw a bear eating our breakfast. Finally we ran safely back!')}>
            <IllustratedWordSvg icon="hobby:camping" size={48} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u26.storyEyebrow}</Text>
              <Text style={ui.screenSub}>First we bought food... Then we saw a bear in our tent! Finally we reached camp safely.</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={[styles.clue, { marginTop: 3 }]}>{u26.storyNative}</Text>
              ) : null}
            </View>
            <IconVolume size={17} color={COLORS.home} />
          </Pressable>

          {BEAR_QS.map((b, i) => (
            <View key={b.q} style={{ gap: 4 }}>
              <Text style={styles.bold}>{i + 1}. {b.q}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.clue}>{u26.bearHints[i]}</Text>
              ) : null}
              <View style={styles.row}>
                {b.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === b.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === b.ans ? 'success' : 'light'); }}>
                    <Text style={styles.btnTxt}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u26.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u26.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.home, letterSpacing: 0.5 },
  big: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.home },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { width: '100%', fontSize: 9.5, lineHeight: 13.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  storyBox: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 96, minHeight: 37, paddingHorizontal: 10, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
