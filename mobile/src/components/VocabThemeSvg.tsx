import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Polygon,
  Rect,
} from 'react-native-svg';

export type VocabSvgId =
  | 'pineapple'
  | 'watermelon'
  | 'cherries'
  | 'grapes'
  | 'pear'
  | 'lemon'
  | 'peach'
  | 'coconut'
  | 'kiwi'
  | 'avocado'
  | 'carrot'
  | 'tomato'
  | 'broccoli'
  | 'mushroom'
  | 'corn'
  | 'pepper'
  | 'eggplant'
  | 'onion'
  | 'garlic'
  | 'cucumber'
  | 'pizza'
  | 'hotdog'
  | 'soup'
  | 'chips'
  | 'pill'
  | 'syringe'
  | 'bandage'
  | 'stethoscope'
  | 'wheelchair'
  | 'xray'
  | 'printer'
  | 'keyboard'
  | 'wifi'
  | 'magnet'
  | 'test_tube'
  | 'atom'
  | 'broom'
  | 'vacuum'
  | 'bucket'
  | 'iron'
  | 'trash_bin'
  | 'sponge'
  | 'newspaper'
  | 'television'
  | 'film_reel'
  | 'theater_masks'
  | 'anchor'
  | 'ladder'
  | 'toolbox'
  | 'wheelbarrow'
  | 'hose'
  | 'lawn_mower'
  | 'rake'
  | 'shears'
  | 'paintbrush'
  | 'paint_roller'
  | 'nail_bolt'
  | 'watering_can'
  | 'ax';

/** 36 Flat-Vector Vocabulary Builder SVGs (Fruit/Veg, Snacks, Medicine & Science/Tech). */
export const VocabThemeSvg: React.FC<{ id: VocabSvgId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'pineapple':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Polygon points="32,10 25,24 39,24" fill="#16A34A" />
          <Polygon points="23,14 29,24 22,25" fill="#15803D" />
          <Polygon points="41,14 35,24 42,25" fill="#15803D" />
          <Ellipse cx="32" cy="38" rx="12" ry="15" fill="#EAB308" stroke="#CA8A04" strokeWidth="1.5" />
        </Svg>
      );
    case 'watermelon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M12 28a20 20 0 0 0 40 0z" fill="#16A34A" />
          <Path d="M16 28a16 16 0 0 0 32 0z" fill="#DC2626" />
          <Circle cx="27" cy="34" r="1.6" fill="#171714" />
          <Circle cx="35" cy="35" r="1.6" fill="#171714" />
        </Svg>
      );
    case 'cherries':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M32 14L22 36M32 14l10 24" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
          <Circle cx="22" cy="41" r="8" fill="#BE123C" />
          <Circle cx="40" cy="42" r="8" fill="#DC2626" />
        </Svg>
      );
    case 'grapes':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Line x1="32" y1="12" x2="32" y2="20" stroke="#78350F" strokeWidth="3" />
          <Circle cx="26" cy="24" r="5" fill="#7C3AED" />
          <Circle cx="38" cy="24" r="5" fill="#7C3AED" />
          <Circle cx="22" cy="33" r="5" fill="#6D28D9" />
          <Circle cx="32" cy="33" r="5" fill="#7C3AED" />
          <Circle cx="42" cy="33" r="5" fill="#6D28D9" />
          <Circle cx="27" cy="42" r="5" fill="#6D28D9" />
          <Circle cx="37" cy="42" r="5" fill="#7C3AED" />
          <Circle cx="32" cy="50" r="5" fill="#5B21B6" />
        </Svg>
      );
    case 'pear':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Circle cx="32" cy="39" r="12" fill="#84CC16" />
          <Circle cx="32" cy="25" r="7" fill="#84CC16" />
          <Line x1="32" y1="13" x2="32" y2="19" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'lemon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Ellipse cx="32" cy="32" rx="18" ry="12" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
          <Circle cx="48" cy="32" r="3" fill="#FACC15" />
          <Circle cx="16" cy="32" r="3" fill="#FACC15" />
        </Svg>
      );
    case 'peach':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Circle cx="32" cy="34" r="14" fill="#FB923C" />
          <Path d="M32 20c3-6 9-6 11-2-3 4-7 4-11 2z" fill="#16A34A" />
        </Svg>
      );
    case 'coconut':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Circle cx="32" cy="32" r="16" fill="#78350F" />
          <Circle cx="32" cy="32" r="11" fill="#FFFFFF" />
          <Circle cx="32" cy="32" r="6" fill="#E0F2FE" />
        </Svg>
      );
    case 'kiwi':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Circle cx="32" cy="32" r="16" fill="#92400E" />
          <Circle cx="32" cy="32" r="12.5" fill="#84CC16" />
          <Circle cx="32" cy="32" r="4" fill="#ECFCCB" />
        </Svg>
      );
    case 'avocado':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Ellipse cx="32" cy="34" rx="14" ry="18" fill="#15803D" />
          <Ellipse cx="32" cy="34" rx="10" ry="14" fill="#BEF264" />
          <Circle cx="32" cy="38" r="6" fill="#78350F" />
        </Svg>
      );
    case 'carrot':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Polygon points="24,22 40,22 32,52" fill="#EA580C" />
          <Path d="M32 22l-6-9M32 22v-10M32 22l6-9" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'tomato':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Circle cx="32" cy="35" r="14" fill="#DC2626" />
          <Polygon points="24,21 32,16 40,21 32,24" fill="#16A34A" />
        </Svg>
      );
    case 'broccoli':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Rect x="28" y="34" width="8" height="16" rx="2" fill="#84CC16" />
          <Circle cx="24" cy="27" r="9" fill="#15803D" />
          <Circle cx="40" cy="27" r="9" fill="#15803D" />
          <Circle cx="32" cy="21" r="10" fill="#16A34A" />
        </Svg>
      );
    case 'mushroom':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="27" y="32" width="10" height="18" rx="3" fill="#E2E8F0" />
          <Path d="M14 33c0-13 36-13 36 0z" fill="#A16207" />
        </Svg>
      );
    case 'corn':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Ellipse cx="32" cy="30" rx="8" ry="16" fill="#FACC15" />
          <Path d="M22 34c4 10 10 14 10 16M42 34c-4 10-10 14-10 16" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
        </Svg>
      );
    case 'pepper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="20" y="22" width="24" height="26" rx="8" fill="#DC2626" />
          <Path d="M32 22v-6" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'eggplant':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M24 20c8 0 18 14 16 26-1 6-14 7-18 1-4-6-4-27 2-27z" fill="#5B21B6" />
          <Polygon points="22,20 30,14 34,20" fill="#16A34A" />
        </Svg>
      );
    case 'onion':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M32 14c12 10 16 20 12 30s-20 10-24 0c-4-10 0-20 12-30z" fill="#D97706" />
        </Svg>
      );
    case 'garlic':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Path d="M32 14c10 9 14 18 11 28-3 8-19 8-22 0-3-10 1-19 11-28z" fill="#FFFFFF" stroke="#C8C1B4" strokeWidth="2" />
        </Svg>
      );
    case 'cucumber':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="25" y="12" width="14" height="40" rx="7" transform="rotate(20 32 32)" fill="#15803D" />
        </Svg>
      );
    case 'pizza':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Polygon points="14,18 50,18 32,52" fill="#FACC15" />
          <Rect x="14" y="15" width="36" height="6" rx="3" fill="#D97706" />
          <Circle cx="30" cy="28" r="3" fill="#DC2626" />
          <Circle cx="37" cy="34" r="3" fill="#DC2626" />
        </Svg>
      );
    case 'hotdog':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="13" y="24" width="38" height="16" rx="8" fill="#F59E0B" />
          <Rect x="10" y="28" width="44" height="8" rx="4" fill="#DC2626" />
        </Svg>
      );
    case 'soup':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M14 30h36a18 18 0 0 1-36 0z" fill="#1E293B" />
          <Ellipse cx="32" cy="30" rx="18" ry="5" fill="#EA580C" />
        </Svg>
      );
    case 'chips':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="19" y="14" width="26" height="36" rx="4" fill="#0284C7" />
          <Circle cx="32" cy="32" r="7" fill="#FACC15" />
        </Svg>
      );
    case 'pill':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="18" y="24" width="28" height="16" rx="8" transform="rotate(-35 32 32)" fill="#DC2626" />
          <Rect x="30" y="24" width="16" height="16" rx="8" transform="rotate(-35 32 32)" fill="#FFFFFF" />
        </Svg>
      );
    case 'syringe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="22" y="20" width="14" height="24" rx="2" transform="rotate(45 32 32)" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
          <Line x1="42" y1="22" x2="50" y2="14" stroke="#475569" strokeWidth="2.5" />
        </Svg>
      );
    case 'bandage':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="24" width="36" height="16" rx="8" transform="rotate(-30 32 32)" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.5" />
          <Circle cx="32" cy="32" r="2" fill="#C2410C" />
        </Svg>
      );
    case 'stethoscope':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M20 16v14a12 12 0 0 0 24 0V16" stroke="#0F766E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <Path d="M32 42v6a6 6 0 0 0 12 0v-4" stroke="#0F766E" strokeWidth="3" fill="none" />
          <Circle cx="44" cy="40" r="5" fill="#171714" />
        </Svg>
      );
    case 'wheelchair':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="27" cy="40" r="11" stroke="#0369A1" strokeWidth="3.5" />
          <Path d="M27 20v16h14l5 12" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <Circle cx="47" cy="48" r="4" fill="#1E293B" />
        </Svg>
      );
    case 'xray':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Line x1="32" y1="16" x2="32" y2="48" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <Line x1="20" y1="24" x2="44" y2="24" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
          <Line x1="22" y1="32" x2="42" y2="32" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
          <Line x1="24" y1="40" x2="40" y2="40" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'printer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="22" y="14" width="20" height="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <Rect x="14" y="25" width="36" height="18" rx="4" fill="#475569" />
          <Rect x="22" y="37" width="20" height="13" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
        </Svg>
      );
    case 'keyboard':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="10" y="22" width="44" height="22" rx="4" fill="#1E293B" />
          {[16, 24, 32, 40].map((x) => (
            <Rect key={x} x={x} y="27" width="5" height="4" rx="1" fill="#FFFFFF" />
          ))}
          <Rect x="20" y="35" width="24" height="4" rx="1" fill="#FFFFFF" />
        </Svg>
      );
    case 'wifi':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M16 28c9-9 23-9 32 0" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <Path d="M22 35c6-6 14-6 20 0" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <Circle cx="32" cy="44" r="4" fill="#0F766E" />
        </Svg>
      );
    case 'magnet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M20 18v18a12 12 0 0 0 24 0V18" stroke="#DC2626" strokeWidth="8" fill="none" />
          <Rect x="16" y="16" width="8" height="7" fill="#CBD5E1" />
          <Rect x="40" y="16" width="8" height="7" fill="#CBD5E1" />
        </Svg>
      );
    case 'test_tube':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Path d="M26 14h12v28a6 6 0 0 1-12 0z" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <Line x1="23" y1="14" x2="41" y2="14" stroke="#047857" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'broom':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="42" y1="12" x2="26" y2="38" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <Polygon points="19,36 33,44 26,53 12,46" fill="#EAB308" />
        </Svg>
      );
    case 'vacuum':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Ellipse cx="26" cy="40" rx="12" ry="8" fill="#BE123C" />
          <Path d="M34 36c6-12 10-16 14-8l2 20" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <Circle cx="22" cy="47" r="4" fill="#171714" />
        </Svg>
      );
    case 'bucket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M22 24c0-7 20-7 20 0" stroke="#475569" strokeWidth="2.5" fill="none" />
          <Polygon points="18,24 46,24 42,50 22,50" fill="#0284C7" />
        </Svg>
      );
    case 'iron':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M16 42h34l-8-14H24l4-7h12" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" fill="#14B8A6" />
          <Rect x="16" y="42" width="34" height="5" rx="2" fill="#475569" />
        </Svg>
      );
    case 'trash_bin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="18" y="18" width="28" height="5" rx="2" fill="#4D7C0F" />
          <Polygon points="20,23 44,23 41,50 23,50" fill="#15803D" />
        </Svg>
      );
    case 'sponge':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Rect x="16" y="24" width="32" height="18" rx="5" fill="#FACC15" />
          <Rect x="16" y="22" width="32" height="6" rx="3" fill="#16A34A" />
          <Circle cx="24" cy="34" r="2" fill="#CA8A04" />
          <Circle cx="36" cy="36" r="2" fill="#CA8A04" />
        </Svg>
      );
    case 'newspaper':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="15" y="16" width="34" height="32" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <Rect x="20" y="21" width="14" height="10" rx="1" fill="#0369A1" />
          <Line x1="37" y1="22" x2="45" y2="22" stroke="#171714" strokeWidth="2" />
          <Line x1="20" y1="36" x2="44" y2="36" stroke="#64748B" strokeWidth="2" />
          <Line x1="20" y1="42" x2="40" y2="42" stroke="#64748B" strokeWidth="2" />
        </Svg>
      );
    case 'television':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="12" y="20" width="40" height="26" rx="4" fill="#1E293B" />
          <Rect x="16" y="24" width="32" height="18" rx="2" fill="#38BDF8" />
          <Line x1="24" y1="12" x2="32" y2="20" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="40" y1="12" x2="32" y2="20" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'film_reel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="32" r="17" fill="#6D28D9" />
          <Circle cx="32" cy="22" r="3.5" fill="#FFFFFF" />
          <Circle cx="32" cy="42" r="3.5" fill="#FFFFFF" />
          <Circle cx="22" cy="32" r="3.5" fill="#FFFFFF" />
          <Circle cx="42" cy="32" r="3.5" fill="#FFFFFF" />
        </Svg>
      );
    case 'theater_masks':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Circle cx="24" cy="32" r="11" fill="#F59E0B" />
          <Circle cx="40" cy="32" r="11" fill="#BE123C" />
        </Svg>
      );
    case 'anchor':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="32" cy="17" r="4" stroke="#0369A1" strokeWidth="2.5" />
          <Line x1="32" y1="21" x2="32" y2="48" stroke="#0369A1" strokeWidth="3.5" />
          <Line x1="24" y1="27" x2="40" y2="27" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          <Path d="M18 39c4 10 24 10 28 0" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'ladder':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="22" y1="12" x2="18" y2="52" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="42" y1="12" x2="46" y2="52" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="21.5" y1="20" x2="42.5" y2="20" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <Line x1="20.5" y1="29" x2="43.5" y2="29" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <Line x1="19.5" y1="38" x2="44.5" y2="38" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <Line x1="18.5" y1="47" x2="45.5" y2="47" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'toolbox':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M24 23v-4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" stroke="#475569" strokeWidth="3" fill="none" />
          <Rect x="14" y="23" width="36" height="24" rx="4" fill="#DC2626" />
          <Line x1="14" y1="33" x2="50" y2="33" stroke="#991B1B" strokeWidth="2.5" />
          <Rect x="29" y="30" width="6" height="6" rx="1.5" fill="#FDE047" />
        </Svg>
      );
    case 'wheelbarrow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#DCFCE7" />
          <Path d="M13 24h26l6 14H22l-5-14Z" fill="#15803D" />
          <Line x1="13" y1="24" x2="9" y2="21" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <Line x1="22" y1="38" x2="20" y2="47" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <Line x1="36" y1="38" x2="45" y2="44" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <Circle cx="46" cy="44" r="5.5" fill="#1E293B" />
          <Circle cx="46" cy="44" r="2.2" fill="#E2E8F0" />
        </Svg>
      );
    case 'hose':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#DCFCE7" />
          <Circle cx="30" cy="34" r="14" stroke="#16A34A" strokeWidth="4.5" fill="none" />
          <Circle cx="30" cy="34" r="8.5" stroke="#22C55E" strokeWidth="3.5" fill="none" />
          <Path d="M40 24l10-8" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <Rect x="47" y="13" width="6" height="4" rx="1" fill="#F59E0B" />
          <Line x1="54" y1="12" x2="57" y2="10" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
          <Line x1="55" y1="16" x2="58" y2="17" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'lawn_mower':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Line x1="16" y1="16" x2="27" y2="38" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <Line x1="13" y1="16" x2="21" y2="14" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <Rect x="24" y="34" width="24" height="10" rx="4" fill="#DC2626" />
          <Rect x="30" y="29" width="12" height="6" rx="2" fill="#334155" />
          <Circle cx="26" cy="46" r="5" fill="#1E293B" />
          <Circle cx="46" cy="46" r="4" fill="#1E293B" />
        </Svg>
      );
    case 'rake':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="32" y1="12" x2="32" y2="41" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="18" y1="41" x2="46" y2="41" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="19" y1="41" x2="19" y2="50" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="25.5" y1="41" x2="25.5" y2="50" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="32" y1="41" x2="32" y2="50" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="38.5" y1="41" x2="38.5" y2="50" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="45" y1="41" x2="45" y2="50" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'shears':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#DCFCE7" />
          <Path d="M25 14l9 18h-4l-7-15Z" fill="#64748B" />
          <Path d="M39 14l-9 18h4l7-15Z" fill="#94A3B8" />
          <Circle cx="32" cy="33" r="3" fill="#1E293B" />
          <Line x1="30" y1="35" x2="22" y2="49" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
          <Line x1="34" y1="35" x2="42" y2="49" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
        </Svg>
      );
    case 'paintbrush':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="21" y="13" width="22" height="14" rx="2" fill="#F59E0B" />
          <Path d="M21 13h22v5H21Z" fill="#0284C7" />
          <Rect x="21" y="27" width="22" height="5" fill="#94A3B8" />
          <Path d="M28 32h8l-1 19a3 3 0 0 1-6 0Z" fill="#B45309" />
        </Svg>
      );
    case 'paint_roller':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F3E8FF" />
          <Rect x="16" y="14" width="28" height="12" rx="4" fill="#9333EA" />
          <Path d="M44 20h4v9H32v8" stroke="#475569" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <Rect x="29" y="37" width="6" height="14" rx="2.5" fill="#0F172A" />
        </Svg>
      );
    case 'nail_bolt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Line x1="17" y1="18" x2="29" y2="18" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M21 18h4v26l-2 5-2-5Z" fill="#64748B" />
          <Rect x="36" y="16" width="12" height="6" rx="1.5" fill="#334155" />
          <Rect x="39" y="22" width="6" height="24" rx="1.5" fill="#94A3B8" />
          <Line x1="39" y1="28" x2="45" y2="30" stroke="#475569" strokeWidth="2" />
          <Line x1="39" y1="34" x2="45" y2="36" stroke="#475569" strokeWidth="2" />
          <Line x1="39" y1="40" x2="45" y2="42" stroke="#475569" strokeWidth="2" />
        </Svg>
      );
    case 'watering_can':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="18" y="27" width="22" height="20" rx="4" fill="#0284C7" />
          <Path d="M23 27c0-7 14-7 14 0" stroke="#0369A1" strokeWidth="3" fill="none" />
          <Line x1="40" y1="40" x2="51" y2="27" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="52" cy="26" r="3" fill="#38BDF8" />
        </Svg>
      );
    case 'ax':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Line x1="20" y1="50" x2="42" y2="16" stroke="#B45309" strokeWidth="4.5" strokeLinecap="round" />
          <Path d="M34 15l14 7c-3 6-7 9-12 9l-5-11Z" fill="#475569" />
          <Path d="M44 20l4 2c-2 4-4 6-6 7" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'atom':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Ellipse cx="32" cy="32" rx="20" ry="8" transform="rotate(35 32 32)" stroke="#6D28D9" strokeWidth="2" />
          <Ellipse cx="32" cy="32" rx="20" ry="8" transform="rotate(-35 32 32)" stroke="#6D28D9" strokeWidth="2" />
          <Circle cx="32" cy="32" r="4.5" fill="#6D28D9" />
        </Svg>
      );
  }
};
