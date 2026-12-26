import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { IllustratedWordSvg } from '../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../core/adapters';
import {
  VISUAL_DICTIONARY_WORDS,
  VOCAB_BUILDER_SECTIONS,
  type VocabFlashEntry,
} from '../../data/multiBooks';
import { useI18n } from '../../i18n/I18nContext';
import {
  useLibraryBaseLocale,
  type AtlasCategoryFilter,
} from '../../i18n/curriculum/library.base';
import { getVisualDictGloss } from '../../i18n/curriculum/library.dict';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type CatFilter =
  | 'All'
  | 'Fruit & Veg'
  | 'Body & Health'
  | 'Weather & Earth'
  | 'Animals'
  | 'Space & Travel'
  | 'Home & Food'
  | 'Clothes & Hobbies'
  | 'Tech & School';

const CATS: CatFilter[] = [
  'All',
  'Fruit & Veg',
  'Body & Health',
  'Weather & Earth',
  'Animals',
  'Space & Travel',
  'Home & Food',
  'Clothes & Hobbies',
  'Tech & School',
];

const ODD_ONE_OUT = [
  { icon: 'vb:peach' as const, prompt: 'Pick the word that does NOT belong (Fruit vs Meat):', opts: ['walnut', 'pork', 'cashew nut'], ans: 'pork' },
  { icon: 'vb:lemon' as const, prompt: 'Odd one out (Fruit vs Egg part):', opts: ['pineapple', 'peach', 'yolk'], ans: 'yolk' },
  { icon: 'vb:eggplant' as const, prompt: 'Match UK word for "eggplant":', opts: ['courgette', 'aubergine', 'crisps'], ans: 'aubergine' },
  { icon: 'vb:chips' as const, prompt: 'Match UK word for bagged "chips":', opts: ['crisps', 'spanner', 'plaster'], ans: 'crisps' },
  { icon: 'vb:vacuum' as const, prompt: 'Match UK everyday word for "vacuum":', opts: ['hoover', 'trolley', 'boot'], ans: 'hoover' },
  { icon: 'vb:bandage' as const, prompt: 'Match UK clinic word for "bandage":', opts: ['plaster', 'chemist', 'jumper'], ans: 'plaster' },
  { icon: 'vb:corn' as const, prompt: 'Match US word for "sweetcorn":', opts: ['corn', 'aubergine', 'courgette'], ans: 'corn' },
  { icon: 'home:couch' as const, prompt: 'Match UK word for "couch":', opts: ['sofa', 'wardrobe', 'duvet'], ans: 'sofa' },
  { icon: 'cloth:sneakers' as const, prompt: 'Match UK word for "sneakers":', opts: ['trainers', 'slippers', 'wellies'], ans: 'trainers' },
  { icon: 'food:cookie' as const, prompt: 'Match UK snack word for "cookie":', opts: ['biscuit', 'pastry', 'muffin'], ans: 'biscuit' },
];

export const VocabAtlasStudio: React.FC = () => {
  const lib = useLibraryBaseLocale();
  const { sourceLang, showNativeHints } = useI18n();
  const [tab, setTab] = useState<'cards' | 'quiz' | 'drills' | 'syllabus'>('cards');
  const [cat, setCat] = useState<CatFilter>('All');
  const [gridLimit, setGridLimit] = useState(24);
  const [active, setActive] = useState<VocabFlashEntry>(VISUAL_DICTIONARY_WORDS[0]);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [oddAns, setOddAns] = useState<Record<number, string>>({});

  const visibleWords = useMemo(
    () =>
      cat === 'All'
        ? VISUAL_DICTIONARY_WORDS
        : VISUAL_DICTIONARY_WORDS.filter((w) => w.category === cat),
    [cat]
  );

  const quizRounds = useMemo(() => {
    const items = VISUAL_DICTIONARY_WORDS;
    const target = items[(round * 7) % items.length];
    const opts = [
      target,
      items[(round * 7 + 5) % items.length],
      items[(round * 7 + 13) % items.length],
      items[(round * 7 + 21) % items.length],
    ].sort((a, b) => a.word.localeCompare(b.word));
    return { target, opts };
  }, [round]);

  const activeGloss =
    sourceLang !== 'en' && showNativeHints ? getVisualDictGloss(active.word, sourceLang) : null;
  const targetGloss =
    sourceLang !== 'en' && showNativeHints
      ? getVisualDictGloss(quizRounds.target.word, sourceLang)
      : null;

  return (
    <View style={{ gap: 12 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {[
          ['cards', lib.atlas.tabs.cardsFmt(VISUAL_DICTIONARY_WORDS.length)],
          ['quiz', lib.atlas.tabs.quiz],
          ['drills', lib.atlas.tabs.drills],
          ['syllabus', lib.atlas.tabs.syllabus],
        ].map(([id, lbl]) => (
          <Pressable
            key={id}
            style={[ui.chip, tab === id && ui.chipActive]}
            onPress={() => { tapHaptic('light'); setTab(id as 'cards' | 'quiz' | 'drills' | 'syllabus'); }}
          >
            <Text style={[ui.chipText, tab === id && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {tab === 'cards' && (
        <View style={[ui.card, { gap: 11 }]}>
          <View style={styles.hero}>
            <IllustratedWordSvg icon={active.icon} size={74} />
            <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
              <Text style={styles.eyebrow}>
                {(lib.atlas.categories[active.category as AtlasCategoryFilter] ?? active.category).toUpperCase()}
              </Text>
              <Text style={styles.big}>{active.word}</Text>
              {activeGloss ? <Text style={styles.nativeSpot}>{activeGloss.native}</Text> : null}
              {active.uk && <Text style={styles.ukTag}>{lib.atlas.ukPrefix} {active.uk}</Text>}
              <Text style={ui.screenSub}>{activeGloss?.hint ?? active.hint}</Text>
            </View>
            <Pressable onPress={() => speakText(`${active.word}. ${active.hint}`)}>
              <IconVolume size={18} color={COLORS.home} />
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {CATS.map((c) => (
              <Pressable key={c} style={[ui.chip, cat === c && ui.chipActive]} onPress={() => { setCat(c); setGridLimit(24); }}>
                <Text style={[ui.chipText, cat === c && ui.chipTextActive]}>
                  {lib.atlas.categories[c]}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.grid4}>
            {visibleWords.slice(0, gridLimit).map((w) => {
              const tGloss =
                sourceLang !== 'en' && showNativeHints ? getVisualDictGloss(w.word, sourceLang) : null;
              return (
                <Pressable
                  key={w.word}
                  style={[styles.tile, active.word === w.word && styles.ok]}
                  onPress={() => { setActive(w); tapHaptic('light'); speakText(w.word); }}
                >
                  <IllustratedWordSvg icon={w.icon} size={44} />
                  <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.76}>{w.word}</Text>
                  {tGloss ? (
                    <Text style={styles.tileNative} numberOfLines={2}>{tGloss.native}</Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
          {visibleWords.length > gridLimit ? (
            <Pressable style={ui.btnSecondary} onPress={() => setGridLimit((n) => n + 32)}>
              <Text style={ui.btnSecondaryText}>
                {lib.atlas.showMoreFmt(visibleWords.length - gridLimit)}
              </Text>
            </Pressable>
          ) : null}
        </View>
      )}

      {tab === 'quiz' && (
        <View style={[ui.card, { gap: 11 }]}>
          <View style={styles.rowBetween}>
            <Text style={[styles.eyebrow, { flex: 1, flexShrink: 1 }]}>{lib.atlas.quizHeaderFmt(round + 1, score)}</Text>
            <Pressable onPress={() => speakText(quizRounds.target.word)}>
              <IconVolume size={17} color={COLORS.home} />
            </Pressable>
          </View>
          <Text style={styles.big}>{lib.atlas.tapPromptFmt(quizRounds.target.word)}</Text>
          {targetGloss ? <Text style={styles.nativeSpot}>{targetGloss.native}</Text> : null}
          <Text style={ui.screenSub}>{targetGloss?.hint ?? quizRounds.target.hint}</Text>
          <View style={styles.grid2}>
            {quizRounds.opts.map((opt) => {
              const ok = picked === opt.word && opt.word === quizRounds.target.word;
              const bad = picked === opt.word && opt.word !== quizRounds.target.word;
              return (
                <Pressable
                  key={opt.word}
                  style={[styles.qTile, ok && styles.ok, bad && styles.bad]}
                  onPress={() => {
                    if (picked) return;
                    setPicked(opt.word);
                    const right = opt.word === quizRounds.target.word;
                    tapHaptic(right ? 'success' : 'light');
                    if (right) setScore((s) => s + 1);
                    setTimeout(() => {
                      setPicked(null);
                      setRound((r) => r + 1);
                    }, 700);
                  }}
                >
                  <IllustratedWordSvg icon={opt.icon} size={66} />
                  {picked === opt.word && (
                    <Text style={{ fontSize: 11.5, fontWeight: '700', color: ok ? COLORS.home : COLORS.questions }}>
                      {ok ? lib.atlas.exactMatch : opt.word}
                    </Text>
                  )}
                </Pressable>
              );
            })}
          </View>
          {score > 0 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.home} />
              <Text style={ui.feedbackTextOk}>{lib.atlas.streakFmt(score)}</Text>
            </View>
          )}
        </View>
      )}

      {tab === 'drills' && (
        <View style={[ui.card, { gap: 11 }]}>
          <Text style={styles.big}>{lib.atlas.drillsHeading}</Text>
          {ODD_ONE_OUT.map((d, i) => (
            <View key={d.prompt} style={styles.vCard}>
              <IllustratedWordSvg icon={d.icon} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 6 }}>
                <Text style={styles.bold}>{lib.atlas.drillPrompts[i] ?? d.prompt}</Text>
                <View style={styles.row}>
                  {d.opts.map((opt) => (
                    <Pressable
                      key={opt}
                      style={[
                        styles.drillBtn,
                        oddAns[i] === opt && (opt === d.ans ? styles.ok : styles.bad),
                      ]}
                      onPress={() => {
                        setOddAns((p) => ({ ...p, [i]: opt }));
                        tapHaptic(opt === d.ans ? 'success' : 'light');
                      }}
                    >
                      <Text style={[styles.bold, { textAlign: 'center', flexShrink: 1 }]}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
        </View>
      )}

      {tab === 'syllabus' && (
        <View style={{ gap: 10 }}>
          {VOCAB_BUILDER_SECTIONS.map((sec, sIdx) => (
            <View key={sec.section} style={[ui.card, { gap: 8 }]}>
              <View style={styles.secHead}>
                <IllustratedWordSvg icon={sec.icon} size={46} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[styles.eyebrow, { color: sec.color }]}>
                    {lib.atlas.modulesPrefix} {sec.range}
                  </Text>
                  <Text style={styles.secTitle}>{lib.atlas.sectionTitles[sIdx] ?? sec.section}</Text>
                </View>
                <View style={[styles.badgePill, { backgroundColor: sec.soft }]}>
                  <Text style={[styles.badgeTxt, { color: sec.color }]}>
                    {lib.atlas.unitsCountFmt(sec.topics.length)}
                  </Text>
                </View>
              </View>
              <View style={styles.tagWrap}>
                {sec.topics.map((t) => (
                  <Pressable key={t} style={styles.topicChip} onPress={() => speakText(t)}>
                    <Text style={styles.topicTxt}>{t}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.home, letterSpacing: 0.6 },
  big: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  ukTag: { fontSize: 11.5, fontWeight: '700', color: COLORS.hobbies },
  nativeSpot: { fontSize: 14.5, fontWeight: '700', color: COLORS.home, lineHeight: 21 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { width: '100%', fontSize: 9.8, lineHeight: 14, fontWeight: '600', color: COLORS.ink, textAlign: 'center' },
  tileNative: { width: '100%', fontSize: 9, lineHeight: 13.5, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  qTile: { width: '47.5%', alignItems: 'center', gap: 4, paddingVertical: 14, paddingHorizontal: 8, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  secHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  secTitle: { fontSize: 15.5, fontWeight: '700', color: COLORS.ink },
  badgePill: { flexShrink: 0, paddingHorizontal: 9, paddingVertical: 3, borderRadius: RADIUS.pill },
  badgeTxt: { fontSize: 11, fontWeight: '700' },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  topicChip: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: RADIUS.pill, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  topicTxt: { fontSize: 11.5, fontWeight: '600', color: COLORS.inkSecondary },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  drillBtn: { flex: 1, minWidth: 68, minHeight: 36, paddingHorizontal: 8, paddingVertical: 6, borderRadius: RADIUS.sm, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  bold: { fontSize: 12.2, fontWeight: '700', color: COLORS.ink },
});
