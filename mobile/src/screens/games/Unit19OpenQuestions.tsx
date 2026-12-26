import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh03Locale } from '../../i18n/curriculum/ch03.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const WH_WORDS = [
  { word: 'What', use: 'Things & names', ex: "What is Ruby's job?", c: COLORS.foundations },
  { word: 'Where', use: 'Places', ex: 'Where is the cafe?', c: COLORS.hobbies },
  { word: 'Who', use: 'People', ex: "Who is Jo's teacher?", c: COLORS.town },
  { word: 'When', use: 'Times & dates', ex: 'When is dinner?', c: COLORS.questions },
  { word: 'Which', use: 'Choices', ex: 'Which is your car?', c: COLORS.routines },
  { word: 'Why', use: 'Reasons', ex: 'Why am I here?', c: COLORS.abilities },
  { word: 'How', use: 'Manner & age', ex: 'How old are you?', c: COLORS.ink },
];

const MATCHES = [
  { q: 'What is the time?', a: "It's 5 o'clock." },
  { q: 'When is your birthday?', a: 'July 23.' },
  { q: 'Which is your car?', a: 'The red sedan.' },
  { q: 'Why are you here?', a: 'For a meeting.' },
  { q: 'How old are you?', a: "I'm 25." },
  { q: 'Who is there?', a: "It's me, Marcus." },
];

export const Unit19OpenQuestions: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh03Locale();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(WH_WORDS[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);

  const m = MATCHES[qIdx];
  const opts = [m.a, MATCHES[(qIdx + 1) % MATCHES.length].a, MATCHES[(qIdx + 2) % MATCHES.length].a];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u19.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (() => {
        const activeWh = loc.u19.whWords[active.word as keyof typeof loc.u19.whWords];
        return (
        <View style={{ gap: 10 }}>
          <View style={[styles.hero, { borderColor: active.c }]}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={[styles.eyebrow, { color: active.c }]}>{activeWh?.use ?? active.use}</Text>
              <Text style={styles.big}>{active.word}</Text>
              {activeWh?.native ? (
                <Text style={{ fontSize: 13.5, fontWeight: '600', color: active.c, lineHeight: 20 }}>{activeWh.native}</Text>
              ) : null}
              <Text style={ui.screenSub}>{active.ex}</Text>
            </View>
            <Pressable onPress={() => speakText(active.ex)}>
              <IconVolume size={18} color={active.c} />
            </Pressable>
          </View>
          <View style={styles.grid}>
            {WH_WORDS.map((w) => {
              const wLoc = loc.u19.whWords[w.word as keyof typeof loc.u19.whWords];
              const isActive = active.word === w.word;
              return (
                <Pressable
                  key={w.word}
                  style={[styles.whBtn, { backgroundColor: isActive ? w.c : COLORS.canvas, borderColor: w.c }]}
                  onPress={() => { setActive(w); tapHaptic('light'); speakText(`${w.word}. ${w.ex}`); }}
                >
                  <Text style={[styles.whTxt, isActive && { color: '#FFFFFF' }]}>{w.word}</Text>
                  {wLoc?.native ? (
                    <Text style={[styles.whSub, { fontSize: 10.5, fontWeight: '600', lineHeight: 15, color: isActive ? 'rgba(255,255,255,0.95)' : COLORS.inkSecondary }]}>
                      {wLoc.native}
                    </Text>
                  ) : null}
                  <Text style={[styles.whSub, { lineHeight: 14 }, isActive && { color: 'rgba(255,255,255,0.85)' }]}>{wLoc?.use ?? w.use}</Text>
                </Pressable>
              );
            })}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u19.nextMatch}</Text>
          </Pressable>
        </View>
        );
      })()}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.eyebrow}>{loc.u19.matchWord} {qIdx + 1}/{MATCHES.length}</Text>
          <Text style={styles.big}>{m.q}</Text>
          {loc.u19.matchesNative?.[m.q] ? (
            <Text style={[ui.screenSub, { lineHeight: 20 }]}>{loc.u19.matchesNative[m.q]}</Text>
          ) : null}
          <View style={{ gap: 7 }}>
            {opts.map((opt) => (
              <Pressable
                key={opt}
                style={[styles.optBtn, picked === opt && (opt === m.a ? styles.ok : styles.bad)]}
                onPress={() => { setPicked(opt); tapHaptic(opt === m.a ? 'success' : 'light'); }}
              >
                <Text style={styles.whTxt}>{opt}</Text>
              </Pressable>
            ))}
          </View>
          {picked === m.a && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u19.exactMatch}</Text>
            </View>
          )}
          <Pressable
            style={[ui.btnPrimary, picked !== m.a && { opacity: 0.45 }]}
            disabled={picked !== m.a}
            onPress={() => {
              if (qIdx < MATCHES.length - 1) {
                setQIdx((i) => i + 1);
                setPicked(null);
              } else {
                onFinish();
              }
            }}
          >
            <Text style={ui.btnPrimaryText}>
              {qIdx < MATCHES.length - 1 ? loc.u19.nextMatchItem : loc.u19.completeBtn}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 2 },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.town, letterSpacing: 0.6, textTransform: 'uppercase' },
  big: { fontSize: 22, fontWeight: '800', color: COLORS.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  whBtn: { width: '30.8%', paddingVertical: 11, paddingHorizontal: 6, borderRadius: RADIUS.md, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', gap: 2 },
  whTxt: { fontSize: 14, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  whSub: { fontSize: 9.5, color: COLORS.inkTertiary, textAlign: 'center' },
  optBtn: { paddingVertical: 13, paddingHorizontal: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center' },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
