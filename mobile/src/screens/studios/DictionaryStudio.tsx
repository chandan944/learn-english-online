import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { IconSearch, IconVolume } from '../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../components/IllustratedWord';
import { VocabWordSvg } from '../../components/vocabs/VocabWordSvg';
import { speakText, tapHaptic } from '../../core/adapters';
import { VISUAL_DICTIONARY_WORDS } from '../../data/multiBooks';
import { ALL_VOCAB_WORDS } from '../../data/vocabs/allWords';
import { VOCAB_CATEGORIES } from '../../data/vocabs/registry';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type DictEntry = {
  key: string;
  word: string;
  category: string;
  uk?: string;
  hint: string;
  kind: 'atlas' | 'vocab';
  icon?: WordIconRef;
  svgKey?: string;
};

function mapCatToGroup(catId: string): string {
  const n = Number(catId.replace('cat', ''));
  if (n <= 3) return 'Basics & People';
  if (n <= 6) return 'Body & Health';
  if (n <= 15) return 'Home & Food';
  if (n <= 21) return 'Clothes, Shop & Town';
  if (n <= 24) return 'Travel & Directions';
  return 'Work, Tech & Nature';
}

export const DictionaryStudio: React.FC = () => {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<string>('All');
  const [limit, setLimit] = useState(48);

  const catTitles = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of VOCAB_CATEGORIES) map[c.id] = c.title;
    return map;
  }, []);

  const allEntries = useMemo<DictEntry[]>(() => {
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
        word: w.word,
        category: catTitles[w.catId] || mapCatToGroup(w.catId),
        uk: w.uk,
        hint: w.hint,
        kind: 'vocab',
        svgKey: w.svg,
      });
    }
    return combined;
  }, [catTitles]);

  const [selected, setSelected] = useState<DictEntry>(allEntries[0]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter((e) => {
      const matchGroup = group === 'All' || e.category.toLowerCase().includes(group.toLowerCase());
      const matchQ =
        !q ||
        e.word.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.hint.toLowerCase().includes(q) ||
        (e.uk && e.uk.toLowerCase().includes(q));
      return matchGroup && matchQ;
    });
  }, [allEntries, query, group]);

  const visible = filtered.slice(0, limit);
  const filters = ['All', 'Body', 'Food', 'Animals', 'Travel', 'Tech', 'School', 'Weather'];

  return (
    <View style={{ gap: 12 }}>
      <View style={styles.searchBar}>
        <IconSearch size={16} color={COLORS.inkTertiary} />
        <TextInput
          style={{ flex: 1, fontSize: 14, color: COLORS.ink }}
          placeholder={`Search ${allEntries.length} visual words...`}
          placeholderTextColor={COLORS.inkMuted}
          value={query}
          onChangeText={(txt) => {
            setQuery(txt);
            setLimit(48);
          }}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {filters.map((f) => (
          <Pressable
            key={f}
            style={[ui.chip, group === f && ui.chipActive]}
            onPress={() => {
              tapHaptic('light');
              setGroup(f);
              setLimit(48);
            }}
          >
            <Text style={[ui.chipText, group === f && ui.chipTextActive]}>{f}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={[ui.card, { gap: 10 }]}>
        <View style={styles.spot}>
          {selected.kind === 'atlas' && selected.icon ? (
            <IllustratedWordSvg icon={selected.icon} size={82} />
          ) : (
            <VocabWordSvg svgKey={selected.svgKey || 'c01:hello'} size={82} />
          )}
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.eyebrow}>{selected.category}</Text>
            <Text style={styles.spotTitle}>{selected.word}</Text>
            {selected.uk ? <Text style={styles.uk}>UK: {selected.uk}</Text> : null}
            <Text style={ui.screenSub}>{selected.hint}</Text>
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
        {visible.map((entry) => (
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
            ) : (
              <VocabWordSvg svgKey={entry.svgKey || 'c01:hello'} size={50} />
            )}
            <Text style={styles.word} numberOfLines={1}>{entry.word}</Text>
            <Text style={styles.cat} numberOfLines={1}>{entry.category}</Text>
          </Pressable>
        ))}
      </View>

      {filtered.length > limit ? (
        <Pressable
          style={ui.btnSecondary}
          onPress={() => setLimit((prev) => prev + 60)}
        >
          <Text style={ui.btnSecondaryText}>
            Show More ({filtered.length - limit} remaining)
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 44, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  spot: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.questions, textTransform: 'uppercase', letterSpacing: 0.6 },
  spotTitle: { fontSize: 21, fontWeight: '800', color: COLORS.ink },
  uk: { fontSize: 12, fontWeight: '700', color: COLORS.hobbies },
  speakBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: COLORS.questionsSoft, borderWidth: 1, borderColor: COLORS.questionsBorder, alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  card: { width: '31.5%', alignItems: 'center', gap: 5, padding: 10, borderRadius: RADIUS.lg, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  cardActive: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  word: { fontSize: 12, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  cat: { fontSize: 9.5, color: COLORS.inkTertiary, textAlign: 'center' },
});
