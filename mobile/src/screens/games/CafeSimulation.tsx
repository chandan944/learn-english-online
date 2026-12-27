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
import { playNoteTone, playSuccessChime, speakText, tapHaptic } from '../../core/adapters';
import { useI18n } from '../../i18n/I18nContext';
import { CAFE_LOCALES } from '../../i18n/simulations/cafe.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type DrinkKind = 'none' | 'coffee' | 'tea' | 'juice';
type SizeKind = 'small' | 'medium' | 'large';
type SnackKind = 'none' | 'croissant' | 'muffin' | 'donut';
type DineKind = 'unset' | 'here' | 'togo';
type PayKind = 'unset' | 'card' | 'cash';

interface OrderState {
  greeted: boolean;
  drink: DrinkKind;
  size: SizeKind;
  snack: SnackKind;
  dine: DineKind;
  pay: PayKind;
  cashTendered: number;
}

interface DialogueLine {
  id: string;
  speaker: 'barista' | 'you';
  text: string;
}

const STEP_LABELS = ['Greet', 'Pour', 'Size', 'Bakery', 'Pay', 'Done'] as const;

const formatDrinkLabel = (o: OrderState): string => {
  const sizeWord = o.size === 'large' ? 'large' : o.size === 'medium' ? 'medium' : 'small';
  if (o.drink === 'coffee') return `${sizeWord} hot coffee`;
  if (o.drink === 'tea') return `${sizeWord} iced tea`;
  if (o.drink === 'juice') return `${sizeWord} orange juice`;
  return 'drink';
};

const computeTotal = (o: OrderState): number => {
  if (o.drink === 'none') return 0;
  let total = o.size === 'large' ? 5 : o.size === 'medium' ? 4 : 3;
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
    <Rect x="22" y="14" width="76" height="40" rx="5" fill="#1E293B" stroke="#78350F" strokeWidth="2" />
    <Line x1="32" y1="26" x2="84" y2="26" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />
    <Line x1="32" y1="36" x2="72" y2="36" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    <Line x1="32" y1="44" x2="78" y2="44" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    <Circle cx="152" cy="34" r="13" fill="#E6B89C" />
    <Path d="M139 33 C140 20 164 20 165 33 Z" fill="#1F2937" />
    <Path d="M132 68 C134 50 170 50 172 68 Z" fill="#0F766E" />
    <Circle cx="148" cy="34" r="1.4" fill="#171714" />
    <Circle cx="156" cy="34" r="1.4" fill="#171714" />
    <Path d="M148 39 Q152 42 156 39" fill="none" stroke="#7C4F38" strokeWidth="1.4" strokeLinecap="round" />
    <Rect x="218" y="46" width="24" height="22" rx="4" fill="#FFFFFF" stroke="#78350F" strokeWidth="2" />
    <Path d="M242 51 C250 51 250 62 242 62" fill="none" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
    <Path d="M225 40 Q228 34 225 30" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
    <Path d="M233 40 Q236 34 233 30" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
    <Ellipse cx="278" cy="64" rx="18" ry="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <Path d="M266 61 Q278 48 290 61 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
  </Svg>
));

// ============================================================
// SMALL INLINE ASSET ICONS FOR VISUAL CONTROL TILES
// ============================================================
const MiniDrinkSvg: React.FC<{ kind: DrinkKind; size?: number }> = memo(({ kind, size = 34 }) => (
  <Svg width={size} height={size} viewBox="0 0 40 40">
    {kind === 'coffee' ? (
      <G>
        <Rect x="9" y="13" width="18" height="20" rx="3.5" fill="#FFFFFF" stroke="#78350F" strokeWidth="2" />
        <Rect x="9" y="13" width="18" height="5" rx="1.5" fill="#6D4C41" />
        <Path d="M27 18 C33 18 33 27 27 27" fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
        <Path d="M15 9 Q17 5 15 3" fill="none" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
        <Path d="M21 9 Q23 5 21 3" fill="none" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
      </G>
    ) : kind === 'tea' ? (
      <G>
        <Rect x="10" y="11" width="19" height="23" rx="4" fill="#FEF08A" stroke="#0F766E" strokeWidth="2" />
        <Rect x="12" y="16" width="15" height="16" rx="2" fill="#F59E0B" opacity={0.7} />
        <Rect x="14" y="18" width="5" height="5" rx="1" fill="#E0F2FE" />
        <Line x1="22" y1="16" x2="29" y2="5" stroke="#0F766E" strokeWidth="2.4" strokeLinecap="round" />
      </G>
    ) : (
      <G>
        <Rect x="10" y="12" width="19" height="22" rx="4" fill="#FED7AA" stroke="#C2410C" strokeWidth="2" />
        <Rect x="12" y="16" width="15" height="16" rx="2" fill="#F97316" />
        <Circle cx="28" cy="12" r="4.5" fill="#FACC15" stroke="#EA580C" strokeWidth="1.2" />
        <Line x1="19" y1="16" x2="14" y2="5" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
      </G>
    )}
  </Svg>
));

const MiniSnackSvg: React.FC<{ kind: SnackKind; size?: number }> = memo(({ kind, size = 34 }) => (
  <Svg width={size} height={size} viewBox="0 0 40 40">
    {kind === 'croissant' ? (
      <G>
        <Ellipse cx="20" cy="29" rx="15" ry="3.5" fill="#E2E8F0" />
        <Path d="M7 26 Q20 10 33 26 Q20 21 7 26 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
      </G>
    ) : kind === 'muffin' ? (
      <G>
        <Polygon points="12,21 28,21 25,33 15,33" fill="#B45309" />
        <Path d="M9 21 C9 10 31 10 31 21 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.6" />
        <Circle cx="16" cy="16" r="1.8" fill="#BAE6FD" />
        <Circle cx="24" cy="17" r="1.8" fill="#BAE6FD" />
      </G>
    ) : kind === 'donut' ? (
      <G>
        <Circle cx="20" cy="21" r="12" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
        <Circle cx="20" cy="20" r="10.5" fill="#F472B6" />
        <Circle cx="20" cy="21" r="4" fill="#FFFFFF" />
      </G>
    ) : (
      <G>
        <Circle cx="20" cy="20" r="11" fill="none" stroke="#94A3B8" strokeWidth="2.2" />
        <Line x1="13" y1="27" x2="27" y2="13" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
      </G>
    )}
  </Svg>
));

// ============================================================
// INTERACTIVE HANDS-ON CAFE STAGE (Every Object Responds to Touch!)
// ============================================================
interface InteractiveCafeStageProps {
  step: number;
  order: OrderState;
  pouring: DrinkKind;
  bellGlow: boolean;
  cardApproved: boolean;
  onTapBell: () => void;
  onPourDrink: (drink: Exclude<DrinkKind, 'none'>) => void;
  onPickSize: (size: SizeKind) => void;
  onPickSnack: (snack: SnackKind) => void;
  onPickDine: (dine: Exclude<DineKind, 'unset'>) => void;
  onTapCardReader: () => void;
  onSpeakScenePhrase: (phrase: string) => void;
}

const InteractiveCafeStage: React.FC<InteractiveCafeStageProps> = memo(({
  step,
  order,
  pouring,
  bellGlow,
  cardApproved,
  onTapBell,
  onPourDrink,
  onPickSize,
  onPickSnack,
  onPickDine,
  onTapCardReader,
  onSpeakScenePhrase,
}) => {
  const cupHeight = order.size === 'large' ? 40 : order.size === 'medium' ? 32 : 25;
  const cupW = order.size === 'large' ? 34 : order.size === 'medium' ? 30 : 26;
  const cupY = 166 - cupHeight;
  const total = computeTotal(order);

  const streamColor =
    pouring === 'coffee' ? '#6D4C41' : pouring === 'tea' ? '#F59E0B' : pouring === 'juice' ? '#EA580C' : '';

  return (
    <Svg width="100%" height={214} viewBox="0 0 340 214">
      {/* Cafe Interior Backdrop */}
      <Rect width="340" height="214" rx="14" fill="#FFFBEB" />
      <Line x1="76" y1="0" x2="76" y2="14" stroke="#78350F" strokeWidth="2" />
      <Polygon points="65,14 87,14 93,24 59,24" fill="#F59E0B" />
      <Line x1="264" y1="0" x2="264" y2="14" stroke="#78350F" strokeWidth="2" />
      <Polygon points="253,14 275,14 281,24 247,24" fill="#F59E0B" />

      {/* Left Interactive Beverage Bar (3 Tappable Dispensers!) */}
      <G>
        <Rect
          x="10"
          y="32"
          width="112"
          height="78"
          rx="8"
          fill="#E2E8F0"
          stroke={step === 1 ? '#0F766E' : '#64748B'}
          strokeWidth={step === 1 ? 2.4 : 1.6}
        />
        <Rect x="14" y="36" width="104" height="16" rx="4" fill="#1E293B" />
        <SvgText x="66" y="47" fontSize="8" fontWeight="bold" fill="#FDE047" textAnchor="middle">
          {step === 1 ? 'TAP A DRINK TO POUR' : 'DRINK STATION'}
        </SvgText>

        {/* Dispenser 1: Hot Coffee */}
        <G onPress={() => (step === 1 ? onPourDrink('coffee') : onSpeakScenePhrase('hot coffee'))}>
          <Rect
            x="16"
            y="56"
            width="29"
            height="46"
            rx="5"
            fill={order.drink === 'coffee' ? '#FEF3C7' : '#FFFFFF'}
            stroke={order.drink === 'coffee' ? '#92400E' : '#94A3B8'}
            strokeWidth={order.drink === 'coffee' ? 2 : 1.4}
          />
          <Rect x="22" y="64" width="16" height="18" rx="3" fill="#6D4C41" />
          <SvgText x="30.5" y="95" fontSize="7" fontWeight="bold" fill="#451A03" textAnchor="middle">
            Coffee
          </SvgText>
        </G>

        {/* Dispenser 2: Iced Tea */}
        <G onPress={() => (step === 1 ? onPourDrink('tea') : onSpeakScenePhrase('iced tea'))}>
          <Rect
            x="51"
            y="56"
            width="29"
            height="46"
            rx="5"
            fill={order.drink === 'tea' ? '#E0F2FE' : '#FFFFFF'}
            stroke={order.drink === 'tea' ? '#0F766E' : '#94A3B8'}
            strokeWidth={order.drink === 'tea' ? 2 : 1.4}
          />
          <Rect x="57" y="64" width="16" height="18" rx="3" fill="#F59E0B" />
          <Rect x="60" y="67" width="6" height="6" rx="1" fill="#BAE6FD" />
          <SvgText x="65.5" y="95" fontSize="7" fontWeight="bold" fill="#0F766E" textAnchor="middle">
            Tea
          </SvgText>
        </G>

        {/* Dispenser 3: Orange Juice */}
        <G onPress={() => (step === 1 ? onPourDrink('juice') : onSpeakScenePhrase('orange juice'))}>
          <Rect
            x="86"
            y="56"
            width="30"
            height="46"
            rx="5"
            fill={order.drink === 'juice' ? '#FFEDD5' : '#FFFFFF'}
            stroke={order.drink === 'juice' ? '#EA580C' : '#94A3B8'}
            strokeWidth={order.drink === 'juice' ? 2 : 1.4}
          />
          <Circle cx="101" cy="73" r="8" fill="#F97316" />
          <SvgText x="101" y="95" fontSize="7" fontWeight="bold" fill="#9A3412" textAnchor="middle">
            Juice
          </SvgText>
        </G>
      </G>

      {/* Center Barista Maya Behind Counter */}
      <G onPress={onTapBell}>
        <Circle cx="170" cy="48" r="17" fill="#E6B89C" />
        <Path d="M153 46 C153 28 187 28 187 46 Z" fill="#1F2937" />
        <Circle cx="164" cy="48" r="2" fill="#171714" />
        <Circle cx="176" cy="48" r="2" fill="#171714" />
        <Path
          d={order.greeted ? 'M163 54 Q170 60 177 54' : 'M165 55 Q170 57 175 55'}
          fill="none"
          stroke="#7C4F38"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <Path d="M142 110 C144 74 196 74 198 110 Z" fill="#0F766E" />
        <Rect x="158" y="84" width="24" height="19" rx="3" fill="#FFFFFF" opacity={0.22} />
        {order.greeted ? (
          <Path d="M196 86 Q207 72 204 60" fill="none" stroke="#E6B89C" strokeWidth="5" strokeLinecap="round" />
        ) : null}
      </G>

      {/* Right Glass Bakery Display Case (3 Tappable Treats!) */}
      <G>
        <Rect
          x="218"
          y="32"
          width="112"
          height="78"
          rx="8"
          fill="#F0F9FF"
          stroke={step === 3 ? '#D97706' : '#64748B'}
          strokeWidth={step === 3 ? 2.4 : 1.6}
        />
        <Rect x="222" y="36" width="104" height="16" rx="4" fill="#78350F" />
        <SvgText x="274" y="47" fontSize="8" fontWeight="bold" fill="#FEF3C7" textAnchor="middle">
          {step === 3 ? 'TAP A PASTRY (+$2)' : 'BAKERY CASE $2'}
        </SvgText>

        {/* Croissant */}
        <G onPress={() => (step === 3 ? onPickSnack('croissant') : onSpeakScenePhrase('warm croissant'))}>
          <Rect
            x="224"
            y="56"
            width="31"
            height="46"
            rx="5"
            fill={order.snack === 'croissant' ? '#FEF3C7' : '#FFFFFF'}
            stroke={order.snack === 'croissant' ? '#D97706' : '#CBD5E1'}
            strokeWidth={order.snack === 'croissant' ? 2 : 1.3}
          />
          <Path d="M229 79 Q239.5 64 250 79 Q239.5 74 229 79 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.4" />
          <SvgText x="239.5" y="95" fontSize="5.8" fontWeight="bold" fill="#78350F" textAnchor="middle">
            Croissant
          </SvgText>
        </G>

        {/* Blueberry Muffin */}
        <G onPress={() => (step === 3 ? onPickSnack('muffin') : onSpeakScenePhrase('blueberry muffin'))}>
          <Rect
            x="259"
            y="56"
            width="31"
            height="46"
            rx="5"
            fill={order.snack === 'muffin' ? '#EDE9FE' : '#FFFFFF'}
            stroke={order.snack === 'muffin' ? '#7C3AED' : '#CBD5E1'}
            strokeWidth={order.snack === 'muffin' ? 2 : 1.3}
          />
          <Polygon points="269,76 280,76 278,84 271,84" fill="#B45309" />
          <Path d="M266 76 C266 66 283 66 283 76 Z" fill="#7C3AED" />
          <SvgText x="274.5" y="95" fontSize="6.5" fontWeight="bold" fill="#4C1D95" textAnchor="middle">
            Muffin
          </SvgText>
        </G>

        {/* Glazed Donut */}
        <G onPress={() => (step === 3 ? onPickSnack('donut') : onSpeakScenePhrase('glazed donut'))}>
          <Rect
            x="294"
            y="56"
            width="31"
            height="46"
            rx="5"
            fill={order.snack === 'donut' ? '#FCE7F3' : '#FFFFFF'}
            stroke={order.snack === 'donut' ? '#BE185D' : '#CBD5E1'}
            strokeWidth={order.snack === 'donut' ? 2 : 1.3}
          />
          <Circle cx="309.5" cy="74" r="8.5" fill="#F472B6" stroke="#9D174D" strokeWidth="1.2" />
          <Circle cx="309.5" cy="74" r="3" fill="#FFFFFF" />
          <SvgText x="309.5" y="95" fontSize="6.5" fontWeight="bold" fill="#831843" textAnchor="middle">
            Donut
          </SvgText>
        </G>
      </G>

      {/* Pouring Liquid Animation Stream */}
      {pouring !== 'none' ? (
        <Line x1="125" y1="102" x2="125" y2={cupY + 4} stroke={streamColor} strokeWidth="6" strokeLinecap="round" />
      ) : null}

      {/* Wooden Cafe Countertop */}
      <Rect y="110" width="340" height="104" fill="#D97706" />
      <Rect y="110" width="340" height="8" fill="#92400E" />

      {/* Interactive Service Bell on Left Counter */}
      <G onPress={onTapBell}>
        <Rect
          x="16"
          y="150"
          width="38"
          height="24"
          rx="6"
          fill={bellGlow ? '#FEF08A' : '#78350F'}
          stroke={step === 0 ? '#FDE047' : '#92400E'}
          strokeWidth={step === 0 ? 2.4 : 1.2}
        />
        <Path d="M23 163 A12 11 0 0 1 47 163 Z" fill="#FACC15" stroke="#92400E" strokeWidth="1.5" />
        <Circle cx="35" cy="151.5" r="2" fill="#FFFFFF" />
        <SvgText x="35" y="171" fontSize="6.5" fontWeight="bold" fill={bellGlow ? '#78350F' : '#FEF3C7'} textAnchor="middle">
          BELL
        </SvgText>
      </G>

      {/* Live Interactive Serving Tray (Drink + Snack + Size) */}
      <Rect x="72" y="164" width="166" height="12" rx="6" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />

      {/* Interactive Drink Cup on Tray (Tap in Step 2 to Cycle Sizes!) */}
      <G
        onPress={() => {
          if (step === 2) {
            const nextSz: SizeKind =
              order.size === 'small' ? 'medium' : order.size === 'medium' ? 'large' : 'small';
            onPickSize(nextSz);
          } else if (order.drink !== 'none') {
            onSpeakScenePhrase(formatDrinkLabel(order));
          }
        }}
      >
        {order.drink === 'coffee' ? (
          <G>
            <Rect x={125 - cupW / 2} y={cupY} width={cupW} height={cupHeight} rx="5" fill="#FFFFFF" stroke="#78350F" strokeWidth="2.2" />
            <Rect x={125 - cupW / 2} y={cupY} width={cupW} height="7" rx="2" fill="#6D4C41" />
            <Path d={`M${125 + cupW / 2} ${cupY + 8} C${135 + cupW / 2} ${cupY + 8} ${135 + cupW / 2} ${cupY + 20} ${125 + cupW / 2} ${cupY + 20}`} fill="none" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
            <SvgText x="125" y={cupY + cupHeight / 2 + 6} fontSize="8" fontWeight="bold" fill="#78350F" textAnchor="middle">
              {order.size.toUpperCase()[0]}
            </SvgText>
          </G>
        ) : order.drink === 'tea' ? (
          <G>
            <Rect x={125 - cupW / 2} y={cupY} width={cupW} height={cupHeight} rx="5" fill="#FEF08A" stroke="#0F766E" strokeWidth="2" />
            <Rect x={125 - cupW / 2 + 3} y={cupY + 7} width={cupW - 6} height={cupHeight - 9} rx="3" fill="#F59E0B" opacity={0.65} />
            <Line x1="130" y1={cupY + 10} x2="140" y2={cupY - 9} stroke="#0F766E" strokeWidth="2.8" strokeLinecap="round" />
            <SvgText x="125" y={cupY + cupHeight / 2 + 6} fontSize="8" fontWeight="bold" fill="#0F766E" textAnchor="middle">
              {order.size.toUpperCase()[0]}
            </SvgText>
          </G>
        ) : order.drink === 'juice' ? (
          <G>
            <Rect x={125 - cupW / 2} y={cupY} width={cupW} height={cupHeight} rx="5" fill="#FED7AA" stroke="#C2410C" strokeWidth="2" />
            <Rect x={125 - cupW / 2 + 3} y={cupY + 7} width={cupW - 6} height={cupHeight - 9} rx="3" fill="#F97316" />
            <Circle cx={125 + cupW / 2} cy={cupY + 2} r="6" fill="#FACC15" stroke="#EA580C" strokeWidth="1.4" />
            <SvgText x="125" y={cupY + cupHeight / 2 + 6} fontSize="8" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
              {order.size.toUpperCase()[0]}
            </SvgText>
          </G>
        ) : (
          <SvgText x="125" y="159" fontSize="9" fontWeight="bold" fill="#92400E" textAnchor="middle">
            Empty Tray
          </SvgText>
        )}
      </G>

      {/* Chosen Pastry on Tray Plate */}
      {order.snack !== 'none' ? (
        <G onPress={() => onSpeakScenePhrase(order.snack)}>
          <Ellipse cx="196" cy="162" rx="26" ry="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          {order.snack === 'croissant' ? (
            <Path d="M176 159 Q196 138 216 159 Q196 153 176 159 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
          ) : order.snack === 'muffin' ? (
            <G>
              <Polygon points="184,149 208,149 204,160 188,160" fill="#B45309" />
              <Path d="M180 149 C180 134 212 134 212 149 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.6" />
            </G>
          ) : (
            <G>
              <Circle cx="196" cy="152" r="11" fill="#F472B6" stroke="#9D174D" strokeWidth="1.6" />
              <Circle cx="196" cy="152" r="4" fill="#FFFFFF" />
            </G>
          )}
        </G>
      ) : null}

      {/* Interactive Dine-in Table Marker vs Takeaway Bag */}
      <G onPress={() => (step === 4 ? onPickDine(order.dine === 'togo' ? 'here' : 'togo') : null)}>
        {order.dine === 'togo' ? (
          <G>
            <Rect x="252" y="128" width="32" height="36" rx="4" fill="#FDE68A" stroke="#78350F" strokeWidth="2" />
            <Path d="M261 128 C261 119 275 119 275 128" fill="none" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
            <SvgText x="268" y="150" fontSize="7" fontWeight="bold" fill="#78350F" textAnchor="middle">
              TO GO
            </SvgText>
          </G>
        ) : (
          <G>
            <Rect
              x="252"
              y="142"
              width="32"
              height="24"
              rx="4"
              fill={order.dine === 'here' ? '#0F766E' : '#F1F5F9'}
              stroke="#475569"
              strokeWidth="1.6"
            />
            <SvgText x="268" y="157" fontSize="7" fontWeight="bold" fill={order.dine === 'here' ? '#FFFFFF' : '#334155'} textAnchor="middle">
              HERE
            </SvgText>
          </G>
        )}
      </G>

      {/* Interactive Card Reader POS Terminal on Right Counter */}
      <G onPress={() => (step === 4 ? onTapCardReader() : null)}>
        <Rect
          x="292"
          y="124"
          width="38"
          height="46"
          rx="6"
          fill="#1E293B"
          stroke={step === 4 ? '#38BDF8' : '#475569'}
          strokeWidth={step === 4 ? 2.2 : 1.5}
        />
        <Rect x="297" y="129" width="28" height="17" rx="3" fill={cardApproved ? '#16A34A' : '#0EA5E9'} />
        <SvgText x="311" y="140" fontSize="7.5" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
          {cardApproved ? 'PAID!' : total > 0 ? `$${total}` : 'POS'}
        </SvgText>
        <SvgText x="311" y="162" fontSize="6.5" fontWeight="bold" fill="#CBD5E1" textAnchor="middle">
          TAP CARD
        </SvgText>
      </G>

      {/* Bottom Live Receipt / Total Bar */}
      <Rect x="16" y="182" width="308" height="22" rx="11" fill="#78350F" />
      <SvgText x="170" y="196" fontSize="9.5" fontWeight="bold" fill="#FEF3C7" textAnchor="middle">
        {order.drink === 'none'
          ? 'Your Tray: Empty · Interact with Maya & the Counter!'
          : `Tray: ${formatDrinkLabel(order)}${order.snack !== 'none' ? ` + ${order.snack}` : ''} · Total $${total}`}
      </SvgText>
    </Svg>
  );
});

const INITIAL_ORDER: OrderState = {
  greeted: false,
  drink: 'none',
  size: 'small',
  snack: 'none',
  dine: 'unset',
  pay: 'unset',
  cashTendered: 0,
};

interface CafeSimulationProps {
  onFinish: () => void;
  onPracticeInChat?: (phrase: string) => void;
}

export const CafeSimulation: React.FC<CafeSimulationProps> = ({
  onFinish,
  onPracticeInChat,
}) => {
  const { sourceLang, showNativeHints, t } = useI18n();
  const loc = sourceLang !== 'en' && showNativeHints ? CAFE_LOCALES[sourceLang] ?? null : null;
  const activeStepLabels = loc ? loc.stepLabels : STEP_LABELS;

  const [step, setStep] = useState(0);
  const [order, setOrder] = useState<OrderState>(INITIAL_ORDER);
  const [slowVoice, setSlowVoice] = useState(false);
  const [pouring, setPouring] = useState<DrinkKind>('none');
  const [bellGlow, setBellGlow] = useState(false);
  const [cardApproved, setCardApproved] = useState(false);
  const [cashMode, setCashMode] = useState(false);
  const [cashAdded, setCashAdded] = useState(0);
  const [youSaidLine, setYouSaidLine] = useState('Ring the counter bell or tap a greeting to begin.');
  const [history, setHistory] = useState<DialogueLine[]>([
    { id: 'b-0', speaker: 'barista', text: 'Good morning! Welcome to Sunny Cafe! Ring the bell when you are ready.' },
  ]);

  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pourTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stageScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
      if (pourTimerRef.current) clearTimeout(pourTimerRef.current);
    };
  }, []);

  const voiceRate = slowVoice ? 0.84 : 0.98;
  const total = computeTotal(order);
  const lastBaristaLine =
    [...history].reverse().find((h) => h.speaker === 'barista')?.text ?? '';

  const pulseStage = () => {
    Animated.sequence([
      Animated.timing(stageScale, { toValue: 1.025, duration: 85, useNativeDriver: true }),
      Animated.spring(stageScale, { toValue: 1, useNativeDriver: true }),
    ]).start();
  };

  const commitTurn = (youText: string, baristaText: string, nextStepVal: number) => {
    setYouSaidLine(youText);
    setHistory((prev) => [...prev, { id: `u-${step}-${Date.now()}`, speaker: 'you', text: youText }]);
    setStep(nextStepVal);
    speakText(youText, { rate: voiceRate });

    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    replyTimerRef.current = setTimeout(() => {
      setHistory((prev) => [...prev, { id: `b-${nextStepVal}-${Date.now()}`, speaker: 'barista', text: baristaText }]);
      if (nextStepVal >= 5) {
        playSuccessChime();
        onFinish();
      }
      speakText(baristaText, { rate: voiceRate });
    }, 520);
  };

  // Step 0: Ring Bell / Greet Maya
  const handleGreet = (phrase = 'Hi Maya! Good morning!') => {
    if (step !== 0) return;
    tapHaptic('success');
    playNoteTone(659.25);
    pulseStage();
    setBellGlow(true);
    setOrder((prev) => ({ ...prev, greeted: true }));
    commitTurn(phrase, 'Nice to see you! Tap the coffee machine, tea, or juice to pour your drink.', 1);
  };

  // Step 1: Pour Drink from Dispenser
  const handlePourDrink = (drink: Exclude<DrinkKind, 'none'>) => {
    if (step !== 1) return;
    tapHaptic('success');
    playNoteTone(drink === 'coffee' ? 440 : drink === 'tea' ? 523.25 : 587.33);
    pulseStage();
    setPouring(drink);
    if (pourTimerRef.current) clearTimeout(pourTimerRef.current);
    pourTimerRef.current = setTimeout(() => setPouring('none'), 550);

    setOrder((prev) => ({ ...prev, drink }));
    const phrase =
      drink === 'coffee'
        ? 'Could I have a hot coffee, please?'
        : drink === 'tea'
        ? 'I would love an iced tea, please.'
        : 'Fresh orange juice, please!';
    commitTurn(phrase, 'Pouring it fresh! Now tap Small, Medium, or Large cup size.', 2);
  };

  // Step 2: Live Cup Resizer
  const handlePickSize = (size: SizeKind) => {
    if (step !== 2) return;
    tapHaptic('light');
    playNoteTone(size === 'large' ? 659.25 : size === 'medium' ? 587.33 : 523.25);
    setOrder((prev) => ({ ...prev, size }));
    const previewPhrase = `Let me check the ${size} cup size.`;
    setYouSaidLine(previewPhrase);
  };

  const handleConfirmSize = () => {
    if (step !== 2) return;
    tapHaptic('success');
    pulseStage();
    const sizeLabel = order.size;
    commitTurn(
      `Make it a ${sizeLabel} size, please!`,
      `One ${formatDrinkLabel(order)} ready! Pick a pastry from the bakery case or tap Just the Drink.`,
      3,
    );
  };

  // Step 3: Pick Pastry from Bakery Case
  const handlePickSnack = (snack: SnackKind) => {
    if (step !== 3) return;
    tapHaptic('success');
    playNoteTone(snack === 'none' ? 493.88 : 659.25);
    pulseStage();
    const updated = { ...order, snack };
    setOrder(updated);
    const nextTotal = computeTotal(updated);
    const phrase =
      snack === 'none'
        ? 'No pastry, thank you. Just the drink.'
        : `I would like a warm ${snack} too, please!`;
    commitTurn(
      phrase,
      `Your total is $${nextTotal}. Choose For Here or To Go, then tap Card or Cash to pay!`,
      4,
    );
  };

  // Step 4: Dine Choice & Interactive Checkout
  const handlePickDine = (dine: Exclude<DineKind, 'unset'>) => {
    if (step !== 4) return;
    tapHaptic('light');
    playNoteTone(523.25);
    setOrder((prev) => ({ ...prev, dine }));
    setYouSaidLine(dine === 'here' ? 'For here at a table, please.' : 'To go in a bag, please.');
    speakText(dine === 'here' ? 'For here, please.' : 'To go, please.', { rate: voiceRate });
  };

  const ensureDineSelected = (nextOrder: OrderState): OrderState =>
    nextOrder.dine === 'unset' ? { ...nextOrder, dine: 'here' } : nextOrder;

  const handlePayByCard = () => {
    if (step !== 4) return;
    tapHaptic('success');
    playNoteTone(783.99);
    pulseStage();
    setCardApproved(true);
    const finalOrder = ensureDineSelected({ ...order, pay: 'card' });
    setOrder(finalOrder);
    const dineTxt = finalOrder.dine === 'togo' ? 'To go' : 'For here';
    commitTurn(
      `${dineTxt}, please! Paying $${computeTotal(finalOrder)} by card.`,
      `Card approved! Here is your ${formatDrinkLabel(finalOrder)}${finalOrder.snack !== 'none' ? ` and ${finalOrder.snack}` : ''}. Enjoy Sunny Cafe!`,
      5,
    );
  };

  const handleAddCash = (bill: number) => {
    if (step !== 4) return;
    tapHaptic('light');
    playNoteTone(587.33);
    const nextSum = cashAdded + bill;
    setCashAdded(nextSum);
    setYouSaidLine(`Here is $${nextSum} in cash.`);
  };

  const handleCompleteCash = () => {
    if (step !== 4 || cashAdded < total) return;
    tapHaptic('success');
    pulseStage();
    const change = cashAdded - total;
    const finalOrder = ensureDineSelected({ ...order, pay: 'cash', cashTendered: cashAdded });
    setOrder(finalOrder);
    const dineTxt = finalOrder.dine === 'togo' ? 'To go' : 'For here';
    const reply =
      change > 0
        ? `Thank you for $${cashAdded}! Here is your $${change} change and your ${formatDrinkLabel(finalOrder)}. Enjoy!`
        : `Exact change, awesome! Enjoy your ${formatDrinkLabel(finalOrder)}!`;
    commitTurn(`${dineTxt}, please! Here is $${cashAdded} cash.`, reply, 5);
  };

  const resetSim = () => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    if (pourTimerRef.current) clearTimeout(pourTimerRef.current);
    tapHaptic('light');
    setStep(0);
    setOrder(INITIAL_ORDER);
    setPouring('none');
    setBellGlow(false);
    setCardApproved(false);
    setCashMode(false);
    setCashAdded(0);
    setYouSaidLine('Ring the counter bell or tap a greeting to begin.');
    setHistory([
      { id: 'b-0', speaker: 'barista', text: 'Good morning! Welcome to Sunny Cafe! Ring the bell when you are ready.' },
    ]);
  };

  const completed = step >= 5;
  const nativeStepGuide = loc
    ? step === 0
      ? loc.initialPromptNative
      : step === 1
      ? loc.baristaGuides.afterGreet
      : step === 2
      ? loc.baristaGuides.afterDrink
      : step === 3
      ? loc.baristaGuides.afterSize
      : step === 4
      ? loc.baristaGuides.afterSnack
      : loc.baristaGuides.done
    : null;
  const shareSummary = `At Sunny Cafe interactive sim, I poured a ${formatDrinkLabel(order)}${
    order.snack !== 'none' ? ` with a ${order.snack}` : ''
  }!`;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Progress Stepper + Voice Speed */}
      <View style={[styles.rowBetween, { flexWrap: 'wrap' }]}>
        <Text style={[ui.kicker, { flex: 1, flexShrink: 1 }]}>
          {completed
            ? loc
              ? loc.stepLabels[5].toUpperCase()
              : 'ORDER COMPLETE'
            : `${t('interactiveSimTitle').toUpperCase()} · ${activeStepLabels[step].toUpperCase()}`}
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
              speakText(lastBaristaLine, { rate: voiceRate });
            }}
          >
            <IconVolume size={14} color={COLORS.town} />
            <Text style={styles.hearTxt}>{t('hear')}</Text>
          </Pressable>
        </View>
      </View>

      {/* 6-Stage Mini Timeline Pills */}
      <View style={styles.stepperRow}>
        {activeStepLabels.map((label, idx) => {
          const active = idx === step;
          const done = idx < step;
          return (
            <View
              key={label}
              style={[
                styles.stepPill,
                done && styles.stepPillDone,
                active && styles.stepPillActive,
              ]}
            >
              <Text
                style={[
                  styles.stepPillTxt,
                  done && { color: COLORS.foundations },
                  active && styles.stepPillTxtActive,
                ]}
              >
                {label}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Interactive Touchable SVG Cafe Stage */}
      <Animated.View style={[styles.stageWrap, { transform: [{ scale: stageScale }] }]}>
        <InteractiveCafeStage
          step={step}
          order={order}
          pouring={pouring}
          bellGlow={bellGlow}
          cardApproved={cardApproved}
          onTapBell={() => handleGreet('Hi Maya! Good morning!')}
          onPourDrink={handlePourDrink}
          onPickSize={handlePickSize}
          onPickSnack={handlePickSnack}
          onPickDine={handlePickDine}
          onTapCardReader={handlePayByCard}
          onSpeakScenePhrase={(phrase) => {
            tapHaptic('light');
            speakText(phrase, { rate: voiceRate });
          }}
        />
      </Animated.View>

      {/* Live Dialogue Pair: Barista Maya + What You Say */}
      <View style={styles.dialogueGrid}>
        <View style={styles.baristaCard}>
          <View style={styles.rowBetween}>
            <Text style={styles.baristaName}>{loc ? loc.roleTitle : 'MAYA · BARISTA'}</Text>
            <Pressable onPress={() => speakText(lastBaristaLine, { rate: voiceRate })} hitSlop={8}>
              <IconVolume size={15} color={COLORS.foundations} />
            </Pressable>
          </View>
          <Text style={styles.baristaLine}>{lastBaristaLine}</Text>
          {nativeStepGuide ? (
            <Text style={styles.nativeGuideTxt}>{nativeStepGuide}</Text>
          ) : null}
        </View>

        <Pressable
          onPress={() => {
            tapHaptic('light');
            speakText(youSaidLine, { rate: voiceRate });
          }}
          style={styles.youCard}
        >
          <View style={styles.rowBetween}>
            <Text style={styles.youName}>{loc ? loc.youSpeakLabel : 'YOU SPEAK'}</Text>
            <IconVolume size={14} color={COLORS.town} />
          </View>
          <Text style={styles.youLine}>"{youSaidLine}"</Text>
        </Pressable>
      </View>

      {/* Interactive Station Deck Matched to Current Step */}
      {step === 0 ? (
        <View style={styles.deckCard}>
          <Text style={styles.choosePrompt}>
            {loc ? loc.actionPrompts.step0 : 'ACTION: RING THE COUNTER BELL OR PICK A GREETING'}
          </Text>
          <View style={styles.tileRow}>
            <Pressable
              onPress={() => handleGreet('Hi Maya! Good morning!')}
              style={({ pressed }) => [styles.actionTile, pressed && styles.tilePressed]}
            >
              <Text style={styles.tileTitle}>
                {loc ? loc.greetCards[0].title : 'Ring Bell & Say Hi'}
              </Text>
              <Text style={styles.tileSub}>"Hi Maya! Good morning!"</Text>
            </Pressable>
            <Pressable
              onPress={() => handleGreet('Hello! I am ready to order, please.')}
              style={({ pressed }) => [styles.actionTile, pressed && styles.tilePressed]}
            >
              <Text style={styles.tileTitle}>
                {loc ? loc.greetCards[1].title : 'Ready to Order'}
              </Text>
              <Text style={styles.tileSub}>"Hello! Ready to order, please."</Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      {step === 1 ? (
        <View style={styles.deckCard}>
          <Text style={styles.choosePrompt}>
            {loc ? loc.actionPrompts.step1 : 'ACTION: TAP A STATION ABOVE OR BELOW TO POUR ($3-$5)'}
          </Text>
          <View style={styles.tileRow}>
            {(
              [
                { kind: 'coffee' as const, label: 'Hot Coffee' },
                { kind: 'tea' as const, label: 'Iced Tea' },
                { kind: 'juice' as const, label: 'Orange Juice' },
              ]
            ).map((d) => (
              <Pressable
                key={d.kind}
                onPress={() => handlePourDrink(d.kind)}
                style={({ pressed }) => [styles.visualBtn, pressed && styles.tilePressed]}
              >
                <MiniDrinkSvg kind={d.kind} size={36} />
                <Text style={styles.visualBtnLabel}>{d.label}</Text>
                {loc ? <Text style={styles.nativeMiniTxt}>{loc.drinks[d.kind].native}</Text> : null}
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      {step === 2 ? (
        <View style={styles.deckCard}>
          <Text style={styles.choosePrompt}>
            {loc ? loc.actionPrompts.step2 : 'ACTION: TAP CUP TO TEST SIZE, THEN CONFIRM'}
          </Text>
          <View style={styles.tileRow}>
            {(
              [
                { sz: 'small' as const, label: 'Small · $3', iconSize: 24 },
                { sz: 'medium' as const, label: 'Medium · $4', iconSize: 30 },
                { sz: 'large' as const, label: 'Large · $5', iconSize: 36 },
              ]
            ).map((item) => {
              const selected = order.size === item.sz;
              return (
                <Pressable
                  key={item.sz}
                  onPress={() => handlePickSize(item.sz)}
                  style={[
                    styles.visualBtn,
                    selected && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
                  ]}
                >
                  <MiniDrinkSvg kind={order.drink} size={item.iconSize} />
                  <Text style={[styles.visualBtnLabel, selected && { color: COLORS.foundations }]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Pressable onPress={handleConfirmSize} style={[ui.btnPrimary, { width: '100%' }]}>
            <IconCheck size={16} color="#FFFFFF" />
            <Text style={ui.btnPrimaryText}>
              Confirm {order.size.toUpperCase()} ({formatDrinkLabel(order)})
            </Text>
          </Pressable>
        </View>
      ) : null}

      {step === 3 ? (
        <View style={styles.deckCard}>
          <Text style={styles.choosePrompt}>
            {loc ? loc.actionPrompts.step3 : 'ACTION: PICK A PASTRY FROM THE BAKERY CASE (+$2)'}
          </Text>
          <View style={styles.tileRow}>
            {(
              [
                { kind: 'croissant' as const, label: 'Croissant' },
                { kind: 'muffin' as const, label: 'Muffin' },
                { kind: 'donut' as const, label: 'Donut' },
                { kind: 'none' as const, label: 'No Snack' },
              ]
            ).map((s) => (
              <Pressable
                key={s.kind}
                onPress={() => handlePickSnack(s.kind)}
                style={({ pressed }) => [styles.visualBtn, pressed && styles.tilePressed]}
              >
                <MiniSnackSvg kind={s.kind} size={32} />
                <Text style={styles.visualBtnLabel}>{s.label}</Text>
                {loc ? <Text style={styles.nativeMiniTxt}>{loc.snacks[s.kind].native}</Text> : null}
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      {step === 4 ? (
        <View style={styles.deckCard}>
          <Text style={styles.choosePrompt}>
            {loc ? loc.actionPrompts.step4 : `1. FOR HERE OR TO GO · 2. PAY $${total}`}
          </Text>
          <View style={styles.tileRow}>
            <Pressable
              onPress={() => handlePickDine('here')}
              style={[
                styles.dinePill,
                order.dine === 'here' && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
              ]}
            >
              <Text style={styles.dineTxt}>{loc ? loc.dine.here : 'For Here (Table)'}</Text>
            </Pressable>
            <Pressable
              onPress={() => handlePickDine('togo')}
              style={[
                styles.dinePill,
                order.dine === 'togo' && { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
              ]}
            >
              <Text style={styles.dineTxt}>{loc ? loc.dine.togo : 'To Go (Bag)'}</Text>
            </Pressable>
          </View>

          <View style={styles.tileRow}>
            <Pressable
              onPress={handlePayByCard}
              style={[ui.btnPrimary, { flex: 1, backgroundColor: '#0F766E' }]}
            >
              <Text style={ui.btnPrimaryText}>
                {loc ? `${loc.pay.tapCard} ($${total})` : `Tap Card ($${total})`}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                tapHaptic('light');
                setCashMode((m) => !m);
              }}
              style={[ui.btnSecondary, { flex: 1 }]}
            >
              <Text style={ui.btnSecondaryText}>{loc ? loc.pay.payCash : 'Pay with Cash'}</Text>
            </Pressable>
          </View>

          {cashMode ? (
            <View style={styles.cashBox}>
              <Text style={styles.cashHeader}>
                {loc
                  ? `${loc.pay.totalLabel}: $${total} · ${loc.pay.handedLabel}: $${cashAdded} · ${
                      cashAdded >= total
                        ? `${loc.pay.changeLabel}: $${cashAdded - total}`
                        : `${loc.pay.needMoreLabel}: $${total - cashAdded}`
                    }`
                  : `Total: $${total} · Handed Cash: $${cashAdded}${
                      cashAdded >= total ? ` · Change: $${cashAdded - total}` : ` · Need $${total - cashAdded} more`
                    }`}
              </Text>
              <View style={styles.tileRow}>
                {[1, 2, 5, 10].map((bill) => (
                  <Pressable
                    key={bill}
                    onPress={() => handleAddCash(bill)}
                    style={styles.billChip}
                  >
                    <Text style={styles.billTxt}>+${bill}</Text>
                  </Pressable>
                ))}
                {cashAdded > 0 ? (
                  <Pressable
                    onPress={() => setCashAdded(0)}
                    style={[styles.billChip, { backgroundColor: COLORS.subtle, borderColor: COLORS.borderDefault }]}
                  >
                    <Text style={[styles.billTxt, { color: COLORS.inkSecondary }]}>
                      {loc ? loc.pay.clear : 'Clear'}
                    </Text>
                  </Pressable>
                ) : null}
              </View>
              <Pressable
                onPress={handleCompleteCash}
                disabled={cashAdded < total}
                style={[
                  ui.btnPrimary,
                  { width: '100%', opacity: cashAdded >= total ? 1 : 0.45 },
                ]}
              >
                <Text style={ui.btnPrimaryText}>
                  {cashAdded >= total
                    ? loc
                      ? `${loc.pay.handCashBtn} ($${cashAdded})`
                      : `Hand $${cashAdded} Cash`
                    : loc
                    ? `${loc.pay.addMoreBtn} ($${total})`
                    : `Add at least $${total}`}
                </Text>
              </Pressable>
            </View>
          ) : null}
        </View>
      ) : null}

      {completed ? (
        <View style={{ gap: 12 }}>
          <View style={ui.feedbackOk}>
            <IconCheck size={16} color={COLORS.foundations} />
            <Text style={ui.feedbackTextOk}>
              {loc
                ? loc.completeBanner
                : 'Simulation Complete! You ordered and paid cleanly (+50 XP earned).'}
            </Text>
          </View>

          <View style={[ui.card, { gap: 8 }]}>
            <Text style={ui.kicker}>
              {loc ? loc.replayHeading : 'FULL CONVERSATION REPLAY (TAP ANY LINE TO HEAR)'}
            </Text>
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
              <Text style={ui.btnSecondaryText}>
                {loc ? loc.newSimBtn : 'New Simulation'}
              </Text>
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
                <Text style={ui.btnPrimaryText}>
                  {loc ? loc.shareChatBtn : 'Share in Chat'}
                </Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 32, gap: 11 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  topPills: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 0 },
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
  stepperRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  stepPill: {
    flexGrow: 1,
    minWidth: 46,
    paddingHorizontal: 6,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.subtle,
    alignItems: 'center',
  },
  stepPillDone: { backgroundColor: COLORS.foundationsSoft },
  stepPillActive: { backgroundColor: COLORS.foundations },
  stepPillTxt: { fontSize: 10.5, lineHeight: 15, fontWeight: '700', color: COLORS.inkTertiary, textAlign: 'center' },
  stepPillTxtActive: { color: '#FFFFFF' },
  stageWrap: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
  },
  dialogueGrid: { gap: 8 },
  baristaCard: {
    padding: 12,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1.5,
    borderColor: COLORS.foundationsBorder,
    gap: 3,
  },
  baristaName: { flexShrink: 1, fontSize: 10, fontWeight: '800', color: COLORS.foundations, letterSpacing: 0.6 },
  baristaLine: { fontSize: 15, fontWeight: '700', color: COLORS.ink, lineHeight: 21 },
  nativeGuideTxt: { fontSize: 12.5, fontWeight: '600', color: COLORS.foundations, lineHeight: 19, marginTop: 2 },
  youCard: {
    padding: 11,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.townSoft,
    borderWidth: 1,
    borderColor: COLORS.townBorder,
    gap: 2,
  },
  youName: { flexShrink: 1, fontSize: 10, fontWeight: '800', color: COLORS.town, letterSpacing: 0.6 },
  youLine: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  deckCard: {
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 13,
    gap: 10,
  },
  choosePrompt: { fontSize: 10.5, fontWeight: '800', color: COLORS.inkTertiary, letterSpacing: 0.6 },
  tileRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  actionTile: {
    flex: 1,
    minWidth: 132,
    padding: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    gap: 3,
  },
  tilePressed: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  tileTitle: { fontSize: 13.5, fontWeight: '800', color: COLORS.ink },
  tileSub: { fontSize: 11.5, color: COLORS.inkSecondary },
  visualBtn: {
    flex: 1,
    minWidth: 74,
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  visualBtnLabel: { fontSize: 11.5, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  nativeMiniTxt: { fontSize: 10.5, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 15 },
  dinePill: {
    flex: 1,
    minWidth: 116,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
  },
  dineTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  cashBox: {
    padding: 11,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    gap: 9,
  },
  cashHeader: { fontSize: 12, fontWeight: '700', color: COLORS.ink },
  billChip: {
    flex: 1,
    minWidth: 50,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1.5,
    borderColor: COLORS.foundationsBorder,
    alignItems: 'center',
  },
  billTxt: { fontSize: 13, fontWeight: '800', color: COLORS.foundations },
  scriptRow: { padding: 9, borderRadius: RADIUS.md, flexDirection: 'row', gap: 6 },
  scriptMaya: { backgroundColor: COLORS.canvas },
  scriptYou: { backgroundColor: COLORS.foundationsSoft },
  scriptRole: { fontSize: 12, fontWeight: '800', color: COLORS.foundations, minWidth: 42 },
  scriptTxt: { flex: 1, fontSize: 13, color: COLORS.ink, lineHeight: 18 },
  actionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
