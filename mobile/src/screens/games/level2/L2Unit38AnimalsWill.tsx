import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AtlasSvg, type AtlasSvgId } from '../../../components/AtlasVisuals';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave2Locale } from '../../../i18n/curriculum/level2.wave2';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const WILD_ANIMALS: Array<{ id: AtlasSvgId; name: string; group: string }> = [
  { id: 'lion', name: 'Lion', group: 'Wild animals' },
  { id: 'elephant', name: 'Elephant', group: 'Savanna' },
  { id: 'whale', name: 'Whale', group: 'Ocean mammals' },
  { id: 'octopus', name: 'Octopus', group: 'Sea creatures' },
  { id: 'owl', name: 'Owl', group: 'Birds' },
  { id: 'penguin', name: 'Penguin', group: 'Antarctic birds' },
  { id: 'turtle', name: 'Turtle', group: 'Reptiles' },
  { id: 'butterfly', name: 'Butterfly', group: 'Insects' },
];

const WILL_QS = [
  { s: 'Negative short form of "will not":', opts: ["won't", "willn't"], ans: "won't" },
  { s: 'Modal verb: "Will" stays identical -> "They ___ love that movie!"', opts: ['will', 'wills'], ans: 'will' },
  { s: 'Sandy\'s Movie Night: "David ___ bring anything."', opts: ["won't", "isn't"], ans: "won't" },
  { s: 'Sandy\'s Movie Night: "Jenny\'s sister ___ clean the house."', opts: ['will', 'did'], ans: 'will' },
];

export const L2Unit38AnimalsWill: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u38 } = useLevel2Wave2Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [ans, setAns] = useState<Record<number, string>>({});

  const active = WILD_ANIMALS[activeIdx];
  const activeLoc = u38.animals[activeIdx];
  const allOk = WILL_QS.every((w, i) => ans[i] === w.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u38.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <AtlasSvg id={active.id} size={70} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{activeLoc.group.toUpperCase()}</Text>
              <Text style={styles.big}>{active.name}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.nativeSub}>{activeLoc.native}</Text>
              ) : null}
              <Text style={ui.screenSub}>
                {u38.subLineFmt(sourceLang !== 'en' && showNativeHints ? activeLoc.native : active.name)}
              </Text>
            </View>
            <Pressable onPress={() => speakText(`${active.name}. ${active.group}`)}>
              <IconVolume size={18} color={COLORS.routines} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {WILD_ANIMALS.map((a, aIdx) => (
              <Pressable key={a.id} style={[styles.tile, active.id === a.id && styles.ok]} onPress={() => { setActiveIdx(aIdx); tapHaptic('light'); speakText(a.name); }}>
                <AtlasSvg id={a.id} size={46} />
                <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{a.name}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.tileNative} numberOfLines={2}>{u38.animals[aIdx].native}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u38.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {WILL_QS.map((w, i) => (
            <View key={w.s} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {w.s}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.clue}>{u38.willHints[i]}</Text>
              ) : null}
              <View style={styles.row}>
                {w.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === w.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === w.ans ? 'success' : 'light'); }}>
                    <Text style={styles.btnTxt}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u38.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u38.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.routines, letterSpacing: 0.6 },
  big: { fontSize: 17.5, fontWeight: '800', color: COLORS.ink },
  nativeSub: { fontSize: 13.5, fontWeight: '700', color: COLORS.routines },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.routines },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.routinesSoft, borderWidth: 1, borderColor: COLORS.routinesBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { width: '100%', fontSize: 10, lineHeight: 14, fontWeight: '600', color: COLORS.ink, textAlign: 'center' },
  tileNative: { width: '100%', fontSize: 9, lineHeight: 13, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 88, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 13, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.routines, backgroundColor: COLORS.routinesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
