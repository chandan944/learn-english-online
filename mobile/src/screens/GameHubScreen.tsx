import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconChevronRight, IconMessage } from '../components/Icons';
import {
  Unit03SceneBanner,
  Unit04SceneBanner,
  Unit05SceneBanner,
} from '../components/UnitSceneBanners';
import { tapHaptic } from '../core/adapters';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';
import { Unit01Game } from './games/Unit01Game';
import { Unit02Countries } from './games/Unit02Countries';
import { Unit03Ages } from './games/Unit03Ages';
import { Unit04FamilyPets } from './games/Unit04FamilyPets';
import { Unit05Possessives } from './games/Unit05Possessives';

const UNIT_01_ART = require('../../assets/illustrations/unit01-intro.jpg');
const UNIT_02_ART = require('../../assets/illustrations/unit02-world.jpg');

const HUB_ITEMS = [
  { code: '01', title: 'Introducing yourself', sub: 'A–Z spelling, morph, jigsaw blocks, audio, flowchart & dialogue', meta: '6 games' },
  { code: '02', title: 'Countries & Nationalities', sub: 'World map, 12 SVG flags, ending patterns & 6-round quiz', meta: '4 games' },
  { code: '03', title: 'Ages & Origins', sub: 'Cake builder, numbers 1–100, all 7 stress pairs & flags', meta: '4 games' },
  { code: '04', title: 'Family & Pets', sub: '14-member SVG tree, 8 illustrated pets & clue quiz', meta: '3 games' },
  { code: '05', title: 'Things you have', sub: 'All 7 possessives, room near/far diagram & 5-item drill', meta: '3 games' },
];

interface GameHubScreenProps {
  initialUnit: string | null;
  completedCodes: string[];
  onClearInitial: () => void;
  onMarkComplete: (code: string) => void;
  onPracticeInChat: () => void;
}

const renderCover = (code: string) => {
  if (code === '01') return <Image source={UNIT_01_ART} style={styles.coverImg} resizeMode="cover" />;
  if (code === '02') return <Image source={UNIT_02_ART} style={styles.coverImg} resizeMode="cover" />;
  if (code === '03') return <Unit03SceneBanner height={138} />;
  if (code === '04') return <Unit04SceneBanner height={138} />;
  return <Unit05SceneBanner height={138} />;
};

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
          <Text style={ui.kicker}>Visual Studio · 20 Interactive Games</Text>
          <Text style={ui.screenTitle}>Play Units 01–05</Text>
          <Text style={ui.screenSub}>
            Rich illustrated lessons bundled 100% offline inside your app.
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
              <View style={styles.coverWrap}>{renderCover(item.code)}</View>
              <View style={styles.hubBody}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.meta}>
                    UNIT {item.code} · {item.meta}{isDone ? ' · DONE' : ''}
                  </Text>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.sub}>{item.sub}</Text>
                </View>
                <IconChevronRight size={18} color={COLORS.inkMuted} />
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <Pressable
        style={styles.backRow}
        onPress={() => {
          tapHaptic('light');
          setActive(null);
          onClearInitial();
        }}
      >
        <Text style={styles.backText}>All Visual Units</Text>
      </Pressable>

      {active === '01' && <Unit01Game banner={UNIT_01_ART} onFinish={() => finish('01')} />}
      {active === '02' && <Unit02Countries banner={UNIT_02_ART} onFinish={() => finish('02')} />}
      {active === '03' && (
        <View style={{ gap: 12 }}>
          <View style={styles.sceneBanner}>
            <Unit03SceneBanner height={184} />
          </View>
          <Unit03Ages onFinish={() => finish('03')} />
        </View>
      )}
      {active === '04' && (
        <View style={{ gap: 12 }}>
          <View style={styles.sceneBanner}>
            <Unit04SceneBanner height={184} />
          </View>
          <Unit04FamilyPets onFinish={() => finish('04')} />
        </View>
      )}
      {active === '05' && (
        <View style={{ gap: 12 }}>
          <View style={styles.sceneBanner}>
            <Unit05SceneBanner height={184} />
          </View>
          <Unit05Possessives onFinish={() => finish('05')} />
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 30, gap: 14 },
  hubCard: {
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    overflow: 'hidden',
  },
  coverWrap: { height: 138, width: '100%', overflow: 'hidden', backgroundColor: COLORS.subtle },
  coverImg: { width: '100%', height: '100%' },
  sceneBanner: { height: 184, borderRadius: RADIUS.xl, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.borderSubtle },
  hubBody: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14 },
  meta: { fontSize: 10.5, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.5 },
  title: { fontSize: 16.5, fontWeight: '700', color: COLORS.ink, letterSpacing: -0.2 },
  sub: { fontSize: 12.5, color: COLORS.inkSecondary, lineHeight: 17 },
  backRow: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  backText: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink },
  doneCard: { padding: 24, borderRadius: RADIUS.xl, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder, alignItems: 'center', gap: 10 },
  doneCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.foundations, alignItems: 'center', justifyContent: 'center' },
  doneTitle: { fontSize: 24, fontWeight: '700', color: COLORS.ink },
});
