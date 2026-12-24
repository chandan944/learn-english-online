import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconBook, IconChevronRight } from '../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../components/IllustratedWord';
import { LIBRARY_BOOKS } from '../data/books';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';
import { DictionaryStudio } from './studios/DictionaryStudio';
import { GrammarStudio, Level2to4Studio, PhrasesStudio } from './studios/PhrasesGrammarStudio';
import { VocabAtlasStudio } from './studios/VocabAtlasStudio';

const HERO_ART = require('../../assets/illustrations/hero-welcome.jpg');
const CH2_ART = require('../../assets/illustrations/ch2-routines.jpg');
const CH3_ART = require('../../assets/illustrations/ch3-questions.jpg');
const CH5_ART = require('../../assets/illustrations/ch5-home-food.jpg');

const BOOK_ICON: Record<string, WordIconRef> = {
  'level-1': 'subj:english',
  'level-2': 'atlas:storm',
  'vocab-builder': 'atlas:lion',
  'dictionary': 'atlas:volcano',
  'everyday-1500': 'food:coffee',
  'grammar-guide': 'atlas:lightbulb',
  'level-3': 'atlas:rocket',
  'level-4': 'atlas:planet',
};

const BOOK_COVER_ART: Record<string, number> = {
  'level-1': HERO_ART,
  'level-2': CH2_ART,
  'vocab-builder': CH5_ART,
  'dictionary': CH3_ART,
  'everyday-1500': CH3_ART,
  'grammar-guide': CH2_ART,
  'level-3': HERO_ART,
  'level-4': CH5_ART,
};

interface LibraryScreenProps {
  completedCodes?: string[];
  onMarkComplete?: (code: string) => void;
  onOpenLevel1Games?: () => void;
  onPracticeInChat?: (phrase?: string) => void;
}

export const LibraryScreen: React.FC<LibraryScreenProps> = ({
  completedCodes = [],
  onMarkComplete,
  onOpenLevel1Games,
  onPracticeInChat,
}) => {
  const [openBookId, setOpenBookId] = useState<string | null>(null);

  const openBook = LIBRARY_BOOKS.find((b) => b.id === openBookId) ?? null;

  if (openBook) {
    return (
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Pressable style={styles.backPill} onPress={() => setOpenBookId(null)}>
          <Text style={styles.backTxt}>All 8 Source Volumes</Text>
        </Pressable>

        <View style={styles.studioHero}>
          <Image source={BOOK_COVER_ART[openBook.id] ?? HERO_ART} style={styles.heroImg} resizeMode="cover" />
          <View style={styles.studioHeroBody}>
            <Text style={ui.kicker}>{openBook.stageLabel}</Text>
            <Text style={styles.studioTitle}>{openBook.title}</Text>
            <Text style={ui.screenSub}>{openBook.subtitle}</Text>
          </View>
        </View>

        {openBook.id === 'vocab-builder' && <VocabAtlasStudio />}
        {openBook.id === 'dictionary' && <DictionaryStudio />}
        {openBook.id === 'everyday-1500' && (
          <PhrasesStudio onPracticeInChat={onPracticeInChat ?? (() => setOpenBookId(null))} />
        )}
        {openBook.id === 'grammar-guide' && <GrammarStudio />}
        {openBook.id === 'level-2' && (
          <Level2to4Studio level="2" completedCodes={completedCodes} onMarkComplete={onMarkComplete} />
        )}
        {openBook.id === 'level-3' && (
          <Level2to4Studio level="3" completedCodes={completedCodes} onMarkComplete={onMarkComplete} />
        )}
        {openBook.id === 'level-4' && (
          <Level2to4Studio level="4" completedCodes={completedCodes} onMarkComplete={onMarkComplete} />
        )}
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={{ gap: 4 }}>
        <Text style={ui.kicker}>Interactive Multi-Book Library</Text>
        <Text style={ui.screenTitle}>All 8 Source Volumes</Text>
        <Text style={ui.screenSub}>
          Tap any volume to explore visual dictionaries, 78 vocab themes, Level 2–4 labs & phrase studios offline.
        </Text>
      </View>

      <View style={styles.kpiRow}>
        {[
          ['8', 'Books Live'],
          ['48', 'L1 Games'],
          ['49', 'L2 Units'],
          ['78', 'Vocab'],
        ].map(([val, label]) => (
          <View key={label} style={styles.kpiCard}>
            <Text style={styles.kpiVal}>{val}</Text>
            <Text style={styles.kpiLabel}>{label}</Text>
          </View>
        ))}
      </View>

      {LIBRARY_BOOKS.map((book) => (
        <Pressable
          key={book.id}
          style={styles.bookCard}
          onPress={() => {
            if (book.id === 'level-1' && onOpenLevel1Games) {
              onOpenLevel1Games();
            } else {
              setOpenBookId(book.id);
            }
          }}
        >
          <Image
            source={BOOK_COVER_ART[book.id] ?? HERO_ART}
            style={styles.cardCover}
            resizeMode="cover"
          />
          <View style={styles.cardBody}>
            <View style={styles.top}>
              <IllustratedWordSvg icon={BOOK_ICON[book.id] ?? 'atlas:planet'} size={42} />
              <View style={{ flex: 1, gap: 2 }}>
                <View style={styles.badgeRow}>
                  <IconBook size={12} color={COLORS.foundations} />
                  <Text style={styles.stageTxt}>{book.stageLabel}</Text>
                </View>
                <Text style={styles.title}>{book.title}</Text>
              </View>
              <IconChevronRight size={18} color={COLORS.inkMuted} />
            </View>
            <Text style={styles.sub}>{book.subtitle}</Text>
            <View style={styles.tags}>
              {book.highlights.map((h) => (
                <View key={h} style={styles.tag}>
                  <Text style={styles.tagText}>{h}</Text>
                </View>
              ))}
            </View>
            <View style={styles.foot}>
              <Text style={styles.footText} numberOfLines={1}>{book.fileName}</Text>
              <Text style={styles.footText}>{book.sizeLabel}</Text>
            </View>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 30, gap: 13 },
  kpiRow: { flexDirection: 'row', gap: 8 },
  kpiCard: { flex: 1, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, borderRadius: RADIUS.md, paddingVertical: 11, alignItems: 'center' },
  kpiVal: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  kpiLabel: { fontSize: 10.5, color: COLORS.inkTertiary, marginTop: 1 },
  bookCard: { backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, borderRadius: RADIUS.xl, overflow: 'hidden' },
  cardCover: { width: '100%', height: 108 },
  cardBody: { padding: 14, gap: 9 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  stageTxt: { fontSize: 10.5, fontWeight: '700', color: COLORS.foundations, textTransform: 'uppercase', letterSpacing: 0.4 },
  title: { fontSize: 15.5, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 13, color: COLORS.inkSecondary, lineHeight: 18 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tag: { backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, borderRadius: RADIUS.pill, paddingHorizontal: 8, paddingVertical: 3 },
  tagText: { fontSize: 11, color: COLORS.inkSecondary },
  foot: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 8, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  footText: { fontSize: 11, color: COLORS.inkTertiary },
  backPill: { alignSelf: 'flex-start', paddingHorizontal: 13, paddingVertical: 7, borderRadius: RADIUS.pill, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  backTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.ink },
  studioHero: { borderRadius: RADIUS.xl, overflow: 'hidden', backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  heroImg: { width: '100%', height: 148 },
  studioHeroBody: { padding: 14, gap: 4 },
  studioTitle: { fontSize: 21, fontWeight: '800', color: COLORS.ink, letterSpacing: -0.4 },
});
