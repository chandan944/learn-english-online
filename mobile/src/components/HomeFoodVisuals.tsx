import React from 'react';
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

export type HomeItemId =
  | 'house'
  | 'apartment'
  | 'garage'
  | 'yard'
  | 'couch'
  | 'armchair'
  | 'bed'
  | 'closet'
  | 'fridge'
  | 'stove'
  | 'tv'
  | 'bathtub'
  | 'toaster'
  | 'microwave'
  | 'washing_machine'
  | 'dishwasher'
  | 'kettle'
  | 'plate'
  | 'bowl'
  | 'cup'
  | 'cutlery'
  | 'knife'
  | 'fork'
  | 'spoon';

export type RoomKey =
  | 'study'
  | 'bedroom'
  | 'bathroom'
  | 'living'
  | 'kitchen'
  | 'dining'
  | 'garage'
  | 'yard';

export type FoodId =
  | 'breakfast'
  | 'lunch'
  | 'dinner'
  | 'bread'
  | 'pasta'
  | 'rice'
  | 'potatoes'
  | 'meat'
  | 'fish'
  | 'eggs'
  | 'milk'
  | 'cheese'
  | 'butter'
  | 'apple'
  | 'banana'
  | 'orange'
  | 'strawberry'
  | 'mango'
  | 'sandwich'
  | 'burger'
  | 'fries'
  | 'salad'
  | 'cookie'
  | 'chocolate'
  | 'cake'
  | 'coffee'
  | 'tea'
  | 'juice'
  | 'water'
  | 'lemonade';

export type ContainerId =
  | 'box'
  | 'bottle'
  | 'bag'
  | 'bar'
  | 'tube'
  | 'glass'
  | 'carton'
  | 'jar';

/** Interactive architectural cutaway house for Unit 27. */
export const HouseCutawaySvg: React.FC<{
  activeRoom: RoomKey;
  onSelectRoom?: (r: RoomKey) => void;
}> = ({ activeRoom, onSelectRoom }) => {
  const hi = (room: RoomKey, base: string) => (activeRoom === room ? '#D1FAE5' : base);
  const stroke = (room: RoomKey) => (activeRoom === room ? '#047857' : '#C8C1B4');
  const sw = (room: RoomKey) => (activeRoom === room ? 2.4 : 1.2);

  return (
    <Svg width="100%" height={206} viewBox="0 0 340 206">
      <Rect width="340" height="206" rx="16" fill="#FAF9F6" />
      {/* Yard right strip */}
      <G onPress={() => onSelectRoom?.('yard')}>
        <Rect x="276" y="130" width="54" height="60" rx="6" fill={hi('yard', '#ECFDF5')} stroke={stroke('yard')} strokeWidth={sw('yard')} />
        <Circle cx="303" cy="144" r="14" fill="#15803D" />
        <Rect x="300" y="156" width="6" height="20" fill="#78350F" />
        <SvgText x="303" y="185" textAnchor="middle" fontSize="8" fontWeight="700" fill="#047857">YARD</SvgText>
      </G>

      {/* Attic / Study roof */}
      <G onPress={() => onSelectRoom?.('study')}>
        <Polygon points="68,62 172,12 276,62" fill={hi('study', '#F2F0EA')} stroke={stroke('study')} strokeWidth={sw('study')} />
        <Rect x="153" y="29" width="38" height="16" rx="3" fill="#92400E" />
        <Rect x="160" y="19" width="24" height="9" rx="2" fill="#BAE6FD" />
        <SvgText x="172" y="57.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#171714">STUDY / ATTIC</SvgText>
      </G>

      {/* Garage left wing */}
      <G onPress={() => onSelectRoom?.('garage')}>
        <Polygon points="14,132 68,104 68,132" fill="#A16207" />
        <Rect x="14" y="132" width="54" height="58" rx="4" fill={hi('garage', '#F2F0EA')} stroke={stroke('garage')} strokeWidth={sw('garage')} />
        <Rect x="22" y="154" width="38" height="24" rx="5" fill="#0369A1" />
        <Circle cx="28" cy="179" r="3.5" fill="#171714" />
        <Circle cx="54" cy="179" r="3.5" fill="#171714" />
        <SvgText x="41" y="145" textAnchor="middle" fontSize="8" fontWeight="700" fill="#171714">GARAGE</SvgText>
      </G>

      {/* Upper Floor: Bedroom (left) & Bathroom (right) */}
      <G onPress={() => onSelectRoom?.('bedroom')}>
        <Rect x="68" y="62" width="104" height="62" fill={hi('bedroom', '#FFFFFF')} stroke={stroke('bedroom')} strokeWidth={sw('bedroom')} />
        <Rect x="82" y="96" width="52" height="18" rx="3" fill="#FCA5A5" />
        <Rect x="78" y="88" width="12" height="28" rx="2" fill="#78350F" />
        <Rect x="144" y="72" width="22" height="44" rx="2" fill="#92400E" />
        <SvgText x="120" y="76" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#171714">BEDROOM</SvgText>
      </G>

      <G onPress={() => onSelectRoom?.('bathroom')}>
        <Rect x="172" y="62" width="104" height="62" fill={hi('bathroom', '#FFFFFF')} stroke={stroke('bathroom')} strokeWidth={sw('bathroom')} />
        <Rect x="184" y="98" width="42" height="16" rx="6" fill="#0F766E" />
        <Rect x="234" y="86" width="14" height="28" rx="3" fill="#E7F4F2" stroke="#0F766E" strokeWidth="1.5" />
        <Rect x="254" y="72" width="16" height="44" rx="2" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.4" />
        <SvgText x="224" y="76" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#171714">BATHROOM</SvgText>
      </G>

      {/* Ground Floor: Kitchen (left) & Living / Dining (right) */}
      <G onPress={() => onSelectRoom?.('kitchen')}>
        <Rect x="68" y="124" width="68" height="66" fill={hi('kitchen', '#FFFFFF')} stroke={stroke('kitchen')} strokeWidth={sw('kitchen')} />
        <Rect x="74" y="144" width="16" height="38" rx="2" fill="#7DD3FC" />
        <Rect x="94" y="160" width="36" height="22" rx="2" fill="#535048" />
        <SvgText x="102" y="138" textAnchor="middle" fontSize="8" fontWeight="700" fill="#171714">KITCHEN</SvgText>
      </G>

      <G onPress={() => onSelectRoom?.('dining')}>
        <Rect x="136" y="124" width="62" height="66" fill={hi('dining', '#FFFFFF')} stroke={stroke('dining')} strokeWidth={sw('dining')} />
        <Rect x="151" y="158" width="32" height="6" rx="2" fill="#78350F" />
        <Rect x="156" y="164" width="4" height="18" fill="#78350F" />
        <Rect x="174" y="164" width="4" height="18" fill="#78350F" />
        <SvgText x="167" y="138" textAnchor="middle" fontSize="8" fontWeight="700" fill="#171714">DINING</SvgText>
      </G>

      <G onPress={() => onSelectRoom?.('living')}>
        <Rect x="198" y="124" width="78" height="66" fill={hi('living', '#FFFFFF')} stroke={stroke('living')} strokeWidth={sw('living')} />
        <Rect x="206" y="158" width="38" height="18" rx="4" fill="#047857" />
        <Rect x="250" y="148" width="20" height="16" rx="2" fill="#171714" />
        <SvgText x="237" y="138" textAnchor="middle" fontSize="8" fontWeight="700" fill="#171714">LIVING ROOM</SvgText>
      </G>
    </Svg>
  );
};

/** 24 Household, Furniture & Kitchen Appliance SVGs (Units 27-29). */
export const HomeItemSvg: React.FC<{ id: HomeItemId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'house':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Polygon points="12,30 32,14 52,30" fill="#C2410C" />
          <Rect x="16" y="30" width="32" height="22" rx="2" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
          <Rect x="28" y="38" width="8" height="14" fill="#047857" />
        </Svg>
      );
    case 'apartment':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="18" y="12" width="28" height="40" rx="3" fill="#535048" />
          {[18, 28, 38].map((y) => (
            <G key={y}>
              <Rect x="23" y={y} width="6" height="6" rx="1" fill="#FDE68A" />
              <Rect x="35" y={y} width="6" height="6" rx="1" fill="#FDE68A" />
            </G>
          ))}
        </Svg>
      );
    case 'garage':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Polygon points="12,24 32,14 52,24" fill="#535048" />
          <Rect x="14" y="24" width="36" height="28" rx="3" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Rect x="20" y="32" width="24" height="14" rx="4" fill="#0369A1" />
          <Circle cx="24" cy="46" r="3" fill="#171714" />
          <Circle cx="40" cy="46" r="3" fill="#171714" />
        </Svg>
      );
    case 'yard':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="8" y="42" width="48" height="14" rx="4" fill="#4D7C0F" />
          <Circle cx="26" cy="24" r="11" fill="#15803D" />
          <Rect x="24" y="32" width="4" height="14" fill="#78350F" />
          <Circle cx="46" cy="36" r="4" fill="#BE123C" />
        </Svg>
      );
    case 'couch':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Rect x="14" y="22" width="36" height="16" rx="5" fill="#047857" />
          <Rect x="10" y="30" width="8" height="16" rx="3" fill="#065F46" />
          <Rect x="46" y="30" width="8" height="16" rx="3" fill="#065F46" />
          <Rect x="16" y="34" width="32" height="11" rx="3" fill="#10B981" />
        </Svg>
      );
    case 'armchair':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="20" y="18" width="24" height="18" rx="5" fill="#C2410C" />
          <Rect x="15" y="28" width="7" height="18" rx="3" fill="#9A3412" />
          <Rect x="42" y="28" width="7" height="18" rx="3" fill="#9A3412" />
          <Rect x="21" y="34" width="22" height="11" rx="3" fill="#FB923C" />
        </Svg>
      );
    case 'bed':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="12" y="20" width="6" height="28" rx="2" fill="#78350F" />
          <Rect x="18" y="34" width="34" height="12" rx="3" fill="#BE123C" />
          <Rect x="20" y="28" width="11" height="6" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'closet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="16" y="12" width="32" height="40" rx="3" fill="#92400E" />
          <Line x1="32" y1="12" x2="32" y2="52" stroke="#FDE68A" strokeWidth="1.8" />
          <Circle cx="28" cy="32" r="2" fill="#FDE68A" />
          <Circle cx="36" cy="32" r="2" fill="#FDE68A" />
        </Svg>
      );
    case 'fridge':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="20" y="11" width="24" height="42" rx="4" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <Line x1="20" y1="26" x2="44" y2="26" stroke="#0369A1" strokeWidth="2" />
          <Line x1="25" y1="16" x2="25" y2="22" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="25" y1="31" x2="25" y2="41" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'stove':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="16" y="18" width="32" height="32" rx="4" fill="#535048" />
          <Circle cx="24" cy="24" r="2.2" fill="#FDE047" />
          <Circle cx="32" cy="24" r="2.2" fill="#FDE047" />
          <Circle cx="40" cy="24" r="2.2" fill="#FDE047" />
          <Rect x="22" y="31" width="20" height="13" rx="2" fill="#171714" />
        </Svg>
      );
    case 'tv':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="12" y="18" width="40" height="25" rx="4" fill="#171714" />
          <Rect x="16" y="21" width="32" height="19" rx="2" fill="#6D28D9" />
          <Rect x="28" y="43" width="8" height="5" fill="#535048" />
          <Rect x="21" y="47" width="22" height="3" rx="1.5" fill="#535048" />
        </Svg>
      );
    case 'bathtub':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M12 30h40v8a10 10 0 0 1-10 10H22a10 10 0 0 1-10-10v-8z" fill="#0F766E" />
          <Path d="M18 30v-9a4 4 0 0 1 8 0" stroke="#535048" strokeWidth="2.5" strokeLinecap="round" />
          <Circle cx="36" cy="22" r="3" fill="#BAE6FD" />
          <Circle cx="43" cy="25" r="2.3" fill="#BAE6FD" />
        </Svg>
      );
    case 'toaster':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="20" y="16" width="10" height="10" rx="2" fill="#D97706" />
          <Rect x="34" y="16" width="10" height="10" rx="2" fill="#D97706" />
          <Rect x="14" y="24" width="36" height="24" rx="6" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <Circle cx="44" cy="36" r="2.5" fill="#171714" />
        </Svg>
      );
    case 'microwave':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="12" y="20" width="40" height="26" rx="4" fill="#C2410C" />
          <Rect x="16" y="24" width="24" height="18" rx="2" fill="#FDE68A" />
          <Circle cx="45" cy="29" r="2" fill="#FFFFFF" />
          <Circle cx="45" cy="36" r="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'washing_machine':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="12" width="32" height="40" rx="4" fill="#FFFFFF" stroke="#535048" strokeWidth="2" />
          <Circle cx="32" cy="34" r="10" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.2" />
          <Circle cx="23" cy="18" r="2" fill="#047857" />
          <Circle cx="40" cy="18" r="2" fill="#0369A1" />
        </Svg>
      );
    case 'dishwasher':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="16" y="14" width="32" height="36" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <Rect x="16" y="14" width="32" height="8" rx="2" fill="#334155" />
          <Rect x="24" y="17" width="16" height="2.5" rx="1" fill="#FFFFFF" />
        </Svg>
      );
    case 'kettle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M22 20h18l4 26H18z" fill="#0369A1" />
          <Path d="M40 24h7c3 0 5 2 5 6v8c0 3-2 5-5 5h-5" stroke="#171714" strokeWidth="3" fill="none" />
          <Polygon points="22,22 14,26 19,31" fill="#0369A1" />
        </Svg>
      );
    case 'plate':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="18" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <Circle cx="32" cy="32" r="11" stroke="#CBD5E1" strokeWidth="1.5" />
        </Svg>
      );
    case 'bowl':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M14 28h36a18 18 0 0 1-36 0z" fill="#DC2626" />
          <Ellipse cx="32" cy="28" rx="18" ry="4" fill="#FCA5A5" />
        </Svg>
      );
    case 'cup':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M18 24h22v14a11 11 0 0 1-22 0z" fill="#38BDF8" />
          <Path d="M40 26h5a4 4 0 0 1 0 8h-5" stroke="#0369A1" strokeWidth="3" fill="none" />
        </Svg>
      );
    case 'knife':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Path d="M38 14c5 6 4 16-2 22l-14 14-3-3 14-14z" fill="#94A3B8" />
          <Path d="M22 44l-8 8" stroke="#171714" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'fork':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Line x1="26" y1="15" x2="26" y2="27" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="32" y1="15" x2="32" y2="27" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="38" y1="15" x2="38" y2="27" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M26 27h12v3a6 6 0 0 1-12 0z" fill="#64748B" />
          <Line x1="32" y1="36" x2="32" y2="50" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'spoon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Ellipse cx="32" cy="23" rx="7" ry="10" fill="#94A3B8" />
          <Line x1="32" y1="33" x2="32" y2="51" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'cutlery':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Line x1="23" y1="16" x2="23" y2="48" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <Ellipse cx="41" cy="22" rx="5.5" ry="7.5" fill="#94A3B8" />
          <Line x1="41" y1="29" x2="41" y2="48" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
  }
};

/** 30 Flat-Vector Food & Drink SVGs (Unit 30-32). */
export const FoodItemSvg: React.FC<{ id: FoodId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'breakfast':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="20" cy="22" r="7" fill="#F59E0B" />
          <Path d="M18 36h28a14 14 0 0 1-28 0z" fill="#DC2626" />
        </Svg>
      );
    case 'lunch':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="44" cy="18" r="6" fill="#FACC15" />
          <Ellipse cx="32" cy="40" rx="18" ry="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
        </Svg>
      );
    case 'dinner':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Circle cx="44" cy="19" r="5" fill="#FDE047" />
          <Ellipse cx="32" cy="41" rx="18" ry="6" fill="#F8FAFC" />
        </Svg>
      );
    case 'bread':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M12 36c0-10 9-14 20-14s20 4 20 14v5H12z" fill="#D97706" />
          <Line x1="23" y1="24" x2="26" y2="30" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
          <Line x1="34" y1="24" x2="37" y2="30" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'pasta':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Path d="M14 34h36a18 18 0 0 1-36 0z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <Path d="M18 33c4-11 24-11 28 0z" fill="#FACC15" />
          <Circle cx="32" cy="29" r="6" fill="#DC2626" />
        </Svg>
      );
    case 'rice':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Path d="M15 33h34a17 17 0 0 1-34 0z" fill="#0F766E" />
          <Path d="M18 33c2-9 26-9 28 0z" fill="#FFFFFF" />
        </Svg>
      );
    case 'potatoes':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="24" cy="36" rx="10" ry="7" fill="#B45309" />
          <Ellipse cx="39" cy="34" rx="11" ry="8" fill="#D97706" />
          <Ellipse cx="32" cy="26" rx="9" ry="6" fill="#92400E" />
        </Svg>
      );
    case 'meat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M14 34c0-10 10-16 22-14 10 1 16 8 14 16s-12 10-24 10c-8 0-12-5-12-12z" fill="#BE123C" />
          <Circle cx="39" cy="31" r="4" fill="#FFE4E6" />
        </Svg>
      );
    case 'fish':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Ellipse cx="29" cy="32" rx="15" ry="9" fill="#FB7185" />
          <Polygon points="42,32 53,24 53,40" fill="#E11D48" />
          <Circle cx="21" cy="30" r="2" fill="#171714" />
        </Svg>
      );
    case 'eggs':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="23" cy="32" rx="7" ry="10" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
          <Ellipse cx="41" cy="32" rx="7" ry="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
        </Svg>
      );
    case 'milk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="21" y="21" width="22" height="30" rx="2" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Polygon points="21,21 32,12 43,21" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
          <Rect x="25" y="30" width="14" height="10" rx="2" fill="#0369A1" />
        </Svg>
      );
    case 'cheese':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Polygon points="14,42 50,42 46,20" fill="#FACC15" />
          <Circle cx="32" cy="35" r="2.8" fill="#CA8A04" />
          <Circle cx="41" cy="37" r="2.2" fill="#CA8A04" />
        </Svg>
      );
    case 'butter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Rect x="13" y="40" width="38" height="6" rx="3" fill="#CBD5E1" />
          <Rect x="18" y="25" width="28" height="15" rx="3" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
        </Svg>
      );
    case 'apple':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Circle cx="32" cy="35" r="14" fill="#DC2626" />
          <Path d="M32 21c1-6 7-7 10-4-2 5-6 6-10 4z" fill="#16A34A" />
        </Svg>
      );
    case 'banana':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Path d="M16 42c12 4 28-4 32-24 2 14-8 31-26 30-4 0-7-3-6-6z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
        </Svg>
      );
    case 'orange':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Circle cx="32" cy="33" r="14" fill="#F97316" />
          <Circle cx="38" cy="28" r="2" fill="#FED7AA" />
        </Svg>
      );
    case 'strawberry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M32 50c-10-8-14-18-11-26 2-5 19-5 22 0 3 8-1 18-11 26z" fill="#E11D48" />
          <Polygon points="23,20 32,14 41,20 32,23" fill="#16A34A" />
        </Svg>
      );
    case 'mango':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="32" cy="33" rx="14" ry="11" fill="#F59E0B" />
          <Path d="M22 25c4-3 11-3 16 1" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'sandwich':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Polygon points="14,44 50,44 42,20" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <Line x1="16" y1="36" x2="48" y2="36" stroke="#16A34A" strokeWidth="3" />
          <Line x1="17" y1="39" x2="48" y2="39" stroke="#DC2626" strokeWidth="2.5" />
        </Svg>
      );
    case 'burger':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M16 30c0-9 32-9 32 0z" fill="#F59E0B" />
          <Rect x="15" y="31" width="34" height="4" rx="2" fill="#16A34A" />
          <Rect x="15" y="36" width="34" height="5" rx="2" fill="#78350F" />
          <Rect x="16" y="42" width="32" height="6" rx="3" fill="#F59E0B" />
        </Svg>
      );
    case 'fries':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="22" y="14" width="4" height="16" fill="#FACC15" />
          <Rect x="29" y="12" width="4" height="18" fill="#FACC15" />
          <Rect x="36" y="15" width="4" height="15" fill="#FACC15" />
          <Polygon points="18,28 46,28 42,50 22,50" fill="#DC2626" />
        </Svg>
      );
    case 'salad':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Path d="M14 34h36a18 18 0 0 1-36 0z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <Circle cx="26" cy="29" r="7" fill="#16A34A" />
          <Circle cx="36" cy="28" r="7" fill="#4ADE80" />
          <Circle cx="31" cy="31" r="3" fill="#DC2626" />
        </Svg>
      );
    case 'cookie':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="32" r="15" fill="#D97706" />
          <Circle cx="26" cy="27" r="2.2" fill="#451A03" />
          <Circle cx="37" cy="28" r="2" fill="#451A03" />
          <Circle cx="31" cy="37" r="2.5" fill="#451A03" />
        </Svg>
      );
    case 'chocolate':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="18" y="16" width="28" height="32" rx="4" fill="#78350F" />
          <Line x1="32" y1="16" x2="32" y2="48" stroke="#451A03" strokeWidth="2" />
          <Line x1="18" y1="32" x2="46" y2="32" stroke="#451A03" strokeWidth="2" />
        </Svg>
      );
    case 'cake':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="14" y="28" width="36" height="20" rx="4" fill="#F472B6" />
          <Rect x="14" y="28" width="36" height="7" rx="3" fill="#FFF1F2" />
          <Circle cx="32" cy="21" r="4" fill="#DC2626" />
        </Svg>
      );
    case 'coffee':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Path d="M18 28h22v10a11 11 0 0 1-22 0z" fill="#78350F" />
          <Path d="M40 30h4a3.5 3.5 0 0 1 0 7h-4" stroke="#78350F" strokeWidth="2.8" fill="none" />
        </Svg>
      );
    case 'tea':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Path d="M18 28h22v10a11 11 0 0 1-22 0z" fill="#D97706" />
          <Path d="M40 30h4a3.5 3.5 0 0 1 0 7h-4" stroke="#B45309" strokeWidth="2.8" fill="none" />
        </Svg>
      );
    case 'juice':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Rect x="22" y="16" width="20" height="34" rx="3" fill="#F97316" stroke="#EA580C" strokeWidth="2" />
          <Rect x="22" y="16" width="20" height="6" fill="#FFFFFF" opacity={0.65} />
        </Svg>
      );
    case 'water':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Polygon points="22,16 42,16 39,50 25,50" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
        </Svg>
      );
    case 'lemonade':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Polygon points="22,18 42,18 39,50 25,50" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <Circle cx="42" cy="18" r="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
        </Svg>
      );
  }
};

/** Exact 8 Food Containers from Unit 31.7. */
export const ContainerSvg: React.FC<{ id: ContainerId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'box':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="18" y="14" width="28" height="36" rx="3" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <Circle cx="32" cy="31" r="7" fill="#FEF3C7" />
        </Svg>
      );
    case 'bottle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="28" y="11" width="8" height="8" rx="1.5" fill="#0369A1" />
          <Rect x="22" y="19" width="20" height="33" rx="6" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
          <Rect x="23" y="29" width="18" height="10" fill="#FFFFFF" />
        </Svg>
      );
    case 'bag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Polygon points="21,14 43,14 46,50 18,50" fill="#D97706" />
          <Polygon points="21,14 43,14 40,20 24,20" fill="#92400E" />
        </Svg>
      );
    case 'bar':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="14" y="24" width="36" height="18" rx="3" fill="#78350F" />
          <Rect x="28" y="23" width="23" height="20" rx="2" fill="#DC2626" />
        </Svg>
      );
    case 'tube':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Polygon points="20,16 44,16 38,44 26,44" fill="#10B981" />
          <Rect x="27" y="44" width="10" height="7" rx="1.5" fill="#171714" />
        </Svg>
      );
    case 'glass':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Polygon points="21,15 43,15 39,50 25,50" fill="#E0F2FE" stroke="#64748B" strokeWidth="2" />
        </Svg>
      );
    case 'carton':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="20" y="21" width="24" height="30" rx="2" fill="#0F766E" />
          <Polygon points="20,21 32,12 44,21" fill="#14B8A6" />
        </Svg>
      );
    case 'jar':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Rect x="22" y="13" width="20" height="6" rx="2" fill="#475569" />
          <Rect x="18" y="19" width="28" height="32" rx="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <Rect x="22" y="28" width="20" height="12" rx="2" fill="#FDE68A" />
        </Svg>
      );
  }
};

/** Interactive Kitchen Scale for Unit 32 Measuring (4oz / 8oz / 12oz). */
export const KitchenScaleSvg: React.FC<{ ounces: number }> = ({ ounces }) => {
  const heapH = ounces === 4 ? 10 : ounces === 8 ? 22 : 34;
  const accent = ounces === 8 ? '#047857' : ounces < 8 ? '#D97706' : '#C2410C';
  const label = ounces === 4 ? '4oz · not enough' : ounces === 8 ? '8oz · enough' : '12oz · too much';

  return (
    <Svg width="100%" height={152} viewBox="0 0 280 152">
      <Rect width="280" height="152" rx="14" fill="#FCF0E9" />
      {/* Flour mound */}
      <Polygon points={`102,74 140,${74 - heapH} 178,74`} fill="#FFFFFF" stroke={accent} strokeWidth="2" />
      {ounces > 8 && (
        <G>
          <Circle cx="94" cy="70" r="3" fill="#FFFFFF" />
          <Circle cx="186" cy="71" r="3" fill="#FFFFFF" />
        </G>
      )}
      {/* Bowl & Scale body */}
      <Path d="M88 74h104l-14 20H102z" fill={accent} />
      <Rect x="110" y="94" width="60" height="40" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
      <SvgText x="140" y="120" textAnchor="middle" fontSize="14" fontWeight="800" fill={accent}>{ounces}oz</SvgText>
      <SvgText x="140" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#171714">{label}</SvgText>
    </Svg>
  );
};
