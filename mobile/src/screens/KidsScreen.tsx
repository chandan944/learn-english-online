import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  IconCheck,
  IconChevronRight,
  IconPlay,
  IconVolume,
} from '../components/Icons';
import {
  KidsAbcPictureSvg,
  KidsAnimalSvg,
  KidsColorShapeSvg,
  KidsCountingVisualSvg,
  KidsFoodSvg,
  KidsOppositeVisualSvg,
  KidsStepBannerSvg,
  KidsStoryBannerSvg,
  KidsTrophyStarSvg,
} from '../components/kids/KidsVisuals';
import { speakText, tapHaptic } from '../core/adapters';
import {
  KIDS_ABC,
  KIDS_ANIMALS,
  KIDS_COLORS_SHAPES,
  KIDS_FOOD,
  KIDS_GAMES,
  KIDS_NUMBERS,
  KIDS_OPPOSITES,
  KIDS_PHONICS,
  KIDS_STEPS,
  KIDS_STORIES,
  type KidsGameId,
  type KidsLessonId,
} from '../data/kids';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

export type KidsView =
  | null
  | { mode: 'lesson'; lessonId: KidsLessonId }
  | { mode: 'game'; gameId: KidsGameId };

export function getKidsTitle(view: KidsView): string {
  if (!view) return 'Kids Zone';
  if (view.mode === 'lesson') {
    const step = KIDS_STEPS.find((s) => s.id === view.lessonId);
    return step ? `${step.num} ${step.title}` : 'Kids Lesson';
  }
  const game = KIDS_GAMES.find((g) => g.id === view.gameId);
  return game ? game.title : 'Kids Game';
}

interface KidsScreenProps {
  view: KidsView;
  completedCodes: string[];
  onChangeView: (next: KidsView) => void;
  onCompleteStep: (code: string) => void;
  onEarnXp?: (amount: number) => void;
}

export const KidsScreen: React.FC<KidsScreenProps> = ({
  view,
  completedCodes,
  onChangeView,
  onCompleteStep,
  onEarnXp,
}) => {
  const doneSet = useMemo(() => new Set(completedCodes), [completedCodes]);

  // Interactive Lesson selection states
  const [abcSelectedIdx, setAbcSelectedIdx] = useState(0);
  const [storyAnswers, setStoryAnswers] = useState<Record<string, string>>({});

  // Game round state
  const [round, setRound] = useState(0);
  const [pickedKey, setPickedKey] = useState<string | null>(null);
  const [gameScore, setGameScore] = useState(0);
  const [finishedGame, setFinishedGame] = useState(false);

  const openGame = (gameId: KidsGameId) => {
    tapHaptic('light');
    setRound(0);
    setPickedKey(null);
    setGameScore(0);
    setFinishedGame(false);
    onChangeView({ mode: 'game', gameId });
  };

  const openLesson = (lessonId: KidsLessonId) => {
    tapHaptic('light');
    onChangeView({ mode: 'lesson', lessonId });
  };

  const completeAndAdvance = (stepId: KidsLessonId) => {
    tapHaptic('success');
    onCompleteStep(`K-${stepId}`);
    const idx = KIDS_STEPS.findIndex((s) => s.id === stepId);
    if (idx >= 0 && idx + 1 < KIDS_STEPS.length) {
      onChangeView({ mode: 'lesson', lessonId: KIDS_STEPS[idx + 1].id });
    } else {
      onChangeView(null);
    }
  };

  // ============================================================
  // GAME MODE (1-to-5 Visual Interactive Mini-Games)
  // ============================================================
  if (view?.mode === 'game') {
    const TOTAL_ROUNDS = 5;

    if (finishedGame) {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <View style={styles.rewardCard}>
            <KidsTrophyStarSvg size={78} />
            <Text style={ui.kicker}>SUPER STAR!</Text>
            <Text style={styles.rewardTitle}>
              You scored {gameScore} / {TOTAL_ROUNDS}!
            </Text>
            <Text style={ui.screenSub}>Great job learning English with pictures!</Text>
            <Pressable
              style={[ui.btnPrimary, { width: '100%' }]}
              onPress={() => openGame(view.gameId)}
            >
              <Text style={ui.btnPrimaryText}>Play Again</Text>
            </Pressable>
            <Pressable
              style={[ui.btnSecondary, { width: '100%' }]}
              onPress={() => onChangeView(null)}
            >
              <Text style={ui.btnSecondaryText}>Back to Kids Path</Text>
            </Pressable>
          </View>
        </ScrollView>
      );
    }

    // Build deterministic 4 options for current game round
    const handlePick = (key: string, correctKey: string, speakLabel: string) => {
      if (pickedKey !== null) return;
      const ok = key === correctKey;
      tapHaptic(ok ? 'success' : 'light');
      speakText(speakLabel);
      setPickedKey(key);
      if (ok) {
        setGameScore((s) => s + 1);
      }
    };

    const nextRound = () => {
      tapHaptic('light');
      if (round + 1 >= TOTAL_ROUNDS) {
        onEarnXp?.(30);
        setFinishedGame(true);
      } else {
        setRound((r) => r + 1);
        setPickedKey(null);
      }
    };

    // Per-game round builder
    const gameId = view.gameId;
    let promptTitle = '';
    let promptSpeak = '';
    let correctKey = '';
    let choices: Array<{ key: string; label: string; visual: React.ReactNode }> = [];
    let heroVisual: React.ReactNode = null;

    if (gameId === 'pop_letter') {
      const target = KIDS_ABC[(round * 5 + 1) % KIDS_ABC.length];
      const pool = [
        target,
        KIDS_ABC[(round * 5 + 6) % KIDS_ABC.length],
        KIDS_ABC[(round * 5 + 11) % KIDS_ABC.length],
        KIDS_ABC[(round * 5 + 18) % KIDS_ABC.length],
      ].sort((a, b) => a.letter.localeCompare(b.letter));
      promptTitle = `Tap letter ${target.letter} (${target.word})`;
      promptSpeak = `${target.letter} is for ${target.word}`;
      correctKey = target.letter;
      heroVisual = (
        <View style={[styles.bigLetterBadge, { backgroundColor: target.bg, borderColor: target.color }]}>
          <Text style={[styles.bigLetterText, { color: target.color }]}>{target.letter}</Text>
        </View>
      );
      choices = pool.map((p) => ({
        key: p.letter,
        label: `${p.letter} · ${p.word}`,
        visual: <KidsAbcPictureSvg letter={p.letter} size={56} />,
      }));
    } else if (gameId === 'count_stars') {
      const counts = [3, 5, 2, 7, 4];
      const targetNum = counts[round % counts.length];
      const numEntry = KIDS_NUMBERS[targetNum - 1];
      const poolNums = [
        targetNum,
        Math.max(1, targetNum - 1),
        targetNum + 2,
        targetNum + 4,
      ].sort((a, b) => a - b);
      promptTitle = 'How many bright dots do you see?';
      promptSpeak = `Count the dots. Pick ${numEntry.word}.`;
      correctKey = String(targetNum);
      heroVisual = <KidsCountingVisualSvg count={targetNum} color={numEntry.color} width={220} height={86} />;
      choices = poolNums.map((n) => ({
        key: String(n),
        label: `${n} (${KIDS_NUMBERS[n - 1].word})`,
        visual: (
          <Text style={[styles.choiceBigNum, { color: KIDS_NUMBERS[n - 1].color }]}>
            {n}
          </Text>
        ),
      }));
    } else if (gameId === 'color_shape') {
      const target = KIDS_COLORS_SHAPES[(round * 3 + 2) % KIDS_COLORS_SHAPES.length];
      const pool = [
        target,
        KIDS_COLORS_SHAPES[(round * 3 + 5) % KIDS_COLORS_SHAPES.length],
        KIDS_COLORS_SHAPES[(round * 3 + 9) % KIDS_COLORS_SHAPES.length],
        KIDS_COLORS_SHAPES[(round * 3 + 12) % KIDS_COLORS_SHAPES.length],
      ].sort((a, b) => a.name.localeCompare(b.name));
      promptTitle = `Find the ${target.name}!`;
      promptSpeak = `Tap the ${target.name}`;
      correctKey = target.id;
      choices = pool.map((p) => ({
        key: p.id,
        label: p.name,
        visual: <KidsColorShapeSvg entryId={p.id} hex={p.hex} size={56} />,
      }));
    } else if (gameId === 'animal_sound') {
      const target = KIDS_ANIMALS[(round * 2 + 1) % KIDS_ANIMALS.length];
      const pool = [
        target,
        KIDS_ANIMALS[(round * 2 + 4) % KIDS_ANIMALS.length],
        KIDS_ANIMALS[(round * 2 + 7) % KIDS_ANIMALS.length],
        KIDS_ANIMALS[(round * 2 + 10) % KIDS_ANIMALS.length],
      ].sort((a, b) => a.name.localeCompare(b.name));
      promptTitle = `Who says "${target.sound}"?`;
      promptSpeak = `Who says ${target.sound}?`;
      correctKey = target.id;
      choices = pool.map((p) => ({
        key: p.id,
        label: p.name,
        visual: <KidsAnimalSvg animalId={p.id} size={58} />,
      }));
    } else {
      // opposite_match
      const target = KIDS_OPPOSITES[round % KIDS_OPPOSITES.length];
      const wrong1 = KIDS_OPPOSITES[(round + 2) % KIDS_OPPOSITES.length];
      const wrong2 = KIDS_OPPOSITES[(round + 4) % KIDS_OPPOSITES.length];
      const wrong3 = KIDS_OPPOSITES[(round + 6) % KIDS_OPPOSITES.length];
      promptTitle = `Opposite of "${target.leftWord}" is...`;
      promptSpeak = `What is the opposite of ${target.leftWord}?`;
      correctKey = target.id;
      heroVisual = (
        <View style={styles.oppHeroWrap}>
          <KidsOppositeVisualSvg oppositeId={target.id} side="left" size={64} />
          <Text style={styles.oppHeroWord}>{target.leftWord}</Text>
        </View>
      );
      choices = [
        { key: target.id, label: target.rightWord, visual: <KidsOppositeVisualSvg oppositeId={target.id} side="right" size={52} /> },
        { key: wrong1.id, label: wrong1.rightWord, visual: <KidsOppositeVisualSvg oppositeId={wrong1.id} side="right" size={52} /> },
        { key: wrong2.id, label: wrong2.rightWord, visual: <KidsOppositeVisualSvg oppositeId={wrong2.id} side="right" size={52} /> },
        { key: wrong3.id, label: wrong3.rightWord, visual: <KidsOppositeVisualSvg oppositeId={wrong3.id} side="right" size={52} /> },
      ].sort((a, b) => a.label.localeCompare(b.label));
    }

    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
        <View style={[ui.card, styles.gameCard]}>
          <View style={styles.rowBetween}>
            <Text style={ui.kicker}>ROUND {round + 1} OF {TOTAL_ROUNDS}</Text>
            <View style={ui.badge}>
              <Text style={ui.badgeText}>Stars: {gameScore}</Text>
            </View>
          </View>

          <Text style={styles.gamePromptTitle}>{promptTitle}</Text>
          {heroVisual ? <View style={styles.heroVisualBox}>{heroVisual}</View> : null}

          <Pressable
            onPress={() => {
              tapHaptic('light');
              speakText(promptSpeak);
            }}
            style={styles.hearPill}
          >
            <IconVolume size={15} color={COLORS.town} />
            <Text style={styles.hearPillTxt}>Hear Question</Text>
          </Pressable>

          <View style={styles.grid2x2}>
            {choices.map((c) => {
              const picked = pickedKey === c.key;
              const isAnswer = c.key === correctKey;
              const revealed = pickedKey !== null;
              let bg: string = COLORS.canvas;
              let bd: string = COLORS.borderDefault;
              if (revealed && isAnswer) {
                bg = COLORS.foundationsSoft;
                bd = COLORS.foundations;
              } else if (picked && !isAnswer) {
                bg = COLORS.abilitiesSoft;
                bd = COLORS.abilities;
              }
              return (
                <Pressable
                  key={c.key}
                  onPress={() => handlePick(c.key, correctKey, c.label)}
                  style={[styles.gameChoiceTile, { backgroundColor: bg, borderColor: bd }]}
                >
                  {c.visual}
                  <Text style={styles.gameChoiceTxt}>{c.label}</Text>
                </Pressable>
              );
            })}
          </View>

          {pickedKey !== null ? (
            <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={nextRound}>
              <Text style={ui.btnPrimaryText}>
                {round + 1 >= TOTAL_ROUNDS ? 'See Reward' : 'Next'}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>
    );
  }

  // ============================================================
  // LESSON MATERIAL VIEWS (01..08)
  // ============================================================
  if (view?.mode === 'lesson') {
    const step = KIDS_STEPS.find((s) => s.id === view.lessonId) ?? KIDS_STEPS[0];
    const isStepDone = doneSet.has(`K-${step.id}`);
    const currentAbc = KIDS_ABC[abcSelectedIdx] ?? KIDS_ABC[0];

    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Step 01: ABC Magic Alphabet */}
        {step.id === 'abc' && (
          <View style={{ gap: 12 }}>
            <View style={[ui.card, { borderColor: currentAbc.color, backgroundColor: currentAbc.bg, gap: 10 }]}>
              <View style={styles.spotlightRow}>
                <View style={styles.abcBigBox}>
                  <Text style={[styles.abcBigLetter, { color: currentAbc.color }]}>
                    {currentAbc.letter}{currentAbc.letter.toLowerCase()}
                  </Text>
                </View>
                <KidsAbcPictureSvg letter={currentAbc.letter} size={74} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.abcWord}>{currentAbc.word}</Text>
                  <Text style={styles.subText}>{currentAbc.soundCue}</Text>
                </View>
              </View>
              <Text style={styles.sentenceBox}>{currentAbc.sentence}</Text>
              <Pressable
                style={[ui.btnPrimary, { height: 40 }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${currentAbc.letter}. ${currentAbc.soundCue}. ${currentAbc.sentence}`);
                }}
              >
                <IconVolume size={16} color="#FFFFFF" />
                <Text style={ui.btnPrimaryText}>Hear Letter {currentAbc.letter}</Text>
              </Pressable>
            </View>

            <View style={styles.abcGrid}>
              {KIDS_ABC.map((item, idx) => {
                const active = idx === abcSelectedIdx;
                return (
                  <Pressable
                    key={item.letter}
                    onPress={() => {
                      tapHaptic('light');
                      setAbcSelectedIdx(idx);
                      speakText(`${item.letter} for ${item.word}`);
                    }}
                    style={[
                      styles.abcTile,
                      active && { borderColor: item.color, backgroundColor: item.bg, borderWidth: 2 },
                    ]}
                  >
                    <KidsAbcPictureSvg letter={item.letter} size={42} />
                    <Text style={[styles.abcTileLetter, { color: item.color }]}>{item.letter}</Text>
                    <Text style={styles.abcTileWord} numberOfLines={1}>{item.word}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}

        {/* Step 02: Phonics & Word Families */}
        {step.id === 'phonics' && (
          <View style={{ gap: 11 }}>
            {KIDS_PHONICS.map((grp) => (
              <View key={grp.pattern} style={[ui.card, { borderColor: grp.color, gap: 9 }]}>
                <View style={styles.rowBetween}>
                  <View style={[styles.phonicsPill, { backgroundColor: grp.bg }]}>
                    <Text style={[styles.phonicsPillTxt, { color: grp.color }]}>{grp.pattern}</Text>
                  </View>
                  <Pressable
                    style={styles.hearPill}
                    onPress={() => {
                      tapHaptic('light');
                      speakText(`${grp.sound}: ${grp.words.map((w) => w.word).join(', ')}`);
                    }}
                  >
                    <IconVolume size={14} color={grp.color} />
                    <Text style={[styles.hearPillTxt, { color: grp.color }]}>Hear All</Text>
                  </Pressable>
                </View>

                <View style={styles.rowThree}>
                  {grp.words.map((w) => (
                    <Pressable
                      key={w.word}
                      style={styles.phonicsWordBox}
                      onPress={() => {
                        tapHaptic('light');
                        speakText(`${w.clue}`);
                      }}
                    >
                      <KidsAbcPictureSvg letter={w.iconKey} size={40} />
                      <Text style={styles.phonicsWordTxt}>{w.word}</Text>
                      <Text style={styles.phonicsClueTxt}>{w.clue}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Step 03: Numbers 1 to 20 */}
        {step.id === 'numbers' && (
          <View style={{ gap: 10 }}>
            {KIDS_NUMBERS.map((num) => (
              <Pressable
                key={num.value}
                style={[ui.card, styles.numCard]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${num.word}. ${num.objectLabel}`);
                }}
              >
                <View style={[styles.numBigCircle, { backgroundColor: num.color }]}>
                  <Text style={styles.numBigDigit}>{num.value}</Text>
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.cardTitle}>{num.word}</Text>
                    <IconVolume size={16} color={num.color} />
                  </View>
                  <KidsCountingVisualSvg count={num.value} color={num.color} width={180} height={54} />
                </View>
              </Pressable>
            ))}
          </View>
        )}

        {/* Step 04: Colors & Shapes */}
        {step.id === 'colors_shapes' && (
          <View style={styles.grid2Col}>
            {KIDS_COLORS_SHAPES.map((cs) => (
              <Pressable
                key={cs.id}
                style={[styles.csTile, { borderColor: cs.hex, backgroundColor: cs.soft }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${cs.name}. ${cs.sentence}`);
                }}
              >
                <KidsColorShapeSvg entryId={cs.id} hex={cs.hex} size={58} />
                <Text style={styles.cardTitle}>{cs.name}</Text>
                <Text style={styles.csSub}>{cs.kind === 'color' ? 'Color' : 'Shape'}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* Step 05: Cute Animal Friends */}
        {step.id === 'animals' && (
          <View style={{ gap: 10 }}>
            {KIDS_ANIMALS.map((a) => (
              <Pressable
                key={a.id}
                style={[ui.card, styles.animalCard, { backgroundColor: a.bg, borderColor: a.color }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${a.name} says ${a.sound}. ${a.fact}`);
                }}
              >
                <KidsAnimalSvg animalId={a.id} size={64} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.cardTitle}>{a.name}</Text>
                  <Text style={[styles.soundQuote, { color: a.color }]}>{a.sound}</Text>
                  <Text style={styles.subText}>{a.fact}</Text>
                </View>
                <IconVolume size={18} color={a.color} />
              </Pressable>
            ))}
          </View>
        )}

        {/* Step 06: Yummy Food */}
        {step.id === 'food' && (
          <View style={styles.grid2Col}>
            {KIDS_FOOD.map((f) => (
              <Pressable
                key={f.id}
                style={[styles.csTile, { borderColor: f.color, backgroundColor: f.bg }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${f.name}. ${f.sentence}`);
                }}
              >
                <KidsFoodSvg foodId={f.id} size={58} />
                <Text style={styles.cardTitle}>{f.name}</Text>
                <Text style={styles.csSub}>{f.taste}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* Step 07: Opposites */}
        {step.id === 'opposites' && (
          <View style={{ gap: 10 }}>
            {KIDS_OPPOSITES.map((op) => (
              <Pressable
                key={op.id}
                style={[ui.card, { borderColor: op.color, gap: 8 }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${op.leftWord} and ${op.rightWord}. ${op.leftHint}, ${op.rightHint}`);
                }}
              >
                <View style={styles.oppRow}>
                  <View style={styles.oppCol}>
                    <KidsOppositeVisualSvg oppositeId={op.id} side="left" size={56} />
                    <Text style={[styles.oppWord, { color: op.color }]}>{op.leftWord}</Text>
                    <Text style={styles.csSub}>{op.leftHint}</Text>
                  </View>
                  <Text style={styles.vsText}>VS</Text>
                  <View style={styles.oppCol}>
                    <KidsOppositeVisualSvg oppositeId={op.id} side="right" size={56} />
                    <Text style={[styles.oppWord, { color: op.color }]}>{op.rightWord}</Text>
                    <Text style={styles.csSub}>{op.rightHint}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        {/* Step 08: Picture Stories */}
        {step.id === 'stories' && (
          <View style={{ gap: 14 }}>
            {KIDS_STORIES.map((st) => {
              const picked = storyAnswers[st.id];
              return (
                <View key={st.id} style={[ui.card, { borderColor: st.themeColor, gap: 10 }]}>
                  <KidsStoryBannerSvg storyId={st.id} />
                  <View style={styles.rowBetween}>
                    <Text style={styles.storyTitle}>{st.title}</Text>
                    <Pressable
                      style={[styles.hearPill, { backgroundColor: st.themeSoft, borderColor: st.themeColor }]}
                      onPress={() => {
                        tapHaptic('light');
                        speakText(`${st.title}. ${st.lines.join(' ')}`);
                      }}
                    >
                      <IconVolume size={14} color={st.themeColor} />
                      <Text style={[styles.hearPillTxt, { color: st.themeColor }]}>Read Aloud</Text>
                    </Pressable>
                  </View>
                  <View style={styles.storyLinesBox}>
                    {st.lines.map((line, i) => (
                      <Text key={i} style={styles.storyLineText}>{line}</Text>
                    ))}
                  </View>
                  <Text style={styles.storyQuestion}>{st.question}</Text>
                  <View style={styles.rowThree}>
                    {st.options.map((opt) => {
                      const active = picked === opt;
                      const ok = active && opt === st.answer;
                      const bad = active && opt !== st.answer;
                      return (
                        <Pressable
                          key={opt}
                          onPress={() => {
                            tapHaptic(opt === st.answer ? 'success' : 'light');
                            speakText(opt);
                            setStoryAnswers((prev) => ({ ...prev, [st.id]: opt }));
                          }}
                          style={[
                            styles.storyChoiceBtn,
                            ok && { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundations },
                            bad && { backgroundColor: COLORS.abilitiesSoft, borderColor: COLORS.abilities },
                          ]}
                        >
                          <Text style={styles.storyChoiceTxt}>{opt}</Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* Step Bottom Actions: Play Game & Complete */}
        <View style={styles.lessonFooter}>
          <Pressable
            style={[ui.btnSecondary, { flex: 1 }]}
            onPress={() => openGame(step.gameId)}
          >
            <IconPlay size={13} color={COLORS.ink} />
            <Text style={ui.btnSecondaryText}>Play Matching Game</Text>
          </Pressable>
          <Pressable
            style={[ui.btnPrimary, { flex: 1 }]}
            onPress={() => completeAndAdvance(step.id)}
          >
            <IconCheck size={15} color="#FFFFFF" />
            <Text style={ui.btnPrimaryText}>
              {isStepDone ? 'Next Step' : 'Finish & Next'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  // ============================================================
  // MAIN KIDS TAB: LEARNING PATH + FUN VISUAL GAMES
  // ============================================================
  const completedStepsCount = KIDS_STEPS.filter((s) => doneSet.has(`K-${s.id}`)).length;
  const nextStep = KIDS_STEPS.find((s) => !doneSet.has(`K-${s.id}`)) ?? KIDS_STEPS[0];
  const progressPct = Math.round((completedStepsCount / KIDS_STEPS.length) * 100);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Progress Card */}
      <View style={[ui.card, { borderColor: nextStep.color, backgroundColor: nextStep.soft, gap: 10 }]}>
        <View style={styles.rowBetween}>
          <Text style={[ui.kicker, { color: nextStep.color }]}>
            KIDS STEP {nextStep.num}
          </Text>
          <Text style={[styles.countLabel, { color: nextStep.color }]}>
            {completedStepsCount} / {KIDS_STEPS.length} stars
          </Text>
        </View>
        <View style={styles.spotlightRow}>
          <KidsStepBannerSvg lessonId={nextStep.id} size={56} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.heroTitle}>{nextStep.title}</Text>
            <Text style={styles.subText}>{nextStep.shortDesc}</Text>
          </View>
        </View>
        <View style={styles.track}>
          <View
            style={[
              styles.trackFill,
              {
                backgroundColor: nextStep.color,
                width: `${Math.max(progressPct, completedStepsCount > 0 ? 6 : 4)}%`,
              },
            ]}
          />
        </View>
        <Pressable style={ui.btnPrimary} onPress={() => openLesson(nextStep.id)}>
          <IconPlay size={13} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>Start {nextStep.title}</Text>
        </Pressable>
      </View>

      {/* Play & Learn Mini-Games */}
      <View style={{ gap: 8 }}>
        <Text style={styles.sectionLabel}>PLAY & LEARN GAMES</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
          {KIDS_GAMES.map((g) => (
            <Pressable
              key={g.id}
              onPress={() => openGame(g.id)}
              style={[styles.gameHubCard, { backgroundColor: g.soft, borderColor: g.color }]}
            >
              <KidsTrophyStarSvg size={38} />
              <Text style={styles.gameHubTitle}>{g.title}</Text>
              <Text style={styles.gameHubSub} numberOfLines={2}>{g.shortDesc}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* 8-Step Kids Learning Path */}
      <View style={{ gap: 8 }}>
        <Text style={styles.sectionLabel}>KIDS LEARNING PATH</Text>
        <View style={styles.pathRail}>
          {KIDS_STEPS.map((step, idx) => {
            const isDone = doneSet.has(`K-${step.id}`);
            const isNext = step.id === nextStep.id && !isDone;
            const isLast = idx === KIDS_STEPS.length - 1;
            return (
              <View key={step.id} style={styles.railRowWrap}>
                <View style={styles.railCol}>
                  <View
                    style={[
                      styles.pathNode,
                      isDone && { backgroundColor: step.soft, borderColor: step.color },
                      isNext && { backgroundColor: step.color, borderColor: step.color },
                    ]}
                  >
                    {isDone ? (
                      <IconCheck size={14} color={step.color} />
                    ) : (
                      <Text style={[styles.pathNodeNum, isNext && { color: '#FFFFFF' }]}>
                        {step.num}
                      </Text>
                    )}
                  </View>
                  {!isLast ? <View style={styles.railConnector} /> : null}
                </View>

                <Pressable
                  onPress={() => openLesson(step.id)}
                  style={[
                    styles.stepCard,
                    isNext && { borderColor: step.color, backgroundColor: step.soft },
                  ]}
                >
                  <KidsStepBannerSvg lessonId={step.id} size={46} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={styles.cardTitle}>{step.title}</Text>
                    <Text style={styles.subText} numberOfLines={1}>{step.shortDesc}</Text>
                  </View>
                  <IconChevronRight size={17} color={COLORS.inkMuted} />
                </Pressable>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, paddingBottom: 36, gap: 16 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  rowThree: { flexDirection: 'row', gap: 8 },
  spotlightRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  countLabel: { fontSize: 12.5, fontWeight: '800' },
  heroTitle: { fontSize: 20, fontWeight: '800', color: COLORS.ink },
  subText: { fontSize: 13, color: COLORS.inkSecondary, lineHeight: 18 },
  track: { height: 6, borderRadius: RADIUS.pill, backgroundColor: 'rgba(23,23,20,0.1)', overflow: 'hidden' },
  trackFill: { height: '100%', borderRadius: RADIUS.pill },
  sectionLabel: { fontSize: 11.5, fontWeight: '800', letterSpacing: 0.7, color: COLORS.inkTertiary },
  gameHubCard: {
    width: 144,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 12,
    gap: 5,
    alignItems: 'flex-start',
  },
  gameHubTitle: { fontSize: 14.5, fontWeight: '800', color: COLORS.ink },
  gameHubSub: { fontSize: 11.5, color: COLORS.inkSecondary, lineHeight: 15 },
  pathRail: { gap: 0 },
  railRowWrap: { flexDirection: 'row', alignItems: 'stretch', gap: 10 },
  railCol: { width: 36, alignItems: 'center' },
  pathNode: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  pathNodeNum: { fontSize: 11.5, fontWeight: '800', color: COLORS.inkSecondary },
  railConnector: { flex: 1, width: 2.5, backgroundColor: COLORS.borderSubtle, marginVertical: 2 },
  stepCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    padding: 12,
    marginBottom: 10,
  },
  cardTitle: { fontSize: 15.5, fontWeight: '800', color: COLORS.ink },
  abcBigBox: {
    width: 68,
    height: 68,
    borderRadius: RADIUS.lg,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  abcBigLetter: { fontSize: 28, fontWeight: '800' },
  abcWord: { fontSize: 22, fontWeight: '800', color: COLORS.ink },
  sentenceBox: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.ink,
    backgroundColor: 'rgba(255,255,255,0.75)',
    padding: 10,
    borderRadius: RADIUS.md,
  },
  abcGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  abcTile: {
    width: '31.5%',
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 8,
    alignItems: 'center',
    gap: 3,
  },
  abcTileLetter: { fontSize: 16, fontWeight: '800' },
  abcTileWord: { fontSize: 11.5, fontWeight: '600', color: COLORS.inkSecondary },
  phonicsPill: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: RADIUS.pill },
  phonicsPillTxt: { fontSize: 15, fontWeight: '800' },
  hearPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.townSoft,
    borderWidth: 1,
    borderColor: COLORS.town,
  },
  hearPillTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.town },
  phonicsWordBox: {
    flex: 1,
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 8,
    alignItems: 'center',
    gap: 3,
  },
  phonicsWordTxt: { fontSize: 14, fontWeight: '800', color: COLORS.ink },
  phonicsClueTxt: { fontSize: 10.5, color: COLORS.inkSecondary, textAlign: 'center' },
  numCard: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  numBigCircle: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  numBigDigit: { fontSize: 21, fontWeight: '800', color: '#FFFFFF' },
  grid2Col: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  csTile: {
    width: '48.2%',
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 12,
    alignItems: 'center',
    gap: 5,
  },
  csSub: { fontSize: 11.5, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center' },
  animalCard: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  soundQuote: { fontSize: 14.5, fontWeight: '800' },
  oppRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  oppCol: { flex: 1, alignItems: 'center', gap: 4 },
  oppWord: { fontSize: 16, fontWeight: '800' },
  vsText: { fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, paddingHorizontal: 6 },
  storyTitle: { flex: 1, fontSize: 17, fontWeight: '800', color: COLORS.ink },
  storyLinesBox: { gap: 4, backgroundColor: COLORS.canvas, padding: 12, borderRadius: RADIUS.md },
  storyLineText: { fontSize: 14.5, lineHeight: 21, color: COLORS.ink },
  storyQuestion: { fontSize: 14, fontWeight: '800', color: COLORS.ink },
  storyChoiceBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.canvas,
    alignItems: 'center',
  },
  storyChoiceTxt: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  lessonFooter: { flexDirection: 'row', gap: 10, marginTop: 4 },
  gameCard: { gap: 14, alignItems: 'center' },
  gamePromptTitle: { fontSize: 19, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  heroVisualBox: {
    padding: 12,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigLetterBadge: {
    width: 82,
    height: 82,
    borderRadius: RADIUS.xl,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigLetterText: { fontSize: 42, fontWeight: '800' },
  grid2x2: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  gameChoiceTile: {
    width: '48.2%',
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 8,
  },
  gameChoiceTxt: { fontSize: 14.5, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  choiceBigNum: { fontSize: 34, fontWeight: '800' },
  oppHeroWrap: { alignItems: 'center', gap: 4 },
  oppHeroWord: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  rewardCard: {
    padding: 24,
    borderRadius: RADIUS.xl,
    backgroundColor: '#FEF9C3',
    borderWidth: 2,
    borderColor: '#EAB308',
    alignItems: 'center',
    gap: 12,
  },
  rewardTitle: { fontSize: 22, fontWeight: '800', color: COLORS.ink },
});
