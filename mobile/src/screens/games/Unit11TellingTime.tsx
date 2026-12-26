import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AnalogClockSvg } from '../../components/Chapter2Visuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh02Locale } from '../../i18n/curriculum/ch02.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const NUM_WORDS = [
  'twelve', 'one', 'two', 'three', 'four', 'five',
  'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
];

const formatDigital = (h: number, m: number) =>
  `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

const phraseTraditional = (h: number, m: number) => {
  const hr = h % 12 || 12;
  const nextHr = ((h + 1) % 12) || 12;
  if (h === 0 && m === 0) return "It's midnight.";
  if (h === 12 && m === 0) return "It's noon.";
  if (m === 0) return `It's ${NUM_WORDS[hr]} o'clock.`;
  if (m === 15) return `It's a quarter past ${NUM_WORDS[hr]}.`;
  if (m === 30) return `It's half past ${NUM_WORDS[hr]}.`;
  if (m === 45) return `It's a quarter to ${NUM_WORDS[nextHr]}.`;
  return `It's ${NUM_WORDS[hr]} ${m}.`;
};

const CLOCK_QUIZ = [
  { h: 9, m: 15, ans: "It's a quarter past nine.", opts: ["It's a quarter past nine.", "It's half past nine.", "It's a quarter to nine."] },
  { h: 11, m: 45, ans: "It's a quarter to twelve.", opts: ["It's quarter past eleven.", "It's a quarter to twelve.", "It's midnight."] },
  { h: 2, m: 30, ans: "It's half past two.", opts: ["It's two fifteen.", "It's half past two.", "It's three thirty."] },
  { h: 12, m: 0, ans: "It's noon.", opts: ["It's midnight.", "It's noon.", "It's half past twelve."] },
];

export const Unit11TellingTime: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh02Locale();
  const [stage, setStage] = useState(0);
  const [hours, setHours] = useState(5);
  const [minutes, setMinutes] = useState(15);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const isNight = hours >= 19 || hours < 6;
  const livePhrase = phraseTraditional(hours, minutes);
  const q = CLOCK_QUIZ[qIdx];

  const adjust = (deltaMin: number) => {
    const total = (hours * 60 + minutes + deltaMin + 1440) % 1440;
    const nh = Math.floor(total / 60);
    const nm = total % 60;
    setHours(nh);
    setMinutes(nm);
    tapHaptic('light');
    speakText(phraseTraditional(nh, nm));
  };

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u11.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <View style={[styles.clockStage, isNight && { backgroundColor: '#0F172A', borderColor: '#334155' }]}>
            <AnalogClockSvg hours={hours} minutes={minutes} size={156} accent={isNight ? '#A78BFA' : COLORS.town} isNight={isNight} />
            <Text style={[styles.digital, isNight && { color: '#F8FAFC' }]}>{formatDigital(hours, minutes)}</Text>
            <Text style={[styles.phrase, isNight && { color: '#E2E8F0' }]}>{livePhrase}</Text>
            <Pressable style={ui.chip} onPress={() => speakText(livePhrase)}>
              <IconVolume size={13} color={COLORS.town} />
              <Text style={ui.chipText}>{loc.u11.speakTime}</Text>
            </Pressable>
          </View>

          <View style={styles.row}>
            <Pressable style={styles.ctrlBtn} onPress={() => adjust(-15)}><Text style={styles.ctrlTxt}>-15m</Text></Pressable>
            <Pressable style={styles.ctrlBtn} onPress={() => adjust(15)}><Text style={styles.ctrlTxt}>+15m</Text></Pressable>
            <Pressable style={styles.ctrlBtn} onPress={() => adjust(60)}><Text style={styles.ctrlTxt}>{loc.u11.hrBtn}</Text></Pressable>
          </View>

          <View style={styles.row}>
            {[
              ['5:00', 5, 0],
              ['5:15', 5, 15],
              ['5:30', 5, 30],
              ['5:45', 5, 45],
            ].map(([lbl, h, m]) => (
              <Pressable
                key={String(lbl)}
                style={[styles.preset, hours === h && minutes === m && styles.presetActive]}
                onPress={() => {
                  setHours(h as number);
                  setMinutes(m as number);
                  tapHaptic('light');
                  speakText(phraseTraditional(h as number, m as number));
                }}
              >
                <Text style={styles.ctrlTxt}>{lbl}</Text>
              </Pressable>
            ))}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u11.nextDayNight}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u11.s1Title}</Text>
          <View style={styles.grid2}>
            {[
              { label: 'Midnight', sub: '12:00 am', h: 0, m: 0, night: true },
              { label: '3 am', sub: 'Early night', h: 3, m: 0, night: true },
              { label: 'Noon', sub: '12:00 pm', h: 12, m: 0, night: false },
              { label: '3 pm', sub: 'Afternoon', h: 15, m: 0, night: false },
            ].map((t) => {
              const tod = loc.u11.todLabels[t.label as keyof typeof loc.u11.todLabels];
              return (
                <Pressable
                  key={t.label}
                  style={styles.todCard}
                  onPress={() => { tapHaptic('light'); speakText(`${t.label}. ${t.sub}.`); }}
                >
                  <AnalogClockSvg hours={t.h} minutes={t.m} size={78} isNight={t.night} accent={t.night ? '#818CF8' : COLORS.town} />
                  <Text style={styles.ctrlTxt}>{t.label}</Text>
                  {tod?.native ? (
                    <Text style={[ui.screenSub, { fontWeight: '600', textAlign: 'center', lineHeight: 19 }]}>{tod.native}</Text>
                  ) : null}
                  <Text style={[ui.screenSub, { textAlign: 'center', lineHeight: 18 }]}>{tod?.sub ?? t.sub}</Text>
                </Pressable>
              );
            })}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u11.nextQuiz}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.eyebrow}>{loc.u11.clockWord} {qIdx + 1}/{CLOCK_QUIZ.length} · {loc.u11.scoreWord} {score}</Text>
          <View style={styles.clockStage}>
            <AnalogClockSvg hours={q.h} minutes={q.m} size={138} accent={COLORS.town} />
          </View>
          <View style={{ gap: 7 }}>
            {q.opts.map((opt) => (
              <Pressable
                key={opt}
                style={[styles.optBtn, picked === opt && (opt === q.ans ? styles.presetActive : styles.bad)]}
                onPress={() => {
                  if (picked) return;
                  setPicked(opt);
                  if (opt === q.ans) {
                    setScore((s) => s + 1);
                    tapHaptic('success');
                    speakText(opt);
                  } else {
                    tapHaptic('light');
                  }
                }}
              >
                <Text style={styles.ctrlTxt}>{opt}</Text>
              </Pressable>
            ))}
          </View>
          {picked && (
            <View style={picked === q.ans ? ui.feedbackOk : ui.feedbackWarn}>
              <IconCheck size={14} color={picked === q.ans ? COLORS.foundations : COLORS.questions} />
              <Text style={picked === q.ans ? ui.feedbackTextOk : ui.feedbackTextWarn}>{q.ans}</Text>
            </View>
          )}
          <Pressable
            style={[ui.btnPrimary, !picked && { opacity: 0.45 }]}
            disabled={!picked}
            onPress={() => {
              if (qIdx < CLOCK_QUIZ.length - 1) {
                setQIdx((i) => i + 1);
                setPicked(null);
              } else {
                onFinish();
              }
            }}
          >
            <Text style={ui.btnPrimaryText}>
              {qIdx < CLOCK_QUIZ.length - 1 ? loc.u11.nextClock : `${loc.u11.completePrefix} (${score}/${CLOCK_QUIZ.length})`}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.town, letterSpacing: 0.6 },
  clockStage: { alignItems: 'center', gap: 8, padding: 18, borderRadius: RADIUS.xl, backgroundColor: COLORS.townSoft, borderWidth: 1, borderColor: COLORS.townBorder },
  digital: { fontSize: 22, fontWeight: '800', color: COLORS.ink, letterSpacing: 1 },
  phrase: { fontSize: 16.5, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  ctrlBtn: { flex: 1, minWidth: 72, minHeight: 42, paddingHorizontal: 8, paddingVertical: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  preset: { flex: 1, minWidth: 64, minHeight: 38, paddingHorizontal: 8, paddingVertical: 6, borderRadius: RADIUS.sm, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, alignItems: 'center', justifyContent: 'center' },
  presetActive: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  ctrlTxt: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  todCard: { width: '47.5%', padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, alignItems: 'center', gap: 4 },
  optBtn: { paddingVertical: 12, paddingHorizontal: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center' },
});
