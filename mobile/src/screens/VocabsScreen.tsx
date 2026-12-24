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
import { IllustratedWordSvg } from '../components/IllustratedWord';
import { VocabTopicDiagramCard, type VocabTopicId } from '../components/VocabTopicDiagramSvg';
import { speakText, tapHaptic } from '../core/adapters';
import { ALL_1500_VOCABS, VOCAB_TOPICS, type VocabWord1500 } from '../data/vocabs1500';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

interface VocabsScreenProps {
  onPracticeInChat?: (phrase: string) => void;
}

export const VocabsScreen: React.FC<VocabsScreenProps> = ({ onPracticeInChat }) => {
  const [mode, setMode] = useState<'browse' | 'quiz'>('browse');
  const [topicId, setTopicId] = useState<'all' | VocabTopicId>('body');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<VocabWord1500>(ALL_1500_VOCABS[0]);
  const [diagramWord, setDiagramWord] = useState('');
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const activeTopic =
    VOCAB_TOPICS.find((t) => t.id === (topicId === 'all' ? 'basics' : topicId)) ??
    VOCAB_TOPICS[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base =
      topicId === 'all'
        ? ALL_1500_VOCABS
        : ALL_1500_VOCABS.filter((w) => w.topicId === topicId);
    if (!q) return base;
    return base.filter(
      (w) =>
        w.word.toLowerCase().includes(q) ||
        w.hint.toLowerCase().includes(q) ||
        (w.uk && w.uk.toLowerCase().includes(q))
    );
  }, [topicId, query]);

  const quizPool = topicId === 'all' ? ALL_1500_VOCABS : filtered.length >= 4 ? filtered : ALL_1500_VOCABS;
  const quizRound = useMemo(() => {
    const n = quizPool.length;
    const target = quizPool[(round * 7) % n];
    const picks = [
      target,
      quizPool[(round * 7 + 5) % n],
      quizPool[(round * 7 + 13) % n],
      quizPool[(round * 7 + 23) % n],
    ];
    const seen = new Set<string>();
    const unique = picks.filter((p) => {
      if (seen.has(p.word)) return false;
      seen.add(p.word);
      return true;
    });
    for (let k = 1; unique.length < 4 && k < n; k++) {
      const cand = quizPool[(round * 7 + k) % n];
      if (!seen.has(cand.word)) {
        seen.add(cand.word);
        unique.push(cand);
      }
    }
    return { target, opts: unique.sort((a, b) => a.word.localeCompare(b.word)) };
  }, [quizPool, round]);

  return (
    <View style={styles.root}>
      {/* Clean Header Controls */}
      <View style={styles.topControls}>
        <View style={styles.modeRow}>
          <Pressable
            style={[ui.chip, mode === 'browse' && ui.chipActive]}
            onPress={() => {
              tapHaptic('light');
              setMode('browse');
            }}
          >
            <Text style={[ui.chipText, mode === 'browse' && ui.chipTextActive]}>
              All Words ({ALL_1500_VOCABS.length})
            </Text>
          </Pressable>
          <Pressable
            style={[ui.chip, mode === 'quiz' && ui.chipActive]}
            onPress={() => {
              tapHaptic('light');
              setMode('quiz');
            }}
          >
            <Text style={[ui.chipText, mode === 'quiz' && ui.chipTextActive]}>
              Picture Quiz ({score})
            </Text>
          </Pressable>
        </View>

        {mode === 'browse' && (
          <View style={styles.searchBar}>
            <IconSearch size={15} color={COLORS.inkTertiary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search 1,500 words (water, train, red...)"
              placeholderTextColor={COLORS.inkMuted}
              value={query}
              onChangeText={setQuery}
            />
          </View>
        )}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.topicRow}
        >
          <Pressable
            style={[ui.chip, topicId === 'all' && ui.chipActive]}
            onPress={() => {
              tapHaptic('light');
              setTopicId('all');
            }}
          >
            <Text style={[ui.chipText, topicId === 'all' && ui.chipTextActive]}>All 1,500</Text>
          </Pressable>
          {VOCAB_TOPICS.map((t) => (
            <Pressable
              key={t.id}
              style={[ui.chip, topicId === t.id && ui.chipActive]}
              onPress={() => {
                tapHaptic('light');
                setTopicId(t.id);
                setDiagramWord('');
                const first = ALL_1500_VOCABS.find((w) => w.topicId === t.id);
                if (first) setSelected(first);
              }}
            >
              <View style={[styles.dot, { backgroundColor: t.color }]} />
              <Text style={[ui.chipText, topicId === t.id && ui.chipTextActive]}>{t.title}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {mode === 'quiz' ? (
        <ScrollView contentContainerStyle={styles.quizScroll} showsVerticalScrollIndicator={false}>
          <View style={[ui.card, { gap: 14, alignItems: 'center' }]}>
            <Text style={ui.kicker}>SCORE: {score}</Text>
            <IllustratedWordSvg icon={quizRound.target.icon} size={92} />
            <Text style={styles.quizHint}>{quizRound.target.hint}</Text>
            <Pressable
              style={styles.listenBtn}
              onPress={() => {
                tapHaptic('light');
                speakText(quizRound.target.hint);
              }}
            >
              <IconVolume size={16} color={COLORS.foundations} />
              <Text style={styles.listenTxt}>Listen Hint</Text>
            </Pressable>

            <View style={{ width: '100%', gap: 8 }}>
              {quizRound.opts.map((opt) => {
                const chosen = picked === opt.word;
                const ok = chosen && opt.word === quizRound.target.word;
                const bad = chosen && opt.word !== quizRound.target.word;
                return (
                  <Pressable
                    key={opt.id}
                    style={[styles.quizOpt, ok && styles.okCard, bad && styles.badCard]}
                    onPress={() => {
                      setPicked(opt.word);
                      const right = opt.word === quizRound.target.word;
                      tapHaptic(right ? 'success' : 'light');
                      speakText(opt.word);
                      if (right && picked !== quizRound.target.word) {
                        setScore((s) => s + 1);
                      }
                    }}
                  >
                    <Text style={styles.wordTitle}>{opt.word}</Text>
                    {ok && <IconCheck size={16} color={COLORS.home} />}
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              style={[ui.btnPrimary, { width: '100%' }]}
              onPress={() => {
                setPicked(null);
                setRound((r) => r + 1);
              }}
            >
              <Text style={ui.btnPrimaryText}>Next Word</Text>
            </Pressable>
          </View>
        </ScrollView>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          initialNumToRender={14}
          maxToRenderPerBatch={20}
          windowSize={5}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={{ gap: 12, marginBottom: 4 }}>
              <VocabTopicDiagramCard
                topic={activeTopic.id}
                title={activeTopic.title}
                keyWords={activeTopic.diagramWords}
                activeWord={diagramWord}
                onSelectWord={(kw) => {
                  setDiagramWord(kw);
                  const found = ALL_1500_VOCABS.find(
                    (w) => w.word.toLowerCase() === kw.toLowerCase()
                  );
                  if (found) setSelected(found);
                }}
              />

              <View style={[ui.card, styles.spotCard]}>
                <IllustratedWordSvg icon={selected.icon} size={66} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.eyebrow}>{selected.topicTitle.toUpperCase()}</Text>
                  <Text style={styles.spotWord}>{selected.word}</Text>
                  {selected.uk ? <Text style={styles.ukTxt}>UK: {selected.uk}</Text> : null}
                  <Text style={ui.screenSub}>{selected.hint}</Text>
                  {onPracticeInChat ? (
                    <Pressable
                      style={{ marginTop: 4 }}
                      onPress={() => onPracticeInChat(`Today I learned the word: "${selected.word}".`)}
                    >
                      <Text style={styles.sendTxt}>Practice with Friend</Text>
                    </Pressable>
                  ) : null}
                </View>
                <Pressable
                  style={styles.speakCircle}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(`${selected.word}. ${selected.hint}`);
                  }}
                >
                  <IconVolume size={18} color={COLORS.foundations} />
                </Pressable>
              </View>

              <Text style={styles.countLabel}>{filtered.length} words</Text>
            </View>
          }
          renderItem={({ item }) => {
            const isSel = selected.id === item.id;
            return (
              <Pressable
                style={[styles.wordRow, isSel && styles.wordRowActive]}
                onPress={() => {
                  tapHaptic('light');
                  setSelected(item);
                  speakText(item.word);
                }}
              >
                <IllustratedWordSvg icon={item.icon} size={44} />
                <View style={{ flex: 1, gap: 1 }}>
                  <Text style={styles.wordTitle}>{item.word}</Text>
                  <Text style={styles.wordSub} numberOfLines={1}>
                    {item.hint}
                  </Text>
                </View>
                {item.uk ? <Text style={styles.ukBadge}>{item.uk}</Text> : null}
                <Pressable
                  style={styles.rowSpeak}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(item.word);
                  }}
                  hitSlop={8}
                >
                  <IconVolume size={15} color={COLORS.foundations} />
                </Pressable>
              </Pressable>
            );
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  topControls: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 9,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
    backgroundColor: COLORS.canvas,
  },
  modeRow: { flexDirection: 'row', gap: 8 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 40,
    paddingHorizontal: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  searchInput: { flex: 1, fontSize: 13.5, color: COLORS.ink },
  topicRow: { gap: 6, paddingRight: 8 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  listContent: { padding: 16, paddingBottom: 28, gap: 8 },
  spotCard: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.5 },
  spotWord: { fontSize: 21, fontWeight: '700', color: COLORS.ink },
  ukTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.town },
  sendTxt: { fontSize: 12, fontWeight: '700', color: COLORS.hobbies },
  speakCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.foundationsSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countLabel: { fontSize: 11.5, fontWeight: '700', color: COLORS.inkMuted, letterSpacing: 0.5 },
  wordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  wordRowActive: {
    borderColor: COLORS.foundations,
    backgroundColor: COLORS.foundationsSoft,
  },
  wordTitle: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  wordSub: { fontSize: 12.5, color: COLORS.inkSecondary },
  ukBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.town,
    backgroundColor: COLORS.townSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  rowSpeak: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizScroll: { padding: 16, paddingBottom: 30 },
  quizHint: { fontSize: 15, fontWeight: '600', color: COLORS.ink, textAlign: 'center' },
  listenBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.foundationsSoft,
  },
  listenTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.foundations },
  quizOpt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 13,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
  },
  okCard: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  badCard: { borderColor: COLORS.abilities, backgroundColor: COLORS.abilitiesSoft },
});
