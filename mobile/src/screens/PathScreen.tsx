import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { AmbientMintGlow, GoalChestSvg, MeadowHorizonSvg } from '../components/BotanicalVisuals';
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
import { UnitBridgeCard } from '../components/UnitBridgeCard';
import { speakText, tapHaptic } from '../core/adapters';
import { LEVEL_1_CHAPTERS, LEVEL_1_UNITS } from '../data/level1';
import type { ChapterId, CurriculumUnit } from '../data/pathTypes';
import {
  getLocalizedChapter,
  getLocalizedUnit,
  getLocalizedUnitOverlay,
} from '../i18n/curriculum/resolveLevel1';
import { useI18n } from '../i18n/I18nContext';
import { COLORS, RADIUS } from '../theme/tokens';
import { resolveChapterColor, ui } from '../theme/ui';

const PLAYABLE = new Set([
  '01', '02', '03', '04', '05', '06', '07', '08',
  '09', '10', '11', '12', '13', '14',
  '15', '16', '17', '18', '19',
  '20', '21', '22', '23', '24', '25', '26',
  '27', '28', '29', '30', '31', '32', '33', '34', '35',
  '36', '37', '38', '39', '40', '41', '42',
  '43', '44', '45', '46', '47', '48',
]);

const UNITS_BY_CHAPTER = new Map<ChapterId, CurriculumUnit[]>();
for (const u of LEVEL_1_UNITS) {
  const list = UNITS_BY_CHAPTER.get(u.chapterId);
  if (list) list.push(u);
  else UNITS_BY_CHAPTER.set(u.chapterId, [u]);
}

const SCREEN_W = Dimensions.get('window').width;
const TRAIL_CENTER_X = Math.max(150, (SCREEN_W - 32) / 2);
const WAVE_OFFSETS = [0, -48, -72, -48, 0, 48, 72, 48];
const NODE_ROW_HEIGHT = 96;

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
  const { t, sourceLang, showNativeHints, speakTarget, speakNative } = useI18n();
  const [filter, setFilter] = useState<ChapterId | 'all'>('all');
  const [chapterModalOpen, setChapterModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selected, setSelected] = useState<CurriculumUnit | null>(null);
  const [query, setQuery] = useState('');

  const doneSet = useMemo(() => new Set(completedCodes), [completedCodes]);
  const currentUnit =
    LEVEL_1_UNITS.find((u) => !doneSet.has(u.code)) ?? LEVEL_1_UNITS[LEVEL_1_UNITS.length - 1];
  const activeChapter =
    LEVEL_1_CHAPTERS.find((c) => c.id === (filter === 'all' ? currentUnit.chapterId : filter)) ??
    LEVEL_1_CHAPTERS[0];
  const activeChapterLoc = getLocalizedChapter(activeChapter, sourceLang, showNativeHints);
  const currentLoc = getLocalizedUnit(currentUnit, sourceLang, showNativeHints);

  const visibleChapters =
    filter === 'all'
      ? LEVEL_1_CHAPTERS
      : LEVEL_1_CHAPTERS.filter((c) => c.id === filter);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LEVEL_1_UNITS.slice(0, 14);
    return LEVEL_1_UNITS.filter((u) => {
      const ov = getLocalizedUnitOverlay(u.code, sourceLang, true);
      return (
        u.code.includes(q) ||
        u.title.toLowerCase().includes(q) ||
        u.subtitle.toLowerCase().includes(q) ||
        (ov ? ov.title.toLowerCase().includes(q) || ov.subtitle.toLowerCase().includes(q) : false)
      );
    }).slice(0, 18);
  }, [query, sourceLang]);

  return (
    <View style={styles.screenRoot}>
      <AmbientMintGlow height={190} />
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
            {/* Dark Forest Chapter Selector Card matching Mockup Screen 3 */}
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
                    {t('pathLevelLabel')} · {activeChapterLoc.shortTitle}
                  </Text>
                  <IconChevronDown size={15} color="#FFFFFF" />
                </View>
                <Text style={styles.chapterHeroTitle} numberOfLines={1}>
                  {t('pathUnitWord')} {currentUnit.code} · {currentLoc.nativeTitle ?? currentUnit.title}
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

            {/* Quick Interactive Simulation Strip */}
            <Pressable
              style={styles.simPillRow}
              onPress={() => {
                tapHaptic('light');
                onLaunchUnitGame('SIM-CAFE');
              }}
            >
              <View style={styles.simDot} />
              <Text style={styles.simPillTitle} numberOfLines={1}>
                {t('interactiveSimTitle')}
              </Text>
              <Text style={styles.simPillSub} numberOfLines={1}>
                {t('interactiveSimBadge')}
              </Text>
              <IconChevronRight size={15} color={COLORS.emeraldBtn} />
            </Pressable>
          </View>
        }
        ListFooterComponent={<MeadowHorizonSvg height={110} />}
        renderItem={({ item: ch }) => {
          const chTheme = resolveChapterColor(ch.id);
          const chLoc = getLocalizedChapter(ch, sourceLang, showNativeHints);
          const list = UNITS_BY_CHAPTER.get(ch.id) ?? [];
          const done = list.filter((u) => doneSet.has(u.code)).length;

          if (viewMode === 'list') {
            return (
              <View style={styles.listChapterSection}>
                <View style={styles.rowBetween}>
                  <Text style={styles.listChapterTitle}>
                    {ch.index}. {chLoc.title}
                  </Text>
                  <Text style={styles.monoMeta}>{done}/{list.length}</Text>
                </View>
                <View style={{ gap: 8 }}>
                  {list.map((unit) => {
                    const isDone = doneSet.has(unit.code);
                    const isNext = unit.code === currentUnit.code && !isDone;
                    const unitLoc = getLocalizedUnit(unit, sourceLang, showNativeHints);
                    return (
                      <Pressable
                        key={unit.code}
                        style={[styles.unitCard, isNext && { borderColor: COLORS.emeraldBtn, backgroundColor: COLORS.foundationsSoft }]}
                        onPress={() => {
                          tapHaptic('light');
                          setSelected(unit);
                        }}
                      >
                        <View style={[styles.listNode, isDone && styles.listNodeDone, isNext && styles.listNodeNext]}>
                          {isDone ? (
                            <IconCheck size={13} color="#FFFFFF" />
                          ) : (
                            <Text style={[styles.nodeText, isNext && { color: '#FFFFFF' }]}>{unit.code}</Text>
                          )}
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.unitTitle}>{unit.title}</Text>
                          <Text style={styles.unitSub} numberOfLines={1}>
                            {unitLoc.nativeTitle ?? unit.subtitle}
                          </Text>
                        </View>
                        <IconChevronRight size={15} color={COLORS.inkMuted} />
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            );
          }

          // Winding S-Curve Stepping-Stone Trail (Screen 3 visual architecture)
          const pathHeight = list.length * NODE_ROW_HEIGHT + 78;
          const points = list.map((_, idx) => ({
            x: TRAIL_CENTER_X + WAVE_OFFSETS[idx % WAVE_OFFSETS.length],
            y: idx * NODE_ROW_HEIGHT + 44,
          }));
          points.push({ x: TRAIL_CENTER_X, y: list.length * NODE_ROW_HEIGHT + 44 });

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

          return (
            <View style={styles.trailChapterWrap}>
              {/* Chapter Section Divider Banner */}
              <View style={styles.chapterDividerRow}>
                <View style={styles.chapterDividerLine} />
                <Text style={styles.chapterDividerText}>
                  {t('pathUnitWord').toUpperCase()} {ch.index} · {chLoc.shortTitle.toUpperCase()} ({done}/{list.length})
                </Text>
                <View style={styles.chapterDividerLine} />
              </View>

              <View style={[styles.trailCanvas, { height: pathHeight }]}>
                <Svg
                  width={SCREEN_W - 32}
                  height={pathHeight}
                  style={StyleSheet.absoluteFill}
                  pointerEvents="none"
                >
                  <Path
                    d={svgPath}
                    fill="none"
                    stroke="#C5DFD0"
                    strokeWidth={8}
                    strokeLinecap="round"
                    strokeDasharray="10 10"
                  />
                </Svg>

                {list.map((unit, idx) => {
                  const pt = points[idx];
                  const isDone = doneSet.has(unit.code);
                  const isNext = unit.code === currentUnit.code && !isDone;
                  const unitLoc = getLocalizedUnit(unit, sourceLang, showNativeHints);
                  const iconVariant = idx % 3;

                  return (
                    <View
                      key={unit.code}
                      style={[
                        styles.stoneSlot,
                        { top: pt.y - 34, left: pt.x - 42 },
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

                      <View style={styles.stoneLabelPill}>
                        <Text style={styles.stoneLabelCode}>{unit.code}</Text>
                        <Text style={styles.stoneLabelTitle} numberOfLines={1}>
                          {unitLoc.nativeTitle ?? unit.title}
                        </Text>
                      </View>
                    </View>
                  );
                })}

                {/* Chapter Milestone Reward Chest */}
                <Pressable
                  onPress={() => {
                    tapHaptic('light');
                    const nextInCh = list.find((u) => !doneSet.has(u.code)) ?? list[0];
                    if (nextInCh) setSelected(nextInCh);
                  }}
                  style={[
                    styles.chestMilestone,
                    {
                      top: points[list.length].y - 30,
                      left: points[list.length].x - 30,
                    },
                  ]}
                >
                  <View style={styles.chestBadge}>
                    <GoalChestSvg size={42} />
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
          <View style={styles.sheet}>
            <View style={styles.handle} />
            <View style={styles.sheetHead}>
              <Text style={styles.listChapterTitle}>{t('pathLevelLabel')}</Text>
              <Pressable onPress={() => setChapterModalOpen(false)} hitSlop={10}>
                <IconClose size={20} color={COLORS.ink} />
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={{ gap: 8, paddingBottom: 14 }}>
              <Pressable
                style={[styles.chapterDropItem, filter === 'all' && styles.chapterDropActive]}
                onPress={() => {
                  tapHaptic('light');
                  setFilter('all');
                  setChapterModalOpen(false);
                }}
              >
                <Text style={styles.unitTitle}>{t('pathFilterAll')} (48 {t('homeLessonsWord')})</Text>
                {filter === 'all' ? <IconCheck size={16} color={COLORS.emeraldBtn} /> : null}
              </Pressable>
              {LEVEL_1_CHAPTERS.map((c) => {
                const cLoc = getLocalizedChapter(c, sourceLang, showNativeHints);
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
                    <View style={{ flex: 1 }}>
                      <Text style={styles.unitTitle}>{c.index}. {cLoc.title}</Text>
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
            const selLoc = getLocalizedUnit(selected, sourceLang, showNativeHints);
            return (
              <View style={styles.sheet}>
                <View style={styles.handle} />
                <View style={styles.sheetHead}>
                  <Text style={[styles.eyebrow, { color: selTheme.fg }]}>
                    {t('pathLessonBadge')} {selected.code}
                  </Text>
                  <Pressable onPress={() => setSelected(null)} hitSlop={10}>
                    <IconClose size={20} color={COLORS.ink} />
                  </Pressable>
                </View>

                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{ gap: 11, paddingBottom: 6 }}
                >
                  <View style={styles.rowBetween}>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text style={styles.sheetTitle}>{selected.title}</Text>
                      {selLoc.nativeTitle && (
                        <Text style={[styles.heroNative, { fontSize: 15, lineHeight: 22 }]}>
                          {selLoc.nativeTitle}
                        </Text>
                      )}
                    </View>
                    <Pressable
                      style={[styles.speakBtn, { backgroundColor: selTheme.bg, borderColor: selTheme.bd }]}
                      onPress={() => {
                        tapHaptic('light');
                        speakTarget(`${selected.title}. ${selected.chatPrompt}`);
                      }}
                    >
                      <IconVolume size={18} color={selTheme.fg} />
                    </Pressable>
                  </View>
                  <Text style={ui.screenSub}>
                    {selLoc.nativeSubtitle ?? selected.subtitle}
                  </Text>

                  <UnitBridgeCard code={selected.code} compact />

                  <Pressable
                    style={[styles.promptBox, { backgroundColor: selTheme.bg, borderColor: selTheme.bd }]}
                    onPress={() =>
                      selLoc.nativeChatPrompt
                        ? speakNative(selLoc.nativeChatPrompt)
                        : speakText(selected.chatPrompt)
                    }
                  >
                    <View style={styles.rowBetween}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <IconMessage size={13} color={selTheme.fg} />
                        <Text style={[styles.eyebrow, { color: selTheme.fg }]}>{t('pathTrySaying')}</Text>
                      </View>
                      {onPracticeInChat && (
                        <Pressable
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
                      “{selLoc.nativeChatPrompt ?? selected.chatPrompt}”
                    </Text>
                    {selLoc.nativeChatPrompt && (
                      <Text style={styles.promptEngSub}>{selected.chatPrompt}</Text>
                    )}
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
                      const target = PLAYABLE.has(selected.code) ? selected.code : null;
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
        <View style={styles.modalBackdrop}>
          <Pressable style={{ flex: 0.2 }} onPress={onCloseSearch} />
          <View style={[styles.sheet, { flex: 0.8 }]}>
            <View style={styles.handle} />
            <View style={styles.sheetHead}>
              <Text style={styles.listChapterTitle}>{t('pathFindLesson')}</Text>
              <Pressable onPress={onCloseSearch} hitSlop={10}>
                <IconClose size={20} color={COLORS.ink} />
              </Pressable>
            </View>
            <View style={styles.searchBar}>
              <IconSearch size={16} color={COLORS.inkTertiary} />
              <TextInput
                style={{ flex: 1, fontSize: 14, color: COLORS.ink }}
                placeholder={t('pathSearchPlaceholder')}
                placeholderTextColor={COLORS.inkMuted}
                value={query}
                onChangeText={setQuery}
                autoFocus
              />
            </View>
            <ScrollView contentContainerStyle={{ gap: 6, paddingBottom: 20 }}>
              {searchResults.map((u) => {
                const uTheme = resolveChapterColor(u.chapterId);
                const uLoc = getLocalizedUnit(u, sourceLang, showNativeHints);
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
                    <View style={{ flex: 1 }}>
                      <Text style={styles.unitTitle}>{u.title}</Text>
                      <Text style={styles.unitSub} numberOfLines={1}>
                        {uLoc.nativeTitle ?? u.subtitle}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  screenRoot: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { paddingTop: 12, paddingBottom: 92 },
  headerBannerWrap: { paddingHorizontal: 16, gap: 10, marginBottom: 8 },
  chapterHeroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.forestDark,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.forestBorder,
    paddingVertical: 13,
    paddingHorizontal: 15,
    gap: 12,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 4,
  },
  chapterSelectorBtn: { flex: 1, gap: 3 },
  levelBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  chapterOverline: { fontSize: 12, lineHeight: 17, fontWeight: '700', color: '#D1FAE5' },
  chapterHeroTitle: { fontSize: 15.5, lineHeight: 22, fontWeight: '800', color: '#FFFFFF' },
  dashedDivider: {
    width: 1,
    height: 34,
    borderLeftWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.28)',
    borderStyle: 'dashed',
  },
  syllabusBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.forestCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  simPillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  simDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.emeraldBtn },
  simPillTitle: { fontSize: 12.5, fontWeight: '800', color: COLORS.ink },
  simPillSub: { flex: 1, fontSize: 11, color: COLORS.inkTertiary },

  trailChapterWrap: { paddingHorizontal: 16, marginTop: 10 },
  chapterDividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  chapterDividerLine: { flex: 1, height: 1, backgroundColor: COLORS.borderSubtle },
  chapterDividerText: { fontSize: 10.5, fontWeight: '800', letterSpacing: 0.7, color: COLORS.inkTertiary },
  trailCanvas: { position: 'relative', width: '100%' },
  stoneSlot: {
    position: 'absolute',
    width: 84,
    alignItems: 'center',
    gap: 4,
  },
  startCallout: {
    position: 'absolute',
    top: -34,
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
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stoneNextHalo: {
    backgroundColor: 'rgba(34, 197, 94, 0.22)',
  },
  stoneCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 4,
  },
  stoneDone: {
    backgroundColor: COLORS.emeraldBtn,
    borderBottomColor: COLORS.emeraldBtnEdge,
  },
  stoneNext: {
    backgroundColor: '#22C55E',
    borderBottomColor: '#15803D',
  },
  stoneUpcoming: {
    backgroundColor: COLORS.elevated,
    borderWidth: 2,
    borderColor: COLORS.borderDefault,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.borderStrong,
  },
  stoneLabelPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    maxWidth: 108,
  },
  stoneLabelCode: { fontSize: 10, fontWeight: '800', color: COLORS.emeraldBtn },
  stoneLabelTitle: { fontSize: 10, fontWeight: '600', color: COLORS.ink, flexShrink: 1 },
  chestMilestone: {
    position: 'absolute',
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chestBadge: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FEF3C7',
    borderWidth: 2,
    borderColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  listChapterSection: { paddingHorizontal: 16, marginTop: 14, gap: 8 },
  listChapterTitle: { fontSize: 16.5, lineHeight: 24, fontWeight: '800', color: COLORS.ink },
  listNode: {
    width: 32,
    height: 32,
    borderRadius: 16,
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
    gap: 10,
    padding: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  unitTitle: { fontSize: 14.5, lineHeight: 20, fontWeight: '700', color: COLORS.ink },
  unitSub: { fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  monoMeta: { fontSize: 11.5, fontWeight: '700', color: COLORS.inkTertiary },
  eyebrow: { fontSize: 10.5, fontWeight: '800', letterSpacing: 0.7 },
  heroNative: { fontSize: 14.5, lineHeight: 22, fontWeight: '600', color: COLORS.inkSecondary },
  chapterDropItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    padding: 13,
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
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 22,
    gap: 12,
  },
  handle: { alignSelf: 'center', width: 38, height: 4, borderRadius: 2, backgroundColor: COLORS.borderStrong, marginBottom: 4 },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sheetTitle: { fontSize: 21, lineHeight: 28, fontWeight: '800', color: COLORS.ink, letterSpacing: -0.3 },
  speakBtn: { width: 42, height: 42, borderRadius: 21, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  promptBox: { padding: 14, borderRadius: RADIUS.md, borderWidth: 1, gap: 6 },
  promptQuote: { fontSize: 14.5, color: COLORS.ink, lineHeight: 22, fontWeight: '600' },
  promptEngSub: { fontSize: 12.5, fontStyle: 'italic', color: COLORS.inkTertiary, lineHeight: 18 },
  sheetActions: { flexDirection: 'row', gap: 10, paddingTop: 6, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 44, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderDefault },
  searchItem: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas },
  searchCode: { width: 32, height: 32, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  tileCode: { fontSize: 11.5, fontWeight: '800' },
});
