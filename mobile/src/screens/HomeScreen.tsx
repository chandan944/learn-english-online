import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  AmbientMintGlow,
  ContinueDialogueSvg,
  GoalChestSvg,
  PipPeekSvg,
} from '../components/BotanicalVisuals';
import {
  IconChevronRight,
  IconFlame,
  IconMedal,
  IconRefresh,
  IconTarget,
  IconVolume,
} from '../components/Icons';
import { VocabArtwork } from '../components/vocabs/VocabArtwork';
import { tapHaptic } from '../core/adapters';
import { GRAMMAR_120_CHAPTERS, GRAMMAR_120_UNITS } from '../data/path120';
import type { MyProfile } from '../data/social';
import type { FriendsSection } from './FriendsScreen';
import { ALL_VOCAB_WORDS } from '../data/vocabs/allWords';
import { VOCAB_CATEGORIES } from '../data/vocabs/registry';
import type { VocabCatId } from '../data/vocabs/types';
import { getLocalizedGrammarChapter, getLocalizedPath120Unit } from '../i18n/curriculum/resolvePath120';
import { useI18n } from '../i18n/I18nContext';
import { CATEGORY_TITLES_LOCALIZED } from '../i18n/vocabs/registry.localized';
import { formatGlossTitle, getVocabGloss } from '../i18n/vocabs/resolveVocab';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

interface HomeScreenProps {
  profile: MyProfile;
  completedCodes: string[];
  onContinueLesson: (unitCode: string) => void;
  onOpenFriends: (section?: FriendsSection) => void;
  onOpenVocabTopic: (catId: VocabCatId) => void;
  onOpenPath: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  completedCodes,
  onContinueLesson,
  onOpenFriends,
  onOpenVocabTopic,
  onOpenPath,
}) => {
  const { t, sourceLang, showNativeHints, showTranslit, nativeTextStyle, speakTarget } = useI18n();
  const [wordOffset, setWordOffset] = useState(0);
  const [dayIndex] = useState(() => Math.floor(Date.now() / 86_400_000));

  const doneSet = new Set(completedCodes);
  const currentUnit =
    GRAMMAR_120_UNITS.find((u) => !doneSet.has(u.code)) ?? GRAMMAR_120_UNITS[GRAMMAR_120_UNITS.length - 1];
  const currentCh =
    GRAMMAR_120_CHAPTERS.find((c) => c.id === currentUnit.chapterId) ?? GRAMMAR_120_CHAPTERS[0];

  const unitLoc = getLocalizedPath120Unit(currentUnit, sourceLang, showNativeHints);
  const chLoc = getLocalizedGrammarChapter(currentCh, sourceLang, showNativeHints);

  const chapterUnits = GRAMMAR_120_UNITS.filter((u) => u.chapterId === currentCh.id);
  const chapterDoneCount = chapterUnits.filter((u) => doneSet.has(u.code)).length;
  const chPct = Math.max(
    12,
    Math.round((chapterDoneCount / Math.max(1, chapterUnits.length)) * 100)
  );

  const firstName = (profile.displayName || 'Learner').split(' ')[0];
  const myXp = profile.xp ?? Math.max(120, completedCodes.length * 50);
  const myStreak = profile.streakDays ?? 1;
  const dailyDone = Math.min(profile.dailyGoal, completedCodes.length);

  const leagueName =
    myXp >= 600
      ? t('homeLeagueGold')
      : myXp >= 250
      ? t('homeLeagueSilver')
      : t('homeLeagueBronze');

  const wordOfDay = useMemo(() => {
    const pickIdx = (dayIndex * 137 + wordOffset * 29) % ALL_VOCAB_WORDS.length;
    const entry = ALL_VOCAB_WORDS[pickIdx] ?? ALL_VOCAB_WORDS[0];
    const cat = VOCAB_CATEGORIES.find((c) => c.id === entry.catId) ?? VOCAB_CATEGORIES[0];
    const catLabel =
      sourceLang !== 'en' && showNativeHints
        ? CATEGORY_TITLES_LOCALIZED[sourceLang]?.[cat.id] ?? cat.title
        : cat.title;
    const gloss = getVocabGloss(entry.id, sourceLang);
    const nativeTitle =
      sourceLang !== 'en' && showNativeHints
        ? formatGlossTitle(gloss, sourceLang, showTranslit)
        : null;
    const hintLine =
      sourceLang !== 'en' && showNativeHints && gloss?.hint ? gloss.hint : entry.hint;
    return { entry, cat, catLabel, nativeTitle, hintLine };
  }, [dayIndex, wordOffset, sourceLang, showNativeHints, showTranslit]);

  return (
    <View style={styles.root}>
      <AmbientMintGlow height={210} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Greeting Row with Peeking Mascot */}
        <View style={styles.greetingRow}>
          <View style={styles.greetingText}>
            <Text style={styles.heyTitle} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.82}>
              {t('homeHeyPrefix')} {firstName}!
            </Text>
            <Text style={styles.heySub}>{t('homeStreakSub')}</Text>
          </View>
          <Pressable
            onPress={() => {
              tapHaptic('light');
              onOpenPath();
            }}
            hitSlop={8}
          >
            <PipPeekSvg size={58} />
          </Pressable>
        </View>

        {/* 3-Card Stat Trio (Streak / XP / League) */}
        <View style={styles.statGrid}>
          <Pressable
            style={styles.statCard}
            onPress={() => {
              tapHaptic('light');
              onOpenFriends('ranks');
            }}
          >
            <IconFlame size={25} />
            <Text style={styles.statLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.76}>{t('homeStreakCardTitle')}</Text>
            <Text style={styles.statBig}>{myStreak}</Text>
            <Text style={styles.statSub} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.76}>{t('homeDaysSuffix')}</Text>
          </Pressable>

          <Pressable
            style={styles.statCard}
            onPress={() => {
              tapHaptic('light');
              onOpenFriends('ranks');
            }}
          >
            <IconTarget size={25} />
            <Text style={styles.statLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.76}>{t('homeXpCardTitle')}</Text>
            <Text style={styles.statBig}>{myXp}</Text>
            <Text style={styles.statSub} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.76}>{t('homeTotalXpSub')}</Text>
          </Pressable>

          <Pressable
            style={styles.statCard}
            onPress={() => {
              tapHaptic('light');
              onOpenFriends('ranks');
            }}
          >
            <IconMedal size={25} />
            <Text style={styles.statLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.76}>{t('homeLeagueCardTitle')}</Text>
            <Text style={[styles.statBig, { fontSize: 17 }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.76}>
              {leagueName}
            </Text>
            <Text style={styles.statSub} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.76}>{t('homeLeagueTopSub')}</Text>
          </Pressable>
        </View>

        {/* Dark Botanical Forest "Continue Learning" Card */}
        <View style={styles.darkHeroCard}>
          <View style={styles.darkHeroContent}>
            <View style={{ flex: 1, minWidth: 0, gap: 6 }}>
              <Text style={styles.darkOverline}>{t('homeContinueLearning')}</Text>
              <Text style={[styles.darkTitle, nativeTextStyle]} numberOfLines={2}>
                {chLoc.title}
              </Text>
              <Text style={[styles.darkSub, nativeTextStyle]} numberOfLines={3}>
                {t('pathUnitWord')} {currentUnit.code} ({currentUnit.cefr}) · {unitLoc?.title ?? currentUnit.title}
              </Text>

              <View style={styles.darkProgRow}>
                <View style={styles.darkProgTrack}>
                  <View style={[styles.darkProgFill, { width: `${chPct}%` }]} />
                </View>
                <View style={styles.darkPctBadge}>
                  <Text style={styles.darkPctTxt}>{chPct}%</Text>
                </View>
              </View>

              <Pressable
                style={styles.darkContinueBtn}
                onPress={() => {
                  tapHaptic('light');
                  onContinueLesson(currentUnit.code);
                }}
              >
                <Text style={styles.darkContinueTxt}>{t('homeContinueBtn')}</Text>
              </Pressable>
            </View>

            <View style={styles.dialogueArtWrap}>
              <ContinueDialogueSvg width={88} height={72} />
            </View>
          </View>
        </View>

        {/* Today's Goal Card */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>{t('homeTodaysGoal')}</Text>
          <Pressable
            onPress={() => {
              tapHaptic('light');
              onOpenFriends('account');
            }}
            hitSlop={8}
          >
            <Text style={styles.sectionLink}>{t('homeEditBtn')}</Text>
          </Pressable>
        </View>

        <Pressable
          style={[ui.card, styles.goalCard]}
          onPress={() => {
            tapHaptic('light');
            onOpenPath();
          }}
        >
          <View style={styles.goalClockBadge}>
            <IconTarget size={20} />
          </View>
          <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
            <Text style={styles.goalCardTitle}>
              {t('homeGoalLabel')} {profile.dailyGoal} {t('homeLessonsWord')}
            </Text>
            <Text style={styles.goalCardSub}>
              {dailyDone} / {profile.dailyGoal} {t('homeLessonsWord')}
            </Text>
          </View>
          <GoalChestSvg size={46} />
        </Pressable>

        {/* Word of the Day Card */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>{t('homeWordOfDayTitle')}</Text>
          <Pressable
            style={styles.nextWordBtn}
            onPress={() => {
              tapHaptic('light');
              setWordOffset((prev) => prev + 1);
            }}
            hitSlop={8}
          >
            <IconRefresh size={12} color={COLORS.emeraldBtn} />
            <Text style={styles.sectionLink}>{t('homeNextWordBtn')}</Text>
          </Pressable>
        </View>

        <View style={[ui.card, styles.wotdCard]}>
          <View style={styles.wotdTopRow}>
            <View style={styles.wotdCatPill}>
              <Text style={styles.wotdCatTxt} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.82}>
                {wordOfDay.cat.num} {wordOfDay.catLabel}
              </Text>
            </View>
            <Pressable
              style={styles.wotdTopicLink}
              onPress={() => {
                tapHaptic('light');
                onOpenVocabTopic(wordOfDay.cat.id);
              }}
              hitSlop={6}
            >
              <Text style={styles.wotdTopicLinkTxt}>{t('homeWordOfDayBtn')}</Text>
              <IconChevronRight size={14} color={COLORS.emeraldBtn} />
            </Pressable>
          </View>

          <View style={styles.wotdBodyRow}>
            <Pressable
              style={styles.wotdArtBox}
              onPress={() => {
                tapHaptic('light');
                speakTarget(wordOfDay.entry.word);
              }}
            >
              <VocabArtwork entry={wordOfDay.entry} size={62} borderRadius={12} />
            </Pressable>

            <View style={{ flex: 1, minWidth: 0, gap: 3 }}>
              <Text style={styles.wotdWord}>{wordOfDay.entry.word}</Text>
              {wordOfDay.nativeTitle ? (
                <Text style={[styles.wotdNative, nativeTextStyle]} numberOfLines={2}>
                  {wordOfDay.nativeTitle}
                </Text>
              ) : null}
              <Text style={[styles.wotdHint, nativeTextStyle]} numberOfLines={3}>
                {wordOfDay.hintLine}
              </Text>
            </View>

            <Pressable
              style={styles.wotdSpeakBtn}
              onPress={() => {
                tapHaptic('light');
                speakTarget(wordOfDay.entry.word);
              }}
              hitSlop={6}
            >
              <IconVolume size={18} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 32, gap: 18 },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  greetingText: { flex: 1, minWidth: 0, gap: 3 },
  heyTitle: {
    fontFamily: FONTS.display,
    fontSize: 25,
    lineHeight: 33,
    color: COLORS.inkHeading,
    letterSpacing: -0.4,
  },
  heySub: {
    fontFamily: FONTS.sansMed,
    fontSize: 13.5,
    lineHeight: 19,
    color: COLORS.inkSecondary,
  },
  statGrid: { flexDirection: 'row', gap: 10 },
  statCard: {
    flex: 1,
    minWidth: 0,
    minHeight: 112,
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  statLbl: { fontFamily: FONTS.sansSemi, fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary, marginTop: 2 },
  statBig: { fontFamily: FONTS.display, fontSize: 21, lineHeight: 28, color: COLORS.inkHeading },
  statSub: { fontFamily: FONTS.sansSemi, fontSize: 10.5, lineHeight: 15, color: COLORS.inkTertiary },

  darkHeroCard: {
    backgroundColor: COLORS.forestDark,
    borderRadius: RADIUS.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.forestBorder,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 4,
    overflow: 'hidden',
  },
  darkHeroContent: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  darkOverline: { fontFamily: FONTS.monoBold, fontSize: 11, lineHeight: 16, letterSpacing: 0.4, color: '#9CE7C1' },
  darkTitle: { fontFamily: FONTS.display, fontSize: 20, lineHeight: 26, color: '#FFFFFF', letterSpacing: -0.2 },
  darkSub: { fontFamily: FONTS.sansMed, fontSize: 12.5, lineHeight: 18, color: '#CFE8DA' },
  darkProgRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 4 },
  darkProgTrack: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
  },
  darkProgFill: {
    height: 10,
    borderRadius: 5,
    backgroundColor: '#22C55E',
  },
  darkPctBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
  },
  darkPctTxt: { fontFamily: FONTS.monoBold, fontSize: 10, lineHeight: 13, color: COLORS.forestDark },
  darkContinueBtn: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.emeraldBtn,
    borderBottomWidth: 2.5,
    borderBottomColor: COLORS.emeraldBtnEdge,
  },
  darkContinueTxt: { fontFamily: FONTS.sansExtra, fontSize: 13.5, lineHeight: 19, color: '#FFFFFF' },
  dialogueArtWrap: { marginRight: 0, marginBottom: -4, flexShrink: 0 },

  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 4,
  },
  sectionTitle: { fontFamily: FONTS.displaySemi, flex: 1, flexShrink: 1, fontSize: 17, lineHeight: 23, color: COLORS.inkHeading },
  sectionLink: { fontFamily: FONTS.sansBold, fontSize: 13, lineHeight: 18, color: COLORS.emeraldBtn },
  nextWordBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, flexShrink: 0 },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  goalClockBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalCardTitle: { fontSize: 14.5, lineHeight: 20, fontWeight: '700', color: COLORS.ink },
  goalCardSub: { fontSize: 12, lineHeight: 17, color: COLORS.inkTertiary, fontWeight: '600' },

  wotdCard: {
    borderColor: COLORS.foundationsBorder,
    padding: 16,
    gap: 12,
  },
  wotdTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  wotdCatPill: {
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
    flexShrink: 1,
    alignSelf: 'flex-start',
  },
  wotdCatTxt: { fontSize: 11, lineHeight: 16, fontWeight: '700', color: COLORS.emeraldBtnEdge },
  wotdTopicLink: { flexDirection: 'row', alignItems: 'center', gap: 2, flexShrink: 0 },
  wotdTopicLinkTxt: { fontSize: 12.5, lineHeight: 18, fontWeight: '700', color: COLORS.emeraldBtn },
  wotdBodyRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  wotdArtBox: {
    width: 74,
    height: 74,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wotdWord: { fontFamily: FONTS.display, fontSize: 20.5, lineHeight: 27, color: COLORS.inkHeading },
  wotdNative: { fontFamily: FONTS.sansBold, fontSize: 14, lineHeight: 20, color: COLORS.emeraldBtnEdge },
  wotdHint: { fontFamily: FONTS.sans, fontSize: 12.5, lineHeight: 18, color: COLORS.inkSecondary },
  wotdSpeakBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.emeraldBtn,
    borderBottomWidth: 2.5,
    borderBottomColor: COLORS.emeraldBtnEdge,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
