import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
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
import { IconCheck, IconPlay, IconRefresh, IconVolume } from '../../components/Icons';
import {
  KidsAnimalSvg,
  KidsFoodSvg,
  KidsTrophyStarSvg,
} from '../../components/kids/KidsVisuals';
import { playNoteTone, speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

// ============================================================
// KIDS TOY GAME THUMBNAILS (0 emojis)
// ============================================================
export const KidsToyBannerSvg: React.FC<{
  kind: 'monster' | 'paint' | 'rocket' | 'garden' | 'music';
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
          <SvgText x="115" y="70" fontSize="56" fontWeight="bold" fill="none" stroke="#DB2777" strokeWidth="3" strokeDasharray="6 4">A</SvgText>
          <Path d="M180 70 C200 30, 225 75, 255 32" fill="none" stroke="#0EA5E9" strokeWidth="7" strokeLinecap="round" />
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
    default:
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
  }
};

// ============================================================
// 1. HUNGRY MONSTER CAFE (Kids Feed & Count Interactive Toy!)
// ============================================================
const MONSTER_MISSIONS = [
  { foodId: 'apple', singular: 'Apple', plural: 'Apples', count: 3, prompt: 'Feed me 3 crunchy Apples!' },
  { foodId: 'banana', singular: 'Banana', plural: 'Bananas', count: 2, prompt: 'Yum! Give me 2 yellow Bananas!' },
  { foodId: 'cookie', singular: 'Cookie', plural: 'Cookies', count: 4, prompt: 'I want 4 chocolate Cookies!' },
  { foodId: 'strawberry', singular: 'Strawberry', plural: 'Strawberries', count: 3, prompt: 'Please feed me 3 Strawberries!' },
  { foodId: 'carrot', singular: 'Carrot', plural: 'Carrots', count: 2, prompt: 'Give me 2 crunchy Carrots!' },
];
const MONSTER_TRAY = ['apple', 'banana', 'cookie', 'strawberry', 'carrot', 'pizza'];

export const FeedMonsterGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [round, setRound] = useState(0);
  const [eatenCount, setEatenCount] = useState(0);
  const [msg, setMsg] = useState<string>('Tap the food Monster asks for!');
  const bounceAnim = useRef(new Animated.Value(1)).current;

  const mission = MONSTER_MISSIONS[round];
  const full = eatenCount >= mission.count;

  const feedFood = (foodId: string) => {
    if (full) return;

    Animated.sequence([
      Animated.timing(bounceAnim, { toValue: 1.15, duration: 110, useNativeDriver: true }),
      Animated.spring(bounceAnim, { toValue: 1, useNativeDriver: true }),
    ]).start();

    if (foodId === mission.foodId) {
      const next = eatenCount + 1;
      tapHaptic('success');
      speakText(`Yum! ${next} ${next === 1 ? mission.singular : mission.plural}!`);
      setEatenCount(next);
      setMsg(next >= mission.count ? `Yum! Tummy full of ${mission.plural}!` : `Yum! ${next} of ${mission.count}!`);
    } else {
      tapHaptic('light');
      speakText(`No thank you! I want ${mission.plural}!`);
      setMsg(`Oops! Monster wants ${mission.plural} right now!`);
    }
  };

  const nextMission = () => {
    if (round + 1 >= MONSTER_MISSIONS.length) {
      onFinish();
    } else {
      setRound((r) => r + 1);
      setEatenCount(0);
      setMsg('Tap the food Monster asks for!');
    }
  };

  return (
    <View style={[ui.card, { gap: 13, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={ui.kicker}>MONSTER CAFE {round + 1} / {MONSTER_MISSIONS.length}</Text>
        <Pressable
          style={styles.hearBtn}
          onPress={() => {
            tapHaptic('light');
            speakText(mission.prompt, { rate: 0.88, pitch: 1.08 });
          }}
        >
          <IconVolume size={14} color={COLORS.town} />
          <Text style={styles.hearTxt}>Hear</Text>
        </Pressable>
      </View>

      <View style={styles.speechBubble}>
        <Text style={styles.monsterSpeech}>{mission.prompt}</Text>
      </View>

      {/* Animated Friendly Hungry Monster */}
      <Animated.View style={{ transform: [{ scale: bounceAnim }] }}>
        <Svg width={154} height={144} viewBox="0 0 160 150">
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
          {/* Tummy Meter Pill */}
          <Rect x="44" y="118" width="72" height="16" rx="8" fill="#F3E8FF" />
          <SvgText x="80" y="130" fontSize="10" fontWeight="bold" fill="#581C87" textAnchor="middle">
            Fed: {eatenCount} / {mission.count}
          </SvgText>
        </Svg>
      </Animated.View>

      <Text style={styles.statusTxt}>{msg}</Text>

      {/* Food Table */}
      <View style={styles.foodGrid}>
        {MONSTER_TRAY.map((fId) => (
          <Pressable
            key={fId}
            onPress={() => feedFood(fId)}
            style={[
              styles.foodPlate,
              fId === mission.foodId && full && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
            ]}
          >
            <KidsFoodSvg foodId={fId} size={50} />
            <Text style={styles.foodName}>{fId.charAt(0).toUpperCase() + fId.slice(1)}</Text>
          </Pressable>
        ))}
      </View>

      {full ? (
        <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={nextMission}>
          <IconCheck size={16} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>
            {round + 1 >= MONSTER_MISSIONS.length ? 'Finish & Earn Star!' : 'Next Hungry Order'}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

// ============================================================
// 2. RAINBOW FINGER PAINT TRACER (Real Interactive Touch Canvas!)
// ============================================================
const TRACE_TARGETS = [
  { char: 'A', cue: 'A is for Apple', x: 130, y: 185 },
  { char: 'B', cue: 'B is for Bear', x: 130, y: 185 },
  { char: 'C', cue: 'C is for Cat', x: 130, y: 185 },
  { char: 'S', cue: 'S is for Sun', x: 130, y: 185 },
  { char: 'M', cue: 'M is for Moon', x: 130, y: 185 },
  { char: '1', cue: 'Number One', x: 130, y: 185 },
  { char: '2', cue: 'Number Two', x: 130, y: 185 },
  { char: '3', cue: 'Number Three', x: 130, y: 185 },
];
const BRUSH_COLORS = ['#E11D48', '#0284C7', '#16A34A', '#F59E0B', '#7C3AED'];

export const PaintTraceGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [brushColor, setBrushColor] = useState(BRUSH_COLORS[0]);
  const [strokes, setStrokes] = useState<Array<{ d: string; color: string }>>([]);
  const activeStrokeIdx = useRef<number>(-1);
  const colorRef = useRef(brushColor);
  colorRef.current = brushColor;

  const target = TRACE_TARGETS[idx];

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: (evt) => {
          const { locationX, locationY } = evt.nativeEvent;
          const startD = `M ${Math.round(locationX)} ${Math.round(locationY)}`;
          setStrokes((prev) => {
            activeStrokeIdx.current = prev.length;
            return [...prev, { d: startD, color: colorRef.current }];
          });
          tapHaptic('light');
        },
        onPanResponderMove: (evt) => {
          const { locationX, locationY } = evt.nativeEvent;
          const sIdx = activeStrokeIdx.current;
          if (sIdx < 0) return;
          setStrokes((prev) =>
            prev.map((st, i) =>
              i === sIdx ? { ...st, d: `${st.d} L ${Math.round(locationX)} ${Math.round(locationY)}` } : st,
            ),
          );
        },
      }),
    [],
  );

  const nextChar = () => {
    tapHaptic('success');
    if (idx + 1 >= TRACE_TARGETS.length) {
      onFinish();
    } else {
      const nextItem = TRACE_TARGETS[idx + 1];
      speakText(nextItem.cue, { rate: 0.88, pitch: 1.08 });
      setIdx((i) => i + 1);
      setStrokes([]);
    }
  };

  return (
    <View style={[ui.card, { gap: 12, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={ui.kicker}>FINGER PAINT {idx + 1} / {TRACE_TARGETS.length}</Text>
        <Pressable
          style={styles.hearBtn}
          onPress={() => speakText(`Trace ${target.char}. ${target.cue}`, { rate: 0.88, pitch: 1.08 })}
        >
          <IconVolume size={14} color={COLORS.town} />
          <Text style={styles.hearTxt}>Hear</Text>
        </Pressable>
      </View>

      <Text style={styles.helperTxt}>Trace "{target.char}" with your finger using rainbow paint!</Text>

      {/* Brush Palette */}
      <View style={styles.paletteRow}>
        {BRUSH_COLORS.map((c) => (
          <Pressable
            key={c}
            onPress={() => {
              tapHaptic('light');
              setBrushColor(c);
            }}
            style={[
              styles.paintPot,
              { backgroundColor: c },
              brushColor === c && styles.paintPotActive,
            ]}
          />
        ))}
      </View>

      {/* Touch Drawing Canvas */}
      <View style={styles.paintCanvasWrap} {...panResponder.panHandlers}>
        <Svg width={260} height={220} viewBox="0 0 260 220">
          <Rect width="260" height="220" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <SvgText
            x={target.x}
            y={target.y}
            fontSize="165"
            fontWeight="bold"
            fill="#F1F5F9"
            stroke="#94A3B8"
            strokeWidth="2.5"
            strokeDasharray="8 6"
            textAnchor="middle"
          >
            {target.char}
          </SvgText>
          {strokes.map((st, sIdx) => (
            <Path
              key={sIdx}
              d={st.d}
              fill="none"
              stroke={st.color}
              strokeWidth={12}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </Svg>
      </View>

      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Pressable style={[ui.btnSecondary, { flex: 0.42 }]} onPress={() => setStrokes([])}>
          <IconRefresh size={14} color={COLORS.ink} />
          <Text style={ui.btnSecondaryText}>Clear</Text>
        </Pressable>
        <Pressable
          style={[ui.btnPrimary, { flex: 0.58, opacity: strokes.length > 0 ? 1 : 0.5 }]}
          disabled={strokes.length === 0}
          onPress={nextChar}
        >
          <IconCheck size={15} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>
            {idx + 1 >= TRACE_TARGETS.length ? 'Finish & Earn Star!' : 'Great! Next Letter'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

// ============================================================
// 3. BUILD & BLAST OFF SPACE ROCKET (Assembly + Launch Animation!)
// ============================================================
const CONE_COLORS = [
  { id: 'red', label: 'Red Cone', fill: '#EF4444' },
  { id: 'yellow', label: 'Gold Cone', fill: '#FACC15' },
  { id: 'blue', label: 'Blue Cone', fill: '#0EA5E9' },
];

export const RocketLaunchGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState<'cone' | 'pilot' | 'fuel' | 'launched'>('cone');
  const [coneColor, setConeColor] = useState<string>('#CBD5E1');
  const [pilotId, setPilotId] = useState<string | null>(null);
  const [fuelTicks, setFuelTicks] = useState<number>(0);
  const launchAnim = useRef(new Animated.Value(0)).current;

  const pickCone = (c: { label: string; fill: string }) => {
    tapHaptic('success');
    speakText(`${c.label} attached!`);
    setConeColor(c.fill);
    setStage('pilot');
  };

  const pickPilot = (id: string, name: string) => {
    tapHaptic('success');
    speakText(`Captain ${name} is inside!`);
    setPilotId(id);
    setStage('fuel');
  };

  const addFuel = (num: number) => {
    if (num !== fuelTicks + 1) {
      tapHaptic('light');
      speakText(`Tap number ${fuelTicks + 1} next!`);
      return;
    }
    tapHaptic('success');
    speakText(String(num));
    setFuelTicks(num);
  };

  const blastOff = () => {
    tapHaptic('success');
    speakText('Three, two, one, blast off!', { rate: 0.94, pitch: 1.1 });
    setStage('launched');
    Animated.timing(launchAnim, {
      toValue: -165,
      duration: 1400,
      easing: Easing.in(Easing.quad),
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={[ui.card, { gap: 13, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={ui.kicker}>BUILD & LAUNCH ROCKET</Text>
        <View style={ui.badge}>
          <Text style={ui.badgeText}>Fuel: {fuelTicks}/3</Text>
        </View>
      </View>

      {/* Cosmic Launchpad */}
      <View style={styles.spaceStage}>
        <Animated.View style={{ transform: [{ translateY: launchAnim }] }}>
          <Svg width={160} height={175} viewBox="0 0 160 175">
            {/* Stars */}
            <Circle cx="24" cy="24" r="2.5" fill="#FDE047" />
            <Circle cx="136" cy="36" r="3" fill="#FFFFFF" />
            <Circle cx="18" cy="110" r="2" fill="#FFFFFF" />

            {/* Fins */}
            <Polygon points="56,112 36,138 62,134" fill="#0284C7" />
            <Polygon points="104,112 124,138 98,134" fill="#0284C7" />

            {/* Rocket Body */}
            <Rect x="56" y="64" width="48" height="72" rx="8" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />

            {/* Cone */}
            <Polygon points="56,64 104,64 80,22" fill={coneColor} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />

            {/* Cabin Window */}
            <Circle cx="80" cy="94" r="16" fill={pilotId ? '#BAE6FD' : '#E2E8F0'} stroke="#0369A1" strokeWidth="2.5" />
            {pilotId ? (
              <SvgText x="80" y="98" fontSize="11" fontWeight="bold" fill="#0F172A" textAnchor="middle">
                {pilotId.slice(0, 3).toUpperCase()}
              </SvgText>
            ) : null}

            {/* Flames */}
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
          <Text style={styles.statusTxt}>Step 1: Pick a color for the Rocket Top!</Text>
          <View style={styles.binRow}>
            {CONE_COLORS.map((c) => (
              <Pressable
                key={c.id}
                onPress={() => pickCone(c)}
                style={[styles.choiceBox, { borderColor: c.fill, backgroundColor: '#FFFFFF' }]}
              >
                <View style={[styles.swatchDot, { backgroundColor: c.fill }]} />
                <Text style={styles.choiceLbl}>{c.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      {stage === 'pilot' ? (
        <View style={{ width: '100%', gap: 8 }}>
          <Text style={styles.statusTxt}>Step 2: Pick an Animal Astronaut!</Text>
          <View style={styles.binRow}>
            {[
              { id: 'monkey', label: 'Monkey' },
              { id: 'puppy', label: 'Puppy' },
              { id: 'rabbit', label: 'Rabbit' },
            ].map((p) => (
              <Pressable key={p.id} onPress={() => pickPilot(p.id, p.label)} style={styles.choiceBox}>
                <KidsAnimalSvg animalId={p.id} size={42} />
                <Text style={styles.choiceLbl}>{p.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      {stage === 'fuel' ? (
        <View style={{ width: '100%', gap: 8 }}>
          <Text style={styles.statusTxt}>Step 3: Count 1, 2, 3 to fill rocket fuel!</Text>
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
                <Text style={styles.choiceLbl}>{n === 1 ? 'One' : n === 2 ? 'Two' : 'Three'}</Text>
              </Pressable>
            ))}
          </View>
          {fuelTicks === 3 ? (
            <Pressable style={ui.btnPrimary} onPress={blastOff}>
              <IconPlay size={15} color="#FFFFFF" />
              <Text style={ui.btnPrimaryText}>BLAST OFF!</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {stage === 'launched' ? (
        <View style={{ width: '100%', gap: 8, alignItems: 'center' }}>
          <KidsTrophyStarSvg size={54} />
          <Text style={styles.statusTxt}>Zoom! Your rocket reached space!</Text>
          <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Collect Star Reward!</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
};

// ============================================================
// 4. MAGIC FLOWER GARDEN (Water Pots Step by Step to Bloom!)
// ============================================================
const GARDEN_CHALLENGES = [
  { clue: 'Water with Sunny Yellow!', word: 'Yellow', hex: '#FACC15' },
  { clue: 'Water with Sky Blue!', word: 'Blue', hex: '#38BDF8' },
  { clue: 'Water with Fresh Green!', word: 'Green', hex: '#22C55E' },
  { clue: 'Water with Pink Flower!', word: 'Pink', hex: '#EC4899' },
];

export const MagicGardenGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [growths, setGrowths] = useState<[number, number, number, number]>([0, 0, 0, 0]);
  const [targetPot, setTargetPot] = useState(0);

  const cur = GARDEN_CHALLENGES[targetPot];
  const allBloomed = growths.every((g) => g >= 2);

  const tapColorCan = (potIdx: number, word: string) => {
    if (allBloomed) return;
    if (potIdx === targetPot) {
      tapHaptic('success');
      speakText(`Splash! Growing pot ${potIdx + 1} with ${word}!`);
      setGrowths((prev) => {
        const next: [number, number, number, number] = [...prev] as [number, number, number, number];
        next[potIdx] = Math.min(2, next[potIdx] + 1);
        return next;
      });
      setTargetPot((p) => (p + 1) % 4);
    } else {
      tapHaptic('light');
      speakText(`Try finding ${cur.word}!`);
    }
  };

  return (
    <View style={[ui.card, { gap: 13, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={ui.kicker}>MAGIC GARDEN GROW</Text>
        <View style={ui.badge}>
          <Text style={ui.badgeText}>Blooms: {growths.filter((g) => g >= 2).length} / 4</Text>
        </View>
      </View>

      <View style={styles.speechBubble}>
        <Text style={styles.monsterSpeech}>{allBloomed ? 'Every magic flower bloomed!' : cur.clue}</Text>
      </View>

      <Svg width="100%" height={154} viewBox="0 0 320 154">
        <Rect width="320" height="154" rx="14" fill="#E0F2FE" />
        <Rect y="114" width="320" height="40" fill="#86EFAC" />
        {GARDEN_CHALLENGES.map((pot, idx) => {
          const cx = 46 + idx * 76;
          const level = growths[idx];
          return (
            <G key={pot.word}>
              <Polygon points={`${cx - 18},102 ${cx + 18},102 ${cx + 14},134 ${cx - 14},134`} fill="#D97706" stroke="#78350F" strokeWidth="2" />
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
              style={[styles.choiceBox, { backgroundColor: '#FFFFFF', borderColor: c.hex }]}
            >
              <View style={[styles.swatchDot, { backgroundColor: c.hex }]} />
              <Text style={styles.choiceLbl}>{c.word}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={onFinish}>
          <IconCheck size={16} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>Garden Complete! Earn Star</Text>
        </Pressable>
      )}
    </View>
  );
};

// ============================================================
// 5. RAINBOW MUSICAL XYLOPHONE (Notes + Spoken Words + Song Quest)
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
  const [stepIdx, setStepIdx] = useState(0);
  const [lastPlayed, setLastPlayed] = useState<string>('Tap any bar to play music!');
  const songDone = stepIdx >= MELODY_TARGET.length;
  const glowingIdx = songDone ? -1 : MELODY_TARGET[stepIdx];

  const hitBar = (idx: number) => {
    const key = XYLOPHONE_KEYS[idx];
    playNoteTone(key.freq);
    tapHaptic(idx === glowingIdx ? 'success' : 'light');
    speakText(`${key.label}! ${key.word}!`, { rate: 0.94, pitch: 1.08 });
    setLastPlayed(`${key.label} · ${key.word}`);
    if (!songDone && idx === glowingIdx) {
      setStepIdx((s) => s + 1);
    }
  };

  return (
    <View style={[ui.card, { gap: 13 }]}>
      <View style={styles.rowBetween}>
        <Text style={ui.kicker}>RAINBOW XYLOPHONE</Text>
        <View style={ui.badge}>
          <Text style={ui.badgeText}>Notes: {Math.min(stepIdx, MELODY_TARGET.length)} / {MELODY_TARGET.length}</Text>
        </View>
      </View>

      <Text style={styles.helperTxt}>
        {songDone
          ? 'Awesome melody! Keep playing freely or finish below!'
          : `Tap the glowing "${XYLOPHONE_KEYS[glowingIdx].label}" bar to play the song!`}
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
                  height: 150 - idx * 10,
                  borderWidth: isGlow ? 4 : 2,
                  borderColor: isGlow ? '#171714' : 'rgba(255,255,255,0.6)',
                },
              ]}
            >
              <CircleDot active={isGlow} />
              <Text style={styles.xyloLbl}>{k.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.statusTxt}>{lastPlayed}</Text>

      {songDone ? (
        <Pressable style={ui.btnPrimary} onPress={onFinish}>
          <IconCheck size={16} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>Song Complete! Collect Star</Text>
        </Pressable>
      ) : null}
    </View>
  );
};

const CircleDot: React.FC<{ active: boolean }> = ({ active }) => (
  <View
    style={[
      styles.xyloScrew,
      active && { backgroundColor: '#FACC15', transform: [{ scale: 1.3 }] },
    ]}
  />
);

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
    padding: 12,
    borderRadius: RADIUS.lg,
    backgroundColor: '#FEF9C3',
    borderWidth: 1.5,
    borderColor: '#EAB308',
    alignItems: 'center',
  },
  monsterSpeech: { fontSize: 15.5, fontWeight: '800', color: '#78350F', textAlign: 'center' },
  statusTxt: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  foodGrid: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between' },
  foodPlate: {
    width: '31.5%',
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    gap: 4,
  },
  foodName: { fontSize: 12, fontWeight: '800', color: COLORS.ink },
  helperTxt: { fontSize: 13.5, color: COLORS.inkSecondary, textAlign: 'center' },
  paletteRow: { flexDirection: 'row', gap: 12, justifyContent: 'center' },
  paintPot: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: '#FFFFFF' },
  paintPotActive: { borderWidth: 3.5, borderColor: '#171714', transform: [{ scale: 1.15 }] },
  paintCanvasWrap: { borderRadius: 18, overflow: 'hidden' },
  spaceStage: {
    width: '100%',
    height: 185,
    borderRadius: RADIUS.xl,
    backgroundColor: '#1E1B4B',
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  pilotPreviewBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 6,
    borderRadius: RADIUS.md,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  binRow: { flexDirection: 'row', gap: 8 },
  choiceBox: {
    flex: 1,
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
  choiceLbl: { fontSize: 12, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  bigCountTxt: { fontSize: 22, fontWeight: '800', color: '#0284C7' },
  xyloFrame: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    paddingVertical: 8,
    minHeight: 162,
  },
  xyloBar: {
    flex: 1,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  xyloScrew: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#FFFFFF' },
  xyloLbl: { fontSize: 10, fontWeight: '800', color: '#FFFFFF' },
});
