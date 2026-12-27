import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { AmbientMintGlow } from '../components/BotanicalVisuals';
import {
  IconCheck,
  IconChevronRight,
  IconPlay,
  IconSearch,
  IconVolume,
} from '../components/Icons';
import { OfflinePackBar } from '../components/OfflinePackBar';
import { VocabArtwork } from '../components/vocabs/VocabArtwork';
import { VocabCategoryDiagramCard } from '../components/vocabs/VocabDiagramRenderer';
import {
  getStageMeta,
  VocabHeroVisualBanner,
  VocabLevelArtwork,
  VocabStageBanner,
  VocabWordBackdrop,
} from '../components/vocabs/VocabPathVisuals';
import { speakText, tapHaptic } from '../core/adapters';
import { useI18n } from '../i18n/I18nContext';
import { CATEGORY_TITLES_LOCALIZED } from '../i18n/vocabs/registry.localized';
import { formatGlossTitle, getVocabGloss } from '../i18n/vocabs/resolveVocab';
import { ALL_VOCAB_WORDS } from '../data/vocabs/allWords';
import { resolveVocabImage } from '../data/vocabs/mediaIndex';
import { VOCAB_CATEGORIES } from '../data/vocabs/registry';
import type {
  ModularVocabEntry,
  VocabCatId,
  VocabCategorySpec,
} from '../data/vocabs/types';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

export type VocabView =
  | null
  | { mode: 'topic'; catId: VocabCatId }
  | { mode: 'quiz' };

interface VocabsScreenProps {
  view: VocabView;
  onChangeView: (next: VocabView) => void;
  onPracticeInChat?: (phrase: string) => void;
}

function buildQuizOptions(
  target: ModularVocabEntry,
  pool: ModularVocabEntry[],
  seed: number,
): ModularVocabEntry[] {
  const sameCategory = pool.filter(
    (item) => item.catId === target.catId && item.id !== target.id,
  );
  const candidates =
    sameCategory.length >= 3
      ? sameCategory
      : pool.filter((item) => item.id !== target.id);

  const picked: ModularVocabEntry[] = [target];
  let idx = seed % candidates.length;
  let guard = 0;
  while (picked.length < 4 && guard < candidates.length * 2) {
    const candidate = candidates[idx % candidates.length];
    if (!picked.some((p) => p.id === candidate.id)) {
      picked.push(candidate);
    }
    idx += 7;
    guard += 1;
  }
  return picked.sort((a, b) => a.word.localeCompare(b.word));
}

const CATEGORY_MAP = {} as Record<VocabCatId, VocabCategorySpec>;
const WORDS_BY_CAT = new Map<VocabCatId, ModularVocabEntry[]>();
const CAT_TOTALS: Record<string, number> = {};
const WORD_BY_LOWER = new Map<string, ModularVocabEntry>();

for (const cat of VOCAB_CATEGORIES) {
  CATEGORY_MAP[cat.id] = cat;
  WORDS_BY_CAT.set(cat.id, []);
  CAT_TOTALS[cat.id] = 0;
}
for (const w of ALL_VOCAB_WORDS) {
  const bucket = WORDS_BY_CAT.get(w.catId);
  if (bucket) {
    bucket.push(w);
    CAT_TOTALS[w.catId] = (CAT_TOTALS[w.catId] || 0) + 1;
  }
  WORD_BY_LOWER.set(w.word.toLowerCase(), w);
}

const WAVE_GROUPS: { wave: number; categories: VocabCategorySpec[] }[] = [];
for (let wave = 1; wave <= 24; wave += 1) {
  WAVE_GROUPS.push({
    wave,
    categories: VOCAB_CATEGORIES.filter((cat) => cat.wave === wave),
  });
}

const CAT_PREVIEW_ENTRIES: Record<string, ModularVocabEntry[]> = {};
for (const cat of VOCAB_CATEGORIES) {
  const fromDiagram = cat.diagramWords
    .map((w) => WORD_BY_LOWER.get(w.toLowerCase()))
    .filter((entry): entry is ModularVocabEntry => Boolean(entry));
  const fallback = WORDS_BY_CAT.get(cat.id) ?? [];
  const chosen = fromDiagram.length >= 3 ? fromDiagram.slice(0, 3) : fallback.slice(0, 3);
  CAT_PREVIEW_ENTRIES[cat.id] = chosen;
}

export const VocabsScreen: React.FC<VocabsScreenProps> = ({
  view,
  onChangeView,
  onPracticeInChat,
}) => {
  const {
    sourceLang,
    showNativeHints,
    showTranslit,
    nativeTextStyle,
    trackMeta,
    speakTarget,
    speakNative,
    t,
  } = useI18n();
  const catLabel = (cat: VocabCategorySpec): string =>
    sourceLang !== 'en' && showNativeHints
      ? CATEGORY_TITLES_LOCALIZED[sourceLang]?.[cat.id] ?? cat.title
      : cat.title;

  const activeGlossFor = (wordId: string) =>
    sourceLang !== 'en' && showNativeHints ? getVocabGloss(wordId, sourceLang) : null;

  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<number | null>(null);
  const [spotlightId, setSpotlightId] = useState<string>(ALL_VOCAB_WORDS[0].id);
  const [learnedIds, setLearnedIds] = useState<Record<string, boolean>>({});
  const [learnedByCat, setLearnedByCat] = useState<Record<string, number>>({});
  const [learnedTotal, setLearnedTotal] = useState(0);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  const nextTopic = useMemo(() => {
    return (
      VOCAB_CATEGORIES.find((cat) => {
        const done = learnedByCat[cat.id] || 0;
        const tot = CAT_TOTALS[cat.id] || 50;
        return done < tot;
      }) || VOCAB_CATEGORIES[0]
    );
  }, [learnedByCat]);

  const searchMatches = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return [];
    const hits: ModularVocabEntry[] = [];
    for (const item of ALL_VOCAB_WORDS) {
      const gloss = sourceLang !== 'en' ? getVocabGloss(item.id, sourceLang) : null;
      if (
        item.word.toLowerCase().includes(clean) ||
        item.hint.toLowerCase().includes(clean) ||
        (item.uk ? item.uk.toLowerCase().includes(clean) : false) ||
        (gloss
          ? gloss.native.toLowerCase().includes(clean) ||
            gloss.hint.toLowerCase().includes(clean) ||
            (gloss.translit ? gloss.translit.toLowerCase().includes(clean) : false)
          : false)
      ) {
        hits.push(item);
        if (hits.length >= 40) break;
      }
    }
    return hits;
  }, [query, sourceLang]);

  const activeCatId = view?.mode === 'topic' ? view.catId : null;
  const activeCategory = activeCatId ? CATEGORY_MAP[activeCatId] : null;

  const topicWords = useMemo(() => {
    if (!activeCatId) return [];
    return WORDS_BY_CAT.get(activeCatId) ?? [];
  }, [activeCatId]);

  const spotlight = useMemo(() => {
    const found = topicWords.find((item) => item.id === spotlightId);
    return found || topicWords[0] || ALL_VOCAB_WORDS[0];
  }, [topicWords, spotlightId]);

  const quizItem = ALL_VOCAB_WORDS[quizIndex % ALL_VOCAB_WORDS.length];
  const quizOptions = useMemo(
    () => buildQuizOptions(quizItem, ALL_VOCAB_WORDS, quizIndex * 11 + 3),
    [quizItem, quizIndex],
  );

  const openTopic = (catId: VocabCatId) => {
    tapHaptic('light');
    const first = WORDS_BY_CAT.get(catId)?.[0];
    if (first) {
      setSpotlightId(first.id);
    }
    onChangeView({ mode: 'topic', catId });
  };

  const toggleLearned = (id: string) => {
    tapHaptic('success');
    const entry = ALL_VOCAB_WORDS.find((w) => w.id === id);
    setLearnedIds((prev) => {
      const wasLearned = Boolean(prev[id]);
      const delta = wasLearned ? -1 : 1;
      setLearnedTotal((n) => Math.max(0, n + delta));
      if (entry) {
        setLearnedByCat((m) => ({
          ...m,
          [entry.catId]: Math.max(0, (m[entry.catId] || 0) + delta),
        }));
      }
      return { ...prev, [id]: !wasLearned };
    });
  };

  const handleSelectWordName = (wordName: string) => {
    const clean = wordName.trim().toLowerCase();
    const match =
      topicWords.find((item) => item.word.toLowerCase() === clean) ||
      topicWords.find((item) => item.word.toLowerCase().includes(clean)) ||
      WORD_BY_LOWER.get(clean);
    if (match) {
      setSpotlightId(match.id);
    }
  };

  const handleQuizPick = (picked: ModularVocabEntry) => {
    if (selectedChoiceId) return;
    const isCorrect = picked.id === quizItem.id;
    tapHaptic(isCorrect ? 'success' : 'light');
    speakTarget(quizItem.word);
    setSelectedChoiceId(picked.id);
    setQuizScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNextQuestion = () => {
    tapHaptic('light');
    setSelectedChoiceId(null);
    setQuizIndex((prev) => (prev + 17) % ALL_VOCAB_WORDS.length);
  };

  // ============================================================
  // QUIZ SCREEN (uses the single top App header + Back button)
  // ============================================================
  if (view?.mode === 'quiz') {
    const quizCat = CATEGORY_MAP[quizItem.catId];
    const quizGloss = activeGlossFor(quizItem.id);
    const quizNativeLine = formatGlossTitle(quizGloss, sourceLang, showTranslit);
    const quizAcc =
      quizScore.total > 0 ? Math.round((quizScore.correct / quizScore.total) * 100) : null;

    return (
      <View style={styles.screen}>
        <AmbientMintGlow height={175} />
        <ScrollView
          style={styles.scrollFlex}
          contentContainerStyle={styles.quizScroll}
          showsVerticalScrollIndicator={false}
        >
        <View style={[ui.card, styles.quizCard]}>
          <View style={[styles.rowBetween, { width: '100%' }]}>
            <View style={[styles.topicTagPill, { backgroundColor: quizCat.soft, flexShrink: 1 }]}>
              <Text style={[styles.topicTagText, { color: quizCat.color }]} numberOfLines={2}>
                {quizCat.num} · {catLabel(quizCat)}
              </Text>
            </View>
            <View style={[ui.badge, { flexShrink: 0 }]}>
              <Text style={ui.badgeText}>
                {quizScore.correct}/{quizScore.total}
                {quizAcc !== null ? ` (${quizAcc}%)` : ''}
              </Text>
            </View>
          </View>

          <Text style={styles.quizPromptTitle}>{t('vocabQuizPrompt')}</Text>

          <View
            style={[
              styles.quizPictureBox,
              { backgroundColor: quizCat.soft, borderColor: `${quizCat.color}55` },
            ]}
          >
            <VocabWordBackdrop catId={quizCat.id} color={quizCat.color} size={156} />
            <VocabArtwork entry={quizItem} size={126} fallbackSize={118} borderRadius={14} />
          </View>

          <Text style={[styles.quizHintText, nativeTextStyle]}>
            {quizGloss ? quizGloss.hint : quizItem.hint}
          </Text>

          <Pressable
            onPress={() => {
              tapHaptic('light');
              if (quizGloss) speakNative(quizGloss.hint);
              else speakTarget(quizItem.hint);
            }}
            style={styles.quizAudioBtn}
          >
            <IconVolume size={15} color={COLORS.town} />
            <Text style={styles.quizAudioText}>{t('vocabQuizHearClue')}</Text>
          </Pressable>

          <View style={styles.choicesGrid}>
            {quizOptions.map((option) => {
              const picked = selectedChoiceId === option.id;
              const isAnswer = option.id === quizItem.id;
              const revealed = selectedChoiceId !== null;

              let bg: string = COLORS.subtle;
              let border: string = COLORS.borderDefault;
              let txtColor: string = COLORS.ink;

              if (revealed && isAnswer) {
                bg = COLORS.foundationsSoft;
                border = COLORS.foundations;
                txtColor = COLORS.foundations;
              } else if (picked && !isAnswer) {
                bg = COLORS.abilitiesSoft;
                border = COLORS.abilities;
                txtColor = COLORS.abilities;
              }

              return (
                <Pressable
                  key={option.id}
                  onPress={() => handleQuizPick(option)}
                  style={[styles.choiceBtn, { backgroundColor: bg, borderColor: border }]}
                >
                  <Text style={[styles.choiceText, { color: txtColor }]}>
                    {option.word}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {selectedChoiceId !== null ? (
            <View style={styles.quizFeedbackBox}>
              <Text style={styles.quizFeedbackText}>
                {selectedChoiceId === quizItem.id
                  ? `${t('vocabQuizCorrect')} "${quizItem.word}"`
                  : `${t('vocabQuizAnswer')} "${quizItem.word}"`}
              </Text>
              {quizNativeLine ? (
                <Text style={styles.quizNativeLine}>{quizNativeLine}</Text>
              ) : null}
              <Pressable onPress={handleNextQuestion} style={[ui.btnPrimary, { width: '100%' }]}>
                <Text style={ui.btnPrimaryText}>{t('vocabQuizNext')}</Text>
              </Pressable>
            </View>
          ) : null}
        </View>
      </ScrollView>
      </View>
    );
  }

  // ============================================================
  // TOPIC STUDY VIEW (uses the single top App header + Back button)
  // ============================================================
  if (view?.mode === 'topic' && activeCategory) {
    const idx = VOCAB_CATEGORIES.findIndex((c) => c.id === activeCategory.id);
    const nextCat = idx >= 0 && idx + 1 < VOCAB_CATEGORIES.length ? VOCAB_CATEGORIES[idx + 1] : null;
    const isSpotlightLearned = Boolean(learnedIds[spotlight.id]);
    const spotGloss = activeGlossFor(spotlight.id);
    const spotNativeLine = formatGlossTitle(spotGloss, sourceLang, showTranslit);
    const spotIndex = Math.max(
      0,
      topicWords.findIndex((w) => w.id === spotlight.id),
    );
    const stepSpotlight = (delta: number) => {
      if (topicWords.length === 0) return;
      const target = topicWords[(spotIndex + delta + topicWords.length) % topicWords.length];
      if (target) {
        tapHaptic('light');
        setSpotlightId(target.id);
        speakTarget(target.word);
      }
    };

    const renderTopicHeader = () => (
      <View style={styles.topicHeaderStack}>
        <VocabCategoryDiagramCard
          category={activeCategory}
          onSelectWord={handleSelectWordName}
        />

        <OfflinePackBar
          packId={`vocab-${activeCategory.id}`}
          label={catLabel(activeCategory)}
          paths={topicWords.map((w) => resolveVocabImage(w))}
          accentColor={activeCategory.color}
        />

        <View
          style={[
            ui.card,
            styles.spotlightCard,
            { borderColor: `${activeCategory.color}44` },
          ]}
        >
          <View style={styles.rowBetween}>
            <View style={[styles.topicTagPill, { backgroundColor: activeCategory.soft, flexShrink: 1 }]}>
              <Text style={[styles.topicTagText, { color: activeCategory.color }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.82}>
                {t('vocabWordCounter')} {spotIndex + 1} {t('vocabOf')} {topicWords.length}
              </Text>
            </View>
            <View style={styles.stepPagerRow}>
              <Pressable onPress={() => stepSpotlight(-1)} style={styles.stepPagerBtn}>
                <Text style={styles.stepPagerTxt}>{t('prev')}</Text>
              </Pressable>
              <Pressable onPress={() => stepSpotlight(1)} style={styles.stepPagerBtn}>
                <Text style={styles.stepPagerTxt}>{t('next')}</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.spotlightTopRow}>
            <View
              style={[
                styles.spotlightArtBox,
                {
                  backgroundColor: activeCategory.soft,
                  borderColor: `${activeCategory.color}55`,
                },
              ]}
            >
              <VocabWordBackdrop
                catId={activeCategory.id}
                color={activeCategory.color}
                size={106}
              />
              <VocabArtwork entry={spotlight} size={92} fallbackSize={86} borderRadius={12} />
            </View>
            <View style={styles.spotlightInfo}>
              <View style={styles.wordTitleRow}>
                <Text style={styles.spotlightWord}>{spotlight.word}</Text>
                {spotlight.uk ? (
                  <View style={ui.badge}>
                    <Text style={ui.badgeText}>UK: {spotlight.uk}</Text>
                  </View>
                ) : null}
              </View>
              {spotNativeLine && spotGloss ? (
                <Pressable
                  onPress={() => {
                    tapHaptic('light');
                    speakNative(spotGloss.native);
                  }}
                  style={[styles.nativeGlossPill, { backgroundColor: trackMeta.soft, borderColor: `${trackMeta.accent}44` }]}
                >
                  <Text style={[styles.nativeGlossTxt, nativeTextStyle, { color: trackMeta.accent }]}>
                    {spotNativeLine}
                  </Text>
                  <IconVolume size={13} color={trackMeta.accent} />
                </Pressable>
              ) : null}
              <Text style={[styles.spotlightHint, nativeTextStyle]}>
                {spotGloss ? spotGloss.hint : spotlight.hint}
              </Text>
            </View>
          </View>

          {spotGloss?.bridge ? (
            <View style={[styles.bridgeTipBox, { backgroundColor: trackMeta.soft, borderColor: `${trackMeta.accent}40` }]}>
              <Text style={[styles.bridgeTipLabel, nativeTextStyle, { color: trackMeta.accent }]}>
                {t('vocabBridgeTip')}:
              </Text>
              <Text style={[styles.bridgeTipText, nativeTextStyle]}>{spotGloss.bridge}</Text>
            </View>
          ) : null}

          <View style={styles.spotlightActions}>
            <Pressable
              onPress={() => {
                tapHaptic('light');
                speakTarget(spotlight.word);
              }}
              style={[ui.btnPrimary, styles.actionBtn]}
            >
              <IconVolume size={16} color="#FFFFFF" />
              <Text style={ui.btnPrimaryText}>{t('hear')}</Text>
            </Pressable>

            <Pressable
              onPress={() => toggleLearned(spotlight.id)}
              style={[
                styles.learnedBtn,
                isSpotlightLearned && styles.learnedBtnActive,
              ]}
            >
              <IconCheck
                size={15}
                color={isSpotlightLearned ? '#FFFFFF' : COLORS.foundations}
              />
              <Text
                style={[
                  styles.learnedBtnText,
                  isSpotlightLearned && styles.learnedBtnTextActive,
                ]}
              >
                {isSpotlightLearned ? t('learned') : t('gotIt')}
              </Text>
            </Pressable>

            {onPracticeInChat ? (
              <Pressable
                onPress={() => {
                  tapHaptic('light');
                  onPracticeInChat(spotlight.word);
                }}
                style={styles.chatPracticeBtn}
              >
                <Text style={styles.chatPracticeText}>{t('chatBtn')}</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </View>
    );

    return (
      <View style={styles.screen}>
        <AmbientMintGlow height={175} />
        <FlatList
          style={styles.scrollFlex}
          data={topicWords}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderTopicHeader}
        ListFooterComponent={
          nextCat ? (
            <Pressable
              style={[ui.btnPrimary, styles.nextTopicBtn]}
              onPress={() => openTopic(nextCat.id)}
            >
              <Text style={ui.btnPrimaryText}>
                {t('vocabNextStepPrefix')} {nextCat.num}: {catLabel(nextCat)}
              </Text>
              <IconChevronRight size={16} color="#FFFFFF" />
            </Pressable>
          ) : undefined
        }
        renderItem={({ item, index }) => {
          const isSelected = item.id === spotlight.id;
          const isLearned = Boolean(learnedIds[item.id]);
          const rowGloss = activeGlossFor(item.id);
          const rowNative = formatGlossTitle(rowGloss, sourceLang, showTranslit);
          return (
            <Pressable
              onPress={() => {
                tapHaptic('light');
                setSpotlightId(item.id);
                speakTarget(item.word);
              }}
              style={[styles.wordCard, isSelected && styles.wordCardSelected]}
            >
              <View style={styles.stepIndexBadge}>
                <Text style={styles.stepIndexText}>{index + 1}</Text>
              </View>
              <View
                style={[
                  styles.wordSvgFrame,
                  {
                    backgroundColor: activeCategory.soft,
                    borderColor: `${activeCategory.color}30`,
                  },
                ]}
              >
                <VocabArtwork entry={item} size={52} borderRadius={10} />
              </View>
              <View style={styles.wordTextCol}>
                <View style={styles.wordNameRow}>
                  <Text style={styles.wordName}>{item.word}</Text>
                  {rowNative ? (
                    <Text style={[styles.wordNativeInline, nativeTextStyle, { color: trackMeta.accent }]} numberOfLines={2}>
                      {rowNative}
                    </Text>
                  ) : null}
                </View>
                <Text style={[styles.wordHintText, nativeTextStyle]} numberOfLines={3}>
                  {rowGloss ? rowGloss.hint : item.hint}
                </Text>
              </View>
              <Pressable
                onPress={() => {
                  tapHaptic('light');
                  speakTarget(item.word);
                }}
                style={styles.roundIconBtn}
              >
                <IconVolume size={16} color={COLORS.town} />
              </Pressable>
              <Pressable
                onPress={() => toggleLearned(item.id)}
                style={[styles.roundIconBtn, isLearned && styles.roundCheckDone]}
              >
                <IconCheck
                  size={15}
                  color={isLearned ? '#FFFFFF' : COLORS.inkTertiary}
                />
              </Pressable>
            </Pressable>
          );
        }}
        contentContainerStyle={styles.listContent}
        initialNumToRender={16}
        maxToRenderPerBatch={20}
        showsVerticalScrollIndicator={false}
      />
      </View>
    );
  }

  // ============================================================
  // MAIN VIEW: 36-STEP VOCAB LEARNING PATH (Virtualized FlatList)
  // ============================================================
  const overallPct = Math.round((learnedTotal / ALL_VOCAB_WORDS.length) * 100);
  const isSearching = query.trim().length > 0;

  const heroPreviewItems = CAT_PREVIEW_ENTRIES[nextTopic.id] ?? [];
  const visibleStages = stageFilter
    ? WAVE_GROUPS.filter((g) => g.wave === stageFilter)
    : WAVE_GROUPS;

  const mainHeader = (
    <View style={{ gap: 12, marginBottom: 4 }}>
      <View style={[ui.card, styles.pathHeroCard]}>
        <VocabHeroVisualBanner
          topic={nextTopic}
          previewItems={heroPreviewItems}
          onPressWord={(word) => {
            tapHaptic('light');
            speakText(word);
          }}
        />
        <View style={styles.rowBetween}>
          <Text style={ui.kicker}>{t('vocabNextTopicPrefix')} {nextTopic.num}</Text>
          <View style={styles.masteryBadge}>
            <Text style={styles.progressCountText}>
              {learnedTotal} / {ALL_VOCAB_WORDS.length} ({overallPct}%)
            </Text>
          </View>
        </View>
        <Text style={styles.heroTitle}>{catLabel(nextTopic)}</Text>
        <View style={styles.track}>
          <View
            style={[
              styles.trackFill,
              {
                backgroundColor: nextTopic.color,
                width: `${Math.max(overallPct, learnedTotal > 0 ? 4 : 3)}%`,
              },
            ]}
          />
        </View>
        <View style={styles.heroActionsRow}>
          <Pressable
            style={[ui.btnPrimary, { flex: 1 }]}
            onPress={() => openTopic(nextTopic.id)}
          >
            <IconPlay size={13} color={COLORS.inkInverse} />
            <Text style={ui.btnPrimaryText}>{t('vocabLearnTopic')} {nextTopic.num}</Text>
          </Pressable>
          <Pressable
            style={ui.btnSecondary}
            onPress={() => {
              tapHaptic('light');
              onChangeView({ mode: 'quiz' });
            }}
          >
            <Text style={ui.btnSecondaryText}>{t('vocabQuizBtn')}</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.searchBox}>
        <IconSearch size={16} color={COLORS.inkTertiary} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('vocabSearchPlaceholder')}
          placeholderTextColor={COLORS.inkMuted}
          style={styles.searchInput}
        />
        {isSearching ? (
          <Pressable onPress={() => setQuery('')} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>{t('clear')}</Text>
          </Pressable>
        ) : null}
      </View>

      {isSearching ? (
        <Text style={styles.waveHeading}>
          {t('vocabResultsLabel')} ({searchMatches.length})
        </Text>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.stageChipsRow}
        >
          <Pressable
            onPress={() => {
              tapHaptic('light');
              setStageFilter(null);
            }}
            style={[ui.chip, stageFilter === null && ui.chipActive]}
          >
            <Text style={[ui.chipText, stageFilter === null && ui.chipTextActive]}>
              {t('vocabAllStages')}
            </Text>
          </Pressable>
          {WAVE_GROUPS.map((g) => {
            const meta = getStageMeta(g.wave, sourceLang);
            const active = stageFilter === g.wave;
            return (
              <Pressable
                key={g.wave}
                onPress={() => {
                  tapHaptic('light');
                  setStageFilter(active ? null : g.wave);
                }}
                style={[
                  ui.chip,
                  active && { backgroundColor: meta.accent, borderColor: meta.accent },
                ]}
              >
                <View
                  style={[
                    styles.stageChipDot,
                    { backgroundColor: active ? '#FFFFFF' : meta.accent },
                  ]}
                />
                <Text style={[ui.chipText, active && ui.chipTextActive]}>
                  {g.wave}. {meta.short}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}
    </View>
  );

  if (isSearching) {
    return (
      <View style={styles.screen}>
        <AmbientMintGlow height={175} />
        <FlatList
          style={styles.scrollFlex}
          data={searchMatches}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.pathScroll}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        ListHeaderComponent={mainHeader}
        ListEmptyComponent={
          <View style={[ui.card, { alignItems: 'center', paddingVertical: 20 }]}>
            <Text style={styles.wordHintText}>{t('vocabNoResults')}</Text>
          </View>
        }
        renderItem={({ item }) => {
          const cat = CATEGORY_MAP[item.catId];
          const searchGloss = activeGlossFor(item.id);
          const searchNative = formatGlossTitle(searchGloss, sourceLang, showTranslit);
          return (
            <Pressable
              onPress={() => {
                tapHaptic('light');
                speakTarget(item.word);
              }}
              style={styles.wordCard}
            >
              <View
                style={[
                  styles.wordSvgFrame,
                  { backgroundColor: cat.soft, borderColor: `${cat.color}30` },
                ]}
              >
                <VocabArtwork entry={item} size={50} borderRadius={10} />
              </View>
              <View style={styles.wordTextCol}>
                <View style={styles.wordNameRow}>
                  <Text style={styles.wordName}>{item.word}</Text>
                  {searchNative ? (
                    <Text style={[styles.wordNativeInline, nativeTextStyle, { color: trackMeta.accent }]} numberOfLines={2}>
                      {searchNative}
                    </Text>
                  ) : null}
                </View>
                <Text style={[styles.wordHintText, nativeTextStyle]} numberOfLines={2}>
                  {cat.num} {catLabel(cat)} · {searchGloss ? searchGloss.hint : item.hint}
                </Text>
              </View>
              <Pressable
                onPress={() => {
                  setSpotlightId(item.id);
                  setQuery('');
                  onChangeView({ mode: 'topic', catId: item.catId });
                }}
                style={[ui.btnSecondary, ui.btnSmall]}
              >
                <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>{t('open')}</Text>
              </Pressable>
            </Pressable>
          );
        }}
      />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <AmbientMintGlow height={175} />
      <FlatList
        style={styles.scrollFlex}
        data={visibleStages}
      keyExtractor={(group) => String(group.wave)}
      contentContainerStyle={styles.pathScroll}
      showsVerticalScrollIndicator={false}
      initialNumToRender={2}
      maxToRenderPerBatch={2}
      windowSize={4}
      removeClippedSubviews
      ListHeaderComponent={mainHeader}
      renderItem={({ item: group }) => {
        const learnedInStage = group.categories.reduce(
          (sum, cat) => sum + (learnedByCat[cat.id] || 0),
          0,
        );
        const totalInStage = group.categories.reduce(
          (sum, cat) => sum + (CAT_TOTALS[cat.id] || 50),
          0,
        );

        return (
          <View style={styles.waveBlock}>
            <VocabStageBanner
              wave={group.wave}
              learnedInStage={learnedInStage}
              totalInStage={totalInStage}
              catDots={group.categories.map((c) => {
                const done = learnedByCat[c.id] || 0;
                const tot = CAT_TOTALS[c.id] || 50;
                return { id: c.id, done: done >= tot, started: done > 0 };
              })}
            />
            <View style={styles.pathRail}>
              {group.categories.map((cat, idx) => {
                const learned = learnedByCat[cat.id] || 0;
                const total = CAT_TOTALS[cat.id] || 50;
                const isDone = learned >= total;
                const isNext = cat.id === nextTopic.id;
                const pct = Math.round((learned / Math.max(1, total)) * 100);
                const isLastInStage = idx === group.categories.length - 1;
                const previews = CAT_PREVIEW_ENTRIES[cat.id] ?? [];
                const heroEntry = previews[0];
                const miniChips = previews.slice(1, 3);

                return (
                  <View key={cat.id} style={styles.railRowWrap}>
                    <View style={styles.railCol}>
                      <View
                        style={[
                          styles.railConnectorTop,
                          idx === 0 && { opacity: 0 },
                        ]}
                      />
                      <View
                        style={[
                          styles.pathNode,
                          isDone && { backgroundColor: cat.soft, borderColor: cat.color },
                          isNext && { backgroundColor: cat.color, borderColor: cat.color },
                        ]}
                      >
                        {isDone ? (
                          <IconCheck size={14} color={cat.color} />
                        ) : (
                          <Text style={[styles.pathNodeNum, isNext && { color: '#FFFFFF' }]}>
                            {cat.num}
                          </Text>
                        )}
                      </View>
                      {!isLastInStage ? (
                        <View
                          style={[
                            styles.railConnector,
                            isDone && { backgroundColor: `${cat.color}66` },
                          ]}
                        />
                      ) : null}
                    </View>

                    <Pressable
                      onPress={() => openTopic(cat.id)}
                      style={[
                        styles.stepCard,
                        isNext && { borderColor: cat.color, backgroundColor: `${cat.soft}B0` },
                      ]}
                    >
                      <VocabLevelArtwork
                        cat={cat}
                        heroEntry={heroEntry}
                        size={54}
                        isDone={isDone}
                        isNext={isNext}
                      />

                      <View style={styles.stepContent}>
                        <View style={styles.rowBetween}>
                          <Text style={styles.stepTitle} numberOfLines={2}>
                            {catLabel(cat)}
                          </Text>
                          <View style={[styles.stepCountBadge, { backgroundColor: cat.soft }]}>
                            <Text style={[styles.stepCount, { color: cat.color }]}>
                              {learned}/{total}
                            </Text>
                          </View>
                        </View>

                        <View style={styles.stepVisualRow}>
                          {miniChips.map((chip) => (
                            <View key={chip.id} style={styles.miniWordPill}>
                              <VocabArtwork entry={chip} size={18} fallbackSize={15} borderRadius={4} />
                              <Text style={styles.miniWordText} numberOfLines={1}>
                                {chip.word}
                              </Text>
                            </View>
                          ))}
                          {total > miniChips.length + 1 ? (
                            <Text style={styles.moreCountText}>+{total - 2}</Text>
                          ) : null}
                        </View>

                        <View style={styles.miniTrack}>
                          <View
                            style={[
                              styles.trackFill,
                              { backgroundColor: cat.color, width: `${Math.max(pct, isNext ? 6 : 0)}%` },
                            ]}
                          />
                        </View>
                      </View>
                      <IconChevronRight size={17} color={isNext ? cat.color : COLORS.inkMuted} />
                    </Pressable>
                  </View>
                );
              })}
            </View>
          </View>
        );
      }}
    />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.canvas },
  scrollFlex: { flex: 1 },
  pathScroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 36, gap: 18 },
  pathHeroCard: { gap: 10 },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  progressCountText: { fontSize: 11.5, fontWeight: '700', color: COLORS.inkSecondary },
  masteryBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.subtle,
  },
  heroTitle: { fontSize: 20, fontWeight: '800', color: COLORS.ink },
  track: {
    height: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.muted,
    overflow: 'hidden',
  },
  trackFill: { height: '100%', borderRadius: RADIUS.pill },
  heroActionsRow: { flexDirection: 'row', gap: 8, marginTop: 2 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.ink },
  clearBtn: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.subtle,
  },
  clearBtnText: { fontSize: 12, fontWeight: '700', color: COLORS.inkSecondary },
  stageChipsRow: { flexDirection: 'row', gap: 7, paddingVertical: 2 },
  stageChipDot: { width: 7, height: 7, borderRadius: 3.5 },
  waveBlock: { gap: 12, marginTop: 8 },
  waveHeading: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: COLORS.inkTertiary,
  },
  pathRail: { gap: 0 },
  railRowWrap: { flexDirection: 'row', alignItems: 'stretch', gap: 10 },
  railCol: { width: 32, alignItems: 'center' },
  railConnectorTop: { height: 22, width: 2.5, backgroundColor: COLORS.borderSubtle, marginBottom: 2 },
  pathNode: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pathNodeNum: { fontSize: 11, fontWeight: '800', color: COLORS.inkSecondary },
  railConnector: {
    flex: 1,
    width: 2.5,
    backgroundColor: COLORS.borderSubtle,
    marginVertical: 2,
  },
  stepCard: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    padding: 12,
    marginBottom: 12,
  },
  stepContent: { flex: 1, minWidth: 0, gap: 6 },
  stepTitle: { flex: 1, flexShrink: 1, fontSize: 14.5, lineHeight: 20, fontWeight: '800', color: COLORS.ink },
  stepCountBadge: {
    flexShrink: 0,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  stepCount: { fontSize: 11, fontWeight: '800' },
  stepVisualRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
  },
  miniWordPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.subtle,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    maxWidth: '100%',
  },
  miniWordText: { fontSize: 11, fontWeight: '700', color: COLORS.inkSecondary, flexShrink: 1 },
  moreCountText: { fontSize: 10.5, fontWeight: '700', color: COLORS.inkMuted, marginLeft: 2 },
  miniTrack: {
    height: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(23,23,20,0.08)',
    overflow: 'hidden',
    marginTop: 1,
  },
  listContent: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 36, gap: 12 },
  topicHeaderStack: { gap: 12, marginBottom: 4 },
  spotlightCard: { gap: 12 },
  topicTagPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  topicTagText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  stepPagerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
  },
  stepPagerBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.subtle,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  stepPagerTxt: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  spotlightTopRow: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  spotlightArtBox: {
    width: 106,
    height: 106,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.subtle,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    flexShrink: 0,
  },
  spotlightInfo: { flex: 1, minWidth: 0, gap: 4 },
  wordTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  spotlightWord: { flexShrink: 1, fontSize: 20, fontWeight: '800', color: COLORS.ink },
  nativeGlossPill: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    marginTop: 2,
  },
  nativeGlossTxt: { flexShrink: 1, fontSize: 13.5, fontWeight: '800', lineHeight: 20 },
  spotlightHint: { fontSize: 13.5, color: COLORS.inkSecondary, lineHeight: 20 },
  bridgeTipBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  bridgeTipLabel: { fontSize: 12, fontWeight: '800', lineHeight: 18 },
  bridgeTipText: { flex: 1, minWidth: 0, fontSize: 12.5, fontWeight: '600', color: COLORS.ink, lineHeight: 18 },
  spotlightActions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  actionBtn: { minHeight: 42, paddingHorizontal: 14, paddingVertical: 8 },
  learnedBtn: {
    minHeight: 42,
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.foundations,
    backgroundColor: COLORS.foundationsSoft,
  },
  learnedBtnActive: { backgroundColor: COLORS.foundations },
  learnedBtnText: { flexShrink: 1, fontSize: 13.5, fontWeight: '700', color: COLORS.foundations },
  learnedBtnTextActive: { color: '#FFFFFF' },
  chatPracticeBtn: {
    minHeight: 42,
    maxWidth: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.town,
    backgroundColor: COLORS.townSoft,
  },
  chatPracticeText: { flexShrink: 1, fontSize: 13.5, fontWeight: '700', color: COLORS.town },
  wordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 10,
    gap: 10,
  },
  wordCardSelected: {
    borderColor: COLORS.town,
    borderWidth: 1.5,
    backgroundColor: COLORS.townSoft,
  },
  stepIndexBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepIndexText: { fontSize: 11, fontWeight: '800', color: COLORS.inkSecondary },
  wordSvgFrame: {
    width: 58,
    height: 58,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordTextCol: { flex: 1, minWidth: 0, gap: 2 },
  wordNameRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  wordName: { flexShrink: 1, fontSize: 15.5, fontWeight: '800', color: COLORS.ink },
  wordNativeInline: { fontSize: 13, fontWeight: '700', lineHeight: 19, flexShrink: 1 },
  wordHintText: { fontSize: 12.5, color: COLORS.inkSecondary, lineHeight: 18 },
  roundIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.subtle,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundCheckDone: {
    backgroundColor: COLORS.foundations,
    borderColor: COLORS.foundations,
  },
  nextTopicBtn: { marginTop: 8 },
  quizScroll: { padding: 20, paddingBottom: 40 },
  quizCard: { gap: 14, alignItems: 'center' },
  quizPromptTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.ink,
    textAlign: 'center',
  },
  quizPictureBox: {
    width: 156,
    height: 156,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.subtle,
    borderWidth: 2,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  quizHintText: { fontSize: 14, color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 21 },
  quizAudioBtn: {
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.townSoft,
    borderWidth: 1,
    borderColor: COLORS.town,
  },
  quizAudioText: { flexShrink: 1, fontSize: 13, fontWeight: '700', color: COLORS.town },
  choicesGrid: { width: '100%', gap: 8 },
  choiceBtn: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  choiceText: { fontSize: 15.5, fontWeight: '700', textAlign: 'center' },
  quizFeedbackBox: {
    width: '100%',
    backgroundColor: COLORS.subtle,
    borderRadius: RADIUS.md,
    padding: 12,
    gap: 10,
    alignItems: 'center',
  },
  quizFeedbackText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.ink,
    textAlign: 'center',
  },
  quizNativeLine: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.foundations,
    textAlign: 'center',
    lineHeight: 20,
  },
});
