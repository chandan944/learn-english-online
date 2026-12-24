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
import { IconCheck, IconSearch, IconVolume } from '../components/Icons';
import { VocabCategoryDiagramCard } from '../components/vocabs/VocabDiagramRenderer';
import { VocabWordSvg } from '../components/vocabs/VocabWordSvg';
import { speakText, tapHaptic } from '../core/adapters';
import { ALL_VOCAB_WORDS } from '../data/vocabs/allWords';
import { VOCAB_CATEGORIES } from '../data/vocabs/registry';
import {
  ModularVocabEntry,
  VocabCatId,
  VocabCategorySpec,
} from '../data/vocabs/types';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

interface VocabsScreenProps {
  onPracticeInChat?: (phrase: string) => void;
}

type VocabTabMode = 'browse' | 'quiz' | 'roadmap';

function buildQuizOptions(
  target: ModularVocabEntry,
  pool: ModularVocabEntry[],
  seed: number,
): ModularVocabEntry[] {
  const sameCategory = pool.filter(
    (item) => item.catId === target.catId && item.id !== target.id,
  );
  const candidates = sameCategory.length >= 3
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

export const VocabsScreen: React.FC<VocabsScreenProps> = ({
  onPracticeInChat,
}) => {
  const readyCategories = useMemo(
    () => VOCAB_CATEGORIES.filter((cat) => cat.ready),
    [],
  );

  const liveWaveCount = useMemo(
    () => readyCategories.reduce((max, cat) => Math.max(max, cat.wave), 1),
    [readyCategories],
  );

  const categoryMap = useMemo(() => {
    const map = {} as Record<VocabCatId, VocabCategorySpec>;
    for (const cat of VOCAB_CATEGORIES) {
      map[cat.id] = cat;
    }
    return map;
  }, []);

  const waveGroups = useMemo(() => {
    const groups: { wave: number; categories: VocabCategorySpec[] }[] = [];
    for (let wave = 1; wave <= 10; wave += 1) {
      groups.push({
        wave,
        categories: VOCAB_CATEGORIES.filter((cat) => cat.wave === wave),
      });
    }
    return groups;
  }, []);

  const [mode, setMode] = useState<VocabTabMode>('browse');
  const [activeCatId, setActiveCatId] = useState<VocabCatId>('cat01');
  const [query, setQuery] = useState('');
  const [spotlightId, setSpotlightId] = useState<string>(ALL_VOCAB_WORDS[0].id);
  const [learnedIds, setLearnedIds] = useState<Record<string, boolean>>({});

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  const activeCategory = categoryMap[activeCatId];

  const categoryWords = useMemo(
    () => ALL_VOCAB_WORDS.filter((item) => item.catId === activeCatId),
    [activeCatId],
  );

  const filteredWords = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) {
      return categoryWords;
    }
    return ALL_VOCAB_WORDS.filter(
      (item) =>
        item.word.toLowerCase().includes(clean) ||
        item.hint.toLowerCase().includes(clean) ||
        (item.uk ? item.uk.toLowerCase().includes(clean) : false),
    );
  }, [categoryWords, query]);

  const spotlight = useMemo(() => {
    const found = ALL_VOCAB_WORDS.find((item) => item.id === spotlightId);
    if (found) {
      return found;
    }
    return filteredWords[0] || ALL_VOCAB_WORDS[0];
  }, [spotlightId, filteredWords]);

  const learnedCount = useMemo(
    () => Object.values(learnedIds).filter(Boolean).length,
    [learnedIds],
  );

  const quizItem = ALL_VOCAB_WORDS[quizIndex % ALL_VOCAB_WORDS.length];
  const quizOptions = useMemo(
    () => buildQuizOptions(quizItem, ALL_VOCAB_WORDS, quizIndex * 11 + 3),
    [quizItem, quizIndex],
  );

  const handleSelectCategory = (catId: VocabCatId) => {
    tapHaptic('light');
    setActiveCatId(catId);
    setQuery('');
    const firstInCat = ALL_VOCAB_WORDS.find((item) => item.catId === catId);
    if (firstInCat) {
      setSpotlightId(firstInCat.id);
    }
    setMode('browse');
  };

  const handleSelectWordObject = (item: ModularVocabEntry) => {
    tapHaptic('light');
    setSpotlightId(item.id);
    speakText(item.word);
  };

  const handleSelectWordName = (wordName: string) => {
    const clean = wordName.trim().toLowerCase();
    const match =
      ALL_VOCAB_WORDS.find((item) => item.word.toLowerCase() === clean) ||
      ALL_VOCAB_WORDS.find((item) => item.word.toLowerCase().includes(clean));
    if (match) {
      setSpotlightId(match.id);
    }
  };

  const toggleLearned = (id: string) => {
    tapHaptic('success');
    setLearnedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleQuizPick = (picked: ModularVocabEntry) => {
    if (selectedChoiceId) {
      return;
    }
    const isCorrect = picked.id === quizItem.id;
    tapHaptic(isCorrect ? 'success' : 'light');
    speakText(quizItem.word);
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

  const renderBrowseHeader = () => {
    const spotlightCat = categoryMap[spotlight.catId];
    const isSpotlightLearned = Boolean(learnedIds[spotlight.id]);

    return (
      <View style={styles.listHeaderWrap}>
        {/* Category selector pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catChipRow}
        >
          {readyCategories.map((cat) => {
            const active = cat.id === activeCatId && !query.trim();
            return (
              <Pressable
                key={cat.id}
                onPress={() => handleSelectCategory(cat.id)}
                style={[
                  ui.chip,
                  active && {
                    backgroundColor: cat.color,
                    borderColor: cat.color,
                  },
                ]}
              >
                <Text style={[ui.chipText, active && ui.chipTextActive]}>
                  {cat.num} {cat.title}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Search input */}
        <View style={styles.searchBox}>
          <IconSearch size={17} color={COLORS.inkTertiary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={`Search all ${ALL_VOCAB_WORDS.length} live words...`}
            placeholderTextColor={COLORS.inkMuted}
            style={styles.searchInput}
          />
          {query.trim().length > 0 && (
            <Pressable
              onPress={() => setQuery('')}
              style={styles.clearBtn}
            >
              <Text style={styles.clearBtnText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {/* Topic Diagram Card (shown when not filtering globally by search) */}
        {!query.trim() && (
          <VocabCategoryDiagramCard
            category={activeCategory}
            onSelectWord={handleSelectWordName}
          />
        )}

        {/* Active Word Spotlight Card */}
        <View style={[ui.card, styles.spotlightCard]}>
          <View style={styles.spotlightTopRow}>
            <View style={styles.spotlightArtBox}>
              <VocabWordSvg svgKey={spotlight.svg} size={86} />
            </View>
            <View style={styles.spotlightInfo}>
              <View style={styles.spotlightTitleRow}>
                <Text style={styles.spotlightWord}>{spotlight.word}</Text>
                {spotlight.uk ? (
                  <View style={ui.badge}>
                    <Text style={ui.badgeText}>UK: {spotlight.uk}</Text>
                  </View>
                ) : null}
              </View>
              <Text style={styles.spotlightTopic}>
                Topic {spotlightCat.num}: {spotlightCat.title}
              </Text>
              <Text style={styles.spotlightHint}>{spotlight.hint}</Text>
            </View>
          </View>

          <View style={styles.spotlightActions}>
            <Pressable
              onPress={() => {
                tapHaptic('light');
                speakText(spotlight.word);
              }}
              style={[ui.btnPrimary, styles.actionBtn]}
            >
              <IconVolume size={16} color="#FFFFFF" />
              <Text style={ui.btnPrimaryText}>Hear Word</Text>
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
                {isSpotlightLearned ? 'Learned' : 'Mark Learned'}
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
                <Text style={styles.chatPracticeText}>Practice in Chat</Text>
              </Pressable>
            ) : null}
          </View>
        </View>

        {/* Section Count Bar */}
        <View style={styles.countBar}>
          <Text style={styles.countText}>
            {query.trim()
              ? `Search results: ${filteredWords.length} of ${ALL_VOCAB_WORDS.length} words`
              : `${activeCategory.num} ${activeCategory.title} (${filteredWords.length} words)`}
          </Text>
          <Text style={styles.learnedCountText}>
            {learnedCount} / {ALL_VOCAB_WORDS.length} learned
          </Text>
        </View>
      </View>
    );
  };

  const renderWordRow = ({ item }: { item: ModularVocabEntry }) => {
    const isSelected = item.id === spotlight.id;
    const isLearned = Boolean(learnedIds[item.id]);

    return (
      <Pressable
        onPress={() => handleSelectWordObject(item)}
        style={[
          styles.wordCard,
          isSelected && styles.wordCardSelected,
        ]}
      >
        <View style={styles.wordSvgFrame}>
          <VocabWordSvg svgKey={item.svg} size={56} />
        </View>

        <View style={styles.wordTextCol}>
          <View style={styles.wordTitleRow}>
            <Text style={styles.wordName}>{item.word}</Text>
            {item.uk ? (
              <View style={styles.ukMiniBadge}>
                <Text style={styles.ukMiniText}>UK: {item.uk}</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.wordHintText}>{item.hint}</Text>
        </View>

        <View style={styles.rowRightActions}>
          <Pressable
            onPress={() => {
              tapHaptic('light');
              speakText(item.word);
            }}
            style={styles.roundIconBtn}
            accessibilityLabel={`Hear ${item.word}`}
          >
            <IconVolume size={16} color={COLORS.town} />
          </Pressable>

          <Pressable
            onPress={() => toggleLearned(item.id)}
            style={[
              styles.roundIconBtn,
              isLearned && styles.roundCheckDone,
            ]}
            accessibilityLabel={`Mark ${item.word} as learned`}
          >
            <IconCheck
              size={15}
              color={isLearned ? '#FFFFFF' : COLORS.inkTertiary}
            />
          </Pressable>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.screen}>
      {/* Fixed Header Card */}
      <View style={styles.topHeader}>
        <Text style={ui.kicker}>
          PICTURE VOCABULARY  -  WAVE {liveWaveCount} OF 10
        </Text>
        <Text style={styles.headerTitle}>Illustrated English Words</Text>
        <Text style={ui.screenSub}>
          {ALL_VOCAB_WORDS.length} core words in {readyCategories.length} bespoke visual topics. Tap any card to see and hear it clearly.
        </Text>

        <View style={styles.modeTabs}>
          <Pressable
            onPress={() => {
              tapHaptic('light');
              setMode('browse');
            }}
            style={[ui.chip, mode === 'browse' && ui.chipActive]}
          >
            <Text style={[ui.chipText, mode === 'browse' && ui.chipTextActive]}>
              Words ({ALL_VOCAB_WORDS.length})
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              tapHaptic('light');
              setMode('quiz');
            }}
            style={[ui.chip, mode === 'quiz' && ui.chipActive]}
          >
            <Text style={[ui.chipText, mode === 'quiz' && ui.chipTextActive]}>
              Picture Quiz
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              tapHaptic('light');
              setMode('roadmap');
            }}
            style={[ui.chip, mode === 'roadmap' && ui.chipActive]}
          >
            <Text style={[ui.chipText, mode === 'roadmap' && ui.chipTextActive]}>
              30 Topics
            </Text>
          </Pressable>
        </View>
      </View>

      {mode === 'browse' ? (
        <FlatList
          data={filteredWords}
          keyExtractor={(item) => item.id}
          renderItem={renderWordRow}
          ListHeaderComponent={renderBrowseHeader}
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No matching words</Text>
              <Text style={styles.emptySub}>
                Try another keyword or clear your search filter.
              </Text>
              <Pressable
                onPress={() => setQuery('')}
                style={[ui.btnPrimary, styles.resetBtn]}
              >
                <Text style={ui.btnPrimaryText}>Reset Search</Text>
              </Pressable>
            </View>
          }
          contentContainerStyle={styles.listContent}
          initialNumToRender={14}
          maxToRenderPerBatch={18}
          windowSize={7}
          showsVerticalScrollIndicator={false}
        />
      ) : null}

      {mode === 'quiz' ? (
        <ScrollView
          contentContainerStyle={styles.quizScroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={[ui.card, styles.quizCard]}>
            <View style={styles.quizHeaderRow}>
              <Text style={ui.kicker}>PICTURE QUIZ</Text>
              <View style={ui.badge}>
                <Text style={ui.badgeText}>
                  Score: {quizScore.correct} / {quizScore.total}
                </Text>
              </View>
            </View>

            <Text style={styles.quizPromptTitle}>
              Which word matches this picture?
            </Text>

            <View style={styles.quizPictureBox}>
              <VocabWordSvg svgKey={quizItem.svg} size={116} />
            </View>

            <Text style={styles.quizHintText}>Clue: {quizItem.hint}</Text>

            <Pressable
              onPress={() => {
                tapHaptic('light');
                speakText(quizItem.hint);
              }}
              style={styles.quizAudioBtn}
            >
              <IconVolume size={15} color={COLORS.town} />
              <Text style={styles.quizAudioText}>Hear Clue</Text>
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
                  bg = COLORS.homeSoft;
                  border = COLORS.home;
                  txtColor = COLORS.home;
                }

                return (
                  <Pressable
                    key={option.id}
                    onPress={() => handleQuizPick(option)}
                    style={[
                      styles.choiceBtn,
                      { backgroundColor: bg, borderColor: border },
                    ]}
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
                    ? `Correct! "${quizItem.word}" means: ${quizItem.hint}`
                    : `Answer: "${quizItem.word}" (${quizItem.hint})`}
                </Text>
                <Pressable
                  onPress={handleNextQuestion}
                  style={[ui.btnPrimary, styles.nextQuizBtn]}
                >
                  <Text style={ui.btnPrimaryText}>Next Picture</Text>
                </Pressable>
              </View>
            ) : null}
          </View>
        </ScrollView>
      ) : null}

      {mode === 'roadmap' ? (
        <ScrollView
          contentContainerStyle={styles.roadmapScroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={[ui.card, styles.roadmapIntro]}>
            <Text style={ui.kicker}>30-TOPIC MODULAR PLAN</Text>
            <Text style={styles.roadmapHeading}>
              10 Waves x 3 Topics = 1,500 Visual Words
            </Text>
            <Text style={ui.screenSub}>
              Each wave adds 3 focused topics (50 unique words per topic) with bespoke illustrations and interactive scene maps.
            </Text>
          </View>

          {waveGroups.map((group) => {
            const waveReady = group.categories.every((cat) => cat.ready);
            return (
              <View key={group.wave} style={styles.waveSection}>
                <View style={styles.waveHeaderRow}>
                  <Text style={styles.waveTitle}>Wave {group.wave}</Text>
                  <View
                    style={[
                      styles.waveStatusBadge,
                      waveReady
                        ? styles.waveStatusLive
                        : styles.waveStatusPlanned,
                    ]}
                  >
                    <Text
                      style={[
                        styles.waveStatusText,
                        waveReady
                          ? styles.waveStatusLiveText
                          : styles.waveStatusPlannedText,
                      ]}
                    >
                      {waveReady ? 'Live (150 words)' : 'Planned (150 words)'}
                    </Text>
                  </View>
                </View>

                {group.categories.map((cat) => (
                  <Pressable
                    key={cat.id}
                    disabled={!cat.ready}
                    onPress={() => handleSelectCategory(cat.id)}
                    style={[
                      styles.topicRoadmapCard,
                      cat.ready && { borderColor: cat.color },
                      !cat.ready && styles.topicRoadmapPending,
                    ]}
                  >
                    <View style={styles.topicLeft}>
                      <View
                        style={[
                          styles.topicNumPill,
                          { backgroundColor: cat.ready ? cat.soft : COLORS.muted },
                        ]}
                      >
                        <Text
                          style={[
                            styles.topicNumText,
                            { color: cat.ready ? cat.color : COLORS.inkTertiary },
                          ]}
                        >
                          {cat.num}
                        </Text>
                      </View>
                      <View style={styles.topicTitleWrap}>
                        <Text style={styles.topicTitleText}>{cat.title}</Text>
                        <Text style={styles.topicWordsPreview}>
                          Key words: {cat.diagramWords.join(', ')}
                        </Text>
                      </View>
                    </View>

                    <Text
                      style={[
                        styles.topicOpenLabel,
                        { color: cat.ready ? cat.color : COLORS.inkMuted },
                      ]}
                    >
                      {cat.ready ? 'Open' : 'Wave ' + cat.wave}
                    </Text>
                  </Pressable>
                ))}
              </View>
            );
          })}
        </ScrollView>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  topHeader: {
    backgroundColor: COLORS.elevated,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
    gap: 6,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.ink,
  },
  modeTabs: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  listContent: {
    padding: 16,
    paddingBottom: 36,
    gap: 10,
  },
  listHeaderWrap: {
    gap: 12,
    marginBottom: 4,
  },
  catChipRow: {
    gap: 8,
    paddingVertical: 2,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14.5,
    color: COLORS.ink,
    paddingVertical: 2,
  },
  clearBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.subtle,
  },
  clearBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  spotlightCard: {
    gap: 12,
    borderColor: COLORS.borderDefault,
  },
  spotlightTopRow: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  spotlightArtBox: {
    width: 96,
    height: 96,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.subtle,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spotlightInfo: {
    flex: 1,
    gap: 4,
  },
  spotlightTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  spotlightWord: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.ink,
  },
  spotlightTopic: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.town,
  },
  spotlightHint: {
    fontSize: 14,
    color: COLORS.inkSecondary,
    lineHeight: 20,
  },
  spotlightActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  learnedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.foundations,
    backgroundColor: COLORS.foundationsSoft,
  },
  learnedBtnActive: {
    backgroundColor: COLORS.foundations,
  },
  learnedBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.foundations,
  },
  learnedBtnTextActive: {
    color: '#FFFFFF',
  },
  chatPracticeBtn: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.town,
    backgroundColor: COLORS.townSoft,
  },
  chatPracticeText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.town,
  },
  countBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  countText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  learnedCountText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.foundations,
  },
  wordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 10,
    gap: 12,
  },
  wordCardSelected: {
    borderColor: COLORS.town,
    borderWidth: 1.5,
    backgroundColor: COLORS.townSoft,
  },
  wordSvgFrame: {
    width: 62,
    height: 62,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordTextCol: {
    flex: 1,
    gap: 3,
  },
  wordTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  wordName: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.ink,
  },
  ukMiniBadge: {
    backgroundColor: COLORS.subtle,
    borderRadius: RADIUS.xs,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  ukMiniText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  wordHintText: {
    fontSize: 13,
    color: COLORS.inkSecondary,
    lineHeight: 18,
  },
  rowRightActions: {
    flexDirection: 'row',
    gap: 6,
  },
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
  emptyCard: {
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.ink,
  },
  emptySub: {
    fontSize: 13.5,
    color: COLORS.inkSecondary,
    textAlign: 'center',
  },
  resetBtn: {
    marginTop: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  quizScroll: {
    padding: 16,
    paddingBottom: 40,
  },
  quizCard: {
    gap: 14,
    alignItems: 'center',
  },
  quizHeaderRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quizPromptTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.ink,
    textAlign: 'center',
  },
  quizPictureBox: {
    width: 144,
    height: 144,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.subtle,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizHintText: {
    fontSize: 14,
    color: COLORS.inkSecondary,
    textAlign: 'center',
  },
  quizAudioBtn: {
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
  quizAudioText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.town,
  },
  choicesGrid: {
    width: '100%',
    gap: 8,
  },
  choiceBtn: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  choiceText: {
    fontSize: 15.5,
    fontWeight: '700',
  },
  quizFeedbackBox: {
    width: '100%',
    backgroundColor: COLORS.subtle,
    borderRadius: RADIUS.md,
    padding: 12,
    gap: 10,
    alignItems: 'center',
  },
  quizFeedbackText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.ink,
    textAlign: 'center',
  },
  nextQuizBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  roadmapScroll: {
    padding: 16,
    paddingBottom: 40,
    gap: 16,
  },
  roadmapIntro: {
    gap: 6,
  },
  roadmapHeading: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
  },
  waveSection: {
    gap: 8,
  },
  waveHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  waveTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.ink,
  },
  waveStatusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  waveStatusLive: {
    backgroundColor: COLORS.foundationsSoft,
  },
  waveStatusPlanned: {
    backgroundColor: COLORS.muted,
  },
  waveStatusText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  waveStatusLiveText: {
    color: COLORS.foundations,
  },
  waveStatusPlannedText: {
    color: COLORS.inkTertiary,
  },
  topicRoadmapCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    padding: 12,
    gap: 10,
  },
  topicRoadmapPending: {
    opacity: 0.78,
  },
  topicLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  topicNumPill: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topicNumText: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  topicTitleWrap: {
    flex: 1,
    gap: 2,
  },
  topicTitleText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.ink,
  },
  topicWordsPreview: {
    fontSize: 12,
    color: COLORS.inkSecondary,
  },
  topicOpenLabel: {
    fontSize: 12.5,
    fontWeight: '800',
  },
});
