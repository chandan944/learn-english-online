import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const CHOICE_QS: Array<{ icon: WordIconRef; q: string; opts: string[]; ans: string }> = [
  { icon: 'town:train', q: 'Two options -> "Do you want to visit NY ___ Chicago?"', opts: ['and', 'or'], ans: 'or' },
  { icon: 'cloth:coat', q: 'Named jacket choices -> "___ jacket, blue or red?"', opts: ['What', 'Which'], ans: 'Which' },
  { icon: 'scene:mountain', q: 'General fact -> "___ is the tallest building in the world?"', opts: ['What', 'Which'], ans: 'What' },
  { icon: 'subj:chemistry', q: 'Choosing one subject -> "Would you like chemistry ___ physics?"', opts: ['or', 'and'], ans: 'or' },
];

const IRREG = [
  { base: 'good', comp: 'better', sup: 'best', ex: 'John: good · Jill: better · Aziz: best!' },
  { base: 'bad', comp: 'worse', sup: 'worst', ex: 'NY: bad weather · Paris: worse · London: worst!' },
  { base: 'far', comp: 'farther / further', sup: 'farthest / furthest', ex: 'Tree: far · House: farther · Mountain: farthest!' },
];

export const L2Unit18ChoicesIrregular: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u18 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});
  const [irrAns, setIrrAns] = useState<Record<number, string>>({});

  const chOk = CHOICE_QS.every((c, i) => ans[i] === c.ans);
  const irrOk = irrAns[0] === 'better' && irrAns[1] === 'worst';

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u18.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          {CHOICE_QS.map((c, i) => (
            <View key={c.q} style={styles.vCard}>
              <IllustratedWordSvg icon={c.icon} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{c.q}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.clue}>{u18.choiceHints[i]}</Text>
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
          <Pressable style={[ui.btnPrimary, !chOk && { opacity: 0.45 }]} disabled={!chOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u18.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {IRREG.map((ir, irIdx) => (
            <Pressable key={ir.base} style={styles.irrCard} onPress={() => speakText(ir.ex)}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.bold}>{ir.base}  {'->'}  {ir.comp}  {'->'}  {ir.sup}</Text>
                <Text style={ui.screenSub}>{u18.irregEx[irIdx] ?? ir.ex}</Text>
              </View>
              <IconVolume size={16} color={COLORS.town} />
            </Pressable>
          ))}
          <Text style={styles.bold}>{u18.q1}</Text>
          <View style={styles.row}>
            {['gooder', 'better'].map((o) => (
              <Pressable key={o} style={[styles.btn, irrAns[0] === o && (o === 'better' ? styles.ok : styles.bad)]} onPress={() => { setIrrAns((p) => ({ ...p, [0]: o })); tapHaptic(o === 'better' ? 'success' : 'light'); }}>
                <Text style={styles.btnTxt}>{o}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.bold}>{u18.q2}</Text>
          <View style={styles.row}>
            {['baddest', 'worst'].map((o) => (
              <Pressable key={o} style={[styles.btn, irrAns[1] === o && (o === 'worst' ? styles.ok : styles.bad)]} onPress={() => { setIrrAns((p) => ({ ...p, [1]: o })); tapHaptic(o === 'worst' ? 'success' : 'light'); }}>
                <Text style={styles.btnTxt}>{o}</Text>
              </Pressable>
            ))}
          </View>
          {irrOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u18.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !irrOk && { opacity: 0.45 }]} disabled={!irrOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u18.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.town },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  irrCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.townSoft, borderWidth: 1, borderColor: COLORS.townBorder },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 88, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 13, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
