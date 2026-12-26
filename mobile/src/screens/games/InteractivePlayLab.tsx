import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { IconCheck, IconPlay, IconVolume } from '../../components/Icons';
import { VocabWordSvg } from '../../components/vocabs/VocabWordSvg';
import { playGentleBoop, playNoteTone, playSuccessChime, speakText, tapHaptic } from '../../core/adapters';
import { ALL_VOCAB_WORDS } from '../../data/vocabs/allWords';
import type { ModularVocabEntry } from '../../data/vocabs/types';
import { useI18n } from '../../i18n/I18nContext';
import {
  formatPlayLabWordHint,
  useKidsPlayLabLocale,
  type PlayLabSceneId,
  type PlayLabTargetId,
} from '../../i18n/curriculum/kids.playlab';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const VOCAB_BY_LOWER = new Map<string, ModularVocabEntry>();
for (const entry of ALL_VOCAB_WORDS) {
  VOCAB_BY_LOWER.set(entry.word.toLowerCase(), entry);
}
const BALLOON_POOL = ALL_VOCAB_WORDS.filter((w) => w.word.length <= 10);

function pickVocab(word: string): ModularVocabEntry {
  return VOCAB_BY_LOWER.get(word.toLowerCase()) || ALL_VOCAB_WORDS[0];
}

// ============================================================
// INTERACTIVE PLAY LAB THUMBNAILS (0 emojis)
// ============================================================
export const PlayLabBannerSvg: React.FC<{
  kind: 'balloon' | 'connect' | 'hunt' | 'sort' | 'clock';
  height?: number;
}> = ({ kind, height = 82 }) => {
  switch (kind) {
    case 'balloon':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#E0F2FE" />
          <Circle cx="74" cy="40" r="22" fill="#EF4444" />
          <Path d="M74 62 Q70 76 76 90" fill="none" stroke="#991B1B" strokeWidth="2.5" strokeLinecap="round" />
          <Circle cx="160" cy="34" r="24" fill="#FACC15" />
          <Path d="M160 58 Q155 74 162 90" fill="none" stroke="#A16207" strokeWidth="2.5" strokeLinecap="round" />
          <Circle cx="246" cy="42" r="22" fill="#10B981" />
          <Path d="M246 64 Q242 78 248 90" fill="none" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'connect':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#F2EDFD" />
          <Circle cx="66" cy="30" r="11" fill="#6D28D9" />
          <Circle cx="66" cy="70" r="11" fill="#0F766E" />
          <Circle cx="254" cy="70" r="11" fill="#6D28D9" />
          <Circle cx="254" cy="30" r="11" fill="#0F766E" />
          <Path d="M77 30 C160 30, 160 70, 243 70" fill="none" stroke="#6D28D9" strokeWidth="4" strokeLinecap="round" />
          <Path d="M77 70 C160 70, 160 30, 243 30" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'hunt':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#DCFCE7" />
          <Rect y="68" width="320" height="32" fill="#16A34A" />
          <Circle cx="62" cy="30" r="14" fill="#FACC15" />
          <Circle cx="206" cy="48" r="24" fill="none" stroke="#DC2626" strokeWidth="3.5" />
          <Line x1="223" y1="65" x2="248" y2="86" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
        </Svg>
      );
    case 'sort':
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#FFEDD5" />
          <Rect x="28" y="48" width="76" height="38" rx="6" fill="#EA580C" />
          <Rect x="122" y="48" width="76" height="38" rx="6" fill="#16A34A" />
          <Rect x="216" y="48" width="76" height="38" rx="6" fill="#0284C7" />
          <Circle cx="160" cy="24" r="14" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2.5" />
        </Svg>
      );
    case 'clock':
    default:
      return (
        <Svg width="100%" height={height} viewBox="0 0 320 100">
          <Rect width="320" height="100" rx="12" fill="#E8F3FA" />
          <Circle cx="160" cy="50" r="34" fill="#FFFFFF" stroke="#0369A1" strokeWidth="3" />
          <Line x1="160" y1="50" x2="160" y2="28" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="160" y1="50" x2="178" y2="50" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
          <Circle cx="160" cy="50" r="3.5" fill="#0369A1" />
        </Svg>
      );
  }
};

// ============================================================
// 1. ANIMATED BALLOON SOUND POP (Floating Interactive Balloons)
// ============================================================
const BALLOON_PALETTE = [
  { fill: '#EF4444', stroke: '#991B1B' },
  { fill: '#0284C7', stroke: '#0C4A6E' },
  { fill: '#16A34A', stroke: '#14532D' },
  { fill: '#D97706', stroke: '#78350F' },
  { fill: '#7C3AED', stroke: '#4C1D95' },
  { fill: '#DB2777', stroke: '#831843' },
];

export const InteractiveBalloonPop: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLabLocale();
  const { sourceLang, showNativeHints, showTranslit } = useI18n();
  const [round, setRound] = useState(0);
  const [poppedWrong, setPoppedWrong] = useState<string[]>([]);
  const [poppedCorrect, setPoppedCorrect] = useState(false);
  const [score, setScore] = useState(0);

  const TOTAL_ROUNDS = 6;
  const balloons = useMemo(() => {
    const base = (round * 43 + 9) % BALLOON_POOL.length;
    const picks: ModularVocabEntry[] = [];
    for (let i = 0; i < 4; i += 1) {
      picks.push(BALLOON_POOL[(base + i * 29) % BALLOON_POOL.length]);
    }
    return picks;
  }, [round]);

  const target = balloons[(round * 3 + 1) % balloons.length];

  const tapBalloon = (item: ModularVocabEntry) => {
    if (poppedCorrect || poppedWrong.includes(item.id)) return;
    if (item.id === target.id) {
      tapHaptic('success');
      playSuccessChime();
      speakText(`${item.word}!`);
      setPoppedCorrect(true);
      setScore((s) => s + 1);
    } else {
      tapHaptic('light');
      playGentleBoop();
      setPoppedWrong((prev) => [...prev, item.id]);
    }
  };

  const nextRound = () => {
    if (round + 1 >= TOTAL_ROUNDS) {
      onFinish();
    } else {
      setRound((r) => r + 1);
      setPoppedWrong([]);
      setPoppedCorrect(false);
    }
  };

  const targetHint = formatPlayLabWordHint(target.id, sourceLang, showNativeHints, showTranslit);

  return (
    <View style={[ui.card, { gap: 14 }]}>
      <View style={styles.rowBetween}>
        <Text style={ui.kicker}>{loc.balloon.kickerFmt(round + 1, TOTAL_ROUNDS)}</Text>
        <View style={ui.badge}>
          <Text style={ui.badgeText}>{loc.balloon.scoreFmt(score)}</Text>
        </View>
      </View>

      <View style={styles.promptBanner}>
        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
          <Text style={styles.promptSub}>{loc.balloon.tapPrompt}</Text>
          <Text style={styles.promptWord}>{target.word}</Text>
          {targetHint ? <Text style={styles.nativePromptSub}>{targetHint}</Text> : null}
        </View>
        <Pressable
          style={styles.hearBtn}
          onPress={() => {
            tapHaptic('light');
            speakText(`Pop ${target.word}`);
          }}
        >
          <IconVolume size={16} color={COLORS.town} />
          <Text style={styles.hearTxt}>{loc.balloon.hearBtn}</Text>
        </Pressable>
      </View>

      <View style={styles.skyStage}>
        {balloons.map((b, idx) => {
          const pal = BALLOON_PALETTE[idx % BALLOON_PALETTE.length];
          const isGone = poppedWrong.includes(b.id);
          const isHit = poppedCorrect && b.id === target.id;
          const bHint = formatPlayLabWordHint(b.id, sourceLang, showNativeHints, showTranslit, true);

          return (
            <View
              key={b.id}
              style={[
                styles.balloonWrap,
                { opacity: isGone ? 0.2 : 1 },
              ]}
            >
              <Pressable
                onPress={() => tapBalloon(b)}
                style={[
                  styles.balloonOrb,
                  {
                    backgroundColor: isHit ? '#4ADE80' : '#FFFFFF',
                    borderColor: isHit ? '#15803D' : pal.stroke,
                  },
                ]}
              >
                {isHit ? (
                  <IconCheck size={34} color="#14532D" strokeWidth={3} />
                ) : (
                  <VocabWordSvg svgKey={b.svg} size={56} />
                )}
              </Pressable>
              <View style={[styles.balloonString, { backgroundColor: pal.fill }]} />
              <Text style={styles.balloonLabel} numberOfLines={2}>
                {b.word}
              </Text>
              {bHint ? (
                <Text style={styles.balloonNative} numberOfLines={2}>
                  {bHint}
                </Text>
              ) : null}
            </View>
          );
        })}
      </View>

      {poppedCorrect ? (
        <Pressable style={ui.btnPrimary} onPress={nextRound}>
          <Text style={ui.btnPrimaryText}>
            {round + 1 >= TOTAL_ROUNDS ? loc.balloon.finishBtn : loc.balloon.nextBtn}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

// ============================================================
// 2. SVG LINE CONNECT MATCH (Tap Picture -> Tap Word -> Snap Curve)
// ============================================================
const CONNECT_ROUNDS = [
  ['Apple', 'Pizza', 'Cake', 'Bread', 'Cheese'],
  ['Dog', 'Whale', 'Lion', 'Eagle', 'Frog'],
  ['Book', 'Chair', 'Lamp', 'Key', 'Phone'],
  ['Train', 'Bus', 'Bridge', 'Teacher', 'Rocket'],
];
const LINE_COLORS = ['#0F766E', '#6D28D9', '#C2410C', '#0284C7', '#16A34A'];

export const InteractiveLineConnect: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLabLocale();
  const { sourceLang, showNativeHints, showTranslit } = useI18n();
  const [round, setRound] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [connections, setConnections] = useState<Array<{ leftIdx: number; rightIdx: number }>>([]);
  const [wrongFlash, setWrongFlash] = useState(false);

  const leftItems = useMemo(
    () => CONNECT_ROUNDS[round % CONNECT_ROUNDS.length].map((w) => pickVocab(w)),
    [round],
  );

  const rightItems = useMemo(() => {
    const arr = leftItems.map((item, origIdx) => ({ item, origIdx }));
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = (round * 3 + i * 2 + 1) % (i + 1);
      const t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    if (arr.every((x, i) => x.origIdx === i) && arr.length >= 2) {
      const t = arr[0];
      arr[0] = arr[1];
      arr[1] = t;
    }
    return arr;
  }, [leftItems, round]);

  const ROW_CENTERS = [24, 82, 140, 198, 256];

  const tapRight = (rIdx: number) => {
    if (selectedLeft === null) return;
    if (connections.some((c) => c.rightIdx === rIdx)) return;

    const leftWord = leftItems[selectedLeft].word;
    const rightWord = rightItems[rIdx].item.word;

    if (leftWord === rightWord) {
      tapHaptic('success');
      playNoteTone(523.25);
      speakText(rightWord);
      setConnections((prev) => [...prev, { leftIdx: selectedLeft, rightIdx: rIdx }]);
      setSelectedLeft(null);
      setWrongFlash(false);
    } else {
      tapHaptic('light');
      playGentleBoop();
      setWrongFlash(true);
      setSelectedLeft(null);
    }
  };

  const allDone = connections.length === 5;

  const nextRound = () => {
    if (round + 1 >= CONNECT_ROUNDS.length) {
      onFinish();
    } else {
      setRound((r) => r + 1);
      setSelectedLeft(null);
      setConnections([]);
      setWrongFlash(false);
    }
  };

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <View style={styles.rowBetween}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.connect.kickerFmt(round + 1, CONNECT_ROUNDS.length)}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>{loc.connect.linkedFmt(connections.length, 5)}</Text>
        </View>
      </View>

      <Text style={styles.helperTxt}>
        {loc.connect.helperTxt}
      </Text>

      <View style={styles.connectBoard}>
        {/* Left Pictures */}
        <View style={styles.connectCol}>
          {leftItems.map((item, lIdx) => {
            const linked = connections.some((c) => c.leftIdx === lIdx);
            const active = selectedLeft === lIdx;
            return (
              <Pressable
                key={item.id}
                onPress={() => {
                  if (linked) return;
                  tapHaptic('light');
                  setWrongFlash(false);
                  setSelectedLeft(lIdx);
                }}
                style={[
                  styles.connectNodeLeft,
                  active && styles.connectNodeSelected,
                  linked && styles.connectNodeLinked,
                ]}
              >
                <VocabWordSvg svgKey={item.svg} size={36} />
              </Pressable>
            );
          })}
        </View>

        {/* Center Live Bezier Line SVG Canvas */}
        <View style={styles.connectCanvasWrap}>
          <Svg width="100%" height={280} viewBox="0 0 100 280" preserveAspectRatio="none">
            {connections.map((conn, idx) => {
              const y1 = ROW_CENTERS[conn.leftIdx];
              const y2 = ROW_CENTERS[conn.rightIdx];
              const color = LINE_COLORS[idx % LINE_COLORS.length];
              return (
                <G key={`${conn.leftIdx}-${conn.rightIdx}`}>
                  <Path
                    d={`M 0 ${y1} C 50 ${y1}, 50 ${y2}, 100 ${y2}`}
                    fill="none"
                    stroke={color}
                    strokeWidth={4.5}
                    strokeLinecap="round"
                  />
                  <Circle cx={4} cy={y1} r={4} fill={color} />
                  <Circle cx={96} cy={y2} r={4} fill={color} />
                </G>
              );
            })}
          </Svg>
        </View>

        {/* Right Words */}
        <View style={styles.connectCol}>
          {rightItems.map((entry, rIdx) => {
            const linked = connections.some((c) => c.rightIdx === rIdx);
            const wordHint = formatPlayLabWordHint(entry.item.id, sourceLang, showNativeHints, showTranslit, true);
            return (
              <Pressable
                key={entry.item.id}
                onPress={() => tapRight(rIdx)}
                style={[
                  styles.connectNodeRight,
                  linked && styles.connectNodeLinked,
                  wrongFlash && selectedLeft === null && !linked && { borderColor: COLORS.abilitiesBorder },
                ]}
              >
                <View style={{ alignItems: 'center', justifyContent: 'center', width: '100%' }}>
                  <Text style={styles.connectWordTxt} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.78}>
                    {entry.item.word}
                  </Text>
                  {wordHint ? (
                    <Text style={styles.connectNativeTxt} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.72}>
                      {wordHint}
                    </Text>
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>

      {wrongFlash ? (
        <View style={ui.feedbackWarn}>
          <Text style={ui.feedbackTextWarn}>{loc.connect.wrongMsg}</Text>
        </View>
      ) : null}

      {allDone ? (
        <Pressable style={ui.btnPrimary} onPress={nextRound}>
          <Text style={ui.btnPrimaryText}>
            {round + 1 >= CONNECT_ROUNDS.length ? loc.connect.finishBtn : loc.connect.nextBtn}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

// ============================================================
// 3. INTERACTIVE PICTURE SCENE HUNT (Find Hidden Items in Scene!)
// ============================================================
interface HuntSceneSpec {
  id: 'park' | 'kitchen' | 'harbor';
  title: string;
  targets: Array<{ id: string; label: string }>;
}

const HUNT_SCENES: HuntSceneSpec[] = [
  {
    id: 'park',
    title: 'Sunny Park Scene',
    targets: [
      { id: 'sun', label: 'Sun' },
      { id: 'kite', label: 'Kite' },
      { id: 'tree', label: 'Tree' },
      { id: 'dog', label: 'Dog' },
      { id: 'bench', label: 'Bench' },
      { id: 'flower', label: 'Flower' },
    ],
  },
  {
    id: 'kitchen',
    title: 'Cozy Kitchen Room',
    targets: [
      { id: 'clock', label: 'Clock' },
      { id: 'fridge', label: 'Fridge' },
      { id: 'kettle', label: 'Kettle' },
      { id: 'apple', label: 'Apple' },
      { id: 'window', label: 'Window' },
      { id: 'cup', label: 'Cup' },
    ],
  },
  {
    id: 'harbor',
    title: 'Town & Blue Harbor',
    targets: [
      { id: 'airplane', label: 'Airplane' },
      { id: 'bus', label: 'Bus' },
      { id: 'boat', label: 'Sailboat' },
      { id: 'whale', label: 'Whale' },
      { id: 'bridge', label: 'Bridge' },
      { id: 'lighthouse', label: 'Tower' },
    ],
  },
];

export const InteractivePictureHunt: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLabLocale();
  const { sourceLang, showNativeHints } = useI18n();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [wrongPick, setWrongPick] = useState<{
    spokenId: string;
    spokenName: string;
    targetId: string;
    targetLabel: string;
  } | null>(null);

  const scene = HUNT_SCENES[sceneIdx];
  const remaining = scene.targets.filter((t) => !foundIds.includes(t.id));
  const currentTarget = remaining[0] ?? null;

  const getHuntNative = (id: string): string | null => {
    if (sourceLang === 'en' || !showNativeHints) return null;
    return loc.hunt.targets[id as PlayLabTargetId] ?? null;
  };

  const formatHuntTerm = (id: string, englishLabel: string): string => {
    const nat = getHuntNative(id);
    return nat ? `${englishLabel} (${nat})` : englishLabel;
  };

  const handleTapItem = (id: string, spokenName: string) => {
    if (!currentTarget || foundIds.includes(id)) return;
    if (id === currentTarget.id) {
      tapHaptic('success');
      playSuccessChime();
      speakText(`Found the ${spokenName}!`);
      setWrongPick(null);
      setFoundIds((prev) => [...prev, id]);
    } else {
      tapHaptic('light');
      playGentleBoop();
      setWrongPick({
        spokenId: id,
        spokenName,
        targetId: currentTarget.id,
        targetLabel: currentTarget.label,
      });
    }
  };

  const nextScene = () => {
    if (sceneIdx + 1 >= HUNT_SCENES.length) {
      onFinish();
    } else {
      setSceneIdx((i) => i + 1);
      setFoundIds([]);
      setWrongPick(null);
    }
  };

  const isHit = (id: string) => foundIds.includes(id);

  const sceneTitle = loc.hunt.scenes[scene.id as PlayLabSceneId] ?? scene.title;
  const targetNative = currentTarget ? getHuntNative(currentTarget.id) : null;

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <View style={styles.rowBetween}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{sceneTitle.toUpperCase()}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>{loc.hunt.foundFmt(foundIds.length, scene.targets.length)}</Text>
        </View>
      </View>

      {currentTarget ? (
        <View style={styles.promptBanner}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.promptSub}>{loc.hunt.tapObjectPrompt}</Text>
            <Text style={styles.promptWord}>{currentTarget.label}</Text>
            {targetNative ? <Text style={styles.nativePromptSub}>{targetNative}</Text> : null}
          </View>
          <Pressable
            style={styles.hearBtn}
            onPress={() => speakText(`Find the ${currentTarget.label}`)}
          >
            <IconVolume size={15} color={COLORS.town} />
            <Text style={styles.hearTxt}>{loc.hunt.hearBtn}</Text>
          </Pressable>
        </View>
      ) : (
        <View style={ui.feedbackOk}>
          <IconCheck size={16} color={COLORS.foundations} />
          <Text style={ui.feedbackTextOk}>{loc.hunt.sceneCleared}</Text>
        </View>
      )}

      {/* Full Interactive Scene Canvas */}
      <View style={styles.huntCanvasWrap}>
        {scene.id === 'park' ? (
          <Svg width="100%" height={224} viewBox="0 0 340 224">
            <Rect width="340" height="224" rx="12" fill="#E0F2FE" />
            <Rect y="150" width="340" height="74" fill="#86EFAC" />

            {/* Sun */}
            <G onPress={() => handleTapItem('sun', 'Sun')}>
              <Circle cx="52" cy="46" r="24" fill="#FACC15" stroke={isHit('sun') ? '#15803D' : '#CA8A04'} strokeWidth={isHit('sun') ? 4 : 2} />
            </G>

            {/* Kite */}
            <G onPress={() => handleTapItem('kite', 'Kite')}>
              <Polygon points="244,24 274,50 244,78 214,50" fill="#E11D48" stroke={isHit('kite') ? '#15803D' : '#881337'} strokeWidth={isHit('kite') ? 4 : 2} />
              <Path d="M244 78 Q256 96 238 112" fill="none" stroke="#881337" strokeWidth="2.2" strokeLinecap="round" />
            </G>

            {/* Tree */}
            <G onPress={() => handleTapItem('tree', 'Tree')}>
              <Rect x="132" y="106" width="16" height="52" fill="#78350F" />
              <Circle cx="140" cy="78" r="34" fill="#16A34A" stroke={isHit('tree') ? '#FACC15' : '#14532D'} strokeWidth={isHit('tree') ? 4 : 2} />
            </G>

            {/* Bench */}
            <G onPress={() => handleTapItem('bench', 'Bench')}>
              <Rect x="218" y="142" width="84" height="16" rx="3" fill="#B45309" stroke={isHit('bench') ? '#15803D' : '#451A03'} strokeWidth={isHit('bench') ? 4 : 2} />
              <Rect x="218" y="162" width="84" height="9" rx="2" fill="#92400E" />
              <Line x1="230" y1="171" x2="230" y2="192" stroke="#451A03" strokeWidth="4" />
              <Line x1="290" y1="171" x2="290" y2="192" stroke="#451A03" strokeWidth="4" />
            </G>

            {/* Dog */}
            <G onPress={() => handleTapItem('dog', 'Dog')}>
              <Rect x="44" y="168" width="46" height="24" rx="8" fill="#F59E0B" stroke={isHit('dog') ? '#15803D' : '#78350F'} strokeWidth={isHit('dog') ? 4 : 2} />
              <Circle cx="92" cy="166" r="14" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
              <Circle cx="96" cy="163" r="2.2" fill="#0F172A" />
              <Line x1="52" y1="192" x2="52" y2="206" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
              <Line x1="82" y1="192" x2="82" y2="206" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            </G>

            {/* Flower */}
            <G onPress={() => handleTapItem('flower', 'Flower')}>
              <Line x1="168" y1="184" x2="168" y2="208" stroke="#15803D" strokeWidth="3.5" />
              <Circle cx="168" cy="172" r="14" fill="#EC4899" stroke={isHit('flower') ? '#FACC15' : '#9D174D'} strokeWidth={isHit('flower') ? 4 : 2} />
              <Circle cx="168" cy="172" r="5" fill="#FACC15" />
            </G>
          </Svg>
        ) : scene.id === 'kitchen' ? (
          <Svg width="100%" height={224} viewBox="0 0 340 224">
            <Rect width="340" height="224" rx="12" fill="#FEF3C7" />
            <Rect y="164" width="340" height="60" fill="#D97706" />

            {/* Window */}
            <G onPress={() => handleTapItem('window', 'Window')}>
              <Rect x="118" y="24" width="96" height="72" rx="4" fill="#BAE6FD" stroke={isHit('window') ? '#15803D' : '#92400E'} strokeWidth={isHit('window') ? 4 : 3} />
              <Line x1="166" y1="24" x2="166" y2="96" stroke="#92400E" strokeWidth="2.5" />
              <Line x1="118" y1="60" x2="214" y2="60" stroke="#92400E" strokeWidth="2.5" />
            </G>

            {/* Clock */}
            <G onPress={() => handleTapItem('clock', 'Clock')}>
              <Circle cx="272" cy="54" r="24" fill="#FFFFFF" stroke={isHit('clock') ? '#15803D' : '#1E293B'} strokeWidth={isHit('clock') ? 4 : 2.5} />
              <Line x1="272" y1="54" x2="272" y2="38" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <Line x1="272" y1="54" x2="285" y2="54" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
            </G>

            {/* Fridge */}
            <G onPress={() => handleTapItem('fridge', 'Fridge')}>
              <Rect x="22" y="48" width="66" height="148" rx="6" fill="#F8FAFC" stroke={isHit('fridge') ? '#15803D' : '#475569'} strokeWidth={isHit('fridge') ? 4 : 2.5} />
              <Line x1="22" y1="102" x2="88" y2="102" stroke="#94A3B8" strokeWidth="2.5" />
              <Line x1="76" y1="68" x2="76" y2="90" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
              <Line x1="76" y1="116" x2="76" y2="146" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            </G>

            {/* Countertop */}
            <Rect x="108" y="148" width="212" height="18" rx="3" fill="#78350F" />

            {/* Kettle */}
            <G onPress={() => handleTapItem('kettle', 'Kettle')}>
              <Path d="M126 148 C126 118 172 118 172 148 Z" fill="#0284C7" stroke={isHit('kettle') ? '#15803D' : '#0C4A6E'} strokeWidth={isHit('kettle') ? 4 : 2} />
              <Path d="M134 126 C134 108 164 108 164 126" fill="none" stroke="#0C4A6E" strokeWidth="3" strokeLinecap="round" />
            </G>

            {/* Apple */}
            <G onPress={() => handleTapItem('apple', 'Apple')}>
              <Circle cx="212" cy="134" r="15" fill="#EF4444" stroke={isHit('apple') ? '#15803D' : '#991B1B'} strokeWidth={isHit('apple') ? 4 : 2} />
              <Line x1="212" y1="119" x2="212" y2="111" stroke="#78350F" strokeWidth="3" />
            </G>

            {/* Cup */}
            <G onPress={() => handleTapItem('cup', 'Cup')}>
              <Rect x="256" y="122" width="30" height="26" rx="4" fill="#FFFFFF" stroke={isHit('cup') ? '#15803D' : '#334155'} strokeWidth={isHit('cup') ? 4 : 2} />
              <Path d="M286 128 C296 128 296 142 286 142" fill="none" stroke="#334155" strokeWidth="3" />
            </G>
          </Svg>
        ) : (
          <Svg width="100%" height={224} viewBox="0 0 340 224">
            <Rect width="340" height="224" rx="12" fill="#E0F2FE" />
            <Rect y="138" width="340" height="86" fill="#0284C7" />
            <Rect y="92" width="340" height="46" fill="#E2E8F0" />

            {/* Airplane */}
            <G onPress={() => handleTapItem('airplane', 'Airplane')}>
              <Path d="M44 46 L112 34 L76 54 Z" fill="#FFFFFF" stroke={isHit('airplane') ? '#15803D' : '#0369A1'} strokeWidth={isHit('airplane') ? 4 : 2} />
              <Polygon points="68,42 54,22 80,38" fill="#0EA5E9" />
            </G>

            {/* Tower / Lighthouse */}
            <G onPress={() => handleTapItem('lighthouse', 'Tower')}>
              <Polygon points="282,138 290,48 310,48 318,138" fill="#EF4444" stroke={isHit('lighthouse') ? '#15803D' : '#7F1D1D'} strokeWidth={isHit('lighthouse') ? 4 : 2} />
              <Rect x="287" y="34" width="26" height="14" rx="3" fill="#FACC15" />
            </G>

            {/* Bridge */}
            <G onPress={() => handleTapItem('bridge', 'Bridge')}>
              <Path d="M126 138 Q186 88 246 138" fill="none" stroke={isHit('bridge') ? '#15803D' : '#475569'} strokeWidth="8" strokeLinecap="round" />
            </G>

            {/* Bus */}
            <G onPress={() => handleTapItem('bus', 'Bus')}>
              <Rect x="26" y="100" width="74" height="32" rx="5" fill="#FACC15" stroke={isHit('bus') ? '#15803D' : '#A16207'} strokeWidth={isHit('bus') ? 4 : 2} />
              <Circle cx="42" cy="134" r="6" fill="#0F172A" />
              <Circle cx="84" cy="134" r="6" fill="#0F172A" />
            </G>

            {/* Boat */}
            <G onPress={() => handleTapItem('boat', 'Sailboat')}>
              <Polygon points="96,154 114,186 96,186" fill="#FFFFFF" stroke={isHit('boat') ? '#15803D' : '#0F766E'} strokeWidth={isHit('boat') ? 4 : 2} />
              <Polygon points="68,188 128,188 120,204 76,204" fill="#F97316" />
            </G>

            {/* Whale */}
            <G onPress={() => handleTapItem('whale', 'Whale')}>
              <Path d="M190 186 C190 164 242 164 246 186 L262 174 V196 L246 190 C236 204 190 204 190 186 Z" fill="#0C4A6E" stroke={isHit('whale') ? '#FACC15' : '#FFFFFF'} strokeWidth={isHit('whale') ? 4 : 2} />
            </G>
          </Svg>
        )}
      </View>

      {wrongPick ? (
        <View style={ui.feedbackWarn}>
          <Text style={ui.feedbackTextWarn}>
            {loc.hunt.wrongFmt(
              formatHuntTerm(wrongPick.spokenId, wrongPick.spokenName),
              formatHuntTerm(wrongPick.targetId, wrongPick.targetLabel)
            )}
          </Text>
        </View>
      ) : null}

      {!currentTarget ? (
        <Pressable style={ui.btnPrimary} onPress={nextScene}>
          <Text style={ui.btnPrimaryText}>
            {sceneIdx + 1 >= HUNT_SCENES.length ? loc.hunt.finishBtn : loc.hunt.nextBtn}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

// ============================================================
// 4. BASKET SORTER RUSH (Sort Illustrated Cards into Baskets)
// ============================================================
type BinType = 'food' | 'animal' | 'thing';
const SORT_DECK: Array<{ word: string; bin: BinType }> = [
  { word: 'Pizza', bin: 'food' },
  { word: 'Lion', bin: 'animal' },
  { word: 'Lamp', bin: 'thing' },
  { word: 'Apple', bin: 'food' },
  { word: 'Whale', bin: 'animal' },
  { word: 'Clock', bin: 'thing' },
  { word: 'Banana', bin: 'food' },
  { word: 'Frog', bin: 'animal' },
];

export const InteractiveSortBins: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLabLocale();
  const { sourceLang, showNativeHints, showTranslit } = useI18n();
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'ok' | 'bad' | null>(null);
  const popAnim = useRef(new Animated.Value(1)).current;
  const sortTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (sortTimerRef.current) clearTimeout(sortTimerRef.current);
    };
  }, []);

  const entry = SORT_DECK[idx];
  const vocab = useMemo(() => pickVocab(entry.word), [entry.word]);

  const sortInto = (bin: BinType) => {
    if (feedback === 'ok') return;
    const right = bin === entry.bin;
    tapHaptic(right ? 'success' : 'light');
    speakText(vocab.word);

    Animated.sequence([
      Animated.timing(popAnim, { toValue: 0.9, duration: 90, useNativeDriver: true }),
      Animated.spring(popAnim, { toValue: 1, useNativeDriver: true }),
    ]).start();

    if (right) {
      playNoteTone(587.33);
      setScore((s) => s + 1);
      setFeedback('ok');
      sortTimerRef.current = setTimeout(() => {
        if (idx + 1 >= SORT_DECK.length) {
          onFinish();
        } else {
          setIdx((i) => i + 1);
          setFeedback(null);
        }
      }, 300);
    } else {
      playGentleBoop();
      setFeedback('bad');
    }
  };

  const sortHint = formatPlayLabWordHint(vocab.id, sourceLang, showNativeHints, showTranslit);

  return (
    <View style={[ui.card, { gap: 14, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.sort.kickerFmt(idx + 1, SORT_DECK.length)}</Text>
        <View style={[ui.badge, { flexShrink: 0 }]}>
          <Text style={ui.badgeText}>{loc.sort.sortedFmt(score)}</Text>
        </View>
      </View>

      <Animated.View style={[styles.sortCard, { transform: [{ scale: popAnim }] }]}>
        <VocabWordSvg svgKey={vocab.svg} size={86} />
        <Text style={styles.sortWord}>{vocab.word}</Text>
        {sortHint ? <Text style={[styles.nativePromptSub, { textAlign: 'center' }]}>{sortHint}</Text> : null}
        <Pressable onPress={() => speakText(vocab.word)} style={styles.hearBtn}>
          <IconVolume size={14} color={COLORS.town} />
          <Text style={styles.hearTxt}>{loc.sort.hearBtn}</Text>
        </Pressable>
      </Animated.View>

      {feedback === 'bad' ? (
        <View style={[ui.feedbackWarn, { width: '100%' }]}>
          <Text style={ui.feedbackTextWarn}>{loc.sort.tryAnotherFmt(vocab.word)}</Text>
        </View>
      ) : null}

      <View style={[styles.binRow, { width: '100%' }]}>
        {(
          [
            { id: 'food', label: loc.sort.bins.food, bg: '#FFEDD5', bd: '#EA580C' },
            { id: 'animal', label: loc.sort.bins.animal, bg: '#DCFCE7', bd: '#16A34A' },
            { id: 'thing', label: loc.sort.bins.thing, bg: '#E0F2FE', bd: '#0284C7' },
          ] as const
        ).map((b) => (
          <Pressable
            key={b.id}
            onPress={() => sortInto(b.id)}
            style={[styles.binBtn, { backgroundColor: b.bg, borderColor: b.bd }]}
          >
            <Text style={[styles.binTxt, { color: b.bd }]}>{b.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

// ============================================================
// 5. INTERACTIVE CLOCK SPIN LAB (Adjust Hands to Target Time)
// ============================================================
const CLOCK_GOALS = [
  { hour: 3, min: 0, label: '3:00 (Three o’clock)' },
  { hour: 6, min: 30, label: '6:30 (Half past six)' },
  { hour: 9, min: 15, label: '9:15 (Quarter past nine)' },
  { hour: 11, min: 45, label: '11:45 (Quarter to twelve)' },
  { hour: 2, min: 30, label: '2:30 (Half past two)' },
  { hour: 8, min: 0, label: '8:00 (Eight o’clock)' },
];

export const InteractiveClockLab: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useKidsPlayLabLocale();
  const { sourceLang, showNativeHints } = useI18n();
  const [goalIdx, setGoalIdx] = useState(0);
  const [hour, setHour] = useState(12);
  const [min, setMin] = useState(0);
  const [solved, setSolved] = useState(false);

  const goal = CLOCK_GOALS[goalIdx];

  const minAngle = ((min / 60) * 360 - 90) * (Math.PI / 180);
  const hourAngle = ((((hour % 12) + min / 60) / 12) * 360 - 90) * (Math.PI / 180);
  const mx = 75 + Math.cos(minAngle) * 44;
  const my = 75 + Math.sin(minAngle) * 44;
  const hx = 75 + Math.cos(hourAngle) * 30;
  const hy = 75 + Math.sin(hourAngle) * 30;

  const checkClock = () => {
    const hNorm = hour % 12 === 0 ? 12 : hour % 12;
    const targetH = goal.hour % 12 === 0 ? 12 : goal.hour % 12;
    if (hNorm === targetH && min === goal.min) {
      tapHaptic('success');
      speakText(`Great! The time is ${goal.label}`);
      setSolved(true);
    } else {
      tapHaptic('light');
      speakText(`Currently ${hNorm}:${String(min).padStart(2, '0')}`);
    }
  };

  const nextGoal = () => {
    if (goalIdx + 1 >= CLOCK_GOALS.length) {
      onFinish();
    } else {
      setGoalIdx((g) => g + 1);
      setSolved(false);
    }
  };

  const clockHint = sourceLang !== 'en' && showNativeHints ? loc.clock.goalHints[goalIdx] : null;

  return (
    <View style={[ui.card, { gap: 13, alignItems: 'center' }]}>
      <View style={[styles.rowBetween, { width: '100%' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>{loc.clock.kickerFmt(goalIdx + 1, CLOCK_GOALS.length)}</Text>
        <Pressable style={styles.hearBtn} onPress={() => speakText(`Set the clock to ${goal.label}`)}>
          <IconVolume size={14} color={COLORS.town} />
          <Text style={styles.hearTxt}>{loc.clock.hearBtn}</Text>
        </Pressable>
      </View>

      <Text style={[styles.promptWord, { textAlign: 'center' }]}>{goal.label}</Text>
      {clockHint ? <Text style={[styles.nativePromptSub, { textAlign: 'center' }]}>{clockHint}</Text> : null}

      <Svg width={150} height={150} viewBox="0 0 150 150">
        <Circle cx="75" cy="75" r="66" fill="#FFFFFF" stroke="#0369A1" strokeWidth="4" />
        {[12, 3, 6, 9].map((n, i) => {
          const coords = [
            { x: 75, y: 26 },
            { x: 124, y: 80 },
            { x: 75, y: 132 },
            { x: 26, y: 80 },
          ][i];
          return (
            <SvgText
              key={n}
              x={coords.x}
              y={coords.y}
              fontSize="14"
              fontWeight="bold"
              fill="#0369A1"
              textAnchor="middle"
            >
              {n}
            </SvgText>
          );
        })}
        <Line x1="75" y1="75" x2={hx} y2={hy} stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
        <Line x1="75" y1="75" x2={mx} y2={my} stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
        <Circle cx="75" cy="75" r="5" fill="#0369A1" />
      </Svg>

      <Text style={styles.digitalTime}>
        {hour === 0 ? 12 : hour}:{String(min).padStart(2, '0')}
      </Text>

      <View style={styles.clockCtrlRow}>
        <Pressable style={styles.clockBtn} onPress={() => { setSolved(false); setHour((h) => (h === 1 ? 12 : h - 1)); }}>
          <Text style={styles.clockBtnTxt}>{loc.clock.minusHr}</Text>
        </Pressable>
        <Pressable style={styles.clockBtn} onPress={() => { setSolved(false); setHour((h) => (h === 12 ? 1 : h + 1)); }}>
          <Text style={styles.clockBtnTxt}>{loc.clock.plusHr}</Text>
        </Pressable>
        <Pressable style={styles.clockBtn} onPress={() => { setSolved(false); setMin((m) => (m === 0 ? 45 : m - 15)); }}>
          <Text style={styles.clockBtnTxt}>{loc.clock.minusMin}</Text>
        </Pressable>
        <Pressable style={styles.clockBtn} onPress={() => { setSolved(false); setMin((m) => (m + 15) % 60); }}>
          <Text style={styles.clockBtnTxt}>{loc.clock.plusMin}</Text>
        </Pressable>
      </View>

      {solved ? (
        <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={nextGoal}>
          <IconCheck size={16} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>
            {goalIdx + 1 >= CLOCK_GOALS.length ? loc.clock.finishBtn : loc.clock.nextBtn}
          </Text>
        </Pressable>
      ) : (
        <Pressable style={[ui.btnPrimary, { width: '100%' }]} onPress={checkClock}>
          <IconPlay size={14} color="#FFFFFF" />
          <Text style={ui.btnPrimaryText}>{loc.clock.lockTimeBtn}</Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  promptBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  promptSub: { fontSize: 10.5, fontWeight: '800', color: COLORS.inkTertiary, letterSpacing: 0.6 },
  promptWord: { fontSize: 20, fontWeight: '800', color: COLORS.ink, flexShrink: 1 },
  nativePromptSub: { fontSize: 13, fontWeight: '700', color: COLORS.town, flexShrink: 1 },
  hearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.townSoft,
    borderWidth: 1,
    borderColor: COLORS.town,
  },
  hearTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.town },
  skyStage: {
    borderRadius: RADIUS.xl,
    backgroundColor: '#E0F2FE',
    padding: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  balloonWrap: {
    width: '46.5%',
    alignItems: 'center',
    gap: 3,
  },
  balloonOrb: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  balloonString: { width: 2.5, height: 12, borderRadius: 2 },
  balloonLabel: { fontSize: 11.5, lineHeight: 16, fontWeight: '800', color: '#0F172A', textAlign: 'center' },
  balloonNative: { fontSize: 10, lineHeight: 14, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center', marginTop: 1 },
  helperTxt: { fontSize: 13, color: COLORS.inkSecondary, lineHeight: 18 },
  connectBoard: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  connectCol: { flex: 1, minWidth: 86, maxWidth: 112, gap: 10 },
  connectCanvasWrap: { flex: 0.75, minWidth: 40, height: 280 },
  connectNodeLeft: {
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.8,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectNodeRight: {
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.8,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  connectNodeSelected: { borderColor: '#6D28D9', backgroundColor: '#F2EDFD', borderWidth: 2.5 },
  connectNodeLinked: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  connectWordTxt: { fontSize: 12, fontWeight: '800', color: COLORS.ink, lineHeight: 16, textAlign: 'center' },
  connectNativeTxt: { fontSize: 9.5, fontWeight: '600', color: COLORS.inkSecondary, lineHeight: 13, textAlign: 'center' },
  huntCanvasWrap: {
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
  },
  sortCard: {
    width: '100%',
    padding: 18,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    gap: 8,
  },
  sortWord: { fontSize: 22, fontWeight: '800', color: COLORS.ink },
  binRow: { flexDirection: 'row', gap: 8 },
  binBtn: {
    flex: 1,
    minHeight: 58,
    paddingHorizontal: 4,
    paddingVertical: 6,
    borderRadius: RADIUS.lg,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  binTxt: { fontSize: 14, fontWeight: '800', textAlign: 'center' },
  digitalTime: { fontSize: 26, fontWeight: '800', color: '#0369A1', letterSpacing: 1 },
  clockCtrlRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  clockBtn: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
  },
  clockBtnTxt: { fontSize: 13, fontWeight: '800', color: COLORS.ink },
});
