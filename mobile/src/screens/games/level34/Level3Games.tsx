import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  ConditionalMeterSvg,
  PassiveShiftSvg,
  PastPerfectTimelineSvg,
} from '../../../components/AdvancedVisuals';
import {
  DeductionSpotlightSvg,
  ReportedMirrorSvg,
  SeparableSlotSvg,
  TenseClashSvg,
} from '../../../components/Level34GameVisuals';
import { speakText, tapHaptic } from '../../../core/adapters';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { Level34GameShell } from './Level34GameShell';

/** B1 Game 1: Making Conversation & Question Tags (Units 1 & 46). */
export const L3Game01Conversation: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [condTier, setCondTier] = useState<0 | 1 | 2 | 3>(1);

  return (
    <Level34GameShell
      badge="LEVEL 3 B1 · UNITS 01 & 46"
      title="Question Tags & Polite Requests"
      heroSpeak="You visited Kyoto last autumn, didn't you?"
      playground={
        <View style={{ gap: 8 }}>
          <ConditionalMeterSvg tier={condTier} />
          <View style={styles.pillRow}>
            {([0, 1, 2, 3] as const).map((t) => (
              <Pressable
                key={t}
                style={[styles.pill, condTier === t && styles.pillActive]}
                onPress={() => {
                  tapHaptic('light');
                  setCondTier(t);
                }}
              >
                <Text style={[styles.pillTxt, condTier === t && styles.pillTxtActive]}>
                  {t === 0 ? 'Zero Fact' : t === 1 ? 'First Future' : t === 2 ? 'Second Imagine' : 'Third Regret'}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      }
      snap={{
        label: 'Snap a natural question tag onto a compliment:',
        tokens: ["wasn't it?", 'The talk', 'was inspiring,'],
        correctOrder: ['The talk', 'was inspiring,', "wasn't it?"],
      }}
      questions={[
        { icon: 'town:cafe', prompt: 'Positive verb -> negative tag: "She speaks French, ___ she?"', speakSample: "She speaks French, doesn't she?", opts: ["doesn't", "isn't"], ans: "doesn't" },
        { icon: 'town:airport', prompt: 'Negative verb -> positive tag: "We aren\'t late, ___ we?"', speakSample: "We aren't late, are we?", opts: ['are', 'do'], ans: 'are' },
        { icon: 'food:coffee', prompt: 'Polite request (Unit 44): "Would you mind ___ the window?"', speakSample: 'Would you mind opening the window?', opts: ['opening', 'to open'], ans: 'opening' },
        { icon: 'obj:passport', prompt: 'Real future (Unit 50): "If the train arrives on time, we ___ catch lunch."', speakSample: 'If the train arrives on time, we will catch lunch.', opts: ['will', 'would'], ans: 'will' },
      ]}
      finishLabel="Complete B1 Game 1 (+50 XP)"
      onFinish={onFinish}
    />
  );
};

/** B1 Game 2: Narrative Tenses & Past Perfect (Units 62 & 64). */
export const L3Game02TensesStory: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [clash, setClash] = useState<'interrupted' | 'earlier'>('interrupted');
  const [focus, setFocus] = useState<'perfect' | 'continuous' | 'simple'>('perfect');

  return (
    <Level34GameShell
      badge="LEVEL 3 B1 · UNITS 62 & 64"
      title="Interrupted Stories & Past Perfect"
      heroSpeak="She had already locked the door before the taxi arrived."
      playground={
        <View style={{ gap: 8 }}>
          <TenseClashSvg mode={clash} />
          <View style={styles.pillRow}>
            {(
              [
                ['interrupted', 'Interrupted Story'],
                ['earlier', 'Earlier Event (had + V3)'],
              ] as const
            ).map(([k, lbl]) => (
              <Pressable
                key={k}
                style={[styles.pill, clash === k && styles.pillActive]}
                onPress={() => {
                  tapHaptic('light');
                  setClash(k);
                  speakText(
                    k === 'interrupted'
                      ? 'While I was walking home, rain started.'
                      : 'She had locked the house before leaving.'
                  );
                }}
              >
                <Text style={[styles.pillTxt, clash === k && styles.pillTxtActive]}>{lbl}</Text>
              </Pressable>
            ))}
          </View>
          <PastPerfectTimelineSvg focus={focus} />
          <View style={styles.pillRow}>
            {(['perfect', 'continuous', 'simple'] as const).map((f) => (
              <Pressable
                key={f}
                style={[styles.pill, focus === f && styles.pillActive]}
                onPress={() => setFocus(f)}
              >
                <Text style={[styles.pillTxt, focus === f && styles.pillTxtActive]}>
                  {f === 'perfect' ? 'had + V3' : f === 'continuous' ? 'was + -ing' : 'Main V2'}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      }
      snap={{
        label: 'Order the two past events chronologically:',
        tokens: ['already', 'before I arrived.', 'He had', 'left'],
        correctOrder: ['He had', 'already', 'left', 'before I arrived.'],
      }}
      questions={[
        { icon: 'atlas:rain', prompt: 'Background action: "While Ava ___ dinner, the doorbell rang."', speakSample: 'While Ava was cooking dinner, the doorbell rang.', opts: ['was cooking', 'cooked'], ans: 'was cooking' },
        { icon: 'obj:watch', prompt: 'Earlier event: "When we reached the station, the train ___ departed."', speakSample: 'When we reached the station, the train had departed.', opts: ['had', 'has'], ans: 'had' },
        { icon: 'hobby:read', prompt: 'Finished duration before past point: "I had lived there ___ five years."', speakSample: 'I had lived there for five years.', opts: ['for', 'since'], ans: 'for' },
        { icon: 'hobby:hike', prompt: 'Habit now gone (Unit 20): "We ___ go camping every August."', speakSample: 'We used to go camping every August.', opts: ['used to', 'use to'], ans: 'used to' },
      ]}
      finishLabel="Complete B1 Game 2 (+50 XP)"
      onFinish={onFinish}
    />
  );
};

/** B1 Game 3: Separable Phrasals & Passive Voice (Units 16 & 49). */
export const L3Game03PhrasalsVoice: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [split, setSplit] = useState(true);
  const [passive, setPassive] = useState(true);

  return (
    <Level34GameShell
      badge="LEVEL 3 B1 · UNITS 16 & 49"
      title="Separable Phrasals & Passive Focus"
      heroSpeak="Turn it off before sleeping. These chairs were built in Kyoto."
      playground={
        <View style={{ gap: 8 }}>
          <SeparableSlotSvg split={split} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, split && styles.pillActive]} onPress={() => setSplit(true)}>
              <Text style={[styles.pillTxt, split && styles.pillTxtActive]}>Split: Turn it off</Text>
            </Pressable>
            <Pressable style={[styles.pill, !split && styles.pillActive]} onPress={() => setSplit(false)}>
              <Text style={[styles.pillTxt, !split && styles.pillTxtActive]}>Noun: Turn off the lamp</Text>
            </Pressable>
          </View>
          <PassiveShiftSvg passive={passive} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, !passive && styles.pillActive]} onPress={() => setPassive(false)}>
              <Text style={[styles.pillTxt, !passive && styles.pillTxtActive]}>Active Clause</Text>
            </Pressable>
            <Pressable style={[styles.pill, passive && styles.pillActive]} onPress={() => setPassive(true)}>
              <Text style={[styles.pillTxt, passive && styles.pillTxtActive]}>Passive Clause</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: 'Place pronoun "them" cleanly inside the separable phrasal verb:',
        tokens: ['Please', 'put', 'away.', 'them'],
        correctOrder: ['Please', 'put', 'them', 'away.'],
      }}
      questions={[
        { icon: 'cloth:coat', prompt: 'Pronoun rule: "It was cold, so she put ___ on."', speakSample: 'It was cold, so she put it on.', opts: ['it', 'on it'], ans: 'it' },
        { icon: 'mat:wood', prompt: 'Passive focus: "This wooden desk ___ crafted by hand."', speakSample: 'This wooden desk was crafted by hand.', opts: ['was', 'were'], ans: 'was' },
        { icon: 'vb:printer', prompt: 'Postpone (Unit 45): "We had to ___ the meeting until Friday."', speakSample: 'We had to put off the meeting until Friday.', opts: ['put off', 'look into'], ans: 'put off' },
        { icon: 'home:house', prompt: 'Present passive: "Organic fruit ___ sold here daily."', speakSample: 'Organic fruit is sold here daily.', opts: ['is', 'are'], ans: 'is' },
      ]}
      finishLabel="Complete B1 Game 3 (+50 XP)"
      onFinish={onFinish}
    />
  );
};

/** B1 Game 4: Modal Deduction & Certainty (Units 40, 42 & 43). */
export const L3Game04DeductionModals: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [clue, setClue] = useState<'lights' | 'empty' | 'dark'>('lights');

  return (
    <Level34GameShell
      badge="LEVEL 3 B1 · UNITS 40 & 43"
      title="Detective Modal Deductions"
      heroSpeak="Her office lights are on, so she must be working late."
      playground={
        <View style={{ gap: 8 }}>
          <DeductionSpotlightSvg clue={clue} />
          <View style={styles.pillRow}>
            {(
              [
                ['lights', '99% Must Be'],
                ['dark', '50% Might Be'],
                ['empty', "0% Can't Be"],
              ] as const
            ).map(([k, lbl]) => (
              <Pressable
                key={k}
                style={[styles.pill, clue === k && styles.pillActive]}
                onPress={() => {
                  tapHaptic('light');
                  setClue(k);
                }}
              >
                <Text style={[styles.pillTxt, clue === k && styles.pillTxtActive]}>{lbl}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      }
      snap={{
        label: 'Deduce with 0% possibility using the visual clue:',
        tokens: ["That", 'be Tom;', 'he is abroad.', "can't"],
        correctOrder: ['That', "can't", 'be Tom;', 'he is abroad.'],
      }}
      questions={[
        { icon: 'atlas:lightbulb', prompt: 'Strong certainty: "He has slept 2 hours—he ___ be exhausted."', speakSample: 'He must be exhausted.', opts: ['must', "can't"], ans: 'must' },
        { icon: 'atlas:cloud', prompt: 'Possibility (Unit 40): "Take a coat; it ___ snow later."', speakSample: 'Take a coat; it might snow later.', opts: ['might', 'must'], ans: 'might' },
        { icon: 'obj:watch', prompt: 'Impossibility: "The museum closed at five, so they ___ be inside."', speakSample: 'The museum closed at five, so they cannot be inside.', opts: ["can't", "mustn't"], ans: "can't" },
        { icon: 'vb:pill', prompt: 'Strong external rule (Unit 42): "Passengers ___ carry passports."', speakSample: 'Passengers must carry passports.', opts: ['have to', 'might'], ans: 'have to' },
      ]}
      finishLabel="Complete B1 Game 4 (+50 XP)"
      onFinish={onFinish}
    />
  );
};

/** B1 Game 5: Reported Speech & Wishes (Units 69, 73 & 76). */
export const L3Game05ReportedWishes: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [reported, setReported] = useState(true);

  return (
    <Level34GameShell
      badge="LEVEL 3 B1 · UNITS 69 & 76"
      title="Reported Speech & Past Wishes"
      heroSpeak="Maya told me she was traveling to Lisbon the next day."
      playground={
        <View style={{ gap: 8 }}>
          <ReportedMirrorSvg reported={reported} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, !reported && styles.pillActive]} onPress={() => setReported(false)}>
              <Text style={[styles.pillTxt, !reported && styles.pillTxtActive]}>Direct Quote</Text>
            </Pressable>
            <Pressable style={[styles.pill, reported && styles.pillActive]} onPress={() => setReported(true)}>
              <Text style={[styles.pillTxt, reported && styles.pillTxtActive]}>Reported Backshift</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: 'Transform "will join" into reported speech:',
        tokens: ['she', 'me', 'Arun told', 'would call soon.'],
        correctOrder: ['Arun told', 'me', 'she', 'would call soon.'],
      }}
      questions={[
        { icon: 'subj:english', prompt: 'Listener present: "She ___ me the exam was straightforward."', speakSample: 'She told me the exam was straightforward.', opts: ['told', 'said'], ans: 'told' },
        { icon: 'town:train', prompt: 'Reported question: "He asked me ___ I lived nearby."', speakSample: 'He asked me if I lived nearby.', opts: ['if', 'did'], ans: 'if' },
        { icon: 'atlas:compass', prompt: 'Wish about now (Unit 76): "I wish I ___ closer to the beach."', speakSample: 'I wish I lived closer to the beach.', opts: ['lived', 'live'], ans: 'lived' },
        { icon: 'food:cake', prompt: 'Backshift modal: \'"I can swim"\' -> She said she ___ swim.', speakSample: 'She said she could swim.', opts: ['could', 'can'], ans: 'could' },
      ]}
      finishLabel="Graduate Level 3 Game Lab (+50 XP)"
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
  pillActive: { backgroundColor: COLORS.hobbies, borderColor: COLORS.hobbies },
  pillTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.ink },
  pillTxtActive: { color: '#FFFFFF' },
});
