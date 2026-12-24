import React from 'react';
import Svg, {
  Circle,
  Defs,
  G,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { AvatarSvg, type AvatarId } from './AvatarSvg';

/** Screen 1: Layered stepping-stone fluency path artwork. */
export const HeroJourneySvg: React.FC = () => (
  <Svg width="100%" height={184} viewBox="0 0 320 184">
    <Defs>
      <LinearGradient id="heroBg" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0%" stopColor="#E7F4F2" />
        <Stop offset="100%" stopColor="#F2EDFD" />
      </LinearGradient>
    </Defs>
    <Rect width="320" height="184" rx="20" fill="url(#heroBg)" />
    <Circle cx="265" cy="40" r="28" fill="#B8DDD7" opacity="0.55" />
    <Circle cx="52" cy="144" r="34" fill="#D5C4F8" opacity="0.45" />

    {/* Curved Journey Ribbon */}
    <Path
      d="M42 142 C96 142, 92 78, 160 88 C226 98, 224 44, 274 44"
      stroke="#0F766E"
      strokeWidth="6"
      strokeLinecap="round"
      strokeDasharray="10 8"
      fill="none"
    />

    {/* Milestones */}
    <Circle cx="42" cy="142" r="14" fill="#0F766E" stroke="#FFFFFF" strokeWidth="3.5" />
    <SvgText x="42" y="146" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">A1</SvgText>

    <Circle cx="136" cy="94" r="14" fill="#0369A1" stroke="#FFFFFF" strokeWidth="3.5" />
    <SvgText x="136" y="98" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">A2</SvgText>

    <Circle cx="212" cy="70" r="14" fill="#6D28D9" stroke="#FFFFFF" strokeWidth="3.5" />
    <SvgText x="212" y="74" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">B1</SvgText>

    <Circle cx="274" cy="44" r="17" fill="#171714" stroke="#FFFFFF" strokeWidth="3.5" />
    <SvgText x="274" y="48" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FAF9F6">C1</SvgText>

    {/* Dialogue Card Preview */}
    <Rect x="22" y="22" width="138" height="44" rx="12" fill="#FFFFFF" stroke="#B8DDD7" strokeWidth="1.5" />
    <Circle cx="42" cy="44" r="10" fill="#E7F4F2" />
    <Path d="M38 44l3 3 5-6" stroke="#0F766E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <SvgText x="60" y="40" fontSize="10" fontWeight="800" fill="#171714">Hello, I'm Maya!</SvgText>
    <SvgText x="60" y="54" fontSize="8.5" fontWeight="600" fill="#736F65">Visual English Steps</SvgText>
  </Svg>
);

/** Screen 2: 8 Fanned Interactive Course Volumes Showcase. */
export const EightBooksAtlasSvg: React.FC<{ activeIndex: number }> = ({ activeIndex }) => {
  const spines = [
    { label: 'L1', col: '#0F766E' },
    { label: 'L2', col: '#4D7C0F' },
    { label: 'L3', col: '#0369A1' },
    { label: 'L4', col: '#6D28D9' },
    { label: 'VB', col: '#047857' },
    { label: 'DICT', col: '#C2410C' },
    { label: '1500', col: '#0F766E' },
    { label: 'GRAM', col: '#BE123C' },
  ];

  return (
    <Svg width="100%" height={184} viewBox="0 0 320 184">
      <Rect width="320" height="184" rx="20" fill="#F2F0EA" />
      <Rect x="16" y="138" width="288" height="12" rx="6" fill="#DDD8CE" />
      {spines.map((b, i) => {
        const active = i === activeIndex;
        const x = 22 + i * 35;
        const y = active ? 24 : 44;
        const h = active ? 114 : 94;
        return (
          <G key={b.label}>
            <Rect
              x={x}
              y={y}
              width="30"
              height={h}
              rx="7"
              fill={b.col}
              stroke={active ? '#171714' : '#FFFFFF'}
              strokeWidth={active ? 2.5 : 1.5}
            />
            <Rect x={x + 6} y={y + 12} width="18" height="4" rx="2" fill="#FFFFFF" opacity="0.7" />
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
      <SvgText x="160" y="170" textAnchor="middle" fontSize="10" fontWeight="800" fill="#535048">
        ALL 8 ILLUSTRATED ENGLISH VOLUMES UNLOCKED
      </SvgText>
    </Svg>
  );
};

/** Screen 3: Interactive Daily Goal Ring + Momentum Bar. */
export const DailyGoalRingSvg: React.FC<{ goal: 1 | 3 | 5 }> = ({ goal }) => {
  const pct = goal === 1 ? 0.34 : goal === 3 ? 0.68 : 0.96;
  const r = 48;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);
  const meta =
    goal === 1
      ? { title: 'Casual Rhythm', sub: '5 min / day · +350 XP weekly', col: '#047857' }
      : goal === 3
      ? { title: 'Steady Fluency', sub: '15 min / day · +1,050 XP weekly', col: '#0369A1' }
      : { title: 'Fast Track', sub: '25 min / day · +1,750 XP weekly', col: '#6D28D9' };

  return (
    <Svg width="100%" height={184} viewBox="0 0 320 184">
      <Rect width="320" height="184" rx="20" fill="#E8F3FA" />
      <Circle cx="102" cy="92" r={r} stroke="#CBD5E1" strokeWidth="11" fill="#FFFFFF" />
      <Circle
        cx="102"
        cy="92"
        r={r}
        stroke={meta.col}
        strokeWidth="11"
        strokeLinecap="round"
        strokeDasharray={`${c} ${c}`}
        strokeDashoffset={offset}
        fill="none"
        rotation={-90}
        origin="102, 92"
      />
      <SvgText x="102" y="89" textAnchor="middle" fontSize="22" fontWeight="800" fill="#171714">
        {goal}/d
      </SvgText>
      <SvgText x="102" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={meta.col}>
        DAILY GOAL
      </SvgText>

      <Rect x="170" y="48" width="132" height="88" rx="14" fill="#FFFFFF" stroke="#B5D8EC" strokeWidth="1.5" />
      <SvgText x="184" y="76" fontSize="13" fontWeight="800" fill="#171714">{meta.title}</SvgText>
      <SvgText x="184" y="96" fontSize="9.5" fontWeight="700" fill="#535048">{meta.sub}</SvgText>
      <Rect x="184" y="110" width="104" height="10" rx="5" fill="#E2E8F0" />
      <Rect x="184" y="110" width={Math.round(104 * pct)} height="10" rx="5" fill={meta.col} />
    </Svg>
  );
};

/** Screen 4: 4-Stage Architectural Level Podium. */
export const TrackCompassSvg: React.FC<{ level: 'A1' | 'A2' | 'B1' | 'C1' }> = ({ level }) => {
  const tiers: Array<{ k: 'A1' | 'A2' | 'B1' | 'C1'; h: number; x: number; col: string }> = [
    { k: 'A1', h: 46, x: 30, col: '#0F766E' },
    { k: 'A2', h: 68, x: 96, col: '#4D7C0F' },
    { k: 'B1', h: 90, x: 162, col: '#0369A1' },
    { k: 'C1', h: 112, x: 228, col: '#6D28D9' },
  ];

  return (
    <Svg width="100%" height={184} viewBox="0 0 320 184">
      <Rect width="320" height="184" rx="20" fill="#F2EDFD" />
      {tiers.map((t) => {
        const y = 148 - t.h;
        const active = level === t.k;
        return (
          <G key={t.k}>
            {active && (
              <Polygon points={`${t.x + 28},${y - 8} ${t.x + 21},${y - 18} ${t.x + 35},${y - 18}`} fill="#171714" />
            )}
            <Rect
              x={t.x}
              y={y}
              width="56"
              height={t.h}
              rx="10"
              fill={t.col}
              opacity={active ? 1 : 0.42}
              stroke={active ? '#171714' : '#FFFFFF'}
              strokeWidth={active ? 2.5 : 1.5}
            />
            <SvgText x={t.x + 28} y={y + 24} textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">
              {t.k}
            </SvgText>
          </G>
        );
      })}
      <SvgText x="160" y="170" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6D28D9">
        ADAPTIVE START TRACK: LEVEL {level} SELECTED
      </SvgText>
    </Svg>
  );
};

/** Screen 5: Mini Picture Match Challenge (Compass & Travel). */
export const PictureQuizArtSvg: React.FC<{ solved: boolean | null }> = ({ solved }) => (
  <Svg width="100%" height={176} viewBox="0 0 320 176">
    <Rect width="320" height="176" rx="20" fill={solved === true ? '#E7F5EF' : '#FCF0E9'} />
    <Circle cx="160" cy="78" r="48" fill="#FFFFFF" stroke={solved === true ? '#047857' : '#C2410C'} strokeWidth="4" />
    <Circle cx="160" cy="78" r="36" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
    <Polygon points="160,46 168,78 152,78" fill="#C2410C" />
    <Polygon points="160,110 168,78 152,78" fill="#0F766E" />
    <Circle cx="160" cy="78" r="5" fill="#171714" />
    <SvgText x="160" y="152" textAnchor="middle" fontSize="11" fontWeight="800" fill="#171714">
      {solved === true ? 'Correct! This tool shows North, East, South, West.' : 'Tap the English word for this travel instrument'}
    </SvgText>
  </Svg>
);

/** Screen 6: Visual Color-Coded Sentence Snap Track. */
export const SnapGrammarTrackSvg: React.FC<{ choice: string | null }> = ({ choice }) => {
  const ok = choice === 'is';
  return (
    <Svg width="100%" height={176} viewBox="0 0 320 176">
      <Rect width="320" height="176" rx="20" fill="#EFF6E3" />
      <Rect x="22" y="34" width="66" height="44" rx="12" fill="#0F766E" />
      <SvgText x="55" y="61" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">She</SvgText>

      <Rect
        x="96"
        y="34"
        width="64"
        height="44"
        rx="12"
        fill={!choice ? '#FFFFFF' : ok ? '#047857' : '#BE123C'}
        stroke={!choice ? '#4D7C0F' : '#171714'}
        strokeWidth="2.5"
        strokeDasharray={choice ? undefined : '5 4'}
      />
      <SvgText
        x="128"
        y="61"
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill={choice ? '#FFFFFF' : '#4D7C0F'}
      >
        {choice ?? '___'}
      </SvgText>

      <Rect x="168" y="34" width="130" height="44" rx="12" fill="#0369A1" />
      <SvgText x="233" y="61" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">wearing a coat</SvgText>

      <Rect x="26" y="102" width="268" height="44" rx="12" fill="#FFFFFF" stroke="#CBE0AB" strokeWidth="1.5" />
      <SvgText x="160" y="128" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={ok ? '#047857' : '#535048'}>
        {ok ? 'Great! Present Continuous = Subject + is + verb-ing' : 'Rule: Use "is" with he / she / it happening right now'}
      </SvgText>
    </Svg>
  );
};

/** Screen 7: Dual Study Circle Dialogue Bubbles. */
export const BuddyDialogueSvg: React.FC<{ topic: string }> = ({ topic }) => (
  <Svg width="100%" height={176} viewBox="0 0 320 176">
    <Rect width="320" height="176" rx="20" fill="#E7F4F2" />
    {/* Left Bubble */}
    <Rect x="24" y="24" width="174" height="46" rx="14" fill="#FFFFFF" stroke="#B8DDD7" strokeWidth="1.5" />
    <SvgText x="38" y="44" fontSize="10" fontWeight="800" fill="#0F766E">MAYA · CAFE PROMPT</SvgText>
    <SvgText x="38" y="60" fontSize="10" fontWeight="700" fill="#171714">Could I have an iced latte?</SvgText>

    {/* Right Bubble */}
    <Rect x="122" y="86" width="174" height="46" rx="14" fill="#171714" />
    <SvgText x="136" y="106" fontSize="10" fontWeight="800" fill="#B8DDD7">YOU · REPLY</SvgText>
    <SvgText x="136" y="122" fontSize="10" fontWeight="700" fill="#FFFFFF">Sure! Ready to practice {topic}.</SvgText>

    <SvgText x="160" y="158" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F766E">
      REAL FRIEND CHAT + INSTANT VOICE PLAYBACK
    </SvgText>
  </Svg>
);

/** Screen 8: Live Profile Spotlight Preview Card. */
export const IdentityStageSvg: React.FC<{ name: string }> = ({ name }) => (
  <Svg width="100%" height={116} viewBox="0 0 320 116">
    <Rect width="320" height="116" rx="18" fill="#F2F0EA" />
    <Rect x="22" y="18" width="276" height="80" rx="16" fill="#FFFFFF" stroke="#DDD8CE" strokeWidth="1.5" />
    <SvgText x="44" y="48" fontSize="10" fontWeight="800" fill="#0F766E">LEARNER BADGE PREVIEW</SvgText>
    <SvgText x="44" y="70" fontSize="17" fontWeight="800" fill="#171714">
      {(name.trim() || 'Guest Learner').slice(0, 22)}
    </SvgText>
    <Rect x="218" y="40" width="62" height="36" rx="10" fill="#E7F4F2" />
    <SvgText x="249" y="62" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F766E">LEVEL 1</SvgText>
  </Svg>
);

/** Screen 9: Privacy Shield & Local-First Speed Diagram. */
export const PrivacyVaultSvg: React.FC = () => (
  <Svg width="100%" height={184} viewBox="0 0 320 184">
    <Rect width="320" height="184" rx="20" fill="#E7F5EF" />
    <Path
      d="M160 28 L216 48 V92 C216 128 192 152 160 162 C128 152 104 128 104 92 V48 Z"
      fill="#047857"
      stroke="#FFFFFF"
      strokeWidth="4"
    />
    <Circle cx="160" cy="88" r="22" fill="#FFFFFF" />
    <Path d="M150 88l7 7 14-14" stroke="#047857" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <SvgText x="160" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">
      ZERO ADS · PRIVATE
    </SvgText>
  </Svg>
);

/** Screen 10: Minimal Gateway Header + Multi-Color Google G Emblem. */
export const AuthGatewaySvg: React.FC<{ avatarId: AvatarId }> = ({ avatarId }) => (
  <Svg width="100%" height={110} viewBox="0 0 320 110">
    <Rect width="320" height="110" rx="18" fill="#E7F4F2" />
    <Circle cx="64" cy="55" r="32" fill="#FFFFFF" stroke="#B8DDD7" strokeWidth="2" />
    <SvgText x="64" y="59" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F766E">
      {avatarId.toUpperCase()}
    </SvgText>
    <SvgText x="114" y="46" fontSize="15" fontWeight="800" fill="#171714">Ready to Begin</SvgText>
    <SvgText x="114" y="66" fontSize="10.5" fontWeight="600" fill="#535048">
      Sign in with Google, Email, or jump in as Guest.
    </SvgText>
  </Svg>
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

export const MiniAvatarChip: React.FC<{ avatarId: AvatarId }> = ({ avatarId }) => (
  <AvatarSvg id={avatarId} size={44} />
);
