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
import { useLevel34GameLocale } from '../../../i18n/curriculum/level34.games';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { Level34GameShell } from './Level34GameShell';

/** B1 Game 1: Making Conversation & Question Tags (Units 1 & 46). */
export const L3Game01Conversation: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useLevel34GameLocale('L3-01');
  const [condTier, setCondTier] = useState<0 | 1 | 2 | 3>(1);

  return (
    <Level34GameShell
      badge={loc.badge}
      title={loc.title}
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
                  {loc.pills[t]}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      }
      snap={{
        label: loc.snapLabel,
        tokens: ["wasn't it?", 'The talk', 'was inspiring,'],
        correctOrder: ['The talk', 'was inspiring,', "wasn't it?"],
      }}
      questions={[
        { icon: 'town:cafe', prompt: 'Positive verb -> negative tag: "She speaks French, ___ she?"', clue: loc.qClues[0], speakSample: "She speaks French, doesn't she?", opts: ["doesn't", "isn't"], ans: "doesn't" },
        { icon: 'town:airport', prompt: 'Negative verb -> positive tag: "We aren\'t late, ___ we?"', clue: loc.qClues[1], speakSample: "We aren't late, are we?", opts: ['are', 'do'], ans: 'are' },
        { icon: 'food:coffee', prompt: 'Polite request (Unit 44): "Would you mind ___ the window?"', clue: loc.qClues[2], speakSample: 'Would you mind opening the window?', opts: ['opening', 'to open'], ans: 'opening' },
        { icon: 'obj:passport', prompt: 'Real future (Unit 50): "If the train arrives on time, we ___ catch lunch."', clue: loc.qClues[3], speakSample: 'If the train arrives on time, we will catch lunch.', opts: ['will', 'would'], ans: 'will' },
      ]}
      finishLabel={loc.finishLabel}
      onFinish={onFinish}
    />
  );
};

/** B1 Game 2: Narrative Tenses & Past Perfect (Units 62 & 64). */
export const L3Game02TensesStory: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useLevel34GameLocale('L3-02');
  const [clash, setClash] = useState<'interrupted' | 'earlier'>('interrupted');
  const [focus, setFocus] = useState<'perfect' | 'continuous' | 'simple'>('perfect');

  return (
    <Level34GameShell
      badge={loc.badge}
      title={loc.title}
      heroSpeak="She had already locked the door before the taxi arrived."
      playground={
        <View style={{ gap: 8 }}>
          <TenseClashSvg mode={clash} />
          <View style={styles.pillRow}>
            {(
              [
                ['interrupted', loc.pills[0]],
                ['earlier', loc.pills[1]],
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
            {(['perfect', 'continuous', 'simple'] as const).map((f, fIdx) => (
              <Pressable
                key={f}
                style={[styles.pill, focus === f && styles.pillActive]}
                onPress={() => setFocus(f)}
              >
                <Text style={[styles.pillTxt, focus === f && styles.pillTxtActive]}>
                  {loc.pills[2 + fIdx]}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      }
      snap={{
        label: loc.snapLabel,
        tokens: ['already', 'before I arrived.', 'He had', 'left'],
        correctOrder: ['He had', 'already', 'left', 'before I arrived.'],
      }}
      questions={[
        { icon: 'atlas:rain', prompt: 'Background action: "While Ava ___ dinner, the doorbell rang."', clue: loc.qClues[0], speakSample: 'While Ava was cooking dinner, the doorbell rang.', opts: ['was cooking', 'cooked'], ans: 'was cooking' },
        { icon: 'obj:watch', prompt: 'Earlier event: "When we reached the station, the train ___ departed."', clue: loc.qClues[1], speakSample: 'When we reached the station, the train had departed.', opts: ['had', 'has'], ans: 'had' },
        { icon: 'hobby:read', prompt: 'Finished duration before past point: "I had lived there ___ five years."', clue: loc.qClues[2], speakSample: 'I had lived there for five years.', opts: ['for', 'since'], ans: 'for' },
        { icon: 'hobby:hike', prompt: 'Habit now gone (Unit 20): "We ___ go camping every August."', clue: loc.qClues[3], speakSample: 'We used to go camping every August.', opts: ['used to', 'use to'], ans: 'used to' },
      ]}
      finishLabel={loc.finishLabel}
      onFinish={onFinish}
    />
  );
};

/** B1 Game 3: Separable Phrasals & Passive Voice (Units 16 & 49). */
export const L3Game03PhrasalsVoice: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useLevel34GameLocale('L3-03');
  const [split, setSplit] = useState(true);
  const [passive, setPassive] = useState(true);

  return (
    <Level34GameShell
      badge={loc.badge}
      title={loc.title}
      heroSpeak="Turn it off before sleeping. These chairs were built in Kyoto."
      playground={
        <View style={{ gap: 8 }}>
          <SeparableSlotSvg split={split} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, split && styles.pillActive]} onPress={() => setSplit(true)}>
              <Text style={[styles.pillTxt, split && styles.pillTxtActive]}>{loc.pills[0]}</Text>
            </Pressable>
            <Pressable style={[styles.pill, !split && styles.pillActive]} onPress={() => setSplit(false)}>
              <Text style={[styles.pillTxt, !split && styles.pillTxtActive]}>{loc.pills[1]}</Text>
            </Pressable>
          </View>
          <PassiveShiftSvg passive={passive} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, !passive && styles.pillActive]} onPress={() => setPassive(false)}>
              <Text style={[styles.pillTxt, !passive && styles.pillTxtActive]}>{loc.pills[2]}</Text>
            </Pressable>
            <Pressable style={[styles.pill, passive && styles.pillActive]} onPress={() => setPassive(true)}>
              <Text style={[styles.pillTxt, passive && styles.pillTxtActive]}>{loc.pills[3]}</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: loc.snapLabel,
        tokens: ['Please', 'put', 'away.', 'them'],
        correctOrder: ['Please', 'put', 'them', 'away.'],
      }}
      questions={[
        { icon: 'cloth:coat', prompt: 'Pronoun rule: "It was cold, so she put ___ on."', clue: loc.qClues[0], speakSample: 'It was cold, so she put it on.', opts: ['it', 'on it'], ans: 'it' },
        { icon: 'mat:wood', prompt: 'Passive focus: "This wooden desk ___ crafted by hand."', clue: loc.qClues[1], speakSample: 'This wooden desk was crafted by hand.', opts: ['was', 'were'], ans: 'was' },
        { icon: 'vb:printer', prompt: 'Postpone (Unit 45): "We had to ___ the meeting until Friday."', clue: loc.qClues[2], speakSample: 'We had to put off the meeting until Friday.', opts: ['put off', 'look into'], ans: 'put off' },
        { icon: 'home:house', prompt: 'Present passive: "Organic fruit ___ sold here daily."', clue: loc.qClues[3], speakSample: 'Organic fruit is sold here daily.', opts: ['is', 'are'], ans: 'is' },
      ]}
      finishLabel={loc.finishLabel}
      onFinish={onFinish}
    />
  );
};

/** B1 Game 4: Modal Deduction & Certainty (Units 40, 42 & 43). */
export const L3Game04DeductionModals: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useLevel34GameLocale('L3-04');
  const [clue, setClue] = useState<'lights' | 'empty' | 'dark'>('lights');

  return (
    <Level34GameShell
      badge={loc.badge}
      title={loc.title}
      heroSpeak="Her office lights are on, so she must be working late."
      playground={
        <View style={{ gap: 8 }}>
          <DeductionSpotlightSvg clue={clue} />
          <View style={styles.pillRow}>
            {(
              [
                ['lights', loc.pills[0]],
                ['dark', loc.pills[1]],
                ['empty', loc.pills[2]],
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
        label: loc.snapLabel,
        tokens: ["That", 'be Tom;', 'he is abroad.', "can't"],
        correctOrder: ['That', "can't", 'be Tom;', 'he is abroad.'],
      }}
      questions={[
        { icon: 'atlas:lightbulb', prompt: 'Strong certainty: "He has slept 2 hours—he ___ be exhausted."', clue: loc.qClues[0], speakSample: 'He must be exhausted.', opts: ['must', "can't"], ans: 'must' },
        { icon: 'atlas:cloud', prompt: 'Possibility (Unit 40): "Take a coat; it ___ snow later."', clue: loc.qClues[1], speakSample: 'Take a coat; it might snow later.', opts: ['might', 'must'], ans: 'might' },
        { icon: 'obj:watch', prompt: 'Impossibility: "The museum closed at five, so they ___ be inside."', clue: loc.qClues[2], speakSample: 'The museum closed at five, so they cannot be inside.', opts: ["can't", "mustn't"], ans: "can't" },
        { icon: 'vb:pill', prompt: 'Strong external rule (Unit 42): "Passengers ___ carry passports."', clue: loc.qClues[3], speakSample: 'Passengers must carry passports.', opts: ['have to', 'might'], ans: 'have to' },
      ]}
      finishLabel={loc.finishLabel}
      onFinish={onFinish}
    />
  );
};

/** B1 Game 5: Reported Speech & Wishes (Units 69, 73 & 76). */
export const L3Game05ReportedWishes: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useLevel34GameLocale('L3-05');
  const [reported, setReported] = useState(true);

  return (
    <Level34GameShell
      badge={loc.badge}
      title={loc.title}
      heroSpeak="Maya told me she was traveling to Lisbon the next day."
      playground={
        <View style={{ gap: 8 }}>
          <ReportedMirrorSvg reported={reported} />
          <View style={styles.pillRow}>
            <Pressable style={[styles.pill, !reported && styles.pillActive]} onPress={() => setReported(false)}>
              <Text style={[styles.pillTxt, !reported && styles.pillTxtActive]}>{loc.pills[0]}</Text>
            </Pressable>
            <Pressable style={[styles.pill, reported && styles.pillActive]} onPress={() => setReported(true)}>
              <Text style={[styles.pillTxt, reported && styles.pillTxtActive]}>{loc.pills[1]}</Text>
            </Pressable>
          </View>
        </View>
      }
      snap={{
        label: loc.snapLabel,
        tokens: ['she', 'me', 'Arun told', 'would call soon.'],
        correctOrder: ['Arun told', 'me', 'she', 'would call soon.'],
      }}
      questions={[
        { icon: 'subj:english', prompt: 'Listener present: "She ___ me the exam was straightforward."', clue: loc.qClues[0], speakSample: 'She told me the exam was straightforward.', opts: ['told', 'said'], ans: 'told' },
        { icon: 'town:train', prompt: 'Reported question: "He asked me ___ I lived nearby."', clue: loc.qClues[1], speakSample: 'He asked me if I lived nearby.', opts: ['if', 'did'], ans: 'if' },
        { icon: 'atlas:compass', prompt: 'Wish about now (Unit 76): "I wish I ___ closer to the beach."', clue: loc.qClues[2], speakSample: 'I wish I lived closer to the beach.', opts: ['lived', 'live'], ans: 'lived' },
        { icon: 'food:cake', prompt: 'Backshift modal: \'"I can swim"\' -> She said she ___ swim.', clue: loc.qClues[3], speakSample: 'She said she could swim.', opts: ['could', 'can'], ans: 'could' },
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
  pillActive: { backgroundColor: COLORS.hobbies, borderColor: COLORS.hobbies },
  pillTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.ink },
  pillTxtActive: { color: '#FFFFFF' },
});
