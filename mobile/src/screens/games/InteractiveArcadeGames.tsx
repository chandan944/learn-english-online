import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { IconCheck, IconClose, IconRefresh, IconVolume } from '../../components/Icons';
import { VocabWordSvg } from '../../components/vocabs/VocabWordSvg';
import { speakText, tapHaptic } from '../../core/adapters';
import { ALL_VOCAB_WORDS } from '../../data/vocabs/allWords';
import type { ModularVocabEntry } from '../../data/vocabs/types';
import { useI18n } from '../../i18n/I18nContext';
import { useArcadeLocale } from '../../i18n/curriculum/arcade.localized';
import { formatGlossTitle, getVocabGloss } from '../../i18n/vocabs/resolveVocab';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

function findVocab(word: string): ModularVocabEntry {
  const lower = word.toLowerCase();
  return (
    ALL_VOCAB_WORDS.find((w) => w.word.toLowerCase() === lower) || ALL_VOCAB_WORDS[0]
  );
}

// ============================================================
// ARCADE SCENE BANNERS (used in GameHub & Headers, 0 emojis)
// ============================================================
export const ArcadeBannerSvg: React.FC<{
  kind: 'memory' | 'scramble' | 'sentence' | 'blitz';
  height?: number;
}> = ({ kind, height = 104 }) => {
  switch (kind) {
    case 'memory':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 104">
          <Rect width="320" height="104" rx="12" fill="#EDE9FE" />
          <Rect x="44" y="18" width="52" height="68" rx="8" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.5" />
          <Circle cx="70" cy="52" r="14" fill="#A78BFA" />
          <Rect x="134" y="18" width="52" height="68" rx="8" fill="#6D28D9" />
          <SvgText x="160" y="59" fontSize="22" fontWeight="bold" fill="#FDE047" textAnchor="middle">?</SvgText>
          <Rect x="224" y="18" width="52" height="68" rx="8" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2.5" />
          <Circle cx="250" cy="52" r="14" fill="#4ADE80" />
        </Svg>
      );
    case 'scramble':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 104">
          <Rect width="320" height="104" rx="12" fill="#FEF3C7" />
          {['W', 'O', 'R', 'D'].map((ch, i) => (
            <G key={ch}>
              <Rect x={58 + i * 52} y="28" width="44" height="48" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
              <SvgText x={80 + i * 52} y="60" fontSize="22" fontWeight="bold" fill="#92400E" textAnchor="middle">{ch}</SvgText>
            </G>
          ))}
        </Svg>
      );
    case 'sentence':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 104">
          <Rect width="320" height="104" rx="12" fill="#E0F2FE" />
          <Rect x="28" y="34" width="66" height="34" rx="8" fill="#0284C7" />
          <SvgText x="61" y="56" fontSize="13" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">The</SvgText>
          <Rect x="106" y="34" width="76" height="34" rx="8" fill="#0F766E" />
          <SvgText x="144" y="56" fontSize="13" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">green</SvgText>
          <Rect x="194" y="34" width="96" height="34" rx="8" fill="#6D28D9" />
          <SvgText x="242" y="56" fontSize="13" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">apple</SvgText>
        </Svg>
      );
    case 'blitz':
    default:
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 104">
          <Rect width="320" height="104" rx="12" fill="#DCFCE7" />
          <Circle cx="106" cy="52" r="24" fill="#16A34A" />
          <Path d="M96 52 L103 59 L117 44" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="214" cy="52" r="24" fill="#EF4444" />
          <Line x1="204" y1="42" x2="224" y2="62" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <Line x1="224" y1="42" x2="204" y2="62" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
  }
};

// ============================================================
// 1. MEMORY CARD FLIP (12 Flip Cards = 6 Visual Pairs)
// ============================================================
type DeckTheme = 'animals' | 'food' | 'travel' | 'work';

const DECK_CATS: Record<DeckTheme, string[]> = {
  animals: ['cat29', 'cat30'],
  food: ['cat11', 'cat12', 'cat13', 'cat14'],
  travel: ['cat21', 'cat22', 'cat23', 'cat24'],
  work: ['cat25', 'cat26', 'cat27', 'cat28'],
};

interface FlipTile {
  uid: string;
  wordId: string;
  word: string;
  svg: string;
  kind: 'pic' | 'word';
}

export const ArcadeMemoryMatch: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const arc = useArcadeLocale();
  const { sourceLang, showNativeHints } = useI18n();
  const [theme, setTheme] = useState<DeckTheme>('animals');
  const [seed, setSeed] = useState(1);
  const [openIdx, setOpenIdx] = useState<number[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const cards = useMemo<FlipTile[]>(() => {
    const allowed = new Set(DECK_CATS[theme]);
    const pool = ALL_VOCAB_WORDS.filter((w) => allowed.has(w.catId) && w.word.length <= 10);
    const chosen: ModularVocabEntry[] = [];
    for (let i = 0; i < pool.length && chosen.length < 6; i += 1) {
      const idx = (seed * 7 + i * 5) % pool.length;
      const item = pool[idx];
      if (!chosen.some((c) => c.id === item.id)) chosen.push(item);
    }
    const raw: FlipTile[] = [];
    for (const c of chosen) {
      raw.push({ uid: `${c.id}-p`, wordId: c.id, word: c.word, svg: c.svg, kind: 'pic' });
      raw.push({ uid: `${c.id}-w`, wordId: c.id, word: c.word, svg: c.svg, kind: 'word' });
    }
    // Deterministic Fisher-Yates shuffle based on seed
    for (let i = raw.length - 1; i > 0; i -= 1) {
      const j = (seed * 13 + i * 3) % (i + 1);
      const tmp = raw[i];
      raw[i] = raw[j];
      raw[j] = tmp;
    }
    return raw;
  }, [theme, seed]);

  const resetDeck = (nextTheme?: DeckTheme) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (nextTheme) setTheme(nextTheme);
    setSeed((s) => s + 1);
    setOpenIdx([]);
    setMatchedIds([]);
    setMoves(0);
  };

  const handleFlip = (idx: number) => {
    const card = cards[idx];
    if (!card || matchedIds.includes(card.wordId) || openIdx.includes(idx)) return;
    if (openIdx.length >= 2) return;

    tapHaptic('light');
    speakText(card.word);

    const nextOpen = [...openIdx, idx];
    setOpenIdx(nextOpen);

    if (nextOpen.length === 2) {
      setMoves((m) => m + 1);
      const first = cards[nextOpen[0]];
      const second = cards[nextOpen[1]];
      if (first.wordId === second.wordId) {
        tapHaptic('success');
        setMatchedIds((prev) => [...prev, first.wordId]);
        setOpenIdx([]);
      } else {
        timerRef.current = setTimeout(() => {
          setOpenIdx([]);
        }, 720);
      }
    }
  };

  const allMatched = cards.length > 0 && matchedIds.length >= 6;

  return (
    <View style={{ gap: 12 }}>
      <View style={styles.chipRow}>
        {(
          [
            ['animals', arc.memory.themes.animals],
            ['food', arc.memory.themes.food],
            ['travel', arc.memory.themes.travel],
            ['work', arc.memory.themes.work],
          ] as const
        ).map(([id, label]) => (
          <Pressable
            key={id}
            style={[ui.chip, theme === id && ui.chipActive]}
            onPress={() => resetDeck(id)}
          >
            <Text style={[ui.chipText, theme === id && ui.chipTextActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={[ui.card, { gap: 12 }]}>
        <View style={styles.rowBetween}>
          <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{arc.memory.kicker}</Text>
          <Text style={[styles.statText, { flexShrink: 0 }]}>
            {arc.memory.statsFmt(matchedIds.length, moves)}
          </Text>
        </View>

        <View style={styles.memoryGrid}>
          {cards.map((c, idx) => {
            const matched = matchedIds.includes(c.wordId);
            const open = matched || openIdx.includes(idx);
            const gloss =
              sourceLang !== 'en' && showNativeHints ? getVocabGloss(c.wordId, sourceLang) : null;
            return (
              <Pressable
                key={c.uid}
                onPress={() => handleFlip(idx)}
                style={[
                  styles.memoryCard,
                  open && styles.memoryCardOpen,
                  matched && styles.memoryCardDone,
                ]}
              >
                {open ? (
                  c.kind === 'pic' ? (
                    <VocabWordSvg svgKey={c.svg} size={50} />
                  ) : (
                    <View style={{ alignItems: 'center', width: '100%' }}>
                      <Text style={styles.memoryWordTxt} numberOfLines={2}>
                        {c.word}
                      </Text>
                      {gloss ? (
                        <Text style={styles.memoryNativeTxt} numberOfLines={2}>
                          {gloss.native}
                        </Text>
                      ) : null}
                    </View>
                  )
                ) : (
                  <View style={styles.cardBackCircle}>
                    <Text style={styles.cardBackQ}>?</Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        <View style={[styles.rowBetween, { flexWrap: 'wrap' }]}>
          <Pressable style={[ui.btnSecondary, { flexShrink: 1 }]} onPress={() => resetDeck()}>
            <IconRefresh size={14} color={COLORS.ink} />
            <Text style={ui.btnSecondaryText}>{arc.memory.newCardsBtn}</Text>
          </Pressable>
          {allMatched ? (
            <Pressable style={[ui.btnPrimary, { flex: 1, minWidth: 140 }]} onPress={onFinish}>
              <IconCheck size={15} color="#FFFFFF" />
              <Text style={ui.btnPrimaryText}>{arc.memory.collectXpBtn}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
};

// ============================================================
// 2. WORD SCRAMBLE BUILDER (Tap Jumbled Letters to Spell)
// ============================================================
export const ArcadeSpellScratch: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const arc = useArcadeLocale();
  const { sourceLang, showNativeHints, showTranslit } = useI18n();
  const rounds = useMemo<ModularVocabEntry[]>(() => {
    const candidates = ALL_VOCAB_WORDS.filter((w) => /^[A-Za-z]{4,7}$/.test(w.word));
    const picked: ModularVocabEntry[] = [];
    for (let i = 0; i < candidates.length && picked.length < 8; i += 17) {
      picked.push(candidates[i]);
    }
    return picked;
  }, []);

  const [idx, setIdx] = useState(0);
  const [chosenTileIndices, setChosenTileIndices] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const item = rounds[idx % rounds.length];
  const targetLetters = item.word.toUpperCase().split('');

  const tiles = useMemo(() => {
    const arr = targetLetters.map((ch, i) => ({ ch, orig: i }));
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = (idx * 5 + i * 3 + 1) % (i + 1);
      const t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    // Guarantee non-trivial order when possible
    if (arr.map((a) => a.ch).join('') === item.word.toUpperCase() && arr.length >= 2) {
      const t = arr[0];
      arr[0] = arr[arr.length - 1];
      arr[arr.length - 1] = t;
    }
    return arr;
  }, [item.id, idx]);

  const builtWord = chosenTileIndices.map((ti) => tiles[ti].ch).join('');
  const complete = builtWord.length === targetLetters.length;
  const isCorrect = complete && builtWord === item.word.toUpperCase();

  const handleTapTile = (tileIdx: number) => {
    if (chosenTileIndices.includes(tileIdx) || isCorrect) return;
    tapHaptic('light');
    const next = [...chosenTileIndices, tileIdx];
    setChosenTileIndices(next);
    if (next.length === targetLetters.length) {
      const formed = next.map((i) => tiles[i].ch).join('');
      if (formed === item.word.toUpperCase()) {
        tapHaptic('success');
        speakText(item.word);
        setScore((s) => s + 1);
      }
    }
  };

  const handleNext = () => {
    if (idx + 1 >= rounds.length) {
      onFinish();
    } else {
      setIdx((i) => i + 1);
      setChosenTileIndices([]);
    }
  };

  const itemGloss =
    sourceLang !== 'en' && showNativeHints ? getVocabGloss(item.id, sourceLang) : null;
  const itemNativeLabel = formatGlossTitle(itemGloss, sourceLang, showTranslit);

  return (
    <View style={[ui.card, { gap: 14, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{arc.scramble.wordFmt(idx + 1, rounds.length)}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>{arc.scramble.solvedFmt(score)}</Text>
        </View>
      </View>

      <View style={styles.bigSvgBox}>
        <VocabWordSvg svgKey={item.svg} size={88} />
      </View>

      {itemNativeLabel ? (
        <View style={{ alignItems: 'center', gap: 3 }}>
          <Text style={styles.nativeBadgeTxt}>{itemNativeLabel}</Text>
          <Text style={styles.clueTxt}>{itemGloss?.hint ?? item.hint}</Text>
        </View>
      ) : (
        <Text style={styles.clueTxt}>{item.hint}</Text>
      )}

      <Pressable
        style={styles.hearBtn}
        onPress={() => {
          tapHaptic('light');
          speakText(item.word);
        }}
      >
        <IconVolume size={15} color={COLORS.town} />
        <Text style={styles.hearTxt}>{arc.scramble.hearWordBtn}</Text>
      </Pressable>

      {/* Target Spelling Slots */}
      <View style={styles.slotRow}>
        {targetLetters.map((_, pos) => {
          const tileIdx = chosenTileIndices[pos];
          const ch = tileIdx !== undefined ? tiles[tileIdx].ch : '';
          return (
            <Pressable
              key={pos}
              onPress={() => {
                if (tileIdx !== undefined && !isCorrect) {
                  tapHaptic('light');
                  setChosenTileIndices((prev) => prev.filter((x) => x !== tileIdx));
                }
              }}
              style={[
                styles.letterSlot,
                isCorrect && styles.letterSlotOk,
                complete && !isCorrect && styles.letterSlotBad,
              ]}
            >
              <Text style={styles.letterSlotTxt}>{ch || '_'}</Text>
            </Pressable>
          );
        })}
      </View>

      {/* Scrambled Letter Tiles */}
      <View style={styles.slotRow}>
        {tiles.map((t, ti) => {
          const used = chosenTileIndices.includes(ti);
          return (
            <Pressable
              key={ti}
              disabled={used}
              onPress={() => handleTapTile(ti)}
              style={[styles.letterTile, used && { opacity: 0.25 }]}
            >
              <Text style={styles.letterTileTxt}>{t.ch}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={[styles.rowBetween, { width: '100%' }]}>
        {!isCorrect ? (
          <Pressable
            style={[ui.btnSecondary, { flex: 1 }]}
            onPress={() => setChosenTileIndices([])}
          >
            <Text style={ui.btnSecondaryText}>{arc.scramble.clearLettersBtn}</Text>
          </Pressable>
        ) : (
          <Pressable style={[ui.btnPrimary, { flex: 1 }]} onPress={handleNext}>
            <Text style={ui.btnPrimaryText}>
              {idx + 1 >= rounds.length ? arc.scramble.finishXpBtn : arc.scramble.nextWordBtn}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

// ============================================================
// 3. SENTENCE BUILDER (Tap Words in Order)
// ============================================================
const SENTENCE_ROUNDS = [
  { keyword: 'Apple', words: ['The', 'red', 'apple', 'is', 'sweet'], full: 'The red apple is sweet.' },
  { keyword: 'Whale', words: ['A', 'blue', 'whale', 'swims', 'fast'], full: 'A blue whale swims fast.' },
  { keyword: 'Chef', words: ['The', 'chef', 'bakes', 'warm', 'pizza'], full: 'The chef bakes warm pizza.' },
  { keyword: 'Train', words: ['Our', 'train', 'leaves', 'at', 'nine'], full: 'Our train leaves at nine.' },
  { keyword: 'Teacher', words: ['The', 'teacher', 'helps', 'every', 'student'], full: 'The teacher helps every student.' },
  { keyword: 'Umbrella', words: ['Bring', 'an', 'umbrella', 'for', 'rain'], full: 'Bring an umbrella for rain.' },
  { keyword: 'Camera', words: ['She', 'took', 'one', 'clear', 'photo'], full: 'She took one clear photo.' },
  { keyword: 'Book', words: ['Read', 'your', 'book', 'every', 'morning'], full: 'Read your book every morning.' },
];

export const ArcadeSentenceBuilder: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const arc = useArcadeLocale();
  const { sourceLang, showNativeHints } = useI18n();
  const [round, setRound] = useState(0);
  const [placed, setPlaced] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const cur = SENTENCE_ROUNDS[round % SENTENCE_ROUNDS.length];
  const vocabItem = useMemo(() => findVocab(cur.keyword), [cur.keyword]);

  const bank = useMemo(() => {
    const indexed = cur.words.map((w, i) => ({ w, i }));
    for (let i = indexed.length - 1; i > 0; i -= 1) {
      const j = (round * 3 + i * 2 + 1) % (i + 1);
      const t = indexed[i];
      indexed[i] = indexed[j];
      indexed[j] = t;
    }
    if (indexed.map((x) => x.w).join(' ') === cur.words.join(' ') && indexed.length > 1) {
      const t = indexed[0];
      indexed[0] = indexed[indexed.length - 1];
      indexed[indexed.length - 1] = t;
    }
    return indexed;
  }, [round, cur]);

  const formedSentence = placed.map((bi) => bank[bi].w).join(' ');
  const isRight = placed.length === cur.words.length && formedSentence === cur.words.join(' ');

  const handleToggleWord = (bankIdx: number) => {
    if (checked && isRight) return;
    tapHaptic('light');
    setChecked(false);
    setPlaced((prev) =>
      prev.includes(bankIdx) ? prev.filter((x) => x !== bankIdx) : [...prev, bankIdx]
    );
  };

  const handleCheck = () => {
    setChecked(true);
    if (isRight) {
      tapHaptic('success');
      speakText(cur.full);
    } else {
      tapHaptic('light');
    }
  };

  const handleNext = () => {
    if (round + 1 >= SENTENCE_ROUNDS.length) {
      onFinish();
    } else {
      setRound((r) => r + 1);
      setPlaced([]);
      setChecked(false);
    }
  };

  const sentenceNative =
    sourceLang !== 'en' && showNativeHints
      ? arc.sentence.sentenceHints[round % arc.sentence.sentenceHints.length]
      : null;

  return (
    <View style={[ui.card, { gap: 13 }]}>
      <View style={styles.rowBetween}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{arc.sentence.kickerFmt(round + 1, SENTENCE_ROUNDS.length)}</Text>
        <Pressable
          style={styles.hearBtn}
          onPress={() => {
            tapHaptic('light');
            speakText(cur.full);
          }}
        >
          <IconVolume size={14} color={COLORS.town} />
          <Text style={styles.hearTxt}>{arc.sentence.listenBtn}</Text>
        </Pressable>
      </View>

      <View style={{ alignItems: 'center', gap: 6 }}>
        <View style={styles.bigSvgBox}>
          <VocabWordSvg svgKey={vocabItem.svg} size={82} />
        </View>
        {sentenceNative ? <Text style={styles.sentenceHintTxt}>{sentenceNative}</Text> : null}
      </View>

      {/* Sentence Answer Tray */}
      <View
        style={[
          styles.sentenceTray,
          checked && (isRight ? styles.letterSlotOk : styles.letterSlotBad),
        ]}
      >
        {placed.length === 0 ? (
          <Text style={styles.trayHint}>{arc.sentence.trayHint}</Text>
        ) : (
          placed.map((bi) => (
            <Pressable
              key={bi}
              onPress={() => handleToggleWord(bi)}
              style={styles.wordPillPlaced}
            >
              <Text style={styles.wordPillPlacedTxt}>{bank[bi].w}</Text>
            </Pressable>
          ))
        )}
      </View>

      {/* Word Bank */}
      <View style={styles.slotRow}>
        {bank.map((entry, bi) => {
          const used = placed.includes(bi);
          return (
            <Pressable
              key={bi}
              disabled={used}
              onPress={() => handleToggleWord(bi)}
              style={[styles.wordBankTile, used && { opacity: 0.25 }]}
            >
              <Text style={styles.wordBankTxt}>{entry.w}</Text>
            </Pressable>
          );
        })}
      </View>

      {checked && !isRight ? (
        <View style={ui.feedbackWarn}>
          <Text style={ui.feedbackTextWarn}>{arc.sentence.wrongMsg}</Text>
        </View>
      ) : null}

      {checked && isRight ? (
        <View style={{ gap: 8 }}>
          <View style={ui.feedbackOk}>
            <IconCheck size={15} color={COLORS.foundations} />
            <Text style={ui.feedbackTextOk}>{cur.full}</Text>
          </View>
          <Pressable style={ui.btnPrimary} onPress={handleNext}>
            <Text style={ui.btnPrimaryText}>
              {round + 1 >= SENTENCE_ROUNDS.length ? arc.sentence.finishXpBtn : arc.sentence.nextSentenceBtn}
            </Text>
          </Pressable>
        </View>
      ) : (
        <View style={[styles.rowBetween, { flexWrap: 'wrap' }]}>
          <Pressable
            style={[ui.btnSecondary, { minWidth: 96, flexGrow: 0.4, flexShrink: 1 }]}
            onPress={() => {
              setPlaced([]);
              setChecked(false);
            }}
          >
            <Text style={ui.btnSecondaryText}>{arc.sentence.resetBtn}</Text>
          </Pressable>
          <Pressable
            style={[ui.btnPrimary, { minWidth: 132, flex: 1, opacity: placed.length === cur.words.length ? 1 : 0.45 }]}
            disabled={placed.length !== cur.words.length}
            onPress={handleCheck}
          >
            <Text style={ui.btnPrimaryText}>{arc.sentence.checkBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

// ============================================================
// 4. SPEED PICTURE BLITZ (True or False + Streak Combo)
// ============================================================
export const ArcadeTrueFalseBlitz: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const arc = useArcadeLocale();
  const { sourceLang, showNativeHints, showTranslit } = useI18n();
  const deck = useMemo(() => {
    const out: Array<{ shown: ModularVocabEntry; label: string; isTrue: boolean }> = [];
    for (let i = 0; i < 10; i += 1) {
      const target = ALL_VOCAB_WORDS[(i * 79 + 11) % ALL_VOCAB_WORDS.length];
      const decoy = ALL_VOCAB_WORDS[(i * 113 + 37) % ALL_VOCAB_WORDS.length];
      const truth = i % 2 === 0;
      out.push({
        shown: target,
        label: truth ? target.word : decoy.word,
        isTrue: truth,
      });
    }
    return out;
  }, []);

  const [round, setRound] = useState(0);
  const [answered, setAnswered] = useState<'yes' | 'no' | null>(null);
  const [streak, setStreak] = useState(0);
  const [hits, setHits] = useState(0);

  const card = deck[round];
  const isCorrect =
    answered !== null &&
    ((answered === 'yes' && card.isTrue) || (answered === 'no' && !card.isTrue));

  const pick = (choice: 'yes' | 'no') => {
    if (answered !== null) return;
    const right = (choice === 'yes' && card.isTrue) || (choice === 'no' && !card.isTrue);
    tapHaptic(right ? 'success' : 'light');
    speakText(card.shown.word);
    setAnswered(choice);
    if (right) {
      setHits((h) => h + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const next = () => {
    if (round + 1 >= deck.length) {
      onFinish();
    } else {
      setRound((r) => r + 1);
      setAnswered(null);
    }
  };

  const claimVocab = findVocab(card.label);
  const claimGloss =
    sourceLang !== 'en' && showNativeHints ? getVocabGloss(claimVocab.id, sourceLang) : null;
  const claimHint = formatGlossTitle(claimGloss, sourceLang, showTranslit);

  return (
    <View style={[ui.card, { gap: 14, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{arc.blitz.kickerFmt(round + 1, deck.length)}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>
            {arc.blitz.statsFmt(hits, streak)}
          </Text>
        </View>
      </View>

      <View style={styles.bigSvgBox}>
        <VocabWordSvg svgKey={card.shown.svg} size={96} />
      </View>

      <View style={styles.claimBox}>
        <Text style={styles.claimPrompt}>{arc.blitz.claimPrompt}</Text>
        <Text style={styles.claimWord}>{card.label}</Text>
        {claimHint ? <Text style={styles.nativeBadgeTxt}>{claimHint}</Text> : null}
      </View>

      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Pressable
          onPress={() => pick('yes')}
          style={[
            styles.tfBtn,
            { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundations },
            answered === 'yes' && { borderWidth: 3 },
          ]}
        >
          <IconCheck size={20} color={COLORS.foundations} strokeWidth={2.8} />
          <Text style={[styles.tfText, { color: COLORS.foundations }]}>{arc.blitz.yesBtn}</Text>
        </Pressable>

        <Pressable
          onPress={() => pick('no')}
          style={[
            styles.tfBtn,
            { backgroundColor: COLORS.abilitiesSoft, borderColor: COLORS.abilities },
            answered === 'no' && { borderWidth: 3 },
          ]}
        >
          <IconClose size={20} color={COLORS.abilities} strokeWidth={2.6} />
          <Text style={[styles.tfText, { color: COLORS.abilities }]}>{arc.blitz.noBtn}</Text>
        </Pressable>
      </View>

      {answered !== null ? (
        <View style={{ width: '100%', gap: 8 }}>
          <Text style={styles.blitzResult}>
            {isCorrect
              ? arc.blitz.correctFmt(card.shown.word)
              : arc.blitz.wrongFmt(card.shown.word)}
          </Text>
          <Pressable style={ui.btnPrimary} onPress={next}>
            <Text style={ui.btnPrimaryText}>
              {round + 1 >= deck.length ? arc.blitz.finishXpBtn : arc.blitz.nextPictureBtn}
            </Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  statText: { fontSize: 12, fontWeight: '700', color: COLORS.foundations },
  memoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between' },
  memoryCard: {
    width: '30.8%',
    minHeight: 78,
    borderRadius: RADIUS.md,
    backgroundColor: '#6D28D9',
    borderWidth: 2,
    borderColor: '#4C1D95',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
  },
  memoryCardOpen: {
    backgroundColor: '#FFFFFF',
    borderColor: COLORS.town,
  },
  memoryCardDone: {
    backgroundColor: COLORS.foundationsSoft,
    borderColor: COLORS.foundations,
  },
  cardBackCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBackQ: { fontSize: 18, fontWeight: '800', color: '#FDE047' },
  memoryWordTxt: { fontSize: 12, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  memoryNativeTxt: { fontSize: 10, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center', marginTop: 1 },
  nativeBadgeTxt: { fontSize: 13.5, fontWeight: '700', color: COLORS.town, textAlign: 'center' },
  sentenceHintTxt: { fontSize: 13, fontWeight: '600', color: COLORS.town, textAlign: 'center', lineHeight: 19 },
  bigSvgBox: {
    width: 112,
    height: 112,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clueTxt: { fontSize: 14, color: COLORS.inkSecondary, textAlign: 'center' },
  hearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.townSoft,
    borderWidth: 1,
    borderColor: COLORS.town,
  },
  hearTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.town },
  slotRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, justifyContent: 'center' },
  letterSlot: {
    width: 38,
    height: 44,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.8,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterSlotOk: { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundations },
  letterSlotBad: { backgroundColor: COLORS.abilitiesSoft, borderColor: COLORS.abilities },
  letterSlotTxt: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  letterTile: {
    width: 40,
    height: 44,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTileTxt: { fontSize: 17, fontWeight: '800', color: COLORS.ink },
  sentenceTray: {
    minHeight: 54,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    padding: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
  },
  trayHint: { fontSize: 13, color: COLORS.inkMuted },
  wordPillPlaced: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.ink,
  },
  wordPillPlacedTxt: { fontSize: 13.5, fontWeight: '700', color: '#FFFFFF' },
  wordBankTile: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
  },
  wordBankTxt: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  claimBox: { alignItems: 'center', gap: 3 },
  claimPrompt: { fontSize: 13.5, color: COLORS.inkSecondary },
  claimWord: { fontSize: 22, fontWeight: '800', color: COLORS.ink },
  tfBtn: {
    flex: 1,
    minHeight: 56,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: RADIUS.lg,
    borderWidth: 1.8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  tfText: { flexShrink: 1, fontSize: 16, fontWeight: '800', textAlign: 'center' },
  blitzResult: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
});
