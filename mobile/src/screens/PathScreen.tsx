import React, { useMemo, useState } from 'react';
import {
  Image,
  Modal,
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
  IconClose,
  IconGrid,
  IconList,
  IconMessage,
  IconPlay,
  IconSearch,
  IconVolume,
} from '../components/Icons';
import { speakText, tapHaptic } from '../core/adapters';
import { Unit20SceneBanner } from '../components/TownVisuals';
import { Unit36SceneBanner } from '../components/Chapter6Visuals';
import { Unit48SceneBanner } from '../components/Chapter7Visuals';
import { DictionaryStudio } from './studios/DictionaryStudio';
import { GrammarStudio, Level2to4Studio, PhrasesStudio } from './studios/PhrasesGrammarStudio';
import { VocabAtlasStudio } from './studios/VocabAtlasStudio';
import { GAME_MECHANIC_META, LEVEL_1_CHAPTERS, LEVEL_1_UNITS } from '../data/level1';
import type { ChapterId, CurriculumUnit } from '../data/pathTypes';
import { COLORS, RADIUS } from '../theme/tokens';
import { resolveChapterColor, ui } from '../theme/ui';

const PLAYABLE = new Set([
  '01', '02', '03', '04', '05', '06', '07', '08',
  '09', '10', '11', '12', '13', '14',
  '15', '16', '17', '18', '19',
  '20', '21', '22', '23', '24', '25', '26',
  '27', '28', '29', '30', '31', '32', '33', '34', '35',
  '36', '37', '38', '39', '40', '41', '42',
  '43', '44', '45', '46', '47', '48',
]);
const HERO_ART = require('../../assets/illustrations/hero-welcome.jpg');
const UNIT01_ART = require('../../assets/illustrations/unit01-intro.jpg');
const CH2_ART = require('../../assets/illustrations/ch2-routines.jpg');
const CH3_ART = require('../../assets/illustrations/ch3-questions.jpg');
const CH5_ART = require('../../assets/illustrations/ch5-home-food.jpg');

type TrackChoice = 'l1' | 'l2' | 'vocab' | 'dict' | 'phrases' | 'grammar' | 'l3' | 'l4';

const TRACK_PILLS: Array<{ id: TrackChoice; label: string }> = [
  { id: 'l1', label: 'Level 1 · 48' },
  { id: 'l2', label: 'Level 2 · 49' },
  { id: 'vocab', label: 'Vocab · 78' },
  { id: 'dict', label: 'Picture Dict' },
  { id: 'phrases', label: '1,500 Phrases' },
  { id: 'grammar', label: 'Grammar Lab' },
  { id: 'l3', label: 'Level 3 · B1' },
  { id: 'l4', label: 'Level 4 · C1' },
];

interface PathScreenProps {
  completedCodes: string[];
  searchOpen: boolean;
  onCloseSearch: () => void;
  onToggleComplete: (code: string) => void;
  onLaunchUnitGame: (code: string | null) => void;
  onPracticeInChat?: (phrase?: string) => void;
}

export const PathScreen: React.FC<PathScreenProps> = ({
  completedCodes,
  searchOpen,
  onCloseSearch,
  onToggleComplete,
  onLaunchUnitGame,
  onPracticeInChat,
}) => {
  const [track, setTrack] = useState<TrackChoice>('l1');
  const [filter, setFilter] = useState<ChapterId | 'all'>('all');
  const [mode, setMode] = useState<'path' | 'grid'>('path');
  const [selected, setSelected] = useState<CurriculumUnit | null>(null);
  const [query, setQuery] = useState('');

  const doneSet = useMemo(() => new Set(completedCodes), [completedCodes]);
  const currentUnit =
    LEVEL_1_UNITS.find((u) => !doneSet.has(u.code)) ?? LEVEL_1_UNITS[LEVEL_1_UNITS.length - 1];
  const currentTheme = resolveChapterColor(currentUnit.chapterId);
  const pct = Math.round((doneSet.size / LEVEL_1_UNITS.length) * 100);

  const visibleChapters =
    filter === 'all'
      ? LEVEL_1_CHAPTERS
      : LEVEL_1_CHAPTERS.filter((c) => c.id === filter);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LEVEL_1_UNITS.slice(0, 14);
    return LEVEL_1_UNITS.filter(
      (u) =>
        u.code.includes(q) ||
        u.title.toLowerCase().includes(q) ||
        u.subtitle.toLowerCase().includes(q)
    ).slice(0, 18);
  }, [query]);

  return (
    <>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Illustrated Hero Continue Card */}
        <View style={styles.heroCardOuter}>
          <Image source={HERO_ART} style={styles.heroArt} resizeMode="cover" />
          <View
            style={[
              styles.hero,
              { backgroundColor: COLORS.elevated, borderColor: 'transparent', borderTopLeftRadius: 0, borderTopRightRadius: 0 },
            ]}
          >
            <View style={styles.rowBetween}>
              <Text style={[styles.eyebrow, { color: currentTheme.fg }]}>
                LEVEL 1 · NEXT UP
              </Text>
              <Text style={styles.monoMeta}>
                {doneSet.size}/{LEVEL_1_UNITS.length} ({pct}%)
              </Text>
            </View>
            <Text style={styles.heroTitle}>
              Unit {currentUnit.code}: {currentUnit.title}
            </Text>
            <Text style={styles.heroSub}>{currentUnit.subtitle}</Text>
            <View style={styles.track}>
              <View
                style={[
                  styles.trackFill,
                  {
                    backgroundColor: currentTheme.fg,
                    width: `${Math.max(pct, doneSet.size > 0 ? 4 : 2)}%`,
                  },
                ]}
              />
            </View>
            <Pressable
              style={ui.btnPrimary}
              onPress={() => {
                tapHaptic('light');
                if (PLAYABLE.has(currentUnit.code)) onLaunchUnitGame(currentUnit.code);
                else setSelected(currentUnit);
              }}
            >
              <IconPlay size={13} color={COLORS.inkInverse} />
              <Text style={ui.btnPrimaryText}>
                {PLAYABLE.has(currentUnit.code)
                  ? `Play Unit ${currentUnit.code}`
                  : `Open Unit ${currentUnit.code}`}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Multi-Book Curriculum Track Switcher */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
          {TRACK_PILLS.map((tp) => (
            <Pressable
              key={tp.id}
              style={[ui.chip, track === tp.id && ui.chipActive]}
              onPress={() => { tapHaptic('light'); setTrack(tp.id); }}
            >
              <Text style={[ui.chipText, track === tp.id && ui.chipTextActive]}>{tp.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {track !== 'l1' && (
          <View style={{ gap: 12 }}>
            {track === 'vocab' && <VocabAtlasStudio />}
            {track === 'dict' && <DictionaryStudio />}
            {track === 'phrases' && (
              <PhrasesStudio onPracticeInChat={onPracticeInChat ?? (() => setTrack('l1'))} />
            )}
            {track === 'grammar' && <GrammarStudio />}
            {track === 'l2' && <Level2to4Studio level="2" />}
            {track === 'l3' && <Level2to4Studio level="3" />}
            {track === 'l4' && <Level2to4Studio level="4" />}
          </View>
        )}

        {track === 'l1' && (
          <>
        {/* Horizontal Chapter Filter + Mode Toggle */}
        <View style={styles.controls}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            <Pressable
              style={[ui.chip, filter === 'all' && ui.chipActive]}
              onPress={() => {
                tapHaptic('light');
                setFilter('all');
              }}
            >
              <Text style={[ui.chipText, filter === 'all' && ui.chipTextActive]}>
                All · 48
              </Text>
            </Pressable>
            {LEVEL_1_CHAPTERS.map((ch) => {
              const t = resolveChapterColor(ch.id);
              const active = filter === ch.id;
              return (
                <Pressable
                  key={ch.id}
                  style={[ui.chip, active && ui.chipActive]}
                  onPress={() => {
                    tapHaptic('light');
                    setFilter(active ? 'all' : ch.id);
                  }}
                >
                  <View style={[styles.dot, { backgroundColor: t.fg }]} />
                  <Text style={[ui.chipText, active && ui.chipTextActive]}>
                    {ch.shortTitle}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.modeSwitch}>
            <Pressable
              style={[styles.modeBtn, mode === 'path' && styles.modeBtnActive]}
              onPress={() => {
                tapHaptic('light');
                setMode('path');
              }}
            >
              <IconList size={15} color={mode === 'path' ? COLORS.ink : COLORS.inkTertiary} />
            </Pressable>
            <Pressable
              style={[styles.modeBtn, mode === 'grid' && styles.modeBtnActive]}
              onPress={() => {
                tapHaptic('light');
                setMode('grid');
              }}
            >
              <IconGrid size={15} color={mode === 'grid' ? COLORS.ink : COLORS.inkTertiary} />
            </Pressable>
          </View>
        </View>

        {/* Chapters */}
        {visibleChapters.map((ch) => {
          const t = resolveChapterColor(ch.id);
          const list = LEVEL_1_UNITS.filter((u) => u.chapterId === ch.id);
          const done = list.filter((u) => doneSet.has(u.code)).length;
          return (
            <View key={ch.id} style={styles.chapterSection}>
              <View style={styles.chapterArtWrap}>
                {ch.id === 'foundations' && <Image source={UNIT01_ART} style={styles.chapterArtImg} resizeMode="cover" />}
                {ch.id === 'routines' && <Image source={CH2_ART} style={styles.chapterArtImg} resizeMode="cover" />}
                {ch.id === 'questions' && <Image source={CH3_ART} style={styles.chapterArtImg} resizeMode="cover" />}
                {ch.id === 'town' && <Unit20SceneBanner height={86} />}
                {ch.id === 'home' && <Image source={CH5_ART} style={styles.chapterArtImg} resizeMode="cover" />}
                {ch.id === 'hobbies' && <Unit36SceneBanner height={86} />}
                {ch.id === 'abilities' && <Unit48SceneBanner height={86} />}
              </View>
              <View style={styles.rowBetween}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.eyebrow, { color: t.fg }]}>
                    CHAPTER 0{ch.index} · {ch.unitRange}
                  </Text>
                  <Text style={styles.chapterTitle}>{ch.title}</Text>
                </View>
                <Text style={styles.monoMeta}>
                  {done}/{list.length}
                </Text>
              </View>
              <View style={styles.chapterTrack}>
                <View
                  style={[
                    styles.trackFill,
                    { backgroundColor: t.fg, width: `${(done / Math.max(1, list.length)) * 100}%` },
                  ]}
                />
              </View>

              {mode === 'path' ? (
                <View style={{ gap: 8 }}>
                  {list.map((unit) => {
                    const isDone = doneSet.has(unit.code);
                    const isNext = unit.code === currentUnit.code && !isDone;
                    return (
                      <Pressable
                        key={unit.code}
                        style={styles.railRow}
                        onPress={() => {
                          tapHaptic('light');
                          setSelected(unit);
                        }}
                      >
                        <View
                          style={[
                            styles.node,
                            isDone && { backgroundColor: t.bg, borderColor: t.fg },
                            isNext && { backgroundColor: t.fg, borderColor: t.fg },
                          ]}
                        >
                          {isDone ? (
                            <IconCheck size={13} color={t.fg} />
                          ) : (
                            <Text
                              style={[
                                styles.nodeText,
                                isNext && { color: '#FFFFFF' },
                              ]}
                            >
                              {unit.code}
                            </Text>
                          )}
                        </View>
                        <View
                          style={[
                            styles.unitCard,
                            isNext && { borderColor: t.bd, backgroundColor: t.bg },
                          ]}
                        >
                          <View style={{ flex: 1 }}>
                            <View style={styles.tagRow}>
                              <View
                                style={[
                                  styles.kindBadge,
                                  unit.kind === 'core'
                                    ? { backgroundColor: t.bg, borderColor: t.bd }
                                    : { backgroundColor: COLORS.subtle, borderColor: COLORS.borderSubtle },
                                ]}
                              >
                                <Text
                                  style={[
                                    styles.kindText,
                                    { color: unit.kind === 'core' ? t.fg : COLORS.inkSecondary },
                                  ]}
                                >
                                  {unit.kind === 'core' ? 'Core' : 'Vocab'}
                                </Text>
                              </View>
                              {PLAYABLE.has(unit.code) && (
                                <Text style={[styles.playableTag, { color: t.fg }]}>PLAYABLE</Text>
                              )}
                              <Text style={styles.timeText}>{unit.estimatedMinutes}m</Text>
                            </View>
                            <Text style={styles.unitTitle}>{unit.title}</Text>
                            <Text style={styles.unitSub} numberOfLines={1}>
                              {unit.subtitle}
                            </Text>
                          </View>
                          <IconChevronRight size={15} color={COLORS.inkMuted} />
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              ) : (
                <View style={styles.grid}>
                  {list.map((unit) => {
                    const isDone = doneSet.has(unit.code);
                    return (
                      <Pressable
                        key={unit.code}
                        style={[
                          styles.tile,
                          isDone && { borderColor: t.bd, backgroundColor: t.bg },
                        ]}
                        onPress={() => {
                          tapHaptic('light');
                          setSelected(unit);
                        }}
                      >
                        <View style={styles.rowBetween}>
                          <Text style={[styles.tileCode, { color: t.fg }]}>{unit.code}</Text>
                          {isDone && <IconCheck size={12} color={t.fg} />}
                        </View>
                        <Text style={styles.tileTitle} numberOfLines={2}>
                          {unit.title}
                        </Text>
                        <Text style={styles.timeText}>{unit.estimatedMinutes}m</Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}
          </>
        )}
      </ScrollView>

      {/* Native Unit Inspector Modal */}
      <Modal
        visible={Boolean(selected)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={{ flex: 1 }} onPress={() => setSelected(null)} />
          {selected && (() => {
            const t = resolveChapterColor(selected.chapterId);
            const isDone = doneSet.has(selected.code);
            return (
              <View style={styles.sheet}>
                <View style={styles.handle} />
                <View style={styles.sheetHead}>
                  <View style={[styles.kindBadge, { backgroundColor: t.bg, borderColor: t.bd }]}>
                    <Text style={[styles.kindText, { color: t.fg }]}>
                      UNIT {selected.code} · {selected.kind === 'core' ? 'CORE' : 'VOCAB'}
                    </Text>
                  </View>
                  <Pressable onPress={() => setSelected(null)} hitSlop={10}>
                    <IconClose size={20} color={COLORS.ink} />
                  </Pressable>
                </View>

                <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 16 }}>
                  <View style={styles.rowBetween}>
                    <Text style={[styles.sheetTitle, { flex: 1 }]}>{selected.title}</Text>
                    <Pressable
                      style={[styles.speakBtn, { backgroundColor: t.bg, borderColor: t.bd }]}
                      onPress={() => {
                        tapHaptic('light');
                        speakText(selected.title);
                      }}
                    >
                      <IconVolume size={17} color={t.fg} />
                    </Pressable>
                  </View>
                  <Text style={ui.screenSub}>{selected.subtitle}</Text>

                  <View style={styles.specBox}>
                    <Text style={styles.specLine}>
                      <Text style={styles.specKey}>Source: </Text>
                      Level 1 · p. {selected.pageRef}
                    </Text>
                    {selected.skill && (
                      <Text style={styles.specLine}>
                        <Text style={styles.specKey}>Outcome: </Text>
                        {selected.skill}
                      </Text>
                    )}
                    {selected.vocabulary && (
                      <Text style={styles.specLine}>
                        <Text style={styles.specKey}>Vocabulary: </Text>
                        {selected.vocabulary}
                      </Text>
                    )}
                  </View>

                  <View style={{ gap: 8 }}>
                    <Text style={styles.sectionLabel}>MINI-GAMES</Text>
                    {selected.mechanics.map((m) => (
                      <View key={m} style={styles.mechRow}>
                        <Text style={styles.mechTitle}>{GAME_MECHANIC_META[m].label}</Text>
                        <Text style={styles.mechDesc}>{GAME_MECHANIC_META[m].description}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={[styles.promptBox, { backgroundColor: t.bg, borderColor: t.bd }]}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <IconMessage size={13} color={t.fg} />
                      <Text style={[styles.eyebrow, { color: t.fg }]}>CHAT PROMPT</Text>
                    </View>
                    <Text style={styles.promptQuote}>“{selected.chatPrompt}”</Text>
                  </View>
                </ScrollView>

                <View style={styles.sheetActions}>
                  <Pressable
                    style={[ui.btnSecondary, { flex: 0.44 }]}
                    onPress={() => {
                      tapHaptic(isDone ? 'light' : 'success');
                      onToggleComplete(selected.code);
                    }}
                  >
                    <IconCheck size={14} color={isDone ? COLORS.foundations : COLORS.ink} />
                    <Text style={ui.btnSecondaryText}>{isDone ? 'Done' : 'Mark done'}</Text>
                  </Pressable>
                  <Pressable
                    style={[ui.btnPrimary, { flex: 0.56 }]}
                    onPress={() => {
                      const target = PLAYABLE.has(selected.code) ? selected.code : null;
                      setSelected(null);
                      onLaunchUnitGame(target);
                    }}
                  >
                    <IconPlay size={12} color={COLORS.inkInverse} />
                    <Text style={ui.btnPrimaryText}>
                      {PLAYABLE.has(selected.code) ? `Play Unit ${selected.code}` : 'Open Game Hub'}
                    </Text>
                  </Pressable>
                </View>
              </View>
            );
          })()}
        </View>
      </Modal>

      {/* Search Modal */}
      <Modal
        visible={searchOpen}
        transparent
        animationType="slide"
        onRequestClose={onCloseSearch}
      >
        <View style={styles.modalBackdrop}>
          <Pressable style={{ flex: 0.2 }} onPress={onCloseSearch} />
          <View style={[styles.sheet, { flex: 0.8 }]}>
            <View style={styles.handle} />
            <View style={styles.sheetHead}>
              <Text style={styles.chapterTitle}>Find a Unit</Text>
              <Pressable onPress={onCloseSearch} hitSlop={10}>
                <IconClose size={20} color={COLORS.ink} />
              </Pressable>
            </View>
            <View style={styles.searchBar}>
              <IconSearch size={16} color={COLORS.inkTertiary} />
              <TextInput
                style={{ flex: 1, fontSize: 14, color: COLORS.ink }}
                placeholder="Search 48 units (food, flags, 01...)"
                placeholderTextColor={COLORS.inkMuted}
                value={query}
                onChangeText={setQuery}
                autoFocus
              />
            </View>
            <ScrollView contentContainerStyle={{ gap: 6, paddingBottom: 20 }}>
              {searchResults.map((u) => {
                const t = resolveChapterColor(u.chapterId);
                return (
                  <Pressable
                    key={u.code}
                    style={styles.searchItem}
                    onPress={() => {
                      onCloseSearch();
                      setSelected(u);
                    }}
                  >
                    <View style={[styles.searchCode, { backgroundColor: t.bg, borderColor: t.bd }]}>
                      <Text style={[styles.tileCode, { color: t.fg }]}>{u.code}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.unitTitle}>{u.title}</Text>
                      <Text style={styles.unitSub} numberOfLines={1}>{u.subtitle}</Text>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 28, gap: 18 },
  heroCardOuter: { borderRadius: RADIUS.xl, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.borderSubtle, backgroundColor: COLORS.elevated },
  heroArt: { width: '100%', height: 172 },
  hero: { padding: 16, gap: 9 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  eyebrow: { fontSize: 10.5, fontWeight: '700', letterSpacing: 0.7 },
  monoMeta: { fontSize: 11.5, fontWeight: '600', color: COLORS.inkTertiary },
  heroTitle: { fontSize: 22, fontWeight: '700', letterSpacing: -0.4, color: COLORS.ink },
  heroSub: { fontSize: 13.5, color: COLORS.inkSecondary },
  track: { height: 5, borderRadius: RADIUS.pill, backgroundColor: 'rgba(23,23,20,0.08)', overflow: 'hidden' },
  chapterTrack: { height: 3, borderRadius: RADIUS.pill, backgroundColor: COLORS.muted, overflow: 'hidden', marginVertical: 8 },
  trackFill: { height: '100%', borderRadius: RADIUS.pill },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  chipsRow: { gap: 6, paddingRight: 8 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  modeSwitch: { flexDirection: 'row', padding: 3, borderRadius: RADIUS.sm, backgroundColor: COLORS.subtle, borderWidth: 1, borderColor: COLORS.borderSubtle },
  modeBtn: { width: 30, height: 26, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  modeBtnActive: { backgroundColor: COLORS.elevated },
  chapterSection: { gap: 2 },
  chapterArtWrap: { height: 86, borderRadius: RADIUS.lg, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.borderSubtle, marginBottom: 6 },
  chapterArtImg: { width: '100%', height: 86 },
  chapterTitle: { fontSize: 16, fontWeight: '700', color: COLORS.ink, letterSpacing: -0.2 },
  railRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  node: { width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
  nodeText: { fontSize: 11, fontWeight: '700', color: COLORS.inkSecondary },
  unitCard: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 3 },
  kindBadge: { paddingHorizontal: 6, paddingVertical: 1.5, borderRadius: RADIUS.pill, borderWidth: 1 },
  kindText: { fontSize: 9.5, fontWeight: '700' },
  playableTag: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.4 },
  timeText: { fontSize: 11, color: COLORS.inkTertiary },
  unitTitle: { fontSize: 14.5, fontWeight: '600', color: COLORS.ink },
  unitSub: { fontSize: 12.5, color: COLORS.inkSecondary, marginTop: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { width: '48.6%', padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 6 },
  tileCode: { fontSize: 11.5, fontWeight: '700' },
  tileTitle: { fontSize: 13.5, fontWeight: '600', color: COLORS.ink, lineHeight: 18 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(23,23,20,0.36)', justifyContent: 'flex-end' },
  sheet: { maxHeight: '86%', backgroundColor: COLORS.elevated, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 22, gap: 12 },
  handle: { alignSelf: 'center', width: 38, height: 4, borderRadius: 2, backgroundColor: COLORS.borderStrong, marginBottom: 4 },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sheetTitle: { fontSize: 22, fontWeight: '700', color: COLORS.ink, letterSpacing: -0.4 },
  speakBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  specBox: { padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 6 },
  specLine: { fontSize: 13, color: COLORS.ink },
  specKey: { fontWeight: '700', color: COLORS.inkSecondary },
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.7, color: COLORS.inkMuted },
  mechRow: { padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 2 },
  mechTitle: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  mechDesc: { fontSize: 12, color: COLORS.inkSecondary },
  promptBox: { padding: 14, borderRadius: RADIUS.md, borderWidth: 1, gap: 6 },
  promptQuote: { fontSize: 15, fontStyle: 'italic', color: COLORS.ink, lineHeight: 21 },
  sheetActions: { flexDirection: 'row', gap: 10, paddingTop: 6, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 44, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderDefault },
  searchItem: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas },
  searchCode: { width: 32, height: 32, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
