import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconMessage, IconVolume } from '../../components/Icons';
import { IllustratedWordSvg } from '../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../core/adapters';
import {
  EVERYDAY_PHRASES,
  GRAMMAR_BLUEPRINTS,
  LEVEL_2_UNITS,
} from '../../data/multiBooks';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';
import { L2Unit03Wearing } from '../games/level2/L2Unit03Wearing';
import { L2Unit04WhatsHappening } from '../games/level2/L2Unit04WhatsHappening';
import { L2Unit05ActionState } from '../games/level2/L2Unit05ActionState';
import { L2Unit06Feelings } from '../games/level2/L2Unit06Feelings';
import { L2Unit08Transport } from '../games/level2/L2Unit08Transport';
import { L2Unit09Exceptions } from '../games/level2/L2Unit09Exceptions';
import { L2Unit10BodyHealth } from '../games/level2/L2Unit10BodyHealth';
import { L2Unit12Weather } from '../games/level2/L2Unit12Weather';
import { L2Unit15Comparisons } from '../games/level2/L2Unit15Comparisons';
import { L2Unit16Superlatives } from '../games/level2/L2Unit16Superlatives';
import { L2Unit17Geography } from '../games/level2/L2Unit17Geography';
import { L2Unit18ChoicesIrregular } from '../games/level2/L2Unit18ChoicesIrregular';
import { L2Unit19NumbersDates } from '../games/level2/L2Unit19NumbersDates';
import { L2Unit22PastToBe } from '../games/level2/L2Unit22PastToBe';
import { L2Unit23PastRegular } from '../games/level2/L2Unit23PastRegular';
import { L2Unit24PastCould } from '../games/level2/L2Unit24PastCould';
import { L2Unit26IrregularStory } from '../games/level2/L2Unit26IrregularStory';
import { L2Unit27Tools } from '../games/level2/L2Unit27Tools';
import { L2Unit28StoryDid } from '../games/level2/L2Unit28StoryDid';
import { L2Unit36FutureGoingTo } from '../games/level2/L2Unit36FutureGoingTo';
import { L2Unit38AnimalsWill } from '../games/level2/L2Unit38AnimalsWill';
import { L2Unit40AdviceRules } from '../games/level2/L2Unit40AdviceRules';
import { L2Unit46PresentPerfect } from '../games/level2/L2Unit46PresentPerfect';
import { L2Unit48EatingOut } from '../games/level2/L2Unit48EatingOut';
import { L2Unit49Achievements } from '../games/level2/L2Unit49Achievements';

export const PhrasesStudio: React.FC<{ onPracticeInChat: () => void }> = ({ onPracticeInChat }) => {
  const [tone, setTone] = useState<'polite' | 'casual'>('polite');

  return (
    <View style={{ gap: 11 }}>
      <View style={styles.toggleRow}>
        {(['polite', 'casual'] as const).map((t) => (
          <Pressable key={t} style={[ui.chip, tone === t && ui.chipActive]} onPress={() => setTone(t)}>
            <Text style={[ui.chipText, tone === t && ui.chipTextActive]}>
              {t === 'polite' ? 'Polite / Natural' : 'Casual / Fast'}
            </Text>
          </Pressable>
        ))}
      </View>

      {EVERYDAY_PHRASES.map((p) => {
        const line = tone === 'polite' ? p.polite : p.casual;
        return (
          <View key={p.id} style={[ui.card, { gap: 10 }]}>
            <View style={styles.row}>
              <IllustratedWordSvg icon={p.icon} size={52} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.eyebrow}>{p.scenario.toUpperCase()} SCENARIO</Text>
                <Text style={styles.quote}>“{line}”</Text>
                <Text style={ui.screenSub}>{p.note}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Pressable style={[ui.btnSecondary, ui.btnSmall, { flex: 1 }]} onPress={() => speakText(line)}>
                <IconVolume size={14} color={COLORS.foundations} />
                <Text style={ui.btnSecondaryText}>Speak</Text>
              </Pressable>
              <Pressable style={[ui.btnPrimary, ui.btnSmall, { flex: 1 }]} onPress={onPracticeInChat}>
                <IconMessage size={14} color={COLORS.inkInverse} />
                <Text style={ui.btnPrimaryText}>Use in Chat</Text>
              </Pressable>
            </View>
          </View>
        );
      })}
    </View>
  );
};

export const GrammarStudio: React.FC = () => {
  const [picked, setPicked] = useState<Record<string, string>>({});

  return (
    <View style={{ gap: 11 }}>
      {GRAMMAR_BLUEPRINTS.map((g) => (
        <View key={g.id} style={[ui.card, { gap: 10 }]}>
          <View style={styles.rowBetween}>
            <Text style={styles.title}>{g.title}</Text>
            <View style={ui.badge}><Text style={ui.badgeText}>{g.level}</Text></View>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {g.blocks.map((b) => (
              <View key={b.label} style={[styles.blk, { backgroundColor: b.bg }]}>
                <Text style={styles.blkTxt}>{b.label}</Text>
              </View>
            ))}
          </ScrollView>
          <Pressable style={styles.sayBox} onPress={() => speakText(g.example)}>
            <Text style={[styles.bold, { flex: 1 }]}>{g.example}</Text>
            <IconVolume size={16} color={COLORS.abilities} />
          </Pressable>
          <Text style={ui.screenSub}>{g.tip}</Text>
          <Text style={styles.bold}>Check: {g.q}</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {g.opts.map((opt) => {
              const ok = picked[g.id] === opt && opt === g.ans;
              const bad = picked[g.id] === opt && opt !== g.ans;
              return (
                <Pressable
                  key={opt}
                  style={[styles.btn, ok && styles.ok, bad && styles.bad]}
                  onPress={() => { setPicked((p) => ({ ...p, [g.id]: opt })); tapHaptic(opt === g.ans ? 'success' : 'light'); }}
                >
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
};

const L2_PLAYABLE = new Set(Array.from({ length: 49 }, (_, i) => String(i + 1).padStart(2, '0')));

export const Level2to4Studio: React.FC<{ level: '2' | '3' | '4' }> = ({ level }) => {
  const [ans, setAns] = useState<Record<number, string>>({});
  const [activeL2, setActiveL2] = useState<string | null>(null);
  const [doneL2, setDoneL2] = useState<string[]>([]);

  if (level === '2') {
    if (activeL2) {
      const finishL2 = (code: string) => {
        tapHaptic('success');
        if (!doneL2.includes(code)) setDoneL2((p) => [...p, code]);
        setActiveL2(null);
      };
      return (
        <View style={{ gap: 11 }}>
          <Pressable style={styles.backPill} onPress={() => setActiveL2(null)}>
            <Text style={styles.bold}>Back to Level 2 Units</Text>
          </Pressable>
          {(activeL2 === '01' || activeL2 === '02' || activeL2 === '03') && (
            <L2Unit03Wearing onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '04' && <L2Unit04WhatsHappening onFinish={() => finishL2('04')} />}
          {activeL2 === '05' && <L2Unit05ActionState onFinish={() => finishL2('05')} />}
          {(activeL2 === '06' || activeL2 === '07') && (
            <L2Unit06Feelings onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '08' && <L2Unit08Transport onFinish={() => finishL2('08')} />}
          {activeL2 === '09' && <L2Unit09Exceptions onFinish={() => finishL2('09')} />}
          {(activeL2 === '10' || activeL2 === '11') && (
            <L2Unit10BodyHealth onFinish={() => finishL2(activeL2)} />
          )}
          {(activeL2 === '12' || activeL2 === '13') && (
            <L2Unit12Weather onFinish={() => finishL2(activeL2)} />
          )}
          {(activeL2 === '14' || activeL2 === '15') && (
            <L2Unit15Comparisons onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '16' && <L2Unit16Superlatives onFinish={() => finishL2('16')} />}
          {activeL2 === '17' && <L2Unit17Geography onFinish={() => finishL2('17')} />}
          {activeL2 === '18' && <L2Unit18ChoicesIrregular onFinish={() => finishL2('18')} />}
          {(activeL2 === '19' || activeL2 === '20' || activeL2 === '21') && (
            <L2Unit19NumbersDates onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '22' && <L2Unit22PastToBe onFinish={() => finishL2('22')} />}
          {activeL2 === '23' && <L2Unit23PastRegular onFinish={() => finishL2('23')} />}
          {activeL2 === '24' && <L2Unit24PastCould onFinish={() => finishL2('24')} />}
          {(activeL2 === '25' || activeL2 === '26') && (
            <L2Unit26IrregularStory onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '27' && <L2Unit27Tools onFinish={() => finishL2('27')} />}
          {['28', '29', '30', '31', '32', '33', '34', '35'].includes(activeL2) && (
            <L2Unit28StoryDid onFinish={() => finishL2(activeL2)} />
          )}
          {(activeL2 === '36' || activeL2 === '37') && (
            <L2Unit36FutureGoingTo onFinish={() => finishL2(activeL2)} />
          )}
          {(activeL2 === '38' || activeL2 === '39') && (
            <L2Unit38AnimalsWill onFinish={() => finishL2(activeL2)} />
          )}
          {['40', '41', '42', '43', '44'].includes(activeL2) && (
            <L2Unit40AdviceRules onFinish={() => finishL2(activeL2)} />
          )}
          {['45', '46', '47'].includes(activeL2) && (
            <L2Unit46PresentPerfect onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '48' && <L2Unit48EatingOut onFinish={() => finishL2('48')} />}
          {activeL2 === '49' && <L2Unit49Achievements onFinish={() => finishL2('49')} />}
        </View>
      );
    }

    const featured = [
      { code: '03', icon: 'cloth:coat' as const, label: '03 Wearing' },
      { code: '04', icon: 'obj:tablet' as const, label: '04 Gadgets' },
      { code: '05', icon: 'atlas:heart_organ' as const, label: '05 Action/State' },
      { code: '06', icon: 'atlas:sun' as const, label: '06 Feelings' },
      { code: '08', icon: 'atlas:helicopter' as const, label: '08 Transport' },
      { code: '09', icon: 'sport:cycling' as const, label: '09 Exceptions' },
      { code: '10', icon: 'atlas:hand' as const, label: '10 Body/Health' },
      { code: '12', icon: 'atlas:storm' as const, label: '12 Weather' },
      { code: '15', icon: 'town:airport' as const, label: '15 Compare' },
      { code: '16', icon: 'scene:mountain' as const, label: '16 Extremes' },
      { code: '17', icon: 'atlas:volcano' as const, label: '17 Geography' },
      { code: '18', icon: 'sport:tennis' as const, label: '18 Choices' },
      { code: '19', icon: 'town:bank' as const, label: '19 Numbers' },
      { code: '22', icon: 'obj:watch' as const, label: '22 Past to be' },
      { code: '23', icon: 'hobby:cook' as const, label: '23 Past -ed' },
      { code: '24', icon: 'abil:climb' as const, label: '24 Could' },
      { code: '26', icon: 'hobby:camping' as const, label: '26 Bear Story' },
      { code: '27', icon: 'obj:laptop' as const, label: '27 Tools' },
      { code: '28', icon: 'subj:drama' as const, label: '28 Did / Story' },
      { code: '36', icon: 'home:house' as const, label: '36 Going to' },
      { code: '38', icon: 'atlas:lion' as const, label: '38 Animals/Will' },
      { code: '40', icon: 'atlas:cloud' as const, label: '40 Modals' },
      { code: '46', icon: 'obj:passport' as const, label: '46 Been/Yet' },
      { code: '48', icon: 'food:fish' as const, label: '48 Eating Out' },
      { code: '49', icon: 'atlas:rocket' as const, label: '49 Finale' },
    ];

    return (
      <View style={{ gap: 11 }}>
        <View style={[ui.card, { gap: 9 }]}>
          <Text style={styles.title}>Playable Level 2 Interactive Games (Units 01–49)</Text>
          <View style={styles.l2Grid}>
            {featured.map((f) => {
              const isDone = doneL2.includes(f.code);
              return (
                <Pressable
                  key={f.code}
                  style={[styles.l2Tile, isDone && styles.ok]}
                  onPress={() => { tapHaptic('light'); setActiveL2(f.code); }}
                >
                  <IllustratedWordSvg icon={f.icon} size={46} />
                  <Text style={styles.l2Lbl} numberOfLines={1}>{f.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={[ui.card, { gap: 8 }]}>
          <Text style={styles.title}>All {LEVEL_2_UNITS.length} Level 2 Course Units</Text>
          {LEVEL_2_UNITS.map((u) => {
            const playable = L2_PLAYABLE.has(u.code);
            return (
              <Pressable
                key={u.code}
                style={[styles.uRow, playable && { borderColor: COLORS.routinesBorder }]}
                onPress={() => {
                  tapHaptic('light');
                  if (playable) setActiveL2(u.code);
                  else speakText(`${u.title}. ${u.focus}`);
                }}
              >
                <IllustratedWordSvg icon={u.icon} size={40} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.eyebrow}>
                    UNIT {u.code} · {u.section.toUpperCase()}{playable ? ' · PLAYABLE' : ''}
                  </Text>
                  <Text style={styles.bold}>{u.title}</Text>
                  <Text style={ui.screenSub}>{u.focus}</Text>
                </View>
                <IconVolume size={15} color={COLORS.routines} />
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  }

  const advModules =
    level === '3'
      ? [
          { icon: 'atlas:rocket' as const, title: 'Narrative Tenses', focus: 'Past simple vs past continuous in storytelling', q: 'While I ___ home, it started to rain.', opts: ['was walking', 'walked'], ans: 'was walking' },
          { icon: 'atlas:lightbulb' as const, title: 'Modals of Advice & Deduction', focus: 'must / might / could + infinitive', q: 'Her lights are off. She ___ be asleep.', opts: ['must', 'can'], ans: 'must' },
          { icon: 'atlas:compass' as const, title: 'Phrasal Verbs in Context', focus: 'figure out, put off, look forward to', q: 'Never ___ until tomorrow what you can do today.', opts: ['put off', 'put on'], ans: 'put off' },
          { icon: 'subj:english' as const, title: 'Reported Speech', focus: 'Backshifting say / tell & time words', q: 'He told me he ___ busy the next day.', opts: ['was', 'is'], ans: 'was' },
        ]
      : [
          { icon: 'atlas:planet' as const, title: 'Inversion for Emphasis', focus: 'Not only did..., Rarely have..., Seldom do...', q: 'Not only ___ he speak Spanish, he writes poetry.', opts: ['does', 'is'], ans: 'does' },
          { icon: 'atlas:microscope' as const, title: 'Mixed Conditionals', focus: 'Past unreal action with present consequence', q: 'If I had taken that flight, I ___ in Paris now.', opts: ['would be', 'would have been'], ans: 'would be' },
          { icon: 'atlas:robot' as const, title: 'Academic Hedging & Clefts', focus: 'It was X who..., What surprised me was...', q: 'What stood out most ___ the visual clarity.', opts: ['was', 'were'], ans: 'was' },
          { icon: 'inst:saxophone' as const, title: 'Idiomatic Nuance & Tone', focus: 'diplomatic disagreement & formal register', q: 'With all due ___, I think the data suggests otherwise.', opts: ['respect', 'feeling'], ans: 'respect' },
        ];

  return (
    <View style={{ gap: 11 }}>
      {advModules.map((m, i) => (
        <View key={m.title} style={[ui.card, { gap: 9 }]}>
          <View style={styles.row}>
            <IllustratedWordSvg icon={m.icon} size={50} />
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>LEVEL {level} VISUAL LAB</Text>
              <Text style={styles.title}>{m.title}</Text>
              <Text style={ui.screenSub}>{m.focus}</Text>
            </View>
          </View>
          <Text style={styles.bold}>{m.q}</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {m.opts.map((o) => (
              <Pressable key={o} style={[styles.btn, ans[i] === o && (o === m.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: o })); tapHaptic(o === m.ans ? 'success' : 'light'); }}>
                <Text style={styles.bold}>{o}</Text>
              </Pressable>
            ))}
          </View>
          {ans[i] === m.ans && (
            <View style={ui.feedbackOk}>
              <IconCheck size={13} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Solved! Speak aloud to lock the structure.</Text>
            </View>
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  toggleRow: { flexDirection: 'row', gap: 7 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.6 },
  quote: { fontSize: 15, fontWeight: '700', color: COLORS.ink, lineHeight: 21 },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.ink },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  blk: { paddingHorizontal: 11, paddingVertical: 6, borderRadius: RADIUS.sm },
  blkTxt: { fontSize: 12.5, fontWeight: '800', color: '#FFFFFF' },
  sayBox: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  btn: { flex: 1, height: 37, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  drillRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 6, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  uRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 9, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  backPill: { alignSelf: 'flex-start', paddingHorizontal: 13, paddingVertical: 7, borderRadius: RADIUS.pill, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  l2Grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  l2Tile: { width: '23%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  l2Lbl: { fontSize: 9.8, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
