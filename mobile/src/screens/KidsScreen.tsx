import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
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
  KidsThemedVisualSvg,
  KidsTrophyStarSvg,
} from '../components/kids/KidsVisuals';
import { speakText, tapHaptic } from '../core/adapters';
import {
  KIDS_ABC,
  KIDS_ANIMALS,
  KIDS_BODY_CLOTHES,
  KIDS_COLORS_SHAPES,
  KIDS_DAYS_SEASONS,
  KIDS_EMOTIONS,
  KIDS_FOOD,
  KIDS_GAMES,
  KIDS_HELPERS,
  KIDS_NUMBERS,
  KIDS_OPPOSITES,
  KIDS_PHONICS,
  KIDS_SIGHT_WORDS,
  KIDS_SPELL_PUZZLES,
  KIDS_STEPS,
  KIDS_STORIES,
  KIDS_VEHICLES,
  KIDS_WEATHER_NATURE,
  KIDS_WEATHER_SCENARIOS,
  type KidsGameId,
  type KidsLessonId,
} from '../data/kids';
import {
  InteractiveBalloonPop,
  InteractivePictureHunt,
} from './games/InteractivePlayLab';
import {
  AnimalPeekabooGame,
  FeedMonsterGame,
  KidsToyBannerSvg,
  MagicGardenGame,
  MusicalXylophoneGame,
  OddOneOutGame,
  PaintTraceGame,
  RocketLaunchGame,
  type ToyBannerKind,
} from './games/KidsPlayGames';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

const TOY_BANNER_KIND: Partial<Record<KidsGameId, ToyBannerKind>> = {
  odd_one_out: 'odd',
  peekaboo: 'peekaboo',
  feed_monster: 'monster',
  paint_trace: 'paint',
  rocket_launch: 'rocket',
  magic_garden: 'garden',
  musical_xylophone: 'music',
};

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

const KID_SCRAMBLE_WORDS = [
  { word: 'CAT', letter: 'C' },
  { word: 'SUN', letter: 'S' },
  { word: 'HAT', letter: 'H' },
  { word: 'VAN', letter: 'V' },
  { word: 'OWL', letter: 'O' },
  { word: 'FROG', letter: 'F' },
  { word: 'LION', letter: 'L' },
  { word: 'MOON', letter: 'M' },
];

const KidsMemoryGame: React.FC<{ onReward: () => void; onBack: () => void }> = ({
  onReward,
  onBack,
}) => {
  const [seed, setSeed] = useState(1);
  const [openIdx, setOpenIdx] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const cards = useMemo(() => {
    const picks = KIDS_ANIMALS.slice(seed % 6, (seed % 6) + 4);
    const list: Array<{ uid: string; id: string; name: string }> = [];
    for (const a of picks) {
      list.push({ uid: `${a.id}-1`, id: a.id, name: a.name });
      list.push({ uid: `${a.id}-2`, id: a.id, name: a.name });
    }
    for (let i = list.length - 1; i > 0; i -= 1) {
      const j = (seed * 7 + i * 3) % (i + 1);
      const t = list[i];
      list[i] = list[j];
      list[j] = t;
    }
    return list;
  }, [seed]);

  const flip = (idx: number) => {
    const card = cards[idx];
    if (!card || matched.includes(card.id) || openIdx.includes(idx) || openIdx.length >= 2) {
      return;
    }
    tapHaptic('light');
    speakText(card.name);
    const next = [...openIdx, idx];
    setOpenIdx(next);
    if (next.length === 2) {
      const a = cards[next[0]];
      const b = cards[next[1]];
      if (a.id === b.id) {
        tapHaptic('success');
        setMatched((prev) => [...prev, a.id]);
        setOpenIdx([]);
      } else {
        timerRef.current = setTimeout(() => setOpenIdx([]), 700);
      }
    }
  };

  if (matched.length >= 4) {
    return (
      <View style={styles.rewardCard}>
        <KidsTrophyStarSvg size={78} />
        <Text style={ui.kicker}>MEMORY CHAMPION!</Text>
        <Text style={styles.rewardTitle}>All 4 animal pairs matched!</Text>
        <Pressable
          style={[ui.btnPrimary, { width: '100%' }]}
          onPress={() => {
            onReward();
            setSeed((s) => s + 2);
            setMatched([]);
            setOpenIdx([]);
          }}
        >
          <Text style={ui.btnPrimaryText}>Play New Animals</Text>
        </Pressable>
        <Pressable style={[ui.btnSecondary, { width: '100%' }]} onPress={onBack}>
          <Text style={ui.btnSecondaryText}>Back to Kids Path</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[ui.card, { gap: 14 }]}>
      <View style={styles.rowBetween}>
        <Text style={ui.kicker}>TAP TO FLIP ANIMALS</Text>
        <View style={ui.badge}>
          <Text style={ui.badgeText}>Pairs: {matched.length} / 4</Text>
        </View>
      </View>
      <View style={styles.grid2x2}>
        {cards.map((c, idx) => {
          const isMatch = matched.includes(c.id);
          const isOpen = isMatch || openIdx.includes(idx);
          return (
            <Pressable
              key={c.uid}
              onPress={() => flip(idx)}
              style={[
                styles.kidFlipCard,
                isOpen && styles.kidFlipOpen,
                isMatch && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
              ]}
            >
              {isOpen ? (
                <>
                  <KidsAnimalSvg animalId={c.id} size={52} />
                  <Text style={styles.gameChoiceTxt}>{c.name}</Text>
                </>
              ) : (
                <Text style={styles.kidFlipQ}>?</Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const KidsScrambleGame: React.FC<{ onReward: () => void; onBack: () => void }> = ({
  onReward,
  onBack,
}) => {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const cur = KID_SCRAMBLE_WORDS[round % KID_SCRAMBLE_WORDS.length];
  const letters = cur.word.split('');

  const scrambled = useMemo(() => {
    const arr = letters.map((ch, i) => ({ ch, i }));
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = (round * 5 + i * 3 + 1) % (i + 1);
      const t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    if (arr.map((x) => x.ch).join('') === cur.word && arr.length >= 2) {
      const t = arr[0];
      arr[0] = arr[arr.length - 1];
      arr[arr.length - 1] = t;
    }
    return arr;
  }, [round, cur.word]);

  const formed = picked.map((idx) => scrambled[idx].ch).join('');
  const complete = formed.length === letters.length;
  const ok = complete && formed === cur.word;

  const tapTile = (ti: number) => {
    if (picked.includes(ti) || ok) return;
    tapHaptic('light');
    const next = [...picked, ti];
    setPicked(next);
    if (next.map((i) => scrambled[i].ch).join('') === cur.word) {
      tapHaptic('success');
      speakText(cur.word);
    }
  };

  if (done) {
    return (
      <View style={styles.rewardCard}>
        <KidsTrophyStarSvg size={78} />
        <Text style={ui.kicker}>WORD BUILDER STAR!</Text>
        <Text style={styles.rewardTitle}>You spelled all 8 words!</Text>
        <Pressable
          style={[ui.btnPrimary, { width: '100%' }]}
          onPress={() => {
            setRound(0);
            setPicked([]);
            setDone(false);
          }}
        >
          <Text style={ui.btnPrimaryText}>Play Again</Text>
        </Pressable>
        <Pressable style={[ui.btnSecondary, { width: '100%' }]} onPress={onBack}>
          <Text style={ui.btnSecondaryText}>Back to Kids Path</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[ui.card, { gap: 14, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={ui.kicker}>WORD {round + 1} OF {KID_SCRAMBLE_WORDS.length}</Text>
        <Pressable style={styles.hearPill} onPress={() => speakText(cur.word)}>
          <IconVolume size={14} color={COLORS.town} />
          <Text style={styles.hearPillTxt}>Hear</Text>
        </Pressable>
      </View>

      <KidsAbcPictureSvg letter={cur.letter} size={76} />

      <View style={styles.scrambleRow}>
        {letters.map((_, pos) => {
          const ti = picked[pos];
          const ch = ti !== undefined ? scrambled[ti].ch : '_';
          return (
            <Pressable
              key={pos}
              onPress={() => {
                if (ti !== undefined && !ok) setPicked((prev) => prev.filter((x) => x !== ti));
              }}
              style={[
                styles.kidSlot,
                ok && { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundations },
                complete && !ok && { backgroundColor: COLORS.abilitiesSoft, borderColor: COLORS.abilities },
              ]}
            >
              <Text style={styles.kidSlotTxt}>{ch}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.scrambleRow}>
        {scrambled.map((t, idx) => {
          const used = picked.includes(idx);
          return (
            <Pressable
              key={idx}
              disabled={used}
              onPress={() => tapTile(idx)}
              style={[styles.kidTile, used && { opacity: 0.25 }]}
            >
              <Text style={styles.kidSlotTxt}>{t.ch}</Text>
            </Pressable>
          );
        })}
      </View>

      {ok ? (
        <Pressable
          style={[ui.btnPrimary, { width: '100%' }]}
          onPress={() => {
            if (round + 1 >= KID_SCRAMBLE_WORDS.length) {
              onReward();
              setDone(true);
            } else {
              setRound((r) => r + 1);
              setPicked([]);
            }
          }}
        >
          <Text style={ui.btnPrimaryText}>
            {round + 1 >= KID_SCRAMBLE_WORDS.length ? 'See Reward' : 'Next Word'}
          </Text>
        </Pressable>
      ) : (
        <Pressable style={[ui.btnSecondary, { width: '100%' }]} onPress={() => setPicked([])}>
          <Text style={ui.btnSecondaryText}>Clear Letters</Text>
        </Pressable>
      )}
    </View>
  );
};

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

  const [abcSelectedIdx, setAbcSelectedIdx] = useState(0);
  const [storyAnswers, setStoryAnswers] = useState<Record<string, string>>({});

  // Mini-game states (8 rounds each)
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
  // GAME MODE (8 Visual Mini-Games x 8 Rounds Each)
  // ============================================================
  if (view?.mode === 'game') {
    if (view.gameId === 'memory_flip') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <KidsMemoryGame
            onReward={() => onEarnXp?.(40)}
            onBack={() => onChangeView(null)}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'kid_scramble') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <KidsScrambleGame
            onReward={() => onEarnXp?.(40)}
            onBack={() => onChangeView(null)}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'balloon_pop') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <InteractiveBalloonPop
            onFinish={() => {
              onEarnXp?.(40);
              onChangeView(null);
            }}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'picture_hunt') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <InteractivePictureHunt
            onFinish={() => {
              onEarnXp?.(40);
              onChangeView(null);
            }}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'feed_monster') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <FeedMonsterGame
            onFinish={() => {
              onEarnXp?.(45);
              onChangeView(null);
            }}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'paint_trace') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <PaintTraceGame
            onFinish={() => {
              onEarnXp?.(45);
              onChangeView(null);
            }}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'rocket_launch') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <RocketLaunchGame
            onFinish={() => {
              onEarnXp?.(45);
              onChangeView(null);
            }}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'magic_garden') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <MagicGardenGame
            onFinish={() => {
              onEarnXp?.(45);
              onChangeView(null);
            }}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'odd_one_out') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <OddOneOutGame
            onFinish={() => {
              onEarnXp?.(45);
              onChangeView(null);
            }}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'peekaboo') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <AnimalPeekabooGame
            onFinish={() => {
              onEarnXp?.(45);
              onChangeView(null);
            }}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'musical_xylophone') {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <MusicalXylophoneGame
            onFinish={() => {
              onEarnXp?.(45);
              onChangeView(null);
            }}
          />
        </ScrollView>
      );
    }

    const TOTAL_ROUNDS = 8;

    if (finishedGame) {
      return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.scroll}>
          <View style={styles.rewardCard}>
            <KidsTrophyStarSvg size={78} />
            <Text style={ui.kicker}>SUPER STAR!</Text>
            <Text style={styles.rewardTitle}>
              You scored {gameScore} / {TOTAL_ROUNDS}!
            </Text>
            <Text style={ui.screenSub}>Awesome visual English practice!</Text>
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
        onEarnXp?.(40);
        setFinishedGame(true);
      } else {
        setRound((r) => r + 1);
        setPickedKey(null);
      }
    };

    const gameId = view.gameId;
    let promptTitle = '';
    let promptSpeak = '';
    let correctKey = '';
    let choices: Array<{ key: string; label: string; visual: React.ReactNode }> = [];
    let heroVisual: React.ReactNode = null;

    if (gameId === 'pop_letter') {
      const target = KIDS_ABC[(round * 3 + 2) % KIDS_ABC.length];
      const pool = [
        target,
        KIDS_ABC[(round * 3 + 7) % KIDS_ABC.length],
        KIDS_ABC[(round * 3 + 13) % KIDS_ABC.length],
        KIDS_ABC[(round * 3 + 20) % KIDS_ABC.length],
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
    } else if (gameId === 'spell_word') {
      const puzzle = KIDS_SPELL_PUZZLES[round % KIDS_SPELL_PUZZLES.length];
      promptTitle = `Spell the word: ${puzzle.prefix}_${puzzle.suffix}`;
      promptSpeak = `Spell ${puzzle.word}`;
      correctKey = puzzle.missing;
      heroVisual = (
        <View style={styles.oppHeroWrap}>
          <KidsAbcPictureSvg letter={puzzle.abcLetter} size={64} />
          <Text style={styles.oppHeroWord}>{`${puzzle.prefix} _ ${puzzle.suffix}`}</Text>
        </View>
      );
      choices = puzzle.options.map((ltr) => ({
        key: ltr,
        label: `Letter ${ltr}`,
        visual: <Text style={[styles.choiceBigNum, { color: '#9333EA' }]}>{ltr}</Text>,
      }));
    } else if (gameId === 'count_stars') {
      const counts = [3, 5, 2, 7, 4, 8, 6, 9];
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
        KIDS_COLORS_SHAPES[(round * 3 + 6) % KIDS_COLORS_SHAPES.length],
        KIDS_COLORS_SHAPES[(round * 3 + 11) % KIDS_COLORS_SHAPES.length],
        KIDS_COLORS_SHAPES[(round * 3 + 16) % KIDS_COLORS_SHAPES.length],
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
        KIDS_ANIMALS[(round * 2 + 5) % KIDS_ANIMALS.length],
        KIDS_ANIMALS[(round * 2 + 9) % KIDS_ANIMALS.length],
        KIDS_ANIMALS[(round * 2 + 13) % KIDS_ANIMALS.length],
      ].sort((a, b) => a.name.localeCompare(b.name));
      promptTitle = `Who says "${target.sound}"?`;
      promptSpeak = `Who says ${target.sound}?`;
      correctKey = target.id;
      choices = pool.map((p) => ({
        key: p.id,
        label: p.name,
        visual: <KidsAnimalSvg animalId={p.id} size={58} />,
      }));
    } else if (gameId === 'vehicle_ride') {
      const target = KIDS_VEHICLES[round % KIDS_VEHICLES.length];
      const pool = [
        target,
        KIDS_VEHICLES[(round + 2) % KIDS_VEHICLES.length],
        KIDS_VEHICLES[(round + 5) % KIDS_VEHICLES.length],
        KIDS_VEHICLES[(round + 7) % KIDS_VEHICLES.length],
      ].sort((a, b) => a.name.localeCompare(b.name));
      promptTitle = `Which ride goes "${target.tag}"?`;
      promptSpeak = `Which ride says ${target.tag}?`;
      correctKey = target.id;
      choices = pool.map((p) => ({
        key: p.id,
        label: p.name,
        visual: <KidsThemedVisualSvg kind="vehicle" itemId={p.id} size={58} />,
      }));
    } else if (gameId === 'weather_pick') {
      const scenario = KIDS_WEATHER_SCENARIOS[round % KIDS_WEATHER_SCENARIOS.length];
      promptTitle = scenario.prompt;
      promptSpeak = scenario.prompt;
      correctKey = scenario.correctId;
      choices = scenario.choices.map((c) => ({
        key: c.id,
        label: c.label,
        visual: <KidsThemedVisualSvg kind={c.kind} itemId={c.id} size={56} />,
      }));
    } else {
      const target = KIDS_OPPOSITES[round % KIDS_OPPOSITES.length];
      const wrong1 = KIDS_OPPOSITES[(round + 3) % KIDS_OPPOSITES.length];
      const wrong2 = KIDS_OPPOSITES[(round + 6) % KIDS_OPPOSITES.length];
      const wrong3 = KIDS_OPPOSITES[(round + 9) % KIDS_OPPOSITES.length];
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
  // LESSON MATERIAL VIEWS (01..12)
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
                  <View style={styles.rowBetween}>
                    <Text style={styles.abcWord}>{currentAbc.word}</Text>
                    {currentAbc.isVowel ? (
                      <View style={ui.badge}><Text style={ui.badgeText}>VOWEL</Text></View>
                    ) : null}
                  </View>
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

                <View style={styles.grid2Col}>
                  {grp.words.map((w) => (
                    <Pressable
                      key={w.word}
                      style={styles.phonicsWordBoxHalf}
                      onPress={() => {
                        tapHaptic('light');
                        speakText(w.clue);
                      }}
                    >
                      <KidsAbcPictureSvg letter={w.iconKey} size={40} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.phonicsWordTxt}>{w.word}</Text>
                        <Text style={styles.phonicsClueTxt}>{w.clue}</Text>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}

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
                  <Text style={[styles.numBigDigit, num.value >= 100 && { fontSize: 16 }]}>
                    {num.value}
                  </Text>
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

        {step.id === 'body_clothes' && (
          <View style={styles.grid2Col}>
            {KIDS_BODY_CLOTHES.map((item) => (
              <Pressable
                key={item.id}
                style={[styles.csTile, { borderColor: item.color, backgroundColor: item.bg }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${item.name}. ${item.sentence}`);
                }}
              >
                <KidsThemedVisualSvg kind="body" itemId={item.id} size={58} />
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.csSub}>{item.tag}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {step.id === 'weather_nature' && (
          <View style={styles.grid2Col}>
            {KIDS_WEATHER_NATURE.map((item) => (
              <Pressable
                key={item.id}
                style={[styles.csTile, { borderColor: item.color, backgroundColor: item.bg }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${item.name}. ${item.sentence}`);
                }}
              >
                <KidsThemedVisualSvg kind="weather" itemId={item.id} size={58} />
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.csSub}>{item.tag}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {step.id === 'vehicles' && (
          <View style={{ gap: 10 }}>
            {KIDS_VEHICLES.map((v) => (
              <Pressable
                key={v.id}
                style={[ui.card, styles.animalCard, { backgroundColor: v.bg, borderColor: v.color }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${v.name} says ${v.tag}. ${v.sentence}`);
                }}
              >
                <KidsThemedVisualSvg kind="vehicle" itemId={v.id} size={64} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.cardTitle}>{v.name}</Text>
                  <Text style={[styles.soundQuote, { color: v.color }]}>{v.tag}</Text>
                  <Text style={styles.subText}>{v.sentence}</Text>
                </View>
                <IconVolume size={18} color={v.color} />
              </Pressable>
            ))}
          </View>
        )}

        {step.id === 'sight_words' && (
          <View style={{ gap: 10 }}>
            {KIDS_SIGHT_WORDS.map((sw) => (
              <Pressable
                key={sw.word}
                style={[ui.card, styles.animalCard, { backgroundColor: sw.bg, borderColor: sw.color }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${sw.word}. ${sw.sentence}`);
                }}
              >
                <KidsThemedVisualSvg kind="body" itemId={sw.iconId} size={56} />
                <View style={{ flex: 1, gap: 2 }}>
                  <View style={styles.rowBetween}>
                    <Text style={[styles.abcWord, { color: sw.color }]}>{sw.word}</Text>
                    <Text style={styles.csSub}>{sw.category}</Text>
                  </View>
                  <Text style={styles.subText}>{sw.sentence}</Text>
                </View>
                <IconVolume size={18} color={sw.color} />
              </Pressable>
            ))}
          </View>
        )}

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

        {step.id === 'emotions' && (
          <View style={styles.grid2Col}>
            {KIDS_EMOTIONS.map((item) => (
              <Pressable
                key={item.id}
                style={[styles.csTile, { borderColor: item.color, backgroundColor: item.bg }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${item.name}. ${item.sentence}`);
                }}
              >
                <KidsThemedVisualSvg kind="feeling" itemId={item.id} size={58} />
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.csSub}>{item.tag}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {step.id === 'days_seasons' && (
          <View style={{ gap: 10 }}>
            {KIDS_DAYS_SEASONS.map((item) => (
              <Pressable
                key={item.id}
                style={[ui.card, styles.animalCard, { backgroundColor: item.bg, borderColor: item.color }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${item.name}. ${item.sentence}`);
                }}
              >
                <KidsThemedVisualSvg kind="season" itemId={item.id} size={58} />
                <View style={{ flex: 1, gap: 2 }}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.cardTitle}>{item.name}</Text>
                    <Text style={[styles.soundQuote, { color: item.color }]}>{item.tag}</Text>
                  </View>
                  <Text style={styles.subText}>{item.sentence}</Text>
                </View>
                <IconVolume size={18} color={item.color} />
              </Pressable>
            ))}
          </View>
        )}

        {step.id === 'jobs_helpers' && (
          <View style={{ gap: 10 }}>
            {KIDS_HELPERS.map((item) => (
              <Pressable
                key={item.id}
                style={[ui.card, styles.animalCard, { backgroundColor: item.bg, borderColor: item.color }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${item.name}. ${item.sentence}`);
                }}
              >
                <KidsThemedVisualSvg kind="helper" itemId={item.id} size={62} />
                <View style={{ flex: 1, gap: 2 }}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.cardTitle}>{item.name}</Text>
                    <Text style={[styles.soundQuote, { color: item.color }]}>{item.tag}</Text>
                  </View>
                  <Text style={styles.subText}>{item.sentence}</Text>
                </View>
                <IconVolume size={18} color={item.color} />
              </Pressable>
            ))}
          </View>
        )}

        <View style={styles.lessonFooter}>
          <Pressable
            style={[ui.btnSecondary, { flex: 1 }]}
            onPress={() => openGame(step.gameId)}
          >
            <IconPlay size={13} color={COLORS.ink} />
            <Text style={ui.btnSecondaryText}>Play Step Game</Text>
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
  // MAIN KIDS TAB: 12-STEP LEARNING PATH + 8 VISUAL GAMES
  // ============================================================
  const completedStepsCount = KIDS_STEPS.filter((s) => doneSet.has(`K-${s.id}`)).length;
  const nextStep = KIDS_STEPS.find((s) => !doneSet.has(`K-${s.id}`)) ?? KIDS_STEPS[0];
  const progressPct = Math.round((completedStepsCount / KIDS_STEPS.length) * 100);

  return (
    <FlatList
      style={styles.screen}
      data={KIDS_STEPS}
      keyExtractor={(s) => s.id}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
      initialNumToRender={5}
      maxToRenderPerBatch={4}
      windowSize={5}
      removeClippedSubviews
      ListHeaderComponent={
        <View style={{ gap: 16 }}>
          <View style={[ui.card, { borderColor: nextStep.color, backgroundColor: nextStep.soft, gap: 10 }]}>
            <View style={styles.rowBetween}>
              <Text style={[ui.kicker, { color: nextStep.color }]}>
                KIDS STEP {nextStep.num} OF {KIDS_STEPS.length}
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

          <View style={{ gap: 8 }}>
            <Text style={styles.sectionLabel}>PLAY & LEARN GAMES ({KIDS_GAMES.length})</Text>
            <FlatList
              horizontal
              data={KIDS_GAMES}
              keyExtractor={(g) => g.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 10 }}
              initialNumToRender={5}
              maxToRenderPerBatch={4}
              windowSize={5}
              renderItem={({ item: g }) => {
                const toyKind = TOY_BANNER_KIND[g.id];
                return (
                  <Pressable
                    onPress={() => openGame(g.id)}
                    style={[styles.gameHubCard, { backgroundColor: g.soft, borderColor: g.color }]}
                  >
                    {toyKind ? (
                      <View style={{ width: '100%' }}>
                        <KidsToyBannerSvg kind={toyKind} height={54} />
                      </View>
                    ) : (
                      <KidsTrophyStarSvg size={38} />
                    )}
                    <Text style={styles.gameHubTitle}>{g.title}</Text>
                    <Text style={styles.gameHubSub} numberOfLines={2}>{g.shortDesc}</Text>
                  </Pressable>
                );
              }}
            />
          </View>

          <Text style={styles.sectionLabel}>15-STEP KIDS LEARNING PATH</Text>
        </View>
      }
      renderItem={({ item: step, index: idx }) => {
        const isDone = doneSet.has(`K-${step.id}`);
        const isNext = step.id === nextStep.id && !isDone;
        const isLast = idx === KIDS_STEPS.length - 1;
        return (
          <View style={styles.railRowWrap}>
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
      }}
    />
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
  phonicsWordBoxHalf: {
    width: '48.2%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 8,
    gap: 8,
  },
  phonicsWordTxt: { fontSize: 14, fontWeight: '800', color: COLORS.ink },
  phonicsClueTxt: { fontSize: 10.5, color: COLORS.inkSecondary },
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
  kidFlipCard: {
    width: '48.2%',
    height: 92,
    borderRadius: RADIUS.lg,
    backgroundColor: '#6D28D9',
    borderWidth: 2,
    borderColor: '#4C1D95',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  kidFlipOpen: {
    backgroundColor: '#FFFFFF',
    borderColor: COLORS.town,
  },
  kidFlipQ: { fontSize: 28, fontWeight: '800', color: '#FDE047' },
  scrambleRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' },
  kidSlot: {
    width: 44,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 2,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kidTile: {
    width: 46,
    height: 50,
    borderRadius: RADIUS.md,
    backgroundColor: '#FCE7F3',
    borderWidth: 2,
    borderColor: '#DB2777',
    alignItems: 'center',
    justifyContent: 'center',
  },
  kidSlotTxt: { fontSize: 21, fontWeight: '800', color: COLORS.ink },
});
