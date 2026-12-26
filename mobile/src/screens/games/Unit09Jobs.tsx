import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh02Locale } from '../../i18n/curriculum/ch02.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const JOBS: Array<{ title: string; plural: string; place: string; clue: string; code: string; color: string }> = [
  { title: 'Doctor', plural: 'doctors', place: 'Hospital', clue: 'Treats sick patients', code: 'DR', color: COLORS.foundations },
  { title: 'Nurse', plural: 'nurses', place: 'Hospital', clue: 'Cares for patients daily', code: 'NR', color: COLORS.foundations },
  { title: 'Chef', plural: 'chefs', place: 'Restaurant', clue: 'Cooks meals professionally', code: 'CH', color: COLORS.questions },
  { title: 'Pilot', plural: 'pilots', place: 'Airport', clue: 'Flies airplanes safely', code: 'PL', color: COLORS.hobbies },
  { title: 'Teacher', plural: 'teachers', place: 'School', clue: 'Helps students learn', code: 'TC', color: COLORS.town },
  { title: 'Engineer', plural: 'engineers', place: 'Office / Site', clue: 'Designs systems & bridges', code: 'EN', color: COLORS.routines },
  { title: 'Scientist', plural: 'scientists', place: 'Laboratory', clue: 'Runs experiments', code: 'SC', color: COLORS.hobbies },
  { title: 'Vet', plural: 'vets', place: 'Clinic', clue: 'Treats sick animals', code: 'VT', color: COLORS.home },
  { title: 'Farmer', plural: 'farmers', place: 'Farm', clue: 'Grows crops & raises animals', code: 'FM', color: COLORS.routines },
  { title: 'Artist', plural: 'artists', place: 'Studio', clue: 'Paints, draws, creates', code: 'AR', color: COLORS.abilities },
  { title: 'Mechanic', plural: 'mechanics', place: 'Garage', clue: 'Repairs cars & engines', code: 'MC', color: COLORS.ink },
  { title: 'Police officer', plural: 'police officers', place: 'City', clue: 'Keeps neighborhoods safe', code: 'PO', color: COLORS.hobbies },
];

const QUIZ = [
  { clue: 'Who treats sick animals?', ans: 'Vet', opts: ['Vet', 'Chef', 'Pilot', 'Artist'] },
  { clue: 'Who cooks food in a restaurant?', ans: 'Chef', opts: ['Nurse', 'Chef', 'Farmer', 'Teacher'] },
  { clue: 'Who runs experiments in a lab?', ans: 'Scientist', opts: ['Driver', 'Pilot', 'Scientist', 'Mechanic'] },
  { clue: 'Who designs bridges and systems?', ans: 'Engineer', opts: ['Engineer', 'Artist', 'Nurse', 'Vet'] },
];

export const Unit09Jobs: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh02Locale();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(JOBS[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const q = QUIZ[qIdx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u09.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (() => {
        const jobLoc = loc.u09.jobs[active.title as keyof typeof loc.u09.jobs];
        return (
        <View style={{ gap: 12 }}>
          <View style={styles.hero}>
            <View style={[styles.badgeCircle, { backgroundColor: active.color }]}>
              <Text style={styles.badgeCode}>{active.code}</Text>
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{jobLoc?.place ?? active.place}</Text>
              <Text style={styles.title}>{active.title}</Text>
              {jobLoc?.native ? (
                <Text style={{ fontSize: 13.5, fontWeight: '600', lineHeight: 20, color: active.color }}>
                  {jobLoc.native}
                </Text>
              ) : null}
              <Text style={ui.screenSub}>{jobLoc?.clue ?? active.clue}</Text>
            </View>
            <Pressable onPress={() => speakText(`${active.title}. ${active.clue}.`)}>
              <IconVolume size={17} color={COLORS.routines} />
            </Pressable>
          </View>
          <View style={styles.grid3}>
            {JOBS.map((j) => (
              <Pressable
                key={j.title}
                style={[styles.jobTile, active.title === j.title && styles.active]}
                onPress={() => {
                  setActive(j);
                  tapHaptic('light');
                  speakText(j.title);
                }}
              >
                <View style={[styles.miniCircle, { backgroundColor: j.color }]}>
                  <Text style={styles.miniCode}>{j.code}</Text>
                </View>
                <Text style={styles.jobName} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{j.title}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u09.nextPlurals}</Text>
          </Pressable>
        </View>
        );
      })()}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u09.s1Title}</Text>
          {[
            ['driver -> drivers', 'Add -s for most jobs'],
            ['waitress -> waitresses', 'Add -es after -s / -ss'],
            ['businessman -> businessmen', '"-man" becomes "-men"'],
            ['businesswoman -> businesswomen', '"-woman" becomes "-women"'],
            ['police officer -> police officers', 'Pluralize the second word'],
          ].map(([ex, note], idx) => (
            <Pressable key={ex} style={styles.ruleCard} onPress={() => speakText(ex.replace('->', ' '))}>
              <Text style={styles.ruleMain}>{ex}</Text>
              <Text style={ui.screenSub}>{loc.u09.pluralNotes[idx] ?? note}</Text>
            </Pressable>
          ))}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u09.nextQuiz}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.eyebrow}>{loc.u09.clueWord} {qIdx + 1}/{QUIZ.length} · {loc.u09.scoreWord} {score}</Text>
          <Text style={styles.title}>{loc.u09.quizClues[qIdx] ?? q.clue}</Text>
          <View style={styles.grid2}>
            {q.opts.map((opt) => (
              <Pressable
                key={opt}
                style={[styles.opt, picked === opt && (opt === q.ans ? styles.active : styles.bad)]}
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
                <Text style={styles.ruleMain}>{opt}</Text>
              </Pressable>
            ))}
          </View>
          {picked && (
            <View style={picked === q.ans ? ui.feedbackOk : ui.feedbackWarn}>
              <IconCheck size={14} color={picked === q.ans ? COLORS.foundations : COLORS.questions} />
              <Text style={picked === q.ans ? ui.feedbackTextOk : ui.feedbackTextWarn}>{loc.u09.answerPrefix} {q.ans}</Text>
            </View>
          )}
          <Pressable
            style={[ui.btnPrimary, !picked && { opacity: 0.45 }]}
            disabled={!picked}
            onPress={() => {
              if (qIdx < QUIZ.length - 1) {
                setQIdx((i) => i + 1);
                setPicked(null);
              } else {
                onFinish();
              }
            }}
          >
            <Text style={ui.btnPrimaryText}>{qIdx < QUIZ.length - 1 ? loc.u09.nextClue : `${loc.u09.completePrefix} (${score}/${QUIZ.length})`}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  badgeCircle: { width: 50, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  badgeCode: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.routines, letterSpacing: 0.6, textTransform: 'uppercase' },
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  grid3: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  jobTile: { width: '30.8%', paddingVertical: 10, paddingHorizontal: 4, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle, alignItems: 'center', gap: 6 },
  miniCircle: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  miniCode: { color: '#FFFFFF', fontSize: 11.5, fontWeight: '800' },
  jobName: { fontSize: 10.5, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  ruleCard: { padding: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 2 },
  ruleMain: { fontSize: 14.5, fontWeight: '700', color: COLORS.ink },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opt: { width: '47.5%', minHeight: 48, paddingVertical: 8, paddingHorizontal: 8, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
  active: { borderColor: COLORS.routines, backgroundColor: COLORS.routinesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
