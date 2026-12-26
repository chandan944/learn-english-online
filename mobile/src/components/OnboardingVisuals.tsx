import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { AvatarSvg, type AvatarId } from './AvatarSvg';
import { COLORS, RADIUS } from '../theme/tokens';

/** Screen 1 (NEW): Botanical 4-Step Visual Learning Method Diagram. */
export const MethodFlowBotanicalSvg: React.FC = () => (
  <Svg width="100%" height={190} viewBox="0 0 320 190">
    <Defs>
      <LinearGradient id="mBg" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0%" stopColor="#ECFDF5" />
        <Stop offset="100%" stopColor="#DCFCE7" />
      </LinearGradient>
      <LinearGradient id="mForest" x1="0" y1="0" x2="1" y2="0">
        <Stop offset="0%" stopColor="#0F291E" />
        <Stop offset="100%" stopColor="#14532D" />
      </LinearGradient>
    </Defs>
    <Rect width="320" height="190" rx="22" fill="url(#mBg)" stroke="#BBF7D0" strokeWidth="1.5" />
    <Circle cx="282" cy="36" r="24" fill="#A7F3D0" opacity={0.5} />
    <Circle cx="42" cy="156" r="28" fill="#BBF7D0" opacity={0.55} />

    {/* Connecting S-Curve Stem */}
    <Path
      d="M54 62 H160 M160 62 C210 62, 210 128, 160 128 H266"
      stroke="#86EFAC"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />
    <Path
      d="M54 62 H160 M160 62 C210 62, 210 128, 160 128 H266"
      stroke="#16A34A"
      strokeWidth="2.5"
      strokeDasharray="6 6"
      strokeLinecap="round"
      fill="none"
    />

    {/* Step 1 Pill: See Picture */}
    <Rect x="16" y="34" width="128" height="54" rx="14" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
    <Circle cx="36" cy="61" r="12" fill="#DCFCE7" />
    <Circle cx="36" cy="61" r="6.5" fill="#16A34A" />
    <SvgText x="54" y="56" fontSize="10.5" fontWeight="800" fill="#0F291E">1. See Picture</SvgText>
    <SvgText x="54" y="71" fontSize="8.5" fontWeight="600" fill="#476959">Clear visual scene</SvgText>

    {/* Step 2 Pill: Hear Voice */}
    <Rect x="176" y="34" width="128" height="54" rx="14" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
    <Circle cx="196" cy="61" r="12" fill="#E0F2FE" />
    <Path d="M191 59h3l4-3.5v11L194 63h-3z" fill="#0284C7" />
    <SvgText x="214" y="56" fontSize="10.5" fontWeight="800" fill="#0F291E">2. Hear HD</SvgText>
    <SvgText x="214" y="71" fontSize="8.5" fontWeight="600" fill="#476959">Natural slow audio</SvgText>

    {/* Step 3 Pill: Snap & Play */}
    <Rect x="16" y="102" width="128" height="54" rx="14" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
    <Circle cx="36" cy="129" r="12" fill="#FEF3C7" />
    <Rect x="31" y="124" width="10" height="10" rx="2.5" fill="#D97706" />
    <SvgText x="54" y="124" fontSize="10.5" fontWeight="800" fill="#0F291E">3. Play & Snap</SvgText>
    <SvgText x="54" y="139" fontSize="8.5" fontWeight="600" fill="#476959">Zero boring drills</SvgText>

    {/* Step 4 Pill: Speak Real */}
    <Rect x="176" y="102" width="128" height="54" rx="14" fill="url(#mForest)" />
    <Circle cx="196" cy="129" r="12" fill="#22C55E" />
    <Path d="M191 129l3.5 3.5 6-7" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <SvgText x="214" y="124" fontSize="10.5" fontWeight="800" fill="#FFFFFF">4. Speak Live</SvgText>
    <SvgText x="214" y="139" fontSize="8.5" fontWeight="600" fill="#A7D7BE">Cafe & real chat</SvgText>

    <SvgText x="160" y="176" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">
      3 MINUTES A DAY · VISUAL MEMORY PATH
    </SvgText>
  </Svg>
);

/** Screen 2: 8 Fanned Interactive Course Volumes Showcase in Botanical Shelf. */
export const EightBooksAtlasSvg: React.FC<{ activeIndex: number }> = ({ activeIndex }) => {
  const spines = [
    { label: 'L1', col: '#16A34A' },
    { label: 'L2', col: '#059669' },
    { label: 'L3', col: '#0284C7' },
    { label: 'L4', col: '#7C3AED' },
    { label: '1800', col: '#0D9488' },
    { label: 'DICT', col: '#EA580C' },
    { label: 'TALK', col: '#0F766E' },
    { label: 'GRAM', col: '#DB2777' },
  ];

  return (
    <Svg width="100%" height={190} viewBox="0 0 320 190">
      <Defs>
        <LinearGradient id="bookBg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#F0FDF4" />
          <Stop offset="100%" stopColor="#DCFCE7" />
        </LinearGradient>
      </Defs>
      <Rect width="320" height="190" rx="22" fill="url(#bookBg)" stroke="#BBF7D0" strokeWidth="1.5" />
      <Rect x="16" y="142" width="288" height="12" rx="6" fill="#0F291E" opacity={0.14} />
      {spines.map((b, i) => {
        const active = i === activeIndex;
        const x = 22 + i * 35;
        const y = active ? 24 : 46;
        const h = active ? 118 : 96;
        return (
          <G key={b.label}>
            {active ? <Circle cx={x + 15} cy={14} r="4" fill="#FACC15" /> : null}
            <Rect
              x={x}
              y={y}
              width="30"
              height={h}
              rx="8"
              fill={b.col}
              stroke={active ? '#0F291E' : '#FFFFFF'}
              strokeWidth={active ? 2.5 : 1.5}
            />
            <Rect x={x + 6} y={y + 12} width="18" height="4" rx="2" fill="#FFFFFF" opacity={0.78} />
            <SvgText
              x={x + 15}
              y={y + h - 14}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#FFFFFF"
            >
              {b.label}
            </SvgText>
          </G>
        );
      })}
      <SvgText x="160" y="175" textAnchor="middle" fontSize="10" fontWeight="800" fill="#15803D">
        8 PICTURE BOOKS + 1,800 ILLUSTRATED WORDS
      </SvgText>
    </Svg>
  );
};

/** Screen 3 (NEW): Real-World Cafe Simulation & Arcade Games Preview. */
export const CafeArcadePreviewSvg: React.FC = () => (
  <Svg width="100%" height={190} viewBox="0 0 320 190">
    <Defs>
      <LinearGradient id="cafeBg" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0%" stopColor="#FFFBEB" />
        <Stop offset="100%" stopColor="#DCFCE7" />
      </LinearGradient>
    </Defs>
    <Rect width="320" height="190" rx="22" fill="url(#cafeBg)" stroke="#BBF7D0" strokeWidth="1.5" />

    {/* Left: Sunny Cafe Card */}
    <Rect x="16" y="18" width="144" height="154" rx="16" fill="#0F291E" />
    <Rect x="28" y="30" width="94" height="18" rx="9" fill="#16A34A" />
    <SvgText x="75" y="42" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFFFFF">
      SUNNY CAFE SIM
    </SvgText>
    {/* Cup + Plate */}
    <Ellipse cx="88" cy="110" rx="34" ry="8" fill="#1E4D38" />
    <Rect x="64" y="72" width="40" height="36" rx="8" fill="#FFFFFF" />
    <Path d="M104 80 C114 80, 114 96, 104 96" stroke="#FFFFFF" strokeWidth="4" fill="none" />
    <Path d="M76 64 Q80 54 76 48 M90 64 Q94 54 90 48" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    <Rect x="26" y="126" width="124" height="34" rx="10" fill="#1E4D38" />
    <SvgText x="88" y="142" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">
      One iced coffee,
    </SvgText>
    <SvgText x="88" y="153" textAnchor="middle" fontSize="9" fontWeight="700" fill="#86EFAC">
      please! · Pay Card
    </SvgText>

    {/* Right: 2x2 Arcade Tiles */}
    <Rect x="172" y="18" width="62" height="72" rx="14" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="1.5" />
    <Circle cx="203" cy="46" r="15" fill="#EDE9FE" />
    <Polygon points="199,40 211,46 199,52" fill="#7C3AED" />
    <SvgText x="203" y="77" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F291E">Stories</SvgText>

    <Rect x="242" y="18" width="62" height="72" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
    <Circle cx="273" cy="46" r="15" fill="#E0F2FE" />
    <Circle cx="273" cy="46" r="8" fill="#0284C7" />
    <SvgText x="273" y="77" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F291E">Balloons</SvgText>

    <Rect x="172" y="100" width="62" height="72" rx="14" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="1.5" />
    <Circle cx="203" cy="128" r="15" fill="#FEF3C7" />
    <Path d="M196 128l5 5 8-9" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <SvgText x="203" y="159" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F291E">Spell</SvgText>

    <Rect x="242" y="100" width="62" height="72" rx="14" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
    <Circle cx="273" cy="128" r="15" fill="#DCFCE7" />
    <Rect x="266" y="121" width="14" height="14" rx="4" fill="#16A34A" />
    <SvgText x="273" y="159" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F291E">16+ Play</SvgText>
  </Svg>
);

/** Screen 4 (NEW): Kids Studio & Neural Voice Engine Preview. */
export const KidsVoicePreviewSvg: React.FC = () => (
  <Svg width="100%" height={190} viewBox="0 0 320 190">
    <Defs>
      <LinearGradient id="kvBg" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0%" stopColor="#EFF6FF" />
        <Stop offset="100%" stopColor="#ECFDF5" />
      </LinearGradient>
    </Defs>
    <Rect width="320" height="190" rx="22" fill="url(#kvBg)" stroke="#BFDBFE" strokeWidth="1.5" />

    {/* Kids Tiles */}
    <Rect x="20" y="22" width="84" height="76" rx="16" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
    <SvgText x="62" y="58" textAnchor="middle" fontSize="24" fontWeight="800" fill="#D97706">Aa</SvgText>
    <SvgText x="62" y="80" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#78350F">ABC + Phonics</SvgText>

    <Rect x="116" y="22" width="88" height="76" rx="16" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
    <Circle cx="160" cy="51" r="16" fill="#22C55E" />
    <Circle cx="155" cy="49" r="2.2" fill="#0F291E" />
    <Circle cx="165" cy="49" r="2.2" fill="#0F291E" />
    <Polygon points="157,54 163,54 160,59" fill="#FACC15" />
    <SvgText x="160" y="82" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#14532D">15 Kids Steps</SvgText>

    <Rect x="216" y="22" width="84" height="76" rx="16" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.5" />
    <Polygon points="258,36 263,46 274,48 266,55 268,66 258,61 248,66 250,55 242,48 253,46" fill="#A855F7" />
    <SvgText x="258" y="82" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#581C87">8 Mini-Games</SvgText>

    {/* Voice Waveform Strip */}
    <Rect x="20" y="112" width="280" height="58" rx="16" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
    <Circle cx="48" cy="141" r="17" fill="#16A34A" />
    <Path d="M42 138h4l5-4.5v15l-5-4.5h-4z" fill="#FFFFFF" />
    <SvgText x="74" y="135" fontSize="11" fontWeight="800" fill="#0F291E">Clear Neural HD Voice</SvgText>
    <SvgText x="74" y="152" fontSize="9" fontWeight="600" fill="#476959">Tap words or sentences to hear</SvgText>
    <Rect x="254" y="130" width="5" height="22" rx="2.5" fill="#16A34A" />
    <Rect x="263" y="124" width="5" height="34" rx="2.5" fill="#22C55E" />
    <Rect x="272" y="133" width="5" height="16" rx="2.5" fill="#4ADE80" />
    <Rect x="281" y="127" width="5" height="28" rx="2.5" fill="#16A34A" />
  </Svg>
);

/** Screen 5: Interactive Daily Goal Ring + Momentum Bar. */
export const DailyGoalRingSvg: React.FC<{ goal: 1 | 3 | 5 }> = ({ goal }) => {
  const pct = goal === 1 ? 0.34 : goal === 3 ? 0.68 : 0.96;
  const r = 48;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);
  const meta =
    goal === 1
      ? { title: 'Casual Rhythm', sub: '5 min / day · +350 XP', col: '#16A34A' }
      : goal === 3
      ? { title: 'Steady Fluency', sub: '15 min / day · +1,050 XP', col: '#059669' }
      : { title: 'Fast Track', sub: '25 min / day · +1,750 XP', col: '#0F291E' };

  return (
    <Svg width="100%" height={184} viewBox="0 0 320 184">
      <Defs>
        <LinearGradient id="gGoalBg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#ECFDF5" />
          <Stop offset="100%" stopColor="#D1FAE5" />
        </LinearGradient>
      </Defs>
      <Rect width="320" height="184" rx="22" fill="url(#gGoalBg)" stroke="#A7F3D0" strokeWidth="1.5" />
      <Circle cx="94" cy="92" r={r} stroke="#D1E7D9" strokeWidth="11" fill="#FFFFFF" />
      <Circle
        cx="94"
        cy="92"
        r={r}
        stroke={meta.col}
        strokeWidth="11"
        strokeLinecap="round"
        strokeDasharray={`${c} ${c}`}
        strokeDashoffset={offset}
        fill="none"
        rotation={-90}
        origin="94, 92"
      />
      <SvgText x="94" y="89" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0F291E">
        {goal}/d
      </SvgText>
      <SvgText x="94" y="108" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={meta.col}>
        DAILY GOAL
      </SvgText>

      <Rect x="156" y="46" width="148" height="92" rx="16" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
      <SvgText x="168" y="75" fontSize="13" fontWeight="800" fill="#0F291E">{meta.title}</SvgText>
      <SvgText x="168" y="96" fontSize="9.2" fontWeight="700" fill="#476959">{meta.sub}</SvgText>
      <Rect x="168" y="112" width="124" height="10" rx="5" fill="#E2EFE7" />
      <Rect x="168" y="112" width={Math.round(124 * pct)} height="10" rx="5" fill={meta.col} />
    </Svg>
  );
};

/** Screen 6: 4-Stage Botanical Fluency Staircase. */
export const TrackCompassSvg: React.FC<{ level: 'A1' | 'A2' | 'B1' | 'C1' }> = ({ level }) => {
  const tiers: Array<{ k: 'A1' | 'A2' | 'B1' | 'C1'; h: number; x: number; col: string }> = [
    { k: 'A1', h: 48, x: 30, col: '#22C55E' },
    { k: 'A2', h: 70, x: 96, col: '#16A34A' },
    { k: 'B1', h: 92, x: 162, col: '#059669' },
    { k: 'C1', h: 114, x: 228, col: '#0F291E' },
  ];

  return (
    <Svg width="100%" height={184} viewBox="0 0 320 184">
      <Rect width="320" height="184" rx="22" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="1.5" />
      {tiers.map((t) => {
        const y = 148 - t.h;
        const active = level === t.k;
        return (
          <G key={t.k}>
            {active && (
              <Polygon points={`${t.x + 28},${y - 8} ${t.x + 20},${y - 19} ${t.x + 36},${y - 19}`} fill="#0F291E" />
            )}
            <Rect
              x={t.x}
              y={y}
              width="56"
              height={t.h}
              rx="12"
              fill={t.col}
              opacity={active ? 1 : 0.35}
              stroke={active ? '#0F291E' : '#FFFFFF'}
              strokeWidth={active ? 2.5 : 1.5}
            />
            <SvgText x={t.x + 28} y={y + 24} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#FFFFFF">
              {t.k}
            </SvgText>
          </G>
        );
      })}
      <SvgText x="160" y="170" textAnchor="middle" fontSize="10" fontWeight="800" fill="#15803D">
        STARTING TRACK · LEVEL {level}
      </SvgText>
    </Svg>
  );
};

/** Screen 7: Botanical Picture Match Challenge (Compass). */
export const PictureQuizArtSvg: React.FC<{ solved: boolean | null }> = ({ solved }) => (
  <Svg width="100%" height={178} viewBox="0 0 320 178">
    <Rect
      width="320"
      height="178"
      rx="22"
      fill={solved === true ? '#DCFCE7' : '#FEF3C7'}
      stroke={solved === true ? '#86EFAC' : '#FDE68A'}
      strokeWidth="1.5"
    />
    <Circle cx="160" cy="78" r="48" fill="#FFFFFF" stroke={solved === true ? '#16A34A' : '#D97706'} strokeWidth="4" />
    <Circle cx="160" cy="78" r="36" fill="none" stroke="#D1E7D9" strokeWidth="1.5" />
    <Polygon points="160,44 169,78 151,78" fill="#DC2626" />
    <Polygon points="160,112 169,78 151,78" fill="#0F291E" />
    <Circle cx="160" cy="78" r="5" fill="#FACC15" />
    <SvgText x="160" y="154" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F291E">
      {solved === true ? 'Correct! A Compass points North, South, East, West.' : 'Tap the matching English word below'}
    </SvgText>
  </Svg>
);

/** Screen 8: Visual Color-Coded Sentence Snap Track. */
export const SnapGrammarTrackSvg: React.FC<{ choice: string | null }> = ({ choice }) => {
  const ok = choice === 'is';
  return (
    <Svg width="100%" height={178} viewBox="0 0 320 178">
      <Rect width="320" height="178" rx="22" fill="#ECFDF5" stroke="#BBF7D0" strokeWidth="1.5" />
      <Rect x="20" y="34" width="66" height="44" rx="13" fill="#0F291E" />
      <SvgText x="53" y="61" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">She</SvgText>

      <Rect
        x="94"
        y="34"
        width="64"
        height="44"
        rx="13"
        fill={!choice ? '#FFFFFF' : ok ? '#16A34A' : '#E11D48'}
        stroke={!choice ? '#16A34A' : '#0F291E'}
        strokeWidth="2.5"
        strokeDasharray={choice ? undefined : '5 4'}
      />
      <SvgText
        x="126"
        y="61"
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill={choice ? '#FFFFFF' : '#15803D'}
      >
        {choice ?? '___'}
      </SvgText>

      <Rect x="166" y="34" width="134" height="44" rx="13" fill="#0284C7" />
      <SvgText x="233" y="61" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">wearing a coat</SvgText>

      <Rect x="20" y="102" width="280" height="46" rx="14" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1.5" />
      <SvgText x="160" y="129" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={ok ? '#15803D' : '#476959'}>
        {ok ? 'Great! "She is" + verb-ing describes right now.' : 'Tip: Use "is" with he / she / it'}
      </SvgText>
    </Svg>
  );
};

/** Screen 9: Botanical Emerald Study Circle Chat + Coach Tip Preview. */
export const BuddyDialogueSvg: React.FC<{ topic: string }> = ({ topic }) => (
  <Svg width="100%" height={184} viewBox="0 0 320 184">
    <Rect width="320" height="184" rx="22" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="1.5" />
    <Rect x="20" y="20" width="188" height="62" rx="15" fill="#FFFFFF" stroke="#D1E7D9" strokeWidth="1.5" />
    <SvgText x="34" y="39" fontSize="9.5" fontWeight="800" fill="#15803D">SAMIR · STUDY PARTNER</SvgText>
    <SvgText x="34" y="55" fontSize="10.5" fontWeight="700" fill="#0F291E">How is your day going?</SvgText>
    <Rect x="34" y="62" width="144" height="14" rx="6" fill="#DCFCE7" />
    <SvgText x="40" y="72" fontSize="8" fontWeight="700" fill="#15803D">Tap Listen anytime</SvgText>

    <Rect x="104" y="96" width="198" height="46" rx="15" fill="#16A34A" />
    <SvgText x="118" y="115" fontSize="9.5" fontWeight="800" fill="#DCFCE7">YOU · REPLY</SvgText>
    <SvgText x="118" y="131" fontSize="10" fontWeight="700" fill="#FFFFFF">Ready to chat about {topic.slice(0, 14)}!</SvgText>

    <SvgText x="160" y="166" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">
      REAL-TIME 1-ON-1 CHAT + AUDIO
    </SvgText>
  </Svg>
);

/** Screen 10: Live Learner ID Card Rendering Chosen AvatarSvg & Name. */
export const IdentityStageSvg: React.FC<{ name: string; avatarId: AvatarId }> = ({ name, avatarId }) => (
  <View style={visualStyles.idStageCard}>
    <View style={visualStyles.idAvatarFrame}>
      <AvatarSvg id={avatarId} size={58} />
    </View>
    <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
      <View style={visualStyles.passChip}>
        <Text style={visualStyles.passChipTxt}>LEARNER PASS</Text>
      </View>
      <Text style={visualStyles.idNameTxt} numberOfLines={2}>
        {name.trim() || 'Guest Learner'}
      </Text>
    </View>
    <View style={visualStyles.idLvlBadge}>
      <Svg width="52" height="36" viewBox="0 0 52 36">
        <Rect width="52" height="36" rx="10" fill="#0F291E" />
        <SvgText x="26" y="16" textAnchor="middle" fontSize="8" fontWeight="700" fill="#A7D7BE">LVL 1</SvgText>
        <SvgText x="26" y="28" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">A1</SvgText>
      </Svg>
    </View>
  </View>
);

/** Screen 11: Privacy Shield & Local-First Speed Diagram. */
export const PrivacyVaultSvg: React.FC = () => (
  <Svg width="100%" height={184} viewBox="0 0 320 184">
    <Defs>
      <LinearGradient id="pBg" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0%" stopColor="#ECFDF5" />
        <Stop offset="100%" stopColor="#D1FAE5" />
      </LinearGradient>
    </Defs>
    <Rect width="320" height="184" rx="22" fill="url(#pBg)" stroke="#A7F3D0" strokeWidth="1.5" />
    <Path
      d="M160 22 L222 44 V92 C222 130 195 154 160 165 C125 154 98 130 98 92 V44 Z"
      fill="#0F291E"
      stroke="#FFFFFF"
      strokeWidth="4"
    />
    <Circle cx="160" cy="84" r="24" fill="#16A34A" />
    <Path d="M149 84l7.5 7.5 14.5-15" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <SvgText x="160" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#A7D7BE">
      ZERO ADS · PRIVATE
    </SvgText>
  </Svg>
);

/** Screen 12: Botanical Forest Account Gateway Card with Live AvatarSvg. */
export const AuthGatewaySvg: React.FC<{ avatarId: AvatarId; title: string; subtitle: string }> = ({
  avatarId,
  title,
  subtitle,
}) => (
  <View style={visualStyles.authBanner}>
    <View style={visualStyles.authAvatarWrap}>
      <AvatarSvg id={avatarId} size={56} />
    </View>
    <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
      <Text style={visualStyles.authBannerTitle}>{title}</Text>
      <Text style={visualStyles.authBannerSub}>{subtitle}</Text>
    </View>
  </View>
);

export const GoogleLogoSvg: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path
      d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.3z"
      fill="#4285F4"
    />
    <Path
      d="M12 22c2.7 0 5-.9 6.7-2.4l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-4.9-1.8-5.7-4.3H3v2.6C4.7 19.8 8.1 22 12 22z"
      fill="#34A853"
    />
    <Path
      d="M6.3 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H3C2.4 8.9 2 10.4 2 12s.4 3.1 1 4.4l3.3-2.6z"
      fill="#FBBC05"
    />
    <Path
      d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 2.9 14.7 2 12 2 8.1 2 4.7 4.2 3 7.6l3.3 2.6c.8-2.5 3-4.3 5.7-4.3z"
      fill="#EA4335"
    />
  </Svg>
);

const visualStyles = StyleSheet.create({
  idStageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.foundationsBorder,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  idAvatarFrame: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1.5,
    borderColor: COLORS.foundationsBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  idLvlBadge: { alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  passChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: '#DCFCE7',
  },
  passChipTxt: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.5, color: '#15803D' },
  idNameTxt: { fontSize: 17.5, lineHeight: 23, fontWeight: '800', color: '#0F291E' },
  authBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.forestDark,
    borderWidth: 1,
    borderColor: COLORS.forestBorder,
  },
  authAvatarWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: COLORS.elevated,
    borderWidth: 2,
    borderColor: COLORS.emeraldBtn,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  authBannerTitle: { fontSize: 16.5, lineHeight: 22, fontWeight: '800', color: '#FFFFFF' },
  authBannerSub: { fontSize: 12, lineHeight: 17, fontWeight: '600', color: '#A7D7BE' },
});
