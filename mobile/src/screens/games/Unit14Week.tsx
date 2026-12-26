import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh02Locale } from '../../i18n/curriculum/ch02.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const FREQ = [
  { label: 'once a week', ticks: 1, ex: 'I wash my clothes once a week.' },
  { label: 'twice a week', ticks: 2, ex: 'I go to the gym twice a week.' },
  { label: 'three times a week', ticks: 3, ex: 'He runs three times a week.' },
  { label: 'every day', ticks: 7, ex: 'We eat dinner together every day.' },
];

export const Unit14Week: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh02Locale();
  const [stage, setStage] = useState(0);
  const [activeDay, setActiveDay] = useState('Monday');
  const [activeFreq, setActiveFreq] = useState(FREQ[1]);
  const [prepAns, setPrepAns] = useState<string | null>(null);

  const isWknd = activeDay === 'Saturday' || activeDay === 'Sunday';

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u14.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>{loc.u14.s0Title}</Text>
          <View style={styles.daysGrid}>
            {DAYS.map((d, i) => {
              const wknd = i >= 5;
              const dayNative = loc.u14.daysNative?.[d];
              return (
                <Pressable
                  key={d}
                  style={[
                    styles.dayCard,
                    wknd && styles.dayWknd,
                    activeDay === d && styles.active,
                  ]}
                  onPress={() => { setActiveDay(d); tapHaptic('light'); speakText(`on ${d}s`); }}
                >
                  <Text style={styles.bold}>{d.slice(0, 3)}</Text>
                  {dayNative ? (
                    <Text style={[styles.sub, { color: COLORS.inkSecondary, fontWeight: '600', textAlign: 'center', lineHeight: 15 }]}>{dayNative}</Text>
                  ) : null}
                  <Text style={styles.sub}>{wknd ? loc.u14.wkndShort : loc.u14.workShort}</Text>
                </Pressable>
              );
            })}
          </View>
          <View style={styles.hero}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>
                {isWknd ? loc.u14.weekendTag : loc.u14.weekdayTag}
                {loc.u14.daysNative?.[activeDay] ? ` · ${activeDay} (${loc.u14.daysNative[activeDay]})` : ''}
              </Text>
              <Text style={styles.main}>
                {isWknd ? `I watch TV on/at the weekend.` : `I go to work on ${activeDay}s.`}
              </Text>
            </View>
            <Pressable onPress={() => speakText(isWknd ? 'I watch TV on the weekend.' : `I go to work on ${activeDay}s.`)}>
              <IconVolume size={17} color={COLORS.routines} />
            </Pressable>
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u14.nextFreq}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u14.s1Title}</Text>
          {FREQ.map((f) => (
            <Pressable
              key={f.label}
              style={[styles.freqCard, activeFreq.label === f.label && styles.active]}
              onPress={() => { setActiveFreq(f); tapHaptic('light'); speakText(f.ex); }}
            >
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.main}>{f.label}</Text>
                {loc.u14.freqNative?.[f.label] ? (
                  <Text style={[ui.screenSub, { fontWeight: '600', lineHeight: 20 }]}>{loc.u14.freqNative[f.label]}</Text>
                ) : null}
                <Text style={ui.screenSub}>{f.ex}</Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 3, flexShrink: 0 }}>
                {Array.from({ length: 7 }).map((_, i) => (
                  <View key={i} style={[styles.dot, i < f.ticks && { backgroundColor: COLORS.routines }]} />
                ))}
              </View>
            </Pressable>
          ))}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u14.nextCheck}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>I work ___ Monday ___ Friday.</Text>
          <View style={{ gap: 8 }}>
            {['from ... to', 'on ... at', 'at ... from'].map((opt) => (
              <Pressable
                key={opt}
                style={[styles.opt, prepAns === opt && (opt === 'from ... to' ? styles.active : styles.bad)]}
                onPress={() => { setPrepAns(opt); tapHaptic(opt === 'from ... to' ? 'success' : 'light'); }}
              >
                <Text style={styles.main}>{opt}</Text>
              </Pressable>
            ))}
          </View>
          {prepAns === 'from ... to' && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u14.allDoneOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, prepAns !== 'from ... to' && { opacity: 0.45 }]} disabled={prepAns !== 'from ... to'} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u14.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.routines, letterSpacing: 0.6, flexShrink: 1 },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  dayCard: { width: '22.5%', paddingVertical: 10, paddingHorizontal: 3, borderRadius: RADIUS.sm, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle, alignItems: 'center' },
  dayWknd: { backgroundColor: COLORS.townSoft, borderColor: COLORS.townBorder },
  active: { borderColor: COLORS.routines, backgroundColor: COLORS.routinesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  bold: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 10, color: COLORS.inkTertiary },
  main: { fontSize: 14.5, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 13, borderRadius: RADIUS.lg, backgroundColor: COLORS.routinesSoft, borderWidth: 1, borderColor: COLORS.routinesBorder },
  freqCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.muted },
  opt: { paddingVertical: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center' },
});
