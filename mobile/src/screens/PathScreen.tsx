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
import {
  IconCheck,
  IconChevronDown,
  IconChevronRight,
  IconClose,
  IconMessage,
  IconPlay,
  IconSearch,
  IconSyllabus,
  IconVolume,
} from '../components/Icons';
import {
  EpisodeVisualArt,
  MechanicTagChip,
} from '../components/path/EpisodeVisualArt';
import { FormulaJigsawStrip } from '../components/path/GrammarVisualLabs';
import { speakText, tapHaptic } from '../core/adapters';
import { GRAMMAR_120_CHAPTERS, GRAMMAR_120_UNITS } from '../data/path120';
import { PATH_CHAPTER_BANNERS } from '../data/path120/pathArt';
import type { GrammarLevelUnit } from '../data/path120/types';
import type { GrammarChapterId } from '../data/pathTypes';
import {
  getLocalizedGrammarChapter,
  getLocalizedPath120Unit,
} from '../i18n/curriculum/resolvePath120';
import { useI18n } from '../i18n/I18nContext';
import { CEFR_PALETTE, COLORS, FONTS, RADIUS } from '../theme/tokens';
import { resolveChapterColor, ui } from '../theme/ui';

const UNITS_BY_CHAPTER = new Map<GrammarChapterId, GrammarLevelUnit[]>();
for (const u of GRAMMAR_120_UNITS) {
  const list = UNITS_BY_CHAPTER.get(u.chapterId);
  if (list) list.push(u);
  else UNITS_BY_CHAPTER.set(u.chapterId, [u]);
}

// Geometry in renderItem adapts S-curve offsets cleanly to trailWidth so nodes & cards never collide
const NODE_ROW_HEIGHT = 132;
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
  const trailWidth = Math.max(280, winW - 36);
  const trailCenterX = trailWidth / 2;

  const { t, sourceLang, showNativeHints, nativeTextStyle, speakTarget } = useI18n();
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
      <AmbientMintGlow height={210} />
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
            {/* Dark Botanical Hero Selector Card */}
            <View style={styles.chapterHeroCard}>
              <Pressable
                style={styles.chapterSelectorBtn}
                onPress={() => {
                  tapHaptic('light');
                  setChapterModalOpen(true);
                }}
              >
                <View style={styles.heroLeftRow}>
                  <EpisodeVisualArt visual={currentUnit.heroVisual} size={46} borderRadius={14} />
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <View style={styles.levelBadgeRow}>
                      <Text style={styles.chapterOverline}>
                        {t('pathLevelLabel')} · {activeChapter.cefrRange} · {completed120Count}/120
                      </Text>
                      <IconChevronDown size={14} color="#FFFFFF" />
                    </View>
                    <Text style={[styles.chapterHeroTitle, nativeTextStyle]} numberOfLines={2}>
                      {currentUnit.code} · {currentLoc?.title ?? currentUnit.title}
                    </Text>
                  </View>
                </View>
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

            {/* Real-World Conversation Shortcut Card */}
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
          const bannerSrc = PATH_CHAPTER_BANNERS[ch.id];

          if (viewMode === 'list') {
            return (
              <View style={styles.listChapterSection}>
                <View style={[styles.listBannerCard, { borderColor: chTheme.bd }]}>
                  <Image source={bannerSrc} style={styles.chapterHeroImg} resizeMode="cover" />
                  <View style={styles.listBannerOverlay}>
                    <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                      <Text style={[styles.chapterArtKicker, { color: chTheme.fg }]}>
                        {t('pathUnitWord').toUpperCase()} {ch.index} · {ch.cefrRange}
                      </Text>
                      <Text style={[styles.listBannerTitle, nativeTextStyle]} numberOfLines={2}>
                        {chLoc.title}
                      </Text>
                    </View>
                    <View style={[styles.chapterProgressPill, { backgroundColor: chTheme.bg, borderColor: chTheme.bd }]}>
                      <Text style={[styles.chapterProgressTxt, { color: chTheme.fg }]}>{done}/{list.length}</Text>
                    </View>
                  </View>
                </View>

                <View style={{ gap: 10 }}>
                  {list.map((unit) => {
                    const isDone = doneSet.has(unit.code);
                    const isNext = unit.code === currentUnit.code && !isDone;
                    const unitLoc = getLocalizedPath120Unit(unit, sourceLang, showNativeHints);
                    const cefrCol = CEFR_PALETTE[unit.cefr];
                    return (
                      <Pressable
                        key={unit.code}
                        style={[
                          styles.unitCard,
                          isNext && { borderColor: chTheme.fg, backgroundColor: chTheme.bg },
                        ]}
                        onPress={() => {
                          tapHaptic('light');
                          setSelected(unit);
                        }}
                      >
                        <View style={styles.listArtWrap}>
                          <EpisodeVisualArt visual={unit.heroVisual} size={52} borderRadius={14} />
                          {isDone ? (
                            <View style={styles.listDoneMiniBadge}>
                              <IconCheck size={10} color="#FFFFFF" strokeWidth={2.8} />
                            </View>
                          ) : null}
                        </View>
                        <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                            <Text style={[styles.monoCodePill, { color: chTheme.fg }]}>{unit.code}</Text>
                            <View style={[styles.cefrMiniBadge, { backgroundColor: cefrCol.bg, borderColor: cefrCol.bd }]}>
                              <Text style={[styles.cefrMiniTxt, { color: cefrCol.fg }]}>{unit.cefr}</Text>
                            </View>
                            <MechanicTagChip mechanic={unit.mechanic} />
                          </View>
                          <Text style={[styles.unitTitle, { flexShrink: 1 }]} numberOfLines={1}>
                            {unit.title}
                          </Text>
                          <Text style={[styles.unitSub, nativeTextStyle]} numberOfLines={2}>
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

          // Storybook Biome Winding S-Curve Trail with Unique Illustrated Medallions + Adjacent Episode Cards
          const pathHeight = list.length * NODE_ROW_HEIGHT + 110;
          const nodeMargin = Math.max(46, Math.min(76, Math.round(trailWidth * 0.2)));
          const waveShape = [-1, -1.08, -0.92, 1, 1.08, 0.92, 1, -0.94];
          const points = list.map((_, idx) => {
            const wv = waveShape[idx % waveShape.length];
            const rawX =
              wv < 0
                ? nodeMargin + (Math.abs(wv) - 1) * 14
                : trailWidth - nodeMargin - (Math.abs(wv) - 1) * 14;
            return {
              x: Math.round(Math.max(44, Math.min(trailWidth - 44, rawX))),
              y: idx * NODE_ROW_HEIGHT + 66,
            };
          });
          points.push({ x: Math.round(trailCenterX), y: list.length * NODE_ROW_HEIGHT + 56 });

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
              {/* Unique Panoramic Illustrated Chapter Artwork Banner */}
              <View style={[styles.chapterArtCard, { borderColor: chTheme.bd }]}>
                <Image source={bannerSrc} style={styles.chapterHeroImg} resizeMode="cover" />
                <View style={styles.chapterArtScrim}>
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <Text style={[styles.chapterArtKicker, { color: chTheme.fg }]}>
                      {t('pathUnitWord').toUpperCase()} {ch.index} · {ch.cefrRange} · {ch.unitRange}
                    </Text>
                    <Text style={[styles.chapterArtTitle, nativeTextStyle]} numberOfLines={2}>
                      {chLoc.title}
                    </Text>
                    <Text style={[styles.chapterArtSummary, nativeTextStyle]} numberOfLines={2}>
                      {chLoc.summary}
                    </Text>
                  </View>
                  <View style={[styles.chapterProgressPill, { backgroundColor: chTheme.bg, borderColor: chTheme.bd }]}>
                    <Text style={[styles.chapterProgressTxt, { color: chTheme.fg }]}>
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
                  {/* Chapter-Tinted Winding Track + Dashed Centerline */}
                  <Path
                    d={svgPath}
                    fill="none"
                    stroke={chTheme.bg}
                    strokeWidth={26}
                    strokeLinecap="round"
                  />
                  <Path
                    d={svgPath}
                    fill="none"
                    stroke={chTheme.bd}
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeDasharray="10 12"
                  />
                </Svg>

                {/* Scenic Biome Props tucked cleanly below alternating card outer shoulders */}
                {list.map((_, idx) => {
                  if (idx % 2 === 1 || idx === nextIdxInCh) return null;
                  const pt = points[idx];
                  const propKind = BIOME_CYCLE[(ch.index + idx) % BIOME_CYCLE.length];
                  const nodeOnLeft = pt.x <= trailCenterX;
                  const propSize = 48;
                  const propLeft = nodeOnLeft ? trailWidth - propSize - 6 : 6;
                  return (
                    <View
                      key={`prop-${idx}`}
                      pointerEvents="none"
                      style={[
                        styles.biomeProp,
                        { top: pt.y + 44, left: propLeft, width: propSize, height: propSize },
                      ]}
                    >
                      <PathBiomePropSvg kind={propKind} size={propSize} />
                    </View>
                  );
                })}

                {list.map((unit, idx) => {
                  const pt = points[idx];
                  const isDone = doneSet.has(unit.code);
                  const isNext = unit.code === currentUnit.code && !isDone;
                  const unitLoc = getLocalizedPath120Unit(unit, sourceLang, showNativeHints);
                  const cefrCol = CEFR_PALETTE[unit.cefr];

                  // Guarantee strict non-overlapping 12px gutter between 80px medallion and callout card
                  const cardOnRight = pt.x <= trailCenterX;
                  const gutter = 12;
                  const cardLeft = cardOnRight ? Math.round(pt.x + 40 + gutter) : 4;
                  const cardWidth = Math.max(
                    136,
                    cardOnRight ? Math.round(trailWidth - cardLeft - 4) : Math.round(pt.x - 40 - gutter - 4)
                  );

                  return (
                    <React.Fragment key={unit.code}>
                      {/* Alternating Adjacent Episode Title + Tag Pill Card */}
                      <Pressable
                        onPress={() => {
                          tapHaptic('light');
                          setSelected(unit);
                        }}
                        style={[
                          styles.episodeCalloutCard,
                          {
                            top: pt.y - 38,
                            left: cardLeft,
                            width: cardWidth,
                            minHeight: 76,
                            justifyContent: 'center',
                            borderColor: isNext ? chTheme.fg : isDone ? COLORS.foundationsBorder : COLORS.borderSubtle,
                          },
                          isNext && { backgroundColor: chTheme.bg },
                        ]}
                      >
                        <View style={styles.calloutTopRow}>
                          <Text style={[styles.calloutCode, { color: chTheme.fg }]}>{unit.code}</Text>
                          <View style={[styles.cefrMiniBadge, { backgroundColor: cefrCol.bg, borderColor: cefrCol.bd }]}>
                            <Text style={[styles.cefrMiniTxt, { color: cefrCol.fg }]}>{unit.cefr}</Text>
                          </View>
                          <MechanicTagChip mechanic={unit.mechanic} />
                        </View>
                        <Text style={[styles.calloutTitle, nativeTextStyle]} numberOfLines={2}>
                          {unitLoc?.title ?? unit.title}
                        </Text>
                      </Pressable>

                      {/* Unique Illustrated Circular Episode Medallion */}
                      <View
                        style={[
                          styles.stoneBox,
                          { top: pt.y - 40, left: pt.x - 40 },
                        ]}
                      >
                        {isNext ? (
                          <View style={[styles.startCallout, { borderColor: chTheme.bd }]}>
                            <Text style={[styles.startCalloutText, { color: chTheme.fg }]}>
                              {t('pathStartBubble')}
                            </Text>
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
                            isNext && { backgroundColor: `${chTheme.fg}29` },
                          ]}
                        >
                          <View
                            style={[
                              styles.stoneCircle,
                              isDone
                                ? styles.stoneDone
                                : isNext
                                  ? { backgroundColor: chTheme.fg, borderColor: chTheme.fg, borderBottomColor: COLORS.forestDark }
                                  : { backgroundColor: '#FFFFFF', borderColor: chTheme.bd, borderBottomColor: chTheme.fg },
                            ]}
                          >
                            <EpisodeVisualArt
                              visual={unit.heroVisual}
                              size={52}
                              borderRadius={26}
                              style={{ borderWidth: 0 }}
                            />
                          </View>

                          {/* Corner Completion Star/Check Badge so artwork stays visible */}
                          {isDone ? (
                            <View style={styles.doneCornerBadge}>
                              <IconCheck size={12} color="#FFFFFF" strokeWidth={3} />
                            </View>
                          ) : null}
                        </Pressable>

                        <View
                          style={[
                            styles.unitNumChip,
                            { borderColor: isNext ? chTheme.fg : COLORS.borderSubtle },
                            isNext && { backgroundColor: chTheme.fg },
                          ]}
                        >
                          <Text style={[styles.unitNumTxt, isNext && styles.unitNumTxtActive]}>
                            {String(unit.num).padStart(2, '0')}
                          </Text>
                        </View>
                      </View>
                    </React.Fragment>
                  );
                })}

                {/* Peeking Pip Mascot perched near Active Next Step */}
                {nextIdxInCh >= 0 ? (() => {
                  const pt = points[nextIdxInCh];
                  const showOnLeft = pt.x > trailCenterX;
                  const pipSize = 44;
                  const pipLeft = showOnLeft ? Math.max(0, pt.x - 42) : Math.min(trailWidth - pipSize, pt.x + 20);
                  return (
                    <View
                      pointerEvents="none"
                      style={[
                        styles.guidePipSlot,
                        { top: pt.y + 30, left: pipLeft, width: pipSize, height: pipSize },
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
                const cTheme = resolveChapterColor(c.id);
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
                    <Image
                      source={PATH_CHAPTER_BANNERS[c.id]}
                      style={{ width: 58, height: 38, borderRadius: 10 }}
                      resizeMode="cover"
                    />
                    <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                      <Text style={[styles.unitTitle, nativeTextStyle]}>
                        {c.index}. {cLoc.title} ({c.cefrRange})
                      </Text>
                      <Text style={[styles.unitSub, nativeTextStyle]} numberOfLines={2}>
                        {cLoc.summary}
                      </Text>
                    </View>
                    <Text style={[styles.monoMeta, { color: cTheme.fg }]}>{cDone}/{list.length}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Rich Unit Preview Bottom Sheet */}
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
            const cefrCol = CEFR_PALETTE[selected.cefr];
            const isDone = doneSet.has(selected.code);
            const selLoc = getLocalizedPath120Unit(selected, sourceLang, showNativeHints);
            return (
              <View style={[styles.sheet, { paddingBottom: Math.max(24, insets.bottom + 12) }]}>
                <View style={styles.handle} />
                <View style={styles.sheetHead}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, minWidth: 0, flexWrap: 'wrap' }}>
                    <Text style={[styles.eyebrow, { color: selTheme.fg }]}>
                      {t('pathLessonBadge')} {selected.code}
                    </Text>
                    <View style={[styles.cefrMiniBadge, { backgroundColor: cefrCol.bg, borderColor: cefrCol.bd }]}>
                      <Text style={[styles.cefrMiniTxt, { color: cefrCol.fg }]}>{selected.cefr}</Text>
                    </View>
                    <MechanicTagChip mechanic={selected.mechanic} />
                    <Text style={styles.monoMeta}>{selected.pdfPages}</Text>
                  </View>
                  <Pressable onPress={() => setSelected(null)} hitSlop={10}>
                    <IconClose size={20} color={COLORS.ink} />
                  </Pressable>
                </View>

                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{ gap: 12, paddingBottom: 8 }}
                >
                  <View style={styles.rowBetween}>
                    <EpisodeVisualArt visual={selected.heroVisual} size={72} borderRadius={18} />
                    <View style={{ flex: 1, minWidth: 0, gap: 3 }}>
                      <Text style={styles.sheetTitle}>{selected.title}</Text>
                      {selLoc ? (
                        <Text style={[styles.heroNative, nativeTextStyle]}>{selLoc.title}</Text>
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

                  <FormulaJigsawStrip tiles={selected.formulaTiles} />

                  <View style={styles.rulePreviewBox}>
                    <Text style={styles.rulePreviewTxt}>{selected.ruleSummary}</Text>
                    {selLoc?.bridgeNote ? (
                      <Text style={[styles.ruleBridgeTxt, nativeTextStyle]}>{selLoc.bridgeNote}</Text>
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
                    style={[ui.btnSecondary, { flex: 0.42 }]}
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
                    style={[ui.btnPrimary, { flex: 0.58, backgroundColor: selTheme.fg, borderBottomColor: COLORS.forestDark }]}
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
                style={{ flex: 1, fontFamily: FONTS.sans, fontSize: 14, color: COLORS.ink, paddingVertical: 0 }}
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
                    <EpisodeVisualArt visual={u.heroVisual} size={46} borderRadius={12} />
                    <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <Text style={[styles.tileCode, { color: uTheme.fg }]}>{u.code}</Text>
                        <MechanicTagChip mechanic={u.mechanic} />
                      </View>
                      <Text style={styles.unitTitle}>{u.title} ({u.cefr})</Text>
                      <Text style={[styles.unitSub, nativeTextStyle]} numberOfLines={2}>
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
  cefrMiniTxt: { fontFamily: FONTS.monoBold, fontSize: 9.5, color: COLORS.inkSecondary },
  rulePreviewBox: {
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 12,
    gap: 5,
  },
  rulePreviewTxt: { fontFamily: FONTS.sans, fontSize: 13, lineHeight: 19, color: COLORS.inkBody },
  ruleBridgeTxt: { fontFamily: FONTS.sansSemi, fontSize: 12, lineHeight: 17, color: COLORS.foundations },
  screenRoot: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { paddingTop: 14, paddingBottom: 32, gap: 20 },
  headerBannerWrap: { paddingHorizontal: 18, gap: 12 },
  chapterHeroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.forestDark,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.forestBorder,
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 10,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 4,
  },
  chapterSelectorBtn: { flex: 1, minWidth: 0 },
  heroLeftRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  levelBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  chapterOverline: { flexShrink: 1, fontFamily: FONTS.monoBold, fontSize: 10.5, lineHeight: 15, color: '#9CE7C1' },
  chapterHeroTitle: { fontFamily: FONTS.display, fontSize: 16, lineHeight: 21, color: '#FFFFFF' },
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
  simPillTitle: { fontFamily: FONTS.sansExtra, fontSize: 14, lineHeight: 19, color: COLORS.inkHeading },
  simPillSub: { fontFamily: FONTS.sans, fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary },

  trailChapterWrap: { paddingHorizontal: 18, gap: 12 },
  chapterArtCard: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1.5,
    backgroundColor: COLORS.elevated,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  chapterHeroImg: { width: '100%', height: 112 },
  chapterArtScrim: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: COLORS.elevated,
  },
  chapterArtKicker: { fontFamily: FONTS.monoBold, fontSize: 10, letterSpacing: 0.6 },
  chapterArtTitle: { fontFamily: FONTS.display, fontSize: 17.5, lineHeight: 23, color: COLORS.inkHeading },
  chapterArtSummary: { fontFamily: FONTS.sans, fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary },
  chapterProgressPill: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    flexShrink: 0,
  },
  chapterProgressTxt: { fontFamily: FONTS.monoBold, fontSize: 12 },

  trailCanvas: { position: 'relative' },
  biomeProp: { position: 'absolute', opacity: 0.92 },
  guidePipSlot: { position: 'absolute' },
  episodeCalloutCard: {
    position: 'absolute',
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.md,
    borderWidth: 1.3,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 4,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  calloutTopRow: { flexDirection: 'row', alignItems: 'center', gap: 5, flexWrap: 'wrap' },
  calloutCode: { fontFamily: FONTS.monoBold, fontSize: 10.5 },
  calloutTitle: { fontFamily: FONTS.sansBold, fontSize: 12, lineHeight: 16, color: COLORS.inkHeading },

  stoneBox: {
    position: 'absolute',
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startCallout: {
    position: 'absolute',
    top: -30,
    backgroundColor: COLORS.elevated,
    paddingHorizontal: 11,
    paddingVertical: 3.5,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    alignItems: 'center',
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    zIndex: 5,
  },
  startCalloutText: { fontFamily: FONTS.sansExtra, fontSize: 11 },
  startCalloutArrow: {
    position: 'absolute',
    bottom: -4.5,
    width: 7,
    height: 7,
    backgroundColor: COLORS.elevated,
    transform: [{ rotate: '45deg' }],
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  stoneOuterRing: {
    width: 78,
    height: 78,
    borderRadius: 39,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  stoneCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 2,
    borderBottomWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  stoneDone: {
    backgroundColor: '#FFFFFF',
    borderColor: COLORS.emeraldBtn,
    borderBottomColor: COLORS.emeraldBtnEdge,
  },
  doneCornerBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.emeraldBtn,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitNumChip: {
    position: 'absolute',
    bottom: -5,
    backgroundColor: COLORS.elevated,
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
  },
  unitNumTxt: { fontFamily: FONTS.monoBold, fontSize: 9.5, color: COLORS.inkSecondary },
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

  listChapterSection: { paddingHorizontal: 18, gap: 12 },
  listBannerCard: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1.5,
    backgroundColor: COLORS.elevated,
  },
  listBannerOverlay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  listBannerTitle: { flex: 1, fontFamily: FONTS.display, fontSize: 16.5, lineHeight: 22, color: COLORS.inkHeading },
  listChapterTitle: { fontFamily: FONTS.display, fontSize: 18, lineHeight: 24, color: COLORS.inkHeading },
  listArtWrap: { position: 'relative' },
  listDoneMiniBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.emeraldBtn,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  monoCodePill: { fontFamily: FONTS.monoBold, fontSize: 11 },
  unitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  unitTitle: { fontFamily: FONTS.sansBold, fontSize: 14.5, lineHeight: 20, color: COLORS.inkHeading },
  unitSub: { fontFamily: FONTS.sans, fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  monoMeta: { fontFamily: FONTS.monoBold, fontSize: 11.5, color: COLORS.inkTertiary, flexShrink: 0 },
  eyebrow: { fontFamily: FONTS.monoBold, fontSize: 10.5, letterSpacing: 0.7 },
  heroNative: { fontFamily: FONTS.sansBold, fontSize: 14.5, lineHeight: 21, color: COLORS.inkSecondary },
  chapterDropItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    padding: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
  },
  chapterDropActive: {
    borderColor: COLORS.emeraldBtn,
    backgroundColor: COLORS.foundationsSoft,
  },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(15,41,30,0.44)', justifyContent: 'flex-end' },
  sheet: {
    maxHeight: '88%',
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
  sheetTitle: { fontFamily: FONTS.display, fontSize: 21, lineHeight: 27, color: COLORS.inkHeading, letterSpacing: -0.2 },
  speakBtn: { width: 42, height: 42, borderRadius: 21, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  promptBox: { padding: 15, borderRadius: RADIUS.md, borderWidth: 1, gap: 6 },
  promptQuote: { fontFamily: FONTS.sansSemi, fontSize: 14.5, color: COLORS.inkHeading, lineHeight: 22 },
  promptEngSub: { fontFamily: FONTS.sans, fontSize: 12.5, fontStyle: 'italic', color: COLORS.inkTertiary, lineHeight: 18 },
  sheetActions: { flexDirection: 'row', gap: 10, paddingTop: 8, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 46, paddingHorizontal: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderDefault },
  searchItem: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas },
  tileCode: { fontFamily: FONTS.monoBold, fontSize: 11.5 },
});
