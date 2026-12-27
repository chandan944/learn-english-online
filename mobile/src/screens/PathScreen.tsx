import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import {
  AmbientMintGlow,
  GoalChestSvg,
  MeadowHorizonSvg,
  PathBiomePropSvg,
  PipPeekSvg,
  type PathBiomeKind,
} from '../components/BotanicalVisuals';
import { Unit48SceneBanner } from '../components/Chapter7Visuals';
import { Unit36SceneBanner } from '../components/Chapter6Visuals';
import {
  IconBook,
  IconCheck,
  IconChevronDown,
  IconChevronRight,
  IconClose,
  IconHeadphones,
  IconMessage,
  IconPlay,
  IconSearch,
  IconSwapSpeak,
  IconSyllabus,
  IconVolume,
} from '../components/Icons';
import { Unit20SceneBanner } from '../components/TownVisuals';
import { speakText, tapHaptic } from '../core/adapters';
import { GRAMMAR_120_CHAPTERS, GRAMMAR_120_UNITS } from '../data/path120';
import type { GrammarLevelUnit } from '../data/path120/types';
import type { GrammarChapterId } from '../data/pathTypes';
import {
  getLocalizedGrammarChapter,
  getLocalizedPath120Unit,
} from '../i18n/curriculum/resolvePath120';
import { useI18n } from '../i18n/I18nContext';
import { COLORS, RADIUS } from '../theme/tokens';
import { resolveChapterColor, ui } from '../theme/ui';

const UNITS_BY_CHAPTER = new Map<GrammarChapterId, GrammarLevelUnit[]>();
for (const u of GRAMMAR_120_UNITS) {
  const list = UNITS_BY_CHAPTER.get(u.chapterId);
  if (list) list.push(u);
  else UNITS_BY_CHAPTER.set(u.chapterId, [u]);
}

const UNIT01_ART = require('../../assets/illustrations/unit01-intro.jpg');
const CH2_ART = require('../../assets/illustrations/ch2-routines.jpg');
const CH3_ART = require('../../assets/illustrations/ch3-questions.jpg');
const CH5_ART = require('../../assets/illustrations/ch5-home-food.jpg');

const WAVE_OFFSETS = [0, -52, -74, -52, 0, 52, 74, 52];
const NODE_ROW_HEIGHT = 112;
const BIOME_CYCLE: PathBiomeKind[] = [
  'tree_mound',
  'flower_bush',
  'signpost',
  'butterfly_cloud',
  'cozy_bench',
  'sun_sprout',
];

interface PathScreenProps {
  completedCodes: string[];
  searchOpen: boolean;
  onCloseSearch: () => void;
  onToggleComplete: (code: string) => void;
  onLaunchUnitGame: (code: string | null) => void;
  onPracticeInChat?: (phrase?: string) => void;
}

const renderChapterBannerVisual = (chapterId: GrammarChapterId) => {
  switch (chapterId) {
    case 'g_present':
    case 'g_prep_discourse':
      return <Image source={UNIT01_ART} style={styles.chapterHeroImg} resizeMode="cover" />;
    case 'g_past':
      return <Image source={CH2_ART} style={styles.chapterHeroImg} resizeMode="cover" />;
    case 'g_future':
    case 'g_pronouns_rel':
      return <Unit20SceneBanner height={106} />;
    case 'g_conditionals':
    case 'g_questions':
      return <Image source={CH3_ART} style={styles.chapterHeroImg} resizeMode="cover" />;
    case 'g_passive':
    case 'g_nouns_det':
      return <Image source={CH5_ART} style={styles.chapterHeroImg} resizeMode="cover" />;
    case 'g_reported':
    case 'g_adj_adv':
      return <Unit36SceneBanner height={106} />;
    case 'g_verbs_modals':
    default:
      return <Unit48SceneBanner height={106} />;
  }
};

export const PathScreen: React.FC<PathScreenProps> = ({
  completedCodes,
  searchOpen,
  onCloseSearch,
  onToggleComplete,
  onLaunchUnitGame,
  onPracticeInChat,
}) => {
  const { width: winW } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const trailWidth = Math.max(280, winW - 40);
  const trailCenterX = trailWidth / 2;

  const { t, sourceLang, showNativeHints, speakTarget } = useI18n();
  const [filter, setFilter] = useState<GrammarChapterId | 'all'>('all');
  const [chapterModalOpen, setChapterModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selected, setSelected] = useState<GrammarLevelUnit | null>(null);
  const [query, setQuery] = useState('');

  const doneSet = useMemo(() => new Set(completedCodes), [completedCodes]);
  const currentUnit =
    GRAMMAR_120_UNITS.find((u) => !doneSet.has(u.code)) ??
    GRAMMAR_120_UNITS[GRAMMAR_120_UNITS.length - 1];
  const activeChapter =
    GRAMMAR_120_CHAPTERS.find(
      (c) => c.id === (filter === 'all' ? currentUnit.chapterId : filter)
    ) ?? GRAMMAR_120_CHAPTERS[0];
  const currentLoc = getLocalizedPath120Unit(currentUnit, sourceLang, showNativeHints);
  const completed120Count = GRAMMAR_120_UNITS.filter((u) => doneSet.has(u.code)).length;

  const visibleChapters =
    filter === 'all'
      ? GRAMMAR_120_CHAPTERS
      : GRAMMAR_120_CHAPTERS.filter((c) => c.id === filter);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GRAMMAR_120_UNITS.slice(0, 18);
    return GRAMMAR_120_UNITS.filter((u) => {
      const ov = getLocalizedPath120Unit(u, sourceLang, true);
      return (
        u.code.toLowerCase().includes(q) ||
        String(u.num) === q ||
        u.cefr.toLowerCase() === q ||
        u.title.toLowerCase().includes(q) ||
        u.subtitle.toLowerCase().includes(q) ||
        (ov ? ov.title.toLowerCase().includes(q) || ov.subtitle.toLowerCase().includes(q) : false)
      );
    }).slice(0, 24);
  }, [query, sourceLang]);

  return (
    <View style={styles.screenRoot}>
      <AmbientMintGlow height={200} />
      <FlatList
        style={{ flex: 1 }}
        data={visibleChapters}
        keyExtractor={(ch) => ch.id}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        initialNumToRender={2}
        maxToRenderPerBatch={2}
        windowSize={3}
        ListHeaderComponent={
          <View style={styles.headerBannerWrap}>
            {/* Dark Botanical Chapter Selector Banner */}
            <View style={styles.chapterHeroCard}>
              <Pressable
                style={styles.chapterSelectorBtn}
                onPress={() => {
                  tapHaptic('light');
                  setChapterModalOpen(true);
                }}
              >
                <View style={styles.levelBadgeRow}>
                  <Text style={styles.chapterOverline}>
                    {t('pathLevelLabel')} · {activeChapter.cefrRange} · {completed120Count}/120
                  </Text>
                  <IconChevronDown size={15} color="#FFFFFF" />
                </View>
                <Text style={styles.chapterHeroTitle} numberOfLines={2}>
                  {t('pathUnitWord')} {currentUnit.code} · {currentLoc?.title ?? currentUnit.title}
                </Text>
              </Pressable>

              <View style={styles.dashedDivider} />

              <Pressable
                style={styles.syllabusBtn}
                onPress={() => {
                  tapHaptic('light');
                  setViewMode((prev) => (prev === 'map' ? 'list' : 'map'));
                }}
                hitSlop={8}
              >
                <IconSyllabus size={20} color="#FFFFFF" />
              </Pressable>
            </View>

            {/* Clean Real-World Conversation Shortcut Card */}
            <Pressable
              style={styles.simPillRow}
              onPress={() => {
                tapHaptic('light');
                onLaunchUnitGame('SIM-CAFE');
              }}
            >
              <View style={styles.simDot} />
              <View style={{ flex: 1, minWidth: 0, gap: 1 }}>
                <Text style={styles.simPillTitle} numberOfLines={2}>
                  {t('interactiveSimTitle')}
                </Text>
                <Text style={styles.simPillSub} numberOfLines={2}>
                  {t('interactiveSimSub')}
                </Text>
              </View>
              <IconChevronRight size={17} color={COLORS.emeraldBtn} />
            </Pressable>
          </View>
        }
        ListFooterComponent={<MeadowHorizonSvg height={116} />}
        renderItem={({ item: ch }) => {
          const chTheme = resolveChapterColor(ch.id);
          const chLoc = getLocalizedGrammarChapter(ch, sourceLang, showNativeHints);
          const list = UNITS_BY_CHAPTER.get(ch.id) ?? [];
          const done = list.filter((u) => doneSet.has(u.code)).length;

          if (viewMode === 'list') {
            return (
              <View style={styles.listChapterSection}>
                <View style={styles.listBannerCard}>
                  {renderChapterBannerVisual(ch.id)}
                  <View style={styles.listBannerOverlay}>
                    <Text style={styles.listBannerTitle} numberOfLines={1}>
                      {ch.index}. {chLoc.title}
                    </Text>
                    <View style={styles.chapterProgressPill}>
                      <Text style={styles.chapterProgressTxt}>{done}/{list.length}</Text>
                    </View>
                  </View>
                </View>

                <View style={{ gap: 10 }}>
                  {list.map((unit) => {
                    const isDone = doneSet.has(unit.code);
                    const isNext = unit.code === currentUnit.code && !isDone;
                    const unitLoc = getLocalizedPath120Unit(unit, sourceLang, showNativeHints);
                    return (
                      <Pressable
                        key={unit.code}
                        style={[
                          styles.unitCard,
                          isNext && { borderColor: COLORS.emeraldBtn, backgroundColor: COLORS.foundationsSoft },
                        ]}
                        onPress={() => {
                          tapHaptic('light');
                          setSelected(unit);
                        }}
                      >
                        <View
                          style={[
                            styles.listNode,
                            isDone && styles.listNodeDone,
                            isNext && styles.listNodeNext,
                          ]}
                        >
                          {isDone ? (
                            <IconCheck size={14} color="#FFFFFF" />
                          ) : (
                            <Text style={[styles.nodeText, isNext && { color: '#FFFFFF' }]}>
                              {String(unit.num).padStart(2, '0')}
                            </Text>
                          )}
                        </View>
                        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                            <Text style={[styles.unitTitle, { flexShrink: 1 }]} numberOfLines={1}>
                              {unit.title}
                            </Text>
                            <View style={styles.cefrMiniBadge}>
                              <Text style={styles.cefrMiniTxt}>{unit.cefr}</Text>
                            </View>
                          </View>
                          <Text style={styles.unitSub} numberOfLines={2}>
                            {unitLoc?.title ?? unit.subtitle}
                          </Text>
                        </View>
                        <IconChevronRight size={16} color={COLORS.inkMuted} />
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            );
          }

          // Storybook Biome Winding S-Curve Trail with Exact Mathematical Center Alignment
          const pathHeight = list.length * NODE_ROW_HEIGHT + 92;
          const points = list.map((_, idx) => ({
            x: trailCenterX + WAVE_OFFSETS[idx % WAVE_OFFSETS.length],
            y: idx * NODE_ROW_HEIGHT + 52,
          }));
          points.push({ x: trailCenterX, y: list.length * NODE_ROW_HEIGHT + 46 });

          let svgPath = '';
          for (let i = 0; i < points.length; i += 1) {
            const pt = points[i];
            if (i === 0) svgPath = `M ${pt.x} ${pt.y}`;
            else {
              const prev = points[i - 1];
              const midY = (prev.y + pt.y) / 2;
              svgPath += ` C ${prev.x} ${midY}, ${pt.x} ${midY}, ${pt.x} ${pt.y}`;
            }
          }

          const nextIdxInCh = list.findIndex((u) => u.code === currentUnit.code && !doneSet.has(u.code));

          return (
            <View style={styles.trailChapterWrap}>
              {/* Illustrated Scenic Chapter Artwork Banner */}
              <View style={styles.chapterArtCard}>
                {renderChapterBannerVisual(ch.id)}
                <View style={styles.chapterArtScrim}>
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <Text style={styles.chapterArtKicker}>
                      {t('pathUnitWord').toUpperCase()} {ch.index}
                    </Text>
                    <Text style={styles.chapterArtTitle} numberOfLines={2}>
                      {chLoc.title}
                    </Text>
                  </View>
                  <View style={styles.chapterProgressPill}>
                    <Text style={styles.chapterProgressTxt}>
                      {done}/{list.length}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[styles.trailCanvas, { width: trailWidth, height: pathHeight }]}>
                <Svg
                  width={trailWidth}
                  height={pathHeight}
                  style={StyleSheet.absoluteFill}
                  pointerEvents="none"
                >
                  {/* Soft Sage Meadow Road Track + Dashed Emerald Centerline */}
                  <Path
                    d={svgPath}
                    fill="none"
                    stroke="#E1F2E7"
                    strokeWidth={24}
                    strokeLinecap="round"
                  />
                  <Path
                    d={svgPath}
                    fill="none"
                    stroke="#86CFA3"
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeDasharray="10 12"
                  />
                </Svg>

                {/* Alternating Storybook Scenic Biome Props tucked into opposing whitespace */}
                {list.map((_, idx) => {
                  if (idx % 2 === 1 || idx === nextIdxInCh) return null;
                  const pt = points[idx];
                  const propKind = BIOME_CYCLE[(ch.index + idx) % BIOME_CYCLE.length];
                  const placeLeft = pt.x > trailCenterX + 10;
                  const propSize = 68;
                  const propLeft = placeLeft
                    ? Math.max(4, Math.min(pt.x - 38 - propSize - 10, trailCenterX - 106))
                    : Math.min(trailWidth - propSize - 4, Math.max(pt.x + 38 + 10, trailCenterX + 46));
                  return (
                    <View
                      key={`prop-${idx}`}
                      pointerEvents="none"
                      style={[styles.biomeProp, { top: pt.y - 24, left: propLeft, width: propSize, height: propSize }]}
                    >
                      <PathBiomePropSvg kind={propKind} size={propSize} />
                    </View>
                  );
                })}

                {list.map((unit, idx) => {
                  const pt = points[idx];
                  const isDone = doneSet.has(unit.code);
                  const isNext = unit.code === currentUnit.code && !isDone;
                  const iconVariant = idx % 3;

                  return (
                    <View
                      key={unit.code}
                      style={[
                        styles.stoneBox,
                        { top: pt.y - 38, left: pt.x - 38 },
                      ]}
                    >
                      {isNext ? (
                        <View style={styles.startCallout}>
                          <Text style={styles.startCalloutText}>{t('pathStartBubble')}</Text>
                          <View style={styles.startCalloutArrow} />
                        </View>
                      ) : null}

                      <Pressable
                        onPress={() => {
                          tapHaptic('light');
                          setSelected(unit);
                        }}
                        style={[
                          styles.stoneOuterRing,
                          isNext && styles.stoneNextHalo,
                        ]}
                      >
                        <View
                          style={[
                            styles.stoneCircle,
                            isDone
                              ? styles.stoneDone
                              : isNext
                              ? styles.stoneNext
                              : styles.stoneUpcoming,
                          ]}
                        >
                          {isDone ? (
                            <IconCheck size={24} color="#FFFFFF" strokeWidth={2.8} />
                          ) : iconVariant === 0 ? (
                            <IconBook
                              size={22}
                              color={isNext ? '#FFFFFF' : chTheme.fg}
                              strokeWidth={2.1}
                            />
                          ) : iconVariant === 1 ? (
                            <IconHeadphones
                              size={22}
                              color={isNext ? '#FFFFFF' : chTheme.fg}
                              strokeWidth={2.1}
                            />
                          ) : (
                            <IconSwapSpeak
                              size={22}
                              color={isNext ? '#FFFFFF' : chTheme.fg}
                              strokeWidth={2.1}
                            />
                          )}
                        </View>
                      </Pressable>

                      <View style={[styles.unitNumChip, isNext && styles.unitNumChipActive]}>
                        <Text style={[styles.unitNumTxt, isNext && styles.unitNumTxtActive]}>
                          {unit.code}
                        </Text>
                      </View>
                    </View>
                  );
                })}

                {/* Peeking Mascot Beside Current Active Step */}
                {nextIdxInCh >= 0 ? (() => {
                  const pt = points[nextIdxInCh];
                  const showOnLeft = pt.x >= trailCenterX;
                  const pipSize = 50;
                  const pipLeft = showOnLeft
                    ? Math.max(4, pt.x - 38 - pipSize - 10)
                    : Math.min(trailWidth - pipSize - 4, pt.x + 38 + 10);
                  return (
                    <View
                      pointerEvents="none"
                      style={[
                        styles.guidePipSlot,
                        {
                          top: pt.y - 24,
                          left: pipLeft,
                          width: pipSize,
                          height: pipSize,
                        },
                      ]}
                    >
                      <PipPeekSvg size={pipSize} />
                    </View>
                  );
                })() : null}

                {/* Centered Chapter Reward Treasure Chest */}
                <Pressable
                  onPress={() => {
                    tapHaptic('light');
                    const nextInCh = list.find((u) => !doneSet.has(u.code)) ?? list[0];
                    if (nextInCh) setSelected(nextInCh);
                  }}
                  style={[
                    styles.chestMilestone,
                    {
                      top: points[list.length].y - 32,
                      left: points[list.length].x - 32,
                    },
                  ]}
                >
                  <View style={styles.chestBadge}>
                    <GoalChestSvg size={44} />
                  </View>
                </Pressable>
              </View>
            </View>
          );
        }}
      />

      {/* Chapter Dropdown Selector Modal */}
      <Modal
        visible={chapterModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setChapterModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={{ flex: 1 }} onPress={() => setChapterModalOpen(false)} />
          <View style={[styles.sheet, { paddingBottom: Math.max(24, insets.bottom + 12) }]}>
            <View style={styles.handle} />
            <View style={styles.sheetHead}>
              <Text style={[styles.listChapterTitle, { flex: 1, flexShrink: 1 }]}>{t('pathLevelLabel')}</Text>
              <Pressable onPress={() => setChapterModalOpen(false)} hitSlop={10}>
                <IconClose size={20} color={COLORS.ink} />
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={{ gap: 10, paddingBottom: 18 }}>
              <Pressable
                style={[styles.chapterDropItem, filter === 'all' && styles.chapterDropActive]}
                onPress={() => {
                  tapHaptic('light');
                  setFilter('all');
                  setChapterModalOpen(false);
                }}
              >
                <Text style={[styles.unitTitle, { flex: 1, flexShrink: 1 }]}>
                  {t('pathFilterAll')} (120 {t('homeLessonsWord')})
                </Text>
                {filter === 'all' ? <IconCheck size={16} color={COLORS.emeraldBtn} /> : null}
              </Pressable>
              {GRAMMAR_120_CHAPTERS.map((c) => {
                const cLoc = getLocalizedGrammarChapter(c, sourceLang, showNativeHints);
                const list = UNITS_BY_CHAPTER.get(c.id) ?? [];
                const cDone = list.filter((u) => doneSet.has(u.code)).length;
                return (
                  <Pressable
                    key={c.id}
                    style={[styles.chapterDropItem, filter === c.id && styles.chapterDropActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setFilter(c.id);
                      setChapterModalOpen(false);
                    }}
                  >
                    <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                      <Text style={styles.unitTitle}>
                        {c.index}. {cLoc.title} ({c.cefrRange})
                      </Text>
                      <Text style={styles.unitSub}>{cLoc.summary}</Text>
                    </View>
                    <Text style={styles.monoMeta}>{cDone}/{list.length}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Unit Preview Bottom Sheet */}
      <Modal
        visible={Boolean(selected)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={{ flex: 1 }} onPress={() => setSelected(null)} />
          {selected && (() => {
            const selTheme = resolveChapterColor(selected.chapterId);
            const isDone = doneSet.has(selected.code);
            const selLoc = getLocalizedPath120Unit(selected, sourceLang, showNativeHints);
            return (
              <View style={[styles.sheet, { paddingBottom: Math.max(24, insets.bottom + 12) }]}>
                <View style={styles.handle} />
                <View style={styles.sheetHead}>
                  <Text style={[styles.eyebrow, { flex: 1, flexShrink: 1, color: selTheme.fg }]}>
                    {t('pathLessonBadge')} {selected.code} · {selected.cefr} · {selected.pdfPages}
                  </Text>
                  <Pressable onPress={() => setSelected(null)} hitSlop={10}>
                    <IconClose size={20} color={COLORS.ink} />
                  </Pressable>
                </View>

                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{ gap: 12, paddingBottom: 8 }}
                >
                  <View style={styles.rowBetween}>
                    <View style={{ flex: 1, minWidth: 0, gap: 3 }}>
                      <Text style={styles.sheetTitle}>{selected.title}</Text>
                      {selLoc ? (
                        <Text style={styles.heroNative}>{selLoc.title}</Text>
                      ) : null}
                    </View>
                    <Pressable
                      style={[styles.speakBtn, { backgroundColor: selTheme.bg, borderColor: selTheme.bd }]}
                      onPress={() => {
                        tapHaptic('light');
                        speakTarget(`${selected.title}. ${selected.examples[0]?.ok ?? selected.chatPrompt}`);
                      }}
                    >
                      <IconVolume size={18} color={selTheme.fg} />
                    </Pressable>
                  </View>
                  <Text style={ui.screenSub}>
                    {selLoc?.subtitle ?? selected.subtitle}
                  </Text>

                  <View style={styles.rulePreviewBox}>
                    <Text style={styles.rulePreviewTxt}>{selected.ruleSummary}</Text>
                    {selLoc?.bridgeNote ? (
                      <Text style={styles.ruleBridgeTxt}>{selLoc.bridgeNote}</Text>
                    ) : null}
                  </View>

                  <Pressable
                    style={[styles.promptBox, { backgroundColor: selTheme.bg, borderColor: selTheme.bd }]}
                    onPress={() => speakText(selected.chatPrompt)}
                  >
                    <View style={styles.rowBetween}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, minWidth: 0 }}>
                        <IconMessage size={13} color={selTheme.fg} />
                        <Text style={[styles.eyebrow, { color: selTheme.fg, flexShrink: 1 }]} numberOfLines={1}>
                          {t('pathTrySaying')}
                        </Text>
                      </View>
                      {onPracticeInChat && (
                        <Pressable
                          style={{ flexShrink: 0 }}
                          onPress={() => {
                            const p = selected.chatPrompt;
                            setSelected(null);
                            onPracticeInChat(p);
                          }}
                        >
                          <Text style={[styles.eyebrow, { color: selTheme.fg }]}>{t('pathSendToFriend')}</Text>
                        </Pressable>
                      )}
                    </View>
                    <Text style={styles.promptQuote}>
                      “{selLoc?.chatPrompt ?? selected.chatPrompt}”
                    </Text>
                    {selLoc?.chatPrompt ? (
                      <Text style={styles.promptEngSub}>{selected.chatPrompt}</Text>
                    ) : null}
                  </Pressable>
                </ScrollView>

                <View style={styles.sheetActions}>
                  <Pressable
                    style={[ui.btnSecondary, { flex: 0.44 }]}
                    onPress={() => {
                      tapHaptic(isDone ? 'light' : 'success');
                      onToggleComplete(selected.code);
                    }}
                  >
                    <IconCheck size={14} color={isDone ? COLORS.foundations : COLORS.ink} />
                    <Text style={ui.btnSecondaryText}>
                      {isDone ? t('pathDoneBtn') : t('pathCheckBtn')}
                    </Text>
                  </Pressable>
                  <Pressable
                    style={[ui.btnPrimary, { flex: 0.56 }]}
                    onPress={() => {
                      const target = selected.code;
                      setSelected(null);
                      onLaunchUnitGame(target);
                    }}
                  >
                    <IconPlay size={12} color={COLORS.inkInverse} />
                    <Text style={ui.btnPrimaryText}>{t('pathPlayGame')}</Text>
                  </Pressable>
                </View>
              </View>
            );
          })()}
        </View>
      </Modal>

      {/* Search Modal */}
      <Modal
        visible={searchOpen}
        transparent
        animationType="slide"
        onRequestClose={onCloseSearch}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalBackdrop}
        >
          <Pressable style={{ flex: 0.2 }} onPress={onCloseSearch} />
          <View style={[styles.sheet, { flex: 0.8, paddingBottom: Math.max(24, insets.bottom + 12) }]}>
            <View style={styles.handle} />
            <View style={styles.sheetHead}>
              <Text style={[styles.listChapterTitle, { flex: 1, flexShrink: 1 }]}>{t('pathFindLesson')}</Text>
              <Pressable onPress={onCloseSearch} hitSlop={10}>
                <IconClose size={20} color={COLORS.ink} />
              </Pressable>
            </View>
            <View style={styles.searchBar}>
              <IconSearch size={16} color={COLORS.inkTertiary} />
              <TextInput
                style={{ flex: 1, fontSize: 14, color: COLORS.ink, paddingVertical: 0 }}
                placeholder={t('pathSearchPlaceholder')}
                placeholderTextColor={COLORS.inkMuted}
                value={query}
                onChangeText={setQuery}
                autoFocus
              />
            </View>
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 8, paddingBottom: 24 }}>
              {searchResults.map((u) => {
                const uTheme = resolveChapterColor(u.chapterId);
                const uLoc = getLocalizedPath120Unit(u, sourceLang, showNativeHints);
                return (
                  <Pressable
                    key={u.code}
                    style={styles.searchItem}
                    onPress={() => {
                      onCloseSearch();
                      setSelected(u);
                    }}
                  >
                    <View style={[styles.searchCode, { backgroundColor: uTheme.bg, borderColor: uTheme.bd }]}>
                      <Text style={[styles.tileCode, { color: uTheme.fg }]}>{u.code}</Text>
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={styles.unitTitle}>{u.title} ({u.cefr})</Text>
                      <Text style={styles.unitSub} numberOfLines={2}>
                        {uLoc?.title ?? u.subtitle}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  cefrMiniBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 99,
    backgroundColor: COLORS.subtle,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  cefrMiniTxt: { fontSize: 10, fontWeight: '800', color: COLORS.inkSecondary },
  rulePreviewBox: {
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 12,
    gap: 5,
  },
  rulePreviewTxt: { fontSize: 13, lineHeight: 19, color: COLORS.ink },
  ruleBridgeTxt: { fontSize: 12, lineHeight: 17, color: COLORS.foundations, fontWeight: '600' },
  screenRoot: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { paddingTop: 14, paddingBottom: 32, gap: 18 },
  headerBannerWrap: { paddingHorizontal: 20, gap: 12 },
  chapterHeroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.forestDark,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.forestBorder,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 4,
  },
  chapterSelectorBtn: { flex: 1, minWidth: 0, gap: 3 },
  levelBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  chapterOverline: { flexShrink: 1, fontSize: 12, lineHeight: 17, fontWeight: '700', color: '#D1FAE5' },
  chapterHeroTitle: { fontSize: 15.5, lineHeight: 22, fontWeight: '800', color: '#FFFFFF' },
  dashedDivider: {
    width: 1,
    height: 36,
    borderLeftWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.28)',
    borderStyle: 'dashed',
  },
  syllabusBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.forestCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  simPillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 15,
    paddingVertical: 12,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  simDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.emeraldBtn },
  simPillTitle: { fontSize: 14, lineHeight: 19, fontWeight: '800', color: COLORS.ink },
  simPillSub: { fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary },

  trailChapterWrap: { paddingHorizontal: 20, gap: 12 },
  chapterArtCard: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: COLORS.elevated,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  chapterHeroImg: { width: '100%', height: 106 },
  chapterArtScrim: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 15,
    paddingVertical: 11,
    backgroundColor: COLORS.elevated,
  },
  chapterArtKicker: { fontSize: 10.5, fontWeight: '800', letterSpacing: 0.7, color: COLORS.emeraldBtn },
  chapterArtTitle: { fontSize: 16, lineHeight: 22, fontWeight: '800', color: COLORS.ink },
  chapterProgressPill: {
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    flexShrink: 0,
  },
  chapterProgressTxt: { fontSize: 12, fontWeight: '800', color: COLORS.emeraldBtnEdge },

  trailCanvas: { position: 'relative' },
  biomeProp: { position: 'absolute', width: 76, height: 76 },
  guidePipSlot: { position: 'absolute', width: 54, height: 54 },
  stoneBox: {
    position: 'absolute',
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startCallout: {
    position: 'absolute',
    top: -32,
    backgroundColor: COLORS.elevated,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    zIndex: 5,
  },
  startCalloutText: { fontSize: 11.5, fontWeight: '800', color: COLORS.emeraldBtn },
  startCalloutArrow: {
    position: 'absolute',
    bottom: -5,
    width: 8,
    height: 8,
    backgroundColor: COLORS.elevated,
    transform: [{ rotate: '45deg' }],
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  stoneOuterRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stoneNextHalo: { backgroundColor: 'rgba(34, 197, 94, 0.22)' },
  stoneCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 4.5,
  },
  stoneDone: { backgroundColor: COLORS.emeraldBtn, borderBottomColor: COLORS.emeraldBtnEdge },
  stoneNext: { backgroundColor: '#22C55E', borderBottomColor: '#15803D' },
  stoneUpcoming: {
    backgroundColor: COLORS.elevated,
    borderWidth: 2,
    borderColor: COLORS.borderDefault,
    borderBottomWidth: 4.5,
    borderBottomColor: COLORS.borderStrong,
  },
  unitNumChip: {
    position: 'absolute',
    bottom: -6,
    backgroundColor: COLORS.elevated,
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  unitNumChipActive: { backgroundColor: COLORS.forestDark, borderColor: COLORS.forestDark },
  unitNumTxt: { fontSize: 10, fontWeight: '800', color: COLORS.inkSecondary },
  unitNumTxtActive: { color: '#FFFFFF' },
  chestMilestone: {
    position: 'absolute',
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chestBadge: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FEF3C7',
    borderWidth: 2,
    borderColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  listChapterSection: { paddingHorizontal: 20, gap: 12 },
  listBannerCard: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: COLORS.elevated,
  },
  listBannerOverlay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  listBannerTitle: { flex: 1, fontSize: 15.5, lineHeight: 22, fontWeight: '800', color: COLORS.ink },
  listChapterTitle: { fontSize: 16.5, lineHeight: 24, fontWeight: '800', color: COLORS.ink },
  listNode: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listNodeDone: { backgroundColor: COLORS.emeraldBtn, borderColor: COLORS.emeraldBtnEdge },
  listNodeNext: { backgroundColor: '#22C55E', borderColor: COLORS.emeraldBtnEdge },
  nodeText: { fontSize: 11, fontWeight: '700', color: COLORS.inkSecondary },
  unitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  unitTitle: { fontSize: 14.5, lineHeight: 20, fontWeight: '700', color: COLORS.ink },
  unitSub: { fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  monoMeta: { fontSize: 12, fontWeight: '700', color: COLORS.inkTertiary, flexShrink: 0 },
  eyebrow: { fontSize: 10.5, fontWeight: '800', letterSpacing: 0.7 },
  heroNative: { fontSize: 15, lineHeight: 22, fontWeight: '600', color: COLORS.inkSecondary },
  chapterDropItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    padding: 14,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
  },
  chapterDropActive: {
    borderColor: COLORS.emeraldBtn,
    backgroundColor: COLORS.foundationsSoft,
  },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(15,41,30,0.42)', justifyContent: 'flex-end' },
  sheet: {
    maxHeight: '86%',
    backgroundColor: COLORS.elevated,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 14,
  },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: COLORS.borderStrong, marginBottom: 4 },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  sheetTitle: { fontSize: 21, lineHeight: 28, fontWeight: '800', color: COLORS.ink, letterSpacing: -0.3 },
  speakBtn: { width: 42, height: 42, borderRadius: 21, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  promptBox: { padding: 15, borderRadius: RADIUS.md, borderWidth: 1, gap: 6 },
  promptQuote: { fontSize: 14.5, color: COLORS.ink, lineHeight: 22, fontWeight: '600' },
  promptEngSub: { fontSize: 12.5, fontStyle: 'italic', color: COLORS.inkTertiary, lineHeight: 18 },
  sheetActions: { flexDirection: 'row', gap: 10, paddingTop: 8, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 46, paddingHorizontal: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderDefault },
  searchItem: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas },
  searchCode: { width: 34, height: 34, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  tileCode: { fontSize: 11.5, fontWeight: '800' },
});
