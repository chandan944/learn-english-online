import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { IconSearch, IconVolume } from '../../components/Icons';
import { IllustratedWordSvg } from '../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../core/adapters';
import { VISUAL_DICTIONARY_WORDS } from '../../data/multiBooks';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

export const DictionaryStudio: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(VISUAL_DICTIONARY_WORDS[6]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return VISUAL_DICTIONARY_WORDS;
    return VISUAL_DICTIONARY_WORDS.filter(
      (e) =>
        e.word.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.hint.toLowerCase().includes(q) ||
        (e.uk && e.uk.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <View style={{ gap: 12 }}>
      <View style={styles.searchBar}>
        <IconSearch size={16} color={COLORS.inkTertiary} />
        <TextInput
          style={{ flex: 1, fontSize: 14, color: COLORS.ink }}
          placeholder="Search picture dictionary (whale, volcano, toaster...)"
          placeholderTextColor={COLORS.inkMuted}
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <View style={[ui.card, { gap: 10 }]}>
        <View style={styles.spot}>
          <IllustratedWordSvg icon={selected.icon} size={82} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.eyebrow}>{selected.category}</Text>
            <Text style={styles.spotTitle}>{selected.word}</Text>
            {selected.uk && <Text style={styles.uk}>UK: {selected.uk}</Text>}
            <Text style={ui.screenSub}>{selected.hint}</Text>
          </View>
          <Pressable style={styles.speakBtn} onPress={() => speakText(`${selected.word}. ${selected.hint}`)}>
            <IconVolume size={19} color={COLORS.questions} />
          </Pressable>
        </View>
      </View>

      <View style={styles.grid}>
        {filtered.map((entry) => (
          <Pressable
            key={entry.word}
            style={[styles.card, selected.word === entry.word && styles.cardActive]}
            onPress={() => { setSelected(entry); tapHaptic('light'); speakText(entry.word); }}
          >
            <IllustratedWordSvg icon={entry.icon} size={52} />
            <Text style={styles.word}>{entry.word}</Text>
            <Text style={styles.cat} numberOfLines={1}>{entry.category}</Text>
          </Pressable>
        ))}
      </View>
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
