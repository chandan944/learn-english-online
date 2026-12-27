import React, { useState } from 'react';
import { FlatList, Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { AmbientMintGlow } from '../components/BotanicalVisuals';
import {
  Unit06SceneBanner,
  Unit07SceneBanner,
  Unit08SceneBanner,
  Unit10SceneBanner,
  Unit11SceneBanner,
} from '../components/Chapter2Visuals';
import {
  Unit12SceneBanner,
  Unit13SceneBanner,
  Unit14SceneBanner,
  Unit16SceneBanner,
  Unit17SceneBanner,
  Unit18SceneBanner,
  Unit19SceneBanner,
} from '../components/Chapter3Visuals';
import {
  Unit28SceneBanner,
  Unit29SceneBanner,
  Unit31SceneBanner,
  Unit32SceneBanner,
  Unit33SceneBanner,
  Unit34SceneBanner,
  Unit35SceneBanner,
} from '../components/Chapter5Banners';
import {
  Unit36SceneBanner,
  Unit37SceneBanner,
  Unit38SceneBanner,
  Unit39SceneBanner,
  Unit40SceneBanner,
  Unit41SceneBanner,
  Unit42SceneBanner,
} from '../components/Chapter6Visuals';
import {
  Unit43SceneBanner,
  Unit44SceneBanner,
  Unit45SceneBanner,
  Unit46SceneBanner,
  Unit47SceneBanner,
  Unit48SceneBanner,
} from '../components/Chapter7Visuals';
import { IconCheck, IconChevronRight, IconMessage } from '../components/Icons';
import {
  Unit20SceneBanner,
  Unit21SceneBanner,
  Unit22SceneBanner,
  Unit23SceneBanner,
  Unit24SceneBanner,
  Unit25SceneBanner,
  Unit26SceneBanner,
} from '../components/TownVisuals';
import {
  Unit03SceneBanner,
  Unit04SceneBanner,
  Unit05SceneBanner,
} from '../components/UnitSceneBanners';
import {
  ConditionalMeterSvg,
  InversionFlipSvg,
  PassiveShiftSvg,
} from '../components/AdvancedVisuals';
import {
  C1HedgeScaleSvg,
  DeductionSpotlightSvg,
  MixedBridgeSvg,
  ReportedMirrorSvg,
  SeparableSlotSvg,
  TenseClashSvg,
} from '../components/Level34GameVisuals';
import { tapHaptic } from '../core/adapters';
import {
  L3Game01Conversation,
  L3Game02TensesStory,
  L3Game03PhrasalsVoice,
  L3Game04DeductionModals,
  L3Game05ReportedWishes,
} from './games/level34/Level3Games';
import {
  L4Game01InversionClefts,
  L4Game02MixedRegrets,
  L4Game03HedgeDiplomacy,
  L4Game04ParticiplesSubjunctive,
  L4Game05CritiqueIdioms,
} from './games/level34/Level4Games';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';
import { Unit01Game } from './games/Unit01Game';
import { Unit02Countries } from './games/Unit02Countries';
import { Unit03Ages } from './games/Unit03Ages';
import { Unit04FamilyPets } from './games/Unit04FamilyPets';
import { Unit05Possessives } from './games/Unit05Possessives';
import { Unit06Apostrophes } from './games/Unit06Apostrophes';
import { Unit07EverydayThings } from './games/Unit07EverydayThings';
import { Unit08TheseThose } from './games/Unit08TheseThose';
import { Unit09Jobs } from './games/Unit09Jobs';
import { Unit10Workplaces } from './games/Unit10Workplaces';
import { Unit11TellingTime } from './games/Unit11TellingTime';
import { Unit12Routines } from './games/Unit12Routines';
import { Unit13PresentSimple } from './games/Unit13PresentSimple';
import { Unit14Week } from './games/Unit14Week';
import { Unit15NegativesToBe } from './games/Unit15NegativesToBe';
import { Unit16MoreNegatives } from './games/Unit16MoreNegatives';
import { Unit17SimpleQuestions } from './games/Unit17SimpleQuestions';
import { Unit18ShortAnswers } from './games/Unit18ShortAnswers';
import { Unit19OpenQuestions } from './games/Unit19OpenQuestions';
import { Unit20Town } from './games/Unit20Town';
import { Unit21ThereIsAre } from './games/Unit21ThereIsAre';
import { Unit22Articles } from './games/Unit22Articles';
import { Unit23Directions } from './games/Unit23Directions';
import { Unit24AndBut } from './games/Unit24AndBut';
import { Unit25Adjectives } from './games/Unit25Adjectives';
import { Unit26Because } from './games/Unit26Because';
import { Unit27House } from './games/Unit27House';
import { Unit28Have } from './games/Unit28Have';
import { Unit29HaveQuestions } from './games/Unit29HaveQuestions';
import { Unit30FoodDrink } from './games/Unit30FoodDrink';
import { Unit31Counting } from './games/Unit31Counting';
import { Unit32Measuring } from './games/Unit32Measuring';
import { Unit33Clothes } from './games/Unit33Clothes';
import { Unit34Shops } from './games/Unit34Shops';
import { Unit35DescribingThings } from './games/Unit35DescribingThings';
import { Unit36Sports } from './games/Unit36Sports';
import { Unit37GoPlay } from './games/Unit37GoPlay';
import { Unit38Hobbies } from './games/Unit38Hobbies';
import { Unit39FreeTime } from './games/Unit39FreeTime';
import { Unit40LikesDislikes } from './games/Unit40LikesDislikes';
import { Unit41Music } from './games/Unit41Music';
import { Unit42Favorite } from './games/Unit42Favorite';
import { Unit43Abilities } from './games/Unit43Abilities';
import { Unit44CanCant } from './games/Unit44CanCant';
import { Unit45Adverbs } from './games/Unit45Adverbs';
import { Unit46SkillLevel } from './games/Unit46SkillLevel';
import { Unit47Wishes } from './games/Unit47Wishes';
import { Unit48Studying } from './games/Unit48Studying';
import {
  ArcadeBannerSvg,
  ArcadeMemoryMatch,
  ArcadeSentenceBuilder,
  ArcadeSpellScratch,
  ArcadeTrueFalseBlitz,
} from './games/InteractiveArcadeGames';
import {
  InteractiveBalloonPop,
  InteractiveClockLab,
  InteractiveLineConnect,
  InteractivePictureHunt,
  InteractiveSortBins,
  PlayLabBannerSvg,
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
import { CafeBannerSvg, CafeSimulation } from './games/CafeSimulation';
import { GrammarLevelRunner } from './games/GrammarLevelRunner';
import { resolveGrammarNextCode, resolveGrammarUnit } from '../data/path120';
import { formatGrammarUnitTitle, getLocalizedPath120Unit } from '../i18n/curriculum/resolvePath120';
import { UnitBridgeCard } from '../components/UnitBridgeCard';
import { resolveArcadeLocale, type ArcadeCode } from '../i18n/curriculum/arcade.localized';
import { getLocalizedUnitOverlay } from '../i18n/curriculum/resolveLevel1';
import { getUiBundle, useI18n } from '../i18n/I18nContext';
import type { SourceLanguage } from '../i18n/types';

const ARCADE_GAMES: {
  code: string;
  kind:
    | 'balloon'
    | 'connect'
    | 'hunt'
    | 'sort'
    | 'clock'
    | 'memory'
    | 'scramble'
    | 'sentence'
    | 'blitz'
    | ToyBannerKind;
  source: 'lab' | 'arcade' | 'toy';
  title: string;
  sub: string;
}[] = [
  { code: 'ARCADE-ODD', kind: 'odd', source: 'toy', title: 'Odd One Out', sub: '1-tap fun: spot the card that looks different' },
  { code: 'ARCADE-PEEK', kind: 'peekaboo', source: 'toy', title: 'Peekaboo Box', sub: 'Listen to a clue and open the surprise box' },
  { code: 'ARCADE-PAINT', kind: 'paint', source: 'toy', title: 'Color Splash', sub: 'Tap bright paint pots to color fun pictures' },
  { code: 'ARCADE-MONSTER', kind: 'monster', source: 'toy', title: 'Feed Monster', sub: 'Feed the hungry monster yummy counted food' },
  { code: 'ARCADE-ROCKET', kind: 'rocket', source: 'toy', title: 'Build & Blastoff', sub: 'Build a cosmic rocket and launch it to space' },
  { code: 'ARCADE-GARDEN', kind: 'garden', source: 'toy', title: 'Magic Garden', sub: 'Water seeds with matching colors to bloom' },
  { code: 'ARCADE-XYLO', kind: 'music', source: 'toy', title: 'Music Xylophone', sub: 'Play rainbow bars and English melodies' },
  { code: 'ARCADE-BALLOON', kind: 'balloon', source: 'lab', title: 'Balloon Pop', sub: 'Tap big balloons matching the word' },
  { code: 'ARCADE-HUNT', kind: 'hunt', source: 'lab', title: 'Picture Hunt', sub: 'Find hidden objects inside illustrated scenes' },
  { code: 'ARCADE-CONNECT', kind: 'connect', source: 'lab', title: 'Line Connect', sub: 'Draw matching lines from pictures to words' },
  { code: 'ARCADE-SORT', kind: 'sort', source: 'lab', title: 'Basket Sorter', sub: 'Sort cards into Food, Animals & Objects' },
  { code: 'ARCADE-CLOCK', kind: 'clock', source: 'lab', title: 'Clock Spin Lab', sub: 'Spin real SVG clock hands to set the time' },
  { code: 'ARCADE-MEMORY', kind: 'memory', source: 'arcade', title: 'Memory Flip', sub: 'Match 6 picture-word pairs by memory' },
  { code: 'ARCADE-SCRAMBLE', kind: 'scramble', source: 'arcade', title: 'Word Scramble', sub: 'Tap jumbled letters to spell words' },
  { code: 'ARCADE-SENTENCE', kind: 'sentence', source: 'arcade', title: 'Sentence Builder', sub: 'Arrange word tiles in order' },
  { code: 'ARCADE-BLITZ', kind: 'blitz', source: 'arcade', title: 'True or False', sub: 'Rapid visual check with streak combos' },
];

const UNIT_01_ART = require('../../assets/illustrations/unit01-intro.jpg');
const UNIT_02_ART = require('../../assets/illustrations/unit02-world.jpg');
const CH2_ART = require('../../assets/illustrations/ch2-routines.jpg');
const CH3_ART = require('../../assets/illustrations/ch3-questions.jpg');
const CH5_ART = require('../../assets/illustrations/ch5-home-food.jpg');

const HUB_ITEMS = [
  { code: '01', ch: 'CH 01', title: 'Introducing yourself', sub: 'A–Z pad, morph, jigsaw blocks, audio, flow & dialogue', meta: '6 games' },
  { code: '02', ch: 'CH 01', title: 'Countries & Nationalities', sub: 'World map, 12 SVG flags, patterns & 6-round quiz', meta: '4 games' },
  { code: '03', ch: 'CH 01', title: 'Ages & Origins', sub: 'Cake builder, numbers 1–100, 7 stress pairs & flags', meta: '4 games' },
  { code: '04', ch: 'CH 01', title: 'Family & Pets', sub: '14-member SVG tree, 8 pets & clue quiz', meta: '3 games' },
  { code: '05', ch: 'CH 01', title: 'Things you have', sub: 'All 7 possessives, this/that room & 5-item drill', meta: '3 games' },
  { code: '06', ch: 'CH 01', title: 'Using apostrophes', sub: "Singular & plural 's rules, rewrites & scramble", meta: '3 games' },
  { code: '07', ch: 'CH 01', title: 'Everyday things', sub: '16 bespoke SVG objects, US/UK tags & match quiz', meta: '2 games' },
  { code: '08', ch: 'CH 01', title: 'Talking about your things', sub: 'This/that/these/those matrix, plurals & flowchart', meta: '4 games' },
  { code: '09', ch: 'CH 02', title: 'Jobs', sub: '12 jobs deck, irregular plurals & clue quiz', meta: '3 games' },
  { code: '10', ch: 'CH 02', title: 'Talking about your job', sub: 'a/an rule, inside/outside sort & work with builder', meta: '3 games' },
  { code: '11', ch: 'CH 02', title: 'Telling the time', sub: 'Live rotating SVG clock, day/night & clock quiz', meta: '3 games' },
  { code: '12', ch: 'CH 02', title: 'Daily routines', sub: '7 sky gradients, 16 routine actions & timeline order', meta: '3 games' },
  { code: '13', ch: 'CH 02', title: 'Describing your day', sub: '-s/-es pronunciation, fix drill & routine flowchart', meta: '3 games' },
  { code: '14', ch: 'CH 02', title: 'Describing your week', sub: '7-day calendar strip, frequency ticks & check', meta: '3 games' },
  { code: '15', ch: 'CH 03', title: 'Negatives with "to be"', sub: 'Dual short forms, error fix & not rule', meta: '2 games' },
  { code: '16', ch: 'CH 03', title: 'More negatives', sub: "don't / doesn't gap-fill & world workers reading", meta: '3 games' },
  { code: '17', ch: 'CH 03', title: 'Simple questions', sub: 'Swap diagram, rising intonation wave & Do/Does', meta: '2 games' },
  { code: '18', ch: 'CH 03', title: 'Answering questions', sub: '5-round short reply echo match', meta: '1 game' },
  { code: '19', ch: 'CH 03', title: 'Asking questions', sub: '7 Wh- words deck & 6-pair reply matcher', meta: '2 games' },
  { code: '20', ch: 'CH 04', title: 'Around town', sub: '16 bespoke SVG town places & match quiz', meta: '2 games' },
  { code: '21', ch: 'CH 04', title: 'Talking about your town', sub: 'Building counter, gaps & Littleton email reading', meta: '3 games' },
  { code: '22', ch: 'CH 04', title: 'Using "a" and "the"', sub: 'General vs specific, some/any & short replies', meta: '3 games' },
  { code: '23', ch: 'CH 04', title: 'Orders and directions', sub: 'Live GPS street map, positions & negative imperatives', meta: '3 games' },
  { code: '24', ch: 'CH 04', title: 'Joining sentences', sub: 'and/but conjunctions & Oxford comma list check', meta: '2 games' },
  { code: '25', ch: 'CH 04', title: 'Describing places', sub: 'Adjective opposites, 8 scenery SVGs & quantities', meta: '3 games' },
  { code: '26', ch: 'CH 04', title: 'Giving reasons', sub: '5-round cause-and-effect "because" matcher', meta: '1 game' },
  { code: '27', ch: 'CH 05', title: 'Around the house', sub: 'Interactive cutaway house, 12 room items & quiz', meta: '2 games' },
  { code: '28', ch: 'CH 05', title: 'The things I have', sub: 'have/has blocks, UK "have got" & rental ads reading', meta: '3 games' },
  { code: '29', ch: 'CH 05', title: 'What do you have?', sub: '12 kitchen object SVGs, Do/Does & Have got replies', meta: '3 games' },
  { code: '30', ch: 'CH 05', title: 'Food and drink', sub: '25 food SVGs, interactive meal tray & visual match', meta: '3 games' },
  { code: '31', ch: 'CH 05', title: 'Counting', sub: 'Count/uncount visualizer, 8 containers & How much/many', meta: '3 games' },
  { code: '32', ch: 'CH 05', title: 'Measuring', sub: 'Egg counter, live flour kitchen scale & recipe fix', meta: '3 games' },
  { code: '33', ch: 'CH 05', title: 'Clothes', sub: '20 live-tintable outfit SVGs, sizes XS-XL & color quiz', meta: '3 games' },
  { code: '34', ch: 'CH 05', title: 'At the shops', sub: 'Shopping verbs, live fit visualizer & group chat reading', meta: '3 games' },
  { code: '35', ch: 'CH 05', title: 'Describing things', sub: 'Opinion+fact tile snap, 8 material SVGs & word order', meta: '3 games' },
  { code: '36', ch: 'CH 06', title: 'Sports', sub: '20 Sport pictograms, 8 venues & 5-round visual match', meta: '2 games' },
  { code: '37', ch: 'CH 06', title: 'Talking about sports', sub: 'go vs play sorter, -ing spelling & Littleton news', meta: '3 games' },
  { code: '38', ch: 'CH 06', title: 'Hobbies and pastimes', sub: '16 pastime SVGs & 4-round visual matcher', meta: '2 games' },
  { code: '39', ch: 'CH 06', title: 'Free time', sub: '100%-0% frequency gauge, word order & profiles', meta: '3 games' },
  { code: '40', ch: 'CH 06', title: 'Likes and dislikes', sub: 'Love-to-hate scale, food SVGs & agreement rules', meta: '2 games' },
  { code: '41', ch: 'CH 06', title: 'Music', sub: '10 musical instrument SVGs, genres & sound quiz', meta: '2 games' },
  { code: '42', ch: 'CH 06', title: 'Expressing preference', sub: '#1 favorite podium, cafe review & rewrite drill', meta: '2 games' },
  { code: '43', ch: 'CH 07', title: 'Abilities', sub: '16 action pictograms & 4-round ability match', meta: '2 games' },
  { code: '44', ch: 'CH 07', title: "What you can and can't do", sub: 'can / cannot lab & illustrated question checks', meta: '2 games' },
  { code: '45', ch: 'CH 07', title: 'Describing actions', sub: 'Adjective->adverb rules & good at + -ing quiz', meta: '2 games' },
  { code: '46', ch: 'CH 07', title: 'Describing ability', sub: '5-tier skill equalizer bar & modifier rules', meta: '2 games' },
  { code: '47', ch: 'CH 07', title: 'Wishes and desires', sub: "I'd like to builder & would / want drills", meta: '2 games' },
  { code: '48', ch: 'CH 07', title: 'Studying', sub: '12 school subject SVGs & Level 1 graduation', meta: '2 games' },
  { code: 'L3-01', ch: 'L3 B1', title: 'B1 Conversation & Question Tags', sub: 'Polarity tags, polite requests & future conditionals', meta: '3 games' },
  { code: 'L3-02', ch: 'L3 B1', title: 'B1 Interrupted Tenses & Past Perfect', sub: 'Clash timeline, was + -ing vs had + V3 builder', meta: '3 games' },
  { code: 'L3-03', ch: 'L3 B1', title: 'B1 Separable Phrasals & Passive', sub: 'Pronoun-split tracks & object fronting quiz', meta: '3 games' },
  { code: 'L3-04', ch: 'L3 B1', title: 'B1 Detective Modal Deductions', sub: 'Clue spotlight for must / might / can\'t be', meta: '3 games' },
  { code: 'L3-05', ch: 'L3 B1', title: 'B1 Reported Speech & Wishes', sub: 'Tense backshift mirror, reported questions & wish', meta: '3 games' },
  { code: 'L4-01', ch: 'L4 C1', title: 'C1 Inversion & Cleft Focus', sub: 'Seldom have I, Not only did & What-cleft spotlight', meta: '3 games' },
  { code: 'L4-02', ch: 'L4 C1', title: 'C1 Mixed Conditionals & Causatives', sub: 'Past cause to present bridge & Future Perfect', meta: '3 games' },
  { code: 'L4-03', ch: 'L4 C1', title: 'C1 Diplomatic Hedging & Stance', sub: 'Executive register slider & boardroom softening', meta: '3 games' },
  { code: 'L4-04', ch: 'L4 C1', title: 'C1 Participles & Formal Subjunctive', sub: 'Having + V3 clauses & bare mandative verbs', meta: '3 games' },
  { code: 'L4-05', ch: 'L4 C1', title: 'C1 Media Reporting & Idiom Mastery', sub: 'Impersonal press passives & idiom boss finale', meta: '3 games' },
];

const renderCover = (code: string, h = 128) => {
  switch (code) {
    case '01': return <Image source={UNIT_01_ART} style={{ width: '100%', height: h }} resizeMode="cover" />;
    case '02': return <Image source={UNIT_02_ART} style={{ width: '100%', height: h }} resizeMode="cover" />;
    case '03': return <Unit03SceneBanner height={h} />;
    case '04': return <Unit04SceneBanner height={h} />;
    case '05': return <Unit05SceneBanner height={h} />;
    case '06': return <Unit06SceneBanner height={h} />;
    case '07': return <Unit07SceneBanner height={h} />;
    case '08': return <Unit08SceneBanner height={h} />;
    case '09': return <Image source={CH2_ART} style={{ width: '100%', height: h }} resizeMode="cover" />;
    case '10': return <Unit10SceneBanner height={h} />;
    case '11': return <Unit11SceneBanner height={h} />;
    case '12': return <Unit12SceneBanner height={h} />;
    case '13': return <Unit13SceneBanner height={h} />;
    case '14': return <Unit14SceneBanner height={h} />;
    case '15': return <Image source={CH3_ART} style={{ width: '100%', height: h }} resizeMode="cover" />;
    case '16': return <Unit16SceneBanner height={h} />;
    case '17': return <Unit17SceneBanner height={h} />;
    case '18': return <Unit18SceneBanner height={h} />;
    case '19': return <Unit19SceneBanner height={h} />;
    case '20': return <Unit20SceneBanner height={h} />;
    case '21': return <Unit21SceneBanner height={h} />;
    case '22': return <Unit22SceneBanner height={h} />;
    case '23': return <Unit23SceneBanner height={h} />;
    case '24': return <Unit24SceneBanner height={h} />;
    case '25': return <Unit25SceneBanner height={h} />;
    case '26': return <Unit26SceneBanner height={h} />;
    case '27': return <Image source={CH5_ART} style={{ width: '100%', height: h }} resizeMode="cover" />;
    case '28': return <Unit28SceneBanner height={h} />;
    case '29': return <Unit29SceneBanner height={h} />;
    case '30': return <Image source={CH5_ART} style={{ width: '100%', height: h }} resizeMode="cover" />;
    case '31': return <Unit31SceneBanner height={h} />;
    case '32': return <Unit32SceneBanner height={h} />;
    case '33': return <Unit33SceneBanner height={h} />;
    case '34': return <Unit34SceneBanner height={h} />;
    case '35': return <Unit35SceneBanner height={h} />;
    case '36': return <Unit36SceneBanner height={h} />;
    case '37': return <Unit37SceneBanner height={h} />;
    case '38': return <Unit38SceneBanner height={h} />;
    case '39': return <Unit39SceneBanner height={h} />;
    case '40': return <Unit40SceneBanner height={h} />;
    case '41': return <Unit41SceneBanner height={h} />;
    case '42': return <Unit42SceneBanner height={h} />;
    case '43': return <Unit43SceneBanner height={h} />;
    case '44': return <Unit44SceneBanner height={h} />;
    case '45': return <Unit45SceneBanner height={h} />;
    case '46': return <Unit46SceneBanner height={h} />;
    case '47': return <Unit47SceneBanner height={h} />;
    case '48': return <Unit48SceneBanner height={h} />;
    case 'L3-01': return <View style={{ padding: 6 }}><ConditionalMeterSvg tier={1} /></View>;
    case 'L3-02': return <View style={{ padding: 6 }}><TenseClashSvg mode="interrupted" /></View>;
    case 'L3-03': return <View style={{ padding: 6 }}><SeparableSlotSvg split /></View>;
    case 'L3-04': return <View style={{ padding: 6 }}><DeductionSpotlightSvg clue="lights" /></View>;
    case 'L3-05': return <View style={{ padding: 6 }}><ReportedMirrorSvg reported /></View>;
    case 'L4-01': return <View style={{ padding: 6 }}><InversionFlipSvg inverted /></View>;
    case 'L4-02': return <View style={{ padding: 6 }}><MixedBridgeSvg mixed /></View>;
    case 'L4-03': return <View style={{ padding: 6 }}><C1HedgeScaleSvg hedged /></View>;
    case 'L4-04': return <View style={{ padding: 6 }}><PassiveShiftSvg passive /></View>;
    case 'L4-05': return <View style={{ padding: 6 }}><ReportedMirrorSvg reported /></View>;
    default: return <Unit48SceneBanner height={h} />;
  }
};

export function getGameTitle(
  code: string,
  lang: SourceLanguage = 'en',
  showNativeHints = true,
): string {
  const uiTxt = getUiBundle(lang);
  const arcadeLoc = resolveArcadeLocale(lang);
  if (code === 'SIM-CAFE') return uiTxt.interactiveSimTitle;
  const grammarUnit = resolveGrammarUnit(code);
  if (grammarUnit) return formatGrammarUnitTitle(grammarUnit, lang, showNativeHints);
  const arcade = ARCADE_GAMES.find((a) => a.code === code);
  if (arcade) return arcadeLoc.cards[arcade.code as ArcadeCode]?.title ?? arcade.title;
  const item = HUB_ITEMS.find((x) => x.code === code);
  if (!item) return `${uiTxt.gameWordFallbackPrefix} ${code}`;
  const ov = getLocalizedUnitOverlay(item.code, lang, showNativeHints);
  return `${item.code} ${ov ? ov.title : item.title}`;
}

interface GameHubScreenProps {
  activeCode: string | null;
  completedCodes: string[];
  onSelectCode: (code: string | null) => void;
  onMarkComplete: (code: string) => void;
  onPracticeInChat: (phrase?: string) => void;
  onExitToPath?: () => void;
}

export const GameHubScreen: React.FC<GameHubScreenProps> = ({
  activeCode,
  completedCodes,
  onSelectCode,
  onMarkComplete,
  onPracticeInChat,
  onExitToPath,
}) => {
  const { width: winW } = useWindowDimensions();
  const arcadeCardW = Math.floor((winW - 40 - 12) / 2);
  const { t, sourceLang, showNativeHints } = useI18n();
  const arcadeLoc = resolveArcadeLocale(sourceLang);
  const [doneCode, setDoneCode] = useState<string | null>(null);
  const [chFilter, setChFilter] = useState<'ALL' | 'INTERACTIVE' | 'BEGINNER' | 'L3 B1' | 'L4 C1'>('INTERACTIVE');
  const doneSet = new Set(completedCodes);
  const active = activeCode;
  const completedView = active ? doneCode : null;

  const visibleItems =
    chFilter === 'INTERACTIVE'
      ? []
      : chFilter === 'ALL'
      ? HUB_ITEMS
      : chFilter === 'BEGINNER'
      ? HUB_ITEMS.filter((i) => i.ch.startsWith('CH'))
      : HUB_ITEMS.filter((i) => i.ch === chFilter);

  const finish = (code: string) => {
    tapHaptic('success');
    onMarkComplete(code);
    setDoneCode(code);
  };

  if (completedView) {
    const idx = HUB_ITEMS.findIndex((x) => x.code === completedView);
    const next = idx >= 0 ? HUB_ITEMS[idx + 1] : undefined;
    const nextOv = next ? getLocalizedUnitOverlay(next.code, sourceLang, showNativeHints) : null;
    return (
      <View style={styles.screen}>
        <AmbientMintGlow height={175} />
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll}>
        <View style={styles.doneCard}>
          <View style={styles.doneCircle}>
            <IconCheck size={26} color="#FFFFFF" strokeWidth={2.6} />
          </View>
          <Text style={ui.kicker}>{t('unitWellDone')}</Text>
          <Text style={styles.doneTitle}>
            {t('unitLessonFinishedPrefix')} {completedView} {t('unitLessonFinishedSuffix')}
          </Text>
          <Text style={[ui.screenSub, { textAlign: 'center' }]}>
            {t('unitEarnedPoints')}
          </Text>
          <View style={{ width: '100%', gap: 9, marginTop: 6 }}>
            {next && (
              <Pressable
                style={ui.btnPrimary}
                onPress={() => {
                  setDoneCode(null);
                  onSelectCode(next.code);
                }}
              >
                <Text style={ui.btnPrimaryText}>
                  {t('unitNextPrefix')} {nextOv ? nextOv.title : next.title}
                </Text>
              </Pressable>
            )}
            <Pressable style={ui.btnSecondary} onPress={() => onPracticeInChat()}>
              <IconMessage size={15} color={COLORS.ink} />
              <Text style={ui.btnSecondaryText}>{t('unitSayHiFriend')}</Text>
            </Pressable>
            <Pressable
              style={ui.btnSecondary}
              onPress={() => {
                setDoneCode(null);
                onSelectCode(null);
              }}
            >
              <Text style={ui.btnSecondaryText}>{t('unitBackToGames')}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
      </View>
    );
  }

  if (!active) {
    return (
      <View style={styles.screen}>
        <AmbientMintGlow height={175} />
        <FlatList
          style={styles.scrollFlex}
          data={visibleItems}
        keyExtractor={(item) => item.code}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        initialNumToRender={5}
        maxToRenderPerBatch={4}
        windowSize={5}
        removeClippedSubviews
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListHeaderComponent={
          <View style={{ gap: 13, marginBottom: visibleItems.length > 0 ? 12 : 0 }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
              {(
                [
                  ['INTERACTIVE', `${t('gamePlayGames')} (${ARCADE_GAMES.length})`],
                  ['ALL', t('gameAllUnits')],
                  ['BEGINNER', t('gameBeginner')],
                  ['L3 B1', t('gameIntermediate')],
                  ['L4 C1', t('gameAdvanced')],
                ] as const
              ).map(([id, label]) => (
                <Pressable key={id} style={[ui.chip, chFilter === id && ui.chipActive]} onPress={() => setChFilter(id)}>
                  <Text style={[ui.chipText, chFilter === id && ui.chipTextActive]}>{label}</Text>
                </Pressable>
              ))}
            </ScrollView>

            {(chFilter === 'ALL' || chFilter === 'INTERACTIVE') ? (
              <View style={{ gap: 13 }}>
                {/* Featured Interactive Simulation Section (First Scenario) */}
                <View style={{ gap: 8 }}>
                  <Text style={ui.kicker}>{t('gameSimHeader')}</Text>
                  <Pressable
                    onPress={() => {
                      tapHaptic('light');
                      setDoneCode(null);
                      onSelectCode('SIM-CAFE');
                    }}
                    style={[
                      styles.simFeatureCard,
                      doneSet.has('SIM-CAFE') && { borderColor: COLORS.foundations },
                    ]}
                  >
                    <CafeBannerSvg height={96} />
                    <View style={styles.simCardBody}>
                      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                        <Text style={styles.meta}>
                          {t('interactiveSimBadge')}{doneSet.has('SIM-CAFE') ? ` · ${t('gameDoneTag')}` : ''}
                        </Text>
                        <Text style={styles.title}>{t('interactiveSimTitle')}</Text>
                        <Text style={styles.sub} numberOfLines={3}>
                          {t('interactiveSimSub')}
                        </Text>
                      </View>
                      <IconChevronRight size={18} color={COLORS.foundations} />
                    </View>
                  </Pressable>
                </View>

                <View style={{ gap: 10 }}>
                  <Text style={ui.kicker}>{arcadeLoc.playgroundHeaderFmt(ARCADE_GAMES.length)}</Text>
                  <View style={styles.arcadeGrid}>
                    {ARCADE_GAMES.map((g) => {
                      const isDone = doneSet.has(g.code);
                      const cardLoc = arcadeLoc.cards[g.code as ArcadeCode];
                      return (
                        <Pressable
                          key={g.code}
                          onPress={() => {
                            tapHaptic('light');
                            setDoneCode(null);
                            onSelectCode(g.code);
                          }}
                          style={[styles.arcadeGridCard, { width: arcadeCardW }, isDone && { borderColor: COLORS.foundations }]}
                        >
                          {g.source === 'toy' ? (
                            <KidsToyBannerSvg kind={g.kind as ToyBannerKind} height={72} />
                          ) : g.source === 'lab' ? (
                            <PlayLabBannerSvg kind={g.kind as 'balloon' | 'connect' | 'hunt' | 'sort' | 'clock'} height={72} />
                          ) : (
                            <ArcadeBannerSvg kind={g.kind as 'memory' | 'scramble' | 'sentence' | 'blitz'} height={72} />
                          )}
                          <Text style={styles.arcadeTitle} numberOfLines={2}>
                            {cardLoc ? cardLoc.title : g.title}
                          </Text>
                          <Text style={styles.arcadeSub} numberOfLines={3}>
                            {cardLoc ? cardLoc.sub : g.sub}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              </View>
            ) : null}
          </View>
        }
        renderItem={({ item }) => {
          const isDone = doneSet.has(item.code);
          const ov = getLocalizedUnitOverlay(item.code, sourceLang, showNativeHints);
          return (
            <Pressable
              style={[styles.hubCard, isDone && { borderColor: COLORS.foundationsBorder }]}
              onPress={() => {
                tapHaptic('light');
                setDoneCode(null);
                onSelectCode(item.code);
              }}
            >
              <View style={styles.coverWrap}>{renderCover(item.code, 128)}</View>
              <View style={styles.hubBody}>
                <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                  <Text style={styles.meta}>
                    {t('gameStepPrefix')} {item.code}{isDone ? ` · ${t('gameDoneTag')}` : ''}
                  </Text>
                  <Text style={styles.title}>{item.title}</Text>
                  {ov && (
                    <Text style={[styles.sub, { lineHeight: 19 }]} numberOfLines={2}>
                      {ov.title}
                    </Text>
                  )}
                </View>
                <IconChevronRight size={18} color={COLORS.inkMuted} />
              </View>
            </Pressable>
          );
        }}
      />
      </View>
    );
  }

  if (active === 'SIM-CAFE') {
    return (
      <CafeSimulation
        onFinish={() => onMarkComplete('SIM-CAFE')}
        onPracticeInChat={(phrase) => onPracticeInChat(phrase)}
      />
    );
  }

  const grammarUnit = resolveGrammarUnit(active);
  if (grammarUnit) {
    const localized = getLocalizedPath120Unit(grammarUnit, sourceLang, showNativeHints);
    const nextCode = resolveGrammarNextCode(grammarUnit.code);
    return (
      <View style={styles.screen}>
        <AmbientMintGlow height={175} />
        <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <GrammarLevelRunner
            key={grammarUnit.code}
            unit={grammarUnit}
            completed={doneSet.has(grammarUnit.code)}
            localized={localized}
            onComplete={(c) => onMarkComplete(c)}
            onPracticeInChat={(phrase) => onPracticeInChat(phrase)}
            onOpenLinkedScene={(sc) => onSelectCode(sc)}
            onNextLevel={nextCode ? () => onSelectCode(nextCode) : undefined}
            onBackToPath={() => (onExitToPath ? onExitToPath() : onSelectCode(null))}
          />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <AmbientMintGlow height={175} />
      <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

      {active === 'ARCADE-ODD' && <OddOneOutGame onFinish={() => finish('ARCADE-ODD')} />}
      {active === 'ARCADE-PEEK' && <AnimalPeekabooGame onFinish={() => finish('ARCADE-PEEK')} />}
      {active === 'ARCADE-MONSTER' && <FeedMonsterGame onFinish={() => finish('ARCADE-MONSTER')} />}
      {active === 'ARCADE-PAINT' && <PaintTraceGame onFinish={() => finish('ARCADE-PAINT')} />}
      {active === 'ARCADE-ROCKET' && <RocketLaunchGame onFinish={() => finish('ARCADE-ROCKET')} />}
      {active === 'ARCADE-GARDEN' && <MagicGardenGame onFinish={() => finish('ARCADE-GARDEN')} />}
      {active === 'ARCADE-XYLO' && <MusicalXylophoneGame onFinish={() => finish('ARCADE-XYLO')} />}
      {active === 'ARCADE-BALLOON' && <InteractiveBalloonPop onFinish={() => finish('ARCADE-BALLOON')} />}
      {active === 'ARCADE-HUNT' && <InteractivePictureHunt onFinish={() => finish('ARCADE-HUNT')} />}
      {active === 'ARCADE-CONNECT' && <InteractiveLineConnect onFinish={() => finish('ARCADE-CONNECT')} />}
      {active === 'ARCADE-SORT' && <InteractiveSortBins onFinish={() => finish('ARCADE-SORT')} />}
      {active === 'ARCADE-CLOCK' && <InteractiveClockLab onFinish={() => finish('ARCADE-CLOCK')} />}
      {active === 'ARCADE-MEMORY' && <ArcadeMemoryMatch onFinish={() => finish('ARCADE-MEMORY')} />}
      {active === 'ARCADE-SCRAMBLE' && <ArcadeSpellScratch onFinish={() => finish('ARCADE-SCRAMBLE')} />}
      {active === 'ARCADE-SENTENCE' && <ArcadeSentenceBuilder onFinish={() => finish('ARCADE-SENTENCE')} />}
      {active === 'ARCADE-BLITZ' && <ArcadeTrueFalseBlitz onFinish={() => finish('ARCADE-BLITZ')} />}

      {(active === '01' || active === '02') && <UnitBridgeCard code={active} compact />}
      {active === '01' && <Unit01Game banner={UNIT_01_ART} onFinish={() => finish('01')} />}
      {active === '02' && <Unit02Countries banner={UNIT_02_ART} onFinish={() => finish('02')} />}
      {active !== '01' && active !== '02' && !active.startsWith('L3-') && !active.startsWith('L4-') && !active.startsWith('ARCADE-') && (
        <View style={styles.sceneBanner}>{renderCover(active, 152)}</View>
      )}
      {/^\d{2}$/.test(active) && active !== '01' && active !== '02' && <UnitBridgeCard code={active} />}
      {active === '03' && <Unit03Ages onFinish={() => finish('03')} />}
      {active === '04' && <Unit04FamilyPets onFinish={() => finish('04')} />}
      {active === '05' && <Unit05Possessives onFinish={() => finish('05')} />}
      {active === '06' && <Unit06Apostrophes onFinish={() => finish('06')} />}
      {active === '07' && <Unit07EverydayThings onFinish={() => finish('07')} />}
      {active === '08' && <Unit08TheseThose onFinish={() => finish('08')} />}
      {active === '09' && <Unit09Jobs onFinish={() => finish('09')} />}
      {active === '10' && <Unit10Workplaces onFinish={() => finish('10')} />}
      {active === '11' && <Unit11TellingTime onFinish={() => finish('11')} />}
      {active === '12' && <Unit12Routines onFinish={() => finish('12')} />}
      {active === '13' && <Unit13PresentSimple onFinish={() => finish('13')} />}
      {active === '14' && <Unit14Week onFinish={() => finish('14')} />}
      {active === '15' && <Unit15NegativesToBe onFinish={() => finish('15')} />}
      {active === '16' && <Unit16MoreNegatives onFinish={() => finish('16')} />}
      {active === '17' && <Unit17SimpleQuestions onFinish={() => finish('17')} />}
      {active === '18' && <Unit18ShortAnswers onFinish={() => finish('18')} />}
      {active === '19' && <Unit19OpenQuestions onFinish={() => finish('19')} />}
      {active === '20' && <Unit20Town onFinish={() => finish('20')} />}
      {active === '21' && <Unit21ThereIsAre onFinish={() => finish('21')} />}
      {active === '22' && <Unit22Articles onFinish={() => finish('22')} />}
      {active === '23' && <Unit23Directions onFinish={() => finish('23')} />}
      {active === '24' && <Unit24AndBut onFinish={() => finish('24')} />}
      {active === '25' && <Unit25Adjectives onFinish={() => finish('25')} />}
      {active === '26' && <Unit26Because onFinish={() => finish('26')} />}
      {active === '27' && <Unit27House onFinish={() => finish('27')} />}
      {active === '28' && <Unit28Have onFinish={() => finish('28')} />}
      {active === '29' && <Unit29HaveQuestions onFinish={() => finish('29')} />}
      {active === '30' && <Unit30FoodDrink onFinish={() => finish('30')} />}
      {active === '31' && <Unit31Counting onFinish={() => finish('31')} />}
      {active === '32' && <Unit32Measuring onFinish={() => finish('32')} />}
      {active === '33' && <Unit33Clothes onFinish={() => finish('33')} />}
      {active === '34' && <Unit34Shops onFinish={() => finish('34')} />}
      {active === '35' && <Unit35DescribingThings onFinish={() => finish('35')} />}
      {active === '36' && <Unit36Sports onFinish={() => finish('36')} />}
      {active === '37' && <Unit37GoPlay onFinish={() => finish('37')} />}
      {active === '38' && <Unit38Hobbies onFinish={() => finish('38')} />}
      {active === '39' && <Unit39FreeTime onFinish={() => finish('39')} />}
      {active === '40' && <Unit40LikesDislikes onFinish={() => finish('40')} />}
      {active === '41' && <Unit41Music onFinish={() => finish('41')} />}
      {active === '42' && <Unit42Favorite onFinish={() => finish('42')} />}
      {active === '43' && <Unit43Abilities onFinish={() => finish('43')} />}
      {active === '44' && <Unit44CanCant onFinish={() => finish('44')} />}
      {active === '45' && <Unit45Adverbs onFinish={() => finish('45')} />}
      {active === '46' && <Unit46SkillLevel onFinish={() => finish('46')} />}
      {active === '47' && <Unit47Wishes onFinish={() => finish('47')} />}
      {active === '48' && <Unit48Studying onFinish={() => finish('48')} />}
      {active === 'L3-01' && <L3Game01Conversation onFinish={() => finish('L3-01')} />}
      {active === 'L3-02' && <L3Game02TensesStory onFinish={() => finish('L3-02')} />}
      {active === 'L3-03' && <L3Game03PhrasalsVoice onFinish={() => finish('L3-03')} />}
      {active === 'L3-04' && <L3Game04DeductionModals onFinish={() => finish('L3-04')} />}
      {active === 'L3-05' && <L3Game05ReportedWishes onFinish={() => finish('L3-05')} />}
      {active === 'L4-01' && <L4Game01InversionClefts onFinish={() => finish('L4-01')} />}
      {active === 'L4-02' && <L4Game02MixedRegrets onFinish={() => finish('L4-02')} />}
      {active === 'L4-03' && <L4Game03HedgeDiplomacy onFinish={() => finish('L4-03')} />}
      {active === 'L4-04' && <L4Game04ParticiplesSubjunctive onFinish={() => finish('L4-04')} />}
      {active === 'L4-05' && <L4Game05CritiqueIdioms onFinish={() => finish('L4-05')} />}
    </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.canvas },
  scrollFlex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 32, gap: 16 },
  simFeatureCard: {
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.foundationsBorder,
    overflow: 'hidden',
  },
  simCardBody: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  arcadeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  arcadeGridCard: {
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    padding: 12,
    gap: 8,
  },
  arcadeTitle: { fontSize: 14, lineHeight: 20, fontWeight: '800', color: COLORS.ink },
  arcadeSub: { fontSize: 11.5, color: COLORS.inkSecondary, lineHeight: 17 },
  hubCard: { borderRadius: RADIUS.xl, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, overflow: 'hidden' },
  coverWrap: { minHeight: 128, width: '100%', overflow: 'hidden', backgroundColor: COLORS.subtle },
  sceneBanner: { minHeight: 152, borderRadius: RADIUS.xl, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.borderSubtle },
  hubBody: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14 },
  meta: { fontSize: 10.5, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.5 },
  title: { fontSize: 16, lineHeight: 23, fontWeight: '700', color: COLORS.ink, letterSpacing: -0.2 },
  sub: { fontSize: 12.5, color: COLORS.inkSecondary, lineHeight: 18 },
  backRow: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  backText: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink },
  doneCard: { padding: 24, borderRadius: RADIUS.xl, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder, alignItems: 'center', gap: 10 },
  doneCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.foundations, alignItems: 'center', justifyContent: 'center' },
  doneTitle: { fontSize: 24, lineHeight: 32, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
});
