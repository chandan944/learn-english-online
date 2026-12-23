import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconArrowLeft, IconCheck, IconChevronRight, IconMessage } from '../components/Icons';
import { UnitCoverSvg } from '../components/Visuals';
import { tapHaptic } from '../core/adapters';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';
import { Unit01Game } from './games/Unit01Game';
import { Unit02Countries } from './games/Unit02Countries';
import { Unit03Ages } from './games/Unit03Ages';
import { Unit04FamilyPets } from './games/Unit04FamilyPets';
import { Unit05Possessives } from './games/Unit05Possessives';

const HUB_ITEMS = [
  { code: '01', title: 'Introducing yourself', sub: 'Compare, morph, blocks, listen & flow', meta: '5 games' },
  { code: '02', title: 'Countries & Nationalities', sub: '12 SVG flags, flip cards & quiz', meta: '3 games' },
  { code: '03', title: 'Ages & Origins', sub: 'Birthday cake, 13/30 stress & flags', meta: '3 games' },
  { code: '04', title: 'Family & Pets', sub: 'Family tree & 8 SVG animal cards', meta: '3 games' },
  { code: '05', title: 'Things you have', sub: 'Possessives & this/that diagram', meta: '3 games' },
];

interface GameHubScreenProps {
  initialUnit: string | null;
  completedCodes: string[];
  onClearInitial: () => void;
  onMarkComplete: (code: string) => void;
  onPracticeInChat: () => void;
}

export const GameHubScreen: React.FC<GameHubScreenProps> = ({
  initialUnit,
  completedCodes,
  onClearInitial,
  onMarkComplete,
  onPracticeInChat,
}) => {
  const [active, setActive] = useState<string | null>(initialUnit);
  const [doneCode, setDoneCode] = useState<string | null>(null);
  const doneSet = new Set(completedCodes);

  const finish = (code: string) => {
    tapHaptic('success');
    onMarkComplete(code);
    setDoneCode(code);
  };

  if (doneCode) {
    const next = HUB_ITEMS.find((x) => Number(x.code) === Number(doneCode) + 1);
    return (
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.doneCard}>
          <View style={styles.doneCircle}>
            <IconCheck size={26} color="#FFFFFF" strokeWidth={2.6} />
          </View>
          <Text style={ui.kicker}>Chapter 01 · Foundations</Text>
          <Text style={styles.doneTitle}>Unit {doneCode} complete</Text>
          <Text style={[ui.screenSub, { textAlign: 'center' }]}>
            Saved offline on your phone with AsyncStorage ($0 cloud cost).
          </Text>
          <View style={{ width: '100%', gap: 9, marginTop: 6 }}>
            {next && (
              <Pressable
                style={ui.btnPrimary}
                onPress={() => {
                  setDoneCode(null);
                  setActive(next.code);
                }}
              >
                <Text style={ui.btnPrimaryText}>Play Unit {next.code}: {next.title}</Text>
              </Pressable>
            )}
            <Pressable style={ui.btnSecondary} onPress={onPracticeInChat}>
              <IconMessage size={15} color={COLORS.ink} />
              <Text style={ui.btnSecondaryText}>Practice in Chat</Text>
            </Pressable>
            <Pressable
              style={ui.btnSecondary}
              onPress={() => {
                setDoneCode(null);
                setActive(null);
                onClearInitial();
              }}
            >
              <Text style={ui.btnSecondaryText}>All Visual Games</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    );
  }

  if (!active) {
    return (
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={{ gap: 4 }}>
          <Text style={ui.kicker}>Visual Game Lab · Offline</Text>
          <Text style={ui.screenTitle}>Play Units 01–05</Text>
          <Text style={ui.screenSub}>
            Native React Native SVG flags, pets, family tree, birthday cake, and puzzle blocks.
          </Text>
        </View>

        {HUB_ITEMS.map((item) => {
          const isDone = doneSet.has(item.code);
          return (
            <Pressable
              key={item.code}
              style={[styles.hubCard, isDone && { borderColor: COLORS.foundationsBorder }]}
              onPress={() => {
                tapHaptic('light');
                setActive(item.code);
              }}
            >
              <UnitCoverSvg code={item.code} />
              <View style={{ flex: 1 }}>
                <Text style={styles.meta}>
                  UNIT {item.code} · {item.meta}{isDone ? ' · DONE' : ''}
                </Text>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.sub}>{item.sub}</Text>
              </View>
              <IconChevronRight size={16} color={COLORS.inkMuted} />
            </Pressable>
          );
        })}
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.head}>
        <Pressable
          style={styles.backBtn}
          onPress={() => {
            tapHaptic('light');
            setActive(null);
            onClearInitial();
          }}
        >
          <IconArrowLeft size={18} color={COLORS.ink} />
        </Pressable>
        <Text style={styles.title}>Unit {active}</Text>
      </View>

      {active === '01' && <Unit01Game onFinish={() => finish('01')} />}
      {active === '02' && <Unit02Countries onFinish={() => finish('02')} />}
      {active === '03' && <Unit03Ages onFinish={() => finish('03')} />}
      {active === '04' && <Unit04FamilyPets onFinish={() => finish('04')} />}
      {active === '05' && <Unit05Possessives onFinish={() => finish('05')} />}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 28, gap: 12 },
  hubCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderRadius: RADIUS.lg, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  meta: { fontSize: 10.5, fontWeight: '700', color: COLORS.inkTertiary, letterSpacing: 0.4 },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 12.5, color: COLORS.inkSecondary },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, alignItems: 'center', justifyContent: 'center' },
  doneCard: { padding: 24, borderRadius: RADIUS.xl, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder, alignItems: 'center', gap: 10 },
  doneCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.foundations, alignItems: 'center', justifyContent: 'center' },
  doneTitle: { fontSize: 24, fontWeight: '700', color: COLORS.ink },
});
