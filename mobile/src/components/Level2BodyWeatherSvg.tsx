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

export type BodyZone = 'head' | 'chest' | 'arm' | 'hand' | 'leg' | 'foot';

export type WeatherId =
  | 'sun'
  | 'cloud'
  | 'fog'
  | 'ice'
  | 'snow'
  | 'frost'
  | 'drizzle'
  | 'rain'
  | 'hail'
  | 'wind'
  | 'storm'
  | 'lightning'
  | 'hurricane'
  | 'tornado'
  | 'flood'
  | 'rainbow';

export type TransportId =
  | 'car'
  | 'bus'
  | 'train'
  | 'subway'
  | 'taxi'
  | 'bicycle'
  | 'motorbike'
  | 'airplane'
  | 'helicopter'
  | 'ferry'
  | 'truck'
  | 'ambulance';

export type MoodId =
  | 'happy'
  | 'sad'
  | 'excited'
  | 'bored'
  | 'angry'
  | 'scared'
  | 'tired'
  | 'hungry'
  | 'thirsty'
  | 'cold'
  | 'hot'
  | 'calm';

/** Interactive Full-Body Zone Atlas directly styled from LEVEL 2.pdf pp. 42-43. */
export const BodyDiagramSvg: React.FC<{
  activeZone: BodyZone;
  onSelect?: (z: BodyZone) => void;
}> = ({ activeZone, onSelect }) => {
  const fill = (z: BodyZone) => (activeZone === z ? '#0F766E' : '#B8DDD7');
  const stroke = (z: BodyZone) => (activeZone === z ? '#171714' : '#0F766E');

  return (
    <Svg width="100%" height={190} viewBox="0 0 280 190">
      <Rect width="280" height="190" rx="14" fill="#F2EDFD" />
      {/* Head */}
      <G onPress={() => onSelect?.('head')}>
        <Circle cx="140" cy="34" r="18" fill={fill('head')} stroke={stroke('head')} strokeWidth="2" />
        <SvgText x="194" y="38" fontSize="9" fontWeight="700" fill={activeZone === 'head' ? '#0F766E' : '#535048'}>HEAD / FACE</SvgText>
      </G>
      {/* Chest / Stomach */}
      <G onPress={() => onSelect?.('chest')}>
        <Rect x="118" y="56" width="44" height="54" rx="10" fill={fill('chest')} stroke={stroke('chest')} strokeWidth="2" />
        <SvgText x="194" y="84" fontSize="8.5" fontWeight="700" fill={activeZone === 'chest' ? '#0F766E' : '#535048'}>CHEST & STOMACH</SvgText>
      </G>
      {/* Arm & Hand */}
      <G onPress={() => onSelect?.('arm')}>
        <Rect x="94" y="60" width="16" height="44" rx="8" fill={fill('arm')} stroke={stroke('arm')} strokeWidth="2" />
        <Rect x="170" y="60" width="16" height="44" rx="8" fill={fill('arm')} stroke={stroke('arm')} strokeWidth="2" />
        <SvgText x="38" y="84" fontSize="9.5" fontWeight="700" fill={activeZone === 'arm' ? '#0F766E' : '#535048'}>ARM</SvgText>
      </G>
      <G onPress={() => onSelect?.('hand')}>
        <Circle cx="102" cy="112" r="9" fill={fill('hand')} stroke={stroke('hand')} strokeWidth="2" />
        <Circle cx="178" cy="112" r="9" fill={fill('hand')} stroke={stroke('hand')} strokeWidth="2" />
        <SvgText x="36" y="116" fontSize="9.5" fontWeight="700" fill={activeZone === 'hand' ? '#0F766E' : '#535048'}>HAND</SvgText>
      </G>
      {/* Legs & Feet */}
      <G onPress={() => onSelect?.('leg')}>
        <Rect x="120" y="114" width="17" height="48" rx="7" fill={fill('leg')} stroke={stroke('leg')} strokeWidth="2" />
        <Rect x="143" y="114" width="17" height="48" rx="7" fill={fill('leg')} stroke={stroke('leg')} strokeWidth="2" />
        <SvgText x="194" y="140" fontSize="9" fontWeight="700" fill={activeZone === 'leg' ? '#0F766E' : '#535048'}>LEG / KNEE</SvgText>
      </G>
      <G onPress={() => onSelect?.('foot')}>
        <Ellipse cx="127" cy="171" rx="12" ry="6" fill={fill('foot')} stroke={stroke('foot')} strokeWidth="2" />
        <Ellipse cx="153" cy="171" rx="12" ry="6" fill={fill('foot')} stroke={stroke('foot')} strokeWidth="2" />
        <SvgText x="194" y="175" fontSize="9" fontWeight="700" fill={activeZone === 'foot' ? '#0F766E' : '#535048'}>FOOT / TOES</SvgText>
      </G>
    </Svg>
  );
};

/** Live Interactive Temperature Thermometer (freezing -> cold -> warm -> hot -> boiling). */
export const ThermometerSvg: React.FC<{ tempLevel: 1 | 2 | 3 | 4 | 5; label: string }> = ({
  tempLevel,
  label,
}) => {
  const col = tempLevel <= 2 ? '#0284C7' : tempLevel === 3 ? '#16A34A' : '#DC2626';
  const fillW = 36 + tempLevel * 44;

  return (
    <Svg width="100%" height={78} viewBox="0 0 300 78">
      <Rect width="300" height="78" rx="14" fill="#FCF0E9" />
      <Circle cx="36" cy="36" r="14" fill={col} />
      <Rect x="42" y="28" width="234" height="16" rx="8" fill="#FFFFFF" stroke="#DDD8CE" strokeWidth="1.5" />
      <Rect x="42" y="30" width={fillW} height="12" rx="6" fill={col} />
      <SvgText x="150" y="67" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#171714">
        {label}
      </SvgText>
    </Svg>
  );
};

/** 16 Weather Icons directly from LEVEL 2.pdf p. 46. */
export const WeatherBadgeSvg: React.FC<{ id: WeatherId; size?: number }> = ({ id, size = 52 }) => {
  switch (id) {
    case 'sun':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Circle cx="32" cy="32" r="12" fill="#EA580C" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <Line key={a} x1="32" y1="11" x2="32" y2="16" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a} 32 32)`} />
          ))}
        </Svg>
      );
    case 'fog':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M18 33h28a7 7 0 0 0 1-14 10 10 0 0 0-21-1 7 7 0 0 0-8 15z" fill="#CBD5E1" />
          <Line x1="16" y1="41" x2="48" y2="41" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <Line x1="20" y1="48" x2="44" y2="48" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'ice':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Polygon points="14,18 22,46 28,24 35,48 42,22 50,42 50,18" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
        </Svg>
      );
    case 'snow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M18 34h28a7 7 0 0 0 1-14 10 10 0 0 0-21-1 7 7 0 0 0-8 15z" fill="#0284C7" />
          <Circle cx="23" cy="44" r="3" fill="#0369A1" />
          <Circle cx="33" cy="47" r="3" fill="#0369A1" />
          <Circle cx="42" cy="43" r="3" fill="#0369A1" />
        </Svg>
      );
    case 'frost':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Line x1="32" y1="14" x2="32" y2="50" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <Line x1="16" y1="23" x2="48" y2="41" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <Line x1="48" y1="23" x2="16" y2="41" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'drizzle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M18 34h28a7 7 0 0 0 1-14 10 10 0 0 0-21-1 7 7 0 0 0-8 15z" fill="#64748B" />
          <Circle cx="24" cy="42" r="2" fill="#0284C7" />
          <Circle cx="32" cy="45" r="2" fill="#0284C7" />
          <Circle cx="40" cy="42" r="2" fill="#0284C7" />
        </Svg>
      );
    case 'rain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M18 34h28a7 7 0 0 0 1-14 10 10 0 0 0-21-1 7 7 0 0 0-8 15z" fill="#475569" />
          <Line x1="23" y1="40" x2="19" y2="50" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <Line x1="33" y1="40" x2="29" y2="50" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <Line x1="43" y1="40" x2="39" y2="50" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'hail':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M18 34h28a7 7 0 0 0 1-14 10 10 0 0 0-21-1 7 7 0 0 0-8 15z" fill="#334155" />
          <Circle cx="24" cy="44" r="3.5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <Circle cx="36" cy="46" r="3.5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        </Svg>
      );
    case 'wind':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M12 26h28a5 5 0 1 0-5-5" stroke="#0F766E" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <Path d="M12 37h36a5 5 0 1 1-5 5" stroke="#0369A1" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </Svg>
      );
    case 'storm':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M18 34h28a7 7 0 0 0 1-14 10 10 0 0 0-21-1 7 7 0 0 0-8 15z" fill="#C2410C" />
          <Polygon points="34,34 25,45 31,45 27,54 39,42 33,42" fill="#FACC15" />
        </Svg>
      );
    case 'lightning':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Polygon points="35,12 20,34 31,34 27,52 44,29 33,29" fill="#EA580C" />
        </Svg>
      );
    case 'hurricane':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Circle cx="32" cy="32" r="14" stroke="#BE123C" strokeWidth="5" strokeDasharray="16 8" />
          <Circle cx="32" cy="32" r="5" fill="#BE123C" />
        </Svg>
      );
    case 'tornado':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2F0EA" />
          <Line x1="16" y1="18" x2="48" y2="18" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <Line x1="20" y1="27" x2="44" y2="27" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <Line x1="24" y1="36" x2="40" y2="36" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="29" y1="45" x2="36" y2="45" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'flood':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Polygon points="20,26 32,16 44,26" fill="#C2410C" />
          <Rect x="22" y="26" width="20" height="14" fill="#FFFFFF" />
          <Path d="M10 42q7-4 14 0t14 0 16 0v10H10z" fill="#0284C7" />
        </Svg>
      );
    case 'rainbow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M12 46a20 20 0 0 1 40 0" stroke="#DC2626" strokeWidth="4" fill="none" />
          <Path d="M17 46a15 15 0 0 1 30 0" stroke="#FACC15" strokeWidth="4" fill="none" />
          <Path d="M22 46a10 10 0 0 1 20 0" stroke="#0284C7" strokeWidth="4" fill="none" />
        </Svg>
      );
    case 'cloud':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M18 42h28a8 8 0 0 0 1-16 12 12 0 0 0-23-2 9 9 0 0 0-6 18z" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
        </Svg>
      );
  }
};

/** 12 Emotion & Mood Portrait SVGs (zero emojis, custom flat-vector portraits for L2 Units 7-8). */
export const MoodSvg: React.FC<{ id: MoodId; size?: number }> = ({ id, size = 54 }) => {
  const bg =
    id === 'happy' || id === 'excited' || id === 'calm'
      ? '#E7F5EF'
      : id === 'sad' || id === 'bored' || id === 'tired'
      ? '#E8F3FA'
      : id === 'angry' || id === 'hot'
      ? '#FCEDF0'
      : '#FEF3C7';

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <Rect width="64" height="64" rx="16" fill={bg} />
      <Circle cx="32" cy="32" r="18" fill="#EAC3A8" stroke="#171714" strokeWidth="1.8" />
      <Circle cx="26" cy="28" r="2.2" fill="#171714" />
      <Circle cx="38" cy="28" r="2.2" fill="#171714" />
      {(id === 'happy' || id === 'excited' || id === 'calm') && (
        <Path d="M24 37c3 5 13 5 16 0" stroke="#047857" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      )}
      {(id === 'sad' || id === 'scared' || id === 'cold') && (
        <Path d="M24 41c3-4 13-4 16 0" stroke="#0369A1" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      )}
      {(id === 'angry' || id === 'hot') && (
        <G>
          <Line x1="22" y1="22" x2="29" y2="25" stroke="#BE123C" strokeWidth="2.4" strokeLinecap="round" />
          <Line x1="42" y1="22" x2="35" y2="25" stroke="#BE123C" strokeWidth="2.4" strokeLinecap="round" />
          <Path d="M25 40c4-3 10-3 14 0" stroke="#BE123C" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </G>
      )}
      {(id === 'bored' || id === 'tired' || id === 'hungry' || id === 'thirsty') && (
        <Line x1="25" y1="39" x2="39" y2="39" stroke="#535048" strokeWidth="2.6" strokeLinecap="round" />
      )}
    </Svg>
  );
};

/** 12 Transport Pictograms (LEVEL 2 Unit 9). */
export const TransportSvg: React.FC<{ id: TransportId; size?: number }> = ({ id, size = 54 }) => {
  switch (id) {
    case 'car':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M14 36l6-12h24l6 12v8H14z" fill="#0369A1" />
          <Circle cx="22" cy="46" r="4.5" fill="#171714" />
          <Circle cx="42" cy="46" r="4.5" fill="#171714" />
        </Svg>
      );
    case 'bus':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="12" y="18" width="40" height="24" rx="5" fill="#DC2626" />
          <Rect x="16" y="23" width="13" height="8" rx="2" fill="#FFFFFF" />
          <Rect x="33" y="23" width="15" height="8" rx="2" fill="#FFFFFF" />
          <Circle cx="22" cy="45" r="4.5" fill="#171714" />
          <Circle cx="42" cy="45" r="4.5" fill="#171714" />
        </Svg>
      );
    case 'train':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F5EF" />
          <Rect x="18" y="14" width="28" height="32" rx="6" fill="#047857" />
          <Rect x="22" y="20" width="20" height="10" rx="2" fill="#FFFFFF" />
          <Circle cx="25" cy="38" r="2.5" fill="#FDE047" />
          <Circle cx="39" cy="38" r="2.5" fill="#FDE047" />
        </Svg>
      );
    case 'subway':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="15" y="16" width="34" height="30" rx="9" fill="#6D28D9" />
          <Rect x="21" y="22" width="22" height="11" rx="2" fill="#DDD6FE" />
        </Svg>
      );
    case 'taxi':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF9C3" />
          <Rect x="25" y="18" width="14" height="6" rx="2" fill="#171714" />
          <Path d="M14 36l6-12h24l6 12v8H14z" fill="#EAB308" />
          <Circle cx="22" cy="46" r="4.5" fill="#171714" />
          <Circle cx="42" cy="46" r="4.5" fill="#171714" />
        </Svg>
      );
    case 'bicycle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Circle cx="20" cy="40" r="8" stroke="#4D7C0F" strokeWidth="3" />
          <Circle cx="44" cy="40" r="8" stroke="#4D7C0F" strokeWidth="3" />
          <Path d="M20 40l10-13h11l3 13" stroke="#171714" strokeWidth="2.8" />
        </Svg>
      );
    case 'motorbike':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Circle cx="19" cy="41" r="8" stroke="#171714" strokeWidth="3" />
          <Circle cx="45" cy="41" r="8" stroke="#171714" strokeWidth="3" />
          <Path d="M20 40l12-12h12l-4 12z" fill="#C2410C" />
        </Svg>
      );
    case 'airplane':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M12 36l14-4 14-16 6 2-7 14 11 2 4-5 3 2-3 8 3 6-3 2-5-4-11 2 5 11-5 2-12-13-14-3z" fill="#0369A1" />
        </Svg>
      );
    case 'helicopter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Line x1="16" y1="18" x2="48" y2="18" stroke="#171714" strokeWidth="3.5" strokeLinecap="round" />
          <Ellipse cx="32" cy="33" rx="14" ry="9" fill="#0284C7" />
        </Svg>
      );
    case 'ferry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="22" y="20" width="20" height="14" rx="2" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <Polygon points="12,34 52,34 45,48 19,48" fill="#0F766E" />
        </Svg>
      );
    case 'truck':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="22" width="26" height="20" rx="3" fill="#D97706" />
          <Polygon points="38,28 49,28 53,36 53,42 38,42" fill="#B45309" />
          <Circle cx="22" cy="45" r="4" fill="#171714" />
          <Circle cx="45" cy="45" r="4" fill="#171714" />
        </Svg>
      );
    case 'ambulance':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="12" y="22" width="40" height="20" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
          <Rect x="24" y="26" width="4" height="12" fill="#DC2626" />
          <Rect x="20" y="30" width="12" height="4" fill="#DC2626" />
          <Circle cx="22" cy="45" r="4" fill="#171714" />
          <Circle cx="42" cy="45" r="4" fill="#171714" />
        </Svg>
      );
  }
};
