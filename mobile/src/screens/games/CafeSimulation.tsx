import React, { memo, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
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
import { IconCheck, IconMessage, IconRefresh, IconVolume } from '../../components/Icons';
import { playGentleBoop, playNoteTone, playSuccessChime, speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type DrinkKind = 'none' | 'coffee' | 'tea' | 'juice';
type SizeKind = 'small' | 'large';
type SnackKind = 'none' | 'croissant' | 'muffin';
type DineKind = 'unset' | 'here' | 'togo';
type PayKind = 'unset' | 'card' | 'cash';

interface OrderState {
  drink: DrinkKind;
  size: SizeKind;
  snack: SnackKind;
  dine: DineKind;
  pay: PayKind;
}

interface DialogueLine {
  id: string;
  speaker: 'barista' | 'you';
  text: string;
}

interface SimOption {
  id: string;
  text: string;
  cue: string;
  coachTip?: string;
  nextStep?: number;
  applyOrder?: (prev: OrderState) => OrderState;
  baristaReply?: (order: OrderState) => string;
}

const formatDrinkLabel = (o: OrderState): string => {
  const sizeWord = o.size === 'large' ? 'large' : 'small';
  if (o.drink === 'coffee') return `${sizeWord} hot coffee`;
  if (o.drink === 'tea') return `${sizeWord} iced tea`;
  if (o.drink === 'juice') return `${sizeWord} orange juice`;
  return 'drink';
};

const computeTotal = (o: OrderState): number => {
  if (o.drink === 'none') return 0;
  let total = o.size === 'large' ? 4 : 3;
  if (o.snack !== 'none') total += 2;
  return total;
};

// ============================================================
// MEMOIZED CAFE THUMBNAIL BANNER (0 emojis)
// ============================================================
export const CafeBannerSvg: React.FC<{ height?: number }> = memo(({ height = 96 }) => (
  <Svg width="100%" height={height} viewBox="0 0 320 96">
    <Rect width="320" height="96" rx="12" fill="#FEF3C7" />
    <Rect y="68" width="320" height="28" fill="#B45309" />
    {/* Menu Board */}
    <Rect x="22" y="14" width="76" height="40" rx="5" fill="#1E293B" stroke="#78350F" strokeWidth="2" />
    <Line x1="32" y1="26" x2="84" y2="26" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />
    <Line x1="32" y1="36" x2="72" y2="36" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    <Line x1="32" y1="44" x2="78" y2="44" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    {/* Barista Maya */}
    <Circle cx="152" cy="34" r="13" fill="#E6B89C" />
    <Path d="M139 33 C140 20 164 20 165 33 Z" fill="#1F2937" />
    <Path d="M132 68 C134 50 170 50 172 68 Z" fill="#0F766E" />
    <Circle cx="148" cy="34" r="1.4" fill="#171714" />
    <Circle cx="156" cy="34" r="1.4" fill="#171714" />
    <Path d="M148 39 Q152 42 156 39" fill="none" stroke="#7C4F38" strokeWidth="1.4" strokeLinecap="round" />
    {/* Coffee Cup + Croissant on Counter */}
    <Rect x="218" y="46" width="24" height="22" rx="4" fill="#FFFFFF" stroke="#78350F" strokeWidth="2" />
    <Path d="M242 51 C250 51 250 62 242 62" fill="none" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
    <Path d="M225 40 Q228 34 225 30" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
    <Path d="M233 40 Q236 34 233 30" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
    <Ellipse cx="278" cy="64" rx="18" ry="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <Path d="M266 61 Q278 48 290 61 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
  </Svg>
));

// ============================================================
// LIVE INTERACTIVE CAFE STAGE (Updates as You Order!)
// ============================================================
const CafeStageSvg: React.FC<{ order: OrderState; step: number }> = memo(({ order, step }) => {
  const isLarge = order.size === 'large';
  const cupHeight = isLarge ? 38 : 28;
  const cupY = 128 - cupHeight;

  return (
    <Svg width="100%" height={176} viewBox="0 0 340 176">
      {/* Cafe Wall & Cozy Lights */}
      <Rect width="340" height="176" rx="14" fill="#FFFBEB" />
      <Line x1="88" y1="0" x2="88" y2="16" stroke="#78350F" strokeWidth="2" />
      <Polygon points="76,16 100,16 106,28 70,28" fill="#F59E0B" />
      <Line x1="252" y1="0" x2="252" y2="16" stroke="#78350F" strokeWidth="2" />
      <Polygon points="240,16 264,16 270,28 234,28" fill="#F59E0B" />

      {/* Chalkboard Menu */}
      <Rect x="16" y="34" width="90" height="58" rx="6" fill="#1E293B" stroke="#92400E" strokeWidth="2.5" />
      <SvgText x="61" y="49" fontSize="9.5" fontWeight="bold" fill="#FDE047" textAnchor="middle">
        SUNNY CAFE
      </SvgText>
      <SvgText x="24" y="63" fontSize="8" fill="#F8FAFC">Coffee / Tea  $3-$4</SvgText>
      <SvgText x="24" y="75" fontSize="8" fill="#F8FAFC">Croissant      $2</SvgText>
      <SvgText x="24" y="86" fontSize="8" fill="#F8FAFC">Muffin          $2</SvgText>

      {/* Espresso Machine */}
      <Rect x="256" y="54" width="66" height="54" rx="6" fill="#64748B" stroke="#334155" strokeWidth="2" />
      <Rect x="264" y="62" width="50" height="16" rx="3" fill="#CBD5E1" />
      <Circle cx="274" cy="70" r="3" fill="#16A34A" />
      <Circle cx="286" cy="70" r="3" fill="#FACC15" />
      <Rect x="272" y="88" width="32" height="16" rx="2" fill="#1E293B" />

      {/* Barista Maya Behind Counter */}
      <G>
        <Circle cx="170" cy="54" r="18" fill="#E6B89C" />
        <Path d="M152 52 C152 34 188 34 188 52 Z" fill="#1F2937" />
        <Circle cx="164" cy="54" r="2" fill="#171714" />
        <Circle cx="176" cy="54" r="2" fill="#171714" />
        <Path d="M164 61 Q170 66 176 61" fill="none" stroke="#7C4F38" strokeWidth="1.8" strokeLinecap="round" />
        <Path d="M140 108 C142 78 198 78 200 108 Z" fill="#0F766E" />
        <Rect x="158" y="88" width="24" height="20" rx="3" fill="#FFFFFF" opacity={0.22} />
      </G>

      {/* Warm Wooden Countertop */}
      <Rect y="108" width="340" height="68" fill="#D97706" />
      <Rect y="108" width="340" height="8" fill="#92400E" />
      {/* Serving Tray */}
      <Rect x="82" y="128" width="176" height="10" rx="5" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />

      {/* Dynamic Drink on Tray */}
      {order.drink === 'coffee' ? (
        <G>
          <Rect x="112" y={cupY} width="32" height={cupHeight} rx="5" fill="#FFFFFF" stroke="#78350F" strokeWidth="2.2" />
          <Rect x="112" y={cupY} width="32" height="7" rx="2" fill="#6D4C41" />
          <Path d={`M144 ${cupY + 8} C154 ${cupY + 8} 154 ${cupY + 21} 144 ${cupY + 21}`} fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <Path d={`M122 ${cupY - 4} Q125 ${cupY - 12} 122 ${cupY - 17}`} fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
          <Path d={`M134 ${cupY - 4} Q137 ${cupY - 12} 134 ${cupY - 17}`} fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
        </G>
      ) : order.drink === 'tea' ? (
        <G>
          <Rect x="113" y={cupY} width="30" height={cupHeight} rx="5" fill="#FEF08A" stroke="#0F766E" strokeWidth="2" />
          <Rect x="116" y={cupY + 8} width="24" height={cupHeight - 10} rx="3" fill="#F59E0B" opacity={0.65} />
          <Rect x="120" y={cupY + 12} width="8" height="8" rx="1.5" fill="#E0F2FE" />
          <Rect x="129" y={cupY + 17} width="8" height="8" rx="1.5" fill="#E0F2FE" />
          <Line x1="134" y1={cupY + 12} x2="144" y2={cupY - 10} stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
        </G>
      ) : order.drink === 'juice' ? (
        <G>
          <Rect x="113" y={cupY} width="30" height={cupHeight} rx="5" fill="#FED7AA" stroke="#C2410C" strokeWidth="2" />
          <Rect x="116" y={cupY + 7} width="24" height={cupHeight - 9} rx="3" fill="#F97316" />
          <Circle cx="141" cy={cupY + 2} r="7" fill="#FACC15" stroke="#EA580C" strokeWidth="1.5" />
          <Line x1="126" y1={cupY + 12} x2="120" y2={cupY - 10} stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
        </G>
      ) : (
        <SvgText x="132" y="123" fontSize="9" fontWeight="bold" fill="#92400E" textAnchor="middle">
          Tray Ready
        </SvgText>
      )}

      {/* Dynamic Snack on Plate */}
      {order.snack === 'croissant' ? (
        <G>
          <Ellipse cx="204" cy="126" rx="26" ry="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <Path d="M184 123 Q204 102 224 123 Q204 117 184 123 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
        </G>
      ) : order.snack === 'muffin' ? (
        <G>
          <Ellipse cx="204" cy="126" rx="24" ry="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <Polygon points="191,114 217,114 213,125 195,125" fill="#B45309" />
          <Path d="M187 114 C187 98 221 98 221 114 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.8" />
          <Circle cx="198" cy="107" r="2.2" fill="#E0F2FE" />
          <Circle cx="210" cy="108" r="2.2" fill="#E0F2FE" />
        </G>
      ) : null}

      {/* Takeaway Bag or Payment Indicator */}
      {order.dine === 'togo' ? (
        <G>
          <Rect x="278" y="96" width="38" height="40" rx="4" fill="#FDE68A" stroke="#78350F" strokeWidth="2" />
          <Path d="M289 96 C289 87 305 87 305 96" fill="none" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
          <Circle cx="297" cy="116" r="6" fill="#16A34A" />
        </G>
      ) : null}

      {order.pay === 'card' ? (
        <G>
          <Rect x="24" y="106" width="44" height="28" rx="5" fill="#0F766E" stroke="#FFFFFF" strokeWidth="1.8" />
          <SvgText x="46" y="123" fontSize="9.5" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
            CARD OK
          </SvgText>
        </G>
      ) : order.pay === 'cash' ? (
        <G>
          <Rect x="24" y="108" width="44" height="24" rx="4" fill="#16A34A" stroke="#FFFFFF" strokeWidth="1.8" />
          <SvgText x="46" y="123" fontSize="10" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
            CASH
          </SvgText>
        </G>
      ) : null}

      {/* Counter Total Pill */}
      {step >= 5 ? (
        <G>
          <Rect x="108" y="146" width="124" height="20" rx="10" fill="#78350F" />
          <SvgText x="170" y="159" fontSize="10" fontWeight="bold" fill="#FEF3C7" textAnchor="middle">
            Total: ${computeTotal(order)} · Real Order
          </SvgText>
        </G>
      ) : null}
    </Svg>
  );
});

const INITIAL_ORDER: OrderState = {
  drink: 'none',
  size: 'small',
  snack: 'none',
  dine: 'unset',
  pay: 'unset',
};

function buildTurnOptions(step: number, order: OrderState): SimOption[] {
  const total = computeTotal(order);
  switch (step) {
    case 0:
      return [
        {
          id: 'greet-warm',
          text: 'Hi! I am doing well, thank you!',
          cue: 'Warm and friendly greeting',
          nextStep: 1,
          baristaReply: () => 'Awesome! What would you like to drink today?',
        },
        {
          id: 'greet-ready',
          text: 'Hello! I am ready to order, please.',
          cue: 'Polite and ready to order',
          nextStep: 1,
          baristaReply: () => 'Sure thing! What can I get for you to drink?',
        },
        {
          id: 'greet-blunt',
          text: 'Drink now.',
          cue: 'Test this reply',
          coachTip: 'In a cafe, starting with "Hi!" or "Hello, please!" sounds much friendlier!',
        },
      ];
    case 1:
      return [
        {
          id: 'drink-coffee',
          text: 'Can I have a hot coffee, please?',
          cue: 'Hot coffee ($3)',
          nextStep: 2,
          applyOrder: (o) => ({ ...o, drink: 'coffee' }),
          baristaReply: () => 'Hot coffee is a classic! Small or large cup?',
        },
        {
          id: 'drink-tea',
          text: 'I would like an iced tea, please.',
          cue: 'Cold iced tea ($3)',
          nextStep: 2,
          applyOrder: (o) => ({ ...o, drink: 'tea' }),
          baristaReply: () => 'Cool and refreshing! Would you like small or large?',
        },
        {
          id: 'drink-juice',
          text: 'Fresh orange juice, please.',
          cue: 'Fresh orange juice ($3)',
          nextStep: 2,
          applyOrder: (o) => ({ ...o, drink: 'juice' }),
          baristaReply: () => 'Fresh orange juice coming up! Small or large glass?',
        },
      ];
    case 2:
      return [
        {
          id: 'size-small',
          text: 'Small, please.',
          cue: 'Regular size ($3)',
          nextStep: 3,
          applyOrder: (o) => ({ ...o, size: 'small' }),
          baristaReply: () => 'Got it, small! Would you like a warm croissant or muffin too?',
        },
        {
          id: 'size-large',
          text: 'Make it large, please.',
          cue: 'Large size ($4)',
          nextStep: 3,
          applyOrder: (o) => ({ ...o, size: 'large' }),
          baristaReply: () => 'Large size noted! Would you like a croissant or muffin with that?',
        },
        {
          id: 'size-wrong',
          text: 'Yesterday, please.',
          cue: 'Test this reply',
          coachTip: '"Yesterday" talks about time! Use "Small" or "Large" for cup sizes.',
        },
      ];
    case 3:
      return [
        {
          id: 'snack-croissant',
          text: 'Yes, one croissant, please.',
          cue: 'Add warm croissant (+$2)',
          nextStep: 4,
          applyOrder: (o) => ({ ...o, snack: 'croissant' }),
          baristaReply: (nextO) =>
            `Delicious! Total is $${computeTotal(nextO)}. For here or to go?`,
        },
        {
          id: 'snack-muffin',
          text: 'A blueberry muffin, please.',
          cue: 'Add blueberry muffin (+$2)',
          nextStep: 4,
          applyOrder: (o) => ({ ...o, snack: 'muffin' }),
          baristaReply: (nextO) =>
            `Great pick! That comes to $${computeTotal(nextO)}. For here or to go?`,
        },
        {
          id: 'snack-none',
          text: 'No, thank you. Just the drink.',
          cue: 'Polite decline (+$0)',
          nextStep: 4,
          applyOrder: (o) => ({ ...o, snack: 'none' }),
          baristaReply: (nextO) =>
            `No problem! Your total is $${computeTotal(nextO)}. For here or to go?`,
        },
      ];
    case 4:
      return [
        {
          id: 'pay-card',
          text: 'For here, please. Can I pay by card?',
          cue: `Sit inside · Pay $${total} by card`,
          nextStep: 5,
          applyOrder: (o) => ({ ...o, dine: 'here', pay: 'card' }),
          baristaReply: (nextO) => {
            const snackTxt = nextO.snack === 'none' ? '' : ` and ${nextO.snack}`;
            return `Tap your card here. Here is your ${formatDrinkLabel(nextO)}${snackTxt}!`;
          },
        },
        {
          id: 'pay-cash',
          text: 'To go, please. Paying with cash.',
          cue: `Takeaway bag · Pay $${total} cash`,
          nextStep: 5,
          applyOrder: (o) => ({ ...o, dine: 'togo', pay: 'cash' }),
          baristaReply: (nextO) => {
            const snackTxt = nextO.snack === 'none' ? '' : ` and ${nextO.snack}`;
            return `Thank you! Packed your ${formatDrinkLabel(nextO)}${snackTxt} to go!`;
          },
        },
        {
          id: 'pay-free',
          text: 'No money today!',
          cue: 'Test this reply',
          coachTip: 'At a real cafe counter, ask "Can I pay by card?" or "Here is cash."',
        },
      ];
    case 5:
    default:
      return [
        {
          id: 'bye-nice',
          text: 'Thank you so much! Have a great day!',
          cue: 'Warm polite goodbye',
          nextStep: 6,
          baristaReply: () => 'You are very welcome! Enjoy Sunny Cafe!',
        },
        {
          id: 'bye-quick',
          text: 'Thanks a lot! See you next time!',
          cue: 'Friendly closing',
          nextStep: 6,
          baristaReply: () => 'See you next time! Enjoy!',
        },
      ];
  }
}

interface CafeSimulationProps {
  onFinish: () => void;
  onPracticeInChat?: (phrase: string) => void;
}

export const CafeSimulation: React.FC<CafeSimulationProps> = ({
  onFinish,
  onPracticeInChat,
}) => {
  const [step, setStep] = useState(0);
  const [order, setOrder] = useState<OrderState>(INITIAL_ORDER);
  const [slowVoice, setSlowVoice] = useState(false);
  const [coachTip, setCoachTip] = useState<string | null>(null);
  const [history, setHistory] = useState<DialogueLine[]>([
    { id: 'b-0', speaker: 'barista', text: 'Hello! Welcome to Sunny Cafe. How are you today?' },
  ]);

  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const baristaBounce = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  const voiceRate = slowVoice ? 0.78 : 0.92;
  const lastBaristaLine =
    [...history].reverse().find((h) => h.speaker === 'barista')?.text ?? '';
  const options = step < 6 ? buildTurnOptions(step, order) : [];
  const completed = step >= 6;

  const pulseScene = () => {
    Animated.sequence([
      Animated.timing(baristaBounce, { toValue: 1.03, duration: 90, useNativeDriver: true }),
      Animated.spring(baristaBounce, { toValue: 1, useNativeDriver: true }),
    ]).start();
  };

  const handleChoose = (opt: SimOption) => {
    if (opt.coachTip) {
      tapHaptic('light');
      playGentleBoop();
      setCoachTip(opt.coachTip);
      return;
    }

    tapHaptic('success');
    playNoteTone(523.25);
    setCoachTip(null);
    pulseScene();

    const nextOrder = opt.applyOrder ? opt.applyOrder(order) : order;
    setOrder(nextOrder);

    const userMsg: DialogueLine = {
      id: `u-${step}-${opt.id}`,
      speaker: 'you',
      text: opt.text,
    };

    speakText(opt.text, { rate: voiceRate });

    if (opt.nextStep !== undefined && opt.baristaReply) {
      const nextStepIdx = opt.nextStep;
      const replyTxt = opt.baristaReply(nextOrder);
      setHistory((prev) => [...prev, userMsg]);
      setStep(nextStepIdx);

      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
      replyTimerRef.current = setTimeout(() => {
        setHistory((prev) => [
          ...prev,
          { id: `b-${nextStepIdx}`, speaker: 'barista', text: replyTxt },
        ]);
        if (nextStepIdx >= 6) {
          playSuccessChime();
          onFinish();
        }
        speakText(replyTxt, { rate: voiceRate, pitch: 1.06 });
      }, 420);
    }
  };

  const resetSim = () => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    tapHaptic('light');
    setStep(0);
    setOrder(INITIAL_ORDER);
    setCoachTip(null);
    setHistory([
      { id: 'b-0', speaker: 'barista', text: 'Hello! Welcome to Sunny Cafe. How are you today?' },
    ]);
  };

  const shareSummary = `Hi! Today at Sunny Cafe I ordered a ${formatDrinkLabel(order)}.`;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Progress + Voice Speed Row */}
      <View style={styles.rowBetween}>
        <Text style={ui.kicker}>
          {completed ? 'CONVERSATION COMPLETE' : `AT SUNNY CAFE · STEP ${step + 1} / 6`}
        </Text>
        <View style={styles.topPills}>
          <Pressable
            onPress={() => {
              tapHaptic('light');
              setSlowVoice((v) => !v);
            }}
            style={[ui.chip, slowVoice && ui.chipActive]}
          >
            <Text style={[ui.chipText, slowVoice && ui.chipTextActive]}>
              {slowVoice ? '0.8x Slow' : '1.0x Normal'}
            </Text>
          </Pressable>
          <Pressable
            style={styles.hearPill}
            onPress={() => {
              tapHaptic('light');
              speakText(lastBaristaLine, { rate: voiceRate, pitch: 1.06 });
            }}
          >
            <IconVolume size={14} color={COLORS.town} />
            <Text style={styles.hearTxt}>Hear</Text>
          </Pressable>
        </View>
      </View>

      {/* Interactive SVG Cafe Scene */}
      <Animated.View style={[styles.stageWrap, { transform: [{ scale: baristaBounce }] }]}>
        <CafeStageSvg order={order} step={step} />
      </Animated.View>

      {/* Barista Speech Bubble */}
      <View style={styles.baristaCard}>
        <View style={styles.rowBetween}>
          <Text style={styles.baristaName}>MAYA · BARISTA</Text>
          <Pressable
            onPress={() => speakText(lastBaristaLine, { rate: voiceRate, pitch: 1.06 })}
            hitSlop={8}
          >
            <IconVolume size={16} color={COLORS.foundations} />
          </Pressable>
        </View>
        <Text style={styles.baristaLine}>{lastBaristaLine}</Text>
      </View>

      {/* Gentle Coaching Tip if awkward reply tested */}
      {coachTip ? (
        <View style={ui.feedbackWarn}>
          <Text style={ui.feedbackTextWarn}>{coachTip}</Text>
        </View>
      ) : null}

      {/* Turn Reply Options OR Replay Transcript */}
      {!completed ? (
        <View style={{ gap: 9 }}>
          <Text style={styles.choosePrompt}>TAP WHAT YOU WOULD SAY:</Text>
          {options.map((opt) => (
            <Pressable
              key={opt.id}
              onPress={() => handleChoose(opt)}
              style={({ pressed }) => [
                styles.replyCard,
                pressed && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
              ]}
            >
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.replyText}>"{opt.text}"</Text>
                <Text style={styles.replyCue}>{opt.cue}</Text>
              </View>
              <IconVolume size={16} color={COLORS.inkTertiary} />
            </Pressable>
          ))}
        </View>
      ) : (
        <View style={{ gap: 12 }}>
          <View style={ui.feedbackOk}>
            <IconCheck size={16} color={COLORS.foundations} />
            <Text style={ui.feedbackTextOk}>
              Great job! You completed a real cafe order (+50 XP earned).
            </Text>
          </View>

          {/* Replay Script */}
          <View style={[ui.card, { gap: 8 }]}>
            <Text style={ui.kicker}>YOUR CONVERSATION SCRIPT (TAP TO HEAR)</Text>
            {history.map((line) => (
              <Pressable
                key={line.id}
                onPress={() => {
                  tapHaptic('light');
                  speakText(line.text, { rate: voiceRate });
                }}
                style={[
                  styles.scriptRow,
                  line.speaker === 'you' ? styles.scriptYou : styles.scriptMaya,
                ]}
              >
                <Text style={styles.scriptRole}>
                  {line.speaker === 'barista' ? 'Maya:' : 'You:'}
                </Text>
                <Text style={styles.scriptTxt}>{line.text}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.actionRow}>
            <Pressable style={[ui.btnSecondary, { flex: 1 }]} onPress={resetSim}>
              <IconRefresh size={15} color={COLORS.ink} />
              <Text style={ui.btnSecondaryText}>New Order</Text>
            </Pressable>
            {onPracticeInChat ? (
              <Pressable
                style={[ui.btnPrimary, { flex: 1 }]}
                onPress={() => {
                  tapHaptic('light');
                  onPracticeInChat(shareSummary);
                }}
              >
                <IconMessage size={15} color="#FFFFFF" />
                <Text style={ui.btnPrimaryText}>Share in Chat</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, paddingBottom: 32, gap: 12 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  topPills: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  hearPill: {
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
  hearTxt: { fontSize: 12, fontWeight: '700', color: COLORS.town },
  stageWrap: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
  },
  baristaCard: {
    padding: 14,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1.5,
    borderColor: COLORS.foundationsBorder,
    gap: 4,
  },
  baristaName: { fontSize: 10.5, fontWeight: '800', color: COLORS.foundations, letterSpacing: 0.6 },
  baristaLine: { fontSize: 16.5, fontWeight: '700', color: COLORS.ink, lineHeight: 23 },
  choosePrompt: { fontSize: 11, fontWeight: '800', color: COLORS.inkTertiary, letterSpacing: 0.7 },
  replyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
  },
  replyText: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  replyCue: { fontSize: 12, color: COLORS.inkSecondary },
  scriptRow: { padding: 9, borderRadius: RADIUS.md, flexDirection: 'row', gap: 6 },
  scriptMaya: { backgroundColor: COLORS.canvas },
  scriptYou: { backgroundColor: COLORS.foundationsSoft },
  scriptRole: { fontSize: 12, fontWeight: '800', color: COLORS.foundations, width: 38 },
  scriptTxt: { flex: 1, fontSize: 13, color: COLORS.ink, lineHeight: 18 },
  actionRow: { flexDirection: 'row', gap: 8 },
});
