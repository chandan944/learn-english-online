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
import { useLevel34GameLocale } from '../../../i18n/curriculum/level34.games';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { Level34GameShell } from './Level34GameShell';

/** C1 Game 1: Negative Inversion & Cleft Focus (Units 51+). */
export const L4Game01InversionClefts: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useLevel34GameLocale('L4-01');
  const [inverted, setInverted] = useState(true);

  return (
    <Level34GameShell
      badge={loc.badge}
      title={loc.title}
      heroSpeak="Never have I seen such precision. What stood out was clarity."
      playground={
        <View style={{ gap: 8 }}>
          <InversionFlipSvg inverted={inverted} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, !inverted && styles.pillActive]} onPress={() => setInverted(false)}>
              <Text style={[styles.pillTxt, !inverted && styles.pillTxtActive]}>{loc.pills[0]}</Text>
            </Pressable>
            <Pressable style={[styles.pill, inverted && styles.pillActive]} onPress={() => setInverted(true)}>
              <Text style={[styles.pillTxt, inverted && styles.pillTxtActive]}>{loc.pills[1]}</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: loc.snapLabel,
        tokens: ['seen', 'Seldom', 'have we', 'such teamwork.'],
        correctOrder: ['Seldom', 'have we', 'seen', 'such teamwork.'],
      }}
      questions={[
        { icon: 'vb:atom', prompt: 'Past Simple inversion: "Not only ___ she lead the sprint, she wrote tests."', clue: loc.qClues[0], speakSample: 'Not only did she lead the sprint, she wrote tests.', opts: ['did', 'was'], ans: 'did' },
        { icon: 'atlas:planet', prompt: 'What-cleft spotlight: "___ surprised everyone was the quiet launch."', clue: loc.qClues[1], speakSample: 'What surprised everyone was the quiet launch.', opts: ['What', 'Which'], ans: 'What' },
        { icon: 'obj:laptop', prompt: 'No sooner + than: "No sooner had we sat down ___ the rain began."', clue: loc.qClues[2], speakSample: 'No sooner had we sat down than the rain began.', opts: ['than', 'when'], ans: 'than' },
        { icon: 'subj:drama', prompt: 'It-cleft emphasis: "It was Maya ___ solved the routing bottleneck."', clue: loc.qClues[3], speakSample: 'It was Maya who solved the routing bottleneck.', opts: ['who', 'what'], ans: 'who' },
      ]}
      finishLabel={loc.finishLabel}
      onFinish={onFinish}
    />
  );
};

/** C1 Game 2: Mixed Conditionals & Causatives. */
export const L4Game02MixedRegrets: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useLevel34GameLocale('L4-02');
  const [mixed, setMixed] = useState(true);

  return (
    <Level34GameShell
      badge={loc.badge}
      title={loc.title}
      heroSpeak="If I had booked earlier, I would be in Paris right now."
      playground={
        <View style={{ gap: 8 }}>
          <MixedBridgeSvg mixed={mixed} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, mixed && styles.pillActive]} onPress={() => setMixed(true)}>
              <Text style={[styles.pillTxt, mixed && styles.pillTxtActive]}>{loc.pills[0]}</Text>
            </Pressable>
            <Pressable style={[styles.pill, !mixed && styles.pillActive]} onPress={() => setMixed(false)}>
              <Text style={[styles.pillTxt, !mixed && styles.pillTxtActive]}>{loc.pills[1]}</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: loc.snapLabel,
        tokens: ['more carefully,', 'would feel calm now.', 'If I had packed', 'I'],
        correctOrder: ['If I had packed', 'more carefully,', 'I', 'would feel calm now.'],
      }}
      questions={[
        { icon: 'atlas:rocket', prompt: 'Present cue "today": "If she had taken the flight, she ___ here today."', clue: loc.qClues[0], speakSample: 'If she had taken the flight, she would be here today.', opts: ['would be', 'would have been'], ans: 'would be' },
        { icon: 'vb:paintbrush', prompt: 'Causative passive: "We had the studio ___ before opening week."', clue: loc.qClues[1], speakSample: 'We had the studio painted before opening week.', opts: ['painted', 'painting'], ans: 'painted' },
        { icon: 'obj:watch', prompt: 'Future Perfect: "By December, Ava ___ completed the curriculum."', clue: loc.qClues[2], speakSample: 'By December, Ava will have completed the curriculum.', opts: ['will have', 'would have'], ans: 'will have' },
        { icon: 'atlas:volcano', prompt: 'Formal conditional inversion (omit "if"): "___ I known, I would have called."', clue: loc.qClues[3], speakSample: 'Had I known, I would have called.', opts: ['Had', 'Were'], ans: 'Had' },
      ]}
      finishLabel={loc.finishLabel}
      onFinish={onFinish}
    />
  );
};

/** C1 Game 3: Diplomatic Disagreement & Hedging. */
export const L4Game03HedgeDiplomacy: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useLevel34GameLocale('L4-03');
  const [hedged, setHedged] = useState(true);

  return (
    <Level34GameShell
      badge={loc.badge}
      title={loc.title}
      heroSpeak="With respect, we may want to revisit the third-quarter timeline."
      playground={
        <View style={{ gap: 8 }}>
          <C1HedgeScaleSvg hedged={hedged} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, !hedged && styles.pillActive]} onPress={() => setHedged(false)}>
              <Text style={[styles.pillTxt, !hedged && styles.pillTxtActive]}>{loc.pills[0]}</Text>
            </Pressable>
            <Pressable
              style={[styles.pill, hedged && styles.pillActive]}
              onPress={() => {
                setHedged(true);
                speakText('With respect, we may want to revisit the third-quarter timeline.');
              }}
            >
              <Text style={[styles.pillTxt, hedged && styles.pillTxtActive]}>{loc.pills[1]}</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: loc.snapLabel,
        tokens: ['point,', 'That is a fair', 'the numbers suggest', 'however', 'a pause.'],
        correctOrder: ['That is a fair', 'point,', 'however', 'the numbers suggest', 'a pause.'],
      }}
      questions={[
        { icon: 'inst:saxophone', prompt: 'Executive disagreement: "With all due ___, I see one risk."', clue: loc.qClues[0], speakSample: 'With all due respect, I see one risk.', opts: ['respect', 'feeling'], ans: 'respect' },
        { icon: 'atlas:microscope', prompt: 'Academic hedge: "The results ___ to confirm our initial forecast."', clue: loc.qClues[1], speakSample: 'The results tend to confirm our initial forecast.', opts: ['tend', 'insist'], ans: 'tend' },
        { icon: 'town:bank', prompt: 'Distancing verb: "The merger is ___ expected to close in May."', clue: loc.qClues[2], speakSample: 'The merger is broadly expected to close in May.', opts: ['broadly', 'narrow'], ans: 'broadly' },
        { icon: 'obj:book', prompt: 'Softening modal: "Could we ___ explore a staggered rollout instead?"', clue: loc.qClues[3], speakSample: 'Could we perhaps explore a staggered rollout instead?', opts: ['perhaps', 'must'], ans: 'perhaps' },
      ]}
      finishLabel={loc.finishLabel}
      onFinish={onFinish}
    />
  );
};

/** C1 Game 4: Participle Clauses & Formal Subjunctive. */
export const L4Game04ParticiplesSubjunctive: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useLevel34GameLocale('L4-04');
  const [sampleMode, setSampleMode] = useState<'participle' | 'subjunctive'>('participle');

  return (
    <Level34GameShell
      badge={loc.badge}
      title={loc.title}
      heroSpeak="Having reviewed the brief, the committee proposed that the team proceed."
      playground={
        <View style={{ gap: 8 }}>
          <View style={styles.sampleCard}>
            <Text style={styles.sampleEye}>
              {sampleMode === 'participle'
                ? loc.extra?.participleEye ?? 'PERFECT PARTICIPLE CLAUSE'
                : loc.extra?.subjunctiveEye ?? 'FORMAL MANDATIVE SUBJUNCTIVE'}
            </Text>
            <Text style={styles.sampleMain}>
              {sampleMode === 'participle'
                ? 'Having checked every page, Sam closed the file.'
                : 'They insisted that the engineer remain on standby.'}
            </Text>
            <Text style={styles.sampleSub}>
              {sampleMode === 'participle'
                ? loc.extra?.participleSub ?? 'Replaces "After she had checked..." cleanly in essays.'
                : loc.extra?.subjunctiveSub ?? 'Always keeps bare infinitive ("remain", NOT "remains").'}
            </Text>
          </View>
          <View style={styles.pillRow}>
            <Pressable
              style={[styles.pill, sampleMode === 'participle' && styles.pillActive]}
              onPress={() => setSampleMode('participle')}
            >
              <Text style={[styles.pillTxt, sampleMode === 'participle' && styles.pillTxtActive]}>
                {loc.pills[0]}
              </Text>
            </Pressable>
            <Pressable
              style={[styles.pill, sampleMode === 'subjunctive' && styles.pillActive]}
              onPress={() => setSampleMode('subjunctive')}
            >
              <Text style={[styles.pillTxt, sampleMode === 'subjunctive' && styles.pillTxtActive]}>
                {loc.pills[1]}
              </Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: loc.snapLabel,
        tokens: ['written', 'Having', 'the summary,', 'Nora stepped out.'],
        correctOrder: ['Having', 'written', 'the summary,', 'Nora stepped out.'],
      }}
      questions={[
        { icon: 'obj:laptop', prompt: 'Completed first: "___ completed the audit, Lucas briefed us."', clue: loc.qClues[0], speakSample: 'Having completed the audit, Lucas briefed us.', opts: ['Having', 'Had'], ans: 'Having' },
        { icon: 'town:bank', prompt: 'Formal recommendation: "We urge that she ___ the summit."', clue: loc.qClues[1], speakSample: 'We urge that she attend the summit.', opts: ['attend', 'attends'], ans: 'attend' },
        { icon: 'obj:notebook', prompt: 'Passive participle: "___ in clear English, the manual reads easily."', clue: loc.qClues[2], speakSample: 'Written in clear English, the manual reads easily.', opts: ['Written', 'Writing'], ans: 'Written' },
        { icon: 'subj:english', prompt: 'Urgency clause: "It is vital that everyone ___ informed promptly."', clue: loc.qClues[3], speakSample: 'It is vital that everyone be informed promptly.', opts: ['be', 'is'], ans: 'be' },
      ]}
      finishLabel={loc.finishLabel}
      onFinish={onFinish}
    />
  );
};

/** C1 Game 5: Media Reporting & Idiom Mastery Finale (Level 4 Units 41 & 69). */
export const L4Game05CritiqueIdioms: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useLevel34GameLocale('L4-05');
  const [reported, setReported] = useState(true);

  return (
    <Level34GameShell
      badge={loc.badge}
      title={loc.title}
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
              <Text style={[styles.pillTxt, reported && styles.pillTxtActive]}>{loc.pills[0]}</Text>
            </Pressable>
            <Pressable style={[styles.pill, !reported && styles.pillActive]} onPress={() => setReported(false)}>
              <Text style={[styles.pillTxt, !reported && styles.pillTxtActive]}>{loc.pills[1]}</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: loc.snapLabel,
        tokens: ['that', 'energy costs', 'will fall.', 'It is expected'],
        correctOrder: ['It is expected', 'that', 'energy costs', 'will fall.'],
      }}
      questions={[
        { icon: 'vb:newspaper', prompt: 'Journalism passive: "The CEO is ___ to have declined the offer."', clue: loc.qClues[0], speakSample: 'The CEO is understood to have declined the offer.', opts: ['understood', 'understanding'], ans: 'understood' },
        { icon: 'vb:printer', prompt: 'Bureaucratic friction idiom: "Let\'s cut through the ___."', clue: loc.qClues[1], speakSample: "Let's cut through the red tape.", opts: ['red tape', 'blue tape'], ans: 'red tape' },
        { icon: 'sport:soccer', prompt: 'Changing rules mid-project: "Stop moving the ___."', clue: loc.qClues[2], speakSample: 'Stop moving the goalposts.', opts: ['goalposts', 'markers'], ans: 'goalposts' },
        { icon: 'atlas:lightbulb', prompt: 'Rough estimate idiom: "Give me a ___ figure before noon."', clue: loc.qClues[3], speakSample: 'Give me a ballpark figure before noon.', opts: ['ballpark', 'stadium'], ans: 'ballpark' },
      ]}
      finishLabel={loc.finishLabel}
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
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: 8,
    paddingVertical: 6,
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
});
