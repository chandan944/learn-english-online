import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AtlasSvg, type AtlasSvgId } from '../../../components/AtlasVisuals';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { BodyDiagramSvg, type BodyZone } from '../../../components/Level2BodyWeatherSvg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const ZONES: Record<BodyZone, { title: string; parts: string; note: string }> = {
  head: { title: 'Head & Face', parts: 'eye, ear, nose, mouth, teeth, neck', note: 'Irregular plural: tooth -> teeth!' },
  chest: { title: 'Chest & Torso', parts: 'shoulder, chest, stomach, back, waist', note: 'Say "stomach ache" or "back hurts".' },
  arm: { title: 'Arms & Elbows', parts: 'upper arm, elbow, wrist', note: 'Say "a broken arm".' },
  hand: { title: 'Hand & Fingers', parts: 'palm, thumb, fingers, fingernails', note: '4 fingers + 1 thumb on each hand.' },
  leg: { title: 'Legs & Knees', parts: 'hip, leg, knee, ankle', note: 'Say "a pain in my knee".' },
  foot: { title: 'Feet & Toes', parts: 'heel, foot, toes', note: 'Irregular plural: one foot -> two feet!' },
};

const SYMPTOMS: Array<{ icon: AtlasSvgId; prompt: string; opts: string[]; ans: string }> = [
  { icon: 'headache', prompt: 'With headache/toothache/earache:', opts: ['I have a headache.', 'I am a headache.'], ans: 'I have a headache.' },
  { icon: 'hand', prompt: 'With hurt(s): "Mary\'s back ___."', opts: ['hurts', 'pain'], ans: 'hurts' },
  { icon: 'tooth', prompt: 'Irregular plural of TOOTH:', opts: ['tooths', 'teeth'], ans: 'teeth' },
  { icon: 'heart_organ', prompt: 'Doctor asks at checkup:', opts: ["What's the matter?", "What matter is it?"], ans: "What's the matter?" },
];

export const L2Unit10BodyHealth: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u10 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [zone, setZone] = useState<BodyZone>('head');
  const [ans, setAns] = useState<Record<number, string>>({});

  const info = ZONES[zone];
  const infoLoc = u10.zones[zone];
  const allOk = SYMPTOMS.every((s, i) => ans[i] === s.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u10.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{u10.title}</Text>
          <BodyDiagramSvg activeZone={zone} onSelect={(z) => { setZone(z); tapHaptic('light'); speakText(`${ZONES[z].title}. ${ZONES[z].parts}`); }} />

          <View style={styles.infoCard}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{infoLoc.title.toUpperCase()}</Text>
              <Text style={styles.bold}>{info.parts}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.clue}>{infoLoc.partsNative}</Text>
              ) : null}
              <Text style={ui.screenSub}>{infoLoc.note}</Text>
            </View>
            <Pressable onPress={() => speakText(info.parts)}>
              <IconVolume size={18} color={COLORS.foundations} />
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {(Object.keys(ZONES) as BodyZone[]).map((z) => (
              <Pressable key={z} style={[ui.chip, zone === z && ui.chipActive]} onPress={() => { setZone(z); tapHaptic('light'); }}>
                <Text style={[ui.chipText, zone === z && ui.chipTextActive]}>{u10.zones[z].title}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u10.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {SYMPTOMS.map((s, i) => (
            <View key={s.prompt} style={styles.vCard}>
              <AtlasSvg id={s.icon} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{s.prompt}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.clue}>{u10.symHints[i]}</Text>
                ) : null}
                <View style={styles.row}>
                  {s.opts.map((opt) => (
                    <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === s.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === s.ans ? 'success' : 'light'); }}>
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
              <Text style={ui.feedbackTextOk}>{u10.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u10.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.6 },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.foundations },
  infoCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 96, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 13, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
