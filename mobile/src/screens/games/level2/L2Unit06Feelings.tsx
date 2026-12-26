import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { MoodSvg, type MoodId } from '../../../components/Level2BodyWeatherSvg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const MOODS: Array<{ id: MoodId; adj: string; line: string }> = [
  { id: 'happy', adj: 'Happy', line: 'I am feeling happy today.' },
  { id: 'excited', adj: 'Excited', line: 'She is feeling excited about the trip.' },
  { id: 'calm', adj: 'Calm', line: 'We are feeling calm after yoga.' },
  { id: 'angry', adj: 'Angry', line: 'He is feeling angry about traffic.' },
  { id: 'sad', adj: 'Sad', line: 'I am feeling sad today.' },
  { id: 'scared', adj: 'Scared', line: 'He is feeling scared in the dark.' },
  { id: 'bored', adj: 'Bored', line: 'Ben is feeling bored indoors.' },
  { id: 'tired', adj: 'Tired', line: 'I am feeling tired tonight.' },
  { id: 'hungry', adj: 'Hungry', line: 'We are feeling hungry before lunch.' },
  { id: 'thirsty', adj: 'Thirsty', line: 'She is feeling thirsty after running.' },
  { id: 'cold', adj: 'Cold', line: 'It is freezing—I am feeling cold.' },
  { id: 'hot', adj: 'Hot', line: 'They are feeling hot in the sun.' },
];

const OPPOSITES: Array<{ left: MoodId; prompt: string; opts: MoodId[]; ans: MoodId }> = [
  { left: 'happy', prompt: 'Opposite of HAPPY', opts: ['sad', 'calm', 'excited'], ans: 'sad' },
  { left: 'excited', prompt: 'Opposite of EXCITED', opts: ['angry', 'bored', 'hungry'], ans: 'bored' },
  { left: 'cold', prompt: 'Opposite of COLD', opts: ['tired', 'hot', 'scared'], ans: 'hot' },
  { left: 'angry', prompt: 'Opposite of ANGRY', opts: ['calm', 'sad', 'thirsty'], ans: 'calm' },
];

export const L2Unit06Feelings: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u06 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(MOODS[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<MoodId | null>(null);
  const [score, setScore] = useState(0);

  const q = OPPOSITES[qIdx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u06.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <MoodSvg id={active.id} size={70} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u06.eyebrow}</Text>
              <Text style={styles.big}>{active.adj}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.nativeSub}>{u06.moods[active.id]}</Text>
              ) : null}
              <Text style={ui.screenSub}>{active.line}</Text>
            </View>
            <Pressable onPress={() => speakText(active.line)}>
              <IconVolume size={18} color={COLORS.town} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {MOODS.map((m) => (
              <Pressable key={m.id} style={[styles.tile, active.id === m.id && styles.ok]} onPress={() => { setActive(m); tapHaptic('light'); speakText(m.line); }}>
                <MoodSvg id={m.id} size={46} />
                <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{m.adj}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.tileNative} numberOfLines={2}>{u06.moods[m.id]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u06.next}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.eyebrow}>{u06.roundFmt(qIdx + 1, OPPOSITES.length, score)}</Text>
          <View style={styles.hero}>
            <MoodSvg id={q.left} size={60} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.big}>{q.prompt}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.nativeSub}>{u06.oppositePromptFmt(u06.moods[q.left])}</Text>
              ) : null}
            </View>
          </View>
          <View style={styles.row}>
            {q.opts.map((opt) => {
              const ok = picked === opt && opt === q.ans;
              const bad = picked === opt && opt !== q.ans;
              return (
                <Pressable
                  key={opt}
                  style={[styles.qTile, ok && styles.ok, bad && styles.bad]}
                  onPress={() => {
                    if (picked) return;
                    setPicked(opt);
                    const right = opt === q.ans;
                    tapHaptic(right ? 'success' : 'light');
                    if (right) setScore((s) => s + 1);
                    setTimeout(() => {
                      setPicked(null);
                      if (qIdx + 1 < OPPOSITES.length) setQIdx((i) => i + 1);
                      else onFinish();
                    }, 750);
                  }}
                >
                  <MoodSvg id={opt} size={56} />
                  <Text style={styles.bold}>{opt}</Text>
                  {sourceLang !== 'en' && showNativeHints ? (
                    <Text style={styles.tileNative} numberOfLines={2}>{u06.moods[opt]}</Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
          {score >= 2 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u06.done}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.town, letterSpacing: 0.6 },
  big: { fontSize: 17.5, fontWeight: '800', color: COLORS.ink },
  nativeSub: { fontSize: 13.5, fontWeight: '700', color: COLORS.town },
  bold: { fontSize: 12.5, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.townSoft, borderWidth: 1, borderColor: COLORS.townBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { width: '100%', fontSize: 10, lineHeight: 14, fontWeight: '600', color: COLORS.ink, textAlign: 'center' },
  tileNative: { width: '100%', fontSize: 9.2, lineHeight: 13, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  qTile: { flex: 1, minWidth: 80, alignItems: 'center', gap: 6, paddingVertical: 14, paddingHorizontal: 6, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
