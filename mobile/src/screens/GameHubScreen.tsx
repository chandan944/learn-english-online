import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Unit06SceneBanner,
  Unit07SceneBanner,
  Unit08SceneBanner,
  Unit09SceneBanner,
  Unit10SceneBanner,
  Unit11SceneBanner,
} from '../components/Chapter2Visuals';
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
import { Unit06Apostrophes } from './games/Unit06Apostrophes';
import { Unit07EverydayThings } from './games/Unit07EverydayThings';
import { Unit08TheseThose } from './games/Unit08TheseThose';
import { Unit09Jobs } from './games/Unit09Jobs';
import { Unit10Workplaces } from './games/Unit10Workplaces';
import { Unit11TellingTime } from './games/Unit11TellingTime';

const UNIT_01_ART = require('../../assets/illustrations/unit01-intro.jpg');
const UNIT_02_ART = require('../../assets/illustrations/unit02-world.jpg');

const HUB_ITEMS = [
  { code: '01', ch: 'CH 01', title: 'Introducing yourself', sub: 'A–Z pad, morph, jigsaw blocks, audio, flow & dialogue', meta: '6 games' },
  { code: '02', ch: 'CH 01', title: 'Countries & Nationalities', sub: 'World map, 12 SVG flags, patterns & 6-round quiz', meta: '4 games' },
  { code: '03', ch: 'CH 01', title: 'Ages & Origins', sub: 'Cake builder, numbers 1–100, 7 stress pairs & flags', meta: '4 games' },
  { code: '04', ch: 'CH 01', title: 'Family & Pets', sub: '14-member SVG tree, 8 pets & clue quiz', meta: '3 games' },
  { code: '05', ch: 'CH 01', title: 'Things you have', sub: 'All 7 possessives, this/that room & 5-item drill', meta: '3 games' },
  { code: '06', ch: 'CH 01', title: 'Using apostrophes', sub: "Singular & plural 's rules, rewrites & scramble", meta: '3 games' },
  { code: '07', ch: 'CH 01', title: 'Everyday things', sub: '16 bespoke SVG objects, US/UK tags & match quiz', meta: '2 games' },
  { code: '08', ch: 'CH 01', title: 'Talking about your things', sub: 'This/that/these/those matrix, plurals & flowchart', meta: '4 games' },
  { code: '09', ch: 'CH 02', title: 'Jobs', sub: '12 jobs deck, irregular plurals & clue quiz', meta: '3 games' },
  { code: '10', ch: 'CH 02', title: 'Talking about your job', sub: 'a/an rule, inside/outside sort & work with builder', meta: '3 games' },
  { code: '11', ch: 'CH 02', title: 'Telling the time', sub: 'Live rotating SVG clock, day/night & clock quiz', meta: '3 games' },
];

const renderCover = (code: string, h = 132) => {
  switch (code) {
    case '01': return <Image source={UNIT_01_ART} style={{ width: '100%', height: h }} resizeMode="cover" />;
    case '02': return <Image source={UNIT_02_ART} style={{ width: '100%', height: h }} resizeMode="cover" />;
    case '03': return <Unit03SceneBanner height={h} />;
    case '04': return <Unit04SceneBanner height={h} />;
    case '05': return <Unit05SceneBanner height={h} />;
    case '06': return <Unit06SceneBanner height={h} />;
    case '07': return <Unit07SceneBanner height={h} />;
    case '08': return <Unit08SceneBanner height={h} />;
    case '09': return <Unit09SceneBanner height={h} />;
    case '10': return <Unit10SceneBanner height={h} />;
    default: return <Unit11SceneBanner height={h} />;
  }
};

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
          <Text style={ui.kicker}>Milestone Saved Offline</Text>
          <Text style={styles.doneTitle}>Unit {doneCode} complete</Text>
          <Text style={[ui.screenSub, { textAlign: 'center' }]}>
            Saved locally on your phone via AsyncStorage ($0 cloud cost).
          </Text>
          <View style={{ width: '100%', gap: 9, marginTop: 6 }}>
            {next && (
              <Pressable style={ui.btnPrimary} onPress={() => { setDoneCode(null); setActive(next.code); }}>
                <Text style={ui.btnPrimaryText}>Play Unit {next.code}: {next.title}</Text>
              </Pressable>
            )}
            <Pressable style={ui.btnSecondary} onPress={onPracticeInChat}>
              <IconMessage size={15} color={COLORS.ink} />
              <Text style={ui.btnSecondaryText}>Practice in Chat</Text>
            </Pressable>
            <Pressable style={ui.btnSecondary} onPress={() => { setDoneCode(null); setActive(null); onClearInitial(); }}>
              <Text style={ui.btnSecondaryText}>All 11 Visual Units</Text>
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
          <Text style={ui.kicker}>Visual Studio · 38 Interactive Games</Text>
          <Text style={ui.screenTitle}>Play Units 01–11</Text>
          <Text style={ui.screenSub}>
            Complete Chapter 1 (01–08) plus Jobs, Workplaces & Live Analog Clock (09–11).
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
              <View style={styles.coverWrap}>{renderCover(item.code, 130)}</View>
              <View style={styles.hubBody}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.meta}>
                    {item.ch} · UNIT {item.code} · {item.meta}{isDone ? ' · DONE' : ''}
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
        <Text style={styles.backText}>All 11 Visual Units</Text>
      </Pressable>

      {active === '01' && <Unit01Game banner={UNIT_01_ART} onFinish={() => finish('01')} />}
      {active === '02' && <Unit02Countries banner={UNIT_02_ART} onFinish={() => finish('02')} />}
      {active !== '01' && active !== '02' && (
        <View style={styles.sceneBanner}>{renderCover(active, 168)}</View>
      )}
      {active === '03' && <Unit03Ages onFinish={() => finish('03')} />}
      {active === '04' && <Unit04FamilyPets onFinish={() => finish('04')} />}
      {active === '05' && <Unit05Possessives onFinish={() => finish('05')} />}
      {active === '06' && <Unit06Apostrophes onFinish={() => finish('06')} />}
      {active === '07' && <Unit07EverydayThings onFinish={() => finish('07')} />}
      {active === '08' && <Unit08TheseThose onFinish={() => finish('08')} />}
      {active === '09' && <Unit09Jobs onFinish={() => finish('09')} />}
      {active === '10' && <Unit10Workplaces onFinish={() => finish('10')} />}
      {active === '11' && <Unit11TellingTime onFinish={() => finish('11')} />}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 30, gap: 13 },
  hubCard: { borderRadius: RADIUS.xl, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, overflow: 'hidden' },
  coverWrap: { height: 130, width: '100%', overflow: 'hidden', backgroundColor: COLORS.subtle },
  sceneBanner: { height: 168, borderRadius: RADIUS.xl, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.borderSubtle },
  hubBody: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14 },
  meta: { fontSize: 10.5, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.5 },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.ink, letterSpacing: -0.2 },
  sub: { fontSize: 12.5, color: COLORS.inkSecondary, lineHeight: 17 },
  backRow: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  backText: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink },
  doneCard: { padding: 24, borderRadius: RADIUS.xl, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder, alignItems: 'center', gap: 10 },
  doneCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.foundations, alignItems: 'center', justifyContent: 'center' },
  doneTitle: { fontSize: 24, fontWeight: '700', color: COLORS.ink },
});
