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
import {
  IconCheck,
  IconChevronRight,
  IconPlay,
  IconSearch,
  IconVolume,
} from '../components/Icons';
import { VocabCategoryDiagramCard } from '../components/vocabs/VocabDiagramRenderer';
import { VocabWordSvg } from '../components/vocabs/VocabWordSvg';
import { speakText, tapHaptic } from '../core/adapters';
import { ALL_VOCAB_WORDS } from '../data/vocabs/allWords';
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

export const VocabsScreen: React.FC<VocabsScreenProps> = ({
  view,
  onChangeView,
  onPracticeInChat,
}) => {
  const [query, setQuery] = useState('');
  const [spotlightId, setSpotlightId] = useState<string>(ALL_VOCAB_WORDS[0].id);
  const [learnedIds, setLearnedIds] = useState<Record<string, boolean>>({});

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  const categoryMap = useMemo(() => {
    const map = {} as Record<VocabCatId, VocabCategorySpec>;
    for (const cat of VOCAB_CATEGORIES) {
      map[cat.id] = cat;
    }
    return map;
  }, []);

  const catCounts = useMemo(() => {
    const totals: Record<string, { learned: number; total: number }> = {};
    for (const cat of VOCAB_CATEGORIES) {
      totals[cat.id] = { learned: 0, total: 0 };
    }
    for (const w of ALL_VOCAB_WORDS) {
      const slot = totals[w.catId];
      if (slot) {
        slot.total += 1;
        if (learnedIds[w.id]) {
          slot.learned += 1;
        }
      }
    }
    return totals;
  }, [learnedIds]);

  const learnedTotal = useMemo(
    () => Object.values(learnedIds).filter(Boolean).length,
    [learnedIds],
  );

  const nextTopic = useMemo(() => {
    return (
      VOCAB_CATEGORIES.find((cat) => {
        const c = catCounts[cat.id];
        return c && c.learned < c.total;
      }) || VOCAB_CATEGORIES[0]
    );
  }, [catCounts]);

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

  const searchMatches = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return [];
    return ALL_VOCAB_WORDS.filter(
      (item) =>
        item.word.toLowerCase().includes(clean) ||
        item.hint.toLowerCase().includes(clean) ||
        (item.uk ? item.uk.toLowerCase().includes(clean) : false),
    ).slice(0, 40);
  }, [query]);

  const activeCatId = view?.mode === 'topic' ? view.catId : null;
  const activeCategory = activeCatId ? categoryMap[activeCatId] : null;

  const topicWords = useMemo(() => {
    if (!activeCatId) return [];
    return ALL_VOCAB_WORDS.filter((item) => item.catId === activeCatId);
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
    const first = ALL_VOCAB_WORDS.find((item) => item.catId === catId);
    if (first) {
      setSpotlightId(first.id);
    }
    onChangeView({ mode: 'topic', catId });
  };

  const toggleLearned = (id: string) => {
    tapHaptic('success');
    setLearnedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectWordName = (wordName: string) => {
    const clean = wordName.trim().toLowerCase();
    const match =
      topicWords.find((item) => item.word.toLowerCase() === clean) ||
      topicWords.find((item) => item.word.toLowerCase().includes(clean)) ||
      ALL_VOCAB_WORDS.find((item) => item.word.toLowerCase() === clean);
    if (match) {
      setSpotlightId(match.id);
    }
  };

  const handleQuizPick = (picked: ModularVocabEntry) => {
    if (selectedChoiceId) return;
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

  // ============================================================
  // QUIZ SCREEN (uses the single top App header + Back button)
  // ============================================================
  if (view?.mode === 'quiz') {
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.quizScroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={[ui.card, styles.quizCard]}>
          <View style={styles.rowBetween}>
            <Text style={ui.kicker}>SCORE</Text>
            <View style={ui.badge}>
              <Text style={ui.badgeText}>
                {quizScore.correct} / {quizScore.total}
              </Text>
            </View>
          </View>

          <Text style={styles.quizPromptTitle}>What is this picture?</Text>

          <View style={styles.quizPictureBox}>
            <VocabWordSvg svgKey={quizItem.svg} size={116} />
          </View>

          <Text style={styles.quizHintText}>{quizItem.hint}</Text>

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
                  ? `Correct! "${quizItem.word}"`
                  : `Answer: "${quizItem.word}"`}
              </Text>
              <Pressable onPress={handleNextQuestion} style={[ui.btnPrimary, { width: '100%' }]}>
                <Text style={ui.btnPrimaryText}>Next Picture</Text>
              </Pressable>
            </View>
          ) : null}
        </View>
      </ScrollView>
    );
  }

  // ============================================================
  // TOPIC STUDY VIEW (uses the single top App header + Back button)
  // ============================================================
  if (view?.mode === 'topic' && activeCategory) {
    const idx = VOCAB_CATEGORIES.findIndex((c) => c.id === activeCategory.id);
    const nextCat = idx >= 0 && idx + 1 < VOCAB_CATEGORIES.length ? VOCAB_CATEGORIES[idx + 1] : null;
    const isSpotlightLearned = Boolean(learnedIds[spotlight.id]);

    const renderTopicHeader = () => (
      <View style={styles.topicHeaderStack}>
        <VocabCategoryDiagramCard
          category={activeCategory}
          onSelectWord={handleSelectWordName}
        />

        <View style={[ui.card, styles.spotlightCard]}>
          <View style={styles.spotlightTopRow}>
            <View style={styles.spotlightArtBox}>
              <VocabWordSvg svgKey={spotlight.svg} size={82} />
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
              <Text style={ui.btnPrimaryText}>Hear</Text>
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
                {isSpotlightLearned ? 'Learned' : 'Got it'}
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
                <Text style={styles.chatPracticeText}>Chat</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </View>
    );

    return (
      <FlatList
        style={styles.screen}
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
                Next Step {nextCat.num}: {nextCat.title}
              </Text>
              <IconChevronRight size={16} color="#FFFFFF" />
            </Pressable>
          ) : undefined
        }
        renderItem={({ item, index }) => {
          const isSelected = item.id === spotlight.id;
          const isLearned = Boolean(learnedIds[item.id]);
          return (
            <Pressable
              onPress={() => {
                tapHaptic('light');
                setSpotlightId(item.id);
                speakText(item.word);
              }}
              style={[styles.wordCard, isSelected && styles.wordCardSelected]}
            >
              <View style={styles.stepIndexBadge}>
                <Text style={styles.stepIndexText}>{index + 1}</Text>
              </View>
              <View style={styles.wordSvgFrame}>
                <VocabWordSvg svgKey={item.svg} size={52} />
              </View>
              <View style={styles.wordTextCol}>
                <Text style={styles.wordName}>{item.word}</Text>
                <Text style={styles.wordHintText} numberOfLines={2}>
                  {item.hint}
                </Text>
              </View>
              <Pressable
                onPress={() => {
                  tapHaptic('light');
                  speakText(item.word);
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
    );
  }

  // ============================================================
  // MAIN VIEW: 30-STEP VOCAB LEARNING PATH (Clean, Simple, Direct)
  // ============================================================
  const overallPct = Math.round((learnedTotal / ALL_VOCAB_WORDS.length) * 100);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.pathScroll}
      showsVerticalScrollIndicator={false}
    >
      {/* Compact Progress & Quick Action Card */}
      <View style={[ui.card, styles.pathHeroCard]}>
        <View style={styles.rowBetween}>
          <Text style={ui.kicker}>NEXT STEP · TOPIC {nextTopic.num}</Text>
          <Text style={styles.progressCountText}>
            {learnedTotal} / {ALL_VOCAB_WORDS.length} words
          </Text>
        </View>
        <Text style={styles.heroTitle}>{nextTopic.title}</Text>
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
            <Text style={ui.btnPrimaryText}>Learn Topic {nextTopic.num}</Text>
          </Pressable>
          <Pressable
            style={ui.btnSecondary}
            onPress={() => {
              tapHaptic('light');
              onChangeView({ mode: 'quiz' });
            }}
          >
            <Text style={ui.btnSecondaryText}>Quiz</Text>
          </Pressable>
        </View>
      </View>

      {/* Simple Word Search */}
      <View style={styles.searchBox}>
        <IconSearch size={16} color={COLORS.inkTertiary} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search any of 1,500 words..."
          placeholderTextColor={COLORS.inkMuted}
          style={styles.searchInput}
        />
        {query.trim().length > 0 ? (
          <Pressable onPress={() => setQuery('')} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>Clear</Text>
          </Pressable>
        ) : null}
      </View>

      {/* Search Results OR 30-Step Vertical Path */}
      {query.trim().length > 0 ? (
        <View style={{ gap: 8 }}>
          <Text style={styles.waveHeading}>
            Results ({searchMatches.length})
          </Text>
          {searchMatches.length === 0 ? (
            <View style={[ui.card, { alignItems: 'center', paddingVertical: 20 }]}>
              <Text style={styles.wordHintText}>No matching words found.</Text>
            </View>
          ) : (
            searchMatches.map((item) => {
              const cat = categoryMap[item.catId];
              return (
                <Pressable
                  key={item.id}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(item.word);
                  }}
                  style={styles.wordCard}
                >
                  <View style={styles.wordSvgFrame}>
                    <VocabWordSvg svgKey={item.svg} size={50} />
                  </View>
                  <View style={styles.wordTextCol}>
                    <Text style={styles.wordName}>{item.word}</Text>
                    <Text style={styles.wordHintText} numberOfLines={1}>
                      {cat.num} {cat.title} · {item.hint}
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
                    <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>Open</Text>
                  </Pressable>
                </Pressable>
              );
            })
          )}
        </View>
      ) : (
        waveGroups.map((group) => (
          <View key={group.wave} style={styles.waveBlock}>
            <Text style={styles.waveHeading}>Stage {group.wave}</Text>
            <View style={styles.pathRail}>
              {group.categories.map((cat, idx) => {
                const counts = catCounts[cat.id] || { learned: 0, total: 50 };
                const isDone = counts.learned >= counts.total;
                const isNext = cat.id === nextTopic.id;
                const pct = Math.round((counts.learned / Math.max(1, counts.total)) * 100);
                const isLastInStage = idx === group.categories.length - 1;

                return (
                  <View key={cat.id} style={styles.railRowWrap}>
                    <View style={styles.railCol}>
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
                          <Text
                            style={[
                              styles.pathNodeNum,
                              isNext && { color: '#FFFFFF' },
                            ]}
                          >
                            {cat.num}
                          </Text>
                        )}
                      </View>
                      {!isLastInStage ? <View style={styles.railConnector} /> : null}
                    </View>

                    <Pressable
                      onPress={() => openTopic(cat.id)}
                      style={[
                        styles.stepCard,
                        isNext && { borderColor: cat.color, backgroundColor: cat.soft },
                      ]}
                    >
                      <View style={{ flex: 1, gap: 4 }}>
                        <View style={styles.rowBetween}>
                          <Text style={styles.stepTitle}>{cat.title}</Text>
                          <Text style={[styles.stepCount, { color: cat.color }]}>
                            {counts.learned}/{counts.total}
                          </Text>
                        </View>
                        <Text style={styles.stepPreview} numberOfLines={1}>
                          {cat.diagramWords.join(', ')}
                        </Text>
                        <View style={styles.miniTrack}>
                          <View
                            style={[
                              styles.trackFill,
                              { backgroundColor: cat.color, width: `${pct}%` },
                            ]}
                          />
                        </View>
                      </View>
                      <IconChevronRight size={17} color={COLORS.inkMuted} />
                    </Pressable>
                  </View>
                );
              })}
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.canvas },
  pathScroll: { padding: 16, paddingBottom: 36, gap: 14 },
  pathHeroCard: { gap: 10 },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  progressCountText: { fontSize: 12, fontWeight: '700', color: COLORS.inkSecondary },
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
  waveBlock: { gap: 8, marginTop: 4 },
  waveHeading: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: COLORS.inkTertiary,
  },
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
    marginTop: 14,
  },
  pathNodeNum: { fontSize: 11.5, fontWeight: '800', color: COLORS.inkSecondary },
  railConnector: {
    flex: 1,
    width: 2.5,
    backgroundColor: COLORS.borderSubtle,
    marginVertical: 2,
  },
  stepCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    padding: 13,
    marginBottom: 10,
  },
  stepTitle: { fontSize: 15.5, fontWeight: '700', color: COLORS.ink },
  stepCount: { fontSize: 12, fontWeight: '800' },
  stepPreview: { fontSize: 12.5, color: COLORS.inkSecondary },
  miniTrack: {
    height: 3.5,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(23,23,20,0.08)',
    overflow: 'hidden',
    marginTop: 2,
  },
  listContent: { padding: 16, paddingBottom: 36, gap: 10 },
  topicHeaderStack: { gap: 12, marginBottom: 4 },
  spotlightCard: { gap: 12 },
  spotlightTopRow: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  spotlightArtBox: {
    width: 90,
    height: 90,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.subtle,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spotlightInfo: { flex: 1, gap: 4 },
  wordTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  spotlightWord: { fontSize: 20, fontWeight: '800', color: COLORS.ink },
  spotlightHint: { fontSize: 13.5, color: COLORS.inkSecondary, lineHeight: 19 },
  spotlightActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  actionBtn: { height: 40, paddingHorizontal: 14 },
  learnedBtn: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.foundations,
    backgroundColor: COLORS.foundationsSoft,
  },
  learnedBtnActive: { backgroundColor: COLORS.foundations },
  learnedBtnText: { fontSize: 13.5, fontWeight: '700', color: COLORS.foundations },
  learnedBtnTextActive: { color: '#FFFFFF' },
  chatPracticeBtn: {
    height: 40,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.town,
    backgroundColor: COLORS.townSoft,
  },
  chatPracticeText: { fontSize: 13.5, fontWeight: '700', color: COLORS.town },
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
  wordTextCol: { flex: 1, gap: 2 },
  wordName: { fontSize: 15.5, fontWeight: '800', color: COLORS.ink },
  wordHintText: { fontSize: 12.5, color: COLORS.inkSecondary, lineHeight: 17 },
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
  quizScroll: { padding: 16, paddingBottom: 40 },
  quizCard: { gap: 14, alignItems: 'center' },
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
  quizHintText: { fontSize: 14, color: COLORS.inkSecondary, textAlign: 'center' },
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
  quizAudioText: { fontSize: 13, fontWeight: '700', color: COLORS.town },
  choicesGrid: { width: '100%', gap: 8 },
  choiceBtn: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  choiceText: { fontSize: 15.5, fontWeight: '700' },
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
});
