import React, { useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { IconCheck, IconPlay, IconVolume } from '../../components/Icons';
import {
  KidsAnimalSvg,
  KidsFoodSvg,
  KidsTrophyStarSvg,
} from '../../components/kids/KidsVisuals';
import { VocabWordSvg } from '../../components/vocabs/VocabWordSvg';
import {
  playGentleBoop,
  playNoteTone,
  playSuccessChime,
  speakText,
  tapHaptic,
} from '../../core/adapters';
import { ALL_VOCAB_WORDS } from '../../data/vocabs/allWords';
import type { ModularVocabEntry } from '../../data/vocabs/types';
import { useKidsPlayLocale } from '../../i18n/curriculum/kids.playgames';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const VOCAB_LOOKUP = new Map<string, ModularVocabEntry>();
for (const entry of ALL_VOCAB_WORDS) {
  VOCAB_LOOKUP.set(entry.word.toLowerCase(), entry);
}

function getWordEntry(word: string): ModularVocabEntry {
  return VOCAB_LOOKUP.get(word.toLowerCase()) || ALL_VOCAB_WORDS[0];
}

// ============================================================
// KIDS & PLAYGROUND THUMBNAILS (0 emojis, ultra-light SVG)
// ============================================================
export type ToyBannerKind =
  | 'monster'
  | 'paint'
  | 'rocket'
  | 'garden'
  | 'music'
  | 'odd'
  | 'peekaboo';

export const KidsToyBannerSvg: React.FC<{
  kind: ToyBannerKind;
  height?: number;
}> = ({ kind, height = 74 }) => {
  switch (kind) {
    case 'monster':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#F3E8FF" />
          <Circle cx="160" cy="54" r="34" fill="#9333EA" stroke="#581C87" strokeWidth="2.5" />
          <Circle cx="147" cy="40" r="6" fill="#FFFFFF" />
          <Circle cx="173" cy="40" r="6" fill="#FFFFFF" />
          <Circle cx="147" cy="40" r="2.8" fill="#0F172A" />
          <Circle cx="173" cy="40" r="2.8" fill="#0F172A" />
          <Path d="M142 58 C142 74 178 74 178 58 Z" fill="#EF4444" />
          <Polygon points="150,58 156,58 153,64" fill="#FFFFFF" />
          <Polygon points="164,58 170,58 167,64" fill="#FFFFFF" />
        </Svg>
      );
    case 'paint':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#FCE7F3" />
          <Polygon points="108,46 160,16 212,46" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <Rect x="118" y="46" width="84" height="40" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
          <Rect x="150" y="58" width="20" height="28" rx="3" fill="#0EA5E9" />
          <Circle cx="68" cy="30" r="14" fill="#FACC15" />
          <Circle cx="256" cy="34" r="12" fill="#22C55E" />
        </Svg>
      );
    case 'rocket':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#1E1B4B" />
          <Circle cx="66" cy="28" r="4" fill="#FDE047" />
          <Circle cx="246" cy="34" r="5" fill="#FDE047" />
          <Path d="M160 12 C176 28 176 58 170 72 H150 C144 58 144 28 160 12 Z" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.5" />
          <Circle cx="160" cy="40" r="8" fill="#38BDF8" />
          <Polygon points="152,72 168,72 160,92" fill="#F59E0B" />
        </Svg>
      );
    case 'garden':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#DCFCE7" />
          <Polygon points="142,62 178,62 172,88 148,88" fill="#EA580C" />
          <Line x1="160" y1="62" x2="160" y2="34" stroke="#15803D" strokeWidth="4" />
          <Circle cx="160" cy="28" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <Circle cx="160" cy="28" r="6" fill="#78350F" />
        </Svg>
      );
    case 'music':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#FEF3C7" />
          {['#EF4444', '#F97316', '#FACC15', '#22C55E', '#3B82F6', '#A855F7'].map((col, idx) => (
            <Rect
              key={col}
              x={52 + idx * 36}
              y={18 + idx * 3}
              width="28"
              height={64 - idx * 6}
              rx="6"
              fill={col}
            />
          ))}
        </Svg>
      );
    case 'odd':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#E0F2FE" />
          <Circle cx="76" cy="50" r="20" fill="#EF4444" />
          <Circle cx="132" cy="50" r="20" fill="#EF4444" />
          <Circle cx="188" cy="50" r="20" fill="#EF4444" />
          <Polygon points="244,28 266,70 222,70" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
        </Svg>
      );
    case 'peekaboo':
    default:
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#FFEDD5" />
          <Rect x="118" y="34" width="84" height="54" rx="10" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          <Circle cx="144" cy="28" r="10" fill="#F59E0B" />
          <Circle cx="176" cy="28" r="10" fill="#F59E0B" />
          <SvgText x="160" y="69" fontSize="24" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">?</SvgText>
        </Svg>
      );
  }
};

// ============================================================
// 1. HUNGRY MONSTER CAFE (Tap Food & Count!)
// ============================================================
const MONSTER_MISSIONS = [
  { foodId: 'apple', singular: 'Apple', plural: 'Apples', count: 3, prompt: 'Feed 3 Apples!' },
  { foodId: 'banana', singular: 'Banana', plural: 'Bananas', count: 2, prompt: 'Feed 2 Bananas!' },
  { foodId: 'cookie', singular: 'Cookie', plural: 'Cookies', count: 4, prompt: 'Feed 4 Cookies!' },
  { foodId: 'strawberry', singular: 'Strawberry', plural: 'Strawberries', count: 3, prompt: 'Feed 3 Strawberries!' },
];
const MONSTER_TRAY = ['apple', 'banana', 'cookie', 'strawberry'];
const BITE_NOTES = [329.63, 392.0, 440.0, 523.25];

export const FeedMonsterGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLocale();
  const [round, setRound] = useState(0);
  const [eatenCount, setEatenCount] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const bounceAnim = useRef(new Animated.Value(1)).current;

  const mission = MONSTER_MISSIONS[round];
  const localizedPrompt = loc.monster.prompts[round] ?? mission.prompt;
  const localizedFoodPlural = loc.monster.foodNames[mission.foodId as keyof typeof loc.monster.foodNames] ?? mission.plural;
  const full = eatenCount >= mission.count;

  const feedFood = (foodId: string) => {
    if (full) return;

    Animated.sequence([
      Animated.timing(bounceAnim, { toValue: 1.12, duration: 90, useNativeDriver: true }),
      Animated.spring(bounceAnim, { toValue: 1, useNativeDriver: true }),
    ]).start();

    if (foodId === mission.foodId) {
      const next = eatenCount + 1;
      tapHaptic('success');
      if (next >= mission.count) {
        playSuccessChime();
        speakText(`Yum! ${mission.count} ${mission.plural}!`);
        setMsg(loc.monster.fullFmt(localizedFoodPlural));
      } else {
        playNoteTone(BITE_NOTES[(next - 1) % BITE_NOTES.length]);
        setMsg(loc.monster.yumCountFmt(next, mission.count));
      }
      setEatenCount(next);
    } else {
      tapHaptic('light');
      playGentleBoop();
      setMsg(loc.monster.wantsFmt(localizedFoodPlural));
    }
  };

  const nextMission = () => {
    if (round + 1 >= MONSTER_MISSIONS.length) {
      onFinish();
    } else {
      const nextM = MONSTER_MISSIONS[round + 1];
      setRound((r) => r + 1);
      setEatenCount(0);
      setMsg(loc.monster.nextOrderMsg);
      speakText(nextM.prompt);
    }
  };

  return (
    <View style={[ui.card, { gap: 12, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.monster.kicker} {round + 1} / {MONSTER_MISSIONS.length}</Text>
        <Pressable
          style={styles.hearBtn}
          onPress={() => {
            tapHaptic('light');
            speakText(mission.prompt);
          }}
        >
          <IconVolume size={14} color={COLORS.town} />
          <Text style={styles.hearTxt}>{loc.monster.hearBtn}</Text>
        </Pressable>
      </View>

      <View style={styles.speechBubble}>
        <Text style={styles.monsterSpeech}>{localizedPrompt}</Text>
      </View>

      <Animated.View style={{ transform: [{ scale: bounceAnim }] }}>
        <Svg width={144} height={134} viewBox="0 0 160 150">
          <Path d="M46 34 Q36 14 28 22" fill="none" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" />
          <Path d="M114 34 Q124 14 132 22" fill="none" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" />
          <Circle cx="28" cy="22" r="6" fill="#FACC15" />
          <Circle cx="132" cy="22" r="6" fill="#FACC15" />
          <Ellipse cx="80" cy="84" rx="58" ry="54" fill="#9333EA" stroke="#581C87" strokeWidth="3" />
          <Circle cx="60" cy="58" r="11" fill="#FFFFFF" />
          <Circle cx="100" cy="58" r="11" fill="#FFFFFF" />
          <Circle cx="61" cy="58" r="5" fill="#0F172A" />
          <Circle cx="101" cy="58" r="5" fill="#0F172A" />
          <Path d="M48 82 C48 114 112 114 112 82 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
          <Polygon points="60,82 70,82 65,92" fill="#FFFFFF" />
          <Polygon points="90,82 100,82 95,92" fill="#FFFFFF" />
          <Rect x="44" y="118" width="72" height="16" rx="8" fill="#F3E8FF" />
          <SvgText x="80" y="130" fontSize="11" fontWeight="bold" fill="#581C87" textAnchor="middle">
            {eatenCount} / {mission.count}
          </SvgText>
        </Svg>
      </Animated.View>

      <Text style={styles.statusTxt}>{msg ?? loc.monster.initialMsg}</Text>

      <View style={styles.grid2x2}>
        {MONSTER_TRAY.map((fId) => (
          <Pressable
            key={fId}
            onPress={() => feedFood(fId)}
            style={[
              styles.foodTileBig,
              fId === mission.foodId && full && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
            ]}
          >
            <KidsFoodSvg foodId={fId} size={52} />
            <Text style={styles.foodName}>
              {loc.monster.foodNames[fId as keyof typeof loc.monster.foodNames] ?? (fId.charAt(0).toUpperCase() + fId.slice(1))}
            </Text>
          </Pressable>
        ))}
      </View>

      {full ? (
        <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={nextMission}>
          <IconCheck size={16} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>
            {round + 1 >= MONSTER_MISSIONS.length ? loc.monster.finishBtn : loc.monster.nextOrderBtn}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

// ============================================================
// 2. COLOR SPLASH PICTURE STUDIO (Instant 1-Tap Zero-Hang Coloring!)
// ============================================================
const PAINT_PALETTE = [
  { id: 'red', label: 'Red', hex: '#EF4444' },
  { id: 'yellow', label: 'Yellow', hex: '#FACC15' },
  { id: 'blue', label: 'Blue', hex: '#38BDF8' },
  { id: 'green', label: 'Green', hex: '#22C55E' },
  { id: 'orange', label: 'Orange', hex: '#F97316' },
];

interface SplashGoal {
  partId: string;
  label: string;
  colorId: string;
  colorName: string;
}

const SPLASH_SCENES: Array<{ title: string; goals: SplashGoal[] }> = [
  {
    title: 'Sunny Cottage',
    goals: [
      { partId: 'sun', label: 'Sun', colorId: 'yellow', colorName: 'Yellow' },
      { partId: 'roof', label: 'Roof', colorId: 'red', colorName: 'Red' },
      { partId: 'door', label: 'Door', colorId: 'blue', colorName: 'Blue' },
      { partId: 'tree', label: 'Tree', colorId: 'green', colorName: 'Green' },
    ],
  },
  {
    title: 'Happy Sailboat',
    goals: [
      { partId: 'sea', label: 'Ocean', colorId: 'blue', colorName: 'Blue' },
      { partId: 'sail', label: 'Sail', colorId: 'yellow', colorName: 'Yellow' },
      { partId: 'boat', label: 'Boat', colorId: 'orange', colorName: 'Orange' },
      { partId: 'sun', label: 'Sun', colorId: 'red', colorName: 'Red' },
    ],
  },
];

export const PaintTraceGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { width: winW } = useWindowDimensions();
  const paintW = Math.min(290, Math.max(210, winW - 76));
  const paintH = Math.round(paintW * (190 / 290));
  const loc = useKidsPlayLocale();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>('yellow');
  const [painted, setPainted] = useState<Record<string, string>>({});
  const [tip, setTip] = useState<string | null>(null);

  const scene = SPLASH_SCENES[sceneIdx];
  const nextGoal = scene.goals.find((g) => !painted[g.partId]) ?? null;

  const getPartLabel = (partId: string, fallback: string) =>
    loc.paint.parts[partId as keyof typeof loc.paint.parts] ?? fallback;
  const getColorLabel = (colorId: string, fallback: string) =>
    loc.paint.colors[colorId as keyof typeof loc.paint.colors] ?? fallback;

  const tapPart = (partId: string) => {
    if (!nextGoal) return;
    const goal = scene.goals.find((g) => g.partId === partId);
    if (!goal || painted[partId]) return;

    const partLbl = getPartLabel(goal.partId, goal.label);
    const colorLbl = getColorLabel(goal.colorId, goal.colorName);
    const sceneLbl = loc.paint.scenes[sceneIdx] ?? scene.title;

    const chosenHex = PAINT_PALETTE.find((p) => p.id === selectedColor)?.hex ?? '#FACC15';
    if (selectedColor === goal.colorId) {
      tapHaptic('success');
      const nextMap = { ...painted, [partId]: chosenHex };
      setPainted(nextMap);
      const allColored = scene.goals.every((g) => nextMap[g.partId]);
      if (allColored) {
        playSuccessChime();
        speakText(`Beautiful ${scene.title}!`);
        setTip(loc.paint.doneFmt(sceneLbl));
      } else {
        playNoteTone(523.25);
        setTip(loc.paint.stepFmt(colorLbl, partLbl));
      }
    } else {
      tapHaptic('light');
      playGentleBoop();
      setTip(loc.paint.wrongColorFmt(colorLbl, partLbl));
      speakText(`Tap ${goal.colorName} for the ${goal.label}`);
    }
  };

  const nextScene = () => {
    if (sceneIdx + 1 >= SPLASH_SCENES.length) {
      onFinish();
    } else {
      setSceneIdx((i) => i + 1);
      setPainted({});
      setSelectedColor('blue');
      setTip(loc.paint.nextSceneTip);
    }
  };

  return (
    <View style={[ui.card, { gap: 12, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.paint.kicker} {sceneIdx + 1} / {SPLASH_SCENES.length}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>
            {Object.keys(painted).length} / {scene.goals.length} {loc.paint.coloredSuffix}
          </Text>
        </View>
      </View>

      <View style={styles.speechBubble}>
        <Text style={styles.monsterSpeech}>
          {nextGoal
            ? loc.paint.promptFmt(
                getPartLabel(nextGoal.partId, nextGoal.label),
                getColorLabel(nextGoal.colorId, nextGoal.colorName)
              )
            : loc.paint.doneSpeechBubble}
        </Text>
      </View>

      {/* Big Interactive Picture */}
      <View style={styles.paintCanvasWrap}>
        {sceneIdx === 0 ? (
          <Svg width={paintW} height={paintH} viewBox="0 0 290 190">
            <Rect width="290" height="190" rx="14" fill="#F0F9FF" stroke="#CBD5E1" strokeWidth="2" />
            <Rect y="150" width="290" height="40" fill="#BBF7D0" />
            {/* Sun */}
            <G onPress={() => tapPart('sun')}>
              <Circle
                cx="52"
                cy="42"
                r="24"
                fill={painted.sun || '#FFFFFF'}
                stroke={nextGoal?.partId === 'sun' ? '#0F172A' : '#64748B'}
                strokeWidth={nextGoal?.partId === 'sun' ? 3.5 : 2}
                strokeDasharray={painted.sun ? undefined : '5 4'}
              />
            </G>
            {/* House Body */}
            <Rect x="96" y="88" width="98" height="66" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            {/* Roof */}
            <G onPress={() => tapPart('roof')}>
              <Polygon
                points="82,88 145,42 208,88"
                fill={painted.roof || '#F1F5F9'}
                stroke={nextGoal?.partId === 'roof' ? '#0F172A' : '#475569'}
                strokeWidth={nextGoal?.partId === 'roof' ? 3.5 : 2.5}
              />
            </G>
            {/* Door */}
            <G onPress={() => tapPart('door')}>
              <Rect
                x="130"
                y="112"
                width="30"
                height="42"
                rx="4"
                fill={painted.door || '#F1F5F9'}
                stroke={nextGoal?.partId === 'door' ? '#0F172A' : '#475569'}
                strokeWidth={nextGoal?.partId === 'door' ? 3.5 : 2.5}
              />
            </G>
            {/* Tree */}
            <G onPress={() => tapPart('tree')}>
              <Rect x="234" y="114" width="12" height="40" fill="#92400E" />
              <Circle
                cx="240"
                cy="86"
                r="28"
                fill={painted.tree || '#FFFFFF'}
                stroke={nextGoal?.partId === 'tree' ? '#0F172A' : '#475569'}
                strokeWidth={nextGoal?.partId === 'tree' ? 3.5 : 2.5}
              />
            </G>
          </Svg>
        ) : (
          <Svg width={paintW} height={paintH} viewBox="0 0 290 190">
            <Rect width="290" height="190" rx="14" fill="#F0F9FF" stroke="#CBD5E1" strokeWidth="2" />
            {/* Sea */}
            <G onPress={() => tapPart('sea')}>
              <Rect
                y="132"
                width="290"
                height="58"
                fill={painted.sea || '#F1F5F9'}
                stroke={nextGoal?.partId === 'sea' ? '#0F172A' : '#94A3B8'}
                strokeWidth={nextGoal?.partId === 'sea' ? 3.5 : 2}
              />
            </G>
            {/* Sun */}
            <G onPress={() => tapPart('sun')}>
              <Circle
                cx="236"
                cy="42"
                r="22"
                fill={painted.sun || '#FFFFFF'}
                stroke={nextGoal?.partId === 'sun' ? '#0F172A' : '#64748B'}
                strokeWidth={nextGoal?.partId === 'sun' ? 3.5 : 2}
              />
            </G>
            {/* Sail */}
            <G onPress={() => tapPart('sail')}>
              <Polygon
                points="142,40 142,118 202,118"
                fill={painted.sail || '#FFFFFF'}
                stroke={nextGoal?.partId === 'sail' ? '#0F172A' : '#475569'}
                strokeWidth={nextGoal?.partId === 'sail' ? 3.5 : 2.5}
              />
            </G>
            {/* Boat Hull */}
            <G onPress={() => tapPart('boat')}>
              <Polygon
                points="84,122 206,122 186,154 104,154"
                fill={painted.boat || '#F1F5F9'}
                stroke={nextGoal?.partId === 'boat' ? '#0F172A' : '#475569'}
                strokeWidth={nextGoal?.partId === 'boat' ? 3.5 : 2.5}
              />
            </G>
          </Svg>
        )}
      </View>

      {/* Big Paint Pots */}
      <View style={styles.paletteRow}>
        {PAINT_PALETTE.map((c) => {
          const active = selectedColor === c.id;
          return (
            <Pressable
              key={c.id}
              onPress={() => {
                tapHaptic('light');
                setSelectedColor(c.id);
                playNoteTone(440);
              }}
              style={[styles.paintTile, active && styles.paintTileActive]}
            >
              <View style={[styles.paintDot, { backgroundColor: c.hex }]} />
              <Text style={styles.paintLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
                {loc.paint.colors[c.id as keyof typeof loc.paint.colors] ?? c.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.helperTxt}>{tip ?? loc.paint.initialTip}</Text>

      {!nextGoal ? (
        <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={nextScene}>
          <IconCheck size={15} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>
            {sceneIdx + 1 >= SPLASH_SCENES.length ? loc.paint.finishBtn : loc.paint.nextBtn}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

// ============================================================
// 3. BUILD & BLAST OFF SPACE ROCKET (1-Tap Steps + Smooth Launch)
// ============================================================
const CONE_COLORS = [
  { id: 'red', label: 'Red', fill: '#EF4444' },
  { id: 'yellow', label: 'Yellow', fill: '#FACC15' },
  { id: 'blue', label: 'Blue', fill: '#0EA5E9' },
];
const FUEL_NOTES = [261.63, 329.63, 392.0];

export const RocketLaunchGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLocale();
  const [stage, setStage] = useState<'cone' | 'pilot' | 'fuel' | 'launched'>('cone');
  const [coneColor, setConeColor] = useState<string>('#CBD5E1');
  const [pilotId, setPilotId] = useState<string | null>(null);
  const [fuelTicks, setFuelTicks] = useState<number>(0);
  const launchAnim = useRef(new Animated.Value(0)).current;

  const pickCone = (c: { label: string; fill: string }) => {
    tapHaptic('success');
    playNoteTone(440);
    setConeColor(c.fill);
    setStage('pilot');
  };

  const pickPilot = (id: string, name: string) => {
    tapHaptic('success');
    playNoteTone(523.25);
    speakText(`Captain ${name}!`);
    setPilotId(id);
    setStage('fuel');
  };

  const addFuel = (num: number) => {
    if (num !== fuelTicks + 1) {
      tapHaptic('light');
      playGentleBoop();
      return;
    }
    tapHaptic('success');
    playNoteTone(FUEL_NOTES[num - 1]);
    setFuelTicks(num);
  };

  const blastOff = () => {
    tapHaptic('success');
    playSuccessChime();
    speakText('Three, two, one, blast off!');
    setStage('launched');
    Animated.timing(launchAnim, {
      toValue: -165,
      duration: 1200,
      easing: Easing.in(Easing.quad),
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={[ui.card, { gap: 13, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.rocket.kicker}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>{loc.rocket.fuelPrefix} {fuelTicks}/3</Text>
        </View>
      </View>

      <View style={styles.spaceStage}>
        <Animated.View style={{ transform: [{ translateY: launchAnim }] }}>
          <Svg width={156} height={170} viewBox="0 0 160 175">
            <Circle cx="24" cy="24" r="2.5" fill="#FDE047" />
            <Circle cx="136" cy="36" r="3" fill="#FFFFFF" />
            <Circle cx="18" cy="110" r="2" fill="#FFFFFF" />
            <Polygon points="56,112 36,138 62,134" fill="#0284C7" />
            <Polygon points="104,112 124,138 98,134" fill="#0284C7" />
            <Rect x="56" y="64" width="48" height="72" rx="8" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
            <Polygon points="56,64 104,64 80,22" fill={coneColor} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
            <Circle cx="80" cy="94" r="16" fill={pilotId ? '#BAE6FD' : '#E2E8F0'} stroke="#0369A1" strokeWidth="2.5" />
            {pilotId ? (
              <G>
                <Circle cx="80" cy="94" r="8" fill="#F59E0B" />
                <Circle cx="77" cy="92" r="1.5" fill="#0F172A" />
                <Circle cx="83" cy="92" r="1.5" fill="#0F172A" />
              </G>
            ) : null}
            {stage === 'launched' || fuelTicks === 3 ? (
              <Polygon points="64,136 96,136 80,168" fill="#F97316" />
            ) : null}
          </Svg>
        </Animated.View>
        {pilotId ? (
          <View style={styles.pilotPreviewBadge}>
            <KidsAnimalSvg animalId={pilotId} size={38} />
          </View>
        ) : null}
      </View>

      {stage === 'cone' ? (
        <View style={{ width: '100%', gap: 8 }}>
          <Text style={styles.statusTxt}>{loc.rocket.step1}</Text>
          <View style={styles.binRow}>
            {CONE_COLORS.map((c) => (
              <Pressable
                key={c.id}
                onPress={() => pickCone(c)}
                style={[styles.choiceBox, { borderColor: c.fill, backgroundColor: '#FFFFFF' }]}
              >
                <View style={[styles.swatchDot, { backgroundColor: c.fill }]} />
                <Text style={styles.choiceLbl}>
                  {loc.rocket.colors[c.id as keyof typeof loc.rocket.colors] ?? c.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      {stage === 'pilot' ? (
        <View style={{ width: '100%', gap: 8 }}>
          <Text style={styles.statusTxt}>{loc.rocket.step2}</Text>
          <View style={styles.binRow}>
            {[
              { id: 'monkey', label: 'Monkey' },
              { id: 'puppy', label: 'Puppy' },
              { id: 'rabbit', label: 'Rabbit' },
            ].map((p) => (
              <Pressable key={p.id} onPress={() => pickPilot(p.id, p.label)} style={styles.choiceBox}>
                <KidsAnimalSvg animalId={p.id} size={42} />
                <Text style={styles.choiceLbl}>
                  {loc.rocket.pilots[p.id as keyof typeof loc.rocket.pilots] ?? p.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      {stage === 'fuel' ? (
        <View style={{ width: '100%', gap: 8 }}>
          <Text style={styles.statusTxt}>{loc.rocket.step3}</Text>
          <View style={styles.binRow}>
            {[1, 2, 3].map((n) => (
              <Pressable
                key={n}
                onPress={() => addFuel(n)}
                style={[
                  styles.choiceBox,
                  fuelTicks >= n && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
                ]}
              >
                <Text style={styles.bigCountTxt}>{n}</Text>
                <Text style={styles.choiceLbl}>{loc.rocket.numbers[n - 1]}</Text>
              </Pressable>
            ))}
          </View>
          {fuelTicks === 3 ? (
            <Pressable style={ui.btnPrimary} onPress={blastOff}>
              <IconPlay size={15} color="#FFFFFF" />
              <Text style={ui.btnPrimaryText}>{loc.rocket.blastOffBtn}</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {stage === 'launched' ? (
        <View style={{ width: '100%', gap: 8, alignItems: 'center' }}>
          <KidsTrophyStarSvg size={52} />
          <Text style={styles.statusTxt}>{loc.rocket.launchedMsg}</Text>
          <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.rocket.collectBtn}</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
};

// ============================================================
// 4. MAGIC FLOWER GARDEN (Water Highlighted Pot to Bloom!)
// ============================================================
const GARDEN_CHALLENGES = [
  { clue: 'Water pot 1 with Yellow!', word: 'Yellow', hex: '#FACC15' },
  { clue: 'Water pot 2 with Blue!', word: 'Blue', hex: '#38BDF8' },
  { clue: 'Water pot 3 with Green!', word: 'Green', hex: '#22C55E' },
  { clue: 'Water pot 4 with Pink!', word: 'Pink', hex: '#EC4899' },
];

export const MagicGardenGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLocale();
  const [growths, setGrowths] = useState<[number, number, number, number]>([0, 0, 0, 0]);
  const [targetPot, setTargetPot] = useState(0);

  const cur = GARDEN_CHALLENGES[targetPot];
  const allBloomed = growths.every((g) => g >= 2);

  const tapColorCan = (potIdx: number, word: string) => {
    if (allBloomed) return;
    if (potIdx === targetPot) {
      tapHaptic('success');
      const next: [number, number, number, number] = [...growths] as [number, number, number, number];
      next[potIdx] = Math.min(2, next[potIdx] + 1);
      setGrowths(next);
      if (next.every((g) => g >= 2)) {
        playSuccessChime();
        speakText('Every magic flower bloomed!');
      } else {
        playNoteTone(392 + potIdx * 55);
        setTargetPot((p) => (p + 1) % 4);
      }
    } else {
      tapHaptic('light');
      playGentleBoop();
      speakText(`Tap ${cur.word}!`);
    }
  };

  return (
    <View style={[ui.card, { gap: 13, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.garden.kicker}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>{loc.garden.bloomsPrefix} {growths.filter((g) => g >= 2).length} / 4</Text>
        </View>
      </View>

      <View style={styles.speechBubble}>
        <Text style={styles.monsterSpeech}>
          {allBloomed ? loc.garden.allBloomed : (loc.garden.clues[targetPot] ?? cur.clue)}
        </Text>
      </View>

      <Svg width="100%" height={154} viewBox="0 0 320 154">
        <Rect width="320" height="154" rx="14" fill="#E0F2FE" />
        <Rect y="114" width="320" height="40" fill="#86EFAC" />
        {GARDEN_CHALLENGES.map((pot, idx) => {
          const cx = 46 + idx * 76;
          const level = growths[idx];
          const isTarget = !allBloomed && idx === targetPot;
          return (
            <G key={pot.word}>
              {isTarget ? (
                <Circle cx={cx} cy="118" r="26" fill="none" stroke={pot.hex} strokeWidth="3.5" />
              ) : null}
              <Polygon
                points={`${cx - 18},102 ${cx + 18},102 ${cx + 14},134 ${cx - 14},134`}
                fill="#D97706"
                stroke="#78350F"
                strokeWidth="2"
              />
              {level >= 1 ? (
                <Line x1={cx} y1="102" x2={cx} y2={level >= 2 ? 54 : 74} stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
              ) : (
                <Circle cx={cx} cy="97" r="5" fill="#78350F" />
              )}
              {level >= 1 ? (
                <Ellipse cx={cx - 8} cy="84" rx="7" ry="3.5" fill="#22C55E" />
              ) : null}
              {level >= 2 ? (
                <G>
                  <Circle cx={cx} cy="48" r="15" fill={pot.hex} stroke="#1E293B" strokeWidth="2" />
                  <Circle cx={cx} cy="48" r="6" fill="#FFFFFF" />
                </G>
              ) : null}
            </G>
          );
        })}
      </Svg>

      {!allBloomed ? (
        <View style={[styles.binRow, { width: '100%' }]}>
          {GARDEN_CHALLENGES.map((c, idx) => (
            <Pressable
              key={c.word}
              onPress={() => tapColorCan(idx, c.word)}
              style={[
                styles.choiceBox,
                { backgroundColor: '#FFFFFF', borderColor: c.hex },
                idx === targetPot && { borderWidth: 3 },
              ]}
            >
              <View style={[styles.swatchDot, { backgroundColor: c.hex }]} />
              <Text style={styles.choiceLbl}>{loc.garden.colors[idx] ?? c.word}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={onFinish}>
          <IconCheck size={16} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>{loc.garden.completeBtn}</Text>
        </Pressable>
      )}
    </View>
  );
};

// ============================================================
// 5. RAINBOW MUSICAL XYLOPHONE (Instant Chimes + Picture Spotlight!)
// ============================================================
const XYLOPHONE_KEYS = [
  { label: 'Red', word: 'Apple', color: '#EF4444', freq: 261.63 },
  { label: 'Orange', word: 'Orange', color: '#F97316', freq: 293.66 },
  { label: 'Yellow', word: 'Sun', color: '#EAB308', freq: 329.63 },
  { label: 'Green', word: 'Frog', color: '#22C55E', freq: 349.23 },
  { label: 'Blue', word: 'Whale', color: '#0EA5E9', freq: 392.0 },
  { label: 'Purple', word: 'Grapes', color: '#8B5CF6', freq: 440.0 },
];
const MELODY_TARGET = [0, 2, 3, 4, 2, 0];

export const MusicalXylophoneGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLocale();
  const [stepIdx, setStepIdx] = useState(0);
  const [activeKeyIdx, setActiveKeyIdx] = useState(0);
  const songDone = stepIdx >= MELODY_TARGET.length;
  const glowingIdx = songDone ? -1 : MELODY_TARGET[stepIdx];

  const activeKey = XYLOPHONE_KEYS[activeKeyIdx];
  const spotlightEntry = getWordEntry(activeKey.word);

  const hitBar = (idx: number) => {
    const key = XYLOPHONE_KEYS[idx];
    playNoteTone(key.freq);
    setActiveKeyIdx(idx);
    const matched = !songDone && idx === glowingIdx;
    tapHaptic(matched ? 'success' : 'light');
    if (matched) {
      const nextStep = stepIdx + 1;
      setStepIdx(nextStep);
      if (nextStep >= MELODY_TARGET.length) {
        setTimeout(() => {
          playSuccessChime();
          speakText('Awesome song!');
        }, 200);
      }
    }
  };

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <View style={styles.rowBetween}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.xylophone.kicker}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>{loc.xylophone.notesPrefix} {Math.min(stepIdx, MELODY_TARGET.length)} / {MELODY_TARGET.length}</Text>
        </View>
      </View>

      <Pressable
        style={styles.xyloSpotlight}
        onPress={() => {
          tapHaptic('light');
          speakText(`${activeKey.label} ${activeKey.word}`);
        }}
      >
        <VocabWordSvg svgKey={spotlightEntry.svg} size={50} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={[styles.choiceLbl, { textAlign: 'left' }]}>{activeKey.label} · {activeKey.word}</Text>
          {loc.xylophone.keys[activeKeyIdx] &&
          loc.xylophone.keys[activeKeyIdx].color !== activeKey.label ? (
            <Text style={[styles.nativeSub, { textAlign: 'left' }]}>
              {loc.xylophone.keys[activeKeyIdx].color} · {loc.xylophone.keys[activeKeyIdx].word}
            </Text>
          ) : null}
          <Text style={[styles.helperTxt, { textAlign: 'left' }]}>{loc.xylophone.spotlightHint}</Text>
        </View>
        <IconVolume size={18} color={COLORS.town} />
      </Pressable>

      <Text style={styles.helperTxt}>
        {songDone
          ? loc.xylophone.songDoneMsg
          : loc.xylophone.tapKeyFmt(
              loc.xylophone.keys[glowingIdx]?.color &&
                loc.xylophone.keys[glowingIdx].color !== XYLOPHONE_KEYS[glowingIdx].label
                ? `${XYLOPHONE_KEYS[glowingIdx].label} (${loc.xylophone.keys[glowingIdx].color})`
                : XYLOPHONE_KEYS[glowingIdx].label
            )}
      </Text>

      <View style={styles.xyloFrame}>
        {XYLOPHONE_KEYS.map((k, idx) => {
          const isGlow = idx === glowingIdx;
          return (
            <Pressable
              key={k.label}
              onPress={() => hitBar(idx)}
              style={[
                styles.xyloBar,
                {
                  backgroundColor: k.color,
                  height: 146 - idx * 9,
                  borderWidth: isGlow ? 4 : 2,
                  borderColor: isGlow ? '#171714' : 'rgba(255,255,255,0.65)',
                },
              ]}
            >
              <View style={[styles.xyloScrew, isGlow && { backgroundColor: '#FACC15', transform: [{ scale: 1.3 }] }]} />
              <Text style={styles.xyloLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.55}>{k.label}</Text>
            </Pressable>
          );
        })}
      </View>

      {songDone ? (
        <Pressable style={ui.btnPrimary} onPress={onFinish}>
          <IconCheck size={16} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>{loc.xylophone.completeBtn}</Text>
        </Pressable>
      ) : null}
    </View>
  );
};

// ============================================================
// 6. SPOT THE ODD ONE OUT (Instant 1-Tap Picture Giggle!)
// ============================================================
const ODD_ROUNDS: Array<{
  words: [string, string, string, string];
  oddIdx: number;
  why: string;
}> = [
  { words: ['Apple', 'Banana', 'Pizza', 'Bus'], oddIdx: 3, why: 'Bus is a ride, not food!' },
  { words: ['Dog', 'Lion', 'Clock', 'Frog'], oddIdx: 2, why: 'Clock is not an animal!' },
  { words: ['Train', 'Airplane', 'Chair', 'Bus'], oddIdx: 2, why: 'Chair stays in a room!' },
  { words: ['Sun', 'Moon', 'Star', 'Bread'], oddIdx: 3, why: 'Bread is food, not in the sky!' },
  { words: ['Book', 'Lamp', 'Guitar', 'Whale'], oddIdx: 3, why: 'Whale lives in the ocean!' },
];

export const OddOneOutGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLocale();
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const cur = ODD_ROUNDS[round];
  const solved = picked === cur.oddIdx;

  const tapCard = (idx: number) => {
    if (solved) return;
    setPicked(idx);
    if (idx === cur.oddIdx) {
      tapHaptic('success');
      playSuccessChime();
      speakText(`Yes! ${cur.words[idx]}! ${cur.why}`);
    } else {
      tapHaptic('light');
      playGentleBoop();
    }
  };

  const next = () => {
    if (round + 1 >= ODD_ROUNDS.length) {
      onFinish();
    } else {
      setRound((r) => r + 1);
      setPicked(null);
    }
  };

  return (
    <View style={[ui.card, { gap: 13 }]}>
      <View style={styles.rowBetween}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.oddOneOut.kicker} {round + 1} / {ODD_ROUNDS.length}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>{loc.oddOneOut.badge}</Text>
        </View>
      </View>

      <Text style={styles.statusTxt}>{loc.oddOneOut.question}</Text>

      <View style={styles.grid2x2}>
        {cur.words.map((word, idx) => {
          const entry = getWordEntry(word);
          const isPicked = picked === idx;
          const isRight = isPicked && idx === cur.oddIdx;
          const isWrong = isPicked && idx !== cur.oddIdx;
          const nativeWord = loc.oddOneOut.wordsNative?.[word];
          return (
            <Pressable
              key={word}
              onPress={() => tapCard(idx)}
              style={[
                styles.foodTileBig,
                isRight && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
                isWrong && { borderColor: COLORS.abilities, backgroundColor: COLORS.abilitiesSoft },
              ]}
            >
              <VocabWordSvg svgKey={entry.svg} size={58} />
              <Text style={styles.foodName}>{entry.word}</Text>
              {nativeWord ? <Text style={styles.nativeSub}>{nativeWord}</Text> : null}
            </Pressable>
          );
        })}
      </View>

      {solved ? (
        <View style={{ gap: 9 }}>
          <View style={ui.feedbackOk}>
            <IconCheck size={15} color={COLORS.foundations} />
            <Text style={ui.feedbackTextOk}>{loc.oddOneOut.whyList[round] ?? cur.why}</Text>
          </View>
          <Pressable style={ui.btnPrimary} onPress={next}>
            <Text style={ui.btnPrimaryText}>
              {round + 1 >= ODD_ROUNDS.length ? loc.oddOneOut.finishBtn : loc.oddOneOut.nextBtn}
            </Text>
          </Pressable>
        </View>
      ) : picked !== null ? (
        <View style={ui.feedbackWarn}>
          <Text style={ui.feedbackTextWarn}>{loc.oddOneOut.wrongMsg}</Text>
        </View>
      ) : null}
    </View>
  );
};

// ============================================================
// 7. PEEKABOO ANIMAL BOX (Guess Who Is Hiding!)
// ============================================================
const PEEKABOO_ROUNDS = [
  { clue: 'Who says "Woof woof!" and wags a tail?', target: 'puppy', name: 'Puppy', choices: ['puppy', 'duck', 'frog'] },
  { clue: 'Who swims in the pond and says "Quack!"?', target: 'duck', name: 'Duck', choices: ['lion', 'duck', 'cat'] },
  { clue: 'Who is green and jumps high: "Ribbit!"?', target: 'frog', name: 'Frog', choices: ['bear', 'frog', 'owl'] },
  { clue: 'Who has tall ears and loves crunchy carrots?', target: 'rabbit', name: 'Rabbit', choices: ['rabbit', 'elephant', 'monkey'] },
  { clue: 'Who is the king with a big golden mane?', target: 'lion', name: 'Lion', choices: ['duck', 'puppy', 'lion'] },
];

export const AnimalPeekabooGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLocale();
  const [round, setRound] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [hintMsg, setHintMsg] = useState<string | null>(null);
  const cur = PEEKABOO_ROUNDS[round];

  const pickAnimal = (id: string) => {
    if (revealed) return;
    if (id === cur.target) {
      tapHaptic('success');
      playSuccessChime();
      setRevealed(true);
      const nativeName =
        loc.peekaboo.animalsNative[id as keyof typeof loc.peekaboo.animalsNative] ?? cur.name;
      setHintMsg(loc.peekaboo.revealedFmt(nativeName));
      speakText(`Peekaboo! It is a ${cur.name}!`);
    } else {
      tapHaptic('light');
      playGentleBoop();
      setHintMsg(loc.peekaboo.wrongHint);
    }
  };

  const next = () => {
    if (round + 1 >= PEEKABOO_ROUNDS.length) {
      onFinish();
    } else {
      setRound((r) => r + 1);
      setRevealed(false);
      setHintMsg(loc.peekaboo.initialHint);
    }
  };

  return (
    <View style={[ui.card, { gap: 13, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.peekaboo.kicker} {round + 1} / {PEEKABOO_ROUNDS.length}</Text>
        <Pressable style={styles.hearBtn} onPress={() => speakText(cur.clue)}>
          <IconVolume size={14} color={COLORS.town} />
          <Text style={styles.hearTxt}>{loc.peekaboo.hearClue}</Text>
        </Pressable>
      </View>

      <View style={styles.speechBubble}>
        <Text style={styles.monsterSpeech}>{loc.peekaboo.clues[round] ?? cur.clue}</Text>
      </View>

      <View style={[styles.peekBox, revealed && { backgroundColor: '#DCFCE7', borderColor: '#16A34A' }]}>
        {revealed ? (
          <KidsAnimalSvg animalId={cur.target} size={92} />
        ) : (
          <Svg width={130} height={110} viewBox="0 0 130 110">
            <Rect x="15" y="24" width="100" height="72" rx="14" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
            <Rect x="8" y="16" width="114" height="22" rx="8" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
            <SvgText x="65" y="76" fontSize="34" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">?</SvgText>
          </Svg>
        )}
      </View>

      <Text style={styles.statusTxt}>{hintMsg ?? loc.peekaboo.initialHint}</Text>

      <View style={[styles.binRow, { width: '100%' }]}>
        {cur.choices.map((id) => {
          const enName = id.charAt(0).toUpperCase() + id.slice(1);
          const nativeName = loc.peekaboo.animalsNative[id as keyof typeof loc.peekaboo.animalsNative];
          return (
            <Pressable
              key={id}
              onPress={() => pickAnimal(id)}
              style={[
                styles.choiceBox,
                revealed && id === cur.target && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
              ]}
            >
              <KidsAnimalSvg animalId={id} size={46} />
              <Text style={styles.choiceLbl}>{enName}</Text>
              {nativeName && nativeName !== enName ? (
                <Text style={styles.nativeSub}>{nativeName}</Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>

      {revealed ? (
        <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={next}>
          <IconCheck size={15} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>
            {round + 1 >= PEEKABOO_ROUNDS.length ? loc.peekaboo.finishBtn : loc.peekaboo.nextBtn}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  hearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.townSoft,
    borderWidth: 1,
    borderColor: COLORS.town,
  },
  hearTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.town },
  speechBubble: {
    width: '100%',
    padding: 11,
    borderRadius: RADIUS.lg,
    backgroundColor: '#FEF9C3',
    borderWidth: 1.5,
    borderColor: '#EAB308',
    alignItems: 'center',
  },
  monsterSpeech: { fontSize: 15.5, fontWeight: '800', color: '#78350F', textAlign: 'center' },
  statusTxt: { fontSize: 14, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  grid2x2: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: 9, justifyContent: 'space-between' },
  foodTileBig: {
    width: '47.5%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.canvas,
    borderWidth: 2,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    gap: 5,
  },
  foodName: { fontSize: 13.5, fontWeight: '800', color: COLORS.ink, textAlign: 'center', lineHeight: 19 },
  nativeSub: { fontSize: 11.5, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 16 },
  helperTxt: { fontSize: 12.5, color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 18 },
  paintCanvasWrap: { borderRadius: 16, overflow: 'hidden' },
  paletteRow: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6 },
  paintTile: {
    flexGrow: 1,
    minWidth: 54,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    gap: 3,
  },
  paintTileActive: { borderWidth: 2.8, borderColor: '#171714', backgroundColor: '#FFFFFF' },
  paintDot: { width: 22, height: 22, borderRadius: 11 },
  paintLbl: { fontSize: 10.5, lineHeight: 15, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  spaceStage: {
    width: '100%',
    height: 178,
    borderRadius: RADIUS.xl,
    backgroundColor: '#1E1B4B',
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  pilotPreviewBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    padding: 5,
    borderRadius: RADIUS.md,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  binRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choiceBox: {
    flex: 1,
    minWidth: 74,
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 2,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    gap: 5,
  },
  swatchDot: { width: 22, height: 22, borderRadius: 11 },
  choiceLbl: { fontSize: 12.5, lineHeight: 18, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  bigCountTxt: { fontSize: 22, fontWeight: '800', color: '#0284C7' },
  xyloSpotlight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
  },
  xyloFrame: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    paddingVertical: 6,
    minHeight: 156,
  },
  xyloBar: {
    flex: 1,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 2,
  },
  xyloScrew: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#FFFFFF' },
  xyloLbl: { fontSize: 10, lineHeight: 14, fontWeight: '800', color: '#FFFFFF', textAlign: 'center', width: '100%' },
  peekBox: {
    width: 156,
    height: 126,
    borderRadius: RADIUS.xl,
    backgroundColor: '#FFF7ED',
    borderWidth: 2.5,
    borderColor: '#F97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
