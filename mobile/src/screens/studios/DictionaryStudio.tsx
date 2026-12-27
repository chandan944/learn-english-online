import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { IconSearch, IconVolume } from '../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../components/IllustratedWord';
import { VocabArtwork } from '../../components/vocabs/VocabArtwork';
import { VocabWordSvg } from '../../components/vocabs/VocabWordSvg';
import { speakText, tapHaptic } from '../../core/adapters';
import { VISUAL_DICTIONARY_WORDS } from '../../data/multiBooks';
import { ALL_VOCAB_WORDS } from '../../data/vocabs/allWords';
import { VOCAB_CATEGORIES } from '../../data/vocabs/registry';
import type { ModularVocabEntry, VocabCatId } from '../../data/vocabs/types';
import { useI18n } from '../../i18n/I18nContext';
import {
  useLibraryBaseLocale,
  type AtlasCategoryFilter,
} from '../../i18n/curriculum/library.base';
import { getVisualDictGloss } from '../../i18n/curriculum/library.dict';
import { CATEGORY_TITLES_LOCALIZED } from '../../i18n/vocabs/registry.localized';
import { formatGlossTitle, getVocabGloss } from '../../i18n/vocabs/resolveVocab';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type DictEntry = {
  key: string;
  wordId?: string;
  catId?: VocabCatId;
  word: string;
  category: string;
  uk?: string;
  hint: string;
  kind: 'atlas' | 'vocab';
  icon?: WordIconRef;
  svgKey?: string;
  vocabEntry?: ModularVocabEntry;
};

function mapCatToGroup(catId: string): string {
  const n = Number(catId.replace('cat', ''));
  if (n <= 3) return 'Basics & People';
  if (n <= 6) return 'Body & Health';
  if (n <= 15) return 'Home & Food';
  if (n <= 21) return 'Clothes, Shop & Town';
  if (n <= 24) return 'Travel & Directions';
  if (n <= 30) return 'Work, Tech & Nature';
  if (n <= 33) return 'Sports, Art & Tools';
  return 'Space, Events & Actions';
}

const CAT_TITLES: Record<string, string> = {};
for (const c of VOCAB_CATEGORIES) CAT_TITLES[c.id] = c.title;

const ALL_DICT_ENTRIES: DictEntry[] = (() => {
  const seen = new Set<string>();
  const combined: DictEntry[] = [];
  for (const v of VISUAL_DICTIONARY_WORDS) {
    const lw = v.word.toLowerCase();
    seen.add(lw);
    combined.push({
      key: `atlas-${v.word}`,
      word: v.word,
      category: v.category,
      uk: v.uk,
      hint: v.hint,
      kind: 'atlas',
      icon: v.icon,
    });
  }
  for (const w of ALL_VOCAB_WORDS) {
    const lw = w.word.toLowerCase();
    if (seen.has(lw)) continue;
    seen.add(lw);
    combined.push({
      key: `voc-${w.id}`,
      wordId: w.id,
      catId: w.catId,
      word: w.word,
      category: CAT_TITLES[w.catId] || mapCatToGroup(w.catId),
      uk: w.uk,
      hint: w.hint,
      kind: 'vocab',
      svgKey: w.svg,
      vocabEntry: w,
    });
  }
  return combined;
})();

export const DictionaryStudio: React.FC = () => {
  const lib = useLibraryBaseLocale();
  const { sourceLang, showNativeHints, showTranslit, nativeTextStyle } = useI18n();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<string>('All');
  const [limit, setLimit] = useState(24);
  const [selected, setSelected] = useState<DictEntry>(ALL_DICT_ENTRIES[0]);

  const resolveEntryMeta = (entry: DictEntry) => {
    let nativeTitle: string | null = null;
    let hintText = entry.hint;
    if (sourceLang !== 'en' && showNativeHints) {
      if (entry.kind === 'atlas') {
        const g = getVisualDictGloss(entry.word, sourceLang);
        if (g) {
          nativeTitle = g.native;
          hintText = g.hint;
        }
      } else if (entry.wordId) {
        const g = getVocabGloss(entry.wordId, sourceLang);
        if (g) {
          nativeTitle = formatGlossTitle(g, sourceLang, showTranslit);
          hintText = g.hint;
        }
      }
    }
    const categoryTitle =
      sourceLang !== 'en'
        ? entry.kind === 'atlas'
          ? lib.atlas.categories[entry.category as AtlasCategoryFilter] ?? entry.category
          : entry.catId
          ? CATEGORY_TITLES_LOCALIZED[sourceLang]?.[entry.catId] ?? entry.category
          : entry.category
        : entry.category;
    return { nativeTitle, hintText, categoryTitle };
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_DICT_ENTRIES.filter((e) => {
      const matchGroup = group === 'All' || e.category.toLowerCase().includes(group.toLowerCase());
      if (!matchGroup) return false;
      if (!q) return true;
      if (
        e.word.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.hint.toLowerCase().includes(q) ||
        (e.uk && e.uk.toLowerCase().includes(q))
      ) {
        return true;
      }
      if (sourceLang !== 'en') {
        if (e.kind === 'atlas') {
          const g = getVisualDictGloss(e.word, sourceLang);
          if (g && (g.native.toLowerCase().includes(q) || g.hint.toLowerCase().includes(q))) return true;
        } else if (e.wordId) {
          const g = getVocabGloss(e.wordId, sourceLang);
          if (g && (g.native.toLowerCase().includes(q) || g.hint.toLowerCase().includes(q))) return true;
        }
      }
      return false;
    });
  }, [query, group, sourceLang]);

  const visible = filtered.slice(0, limit);
  const filters = ['All', 'Body', 'Food', 'Animals', 'Travel', 'Tech', 'School', 'Weather'];
  const selectedMeta = resolveEntryMeta(selected);

  return (
    <View style={{ gap: 12 }}>
      <View style={styles.searchBar}>
        <IconSearch size={16} color={COLORS.inkTertiary} />
        <TextInput
          style={{ flex: 1, minWidth: 0, fontSize: 14, color: COLORS.ink, paddingVertical: 0 }}
          placeholder={lib.dictionary.searchPlaceholderFmt(ALL_DICT_ENTRIES.length)}
          placeholderTextColor={COLORS.inkMuted}
          value={query}
          onChangeText={(txt) => {
            setQuery(txt);
            setLimit(24);
          }}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {filters.map((f, fIdx) => (
          <Pressable
            key={f}
            style={[ui.chip, group === f && ui.chipActive]}
            onPress={() => {
              tapHaptic('light');
              setGroup(f);
              setLimit(24);
            }}
          >
            <Text style={[ui.chipText, group === f && ui.chipTextActive]}>
              {lib.dictionary.filters[fIdx] ?? f}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={[ui.card, { gap: 10 }]}>
        <View style={styles.spot}>
          {selected.kind === 'atlas' && selected.icon ? (
            <IllustratedWordSvg icon={selected.icon} size={82} />
          ) : selected.vocabEntry ? (
            <VocabArtwork entry={selected.vocabEntry} size={82} borderRadius={12} />
          ) : (
            <VocabWordSvg svgKey={selected.svgKey || 'c01:hello'} size={82} />
          )}
          <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
            <Text style={styles.eyebrow}>{selectedMeta.categoryTitle}</Text>
            <Text style={styles.spotTitle}>{selected.word}</Text>
            {selectedMeta.nativeTitle ? (
              <Text style={[styles.nativeSpot, nativeTextStyle]}>{selectedMeta.nativeTitle}</Text>
            ) : null}
            {selected.uk ? <Text style={styles.uk}>{lib.dictionary.ukPrefix} {selected.uk}</Text> : null}
            <Text style={[ui.screenSub, nativeTextStyle]}>{selectedMeta.hintText}</Text>
          </View>
          <Pressable
            style={styles.speakBtn}
            onPress={() => speakText(`${selected.word}. ${selected.hint}`)}
          >
            <IconVolume size={19} color={COLORS.questions} />
          </Pressable>
        </View>
      </View>

      <View style={styles.grid}>
        {visible.map((entry) => {
          const entryMeta = resolveEntryMeta(entry);
          return (
            <Pressable
              key={entry.key}
              style={[styles.card, selected.key === entry.key && styles.cardActive]}
              onPress={() => {
                setSelected(entry);
                tapHaptic('light');
                speakText(entry.word);
              }}
            >
              {entry.kind === 'atlas' && entry.icon ? (
                <IllustratedWordSvg icon={entry.icon} size={50} />
              ) : entry.vocabEntry ? (
                <VocabArtwork entry={entry.vocabEntry} size={50} borderRadius={9} />
              ) : (
                <VocabWordSvg svgKey={entry.svgKey || 'c01:hello'} size={50} />
              )}
              <Text style={styles.word} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.78}>{entry.word}</Text>
              <Text style={[styles.cat, nativeTextStyle]} numberOfLines={2}>
                {entryMeta.nativeTitle ?? entryMeta.categoryTitle}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {filtered.length > limit ? (
        <Pressable
          style={ui.btnSecondary}
          onPress={() => setLimit((prev) => prev + 60)}
        >
          <Text style={ui.btnSecondaryText}>
            {lib.dictionary.showMoreFmt(filtered.length - limit)}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, paddingHorizontal: 12, paddingVertical: 4, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  spot: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.questions, textTransform: 'uppercase', letterSpacing: 0.6 },
  spotTitle: { fontSize: 21, fontWeight: '800', color: COLORS.ink },
  nativeSpot: { fontSize: 15, fontWeight: '700', color: COLORS.questions, lineHeight: 21 },
  uk: { fontSize: 12, fontWeight: '700', color: COLORS.hobbies },
  speakBtn: { flexShrink: 0, width: 42, height: 42, borderRadius: 21, backgroundColor: COLORS.questionsSoft, borderWidth: 1, borderColor: COLORS.questionsBorder, alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  card: { width: '30.8%', alignItems: 'center', gap: 5, paddingVertical: 10, paddingHorizontal: 6, borderRadius: RADIUS.lg, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  cardActive: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  word: { width: '100%', fontSize: 12, lineHeight: 16, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  cat: { width: '100%', fontSize: 9.5, lineHeight: 13.5, color: COLORS.inkTertiary, textAlign: 'center' },
});
