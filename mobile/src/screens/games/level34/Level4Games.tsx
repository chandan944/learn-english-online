import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { InversionFlipSvg } from '../../../components/AdvancedVisuals';
import {
  C1HedgeScaleSvg,
  MixedBridgeSvg,
  ReportedMirrorSvg,
} from '../../../components/Level34GameVisuals';
import { IdiomContrastSvg } from '../../../components/PhrasesGrammarVisuals';
import { speakText, tapHaptic } from '../../../core/adapters';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { Level34GameShell } from './Level34GameShell';

/** C1 Game 1: Negative Inversion & Cleft Focus (Units 51+). */
export const L4Game01InversionClefts: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [inverted, setInverted] = useState(true);

  return (
    <Level34GameShell
      badge="LEVEL 4 C1 · INVERSION & CLEFTS"
      title="Negative Adverb Inversion & Focus"
      heroSpeak="Never have I seen such precision. What stood out was clarity."
      playground={
        <View style={{ gap: 8 }}>
          <InversionFlipSvg inverted={inverted} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, !inverted && styles.pillActive]} onPress={() => setInverted(false)}>
              <Text style={[styles.pillTxt, !inverted && styles.pillTxtActive]}>Standard Order</Text>
            </Pressable>
            <Pressable style={[styles.pill, inverted && styles.pillActive]} onPress={() => setInverted(true)}>
              <Text style={[styles.pillTxt, inverted && styles.pillTxtActive]}>C1 Inverted Order</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: 'Build a C1 negative inversion starting with "Seldom":',
        tokens: ['seen', 'Seldom', 'have we', 'such teamwork.'],
        correctOrder: ['Seldom', 'have we', 'seen', 'such teamwork.'],
      }}
      questions={[
        { icon: 'vb:atom', prompt: 'Past Simple inversion: "Not only ___ she lead the sprint, she wrote tests."', speakSample: 'Not only did she lead the sprint, she wrote tests.', opts: ['did', 'was'], ans: 'did' },
        { icon: 'atlas:planet', prompt: 'What-cleft spotlight: "___ surprised everyone was the quiet launch."', speakSample: 'What surprised everyone was the quiet launch.', opts: ['What', 'Which'], ans: 'What' },
        { icon: 'obj:laptop', prompt: 'No sooner + than: "No sooner had we sat down ___ the rain began."', speakSample: 'No sooner had we sat down than the rain began.', opts: ['than', 'when'], ans: 'than' },
        { icon: 'subj:drama', prompt: 'It-cleft emphasis: "It was Maya ___ solved the routing bottleneck."', speakSample: 'It was Maya who solved the routing bottleneck.', opts: ['who', 'what'], ans: 'who' },
      ]}
      finishLabel="Complete C1 Game 1 (+50 XP)"
      onFinish={onFinish}
    />
  );
};

/** C1 Game 2: Mixed Conditionals & Causatives. */
export const L4Game02MixedRegrets: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [mixed, setMixed] = useState(true);

  return (
    <Level34GameShell
      badge="LEVEL 4 C1 · MIXED CONDITIONALS"
      title="Mixed Time Bridges & Causatives"
      heroSpeak="If I had booked earlier, I would be in Paris right now."
      playground={
        <View style={{ gap: 8 }}>
          <MixedBridgeSvg mixed={mixed} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, mixed && styles.pillActive]} onPress={() => setMixed(true)}>
              <Text style={[styles.pillTxt, mixed && styles.pillTxtActive]}>Mixed (Now Result)</Text>
            </Pressable>
            <Pressable style={[styles.pill, !mixed && styles.pillActive]} onPress={() => setMixed(false)}>
              <Text style={[styles.pillTxt, !mixed && styles.pillTxtActive]}>Pure 3rd (Past)</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: 'Connect a past regret to a present state ("now"):',
        tokens: ['more carefully,', 'would feel calm now.', 'If I had packed', 'I'],
        correctOrder: ['If I had packed', 'more carefully,', 'I', 'would feel calm now.'],
      }}
      questions={[
        { icon: 'atlas:rocket', prompt: 'Present cue "today": "If she had taken the flight, she ___ here today."', speakSample: 'If she had taken the flight, she would be here today.', opts: ['would be', 'would have been'], ans: 'would be' },
        { icon: 'vb:paintbrush', prompt: 'Causative passive: "We had the studio ___ before opening week."', speakSample: 'We had the studio painted before opening week.', opts: ['painted', 'painting'], ans: 'painted' },
        { icon: 'obj:watch', prompt: 'Future Perfect: "By December, Ava ___ completed the curriculum."', speakSample: 'By December, Ava will have completed the curriculum.', opts: ['will have', 'would have'], ans: 'will have' },
        { icon: 'atlas:volcano', prompt: 'Formal conditional inversion (omit "if"): "___ I known, I would have called."', speakSample: 'Had I known, I would have called.', opts: ['Had', 'Were'], ans: 'Had' },
      ]}
      finishLabel="Complete C1 Game 2 (+50 XP)"
      onFinish={onFinish}
    />
  );
};

/** C1 Game 3: Diplomatic Disagreement & Hedging. */
export const L4Game03HedgeDiplomacy: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [hedged, setHedged] = useState(true);

  return (
    <Level34GameShell
      badge="LEVEL 4 C1 · EXECUTIVE HEDGING"
      title="Diplomatic Stance & Softening"
      heroSpeak="With respect, we may want to revisit the third-quarter timeline."
      playground={
        <View style={{ gap: 8 }}>
          <C1HedgeScaleSvg hedged={hedged} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, !hedged && styles.pillActive]} onPress={() => setHedged(false)}>
              <Text style={[styles.pillTxt, !hedged && styles.pillTxtActive]}>Blunt Critique</Text>
            </Pressable>
            <Pressable
              style={[styles.pill, hedged && styles.pillActive]}
              onPress={() => {
                setHedged(true);
                speakText('With respect, we may want to revisit the third-quarter timeline.');
              }}
            >
              <Text style={[styles.pillTxt, hedged && styles.pillTxtActive]}>Diplomatic Hedged</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: 'Construct a polished C1 boardroom softening opener:',
        tokens: ['point,', 'That is a fair', 'the numbers suggest', 'however', 'a pause.'],
        correctOrder: ['That is a fair', 'point,', 'however', 'the numbers suggest', 'a pause.'],
      }}
      questions={[
        { icon: 'inst:saxophone', prompt: 'Executive disagreement: "With all due ___, I see one risk."', speakSample: 'With all due respect, I see one risk.', opts: ['respect', 'feeling'], ans: 'respect' },
        { icon: 'atlas:microscope', prompt: 'Academic hedge: "The results ___ to confirm our initial forecast."', speakSample: 'The results tend to confirm our initial forecast.', opts: ['tend', 'insist'], ans: 'tend' },
        { icon: 'town:bank', prompt: 'Distancing verb: "The merger is ___ expected to close in May."', speakSample: 'The merger is broadly expected to close in May.', opts: ['broadly', 'narrow'], ans: 'broadly' },
        { icon: 'obj:book', prompt: 'Softening modal: "Could we ___ explore a staggered rollout instead?"', speakSample: 'Could we perhaps explore a staggered rollout instead?', opts: ['perhaps', 'must'], ans: 'perhaps' },
      ]}
      finishLabel="Complete C1 Game 3 (+50 XP)"
      onFinish={onFinish}
    />
  );
};

/** C1 Game 4: Participle Clauses & Formal Subjunctive. */
export const L4Game04ParticiplesSubjunctive: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [sampleMode, setSampleMode] = useState<'participle' | 'subjunctive'>('participle');

  return (
    <Level34GameShell
      badge="LEVEL 4 C1 · COMPACT SYNTAX"
      title="Participle Clauses & Subjunctive"
      heroSpeak="Having reviewed the brief, the committee proposed that the team proceed."
      playground={
        <View style={{ gap: 8 }}>
          <View style={styles.sampleCard}>
            <Text style={styles.sampleEye}>
              {sampleMode === 'participle' ? 'PERFECT PARTICIPLE CLAUSE' : 'FORMAL MANDATIVE SUBJUNCTIVE'}
            </Text>
            <Text style={styles.sampleMain}>
              {sampleMode === 'participle'
                ? 'Having checked every page, Sam closed the file.'
                : 'They insisted that the engineer remain on standby.'}
            </Text>
            <Text style={styles.sampleSub}>
              {sampleMode === 'participle'
                ? 'Replaces "After she had checked..." cleanly in essays.'
                : 'Always keeps bare infinitive ("remain", NOT "remains").'}
            </Text>
          </View>
          <View style={styles.pillRow}>
            <Pressable
              style={[styles.pill, sampleMode === 'participle' && styles.pillActive]}
              onPress={() => setSampleMode('participle')}
            >
              <Text style={[styles.pillTxt, sampleMode === 'participle' && styles.pillTxtActive]}>
                Having + V3
              </Text>
            </Pressable>
            <Pressable
              style={[styles.pill, sampleMode === 'subjunctive' && styles.pillActive]}
              onPress={() => setSampleMode('subjunctive')}
            >
              <Text style={[styles.pillTxt, sampleMode === 'subjunctive' && styles.pillTxtActive]}>
                Subjunctive (Bare Base)
              </Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: 'Lead with a C1 Having-participle clause:',
        tokens: ['written', 'Having', 'the summary,', 'Nora stepped out.'],
        correctOrder: ['Having', 'written', 'the summary,', 'Nora stepped out.'],
      }}
      questions={[
        { icon: 'obj:laptop', prompt: 'Completed first: "___ completed the audit, Lucas briefed us."', speakSample: 'Having completed the audit, Lucas briefed us.', opts: ['Having', 'Had'], ans: 'Having' },
        { icon: 'town:bank', prompt: 'Formal recommendation: "We urge that she ___ the summit."', speakSample: 'We urge that she attend the summit.', opts: ['attend', 'attends'], ans: 'attend' },
        { icon: 'obj:notebook', prompt: 'Passive participle: "___ in clear English, the manual reads easily."', speakSample: 'Written in clear English, the manual reads easily.', opts: ['Written', 'Writing'], ans: 'Written' },
        { icon: 'subj:english', prompt: 'Urgency clause: "It is vital that everyone ___ informed promptly."', speakSample: 'It is vital that everyone be informed promptly.', opts: ['be', 'is'], ans: 'be' },
      ]}
      finishLabel="Complete C1 Game 4 (+50 XP)"
      onFinish={onFinish}
    />
  );
};

/** C1 Game 5: Media Reporting & Idiom Mastery Finale (Level 4 Units 41 & 69). */
export const L4Game05CritiqueIdioms: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [reported, setReported] = useState(true);

  return (
    <Level34GameShell
      badge="LEVEL 4 C1 · FINALE CHALLENGE"
      title="Impersonal Reporting & Executive Idioms"
      heroSpeak="It is widely reported that the startup will think outside the box."
      playground={
        <View style={{ gap: 8 }}>
          <ReportedMirrorSvg reported={reported} />
          <View style={styles.idiomShowcase}>
            <IdiomContrastSvg kind="box" size={44} />
            <IdiomContrastSvg kind="court" size={44} />
            <IdiomContrastSvg kind="clock" size={44} />
            <IdiomContrastSvg kind="mile" size={44} />
          </View>
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, reported && styles.pillActive]} onPress={() => setReported(true)}>
              <Text style={[styles.pillTxt, reported && styles.pillTxtActive]}>Show Reported Shift</Text>
            </Pressable>
            <Pressable style={[styles.pill, !reported && styles.pillActive]} onPress={() => setReported(false)}>
              <Text style={[styles.pillTxt, !reported && styles.pillTxtActive]}>Direct Quote</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: 'Construct an impersonal press reporting frame:',
        tokens: ['that', 'energy costs', 'will fall.', 'It is expected'],
        correctOrder: ['It is expected', 'that', 'energy costs', 'will fall.'],
      }}
      questions={[
        { icon: 'vb:newspaper', prompt: 'Journalism passive: "The CEO is ___ to have declined the offer."', speakSample: 'The CEO is understood to have declined the offer.', opts: ['understood', 'understanding'], ans: 'understood' },
        { icon: 'vb:printer', prompt: 'Bureaucratic friction idiom: "Let\'s cut through the ___."', speakSample: "Let's cut through the red tape.", opts: ['red tape', 'blue tape'], ans: 'red tape' },
        { icon: 'sport:soccer', prompt: 'Changing rules mid-project: "Stop moving the ___."', speakSample: 'Stop moving the goalposts.', opts: ['goalposts', 'markers'], ans: 'goalposts' },
        { icon: 'atlas:lightbulb', prompt: 'Rough estimate idiom: "Give me a ___ figure before noon."', speakSample: 'Give me a ballpark figure before noon.', opts: ['ballpark', 'stadium'], ans: 'ballpark' },
      ]}
      finishLabel="Graduate Level 4 C1 Mastery (+50 XP)"
      onFinish={onFinish}
    />
  );
};

const styles = StyleSheet.create({
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
  },
  pillActive: { backgroundColor: COLORS.town, borderColor: COLORS.town },
  pillTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.ink },
  pillTxtActive: { color: '#FFFFFF' },
  sampleCard: {
    padding: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.townSoft,
    borderWidth: 1,
    borderColor: COLORS.townBorder,
    gap: 4,
  },
  sampleEye: { fontSize: 9.5, fontWeight: '800', color: COLORS.town, letterSpacing: 0.6 },
  sampleMain: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  sampleSub: { fontSize: 11.5, color: COLORS.inkSecondary },
  idiomShowcase: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 6,
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
});
