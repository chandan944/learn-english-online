import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Polyline,
  Rect,
} from 'react-native-svg';
import { VocabArtwork } from './VocabArtwork';
import type { ModularVocabEntry, VocabCatId, VocabCategorySpec } from '../../data/vocabs/types';
import { COLORS, RADIUS } from '../../theme/tokens';
import { useI18n } from '../../i18n/I18nContext';
import type { SourceLanguage } from '../../i18n/types';
import { STAGE_META_LOCALIZED } from '../../i18n/vocabs/registry.localized';

export interface StageMeta {
  short: string;
  title: string;
  subtitle: string;
  accent: string;
  bg: string;
  border: string;
}

export const VOCAB_STAGE_META: Record<number, StageMeta> = {
  1: { short: 'Basics', title: 'Foundations & People', subtitle: 'Greetings, numbers, clock & family', accent: '#0F766E', bg: '#E6F4F1', border: '#B5DDD5' },
  2: { short: 'Body', title: 'Body & Wellness', subtitle: 'Anatomy, senses & medical care', accent: '#BE123C', bg: '#FCECEF', border: '#F2C2CE' },
  3: { short: 'Home', title: 'Cozy Home & Living', subtitle: 'Rooms, bedroom, bath & chores', accent: '#4D7C0F', bg: '#EEF6E2', border: '#CAE0AA' },
  4: { short: 'Kitchen', title: 'Kitchen & Dining', subtitle: 'Cookware, meals, drinks & sweets', accent: '#C2410C', bg: '#FDF0E6', border: '#F4C9AE' },
  5: { short: 'Market', title: 'Fresh Market & Harvest', subtitle: 'Fruits, veggies, dairy & seafood', accent: '#047857', bg: '#E6F6EE', border: '#B2DFC8' },
  6: { short: 'Style', title: 'Style & Color Studio', subtitle: 'Clothes, wearables & textures', accent: '#0369A1', bg: '#E7F2FA', border: '#B4D6EE' },
  7: { short: 'Town', title: 'Shops, Money & Town', subtitle: 'Markets, banking & city landmarks', accent: '#0F766E', bg: '#E5F5F3', border: '#B2DDD6' },
  8: { short: 'Travel', title: 'Travel & Navigation', subtitle: 'Flights, roads & compass maps', accent: '#1D4ED8', bg: '#EAF1FE', border: '#BFCFFA' },
  9: { short: 'Work', title: 'Work, Office & Campus', subtitle: 'Careers, meetings & study desk', accent: '#6D28D9', bg: '#F2ECFD', border: '#D4C2F8' },
  10: { short: 'Nature', title: 'Tech, Wildlife & Earth', subtitle: 'Devices, animals & sky seasons', accent: '#047857', bg: '#E6F5EE', border: '#B3DEC8' },
  11: { short: 'Play & Art', title: 'Sports, Arts & Craft', subtitle: 'Games, music & workshop tools', accent: '#7C3AED', bg: '#F2EBFE', border: '#D5C3FA' },
  12: { short: 'Cosmos', title: 'Space, Joy & Actions', subtitle: 'Planets, festivals & daily verbs', accent: '#4338CA', bg: '#EBEFFD', border: '#C1C9F7' },
  13: { short: 'World', title: 'World, Time & Daily Facts', subtitle: 'Countries, numbers & descriptions', accent: '#0F766E', bg: '#E6F4F1', border: '#B5DDD5' },
  14: { short: 'Living', title: 'Chores, Phrases & Renting', subtitle: 'Idioms, home care & tools', accent: '#C2410C', bg: '#FDF0E6', border: '#F4C9AE' },
  15: { short: 'People', title: 'Style, Traits & Family', subtitle: 'Appearance, emotions & bonds', accent: '#BE123C', bg: '#FCECEF', border: '#F2C2CE' },
  16: { short: 'Society', title: 'Childhood, Study & Law', subtitle: 'Toys, languages & courts', accent: '#1D4ED8', bg: '#EAF1FE', border: '#BFCFFA' },
  17: { short: 'Cuisine', title: 'Produce, Bakery & Dining', subtitle: 'Ingredients, sweets & menus', accent: '#047857', bg: '#E6F6EE', border: '#B2DFC8' },
  18: { short: 'Careers', title: 'Jobs, Office & Management', subtitle: 'Industries, banking & hiring', accent: '#6D28D9', bg: '#F2ECFD', border: '#D4C2F8' },
  19: { short: 'Journeys', title: 'Traffic, Hotels & Shore', subtitle: 'Driving, sightseeing & camp', accent: '#0369A1', bg: '#E7F2FA', border: '#B4D6EE' },
  20: { short: 'Earth', title: 'Climate, Pets & Wildlife', subtitle: 'Weather, landforms & ocean', accent: '#4D7C0F', bg: '#EEF6E2', border: '#CAE0AA' },
  21: { short: 'Active', title: 'Leisure, Sports & Gear', subtitle: 'Hobbies, matches & venues', accent: '#7C3AED', bg: '#F2EBFE', border: '#D5C3FA' },
  22: { short: 'Culture', title: 'Books, Stage & Media', subtitle: 'Literature, music & TV', accent: '#BE185D', bg: '#FCE7F3', border: '#F5C2DC' },
  23: { short: 'Vitality', title: 'Health, Care & Fitness', subtitle: 'Illness, clinics & workouts', accent: '#0F766E', bg: '#E5F5F3', border: '#B2DDD6' },
  24: { short: 'City Lab', title: 'Town Shops & Tech Lab', subtitle: 'Retail aisles, suburbs & sci', accent: '#4338CA', bg: '#EBEFFD', border: '#C1C9F7' },
};

export function getStageMeta(wave: number, lang: SourceLanguage = 'en'): StageMeta {
  const base = VOCAB_STAGE_META[wave] ?? VOCAB_STAGE_META[1];
  if (lang === 'en') return base;
  const ov = STAGE_META_LOCALIZED[lang]?.[wave];
  if (!ov) return base;
  return { ...base, ...ov };
}

// ============================================================
// UNIQUE PER-LEVEL CONTEXTUAL BACKDROP MOTIF (cat01..cat72)
// ============================================================
type MotifKind =
  | 'sunburst' | 'dial' | 'hearts' | 'pulse' | 'sense' | 'cross'
  | 'gable' | 'ripples' | 'frame' | 'steam' | 'plate' | 'cup_arc'
  | 'leaf' | 'garden_grid' | 'crest' | 'hanger' | 'sparkle' | 'swatches'
  | 'awning' | 'coins' | 'skyline' | 'flight_arc' | 'road' | 'compass'
  | 'badge' | 'chart_grid' | 'ruled' | 'signal' | 'paw_orbit' | 'cloud_rays'
  | 'stadium' | 'staff_notes' | 'cogs' | 'orbit' | 'confetti' | 'motion';

const LEVEL_MOTIF: Record<VocabCatId, MotifKind> = {
  cat01: 'sunburst',
  cat02: 'dial',
  cat03: 'hearts',
  cat04: 'pulse',
  cat05: 'sense',
  cat06: 'cross',
  cat07: 'gable',
  cat08: 'ripples',
  cat09: 'frame',
  cat10: 'steam',
  cat11: 'plate',
  cat12: 'cup_arc',
  cat13: 'leaf',
  cat14: 'garden_grid',
  cat15: 'crest',
  cat16: 'hanger',
  cat17: 'sparkle',
  cat18: 'swatches',
  cat19: 'awning',
  cat20: 'coins',
  cat21: 'skyline',
  cat22: 'flight_arc',
  cat23: 'road',
  cat24: 'compass',
  cat25: 'badge',
  cat26: 'chart_grid',
  cat27: 'ruled',
  cat28: 'signal',
  cat29: 'paw_orbit',
  cat30: 'cloud_rays',
  cat31: 'stadium',
  cat32: 'staff_notes',
  cat33: 'cogs',
  cat34: 'orbit',
  cat35: 'confetti',
  cat36: 'motion',
  cat37: 'compass',
  cat38: 'dial',
  cat39: 'sunburst',
  cat40: 'signal',
  cat41: 'gable',
  cat42: 'cogs',
  cat43: 'hanger',
  cat44: 'sparkle',
  cat45: 'hearts',
  cat46: 'confetti',
  cat47: 'ruled',
  cat48: 'crest',
  cat49: 'garden_grid',
  cat50: 'plate',
  cat51: 'cup_arc',
  cat52: 'badge',
  cat53: 'coins',
  cat54: 'chart_grid',
  cat55: 'road',
  cat56: 'flight_arc',
  cat57: 'ripples',
  cat58: 'cloud_rays',
  cat59: 'paw_orbit',
  cat60: 'leaf',
  cat61: 'motion',
  cat62: 'stadium',
  cat63: 'frame',
  cat64: 'ruled',
  cat65: 'staff_notes',
  cat66: 'signal',
  cat67: 'pulse',
  cat68: 'cross',
  cat69: 'hearts',
  cat70: 'awning',
  cat71: 'skyline',
  cat72: 'orbit',
};

const LevelBackdropSvg: React.FC<{ kind: MotifKind; color: string; size?: number }> = memo(function LevelBackdropSvg({
  kind,
  color,
  size = 64,
}) {
  const renderMotif = () => {
    switch (kind) {
      case 'sunburst':
        return (
          <G opacity={0.28}>
            <Circle cx="32" cy="32" r="21" fill="none" stroke={color} strokeWidth="1.6" strokeDasharray="3,4" />
            <Line x1="32" y1="4" x2="32" y2="9" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Line x1="32" y1="55" x2="32" y2="60" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Line x1="4" y1="32" x2="9" y2="32" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Line x1="55" y1="32" x2="60" y2="32" stroke={color} strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'dial':
        return (
          <G opacity={0.28}>
            <Circle cx="32" cy="32" r="25" fill="none" stroke={color} strokeWidth="1.6" />
            <Circle cx="32" cy="6" r="2" fill={color} />
            <Circle cx="58" cy="32" r="2" fill={color} />
            <Circle cx="32" cy="58" r="2" fill={color} />
            <Circle cx="6" cy="32" r="2" fill={color} />
          </G>
        );
      case 'hearts':
        return (
          <G opacity={0.24}>
            <Circle cx="12" cy="14" r="4" fill={color} />
            <Circle cx="52" cy="16" r="3" fill={color} />
            <Circle cx="50" cy="50" r="4" fill={color} />
            <Circle cx="14" cy="50" r="3" fill={color} />
          </G>
        );
      case 'pulse':
        return (
          <G opacity={0.25}>
            <Circle cx="32" cy="32" r="24" fill="none" stroke={color} strokeWidth="1.5" />
            <Polyline points="4,34 14,34 19,24 25,42 30,29 60,29" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          </G>
        );
      case 'sense':
        return (
          <G opacity={0.26}>
            <Path d="M10 18 Q6 32 10 46" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Path d="M54 18 Q58 32 54 46" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Circle cx="32" cy="32" r="22" fill="none" stroke={color} strokeWidth="1.4" strokeDasharray="4,4" />
          </G>
        );
      case 'cross':
        return (
          <G opacity={0.18}>
            <Rect x="26" y="7" width="12" height="50" rx="4" fill={color} />
            <Rect x="7" y="26" width="50" height="12" rx="4" fill={color} />
          </G>
        );
      case 'gable':
        return (
          <G opacity={0.25}>
            <Polygon points="6,28 32,7 58,28 58,57 6,57" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          </G>
        );
      case 'ripples':
        return (
          <G opacity={0.25}>
            <Path d="M6 48 Q19 42 32 48 T58 48" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Path d="M10 55 Q21 50 32 55 T54 55" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          </G>
        );
      case 'frame':
        return (
          <G opacity={0.24}>
            <Rect x="7" y="7" width="50" height="50" rx="12" fill="none" stroke={color} strokeWidth="1.8" strokeDasharray="5,3" />
          </G>
        );
      case 'steam':
        return (
          <G opacity={0.26}>
            <Path d="M16 14 Q12 9 16 5" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Path d="M48 14 Q44 9 48 5" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Line x1="8" y1="54" x2="56" y2="54" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'plate':
        return (
          <G opacity={0.22}>
            <Circle cx="32" cy="32" r="26" fill="none" stroke={color} strokeWidth="2" />
            <Circle cx="32" cy="32" r="20" fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="2,3" />
          </G>
        );
      case 'cup_arc':
        return (
          <G opacity={0.24}>
            <Path d="M10 22 A25 25 0 0 1 54 22" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Path d="M14 52 Q32 59 50 52" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'leaf':
        return (
          <G opacity={0.24}>
            <Ellipse cx="15" cy="14" rx="7" ry="4" fill={color} transform="rotate(-35 15 14)" />
            <Ellipse cx="50" cy="49" rx="7" ry="4" fill={color} transform="rotate(-35 50 49)" />
          </G>
        );
      case 'garden_grid':
        return (
          <G opacity={0.18}>
            <Line x1="6" y1="48" x2="58" y2="48" stroke={color} strokeWidth="2" />
            <Line x1="12" y1="55" x2="52" y2="55" stroke={color} strokeWidth="2" />
            <Circle cx="52" cy="13" r="5" fill={color} />
          </G>
        );
      case 'crest':
        return (
          <G opacity={0.24}>
            <Polygon points="32,5 56,19 50,51 32,59 14,51 8,19" fill="none" stroke={color} strokeWidth="1.6" />
          </G>
        );
      case 'hanger':
        return (
          <G opacity={0.24}>
            <Path d="M27 11 A5 5 0 1 1 34 15 L54 27 H10 L32 15" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          </G>
        );
      case 'sparkle':
        return (
          <G opacity={0.3}>
            <Polygon points="14,7 16,12 21,14 16,16 14,21 12,16 7,14 12,12" fill={color} />
            <Polygon points="50,45 52,49 56,50 52,52 50,56 48,52 44,50 48,49" fill={color} />
          </G>
        );
      case 'swatches':
        return (
          <G opacity={0.3}>
            <Circle cx="12" cy="12" r="4" fill="#EF4444" />
            <Circle cx="52" cy="12" r="4" fill="#3B82F6" />
            <Circle cx="12" cy="52" r="4" fill="#22C55E" />
            <Circle cx="52" cy="52" r="4" fill="#FACC15" />
          </G>
        );
      case 'awning':
        return (
          <G opacity={0.24}>
            <Polygon points="6,16 14,6 50,6 58,16" fill={color} />
            <Line x1="6" y1="54" x2="58" y2="54" stroke={color} strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'coins':
        return (
          <G opacity={0.22}>
            <Circle cx="32" cy="32" r="25" fill="none" stroke={color} strokeWidth="2.2" strokeDasharray="6,3" />
          </G>
        );
      case 'skyline':
        return (
          <G opacity={0.18}>
            <Rect x="7" y="28" width="12" height="29" rx="2" fill={color} />
            <Rect x="45" y="20" width="12" height="37" rx="2" fill={color} />
          </G>
        );
      case 'flight_arc':
        return (
          <G opacity={0.28}>
            <Path d="M8 48 Q30 10 56 16" fill="none" stroke={color} strokeWidth="1.8" strokeDasharray="4,4" />
          </G>
        );
      case 'road':
        return (
          <G opacity={0.2}>
            <Polygon points="14,58 25,38 39,38 50,58" fill={color} />
          </G>
        );
      case 'compass':
        return (
          <G opacity={0.25}>
            <Circle cx="32" cy="32" r="25" fill="none" stroke={color} strokeWidth="1.6" />
            <Polygon points="32,4 35,10 29,10" fill={color} />
            <Polygon points="32,60 35,54 29,54" fill={color} />
          </G>
        );
      case 'badge':
        return (
          <G opacity={0.2}>
            <Path d="M12 12 H52 V34 C52 46 32 56 32 56 C32 56 12 46 12 34 Z" fill="none" stroke={color} strokeWidth="2" />
          </G>
        );
      case 'chart_grid':
        return (
          <G opacity={0.2}>
            <Line x1="10" y1="16" x2="54" y2="16" stroke={color} strokeWidth="1.2" />
            <Line x1="10" y1="32" x2="54" y2="32" stroke={color} strokeWidth="1.2" />
            <Line x1="10" y1="48" x2="54" y2="48" stroke={color} strokeWidth="1.2" />
          </G>
        );
      case 'ruled':
        return (
          <G opacity={0.22}>
            <Line x1="14" y1="8" x2="14" y2="56" stroke="#EF4444" strokeWidth="1.4" />
            <Line x1="8" y1="50" x2="56" y2="50" stroke={color} strokeWidth="1.4" />
          </G>
        );
      case 'signal':
        return (
          <G opacity={0.26}>
            <Path d="M14 16 Q32 4 50 16" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Path d="M20 22 Q32 13 44 22" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'paw_orbit':
        return (
          <G opacity={0.22}>
            <Circle cx="13" cy="14" r="3" fill={color} />
            <Circle cx="51" cy="14" r="3" fill={color} />
            <Circle cx="12" cy="50" r="3.5" fill={color} />
            <Circle cx="52" cy="50" r="3.5" fill={color} />
          </G>
        );
      case 'cloud_rays':
        return (
          <G opacity={0.26}>
            <Path d="M10 18 Q22 10 34 18 Q46 10 54 18" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Path d="M10 53 Q21 48 32 53 T54 53" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'stadium':
        return (
          <G opacity={0.24}>
            <Ellipse cx="32" cy="32" rx="26" ry="20" fill="none" stroke={color} strokeWidth="1.8" strokeDasharray="5,3" />
          </G>
        );
      case 'staff_notes':
        return (
          <G opacity={0.22}>
            <Line x1="6" y1="22" x2="58" y2="22" stroke={color} strokeWidth="1.2" />
            <Line x1="6" y1="32" x2="58" y2="32" stroke={color} strokeWidth="1.2" />
            <Line x1="6" y1="42" x2="58" y2="42" stroke={color} strokeWidth="1.2" />
          </G>
        );
      case 'cogs':
        return (
          <G opacity={0.22}>
            <Circle cx="32" cy="32" r="24" fill="none" stroke={color} strokeWidth="4" strokeDasharray="6,4" />
          </G>
        );
      case 'orbit':
        return (
          <G opacity={0.26}>
            <Ellipse cx="32" cy="32" rx="26" ry="12" fill="none" stroke={color} strokeWidth="1.6" transform="rotate(-24 32 32)" />
            <Circle cx="52" cy="18" r="2.5" fill={color} />
          </G>
        );
      case 'confetti':
        return (
          <G opacity={0.34}>
            <Circle cx="12" cy="13" r="2.5" fill="#EC4899" />
            <Rect x="48" y="10" width="5" height="5" fill="#FACC15" transform="rotate(20 50 12)" />
            <Circle cx="12" cy="51" r="2.5" fill="#3B82F6" />
            <Circle cx="52" cy="50" r="2.5" fill="#22C55E" />
          </G>
        );
      case 'motion':
        return (
          <G opacity={0.28}>
            <Line x1="6" y1="20" x2="15" y2="20" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
            <Line x1="4" y1="32" x2="12" y2="32" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
            <Line x1="8" y1="44" x2="16" y2="44" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          </G>
        );
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" style={StyleSheet.absoluteFill}>
      {renderMotif()}
    </Svg>
  );
});

export const VocabWordBackdrop: React.FC<{
  catId: VocabCatId;
  color: string;
  size?: number;
}> = memo(function VocabWordBackdrop({ catId, color, size = 64 }) {
  return <LevelBackdropSvg kind={LEVEL_MOTIF[catId] ?? 'sunburst'} color={color} size={size} />;
});

export const VocabLevelArtwork: React.FC<{
  cat: VocabCategorySpec;
  heroEntry?: Pick<ModularVocabEntry, 'id' | 'svg' | 'img'>;
  size?: number;
  isDone?: boolean;
  isNext?: boolean;
}> = memo(function VocabLevelArtwork({ cat, heroEntry, size = 62, isDone, isNext }) {
  const motif = LEVEL_MOTIF[cat.id] ?? 'sunburst';
  return (
    <View
      style={[
        styles.emblemBox,
        {
          width: size,
          height: size,
          backgroundColor: cat.soft,
          borderColor: isNext || isDone ? cat.color : `${cat.color}40`,
        },
      ]}
    >
      <LevelBackdropSvg kind={motif} color={cat.color} size={size} />
      {heroEntry ? (
        <VocabArtwork entry={heroEntry} size={Math.round(size * 0.8)} fallbackSize={Math.round(size * 0.72)} borderRadius={9} />
      ) : null}
    </View>
  );
});

// ============================================================
// 12 UNIQUE SCENIC STAGE PANORAMAS (Right-anchored in banner)
// ============================================================
const StageSceneSvg: React.FC<{ wave: number; accent: string; height?: number }> = memo(function StageSceneSvg({
  wave,
  accent,
}) {
  const renderScene = () => {
    const patternWave = ((wave - 1) % 12) + 1;
    switch (patternWave) {
      case 1: // Foundations & People: sunrise hill, arch door & clock
        return (
          <G>
            <Path d="M0 80 Q90 64 185 75 Q265 82 360 66 V86 H0 Z" fill="#C7E8E2" />
            <Circle cx="305" cy="24" r="14" fill="#FACC15" opacity="0.9" />
            <Circle cx="264" cy="40" r="16" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
            <Line x1="264" y1="40" x2="264" y2="30" stroke="#0F766E" strokeWidth="2.2" strokeLinecap="round" />
            <Line x1="264" y1="40" x2="272" y2="40" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
            <Circle cx="326" cy="54" r="9" fill="#0369A1" />
            <Path d="M312 79 A14 14 0 0 1 340 79 Z" fill="#0369A1" />
          </G>
        );
      case 2: // Body & Wellness: hospital clinic + pulse wave
        return (
          <G>
            <Path d="M0 78 Q120 68 230 76 T360 72 V86 H0 Z" fill="#F9D5DE" />
            <Rect x="282" y="24" width="52" height="54" rx="6" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2" />
            <Rect x="304" y="33" width="8" height="22" rx="2" fill="#BE123C" />
            <Rect x="297" y="40" width="22" height="8" rx="2" fill="#BE123C" />
            <Polyline points="234,56 248,56 254,41 261,65 268,49 278,49" fill="none" stroke="#BE123C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 3: // Cozy Home & Living: warm house + lamp + tree
        return (
          <G>
            <Path d="M0 78 Q110 68 240 74 T360 70 V86 H0 Z" fill="#D9ECC0" />
            <Rect x="322" y="20" width="10" height="20" fill="#A16207" />
            <Polygon points="256,42 296,15 336,42" fill="#EA580C" stroke="#9A3412" strokeWidth="1.8" strokeLinejoin="round" />
            <Rect x="264" y="42" width="64" height="36" fill="#FFFBEB" stroke="#78350F" strokeWidth="1.8" />
            <Rect x="288" y="54" width="16" height="24" rx="2" fill="#B45309" />
            <Rect x="270" y="50" width="12" height="12" rx="2" fill="#38BDF8" />
            <Circle cx="242" cy="54" r="13" fill="#4D7C0F" />
            <Rect x="240" y="64" width="4" height="14" fill="#78350F" />
          </G>
        );
      case 4: // Kitchen & Dining: cafe awning + steaming mug + cloche
        return (
          <G>
            <Path d="M0 78 Q140 66 250 74 T360 72 V86 H0 Z" fill="#F9DEC9" />
            <Polygon points="244,16 346,16 352,32 238,32" fill="#EA580C" />
            <Rect x="256" y="16" width="16" height="16" fill="#FFFFFF" />
            <Rect x="290" y="16" width="16" height="16" fill="#FFFFFF" />
            <Rect x="324" y="16" width="16" height="16" fill="#FFFFFF" />
            <Rect x="254" y="50" width="24" height="24" rx="4" fill="#C2410C" />
            <Path d="M278 55 H283 A4 4 0 0 1 283 65 H278" fill="none" stroke="#C2410C" strokeWidth="2.4" />
            <Path d="M300 72 A20 20 0 0 1 340 72 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
            <Circle cx="320" cy="50" r="3.5" fill="#64748B" />
          </G>
        );
      case 5: // Fresh Market & Harvest: orchard hills + apple + corn
        return (
          <G>
            <Path d="M0 78 Q115 65 225 75 T360 66 V86 H0 Z" fill="#C9EEDB" />
            <Circle cx="268" cy="52" r="14" fill="#EF4444" stroke="#991B1B" strokeWidth="1.6" />
            <Ellipse cx="272" cy="36" rx="5" ry="2.8" fill="#16A34A" transform="rotate(-25 272 36)" />
            <Circle cx="308" cy="56" r="12" fill="#F97316" stroke="#C2410C" strokeWidth="1.6" />
            <Polygon points="334,34 345,72 325,72" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.6" />
            <Circle cx="234" cy="40" r="15" fill="#16A34A" opacity="0.85" />
          </G>
        );
      case 6: // Style & Color Studio: color ribbons + hat + palette
        return (
          <G>
            <Path d="M0 78 Q130 66 250 75 T360 68 V86 H0 Z" fill="#CCE5F6" />
            <Path d="M210 74 Q260 18 356 26" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
            <Path d="M220 78 Q272 28 356 36" fill="none" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
            <Circle cx="288" cy="48" r="14" fill="#0369A1" stroke="#0C4A6E" strokeWidth="1.8" />
            <Ellipse cx="288" cy="52" rx="24" ry="5" fill="#0EA5E9" />
            <Circle cx="330" cy="42" r="12" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
            <Circle cx="330" cy="42" r="4" fill="#F97316" />
          </G>
        );
      case 7: // Shops, Money & Town: buildings skyline + gold coins
        return (
          <G>
            <Path d="M0 78 Q125 70 245 76 T360 72 V86 H0 Z" fill="#C4ECE6" />
            <Rect x="252" y="34" width="24" height="44" rx="2" fill="#0F766E" />
            <Rect x="281" y="20" width="30" height="58" rx="3" fill="#14B8A6" />
            <Rect x="316" y="38" width="28" height="40" rx="2" fill="#0D9488" />
            <Rect x="288" y="28" width="6" height="6" fill="#FEF08A" />
            <Rect x="298" y="28" width="6" height="6" fill="#FEF08A" />
            <Circle cx="238" cy="58" r="10" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" />
          </G>
        );
      case 8: // Travel & Navigation: plane trail + hills + compass
        return (
          <G>
            <Path d="M0 78 Q120 64 235 76 T360 66 V86 H0 Z" fill="#C8DCFC" />
            <Path d="M236 56 Q284 22 334 24" fill="none" stroke="#1D4ED8" strokeWidth="2.2" strokeDasharray="4,4" />
            <Polygon points="322,19 348,24 328,33 329,26" fill="#1D4ED8" />
            <Polygon points="256,78 280,40 306,78" fill="#3B82F6" opacity="0.8" />
            <Polygon points="288,78 312,45 340,78" fill="#2563EB" opacity="0.9" />
            <Circle cx="242" cy="40" r="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
            <Polygon points="242,33 245,40 242,47 239,40" fill="#EF4444" />
          </G>
        );
      case 9: // Work, Office & Campus: books stack + mortarboard + chart
        return (
          <G>
            <Path d="M0 78 Q135 66 248 75 T360 68 V86 H0 Z" fill="#DFD1FB" />
            <Rect x="252" y="56" width="40" height="10" rx="2" fill="#6D28D9" />
            <Rect x="258" y="44" width="36" height="10" rx="2" fill="#8B5CF6" />
            <Polygon points="320,22 344,32 320,42 296,32" fill="#1E293B" />
            <Line x1="339" y1="35" x2="339" y2="50" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
            <Polyline points="232,58 241,47 248,53 258,36" fill="none" stroke="#6D28D9" strokeWidth="2.4" strokeLinecap="round" />
          </G>
        );
      case 10: // Tech, Wildlife & Earth: signal arcs + mountain + ocean wave
        return (
          <G>
            <Path d="M0 78 Q135 64 240 74 T360 68 V86 H0 Z" fill="#C4ECD9" />
            <Path d="M226 32 Q242 18 258 32" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" />
            <Path d="M233 38 Q242 29 251 38" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" />
            <Circle cx="242" cy="45" r="3" fill="#047857" />
            <Polygon points="274,76 296,34 318,76" fill="#15803D" />
            <Polygon points="304,76 326,40 348,76" fill="#0F766E" />
            <Circle cx="332" cy="22" r="9" fill="#FACC15" />
          </G>
        );
      case 11: // Sports, Arts & Craft: trophy + guitar + wrench
        return (
          <G>
            <Path d="M0 78 Q130 66 250 75 T360 68 V86 H0 Z" fill="#E3D2FD" />
            <Path d="M242 36 H266 L263 50 A9 9 0 0 1 245 50 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" />
            <Rect x="251" y="57" width="6" height="8" fill="#B45309" />
            <Circle cx="294" cy="54" r="10" fill="#EA580C" />
            <Line x1="300" y1="48" x2="314" y2="26" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
            <Circle cx="330" cy="46" r="11" fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.8" strokeDasharray="4,3" />
          </G>
        );
      case 12: // Space, Joy & Actions: Saturn + balloon + star burst
      default:
        return (
          <G>
            <Path d="M0 78 Q125 65 245 76 T360 68 V86 H0 Z" fill="#CED6FA" />
            <Circle cx="256" cy="44" r="11" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" />
            <Ellipse cx="256" cy="45" rx="20" ry="5" fill="none" stroke="#4338CA" strokeWidth="2.2" transform="rotate(-16 256 45)" />
            <Ellipse cx="304" cy="40" rx="10" ry="13" fill="#EC4899" stroke="#9D174D" strokeWidth="1.5" />
            <Path d="M304 53 Q301 60 306 66" fill="none" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
            <Polygon points="334,20 337,27 344,28 339,33 340,40 334,36 328,40 329,33 324,28 331,27" fill="#F59E0B" />
          </G>
        );
    }
  };

  return (
    <Svg width="100%" height="100%" viewBox="0 0 360 86" preserveAspectRatio="xMaxYMid meet" style={StyleSheet.absoluteFill}>
      <Rect x="0" y="0" width="360" height="86" fill="transparent" />
      <Circle cx="290" cy="20" r="44" fill={accent} opacity={0.07} />
      {renderScene()}
    </Svg>
  );
});

export const VocabStageBanner: React.FC<{
  wave: number;
  learnedInStage: number;
  totalInStage: number;
  catDots?: { id: string; done: boolean; started: boolean }[];
}> = memo(function VocabStageBanner({ wave, learnedInStage, totalInStage, catDots }) {
  const { sourceLang, t } = useI18n();
  const meta = getStageMeta(wave, sourceLang);
  return (
    <View
      style={[
        styles.stageBanner,
        { backgroundColor: meta.bg, borderColor: meta.border },
      ]}
    >
      <StageSceneSvg wave={wave} accent={meta.accent} />
      <View style={styles.stageTextCol}>
        <View style={styles.stageTopRow}>
          <View style={[styles.stagePill, { backgroundColor: meta.accent }]}>
            <Text style={styles.stagePillText}>{t('vocabStagePrefix')} {wave}</Text>
          </View>
          <View style={styles.stageCountPill}>
            <Text style={[styles.stageCountText, { color: meta.accent }]}>
              {learnedInStage}/{totalInStage}
            </Text>
          </View>
          {catDots && catDots.length > 0 ? (
            <View style={styles.stageDotsWrap}>
              {catDots.map((dot) => (
                <View
                  key={dot.id}
                  style={[
                    styles.stageStepDot,
                    {
                      backgroundColor: dot.done
                        ? meta.accent
                        : dot.started
                        ? `${meta.accent}70`
                        : 'rgba(23,23,20,0.16)',
                    },
                  ]}
                />
              ))}
            </View>
          ) : null}
        </View>
        <Text style={styles.stageTitle} numberOfLines={2}>
          {meta.title}
        </Text>
        <Text style={styles.stageSubtitle} numberOfLines={2}>
          {meta.subtitle}
        </Text>
      </View>
    </View>
  );
});

// ============================================================
// HERO SPOTLIGHT BANNER (Top of Vocab Path Screen)
// ============================================================
export const VocabHeroVisualBanner: React.FC<{
  topic: VocabCategorySpec;
  previewItems: Pick<ModularVocabEntry, 'id' | 'word' | 'svg' | 'img'>[];
  onPressWord?: (word: string) => void;
}> = memo(function VocabHeroVisualBanner({ topic, previewItems, onPressWord }) {
  const { sourceLang, t } = useI18n();
  const mainItem = previewItems[0];
  const sideA = previewItems[1];
  const sideB = previewItems[2];
  const meta = getStageMeta(topic.wave, sourceLang);

  return (
    <View style={[styles.heroBanner, { backgroundColor: topic.soft, borderColor: `${topic.color}38` }]}>
      <StageSceneSvg wave={topic.wave} accent={topic.color} height={116} />
      <View style={styles.heroShowcaseRow}>
        <Pressable
          onPress={() => sideA && onPressWord?.(sideA.word)}
          disabled={!sideA || !onPressWord}
          style={({ pressed }) => [styles.heroSideOrb, pressed && { opacity: 0.78 }]}
        >
          {sideA ? <VocabArtwork entry={sideA} size={32} fallbackSize={28} borderRadius={8} /> : null}
        </Pressable>
        <Pressable
          onPress={() => mainItem && onPressWord?.(mainItem.word)}
          disabled={!mainItem || !onPressWord}
          style={({ pressed }) => [
            styles.heroMainOrb,
            { borderColor: topic.color },
            pressed && { transform: [{ scale: 0.96 }] },
          ]}
        >
          <LevelBackdropSvg kind={LEVEL_MOTIF[topic.id] ?? 'sunburst'} color={topic.color} size={68} />
          {mainItem ? <VocabArtwork entry={mainItem} size={54} fallbackSize={48} borderRadius={12} /> : null}
        </Pressable>
        <Pressable
          onPress={() => sideB && onPressWord?.(sideB.word)}
          disabled={!sideB || !onPressWord}
          style={({ pressed }) => [styles.heroSideOrb, pressed && { opacity: 0.78 }]}
        >
          {sideB ? <VocabArtwork entry={sideB} size={32} fallbackSize={28} borderRadius={8} /> : null}
        </Pressable>
      </View>
      <View style={styles.heroMetaPill}>
        <Text style={[styles.heroMetaPillText, { color: topic.color }]}>
          {t('vocabStagePrefix')} {topic.wave}: {meta.title} · {t('vocabTapToHear')}
        </Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  emblemBox: {
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  stageBanner: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.2,
    minHeight: 86,
    paddingHorizontal: 14,
    paddingVertical: 11,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  stageTextCol: {
    maxWidth: '72%',
    gap: 3,
  },
  stageTopRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    marginBottom: 1,
  },
  stagePill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  stagePillText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
    color: '#FFFFFF',
  },
  stageCountPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(255,255,255,0.86)',
  },
  stageCountText: {
    fontSize: 10.5,
    fontWeight: '800',
  },
  stageDotsWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginLeft: 2,
  },
  stageStepDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  stageTitle: {
    fontSize: 15.5,
    lineHeight: 22,
    fontWeight: '800',
    color: COLORS.ink,
    letterSpacing: -0.2,
  },
  stageSubtitle: {
    fontSize: 11.5,
    lineHeight: 17,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  heroBanner: {
    borderRadius: RADIUS.md,
    borderWidth: 1,
    minHeight: 116,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  heroShowcaseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroMainOrb: {
    width: 68,
    height: 68,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroSideOrb: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroMetaPill: {
    maxWidth: '100%',
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  heroMetaPillText: {
    flexShrink: 1,
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '800',
  },
});
