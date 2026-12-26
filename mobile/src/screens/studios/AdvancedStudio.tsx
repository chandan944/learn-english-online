import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../core/adapters';
import { useI18n } from '../../i18n/I18nContext';
import { useLevel34BaseLocale, type L34GameCode } from '../../i18n/curriculum/level34.base';
import {
  ConditionalMeterSvg,
  InversionFlipSvg,
  PassiveShiftSvg,
  PastPerfectTimelineSvg,
} from '../../components/AdvancedVisuals';
import {
  L3Game01Conversation,
  L3Game02TensesStory,
  L3Game03PhrasalsVoice,
  L3Game04DeductionModals,
  L3Game05ReportedWishes,
} from '../games/level34/Level3Games';
import {
  L4Game01InversionClefts,
  L4Game02MixedRegrets,
  L4Game03HedgeDiplomacy,
  L4Game04ParticiplesSubjunctive,
  L4Game05CritiqueIdioms,
} from '../games/level34/Level4Games';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

interface SyllabusUnit {
  code: string;
  title: string;
  focus: string;
  icon: WordIconRef;
}

const L3_UNITS: SyllabusUnit[] = [
  { code: 'B1.1', title: 'Making conversation', focus: 'Question tags & small talk openers', icon: 'town:cafe' },
  { code: 'B1.2', title: 'Past continuous vs simple', focus: 'Interrupted stories & backgrounds', icon: 'atlas:rain' },
  { code: 'B1.3', title: 'Present perfect duration', focus: 'for (period) vs since (start point)', icon: 'obj:watch' },
  { code: 'B1.4', title: 'Active vs passive voice', focus: 'Focusing on the action & result', icon: 'mat:wood' },
  { code: 'B1.5', title: 'Modal deduction', focus: 'must / might / can\'t be', icon: 'atlas:lightbulb' },
  { code: 'B1.6', title: 'First & second conditionals', focus: 'Real future vs hypothetical situations', icon: 'atlas:compass' },
  { code: 'B1.7', title: 'Phrasal verbs in daily life', focus: 'give up, look after, turn down, figure out', icon: 'vb:wifi' },
  { code: 'B1.8', title: 'Reported speech', focus: 'Reporting statements & questions accurately', icon: 'subj:english' },
  { code: 'B1.9', title: 'Plans, promises & will', focus: 'Instant decisions vs scheduled arrangements', icon: 'obj:passport' },
  { code: 'B1.10', title: 'Polite requests & offers', focus: 'Would you mind + -ing / Could I...', icon: 'food:coffee' },
  { code: 'B1.11', title: 'Past habits (used to)', focus: 'Finished past routines vs states now', icon: 'hobby:hike' },
  { code: 'B1.12', title: 'Wishes & regrets', focus: 'wish + Past Simple / Past Perfect', icon: 'atlas:cloud' },
];

const L4_UNITS: SyllabusUnit[] = [
  { code: 'C1.1', title: 'Cleft sentences & focus', focus: 'It was... who / What mattered was...', icon: 'atlas:planet' },
  { code: 'C1.2', title: 'Negative inversion', focus: 'Never have I..., Not only did..., Seldom...', icon: 'vb:atom' },
  { code: 'C1.3', title: 'Mixed conditionals', focus: 'Past unreal cause with present impact', icon: 'atlas:rocket' },
  { code: 'C1.4', title: 'Participle clauses', focus: 'Having finished the draft, she sent it.', icon: 'obj:laptop' },
  { code: 'C1.5', title: 'Academic hedging & stance', focus: 'Arguably, tends to, ostensibly', icon: 'atlas:microscope' },
  { code: 'C1.6', title: 'Subjunctive & formal proposals', focus: 'We recommend that he attend immediately.', icon: 'town:bank' },
  { code: 'C1.7', title: 'Diplomatic disagreement', focus: 'Softening critiques in meetings', icon: 'inst:saxophone' },
  { code: 'C1.8', title: 'Business & native idioms', focus: 'Ballpark figure, move the goalposts, red tape', icon: 'vb:printer' },
  { code: 'C1.9', title: 'Causatives (have / get done)', focus: 'Arranging expert services professionally', icon: 'vb:paintbrush' },
  { code: 'C1.10', title: 'Impersonal press reporting', focus: 'It is understood that / is said to have...', icon: 'vb:newspaper' },
  { code: 'C1.11', title: 'Future Perfect milestones', focus: 'will have completed before deadline', icon: 'obj:watch' },
  { code: 'C1.12', title: 'Ellipsis & substitution', focus: 'Compact fluent style using so / neither / one', icon: 'obj:book' },
];

const L3_GAME_LIST: Array<{ code: string; title: string; focus: string; icon: WordIconRef }> = [
  { code: 'L3-01', title: 'Question Tags & Requests', focus: 'Tag polarity, polite -ing requests & 1st conditional', icon: 'town:cafe' },
  { code: 'L3-02', title: 'Interrupted Tenses & Past Perfect', focus: 'Clash timeline, was + -ing vs had + V3', icon: 'atlas:rain' },
  { code: 'L3-03', title: 'Separable Phrasals & Passive', focus: 'Pronoun-split slot + passive object fronting', icon: 'mat:wood' },
  { code: 'L3-04', title: 'Detective Modal Deductions', focus: 'Must / might / can\'t clue spotlight & rules', icon: 'atlas:lightbulb' },
  { code: 'L3-05', title: 'Reported Speech & Wishes', focus: 'Backshift mirror, reported questions & wish', icon: 'subj:english' },
];

const L4_GAME_LIST: Array<{ code: string; title: string; focus: string; icon: WordIconRef }> = [
  { code: 'L4-01', title: 'Negative Inversion & Clefts', focus: 'Seldom have I, Not only did & What-cleft focus', icon: 'vb:atom' },
  { code: 'L4-02', title: 'Mixed Time Bridges & Causatives', focus: 'Past cause + present result & Future Perfect', icon: 'atlas:rocket' },
  { code: 'L4-03', title: 'Diplomatic Stance & Hedging', focus: 'Executive softening slider & distancing language', icon: 'inst:saxophone' },
  { code: 'L4-04', title: 'Participles & Formal Subjunctive', focus: 'Having + V3 fronting & bare mandative verbs', icon: 'obj:laptop' },
  { code: 'L4-05', title: 'Press Reporting & Mastery Finale', focus: 'Impersonal passives & workplace idioms boss round', icon: 'vb:newspaper' },
];

export const AdvancedStudio: React.FC<{
  level: '3' | '4';
  completedCodes?: string[];
  activeSubCode?: string | null;
  onSelectSub?: (next: { code: string; title: string } | null) => void;
  onMarkComplete?: (code: string) => void;
}> = ({ level, completedCodes = [], activeSubCode, onSelectSub, onMarkComplete }) => {
  const adv = useLevel34BaseLocale();
  const { sourceLang, showNativeHints } = useI18n();
  const [ans, setAns] = useState<Record<number, string>>({});
  const [tab, setTab] = useState<'games' | 'lab' | 'syllabus'>('games');
  const [localGame, setLocalGame] = useState<string | null>(null);
  const [localDone, setLocalDone] = useState<string[]>([]);
  const [timelineFocus, setTimelineFocus] = useState<'perfect' | 'continuous' | 'simple'>('perfect');
  const [isPassive, setIsPassive] = useState(true);
  const [condTier, setCondTier] = useState<0 | 1 | 2 | 3>(2);
  const [isInverted, setIsInverted] = useState(true);

  const activeGame = activeSubCode !== undefined ? activeSubCode : localGame;
  const chooseGame = (code: string | null, title?: string) => {
    setLocalGame(code);
    onSelectSub?.(code ? { code, title: title || code } : null);
  };

  const syllabus = level === '3' ? L3_UNITS : L4_UNITS;
  const gameList = level === '3' ? L3_GAME_LIST : L4_GAME_LIST;
  const doneSet = new Set([...completedCodes, ...localDone]);

  const completeGame = (code: string) => {
    tapHaptic('success');
    if (!localDone.includes(code)) setLocalDone((p) => [...p, code]);
    onMarkComplete?.(code);
    chooseGame(null);
  };

  const labs =
    level === '3'
      ? [
          { icon: 'atlas:rain' as WordIconRef, title: 'Narrative Tenses', focus: 'Past simple vs continuous', q: 'While I ___ home, it started to rain.', opts: ['was walking', 'walked'], ans: 'was walking' },
          { icon: 'obj:watch' as WordIconRef, title: 'For vs Since', focus: 'Duration vs starting point', q: 'We have lived here ___ 2019.', opts: ['since', 'for'], ans: 'since' },
          { icon: 'atlas:lightbulb' as WordIconRef, title: 'Modal Deduction', focus: 'Logical certainty', q: 'Her lights are off. She ___ be asleep.', opts: ['must', 'can'], ans: 'must' },
          { icon: 'vb:wifi' as WordIconRef, title: 'Phrasal Verbs', focus: 'Natural idioms', q: 'Never ___ until tomorrow what you can do today.', opts: ['put off', 'put on'], ans: 'put off' },
          { icon: 'mat:wood' as WordIconRef, title: 'Passive Focus', focus: 'be + past participle', q: 'These violins ___ made in Italy in 1890.', opts: ['were', 'was'], ans: 'were' },
          { icon: 'subj:english' as WordIconRef, title: 'Reported Speech', focus: 'tell + listener + backshift', q: 'He told me he ___ busy the next day.', opts: ['was', 'is'], ans: 'was' },
        ]
      : [
          { icon: 'vb:atom' as WordIconRef, title: 'Inversion for Emphasis', focus: 'Not only / Rarely + aux + subj', q: 'Not only ___ he speak Spanish, he writes poetry.', opts: ['does', 'is'], ans: 'does' },
          { icon: 'atlas:rocket' as WordIconRef, title: 'Mixed Conditionals', focus: 'Past condition + present result', q: 'If I had caught that train, I ___ in Tokyo now.', opts: ['would be', 'would have been'], ans: 'would be' },
          { icon: 'atlas:planet' as WordIconRef, title: 'Cleft Sentences', focus: 'Spotlight main reason', q: 'What stood out most ___ the visual clarity.', opts: ['was', 'were'], ans: 'was' },
          { icon: 'obj:laptop' as WordIconRef, title: 'Participle Clauses', focus: 'Compact narrative transitions', q: '___ finished the report, Ava took a break.', opts: ['Having', 'Have'], ans: 'Having' },
          { icon: 'town:bank' as WordIconRef, title: 'Formal Subjunctive', focus: 'recommend that + bare infinitive', q: 'The board insisted that Sam ___ present.', opts: ['be', 'is'], ans: 'be' },
          { icon: 'inst:saxophone' as WordIconRef, title: 'Diplomatic Nuance', focus: 'Professional softening', q: 'With all due ___, I think the data suggests otherwise.', opts: ['respect', 'feeling'], ans: 'respect' },
        ];

  const solved = labs.filter((m, i) => ans[i] === m.ans).length;
  const labTranslations = level === '3' ? adv.l3Labs : adv.l4Labs;
  const unitTranslations = level === '3' ? adv.l3Units : adv.l4Units;

  if (activeGame) {
    return (
      <View style={{ gap: 11 }}>
        {activeGame === 'L3-01' && <L3Game01Conversation onFinish={() => completeGame('L3-01')} />}
        {activeGame === 'L3-02' && <L3Game02TensesStory onFinish={() => completeGame('L3-02')} />}
        {activeGame === 'L3-03' && <L3Game03PhrasalsVoice onFinish={() => completeGame('L3-03')} />}
        {activeGame === 'L3-04' && <L3Game04DeductionModals onFinish={() => completeGame('L3-04')} />}
        {activeGame === 'L3-05' && <L3Game05ReportedWishes onFinish={() => completeGame('L3-05')} />}
        {activeGame === 'L4-01' && <L4Game01InversionClefts onFinish={() => completeGame('L4-01')} />}
        {activeGame === 'L4-02' && <L4Game02MixedRegrets onFinish={() => completeGame('L4-02')} />}
        {activeGame === 'L4-03' && <L4Game03HedgeDiplomacy onFinish={() => completeGame('L4-03')} />}
        {activeGame === 'L4-04' && <L4Game04ParticiplesSubjunctive onFinish={() => completeGame('L4-04')} />}
        {activeGame === 'L4-05' && <L4Game05CritiqueIdioms onFinish={() => completeGame('L4-05')} />}
      </View>
    );
  }

  return (
    <View style={{ gap: 11 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        <Pressable style={[ui.chip, tab === 'games' && ui.chipActive]} onPress={() => setTab('games')}>
          <Text style={[ui.chipText, tab === 'games' && ui.chipTextActive]}>
            {adv.tabs.gamesFmt(gameList.filter((g) => doneSet.has(g.code)).length, gameList.length)}
          </Text>
        </Pressable>
        <Pressable style={[ui.chip, tab === 'lab' && ui.chipActive]} onPress={() => setTab('lab')}>
          <Text style={[ui.chipText, tab === 'lab' && ui.chipTextActive]}>
            {adv.tabs.diagramsFmt(solved, labs.length)}
          </Text>
        </Pressable>
        <Pressable style={[ui.chip, tab === 'syllabus' && ui.chipActive]} onPress={() => setTab('syllabus')}>
          <Text style={[ui.chipText, tab === 'syllabus' && ui.chipTextActive]}>
            {adv.tabs.unitsFmt(syllabus.length)}
          </Text>
        </Pressable>
      </ScrollView>

      {tab === 'games' && (
        <View style={{ gap: 10 }}>
          {gameList.map((g) => {
            const isDone = doneSet.has(g.code);
            const gLoc = adv.gameCards[g.code as L34GameCode];
            const gTitle = gLoc ? gLoc.title : g.title;
            const gFocus = gLoc ? gLoc.focus : g.focus;
            return (
              <Pressable
                key={g.code}
                style={[ui.card, styles.row, isDone && styles.ok]}
                onPress={() => {
                  tapHaptic('light');
                  chooseGame(g.code, gTitle);
                }}
              >
                <IllustratedWordSvg icon={g.icon} size={50} />
                <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                  <Text style={styles.eyebrow}>
                    {isDone ? adv.doneEyebrow : adv.gameEyebrow}
                  </Text>
                  <Text style={styles.title}>{gTitle}</Text>
                  <Text style={ui.screenSub}>{gFocus}</Text>
                </View>
                <View style={[advStyles.playPill, isDone && advStyles.playPillDone]}>
                  <Text style={advStyles.playTxt}>{isDone ? adv.replayBtn : adv.playBtn}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      )}

      {tab === 'lab' && (
        <View style={[ui.card, { gap: 12 }]}>
          <Text style={advStyles.eyebrow}>{adv.interactiveDiagramsKicker}</Text>

          {level === '3' ? (
            <>
              <View style={{ gap: 8 }}>
                <View style={advStyles.rowBetween}>
                  <Text style={advStyles.blockTitle}>{adv.pastTimelineTitle}</Text>
                  <Pressable
                    style={advStyles.listenBtn}
                    onPress={() => {
                      tapHaptic();
                      speakText(
                        timelineFocus === 'perfect'
                          ? 'She had already packed before the taxi arrived.'
                          : timelineFocus === 'continuous'
                          ? 'Rain was pouring while they waited outside.'
                          : 'The taxi arrived at nine sharp.'
                      );
                    }}
                  >
                    <IconVolume size={15} color={COLORS.hobbies} />
                  </Pressable>
                </View>
                <PastPerfectTimelineSvg focus={timelineFocus} />
                <View style={advStyles.pillRow}>
                  {(
                    [
                      ['perfect', adv.timelinePills.perfect],
                      ['continuous', adv.timelinePills.continuous],
                      ['simple', adv.timelinePills.simple],
                    ] as const
                  ).map(([key, label]) => (
                    <Pressable
                      key={key}
                      onPress={() => {
                        tapHaptic();
                        setTimelineFocus(key);
                      }}
                      style={[advStyles.pill, timelineFocus === key && advStyles.pillActive]}
                    >
                      <Text style={[advStyles.pillTxt, timelineFocus === key && advStyles.pillTxtActive]}>
                        {label}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View style={advStyles.divider} />

              <View style={{ gap: 8 }}>
                <View style={advStyles.rowBetween}>
                  <Text style={advStyles.blockTitle}>{adv.passiveTitle}</Text>
                  <Pressable
                    style={advStyles.listenBtn}
                    onPress={() => {
                      tapHaptic();
                      speakText(isPassive ? 'This cake was baked by Maya.' : 'Maya baked this cake.');
                    }}
                  >
                    <IconVolume size={15} color={COLORS.hobbies} />
                  </Pressable>
                </View>
                <PassiveShiftSvg passive={isPassive} />
                <View style={advStyles.pillRow}>
                  <Pressable
                    onPress={() => {
                      tapHaptic();
                      setIsPassive(false);
                    }}
                    style={[advStyles.pill, !isPassive && advStyles.pillActive]}
                  >
                    <Text style={[advStyles.pillTxt, !isPassive && advStyles.pillTxtActive]}>
                      {adv.activeFocusPill}
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      tapHaptic();
                      setIsPassive(true);
                    }}
                    style={[advStyles.pill, isPassive && advStyles.pillActive]}
                  >
                    <Text style={[advStyles.pillTxt, isPassive && advStyles.pillTxtActive]}>
                      {adv.passiveFocusPill}
                    </Text>
                  </Pressable>
                </View>
              </View>
            </>
          ) : (
            <View style={{ gap: 8 }}>
              <View style={advStyles.rowBetween}>
                <Text style={advStyles.blockTitle}>{adv.inversionTitle}</Text>
                <Pressable
                  style={advStyles.listenBtn}
                  onPress={() => {
                    tapHaptic();
                    speakText(isInverted ? 'Never have I seen such craft.' : 'I have never seen such craft.');
                  }}
                >
                  <IconVolume size={15} color={COLORS.hobbies} />
                </Pressable>
              </View>
              <InversionFlipSvg inverted={isInverted} />
              <View style={advStyles.pillRow}>
                <Pressable
                  onPress={() => {
                    tapHaptic();
                    setIsInverted(false);
                  }}
                  style={[advStyles.pill, !isInverted && advStyles.pillActive]}
                >
                  <Text style={[advStyles.pillTxt, !isInverted && advStyles.pillTxtActive]}>
                    {adv.standardOrderPill}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    tapHaptic();
                    setIsInverted(true);
                  }}
                  style={[advStyles.pill, isInverted && advStyles.pillActive]}
                >
                  <Text style={[advStyles.pillTxt, isInverted && advStyles.pillTxtActive]}>
                    {adv.c1InversionPill}
                  </Text>
                </Pressable>
              </View>
            </View>
          )}

          <View style={advStyles.divider} />

          <View style={{ gap: 8 }}>
            <View style={advStyles.rowBetween}>
              <Text style={advStyles.blockTitle}>{adv.condMeterTitle}</Text>
              <Pressable
                style={advStyles.listenBtn}
                onPress={() => {
                  tapHaptic();
                  speakText(
                    condTier === 0
                      ? 'If you heat water, it boils.'
                      : condTier === 1
                      ? 'If it rains later, we will stay inside.'
                      : condTier === 2
                      ? 'If I had a studio, I would record every day.'
                      : 'If she had left earlier, she would have caught the train.'
                  );
                }}
              >
                <IconVolume size={15} color={COLORS.hobbies} />
              </Pressable>
            </View>
            <ConditionalMeterSvg tier={condTier} />
            <View style={advStyles.pillRow}>
              {(
                [
                  [0, adv.condPills[0]],
                  [1, adv.condPills[1]],
                  [2, adv.condPills[2]],
                  [3, adv.condPills[3]],
                ] as const
              ).map(([tier, label]) => (
                <Pressable
                  key={tier}
                  onPress={() => {
                    tapHaptic();
                    setCondTier(tier);
                  }}
                  style={[advStyles.pill, condTier === tier && advStyles.pillActive]}
                >
                  <Text style={[advStyles.pillTxt, condTier === tier && advStyles.pillTxtActive]}>
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      )}
      {tab === 'lab' &&
        labs.map((m, i) => {
          const mLoc = labTranslations[i];
          return (
            <View key={m.title} style={[ui.card, { gap: 9 }]}>
              <View style={styles.row}>
                <IllustratedWordSvg icon={m.icon} size={48} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.eyebrow}>{adv.labEyebrowFmt(level)}</Text>
                  <Text style={styles.title}>{mLoc ? mLoc.title : m.title}</Text>
                  <Text style={ui.screenSub}>{mLoc ? mLoc.focus : m.focus}</Text>
                </View>
              </View>
              <Text style={styles.bold}>{m.q}</Text>
              {sourceLang !== 'en' && showNativeHints && mLoc ? (
                <Text style={advStyles.clueTxt}>{mLoc.clue}</Text>
              ) : null}
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {m.opts.map((o) => (
                  <Pressable
                    key={o}
                    style={[styles.btn, ans[i] === o && (o === m.ans ? styles.ok : styles.bad)]}
                    onPress={() => {
                      setAns((p) => ({ ...p, [i]: o }));
                      tapHaptic(o === m.ans ? 'success' : 'light');
                    }}
                  >
                    <Text style={[styles.bold, { textAlign: 'center', flexShrink: 1 }]}>{o}</Text>
                  </Pressable>
                ))}
              </View>
              {ans[i] === m.ans && (
                <View style={ui.feedbackOk}>
                  <IconCheck size={13} color={COLORS.foundations} />
                  <Text style={ui.feedbackTextOk}>{adv.solvedBanner}</Text>
                </View>
              )}
            </View>
          );
        })}

      {tab === 'syllabus' && (
        <View style={[ui.card, { gap: 8 }]}>
          <Text style={styles.title}>
            {level === '3' ? adv.syllabusHeadingL3 : adv.syllabusHeadingL4}
          </Text>
          {syllabus.map((u) => {
            const uLoc = unitTranslations[u.code];
            return (
              <Pressable
                key={u.code}
                style={styles.uRow}
                onPress={() => { tapHaptic('light'); speakText(`${u.title}. ${u.focus}`); }}
              >
                <IllustratedWordSvg icon={u.icon} size={42} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.eyebrow}>{u.code}</Text>
                  <Text style={styles.bold}>{uLoc ? uLoc.title : u.title}</Text>
                  <Text style={ui.screenSub}>{uLoc ? uLoc.focus : u.focus}</Text>
                </View>
                <IconVolume size={15} color={COLORS.hobbies} />
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6 },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.ink },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  btn: { flex: 1, minWidth: 104, minHeight: 37, paddingHorizontal: 10, paddingVertical: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  uRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 9, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});

const advStyles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6 },
  clueTxt: { fontSize: 12, fontWeight: '600', color: COLORS.town, lineHeight: 17 },
  blockTitle: { flex: 1, flexShrink: 1, fontSize: 14, fontWeight: '700', color: COLORS.ink },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  listenBtn: {
    flexShrink: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
  },
  pillActive: {
    backgroundColor: COLORS.hobbies,
    borderColor: COLORS.hobbies,
  },
  pillTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.ink },
  pillTxtActive: { color: '#FFFFFF' },
  divider: { height: 1, backgroundColor: COLORS.borderSubtle },
  backPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  playPill: {
    flexShrink: 0,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.hobbies,
  },
  playPillDone: {
    backgroundColor: COLORS.foundations,
  },
  playTxt: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
});
