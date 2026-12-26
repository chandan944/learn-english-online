import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  IconCheck,
  IconChevronRight,
  IconClose,
  IconMessage,
  IconPlay,
  IconSearch,
  IconVolume,
} from '../components/Icons';
import { speakText, tapHaptic } from '../core/adapters';
import { UnitBridgeCard } from '../components/UnitBridgeCard';
import { getLocalizedChapter, getLocalizedUnit, getLocalizedUnitOverlay } from '../i18n/curriculum/resolveLevel1';
import { useI18n } from '../i18n/I18nContext';
import { Unit20SceneBanner } from '../components/TownVisuals';
import { Unit36SceneBanner } from '../components/Chapter6Visuals';
import { Unit48SceneBanner } from '../components/Chapter7Visuals';
import { CafeBannerSvg } from './games/CafeSimulation';
import { LEVEL_1_CHAPTERS, LEVEL_1_UNITS } from '../data/level1';
import type { ChapterId, CurriculumUnit } from '../data/pathTypes';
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

const HERO_ART = require('../../assets/illustrations/hero-welcome.jpg');
const UNIT01_ART = require('../../assets/illustrations/unit01-intro.jpg');
const CH2_ART = require('../../assets/illustrations/ch2-routines.jpg');
const CH3_ART = require('../../assets/illustrations/ch3-questions.jpg');
const CH5_ART = require('../../assets/illustrations/ch5-home-food.jpg');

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
  const [selected, setSelected] = useState<CurriculumUnit | null>(null);
  const [query, setQuery] = useState('');

  const doneSet = useMemo(() => new Set(completedCodes), [completedCodes]);
  const currentUnit =
    LEVEL_1_UNITS.find((u) => !doneSet.has(u.code)) ?? LEVEL_1_UNITS[LEVEL_1_UNITS.length - 1];
  const currentLoc = getLocalizedUnit(currentUnit, sourceLang, showNativeHints);
  const currentTheme = resolveChapterColor(currentUnit.chapterId);
  const pct = Math.round((doneSet.size / LEVEL_1_UNITS.length) * 100);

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
    <>
      <FlatList
        style={{ flex: 1 }}
        data={visibleChapters}
        keyExtractor={(ch) => ch.id}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        initialNumToRender={2}
        maxToRenderPerBatch={2}
        windowSize={3}
        removeClippedSubviews
        ListHeaderComponent={
          <View style={{ gap: 16 }}>
            {/* Next Lesson Hero Card */}
            <View style={styles.heroCardOuter}>
              <Image source={HERO_ART} style={styles.heroArt} resizeMode="cover" />
              <View style={styles.hero}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.eyebrow, { color: currentTheme.fg }]}>{t('nextLesson')}</Text>
                  <Pressable
                    style={styles.speakMini}
                    onPress={() => {
                      tapHaptic('light');
                      speakTarget(currentUnit.title);
                    }}
                  >
                    <IconVolume size={15} color={currentTheme.fg} />
                    <Text style={[styles.speakMiniTxt, { color: currentTheme.fg }]}>{t('listen')}</Text>
                  </Pressable>
                </View>
                <View style={{ gap: 2 }}>
                  <Text style={styles.heroTitle}>{currentUnit.title}</Text>
                  {currentLoc.nativeTitle && (
                    <Text style={styles.heroNative}>{currentLoc.nativeTitle}</Text>
                  )}
                </View>
                <View style={styles.track}>
                  <View
                    style={[
                      styles.trackFill,
                      {
                        backgroundColor: currentTheme.fg,
                        width: `${Math.max(pct, doneSet.size > 0 ? 4 : 3)}%`,
                      },
                    ]}
                  />
                </View>
                <Pressable
                  style={ui.btnPrimary}
                  onPress={() => {
                    tapHaptic('light');
                    if (PLAYABLE.has(currentUnit.code)) onLaunchUnitGame(currentUnit.code);
                    else setSelected(currentUnit);
                  }}
                >
                  <IconPlay size={13} color={COLORS.inkInverse} />
                  <Text style={ui.btnPrimaryText}>{t('startLesson')} {currentUnit.code}</Text>
                </Pressable>
              </View>
            </View>

            {/* Real-World Conversation Simulation (1 Scenario) */}
            <Pressable
              style={[
                styles.simBannerCard,
                doneSet.has('SIM-CAFE') && { borderColor: COLORS.foundations },
              ]}
              onPress={() => {
                tapHaptic('light');
                onLaunchUnitGame('SIM-CAFE');
              }}
            >
              <CafeBannerSvg height={74} />
              <View style={styles.simBannerBody}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[styles.eyebrow, { color: COLORS.foundations }]}>
                    {t('interactiveSimBadge')}
                  </Text>
                  <Text style={styles.unitTitle}>{t('interactiveSimTitle')}</Text>
                  <Text style={styles.unitSub} numberOfLines={1}>
                    {t('interactiveSimSub')}
                  </Text>
                </View>
                <IconChevronRight size={17} color={COLORS.foundations} />
              </View>
            </Pressable>

            {/* Simple Chapter Filter */}
            <View style={styles.controls}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipsRow}
              >
                <Pressable
                  style={[ui.chip, filter === 'all' && ui.chipActive]}
                  onPress={() => {
                    tapHaptic('light');
                    setFilter('all');
                  }}
                >
                  <Text style={[ui.chipText, filter === 'all' && ui.chipTextActive]}>{t('pathFilterAll')}</Text>
                </Pressable>
                {LEVEL_1_CHAPTERS.map((ch) => {
                  const chTheme = resolveChapterColor(ch.id);
                  const chLoc = getLocalizedChapter(ch, sourceLang, showNativeHints);
                  const active = filter === ch.id;
                  return (
                    <Pressable
                      key={ch.id}
                      style={[ui.chip, active && ui.chipActive]}
                      onPress={() => {
                        tapHaptic('light');
                        setFilter(active ? 'all' : ch.id);
                      }}
                    >
                      <View style={[styles.dot, { backgroundColor: chTheme.fg }]} />
                      <Text style={[ui.chipText, active && ui.chipTextActive]}>
                        {chLoc.shortTitle}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          </View>
        }
        renderItem={({ item: ch }) => {
          const chTheme = resolveChapterColor(ch.id);
          const chLoc = getLocalizedChapter(ch, sourceLang, showNativeHints);
          const list = UNITS_BY_CHAPTER.get(ch.id) ?? [];
          const done = list.filter((u) => doneSet.has(u.code)).length;
          return (
            <View style={styles.chapterSection}>
              <View style={styles.chapterArtWrap}>
                {ch.id === 'foundations' && <Image source={UNIT01_ART} style={styles.chapterArtImg} resizeMode="cover" />}
                {ch.id === 'routines' && <Image source={CH2_ART} style={styles.chapterArtImg} resizeMode="cover" />}
                {ch.id === 'questions' && <Image source={CH3_ART} style={styles.chapterArtImg} resizeMode="cover" />}
                {ch.id === 'town' && <Unit20SceneBanner height={82} />}
                {ch.id === 'home' && <Image source={CH5_ART} style={styles.chapterArtImg} resizeMode="cover" />}
                {ch.id === 'hobbies' && <Unit36SceneBanner height={82} />}
                {ch.id === 'abilities' && <Unit48SceneBanner height={82} />}
              </View>
              <View style={styles.rowBetween}>
                <View style={{ flex: 1, gap: 1 }}>
                  <Text style={styles.chapterTitle}>{ch.index}. {chLoc.title}</Text>
                  {sourceLang !== 'en' && showNativeHints && (
                    <Text style={styles.chapterEngSub}>{ch.title}</Text>
                  )}
                </View>
                <Text style={styles.monoMeta}>{done}/{list.length}</Text>
              </View>
              <View style={styles.chapterTrack}>
                <View
                  style={[
                    styles.trackFill,
                    { backgroundColor: chTheme.fg, width: `${(done / Math.max(1, list.length)) * 100}%` },
                  ]}
                />
              </View>

              <View style={{ gap: 8 }}>
                {list.map((unit) => {
                  const isDone = doneSet.has(unit.code);
                  const isNext = unit.code === currentUnit.code && !isDone;
                  const unitLoc = getLocalizedUnit(unit, sourceLang, showNativeHints);
                  return (
                    <Pressable
                      key={unit.code}
                      style={styles.railRow}
                      onPress={() => {
                        tapHaptic('light');
                        setSelected(unit);
                      }}
                    >
                      <View
                        style={[
                          styles.node,
                          isDone && { backgroundColor: chTheme.bg, borderColor: chTheme.fg },
                          isNext && { backgroundColor: chTheme.fg, borderColor: chTheme.fg },
                        ]}
                      >
                        {isDone ? (
                          <IconCheck size={13} color={chTheme.fg} />
                        ) : (
                          <Text style={[styles.nodeText, isNext && { color: '#FFFFFF' }]}>
                            {unit.code}
                          </Text>
                        )}
                      </View>
                      <View
                        style={[
                          styles.unitCard,
                          isNext && { borderColor: chTheme.bd, backgroundColor: chTheme.bg },
                        ]}
                      >
                        <View style={{ flex: 1 }}>
                          <Text style={styles.unitTitle}>{unit.title}</Text>
                          {unitLoc.nativeTitle ? (
                            <Text style={styles.unitNative} numberOfLines={1}>
                              {unitLoc.nativeTitle}
                            </Text>
                          ) : (
                            <Text style={styles.unitSub} numberOfLines={1}>
                              {unit.subtitle}
                            </Text>
                          )}
                        </View>
                        <Pressable
                          style={styles.soundTap}
                          onPress={() => {
                            tapHaptic('light');
                            speakTarget(unit.title);
                          }}
                          hitSlop={8}
                        >
                          <IconVolume size={15} color={chTheme.fg} />
                        </Pressable>
                        <IconChevronRight size={15} color={COLORS.inkMuted} />
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          );
        }}
      />

      {/* Simple Lesson Preview Sheet */}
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
              <Text style={styles.chapterTitle}>{t('pathFindLesson')}</Text>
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
    </>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 28, gap: 18 },
  heroCardOuter: { borderRadius: RADIUS.xl, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.borderSubtle, backgroundColor: COLORS.elevated },
  simBannerCard: { borderRadius: RADIUS.xl, overflow: 'hidden', borderWidth: 1.5, borderColor: COLORS.foundationsBorder, backgroundColor: COLORS.elevated },
  simBannerBody: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 },
  heroArt: { width: '100%', height: 158 },
  hero: { padding: 15, gap: 10 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  eyebrow: { fontSize: 10.5, fontWeight: '700', letterSpacing: 0.7 },
  speakMini: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  speakMiniTxt: { fontSize: 12, fontWeight: '700' },
  monoMeta: { fontSize: 11.5, fontWeight: '600', color: COLORS.inkTertiary },
  heroTitle: { fontSize: 21, fontWeight: '700', letterSpacing: -0.4, color: COLORS.ink },
  heroNative: { fontSize: 14.5, lineHeight: 22, fontWeight: '600', color: COLORS.inkSecondary },
  track: { height: 5, borderRadius: RADIUS.pill, backgroundColor: 'rgba(23,23,20,0.08)', overflow: 'hidden' },
  chapterTrack: { height: 3, borderRadius: RADIUS.pill, backgroundColor: COLORS.muted, overflow: 'hidden', marginVertical: 8 },
  trackFill: { height: '100%', borderRadius: RADIUS.pill },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  chipsRow: { gap: 6, paddingRight: 8 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  modeSwitch: { flexDirection: 'row', padding: 3, borderRadius: RADIUS.sm, backgroundColor: COLORS.subtle, borderWidth: 1, borderColor: COLORS.borderSubtle },
  modeBtn: { width: 30, height: 26, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  modeBtnActive: { backgroundColor: COLORS.elevated },
  chapterSection: { gap: 2 },
  chapterArtWrap: { height: 82, borderRadius: RADIUS.lg, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.borderSubtle, marginBottom: 6 },
  chapterArtImg: { width: '100%', height: 82 },
  chapterTitle: { fontSize: 16.5, lineHeight: 24, fontWeight: '700', color: COLORS.ink, letterSpacing: -0.2 },
  chapterEngSub: { fontSize: 11.5, fontWeight: '600', color: COLORS.inkTertiary },
  railRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  node: { width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
  nodeText: { fontSize: 11, fontWeight: '700', color: COLORS.inkSecondary },
  unitCard: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 9, padding: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  soundTap: { width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.canvas, alignItems: 'center', justifyContent: 'center' },
  unitTitle: { fontSize: 15, lineHeight: 21, fontWeight: '600', color: COLORS.ink },
  unitNative: { fontSize: 13, lineHeight: 20, fontWeight: '500', color: COLORS.inkSecondary, marginTop: 2 },
  unitSub: { fontSize: 12.5, lineHeight: 18, color: COLORS.inkSecondary, marginTop: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { width: '48.6%', padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 6 },
  tileCode: { fontSize: 11.5, fontWeight: '700' },
  tileTitle: { fontSize: 13.5, fontWeight: '600', color: COLORS.ink, lineHeight: 19 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(23,23,20,0.36)', justifyContent: 'flex-end' },
  sheet: { maxHeight: '86%', backgroundColor: COLORS.elevated, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 22, gap: 12 },
  handle: { alignSelf: 'center', width: 38, height: 4, borderRadius: 2, backgroundColor: COLORS.borderStrong, marginBottom: 4 },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sheetTitle: { fontSize: 22, fontWeight: '700', color: COLORS.ink, letterSpacing: -0.4 },
  speakBtn: { width: 42, height: 42, borderRadius: 21, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  promptBox: { padding: 14, borderRadius: RADIUS.md, borderWidth: 1, gap: 6 },
  promptQuote: { fontSize: 14.5, color: COLORS.ink, lineHeight: 22, fontWeight: '500' },
  promptEngSub: { fontSize: 12.5, fontStyle: 'italic', color: COLORS.inkTertiary, lineHeight: 18 },
  sheetActions: { flexDirection: 'row', gap: 10, paddingTop: 6, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 44, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderDefault },
  searchItem: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas },
  searchCode: { width: 32, height: 32, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
