import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { MediaImage } from '../MediaImage';
import { OfflinePackBar } from '../OfflinePackBar';
import {
  IconArrowLeft,
  IconCheck,
  IconChevronRight,
  IconClose,
  IconPlay,
  IconRefresh,
  IconSearch,
  IconVolume,
} from '../Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import {
  getKidsDictChapter,
  getKidsDictChaptersBySection,
  getKidsDictMediaPathsForChapter,
  getKidsDictMediaPathsForSection,
  getKidsDictSection,
  KIDS_DICT_CHAPTERS,
  KIDS_DICT_SECTIONS,
  searchKidsDictItems,
  type KidsDictItem,
  type KidsDictSectionId,
} from '../../data/kidsDict';
import {
  resolveKidsDictChapterTitle,
  resolveKidsDictSectionLocale,
  resolveKidsDictUi,
  resolveKidsDictWordGloss,
} from '../../i18n/curriculum/kidsDict.localized';
import { useI18n } from '../../i18n/I18nContext';
import { COLORS, FONTS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

export const KidsDictHubSectionShowcase: React.FC<{
  layout?: 'carousel' | 'grid';
  onOpenSection: (sectionId: KidsDictSectionId) => void;
  onOpenChapter: (opts: {
    code: string;
    fromSectionId?: KidsDictSectionId;
    initialPage?: number;
    initialItemId?: string;
  }) => void;
}> = ({ layout = 'carousel', onOpenSection, onOpenChapter }) => {
  const { width: winW } = useWindowDimensions();
  const gridCardW = Math.floor((winW - 40 - 10) / 2);
  const {
    sourceLang: activeLang,
    showNativeHints: showHints,
    showTranslit,
    nativeTextStyle,
  } = useI18n();
  const loc = useMemo(() => resolveKidsDictUi(activeLang), [activeLang]);
  const [query, setQuery] = useState('');

  const trimmed = query.trim();
  const searchHits = useMemo(() => {
    if (trimmed.length < 2) return [];
    return searchKidsDictItems(trimmed, 24);
  }, [trimmed]);

  const matchingChapters = useMemo(() => {
    if (trimmed.length < 2) return [];
    const q = trimmed.toLowerCase();
    return KIDS_DICT_CHAPTERS.filter((ch) => {
      const locTitle = resolveKidsDictChapterTitle(ch.code, ch.title, activeLang, showHints);
      return (
        ch.title.toLowerCase().includes(q) ||
        locTitle.toLowerCase().includes(q)
      );
    }).slice(0, 6);
  }, [trimmed, activeLang, showHints]);

  const firstThumbBySection = useMemo(() => {
    const map = new Map<KidsDictSectionId, string>();
    for (const ch of KIDS_DICT_CHAPTERS) {
      if (!map.has(ch.sectionId)) map.set(ch.sectionId, ch.thumb);
    }
    return map;
  }, []);

  return (
    <View style={{ gap: 12 }}>
      <View style={[ui.card, styles.showcaseCard]}>
        <View style={styles.rowBetween}>
          <View style={styles.kickerPill}>
            <Text style={styles.kickerPillText}>{loc.hubBannerKicker}</Text>
          </View>
          <View style={styles.countChip}>
            <Text style={styles.countChipText}>10,200+ {loc.wordsWord}</Text>
          </View>
        </View>

        <View style={{ gap: 3 }}>
          <Text style={styles.heroHeading}>{loc.hubBannerTitle}</Text>
          <Text style={styles.heroSub}>{loc.hubBannerSub}</Text>
        </View>

        <View style={styles.searchBar}>
          <IconSearch size={16} color={COLORS.town} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={loc.searchPlaceholder}
            placeholderTextColor={COLORS.inkMuted}
            style={styles.searchInput}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
          {query.length > 0 ? (
            <Pressable
              onPress={() => setQuery('')}
              style={styles.clearBtn}
              hitSlop={8}
            >
              <IconClose size={14} color={COLORS.inkSecondary} />
            </Pressable>
          ) : null}
        </View>

        {trimmed.length >= 2 ? (
          <View style={styles.searchResultsWrap}>
            {matchingChapters.map((ch) => {
              const title = resolveKidsDictChapterTitle(ch.code, ch.title, activeLang, showHints);
              return (
                <Pressable
                  key={`ch-${ch.code}`}
                  onPress={() => {
                    tapHaptic('light');
                    onOpenChapter({ code: ch.code, fromSectionId: ch.sectionId });
                  }}
                  style={styles.searchRow}
                >
                  <MediaImage cdnPath={ch.thumb} size={46} borderRadius={10} />
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <Text style={styles.searchRowTitle} numberOfLines={1}>
                      Ch. {ch.num} · {title}
                    </Text>
                    <Text style={styles.searchRowSub} numberOfLines={1}>
                      {ch.itemCount} {loc.wordsWord} · {ch.previewWords.slice(0, 3).join(', ')}
                    </Text>
                  </View>
                  <IconChevronRight size={16} color={COLORS.inkMuted} />
                </Pressable>
              );
            })}

            {searchHits.map((hit) => {
              const gloss = showHints
                ? resolveKidsDictWordGloss(hit.item.clean, activeLang, showTranslit)
                : null;
              const chTitle = resolveKidsDictChapterTitle(
                hit.chapterCode,
                hit.chapterTitle,
                activeLang,
                showHints
              );
              return (
                <Pressable
                  key={`${hit.chapterCode}-${hit.item.id}`}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(hit.item.clean);
                    onOpenChapter({
                      code: hit.chapterCode,
                      fromSectionId: hit.sectionId,
                      initialPage: hit.platePage,
                      initialItemId: hit.item.id,
                    });
                  }}
                  style={styles.searchRow}
                >
                  <MediaImage
                    cdnPath={hit.item.img ?? hit.plateImg}
                    size={46}
                    borderRadius={10}
                  />
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <Text style={styles.searchRowTitle} numberOfLines={1}>
                      {hit.item.word}
                    </Text>
                    <Text style={[styles.searchRowSub, nativeTextStyle]} numberOfLines={1}>
                      {gloss ? `${gloss} · ` : ''}Ch. {hit.chapterNum} {chTitle}
                    </Text>
                  </View>
                  <IconVolume size={16} color={COLORS.town} />
                </Pressable>
              );
            })}

            {matchingChapters.length === 0 && searchHits.length === 0 ? (
              <Text style={styles.emptySearchText}>{loc.searchEmpty}</Text>
            ) : null}
          </View>
        ) : null}
      </View>

      <View style={{ gap: 10 }}>
        <Text style={styles.sectionCapsLabel}>{loc.sectionsLabel}</Text>
        {layout === 'grid' ? (
          <View style={styles.sectionGridWrap}>
            {KIDS_DICT_SECTIONS.map((sec) => {
              const secLoc = resolveKidsDictSectionLocale(sec.id, activeLang, {
                title: sec.title,
                subtitle: sec.subtitle,
              });
              const coverThumb = firstThumbBySection.get(sec.id);
              return (
                <Pressable
                  key={sec.id}
                  onPress={() => {
                    tapHaptic('light');
                    onOpenSection(sec.id);
                  }}
                  style={[
                    styles.sectionGridCard,
                    { width: gridCardW, backgroundColor: sec.soft, borderColor: sec.color },
                  ]}
                >
                  <MediaImage
                    cdnPath={coverThumb}
                    width={gridCardW - 22}
                    height={92}
                    borderRadius={12}
                    contentFit="cover"
                  />
                  <View style={{ gap: 3, width: '100%' }}>
                    <Text style={styles.sectionCardTitle} numberOfLines={2}>
                      {showHints ? secLoc.title : sec.title}
                    </Text>
                    <Text style={styles.sectionCardMeta} numberOfLines={1}>
                      {sec.chapterCount} {loc.chaptersWord} · {sec.itemCount} {loc.wordsWord}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        ) : (
          <FlatList
            horizontal
            data={KIDS_DICT_SECTIONS}
            keyExtractor={(s) => s.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 10, paddingVertical: 2 }}
            initialNumToRender={5}
            maxToRenderPerBatch={5}
            windowSize={5}
            renderItem={({ item: sec }) => {
              const secLoc = resolveKidsDictSectionLocale(sec.id, activeLang, {
                title: sec.title,
                subtitle: sec.subtitle,
              });
              const coverThumb = firstThumbBySection.get(sec.id);
              return (
                <Pressable
                  onPress={() => {
                    tapHaptic('light');
                    onOpenSection(sec.id);
                  }}
                  style={[
                    styles.sectionHubCard,
                    { backgroundColor: sec.soft, borderColor: sec.color },
                  ]}
                >
                  <MediaImage
                    cdnPath={coverThumb}
                    width={136}
                    height={78}
                    borderRadius={10}
                    contentFit="cover"
                  />
                  <View style={{ gap: 2, width: '100%' }}>
                    <Text style={styles.sectionCardTitle} numberOfLines={2}>
                      {showHints ? secLoc.title : sec.title}
                    </Text>
                    <Text style={styles.sectionCardMeta} numberOfLines={1}>
                      {sec.chapterCount} {loc.chaptersWord} · {sec.itemCount} {loc.wordsWord}
                    </Text>
                  </View>
                </Pressable>
              );
            }}
          />
        )}
      </View>
    </View>
  );
};

export const KidsDictSectionView: React.FC<{
  sectionId: KidsDictSectionId;
  onOpenChapter: (code: string) => void;
}> = ({ sectionId, onOpenChapter }) => {
  const { sourceLang: activeLang, showNativeHints: showHints } = useI18n();
  const loc = useMemo(() => resolveKidsDictUi(activeLang), [activeLang]);
  const [filterText, setFilterText] = useState('');

  const section = getKidsDictSection(sectionId);
  const chapters = useMemo(
    () => getKidsDictChaptersBySection(sectionId),
    [sectionId]
  );
  const sectionPaths = useMemo(
    () => getKidsDictMediaPathsForSection(sectionId),
    [sectionId]
  );

  const secLoc = section
    ? resolveKidsDictSectionLocale(section.id, activeLang, {
        title: section.title,
        subtitle: section.subtitle,
      })
    : { title: 'Dictionary', subtitle: '' };

  const filteredChapters = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return chapters;
    return chapters.filter((ch) => {
      const t = resolveKidsDictChapterTitle(ch.code, ch.title, activeLang, showHints).toLowerCase();
      return (
        ch.title.toLowerCase().includes(q) ||
        t.includes(q) ||
        ch.previewWords.some((w) => w.toLowerCase().includes(q))
      );
    });
  }, [chapters, filterText, activeLang, showHints]);

  if (!section) return null;

  return (
    <FlatList
      style={styles.flexScreen}
      data={filteredChapters}
      keyExtractor={(c) => c.code}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <View style={{ gap: 12, marginBottom: 4 }}>
          <View
            style={[
              ui.card,
              {
                borderColor: section.color,
                backgroundColor: section.soft,
                gap: 10,
              },
            ]}
          >
            <View style={styles.rowBetween}>
              <Text style={[ui.kicker, { color: section.color }]}>
                {section.chapterCount} {loc.chaptersWord} · {section.itemCount} {loc.wordsWord}
              </Text>
            </View>
            <Text style={styles.heroHeading}>
              {showHints ? secLoc.title : section.title}
            </Text>
            <Text style={styles.heroSub}>
              {showHints ? secLoc.subtitle : section.subtitle}
            </Text>
            <OfflinePackBar
              packId={`kids-dict-${section.id}`}
              label={`${loc.offlineSectionPrefix}: ${showHints ? secLoc.title : section.title}`}
              paths={sectionPaths}
              accentColor={section.color}
            />
          </View>

          <View style={styles.searchBar}>
            <IconSearch size={16} color={section.color} />
            <TextInput
              value={filterText}
              onChangeText={setFilterText}
              placeholder={loc.searchPlaceholder}
              placeholderTextColor={COLORS.inkMuted}
              style={styles.searchInput}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {filterText.length > 0 ? (
              <Pressable onPress={() => setFilterText('')} style={styles.clearBtn}>
                <IconClose size={14} color={COLORS.inkSecondary} />
              </Pressable>
            ) : null}
          </View>
        </View>
      }
      renderItem={({ item: ch }) => {
        const chTitle = resolveKidsDictChapterTitle(ch.code, ch.title, activeLang, showHints);
        return (
          <Pressable
            onPress={() => {
              tapHaptic('light');
              onOpenChapter(ch.code);
            }}
            style={styles.chapterRowCard}
          >
            <MediaImage
              cdnPath={ch.thumb}
              width={72}
              height={72}
              borderRadius={12}
              contentFit="cover"
            />
            <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
              <View style={styles.rowBetween}>
                <View style={[styles.chNumBadge, { backgroundColor: section.soft }]}>
                  <Text style={[styles.chNumText, { color: section.color }]}>
                    Ch. {ch.num}
                  </Text>
                </View>
                <Text style={styles.chMetaRight}>
                  {ch.itemCount} {loc.wordsWord}
                </Text>
              </View>
              <Text style={styles.chapterTitle} numberOfLines={2}>
                {chTitle}
              </Text>
              {ch.previewWords.length > 0 ? (
                <Text style={styles.chapterPreviewWords} numberOfLines={1}>
                  {ch.previewWords.join(' · ')}
                </Text>
              ) : null}
            </View>
            <IconChevronRight size={17} color={COLORS.inkMuted} />
          </Pressable>
        );
      }}
    />
  );
};

type ChapterExploreMode = 'explore' | 'spot' | 'cards';

function pickSpotTargets(items: KidsDictItem[], maxCount = 7): KidsDictItem[] {
  // Prefer crisp short labels nicely spaced across the plate so pins don't overlap on targets
  const candidates = items.filter((it) => it.clean.length >= 2 && it.clean.length <= 36);
  const chosen: KidsDictItem[] = [];
  for (const cand of candidates) {
    const tooClose = chosen.some(
      (c) => Math.hypot(c.xPct - cand.xPct, c.yPct - cand.yPct) < 0.08
    );
    if (!tooClose) chosen.push(cand);
    if (chosen.length >= maxCount) break;
  }
  if (chosen.length < Math.min(4, candidates.length)) {
    for (const cand of candidates) {
      if (!chosen.some((c) => c.id === cand.id)) chosen.push(cand);
      if (chosen.length >= Math.min(maxCount, candidates.length)) break;
    }
  }
  return chosen;
}

export const KidsDictChapterView: React.FC<{
  code: string;
  initialPage?: number;
  initialItemId?: string;
  onOpenChapter: (code: string) => void;
}> = (props) => (
  <KidsDictChapterInner
    key={`${props.code}:${props.initialPage ?? ''}:${props.initialItemId ?? ''}`}
    {...props}
  />
);

const KidsDictChapterInner: React.FC<{
  code: string;
  initialPage?: number;
  initialItemId?: string;
  onOpenChapter: (code: string) => void;
}> = ({ code, initialPage, initialItemId, onOpenChapter }) => {
  const { width: winW } = useWindowDimensions();
  const {
    sourceLang: activeLang,
    showNativeHints: showHints,
    showTranslit,
    nativeTextStyle,
  } = useI18n();
  const loc = useMemo(() => resolveKidsDictUi(activeLang), [activeLang]);

  const chapter = useMemo(() => getKidsDictChapter(code), [code]);
  const section = useMemo(
    () => (chapter ? getKidsDictSection(chapter.sectionId) : undefined),
    [chapter]
  );
  const chapterPaths = useMemo(
    () => getKidsDictMediaPathsForChapter(code),
    [code]
  );

  const initialPlateIdx = useMemo(() => {
    if (!chapter || !initialPage) return 0;
    const idx = chapter.plates.findIndex((p) => p.page === initialPage);
    return idx >= 0 ? idx : 0;
  }, [chapter, initialPage]);

  const initialSelectedIdx = useMemo(() => {
    if (!chapter || !initialItemId) return 0;
    const items = chapter.plates[initialPlateIdx]?.items ?? [];
    const idx = items.findIndex((it) => it.id === initialItemId);
    return idx >= 0 ? idx : 0;
  }, [chapter, initialPlateIdx, initialItemId]);

  const [plateIdx, setPlateIdx] = useState(initialPlateIdx);
  const [mode, setMode] = useState<ChapterExploreMode>('explore');
  const [showPins, setShowPins] = useState(true);
  const [selectedIdx, setSelectedIdx] = useState(initialSelectedIdx);

  // Spot game state
  const [spotSeed, setSpotSeed] = useState(1);
  const [spotRoundIdx, setSpotRoundIdx] = useState(0);
  const [spotScore, setSpotScore] = useState(0);
  const [spotWrongId, setSpotWrongId] = useState<string | null>(null);
  const [spotMatchedId, setSpotMatchedId] = useState<string | null>(null);
  const spotTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (spotTimerRef.current) clearTimeout(spotTimerRef.current);
    };
  }, []);

  const plates = useMemo(() => chapter?.plates ?? [], [chapter]);
  const currentPlate = plates[plateIdx] ?? plates[0];
  const plateItems = useMemo(() => currentPlate?.items ?? [], [currentPlate]);
  const selectedItem = plateItems[selectedIdx] ?? plateItems[0];

  const spotQueue = useMemo(() => {
    if (plateItems.length < 3) return [];
    const rotated = [
      ...plateItems.slice((spotSeed * 3) % plateItems.length),
      ...plateItems.slice(0, (spotSeed * 3) % plateItems.length),
    ];
    return pickSpotTargets(rotated, Math.min(7, rotated.length));
  }, [plateItems, spotSeed]);

  const spotDone = mode === 'spot' && spotQueue.length > 0 && spotRoundIdx >= spotQueue.length;
  const spotTarget = spotDone ? undefined : spotQueue[spotRoundIdx];

  // Auto-speak Spot target cleanly when round changes
  useEffect(() => {
    if (mode === 'spot' && spotTarget && !spotDone) {
      speakText(spotTarget.clean);
    }
  }, [mode, spotTarget, spotDone]);

  const chapterMetaIdx = useMemo(
    () => KIDS_DICT_CHAPTERS.findIndex((c) => c.code === code),
    [code]
  );
  const prevChapterMeta = chapterMetaIdx > 0 ? KIDS_DICT_CHAPTERS[chapterMetaIdx - 1] : null;
  const nextChapterMeta =
    chapterMetaIdx >= 0 && chapterMetaIdx < KIDS_DICT_CHAPTERS.length - 1
      ? KIDS_DICT_CHAPTERS[chapterMetaIdx + 1]
      : null;

  if (!chapter || !currentPlate) return null;

  const accent = section?.color ?? COLORS.town;
  const softBg = section?.soft ?? COLORS.townSoft;
  const chTitle = resolveKidsDictChapterTitle(chapter.code, chapter.title, activeLang, showHints);

  const plateW = Math.min(Math.max(260, winW - 44), 520);
  const plateH = Math.round(plateW * (currentPlate.aspect || 1.1953));

  const croppedCardItems = plateItems.filter((it) => !!it.img);
  const diagramOnlyItems = plateItems.filter((it) => !it.img);
  const cardTileW = Math.floor((Math.max(260, winW - 40) - 10) / 2);

  const selectPin = (idx: number) => {
    const it = plateItems[idx];
    if (!it) return;
    tapHaptic('light');
    if (mode === 'spot' && spotTarget && !spotDone) {
      if (spotMatchedId) return;
      if (it.id === spotTarget.id) {
        tapHaptic('success');
        setSpotScore((s) => s + 1);
        setSpotMatchedId(it.id);
        setSpotWrongId(null);
        speakText(it.clean);
        spotTimerRef.current = setTimeout(() => {
          setSpotMatchedId(null);
          setSpotRoundIdx((r) => r + 1);
        }, 780);
      } else {
        tapHaptic('light');
        setSpotWrongId(it.id);
        speakText(it.clean);
      }
      return;
    }
    setSelectedIdx(idx);
    speakText(it.clean);
  };

  const selectedGloss =
    selectedItem && showHints
      ? resolveKidsDictWordGloss(selectedItem.clean, activeLang, showTranslit)
      : null;

  const spotTargetGloss =
    spotTarget && showHints
      ? resolveKidsDictWordGloss(spotTarget.clean, activeLang, showTranslit)
      : null;

  return (
    <ScrollView
      style={styles.flexScreen}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Chapter Info & Offline Pack Card */}
      <View style={[ui.card, { borderColor: accent, backgroundColor: softBg, gap: 10 }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <MediaImage
            cdnPath={chapter.thumb}
            size={62}
            borderRadius={12}
            contentFit="cover"
          />
          <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
            <Text style={[ui.kicker, { color: accent }]}>
              Ch. {chapter.num} · {plateItems.length} {loc.wordsWord}
            </Text>
            <Text style={styles.heroHeading} numberOfLines={2}>
              {chTitle}
            </Text>
          </View>
        </View>
        <OfflinePackBar
          packId={`kids-dict-ch-${chapter.code}`}
          label={`${loc.offlineChapterPrefix}: ${chTitle}`}
          paths={chapterPaths}
          accentColor={accent}
        />
      </View>

      {/* Multi-plate page selector */}
      {plates.length > 1 ? (
        <View style={styles.plateTabsRow}>
          {plates.map((p, idx) => {
            const active = idx === plateIdx;
            return (
              <Pressable
                key={p.page}
                onPress={() => {
                  tapHaptic('light');
                  setPlateIdx(idx);
                  setSelectedIdx(0);
                  setSpotRoundIdx(0);
                  setSpotScore(0);
                  setSpotMatchedId(null);
                  setSpotWrongId(null);
                }}
                style={[
                  styles.platePill,
                  active && { backgroundColor: accent, borderColor: accent },
                ]}
              >
                <Text
                  style={[styles.platePillText, active && { color: '#FFFFFF' }]}
                >
                  {loc.pagesWord} {idx + 1} (p.{p.page})
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      {/* Mode Switcher */}
      <View style={styles.modeRow}>
        {(
          [
            { id: 'explore', label: loc.exploreMode },
            { id: 'spot', label: loc.spotMode },
            { id: 'cards', label: loc.cardsMode },
          ] as { id: ChapterExploreMode; label: string }[]
        ).map((m) => {
          const active = mode === m.id;
          return (
            <Pressable
              key={m.id}
              onPress={() => {
                tapHaptic('light');
                setMode(m.id);
                if (m.id === 'spot') {
                  setShowPins(true);
                  setSpotRoundIdx(0);
                  setSpotScore(0);
                  setSpotMatchedId(null);
                  setSpotWrongId(null);
                }
              }}
              style={[
                styles.modeBtn,
                active && { backgroundColor: accent, borderColor: accent },
              ]}
            >
              <Text
                style={[styles.modeBtnText, active && { color: '#FFFFFF' }]}
                numberOfLines={1}
              >
                {m.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* EXPLORE OR SPOT MODE */}
      {(mode === 'explore' || mode === 'spot') && (
        <View style={{ gap: 12 }}>
          {mode === 'spot' && (
            <View style={[ui.card, { borderColor: accent, gap: 10 }]}>
              {spotDone ? (
                <View style={{ alignItems: 'center', gap: 10, paddingVertical: 6 }}>
                  <IconCheck size={28} color={accent} />
                  <Text style={styles.heroHeading}>{loc.spotWonTitle}</Text>
                  <Text style={styles.heroSub}>
                    {loc.spotScoreWord}: {spotScore} / {spotQueue.length} · {loc.spotWonSub}
                  </Text>
                  <Pressable
                    onPress={() => {
                      setSpotSeed((s) => s + 1);
                      setSpotRoundIdx(0);
                      setSpotScore(0);
                      setSpotMatchedId(null);
                      setSpotWrongId(null);
                    }}
                    style={[ui.btnPrimary, { backgroundColor: accent }]}
                  >
                    <IconRefresh size={14} color="#FFFFFF" />
                    <Text style={ui.btnPrimaryText}>{loc.spotPlayAgain}</Text>
                  </Pressable>
                </View>
              ) : spotTarget ? (
                <View style={{ gap: 8 }}>
                  <View style={styles.rowBetween}>
                    <Text style={[ui.kicker, { color: accent }]}>
                      {spotRoundIdx + 1} {loc.spotRoundOf} {spotQueue.length} · {loc.spotScoreWord}: {spotScore}
                    </Text>
                    <Pressable
                      onPress={() => speakText(spotTarget.clean)}
                      style={[styles.hearPill, { borderColor: accent, backgroundColor: softBg }]}
                    >
                      <IconVolume size={15} color={accent} />
                      <Text style={[styles.hearPillText, { color: accent }]}>
                        {loc.speakBtn}
                      </Text>
                    </Pressable>
                  </View>
                  <Text style={styles.spotPromptSub}>{loc.spotPromptPrefix}</Text>
                  <Text style={[styles.spotTargetWord, { color: accent }]}>
                    {spotTarget.word}
                  </Text>
                  {spotTargetGloss ? (
                    <Text style={[styles.spotTargetGloss, nativeTextStyle]}>{spotTargetGloss}</Text>
                  ) : null}
                </View>
              ) : (
                <Text style={styles.heroSub}>{loc.spotTooFewPins}</Text>
              )}
            </View>
          )}

          {mode === 'explore' && (
            <View style={styles.rowBetween}>
              <Text style={styles.tapHelperTxt}>{loc.tapPinHint}</Text>
              <Pressable
                onPress={() => {
                  tapHaptic('light');
                  setShowPins((v) => !v);
                }}
                style={styles.pinTogglePill}
              >
                <Text style={styles.pinToggleText}>
                  {showPins ? loc.pinsHide : loc.pinsShow} ({plateItems.length})
                </Text>
              </Pressable>
            </View>
          )}

          {/* Scene Plate + Interactive Pins */}
          <View style={styles.plateFrame}>
            <View style={{ width: plateW, height: plateH, position: 'relative' }}>
              <MediaImage
                cdnPath={currentPlate.img}
                width={plateW}
                height={plateH}
                contentFit="contain"
                borderRadius={12}
              />
              {showPins &&
                plateItems.map((it, idx) => {
                  const isSel = mode === 'explore' && idx === selectedIdx;
                  const isMatched = mode === 'spot' && it.id === spotMatchedId;
                  const isWrong = mode === 'spot' && it.id === spotWrongId;
                  const pinDiameter = isSel || isMatched ? 26 : 19;
                  const left = Math.max(
                    2,
                    Math.min(
                      plateW - pinDiameter - 2,
                      Math.round(it.xPct * plateW - pinDiameter / 2)
                    )
                  );
                  const top = Math.max(
                    2,
                    Math.min(
                      plateH - pinDiameter - 2,
                      Math.round(it.yPct * plateH - pinDiameter / 2)
                    )
                  );
                  const bg = isMatched
                    ? '#16A34A'
                    : isWrong
                    ? '#DC2626'
                    : isSel
                    ? accent
                    : 'rgba(15, 41, 30, 0.78)';
                  return (
                    <Pressable
                      key={it.id}
                      onPress={() => selectPin(idx)}
                      hitSlop={6}
                      style={[
                        styles.pinDot,
                        {
                          left,
                          top,
                          width: pinDiameter,
                          height: pinDiameter,
                          borderRadius: pinDiameter / 2,
                          backgroundColor: bg,
                          borderColor: isSel || isMatched ? '#FFFFFF' : 'rgba(255,255,255,0.88)',
                          borderWidth: isSel || isMatched ? 2.2 : 1.3,
                          zIndex: isSel || isMatched ? 20 : 2,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.pinDotNum,
                          (isSel || isMatched) && { fontSize: 10 },
                        ]}
                      >
                        {idx + 1}
                      </Text>
                    </Pressable>
                  );
                })}
            </View>
          </View>

          {/* Selected Word Spotlight Card (Explore Mode) */}
          {mode === 'explore' && selectedItem && (
            <View style={[ui.card, { borderColor: accent, gap: 10 }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <MediaImage
                  cdnPath={selectedItem.img ?? currentPlate.img}
                  size={74}
                  borderRadius={12}
                  backgroundColor={COLORS.canvas}
                />
                <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <View style={[styles.chNumBadge, { backgroundColor: softBg }]}>
                      <Text style={[styles.chNumText, { color: accent }]}>
                        #{selectedIdx + 1} / {plateItems.length}
                      </Text>
                    </View>
                    {selectedItem.pos ? (
                      <View style={styles.posBadge}>
                        <Text style={styles.posBadgeText}>{selectedItem.pos}</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.selectedWordTitle}>{selectedItem.word}</Text>
                  {selectedGloss ? (
                    <Text style={[styles.selectedGlossText, nativeTextStyle, { color: accent }]}>
                      {selectedGloss}
                    </Text>
                  ) : null}
                </View>
              </View>

              <View style={styles.flashControlsRow}>
                <Pressable
                  onPress={() =>
                    selectPin((selectedIdx - 1 + plateItems.length) % plateItems.length)
                  }
                  style={styles.stepPinBtn}
                >
                  <IconArrowLeft size={16} color={COLORS.ink} />
                </Pressable>
                <Pressable
                  onPress={() => {
                    tapHaptic('light');
                    speakText(selectedItem.clean);
                  }}
                  style={[ui.btnPrimary, { flex: 1, minHeight: 42, backgroundColor: accent }]}
                >
                  <IconVolume size={16} color="#FFFFFF" />
                  <Text style={ui.btnPrimaryText}>{loc.speakBtn}</Text>
                </Pressable>
                <Pressable
                  onPress={() => selectPin((selectedIdx + 1) % plateItems.length)}
                  style={styles.stepPinBtn}
                >
                  <IconChevronRight size={16} color={COLORS.ink} />
                </Pressable>
              </View>
            </View>
          )}
        </View>
      )}

      {/* PICTURE CARDS GRID MODE */}
      {mode === 'cards' && (
        <View style={{ gap: 14 }}>
          {croppedCardItems.length > 0 ? (
            <View style={{ gap: 8 }}>
              <Text style={styles.sectionCapsLabel}>
                {loc.allCardsTitle} ({croppedCardItems.length})
              </Text>
              <View style={styles.cardsGrid}>
                {croppedCardItems.map((it) => {
                  const g = showHints
                    ? resolveKidsDictWordGloss(it.clean, activeLang, showTranslit)
                    : null;
                  return (
                    <Pressable
                      key={it.id}
                      onPress={() => {
                        tapHaptic('light');
                        speakText(it.clean);
                      }}
                      style={[styles.gridCard, { width: cardTileW }]}
                    >
                      <MediaImage
                        cdnPath={it.img}
                        size={Math.max(88, cardTileW - 24)}
                        borderRadius={10}
                        contentFit="contain"
                      />
                      <Text style={styles.gridCardWord} numberOfLines={2}>
                        {it.word}
                      </Text>
                      {g ? (
                        <Text style={[styles.gridCardGloss, nativeTextStyle, { color: accent }]} numberOfLines={2}>
                          {g}
                        </Text>
                      ) : null}
                      <View style={[styles.miniSpeakBadge, { backgroundColor: softBg }]}>
                        <IconVolume size={12} color={accent} />
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ) : null}

          {diagramOnlyItems.length > 0 ? (
            <View style={{ gap: 8 }}>
              <Text style={styles.sectionCapsLabel}>
                {loc.diagramLabelsTitle} ({diagramOnlyItems.length})
              </Text>
              <View style={styles.chipWrap}>
                {diagramOnlyItems.map((it) => {
                  const g = showHints
                    ? resolveKidsDictWordGloss(it.clean, activeLang, showTranslit)
                    : null;
                  return (
                    <Pressable
                      key={it.id}
                      onPress={() => {
                        tapHaptic('light');
                        speakText(it.clean);
                      }}
                      style={[styles.diagramChip, { borderColor: accent }]}
                    >
                      <IconVolume size={13} color={accent} />
                      <View style={{ flexShrink: 1 }}>
                        <Text style={styles.diagramChipWord}>{it.word}</Text>
                        {g ? (
                          <Text style={[styles.diagramChipGloss, nativeTextStyle, { color: accent }]}>
                            {g}
                          </Text>
                        ) : null}
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ) : null}
        </View>
      )}

      {/* Prev / Next Chapter Bar */}
      <View style={styles.navFooterRow}>
        <Pressable
          disabled={!prevChapterMeta}
          onPress={() => {
            if (prevChapterMeta) {
              tapHaptic('light');
              onOpenChapter(prevChapterMeta.code);
            }
          }}
          style={[
            ui.btnSecondary,
            styles.navHalfBtn,
            !prevChapterMeta && { opacity: 0.4 },
          ]}
        >
          <IconArrowLeft size={14} color={COLORS.ink} />
          <Text style={[ui.btnSecondaryText, { flexShrink: 1 }]} numberOfLines={1}>
            {loc.prevChapter}
          </Text>
        </Pressable>

        <Pressable
          disabled={!nextChapterMeta}
          onPress={() => {
            if (nextChapterMeta) {
              tapHaptic('light');
              onOpenChapter(nextChapterMeta.code);
            }
          }}
          style={[
            ui.btnPrimary,
            styles.navHalfBtn,
            { backgroundColor: accent },
            !nextChapterMeta && { opacity: 0.4 },
          ]}
        >
          <Text style={[ui.btnPrimaryText, { flexShrink: 1 }]} numberOfLines={1}>
            {loc.nextChapter}
          </Text>
          <IconPlay size={12} color="#FFFFFF" />
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  flexScreen: { flex: 1, backgroundColor: COLORS.canvas },
  listContent: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 36, gap: 10 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40, gap: 14 },
  showcaseCard: {
    borderColor: COLORS.town,
    backgroundColor: '#E9F6F3',
    gap: 10,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  kickerPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(15,118,110,0.12)',
  },
  kickerPillText: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.6,
    color: COLORS.town,
  },
  countChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    backgroundColor: '#FFFFFF',
  },
  countChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.town,
  },
  heroHeading: {
    fontFamily: FONTS.display,
    fontSize: 19,
    lineHeight: 25,
    color: COLORS.inkHeading,
  },
  heroSub: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkSecondary,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    fontSize: 13.5,
    color: COLORS.ink,
    paddingVertical: 0,
  },
  clearBtn: {
    padding: 4,
  },
  searchResultsWrap: {
    gap: 6,
    paddingTop: 4,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 8,
  },
  searchRowTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
  },
  searchRowSub: {
    fontSize: 11.5,
    color: COLORS.inkSecondary,
  },
  emptySearchText: {
    fontSize: 12.5,
    color: COLORS.inkSecondary,
    textAlign: 'center',
    paddingVertical: 8,
  },
  sectionCapsLabel: {
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.7,
    color: COLORS.inkTertiary,
  },
  sectionGridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  sectionGridCard: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 11,
    gap: 8,
    alignItems: 'center',
  },
  sectionHubCard: {
    width: 158,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 10,
    gap: 7,
    alignItems: 'center',
  },
  sectionCardTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.inkHeading,
  },
  sectionCardMeta: {
    fontFamily: FONTS.sansSemi,
    fontSize: 11.5,
    color: COLORS.inkSecondary,
  },
  chapterRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 10,
  },
  chNumBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  chNumText: {
    fontSize: 11,
    fontWeight: '800',
  },
  chMetaRight: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.inkTertiary,
  },
  chapterTitle: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '800',
    color: COLORS.ink,
  },
  chapterPreviewWords: {
    fontSize: 11.5,
    color: COLORS.inkSecondary,
  },
  plateTabsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  platePill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  platePillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  modeBtn: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 9,
    paddingHorizontal: 6,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.ink,
  },
  spotPromptSub: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  spotTargetWord: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
  },
  spotTargetGloss: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  hearPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
  },
  hearPillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  tapHelperTxt: {
    flex: 1,
    minWidth: 0,
    fontSize: 11.5,
    color: COLORS.inkSecondary,
  },
  pinTogglePill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  pinToggleText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  plateFrame: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 2,
    overflow: 'hidden',
  },
  pinDot: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinDotNum: {
    fontSize: 8.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  posBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.subtle,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  posBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  selectedWordTitle: {
    fontSize: 19,
    lineHeight: 25,
    fontWeight: '800',
    color: COLORS.ink,
  },
  selectedGlossText: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '700',
  },
  flashControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepPinBtn: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  gridCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 10,
    alignItems: 'center',
    gap: 6,
    position: 'relative',
  },
  gridCardWord: {
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '800',
    color: COLORS.ink,
    textAlign: 'center',
  },
  gridCardGloss: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  miniSpeakBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  diagramChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 7,
    maxWidth: '100%',
  },
  diagramChipWord: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.ink,
  },
  diagramChipGloss: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  navFooterRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  navHalfBtn: {
    flex: 1,
    minHeight: 46,
    paddingHorizontal: 10,
  },
});
