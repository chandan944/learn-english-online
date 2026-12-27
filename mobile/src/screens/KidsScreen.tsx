import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { AmbientMintGlow } from '../components/BotanicalVisuals';
import {
  IconBook,
  IconCheck,
  IconChevronRight,
  IconPlay,
  IconPuzzle,
  IconRoute,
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
import {
  KidsDictChapterView,
  KidsDictHubSectionShowcase,
  KidsDictSectionView,
} from '../components/kids/KidsDictionaryExplorer';
import { speakText, tapHaptic } from '../core/adapters';
import {
  getKidsDictChapter,
  getKidsDictSection,
  type KidsDictSectionId,
} from '../data/kidsDict';
import {
  resolveKidsDictChapterTitle,
  resolveKidsDictSectionLocale,
} from '../i18n/curriculum/kidsDict.localized';
import { resolveKidsBaseLocale, useKidsBaseLocale } from '../i18n/curriculum/kids.base';
import { useKidsLessonsLocale } from '../i18n/curriculum/kids.lessons';
import { useI18n } from '../i18n/I18nContext';
import type { SourceLanguage } from '../i18n/types';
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
import { COLORS, FONTS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

type KidsHubSection = 'lessons' | 'pictures' | 'games';

interface KidsHubUiExt {
  tabLessons: string;
  tabPictures: string;
  tabGames: string;
  world1Title: string;
  world2Title: string;
  world3Title: string;
  arcadeToysTitle: string;
  arcadeLettersTitle: string;
  arcadeWorldTitle: string;
  stepPlayBtn: string;
}

const KIDS_HUB_UI_EXT: Record<SourceLanguage, KidsHubUiExt> = {
  en: {
    tabLessons: 'Lessons',
    tabPictures: 'Pictures',
    tabGames: 'Games',
    world1Title: 'WORLD 1 · FIRST WORDS & NUMBERS',
    world2Title: 'WORLD 2 · EVERYDAY FUN',
    world3Title: 'WORLD 3 · STORIES & HEROES',
    arcadeToysTitle: 'CREATIVE PLAYGROUND TOYS (7)',
    arcadeLettersTitle: 'LETTERS, PHONICS & WORDS (6)',
    arcadeWorldTitle: 'NUMBERS, COLORS & ANIMALS (6)',
    stepPlayBtn: 'Play',
  },
  hi: {
    tabLessons: 'पाठ पथ',
    tabPictures: 'चित्र कोश',
    tabGames: 'खेल ज़ोन',
    world1Title: 'भाग 1 · पहले शब्द और गिनती',
    world2Title: 'भाग 2 · रोज़ की दुनिया',
    world3Title: 'भाग 3 · कहानियाँ और मददगार',
    arcadeToysTitle: 'मज़ेदार रचनात्मक खिलौने (7)',
    arcadeLettersTitle: 'अक्षर, ध्वनि और शब्द खेल (6)',
    arcadeWorldTitle: 'गिनती, रंग और जीव-जंतु (6)',
    stepPlayBtn: 'खेलें',
  },
  de: {
    tabLessons: 'Lektionen',
    tabPictures: 'Bildwörter',
    tabGames: 'Spiele',
    world1Title: 'WELT 1 · ERSTE WÖRTER & ZAHLEN',
    world2Title: 'WELT 2 · ALLTAG & NATUR',
    world3Title: 'WELT 3 · GESCHICHTEN & HELDEN',
    arcadeToysTitle: 'KREATIVE ENTDECKER-SPIELE (7)',
    arcadeLettersTitle: 'BUCHSTABEN, LAUTE & WÖRTER (6)',
    arcadeWorldTitle: 'ZAHLEN, FARBEN & TIERWELT (6)',
    stepPlayBtn: 'Spielen',
  },
  es: {
    tabLessons: 'Lecciones',
    tabPictures: 'Imágenes',
    tabGames: 'Juegos',
    world1Title: 'MUNDO 1 · PRIMERAS PALABRAS',
    world2Title: 'MUNDO 2 · VIDA DIARIA Y NATURALEZA',
    world3Title: 'MUNDO 3 · CUENTOS Y HÉROES',
    arcadeToysTitle: 'JUGUETES CREATIVOS (7)',
    arcadeLettersTitle: 'LETRAS, SONIDOS Y PALABRAS (6)',
    arcadeWorldTitle: 'NÚMEROS, COLORES Y ANIMALES (6)',
    stepPlayBtn: 'Jugar',
  },
  ar: {
    tabLessons: 'الدروس',
    tabPictures: 'القاموس المصوّر',
    tabGames: 'الألعاب',
    world1Title: 'العالم 1 · الكلمات الأولى والأرقام',
    world2Title: 'العالم 2 · حياتنا اليومية والطبيعة',
    world3Title: 'العالم 3 · القصص والأبطال',
    arcadeToysTitle: 'ألعاب تفاعلية مبدعة (7)',
    arcadeLettersTitle: 'الحروف والأصوات والكلمات (6)',
    arcadeWorldTitle: 'الأرقام والألوان والحيوانات (6)',
    stepPlayBtn: 'العب',
  },
  fr: {
    tabLessons: 'Leçons',
    tabPictures: 'Imagier',
    tabGames: 'Jeux',
    world1Title: 'MONDE 1 · PREMIERS MOTS & CHIFFRES',
    world2Title: 'MONDE 2 · QUOTIDIEN & NATURE',
    world3Title: 'MONDE 3 · HISTOIRES & HÉROS',
    arcadeToysTitle: 'JEUX CRÉATIFS D’ÉVEIL (7)',
    arcadeLettersTitle: 'LETTRES, SONS & MOTS (6)',
    arcadeWorldTitle: 'CHIFFRES, COULEURS & ANIMAUX (6)',
    stepPlayBtn: 'Jouer',
  },
  zh: {
    tabLessons: '启蒙课程',
    tabPictures: '图文词典',
    tabGames: '趣味游戏',
    world1Title: '第 1 站 · 字母、自然拼读与数字',
    world2Title: '第 2 站 · 日常食物、天气与出行',
    world3Title: '第 3 站 · 绘本故事、情绪与职业',
    arcadeToysTitle: '创意互动小玩具（7 款）',
    arcadeLettersTitle: '字母拼读与识词闯关（6 款）',
    arcadeWorldTitle: '数字、颜色与动物世界（6 款）',
    stepPlayBtn: '玩一下',
  },
};

const KIDS_GAME_BY_ID = new Map(KIDS_GAMES.map((g) => [g.id, g]));

const ARCADE_GROUPS: {
  titleKey: 'arcadeToysTitle' | 'arcadeLettersTitle' | 'arcadeWorldTitle';
  ids: KidsGameId[];
}[] = [
  {
    titleKey: 'arcadeToysTitle',
    ids: ['odd_one_out', 'peekaboo', 'paint_trace', 'feed_monster', 'rocket_launch', 'magic_garden', 'musical_xylophone'],
  },
  {
    titleKey: 'arcadeLettersTitle',
    ids: ['pop_letter', 'spell_word', 'kid_scramble', 'balloon_pop', 'memory_flip', 'picture_hunt'],
  },
  {
    titleKey: 'arcadeWorldTitle',
    ids: ['count_stars', 'color_shape', 'animal_sound', 'opposite_match', 'vehicle_ride', 'weather_pick'],
  },
];

function renderKidsGameThumb(gameId: KidsGameId): React.ReactNode {
  const toyKind = TOY_BANNER_KIND[gameId];
  if (toyKind) {
    return (
      <View style={{ width: '100%' }}>
        <KidsToyBannerSvg kind={toyKind} height={60} />
      </View>
    );
  }
  switch (gameId) {
    case 'pop_letter':
      return <KidsAbcPictureSvg letter="A" size={50} />;
    case 'spell_word':
      return <KidsStepBannerSvg lessonId="phonics" size={50} />;
    case 'kid_scramble':
      return <KidsAbcPictureSvg letter="B" size={50} />;
    case 'balloon_pop':
      return <KidsStepBannerSvg lessonId="abc" size={50} />;
    case 'memory_flip':
      return <KidsAnimalSvg animalId="lion" size={50} />;
    case 'picture_hunt':
      return <KidsStepBannerSvg lessonId="stories" size={50} />;
    case 'count_stars':
      return <KidsStepBannerSvg lessonId="numbers" size={50} />;
    case 'color_shape':
      return <KidsStepBannerSvg lessonId="colors_shapes" size={50} />;
    case 'animal_sound':
      return <KidsAnimalSvg animalId="frog" size={50} />;
    case 'opposite_match':
      return <KidsStepBannerSvg lessonId="opposites" size={50} />;
    case 'vehicle_ride':
      return <KidsStepBannerSvg lessonId="vehicles" size={50} />;
    case 'weather_pick':
      return <KidsStepBannerSvg lessonId="weather_nature" size={50} />;
    default:
      return <KidsTrophyStarSvg size={44} />;
  }
}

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
  | { mode: 'game'; gameId: KidsGameId }
  | { mode: 'dictSection'; sectionId: KidsDictSectionId }
  | {
      mode: 'dictChapter';
      code: string;
      fromSectionId?: KidsDictSectionId;
      initialPage?: number;
      initialItemId?: string;
    };

export function getKidsTitle(
  view: KidsView,
  lang: SourceLanguage = 'en',
  showNativeHints = true
): string {
  const loc = resolveKidsBaseLocale(lang, showNativeHints);
  if (!view) return loc.titleZone;
  if (view.mode === 'lesson') {
    const step = KIDS_STEPS.find((s) => s.id === view.lessonId);
    const title = loc.steps[view.lessonId]?.title ?? step?.title;
    return step && title ? `${step.num} ${title}` : loc.titleLessonFallback;
  }
  if (view.mode === 'dictSection') {
    const sec = getKidsDictSection(view.sectionId);
    if (!sec) return loc.titleZone;
    const secLoc = resolveKidsDictSectionLocale(sec.id, lang, {
      title: sec.title,
      subtitle: sec.subtitle,
    });
    return showNativeHints ? secLoc.title : sec.title;
  }
  if (view.mode === 'dictChapter') {
    const ch = getKidsDictChapter(view.code);
    if (!ch) return loc.titleZone;
    const chTitle = resolveKidsDictChapterTitle(ch.code, ch.title, lang, showNativeHints);
    return `Ch. ${ch.num} ${chTitle}`;
  }
  const game = KIDS_GAMES.find((g) => g.id === view.gameId);
  return loc.games[view.gameId]?.title ?? game?.title ?? loc.titleGameFallback;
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
  const { width: winW } = useWindowDimensions();
  const flipCardW = Math.floor((winW - 72 - 10) / 2);
  const loc = useKidsBaseLocale();
  const lessons = useKidsLessonsLocale();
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
        <Text style={ui.kicker}>{loc.memory.championKicker}</Text>
        <Text style={styles.rewardTitle}>{loc.memory.matchedAllTitle}</Text>
        <Pressable
          style={[ui.btnPrimary, { width: '100%' }]}
          onPress={() => {
            onReward();
            setSeed((s) => s + 2);
            setMatched([]);
            setOpenIdx([]);
          }}
        >
          <Text style={ui.btnPrimaryText}>{loc.memory.playNewAnimals}</Text>
        </Pressable>
        <Pressable style={[ui.btnSecondary, { width: '100%' }]} onPress={onBack}>
          <Text style={ui.btnSecondaryText}>{loc.memory.backToPath}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[ui.card, { gap: 14 }]}>
      <View style={styles.rowBetween}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.memory.tapToFlip}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>{loc.memory.pairsPrefix} {matched.length} / 4</Text>
        </View>
      </View>
      <View style={styles.grid2x2}>
        {cards.map((c, idx) => {
          const isMatch = matched.includes(c.id);
          const isOpen = isMatch || openIdx.includes(idx);
          const animalNative = lessons?.animals[c.id]?.name;
          return (
            <Pressable
              key={c.uid}
              onPress={() => flip(idx)}
              style={[
                styles.kidFlipCard,
                { width: flipCardW },
                isOpen && styles.kidFlipOpen,
                isMatch && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
              ]}
            >
              {isOpen ? (
                <>
                  <KidsAnimalSvg animalId={c.id} size={52} />
                  <Text style={styles.gameChoiceTxt}>{c.name}</Text>
                  {animalNative ? (
                    <Text style={styles.nativeHintSub}>{animalNative}</Text>
                  ) : null}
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
  const loc = useKidsBaseLocale();
  const lessons = useKidsLessonsLocale();
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const cur = KID_SCRAMBLE_WORDS[round % KID_SCRAMBLE_WORDS.length];
  const letters = useMemo(() => cur.word.split(''), [cur.word]);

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
  }, [round, cur.word, letters]);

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
        <Text style={ui.kicker}>{loc.scramble.starKicker}</Text>
        <Text style={styles.rewardTitle}>{loc.scramble.spelledAllTitle}</Text>
        <Pressable
          style={[ui.btnPrimary, { width: '100%' }]}
          onPress={() => {
            setRound(0);
            setPicked([]);
            setDone(false);
          }}
        >
          <Text style={ui.btnPrimaryText}>{loc.scramble.playAgain}</Text>
        </Pressable>
        <Pressable style={[ui.btnSecondary, { width: '100%' }]} onPress={onBack}>
          <Text style={ui.btnSecondaryText}>{loc.scramble.backToPath}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[ui.card, { gap: 14, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>
          {loc.scramble.wordWord} {round + 1} {loc.scramble.ofWord} {KID_SCRAMBLE_WORDS.length}
        </Text>
        <Pressable style={styles.hearPill} onPress={() => speakText(cur.word)}>
          <IconVolume size={14} color={COLORS.town} />
          <Text style={styles.hearPillTxt}>{loc.scramble.hearBtn}</Text>
        </Pressable>
      </View>

      <KidsAbcPictureSvg letter={cur.letter} size={76} />
      {lessons?.scrambleWords[cur.word] ? (
        <Text style={styles.nativeHintSub}>{lessons.scrambleWords[cur.word]}</Text>
      ) : null}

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
            {round + 1 >= KID_SCRAMBLE_WORDS.length ? loc.scramble.seeReward : loc.scramble.nextWord}
          </Text>
        </Pressable>
      ) : (
        <Pressable style={[ui.btnSecondary, { width: '100%' }]} onPress={() => setPicked([])}>
          <Text style={ui.btnSecondaryText}>{loc.scramble.clearLetters}</Text>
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
  const { width: winW } = useWindowDimensions();
  const abcTileW = Math.floor((winW - 40 - 16) / 3);
  const tile2OuterW = Math.floor((winW - 40 - 10) / 2);
  const tile2InCardW = Math.floor((winW - 72 - 10) / 2);
  const countQuizW = Math.min(220, Math.max(150, winW - 98));
  const countCardW = Math.min(180, Math.max(130, winW - 142));
  const withGlow = (node: React.ReactNode) => (
    <View style={styles.screen}>
      <AmbientMintGlow height={175} />
      {node}
    </View>
  );
  const loc = useKidsBaseLocale();
  const lessons = useKidsLessonsLocale();
  const { sourceLang, showNativeHints, nativeTextStyle } = useI18n();
  const hubExt = useMemo(
    () => (showNativeHints || sourceLang === 'en' ? KIDS_HUB_UI_EXT[sourceLang] ?? KIDS_HUB_UI_EXT.en : KIDS_HUB_UI_EXT.en),
    [sourceLang, showNativeHints]
  );
  const [hubSection, setHubSection] = useState<KidsHubSection>('lessons');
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

  if (view?.mode === 'dictSection') {
    return withGlow(
      <KidsDictSectionView
        sectionId={view.sectionId}
        onOpenChapter={(code) =>
          onChangeView({
            mode: 'dictChapter',
            code,
            fromSectionId: view.sectionId,
          })
        }
      />
    );
  }

  if (view?.mode === 'dictChapter') {
    return withGlow(
      <KidsDictChapterView
        code={view.code}
        initialPage={view.initialPage}
        initialItemId={view.initialItemId}
        onOpenChapter={(nextCode) =>
          onChangeView({
            mode: 'dictChapter',
            code: nextCode,
            fromSectionId:
              getKidsDictChapter(nextCode)?.sectionId ?? view.fromSectionId,
          })
        }
      />
    );
  }

  // ============================================================
  // GAME MODE (8 Visual Mini-Games x 8 Rounds Each)
  // ============================================================
  if (view?.mode === 'game') {
    if (view.gameId === 'memory_flip') {
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
          <KidsMemoryGame
            onReward={() => onEarnXp?.(40)}
            onBack={() => onChangeView(null)}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'kid_scramble') {
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
          <KidsScrambleGame
            onReward={() => onEarnXp?.(40)}
            onBack={() => onChangeView(null)}
          />
        </ScrollView>
      );
    }
    if (view.gameId === 'balloon_pop') {
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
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
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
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
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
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
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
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
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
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
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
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
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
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
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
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
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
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
      return withGlow(
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
          <View style={styles.rewardCard}>
            <KidsTrophyStarSvg size={78} />
            <Text style={ui.kicker}>{loc.quiz.superStarKicker}</Text>
            <Text style={styles.rewardTitle}>
              {loc.quiz.youScoredPrefix} {gameScore} / {TOTAL_ROUNDS}!
            </Text>
            <Text style={ui.screenSub}>{loc.quiz.awesomeSub}</Text>
            <Pressable
              style={[ui.btnPrimary, { width: '100%' }]}
              onPress={() => openGame(view.gameId)}
            >
              <Text style={ui.btnPrimaryText}>{loc.quiz.playAgain}</Text>
            </Pressable>
            <Pressable
              style={[ui.btnSecondary, { width: '100%' }]}
              onPress={() => onChangeView(null)}
            >
              <Text style={ui.btnSecondaryText}>{loc.quiz.backToPath}</Text>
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
    let choices: Array<{ key: string; label: string; nativeSub?: string; speakLabel?: string; visual: React.ReactNode }> = [];
    let heroVisual: React.ReactNode = null;

    if (gameId === 'pop_letter') {
      const target = KIDS_ABC[(round * 3 + 2) % KIDS_ABC.length];
      const pool = [
        target,
        KIDS_ABC[(round * 3 + 7) % KIDS_ABC.length],
        KIDS_ABC[(round * 3 + 13) % KIDS_ABC.length],
        KIDS_ABC[(round * 3 + 20) % KIDS_ABC.length],
      ].sort((a, b) => a.letter.localeCompare(b.letter));
      const targetNative = lessons?.abc[target.letter]?.word;
      promptTitle = loc.quiz.tapLetterFmt(target.letter, targetNative ? `${target.word} · ${targetNative}` : target.word);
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
        nativeSub: lessons?.abc[p.letter]?.word,
        speakLabel: `${p.letter}. ${p.word}`,
        visual: <KidsAbcPictureSvg letter={p.letter} size={56} />,
      }));
    } else if (gameId === 'spell_word') {
      const puzzle = KIDS_SPELL_PUZZLES[round % KIDS_SPELL_PUZZLES.length];
      promptTitle = loc.quiz.spellWordFmt(`${puzzle.prefix}_${puzzle.suffix}`);
      promptSpeak = `Spell ${puzzle.word}`;
      correctKey = puzzle.missing;
      const hintWord = lessons?.scrambleWords[puzzle.word];
      heroVisual = (
        <View style={styles.oppHeroWrap}>
          <KidsAbcPictureSvg letter={puzzle.abcLetter} size={64} />
          <Text style={styles.oppHeroWord}>{`${puzzle.prefix} _ ${puzzle.suffix}`}</Text>
          {hintWord ? <Text style={styles.nativeHintSub}>{hintWord}</Text> : null}
        </View>
      );
      choices = puzzle.options.map((ltr) => ({
        key: ltr,
        label: loc.quiz.letterOptionFmt(ltr),
        speakLabel: `Letter ${ltr}`,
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
      promptTitle = loc.quiz.howManyDots;
      promptSpeak = `Count the dots. Pick ${numEntry.word}.`;
      correctKey = String(targetNum);
      heroVisual = <KidsCountingVisualSvg count={targetNum} color={numEntry.color} width={countQuizW} height={86} />;
      choices = poolNums.map((n) => ({
        key: String(n),
        label: `${n} (${KIDS_NUMBERS[n - 1].word})`,
        nativeSub: lessons?.numbers[n]?.word,
        speakLabel: `${n} ${KIDS_NUMBERS[n - 1].word}`,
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
      const targetNative = lessons?.colorsShapes[target.id]?.name;
      promptTitle = loc.quiz.findColorShapeFmt(targetNative ? `${target.name} (${targetNative})` : target.name);
      promptSpeak = `Tap the ${target.name}`;
      correctKey = target.id;
      choices = pool.map((p) => ({
        key: p.id,
        label: p.name,
        nativeSub: lessons?.colorsShapes[p.id]?.name,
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
      promptTitle = loc.quiz.whoSaysFmt(target.sound);
      promptSpeak = `Who says ${target.sound}?`;
      correctKey = target.id;
      choices = pool.map((p) => ({
        key: p.id,
        label: p.name,
        nativeSub: lessons?.animals[p.id]?.name,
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
      const tagLoc = lessons?.vehicles[target.id]?.tag;
      promptTitle = loc.quiz.whichRideFmt(tagLoc ? `${target.tag} / ${tagLoc}` : target.tag);
      promptSpeak = `Which ride says ${target.tag}?`;
      correctKey = target.id;
      choices = pool.map((p) => ({
        key: p.id,
        label: p.name,
        nativeSub: lessons?.vehicles[p.id]?.name,
        visual: <KidsThemedVisualSvg kind="vehicle" itemId={p.id} size={58} />,
      }));
    } else if (gameId === 'weather_pick') {
      const scenarioIdx = round % KIDS_WEATHER_SCENARIOS.length;
      const scenario = KIDS_WEATHER_SCENARIOS[scenarioIdx];
      const scLoc = lessons?.weatherScenarios[scenarioIdx];
      promptTitle = scLoc ? scLoc.prompt : scenario.prompt;
      promptSpeak = scenario.prompt;
      correctKey = scenario.correctId;
      choices = scenario.choices.map((c) => ({
        key: c.id,
        label: c.label,
        nativeSub: scLoc?.choices[c.id],
        visual: <KidsThemedVisualSvg kind={c.kind} itemId={c.id} size={56} />,
      }));
    } else {
      const target = KIDS_OPPOSITES[round % KIDS_OPPOSITES.length];
      const wrong1 = KIDS_OPPOSITES[(round + 3) % KIDS_OPPOSITES.length];
      const wrong2 = KIDS_OPPOSITES[(round + 6) % KIDS_OPPOSITES.length];
      const wrong3 = KIDS_OPPOSITES[(round + 9) % KIDS_OPPOSITES.length];
      const leftLoc = lessons?.opposites[target.id]?.leftWord;
      promptTitle = loc.quiz.oppositeOfFmt(leftLoc ? `${target.leftWord} (${leftLoc})` : target.leftWord);
      promptSpeak = `What is the opposite of ${target.leftWord}?`;
      correctKey = target.id;
      heroVisual = (
        <View style={styles.oppHeroWrap}>
          <KidsOppositeVisualSvg oppositeId={target.id} side="left" size={64} />
          <Text style={styles.oppHeroWord}>{target.leftWord}</Text>
          {leftLoc ? <Text style={styles.nativeHintSub}>{leftLoc}</Text> : null}
        </View>
      );
      choices = [
        { key: target.id, label: target.rightWord, nativeSub: lessons?.opposites[target.id]?.rightWord, visual: <KidsOppositeVisualSvg oppositeId={target.id} side="right" size={52} /> },
        { key: wrong1.id, label: wrong1.rightWord, nativeSub: lessons?.opposites[wrong1.id]?.rightWord, visual: <KidsOppositeVisualSvg oppositeId={wrong1.id} side="right" size={52} /> },
        { key: wrong2.id, label: wrong2.rightWord, nativeSub: lessons?.opposites[wrong2.id]?.rightWord, visual: <KidsOppositeVisualSvg oppositeId={wrong2.id} side="right" size={52} /> },
        { key: wrong3.id, label: wrong3.rightWord, nativeSub: lessons?.opposites[wrong3.id]?.rightWord, visual: <KidsOppositeVisualSvg oppositeId={wrong3.id} side="right" size={52} /> },
      ].sort((a, b) => a.label.localeCompare(b.label));
    }

    return withGlow(
      <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
        <View style={[ui.card, styles.gameCard]}>
          <View style={[styles.rowBetween, { width: '100%' }]}>
            <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.quiz.roundWord} {round + 1} {loc.quiz.ofWord} {TOTAL_ROUNDS}</Text>
            <View style={[ui.badge, { flexShrink: 0 }]}>
              <Text style={ui.badgeText}>{loc.quiz.starsPrefix} {gameScore}</Text>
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
            <Text style={styles.hearPillTxt}>{loc.quiz.hearQuestion}</Text>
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
                  onPress={() => handlePick(c.key, correctKey, c.speakLabel ?? c.label)}
                  style={[styles.gameChoiceTile, { width: tile2InCardW, backgroundColor: bg, borderColor: bd }]}
                >
                  {c.visual}
                  <Text style={styles.gameChoiceTxt}>{c.label}</Text>
                  {c.nativeSub ? (
                    <Text style={styles.nativeHintSub}>{c.nativeSub}</Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          {pickedKey !== null ? (
            <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={nextRound}>
              <Text style={ui.btnPrimaryText}>
                {round + 1 >= TOTAL_ROUNDS ? loc.quiz.seeReward : loc.quiz.nextBtn}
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

    return withGlow(
      <ScrollView
        style={styles.scrollFlex}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {step.id === 'abc' && (() => {
          const abcLoc = lessons?.abc[currentAbc.letter];
          return (
          <View style={{ gap: 12 }}>
            <View style={[ui.card, { borderColor: currentAbc.color, backgroundColor: currentAbc.bg, gap: 10 }]}>
              <View style={styles.spotlightRow}>
                <View style={styles.abcBigBox}>
                  <Text style={[styles.abcBigLetter, { color: currentAbc.color }]}>
                    {currentAbc.letter}{currentAbc.letter.toLowerCase()}
                  </Text>
                </View>
                <KidsAbcPictureSvg letter={currentAbc.letter} size={68} />
                <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                  <View style={[styles.rowBetween, { flexWrap: 'wrap' }]}>
                    <Text style={[styles.abcWord, { flexShrink: 1 }]} adjustsFontSizeToFit minimumFontScale={0.8} numberOfLines={1}>{currentAbc.word}</Text>
                    {currentAbc.isVowel ? (
                      <View style={[ui.badge, { flexShrink: 0 }]}><Text style={ui.badgeText}>{loc.lessonUi.vowelTag}</Text></View>
                    ) : null}
                  </View>
                  {abcLoc ? (
                    <Text style={[styles.nativeHintSub, { textAlign: 'left', color: currentAbc.color }]}>{abcLoc.word}</Text>
                  ) : null}
                  <Text style={styles.subText}>{abcLoc?.soundCue ?? currentAbc.soundCue}</Text>
                </View>
              </View>
              <View style={styles.sentenceBox}>
                <Text style={styles.sentenceTxt}>{currentAbc.sentence}</Text>
                {abcLoc ? (
                  <Text style={[styles.nativeHintSub, { textAlign: 'left', marginTop: 3 }]}>{abcLoc.sentence}</Text>
                ) : null}
              </View>
              <Pressable
                style={[ui.btnPrimary, { minHeight: 42 }]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${currentAbc.letter}. ${currentAbc.soundCue}. ${currentAbc.sentence}`);
                }}
              >
                <IconVolume size={16} color="#FFFFFF" />
                <Text style={ui.btnPrimaryText}>{loc.lessonUi.hearLetterPrefix} {currentAbc.letter}</Text>
              </Pressable>
            </View>

            <View style={styles.abcGrid}>
              {KIDS_ABC.map((item, idx) => {
                const active = idx === abcSelectedIdx;
                const itemLoc = lessons?.abc[item.letter];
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
                      { width: abcTileW },
                      active && { borderColor: item.color, backgroundColor: item.bg, borderWidth: 2 },
                    ]}
                  >
                    <KidsAbcPictureSvg letter={item.letter} size={42} />
                    <Text style={[styles.abcTileLetter, { color: item.color }]}>{item.letter}</Text>
                    <Text style={styles.abcTileWord} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.76}>{item.word}</Text>
                    {itemLoc ? (
                      <Text style={styles.nativeTinySub} numberOfLines={2}>{itemLoc.word}</Text>
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          </View>
          );
        })()}

        {step.id === 'phonics' && (
          <View style={{ gap: 11 }}>
            {KIDS_PHONICS.map((grp) => (
              <View key={grp.pattern} style={[ui.card, { borderColor: grp.color, gap: 9 }]}>
                <View style={styles.rowBetween}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                    <View style={[styles.phonicsPill, { backgroundColor: grp.bg }]}>
                      <Text style={[styles.phonicsPillTxt, { color: grp.color }]}>{grp.pattern}</Text>
                    </View>
                    {lessons?.phonicsGroups[grp.pattern] ? (
                      <Text style={[styles.nativeHintSub, { textAlign: 'left', flexShrink: 1 }]}>
                        {lessons.phonicsGroups[grp.pattern]}
                      </Text>
                    ) : null}
                  </View>
                  <Pressable
                    style={styles.hearPill}
                    onPress={() => {
                      tapHaptic('light');
                      speakText(`${grp.sound}: ${grp.words.map((w) => w.word).join(', ')}`);
                    }}
                  >
                    <IconVolume size={14} color={grp.color} />
                    <Text style={[styles.hearPillTxt, { color: grp.color }]}>{loc.lessonUi.hearAll}</Text>
                  </Pressable>
                </View>

                <View style={styles.grid2Col}>
                  {grp.words.map((w) => (
                    <Pressable
                      key={w.word}
                      style={[styles.phonicsWordBoxHalf, { width: tile2InCardW }]}
                      onPress={() => {
                        tapHaptic('light');
                        speakText(w.clue);
                      }}
                    >
                      <KidsAbcPictureSvg letter={w.iconKey} size={40} />
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={styles.phonicsWordTxt}>{w.word}</Text>
                        {lessons?.phonicsWords[w.word] ? (
                          <Text style={[styles.nativeHintSub, { textAlign: 'left' }]} numberOfLines={2}>
                            {lessons.phonicsWords[w.word]}
                          </Text>
                        ) : null}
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
            {KIDS_NUMBERS.map((num) => {
              const nLoc = lessons?.numbers[num.value];
              return (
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
                  <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
                    <View style={styles.rowBetween}>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={styles.cardTitle}>
                          {num.word}{nLoc ? ` · ${nLoc.word}` : ''}
                        </Text>
                        {nLoc ? (
                          <Text style={[styles.nativeHintSub, { textAlign: 'left' }]}>{nLoc.objectLabel}</Text>
                        ) : null}
                      </View>
                      <IconVolume size={16} color={num.color} />
                    </View>
                    <KidsCountingVisualSvg count={num.value} color={num.color} width={countCardW} height={54} />
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'colors_shapes' && (
          <View style={styles.grid2Col}>
            {KIDS_COLORS_SHAPES.map((cs) => {
              const csLoc = lessons?.colorsShapes[cs.id];
              return (
                <Pressable
                  key={cs.id}
                  style={[styles.csTile, { width: tile2OuterW, borderColor: cs.hex, backgroundColor: cs.soft }]}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${cs.name}. ${cs.sentence}`);
                  }}
                >
                  <KidsColorShapeSvg entryId={cs.id} hex={cs.hex} size={58} />
                  <Text style={styles.cardTitle}>{cs.name}</Text>
                  {csLoc ? (
                    <Text style={[styles.nativeHintSub, { color: cs.hex }]}>{csLoc.name}</Text>
                  ) : null}
                  <Text style={styles.csSub}>{cs.kind === 'color' ? loc.lessonUi.colorKind : loc.lessonUi.shapeKind}</Text>
                  {csLoc ? <Text style={styles.nativeTinySub}>{csLoc.sentence}</Text> : null}
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'animals' && (
          <View style={{ gap: 10 }}>
            {KIDS_ANIMALS.map((a) => {
              const aLoc = lessons?.animals[a.id];
              return (
                <Pressable
                  key={a.id}
                  style={[ui.card, styles.animalCard, { backgroundColor: a.bg, borderColor: a.color }]}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${a.name} says ${a.sound}. ${a.fact}`);
                  }}
                >
                  <KidsAnimalSvg animalId={a.id} size={64} />
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <Text style={styles.cardTitle}>
                      {a.name}{aLoc ? ` · ${aLoc.name}` : ''}
                    </Text>
                    <Text style={[styles.soundQuote, { color: a.color }]}>{a.sound}</Text>
                    <Text style={styles.subText}>{a.fact}</Text>
                    {aLoc ? (
                      <Text style={[styles.nativeHintSub, { textAlign: 'left' }]}>{aLoc.fact}</Text>
                    ) : null}
                  </View>
                  <IconVolume size={18} color={a.color} />
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'food' && (
          <View style={styles.grid2Col}>
            {KIDS_FOOD.map((f) => {
              const fLoc = lessons?.food[f.id];
              return (
                <Pressable
                  key={f.id}
                  style={[styles.csTile, { width: tile2OuterW, borderColor: f.color, backgroundColor: f.bg }]}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${f.name}. ${f.sentence}`);
                  }}
                >
                  <KidsFoodSvg foodId={f.id} size={58} />
                  <Text style={styles.cardTitle}>{f.name}</Text>
                  {fLoc ? (
                    <Text style={[styles.nativeHintSub, { color: f.color }]}>{fLoc.name}</Text>
                  ) : null}
                  <Text style={styles.csSub}>{fLoc ? fLoc.taste : f.taste}</Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'opposites' && (
          <View style={{ gap: 10 }}>
            {KIDS_OPPOSITES.map((op) => {
              const opLoc = lessons?.opposites[op.id];
              return (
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
                      {opLoc ? <Text style={styles.nativeHintSub}>{opLoc.leftWord}</Text> : null}
                      <Text style={styles.csSub}>{opLoc ? opLoc.leftHint : op.leftHint}</Text>
                    </View>
                    <Text style={styles.vsText}>VS</Text>
                    <View style={styles.oppCol}>
                      <KidsOppositeVisualSvg oppositeId={op.id} side="right" size={56} />
                      <Text style={[styles.oppWord, { color: op.color }]}>{op.rightWord}</Text>
                      {opLoc ? <Text style={styles.nativeHintSub}>{opLoc.rightWord}</Text> : null}
                      <Text style={styles.csSub}>{opLoc ? opLoc.rightHint : op.rightHint}</Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'body_clothes' && (
          <View style={styles.grid2Col}>
            {KIDS_BODY_CLOTHES.map((item) => {
              const bLoc = lessons?.bodyClothes[item.id];
              return (
                <Pressable
                  key={item.id}
                  style={[styles.csTile, { width: tile2OuterW, borderColor: item.color, backgroundColor: item.bg }]}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${item.name}. ${item.sentence}`);
                  }}
                >
                  <KidsThemedVisualSvg kind="body" itemId={item.id} size={58} />
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  {bLoc ? <Text style={[styles.nativeHintSub, { color: item.color }]}>{bLoc.name}</Text> : null}
                  <Text style={styles.csSub}>{bLoc ? bLoc.tag : item.tag}</Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'weather_nature' && (
          <View style={styles.grid2Col}>
            {KIDS_WEATHER_NATURE.map((item) => {
              const wLoc = lessons?.weatherNature[item.id];
              return (
                <Pressable
                  key={item.id}
                  style={[styles.csTile, { width: tile2OuterW, borderColor: item.color, backgroundColor: item.bg }]}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${item.name}. ${item.sentence}`);
                  }}
                >
                  <KidsThemedVisualSvg kind="weather" itemId={item.id} size={58} />
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  {wLoc ? <Text style={[styles.nativeHintSub, { color: item.color }]}>{wLoc.name}</Text> : null}
                  <Text style={styles.csSub}>{wLoc ? wLoc.tag : item.tag}</Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'vehicles' && (
          <View style={{ gap: 10 }}>
            {KIDS_VEHICLES.map((v) => {
              const vLoc = lessons?.vehicles[v.id];
              return (
                <Pressable
                  key={v.id}
                  style={[ui.card, styles.animalCard, { backgroundColor: v.bg, borderColor: v.color }]}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${v.name} says ${v.tag}. ${v.sentence}`);
                  }}
                >
                  <KidsThemedVisualSvg kind="vehicle" itemId={v.id} size={64} />
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <Text style={styles.cardTitle}>
                      {v.name}{vLoc ? ` · ${vLoc.name}` : ''}
                    </Text>
                    <Text style={[styles.soundQuote, { color: v.color }]}>
                      {v.tag}{vLoc ? ` · ${vLoc.tag}` : ''}
                    </Text>
                    <Text style={styles.subText}>{v.sentence}</Text>
                    {vLoc ? <Text style={[styles.nativeHintSub, { textAlign: 'left' }]}>{vLoc.sentence}</Text> : null}
                  </View>
                  <IconVolume size={18} color={v.color} />
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'sight_words' && (
          <View style={{ gap: 10 }}>
            {KIDS_SIGHT_WORDS.map((sw) => {
              const swLoc = lessons?.sightWords[sw.word];
              return (
                <Pressable
                  key={sw.word}
                  style={[ui.card, styles.animalCard, { backgroundColor: sw.bg, borderColor: sw.color }]}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${sw.word}. ${sw.sentence}`);
                  }}
                >
                  <KidsThemedVisualSvg kind="body" itemId={sw.iconId} size={56} />
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <View style={[styles.rowBetween, { flexWrap: 'wrap' }]}>
                      <Text style={[styles.abcWord, { color: sw.color, flexShrink: 1 }]}>
                        {sw.word}{swLoc ? ` · ${swLoc.word}` : ''}
                      </Text>
                      <Text style={[styles.csSub, { flexShrink: 0 }]}>{swLoc ? swLoc.category : sw.category}</Text>
                    </View>
                    <Text style={styles.subText}>{sw.sentence}</Text>
                    {swLoc ? <Text style={[styles.nativeHintSub, { textAlign: 'left' }]}>{swLoc.sentence}</Text> : null}
                  </View>
                  <IconVolume size={18} color={sw.color} />
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'stories' && (
          <View style={{ gap: 14 }}>
            {KIDS_STORIES.map((st) => {
              const picked = storyAnswers[st.id];
              const stLoc = lessons?.stories[st.id];
              return (
                <View key={st.id} style={[ui.card, { borderColor: st.themeColor, gap: 10 }]}>
                  <KidsStoryBannerSvg storyId={st.id} />
                  <View style={styles.rowBetween}>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={styles.storyTitle}>{st.title}</Text>
                      {stLoc ? <Text style={[styles.nativeHintSub, { textAlign: 'left', color: st.themeColor }]}>{stLoc.title}</Text> : null}
                    </View>
                    <Pressable
                      style={[styles.hearPill, { backgroundColor: st.themeSoft, borderColor: st.themeColor }]}
                      onPress={() => {
                        tapHaptic('light');
                        speakText(`${st.title}. ${st.lines.join(' ')}`);
                      }}
                    >
                      <IconVolume size={14} color={st.themeColor} />
                      <Text style={[styles.hearPillTxt, { color: st.themeColor }]}>{loc.lessonUi.readAloud}</Text>
                    </Pressable>
                  </View>
                  <View style={styles.storyLinesBox}>
                    {st.lines.map((line, i) => (
                      <View key={i} style={{ gap: 2 }}>
                        <Text style={styles.storyLineText}>{line}</Text>
                        {stLoc?.lines[i] ? (
                          <Text style={[styles.nativeHintSub, { textAlign: 'left' }]}>{stLoc.lines[i]}</Text>
                        ) : null}
                      </View>
                    ))}
                  </View>
                  <Text style={styles.storyQuestion}>
                    {st.question}{stLoc ? `\n${stLoc.question}` : ''}
                  </Text>
                  <View style={styles.rowThree}>
                    {st.options.map((opt, optIdx) => {
                      const active = picked === opt;
                      const ok = active && opt === st.answer;
                      const bad = active && opt !== st.answer;
                      const optLoc = stLoc?.options[optIdx];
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
                          {optLoc ? <Text style={styles.nativeTinySub}>{optLoc}</Text> : null}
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
            {KIDS_EMOTIONS.map((item) => {
              const eLoc = lessons?.emotions[item.id];
              return (
                <Pressable
                  key={item.id}
                  style={[styles.csTile, { width: tile2OuterW, borderColor: item.color, backgroundColor: item.bg }]}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${item.name}. ${item.sentence}`);
                  }}
                >
                  <KidsThemedVisualSvg kind="feeling" itemId={item.id} size={58} />
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  {eLoc ? <Text style={[styles.nativeHintSub, { color: item.color }]}>{eLoc.name}</Text> : null}
                  <Text style={styles.csSub}>{eLoc ? eLoc.tag : item.tag}</Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'days_seasons' && (
          <View style={{ gap: 10 }}>
            {KIDS_DAYS_SEASONS.map((item) => {
              const dLoc = lessons?.daysSeasons[item.id];
              return (
                <Pressable
                  key={item.id}
                  style={[ui.card, styles.animalCard, { backgroundColor: item.bg, borderColor: item.color }]}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${item.name}. ${item.sentence}`);
                  }}
                >
                  <KidsThemedVisualSvg kind="season" itemId={item.id} size={58} />
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <View style={[styles.rowBetween, { flexWrap: 'wrap' }]}>
                      <Text style={[styles.cardTitle, { flexShrink: 1 }]}>
                        {item.name}{dLoc ? ` · ${dLoc.name}` : ''}
                      </Text>
                      <Text style={[styles.soundQuote, { color: item.color, flexShrink: 1 }]}>
                        {dLoc ? dLoc.tag : item.tag}
                      </Text>
                    </View>
                    <Text style={styles.subText}>{item.sentence}</Text>
                    {dLoc ? <Text style={[styles.nativeHintSub, { textAlign: 'left' }]}>{dLoc.sentence}</Text> : null}
                  </View>
                  <IconVolume size={18} color={item.color} />
                </Pressable>
              );
            })}
          </View>
        )}

        {step.id === 'jobs_helpers' && (
          <View style={{ gap: 10 }}>
            {KIDS_HELPERS.map((item) => {
              const hLoc = lessons?.helpers[item.id];
              return (
                <Pressable
                  key={item.id}
                  style={[ui.card, styles.animalCard, { backgroundColor: item.bg, borderColor: item.color }]}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${item.name}. ${item.sentence}`);
                  }}
                >
                  <KidsThemedVisualSvg kind="helper" itemId={item.id} size={62} />
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <View style={[styles.rowBetween, { flexWrap: 'wrap' }]}>
                      <Text style={[styles.cardTitle, { flexShrink: 1 }]}>
                        {item.name}{hLoc ? ` · ${hLoc.name}` : ''}
                      </Text>
                      <Text style={[styles.soundQuote, { color: item.color, flexShrink: 1 }]}>
                        {hLoc ? hLoc.tag : item.tag}
                      </Text>
                    </View>
                    <Text style={styles.subText}>{item.sentence}</Text>
                    {hLoc ? <Text style={[styles.nativeHintSub, { textAlign: 'left' }]}>{hLoc.sentence}</Text> : null}
                  </View>
                  <IconVolume size={18} color={item.color} />
                </Pressable>
              );
            })}
          </View>
        )}

        <View style={styles.lessonFooter}>
          <Pressable
            style={[ui.btnSecondary, { flex: 1, minHeight: 46, paddingHorizontal: 8 }]}
            onPress={() => openGame(step.gameId)}
          >
            <IconPlay size={13} color={COLORS.ink} />
            <Text style={[ui.btnSecondaryText, { flexShrink: 1, textAlign: 'center' }]}>{loc.lessonUi.playStepGame}</Text>
          </Pressable>
          <Pressable
            style={[ui.btnPrimary, { flex: 1, minHeight: 46, paddingHorizontal: 8 }]}
            onPress={() => completeAndAdvance(step.id)}
          >
            <IconCheck size={15} color="#FFFFFF" />
            <Text style={[ui.btnPrimaryText, { flexShrink: 1, textAlign: 'center' }]}>
              {isStepDone ? loc.lessonUi.nextStep : loc.lessonUi.finishNext}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  // ============================================================
  // MAIN KIDS TAB: 3 CLEAR ROOMS (LESSONS | PICTURE BOOK | GAMES)
  // ============================================================
  const completedStepsCount = KIDS_STEPS.filter((s) => doneSet.has(`K-${s.id}`)).length;
  const nextStep = KIDS_STEPS.find((s) => !doneSet.has(`K-${s.id}`)) ?? KIDS_STEPS[0];
  const progressPct = Math.round((completedStepsCount / KIDS_STEPS.length) * 100);
  const nextStepLoc = loc.steps[nextStep.id];

  const lessonWorlds = [
    { title: hubExt.world1Title, steps: KIDS_STEPS.slice(0, 5) },
    { title: hubExt.world2Title, steps: KIDS_STEPS.slice(5, 10) },
    { title: hubExt.world3Title, steps: KIDS_STEPS.slice(10, 15) },
  ];

  return withGlow(
    <View style={styles.scrollFlex}>
      {/* Sticky 3-Room Switcher eliminating mixed carousels & clutter */}
      <View style={styles.kidsSegWrap}>
        <View style={styles.kidsSegBar}>
          <Pressable
            onPress={() => {
              tapHaptic('light');
              setHubSection('lessons');
            }}
            style={[styles.kidsSegBtn, hubSection === 'lessons' && styles.kidsSegBtnActive]}
          >
            <IconRoute size={15} color={hubSection === 'lessons' ? COLORS.foundations : COLORS.inkSecondary} />
            <Text
              style={[styles.kidsSegTxt, hubSection === 'lessons' && styles.kidsSegTxtActive, nativeTextStyle]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.78}
            >
              {hubExt.tabLessons}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              tapHaptic('light');
              setHubSection('pictures');
            }}
            style={[styles.kidsSegBtn, hubSection === 'pictures' && styles.kidsSegBtnActive]}
          >
            <IconBook size={15} color={hubSection === 'pictures' ? COLORS.town : COLORS.inkSecondary} />
            <Text
              style={[styles.kidsSegTxt, hubSection === 'pictures' && { color: COLORS.town }, nativeTextStyle]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.78}
            >
              {hubExt.tabPictures}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              tapHaptic('light');
              setHubSection('games');
            }}
            style={[styles.kidsSegBtn, hubSection === 'games' && styles.kidsSegBtnActive]}
          >
            <IconPuzzle size={15} color={hubSection === 'games' ? '#7C3AED' : COLORS.inkSecondary} />
            <Text
              style={[styles.kidsSegTxt, hubSection === 'games' && { color: '#7C3AED' }, nativeTextStyle]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.78}
            >
              {hubExt.tabGames}
            </Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.scrollFlex}
        contentContainerStyle={styles.kidsHubScroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ROOM 1: 15-STEP GUIDED LESSONS */}
        {hubSection === 'lessons' ? (
          <View style={{ gap: 18 }}>
            <View style={[ui.card, { borderColor: nextStep.color, backgroundColor: nextStep.soft, gap: 12 }]}>
              <View style={styles.rowBetween}>
                <Text style={[ui.kicker, { color: nextStep.color }]}>
                  {loc.hub.stepWord} {nextStep.num} {loc.hub.ofWord} {KIDS_STEPS.length}
                </Text>
                <View style={styles.starPill}>
                  <Text style={[styles.countLabel, { color: nextStep.color }]}>
                    {completedStepsCount} / {KIDS_STEPS.length} {loc.hub.starsWord}
                  </Text>
                </View>
              </View>
              <View style={styles.spotlightRow}>
                <KidsStepBannerSvg lessonId={nextStep.id} size={60} />
                <View style={{ flex: 1, minWidth: 0, gap: 3 }}>
                  <Text style={styles.heroTitle}>{nextStepLoc.title}</Text>
                  <Text style={styles.subText}>{nextStepLoc.shortDesc}</Text>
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
                <Text style={ui.btnPrimaryText}>{loc.hub.startPrefix} {nextStepLoc.title}</Text>
              </Pressable>
            </View>

            {lessonWorlds.map((world) => (
              <View key={world.title} style={{ gap: 10 }}>
                <Text style={[styles.sectionLabel, nativeTextStyle]}>{world.title}</Text>
                {world.steps.map((step) => {
                  const isDone = doneSet.has(`K-${step.id}`);
                  const isNext = step.id === nextStep.id && !isDone;
                  const stepLoc = loc.steps[step.id];
                  return (
                    <Pressable
                      key={step.id}
                      onPress={() => openLesson(step.id)}
                      style={[
                        styles.kidWorldStepCard,
                        isNext && { borderColor: step.color, backgroundColor: step.soft },
                      ]}
                    >
                      <View
                        style={[
                          styles.stepNumBadge,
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
                      <KidsStepBannerSvg lessonId={step.id} size={48} />
                      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                        <Text style={styles.cardTitle}>{stepLoc.title}</Text>
                        <Text style={styles.subText} numberOfLines={2}>{stepLoc.shortDesc}</Text>
                      </View>
                      <IconChevronRight size={17} color={COLORS.inkMuted} />
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>
        ) : null}

        {/* ROOM 2: ILLUSTRATED PICTURE BOOK (SEARCH + 2-COL GRID) */}
        {hubSection === 'pictures' ? (
          <KidsDictHubSectionShowcase
            layout="grid"
            onOpenSection={(sectionId) =>
              onChangeView({ mode: 'dictSection', sectionId })
            }
            onOpenChapter={(opts) =>
              onChangeView({
                mode: 'dictChapter',
                code: opts.code,
                fromSectionId: opts.fromSectionId,
                initialPage: opts.initialPage,
                initialItemId: opts.initialItemId,
              })
            }
          />
        ) : null}

        {/* ROOM 3: CATEGORIZED 19-GAME ARCADE */}
        {hubSection === 'games' ? (
          <View style={{ gap: 20 }}>
            {ARCADE_GROUPS.map((grp) => (
              <View key={grp.titleKey} style={{ gap: 10 }}>
                <Text style={[styles.sectionLabel, nativeTextStyle]}>{hubExt[grp.titleKey]}</Text>
                <View style={styles.grid2Col}>
                  {grp.ids.map((gid) => {
                    const g = KIDS_GAME_BY_ID.get(gid);
                    if (!g) return null;
                    const gLoc = loc.games[g.id];
                    return (
                      <Pressable
                        key={g.id}
                        onPress={() => openGame(g.id)}
                        style={[
                          styles.arcadeGridCard,
                          { width: tile2OuterW, backgroundColor: g.soft, borderColor: g.color },
                        ]}
                      >
                        <View style={styles.arcadeArtWrap}>{renderKidsGameThumb(g.id)}</View>
                        <Text style={styles.arcadeCardTitle} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85}>
                          {gLoc.title}
                        </Text>
                        <Text style={styles.gameHubSub} numberOfLines={2}>{gLoc.shortDesc}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.canvas },
  scrollFlex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 36, gap: 20 },
  kidsHubScroll: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 36, gap: 18 },
  kidsSegWrap: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 8 },
  kidsSegBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 4,
    gap: 4,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  kidsSegBtn: {
    flex: 1,
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: RADIUS.md,
    paddingHorizontal: 8,
  },
  kidsSegBtnActive: {
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  kidsSegTxt: { fontFamily: FONTS.sansBold, fontSize: 13, color: COLORS.inkSecondary },
  kidsSegTxtActive: { color: COLORS.foundations },
  starPill: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(255,255,255,0.75)',
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  rowThree: { flexDirection: 'row', gap: 8 },
  spotlightRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  countLabel: { fontFamily: FONTS.sansExtra, fontSize: 12.5 },
  heroTitle: { fontFamily: FONTS.display, fontSize: 21, lineHeight: 28, color: COLORS.inkHeading },
  subText: { fontFamily: FONTS.sans, fontSize: 13, color: COLORS.inkSecondary, lineHeight: 19 },
  track: { height: 7, borderRadius: RADIUS.pill, backgroundColor: 'rgba(23,23,20,0.1)', overflow: 'hidden' },
  trackFill: { height: '100%', borderRadius: RADIUS.pill },
  sectionLabel: { fontFamily: FONTS.sansBold, fontSize: 11.5, letterSpacing: 0.7, color: COLORS.inkTertiary },
  kidWorldStepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    padding: 13,
  },
  stepNumBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.canvas,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  arcadeGridCard: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 12,
    gap: 7,
    alignItems: 'center',
  },
  arcadeArtWrap: {
    width: '100%',
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arcadeCardTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: COLORS.inkHeading,
    textAlign: 'center',
  },
  gameHubCard: {
    width: 158,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 12,
    gap: 5,
    alignItems: 'flex-start',
  },
  gameHubTitle: { fontSize: 14.5, lineHeight: 21, fontWeight: '800', color: COLORS.ink },
  gameHubSub: { fontSize: 11.5, color: COLORS.inkSecondary, lineHeight: 17 },
  pathRail: { gap: 0 },
  railRowWrap: { flexDirection: 'row', alignItems: 'stretch', gap: 10 },
  railCol: { width: 36, alignItems: 'center' },
  railConnectorTop: { height: 18, width: 2.5, backgroundColor: COLORS.borderSubtle, marginBottom: 2 },
  pathNode: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pathNodeNum: { fontSize: 11.5, fontWeight: '800', color: COLORS.inkSecondary },
  railConnector: { flex: 1, width: 2.5, backgroundColor: COLORS.borderSubtle, marginVertical: 2 },
  stepCard: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    padding: 14,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 15.5, fontWeight: '800', color: COLORS.ink, lineHeight: 22 },
  abcBigBox: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.lg,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  abcBigLetter: { fontSize: 28, fontWeight: '800' },
  abcWord: { fontSize: 22, fontWeight: '800', color: COLORS.ink },
  sentenceBox: {
    backgroundColor: 'rgba(255,255,255,0.75)',
    padding: 10,
    borderRadius: RADIUS.md,
  },
  sentenceTxt: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.ink,
    lineHeight: 20,
  },
  abcGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  abcTile: {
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 10,
    gap: 8,
  },
  phonicsWordTxt: { fontSize: 14, fontWeight: '800', color: COLORS.ink },
  phonicsClueTxt: { fontSize: 10.5, color: COLORS.inkSecondary },
  numCard: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  numBigCircle: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  numBigDigit: { fontSize: 21, fontWeight: '800', color: '#FFFFFF' },
  grid2Col: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  csTile: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 14,
    alignItems: 'center',
    gap: 6,
  },
  csSub: { fontSize: 11.5, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center' },
  animalCard: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  soundQuote: { fontSize: 14.5, fontWeight: '800' },
  oppRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  oppCol: { flex: 1, alignItems: 'center', gap: 4 },
  oppWord: { fontSize: 16, fontWeight: '800' },
  vsText: { fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, paddingHorizontal: 6 },
  storyTitle: { flexShrink: 1, fontSize: 17, fontWeight: '800', color: COLORS.ink },
  storyLinesBox: { gap: 4, backgroundColor: COLORS.canvas, padding: 12, borderRadius: RADIUS.md },
  storyLineText: { fontSize: 14.5, lineHeight: 21, color: COLORS.ink },
  storyQuestion: { fontSize: 14, fontWeight: '800', color: COLORS.ink },
  storyChoiceBtn: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.canvas,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  storyChoiceTxt: { fontSize: 13, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  nativeHintSub: { fontSize: 12, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 18 },
  nativeTinySub: { fontSize: 10.5, fontWeight: '500', color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 15 },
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
    minHeight: 96,
    paddingVertical: 8,
    paddingHorizontal: 4,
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
