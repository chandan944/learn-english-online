import React from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AmbientMintGlow } from '../components/BotanicalVisuals';
import { IconChevronRight, IconVolume } from '../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../components/IllustratedWord';
import { speakText, tapHaptic } from '../core/adapters';
import { LIBRARY_BOOKS } from '../data/books';
import { useLibraryBaseLocale, type BookId } from '../i18n/curriculum/library.base';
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
  openBookId: string | null;
  activeSubCode?: string | null;
  completedCodes?: string[];
  onSelectBook: (id: string | null) => void;
  onSelectSub?: (next: { code: string; title: string } | null) => void;
  onMarkComplete?: (code: string) => void;
  onOpenLevel1Games?: () => void;
  onPracticeInChat?: (phrase?: string) => void;
}

export const LibraryScreen: React.FC<LibraryScreenProps> = ({
  openBookId,
  activeSubCode = null,
  completedCodes = [],
  onSelectBook,
  onSelectSub,
  onMarkComplete,
  onOpenLevel1Games,
  onPracticeInChat,
}) => {
  const insets = useSafeAreaInsets();
  const libLoc = useLibraryBaseLocale();
  const openBook = LIBRARY_BOOKS.find((b) => b.id === openBookId) ?? null;

  if (openBook) {
    const openLoc = libLoc.books[openBook.id as BookId];
    return (
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={insets.top + 58}
      >
        <AmbientMintGlow height={175} />
        <ScrollView
          style={styles.scrollFlex}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
        {!activeSubCode ? (
          <View style={styles.studioHero}>
            <Image source={BOOK_COVER_ART[openBook.id] ?? HERO_ART} style={styles.heroImg} resizeMode="cover" />
            <View style={styles.studioHeroBody}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <Text style={[styles.studioTitle, { flex: 1, minWidth: 0 }]}>{openLoc?.title ?? openBook.title}</Text>
                <Pressable onPress={() => speakText(openBook.title)} hitSlop={8}>
                  <IconVolume size={18} color={COLORS.foundations} />
                </Pressable>
              </View>
              <Text style={ui.screenSub}>{openLoc?.subtitle ?? openBook.subtitle}</Text>
            </View>
          </View>
        ) : null}

        {openBook.id === 'vocab-builder' && <VocabAtlasStudio />}
        {openBook.id === 'dictionary' && <DictionaryStudio />}
        {openBook.id === 'everyday-1500' && (
          <PhrasesStudio onPracticeInChat={onPracticeInChat ?? (() => onSelectBook(null))} />
        )}
        {openBook.id === 'grammar-guide' && <GrammarStudio />}
        {openBook.id === 'level-2' && (
          <Level2to4Studio
            level="2"
            completedCodes={completedCodes}
            activeSubCode={activeSubCode}
            onSelectSub={onSelectSub}
            onMarkComplete={onMarkComplete}
          />
        )}
        {openBook.id === 'level-3' && (
          <Level2to4Studio
            level="3"
            completedCodes={completedCodes}
            activeSubCode={activeSubCode}
            onSelectSub={onSelectSub}
            onMarkComplete={onMarkComplete}
          />
        )}
        {openBook.id === 'level-4' && (
          <Level2to4Studio
            level="4"
            completedCodes={completedCodes}
            activeSubCode={activeSubCode}
            onSelectSub={onSelectSub}
            onMarkComplete={onMarkComplete}
          />
        )}
      </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  return (
    <View style={styles.screen}>
      <AmbientMintGlow height={175} />
      <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      {LIBRARY_BOOKS.map((book) => {
        const bLoc = libLoc.books[book.id as BookId];
        return (
          <Pressable
            key={book.id}
            style={styles.bookCard}
            onPress={() => {
              tapHaptic('light');
              if (book.id === 'level-1' && onOpenLevel1Games) {
                onOpenLevel1Games();
              } else {
                onSelectBook(book.id);
              }
            }}
          >
            <Image
              source={BOOK_COVER_ART[book.id] ?? HERO_ART}
              style={styles.cardCover}
              resizeMode="cover"
            />
            <View style={styles.cardBody}>
              <IllustratedWordSvg icon={BOOK_ICON[book.id] ?? 'atlas:planet'} size={44} />
              <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                <Text style={styles.title}>{bLoc?.title ?? book.title}</Text>
                <Text style={styles.sub}>{bLoc?.subtitle ?? book.subtitle}</Text>
              </View>
              <IconChevronRight size={18} color={COLORS.inkMuted} />
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.canvas },
  scrollFlex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 32, gap: 16 },
  bookCard: { backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, borderRadius: RADIUS.xl, overflow: 'hidden' },
  cardCover: { width: '100%', height: 96 },
  cardBody: { flexDirection: 'row', alignItems: 'center', padding: 15, gap: 12 },
  title: { fontSize: 16, lineHeight: 23, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 13, color: COLORS.inkSecondary, lineHeight: 19 },
  backPill: { alignSelf: 'flex-start', paddingHorizontal: 13, paddingVertical: 7, borderRadius: RADIUS.pill, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  backTxt: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink },
  studioHero: { backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, borderRadius: RADIUS.xl, overflow: 'hidden' },
  heroImg: { width: '100%', height: 112 },
  studioHeroBody: { padding: 14, gap: 4 },
  studioTitle: { fontSize: 18, lineHeight: 25, fontWeight: '700', color: COLORS.ink },
});
