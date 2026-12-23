import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
} from 'react-native-svg';

/** Rich full-width editorial scene banners for Units 03–05 (cohesive with generated artwork). */
export const Unit03SceneBanner: React.FC<{ height?: number }> = ({ height = 184 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 184" preserveAspectRatio="xMidYMid slice">
    <Defs>
      <LinearGradient id="u3bg" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0" stopColor="#FDECE3" />
        <Stop offset="1" stopColor="#FAF9F6" />
      </LinearGradient>
    </Defs>
    <Rect width="384" height="184" fill="url(#u3bg)" />
    {/* Soft celebration arches */}
    <Circle cx="320" cy="40" r="64" fill="#F9D9C8" opacity={0.45} />
    <Circle cx="52" cy="148" r="70" fill="#E7F4F2" opacity={0.6} />
    {/* Minimal pennant bunting */}
    <Path d="M0 24 Q192 52 384 22" stroke="#C8C1B4" strokeWidth="1.4" fill="none" />
    <Polygon points="44,30 62,32 52,50" fill="#0F766E" opacity={0.85} />
    <Polygon points="96,35 114,36 104,54" fill="#C2410C" opacity={0.85} />
    <Polygon points="154,38 172,38 163,56" fill="#F59E0B" opacity={0.85} />
    <Polygon points="218,37 236,36 227,54" fill="#6D28D9" opacity={0.8} />
    <Polygon points="274,33 292,31 284,49" fill="#4D7C0F" opacity={0.8} />
    <Polygon points="330,27 348,25 340,43" fill="#C2410C" opacity={0.8} />
    {/* Confetti dots */}
    <Circle cx="136" cy="70" r="3" fill="#0F766E" />
    <Circle cx="256" cy="64" r="3.5" fill="#F59E0B" />
    <Circle cx="292" cy="94" r="2.8" fill="#6D28D9" />
    <Circle cx="86" cy="82" r="2.6" fill="#C2410C" />
    {/* Warm table */}
    <Rect x="72" y="136" width="240" height="48" rx="10" fill="#E6C6A8" />
    {/* Side friends silhouettes */}
    <Circle cx="102" cy="88" r="14" fill="#E6B89C" />
    <Path d="M88 85c2-11 26-11 28 0-8-4-20-4-28 0z" fill="#1F2937" />
    <Path d="M74 138c3-22 14-34 28-34s25 12 28 34z" fill="#0F766E" />
    <Circle cx="282" cy="90" r="13.5" fill="#B57B5A" />
    <Path d="M268 87c3-11 25-11 28 0-6-5-22-5-28 0z" fill="#272422" />
    <Path d="M254 138c3-21 14-33 28-33s25 12 28 33z" fill="#C2410C" />
    {/* Center layered birthday cake */}
    <Ellipse cx="192" cy="142" rx="54" ry="8" fill="#DDD8CE" />
    <Rect x="148" y="106" width="88" height="36" rx="8" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2" />
    <Path d="M148 118c11 8 22 8 33 0 11 8 22 8 33 0 11 8 22 8 22 0" stroke="#C2410C" strokeWidth="2.5" fill="none" />
    <Rect x="164" y="84" width="56" height="24" rx="6" fill="#FCF0E9" stroke="#C2410C" strokeWidth="2" />
    {/* 3 glowing candles */}
    <Rect x="176" y="66" width="4.5" height="18" rx="2" fill="#0F766E" />
    <Rect x="190" y="62" width="4.5" height="22" rx="2" fill="#6D28D9" />
    <Rect x="204" y="66" width="4.5" height="18" rx="2" fill="#4D7C0F" />
    <Circle cx="178.2" cy="59" r="5" fill="#FDE68A" />
    <Circle cx="192.2" cy="55" r="5.5" fill="#FDE68A" />
    <Circle cx="206.2" cy="59" r="5" fill="#FDE68A" />
    <Path d="M178.2 53c2.4 3 3.2 5.4 0 8.5-3.2-3.1-2.4-5.5 0-8.5z" fill="#F59E0B" />
    <Path d="M192.2 49c2.5 3.2 3.3 5.7 0 9-3.3-3.3-2.5-5.8 0-9z" fill="#F59E0B" />
    <Path d="M206.2 53c2.4 3 3.2 5.4 0 8.5-3.2-3.1-2.4-5.5 0-8.5z" fill="#F59E0B" />
  </Svg>
);

export const Unit04SceneBanner: React.FC<{ height?: number }> = ({ height = 184 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 184" preserveAspectRatio="xMidYMid slice">
    <Defs>
      <LinearGradient id="u4bg" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#EFF6E3" />
        <Stop offset="1" stopColor="#FAF9F6" />
      </LinearGradient>
    </Defs>
    <Rect width="384" height="184" fill="url(#u4bg)" />
    {/* Soft garden canopy */}
    <Circle cx="36" cy="48" r="58" fill="#CBE0AB" opacity={0.65} />
    <Circle cx="352" cy="54" r="64" fill="#B4DFC9" opacity={0.55} />
    <Circle cx="288" cy="20" r="40" fill="#D9ECC0" opacity={0.7} />
    {/* Rolling lawn */}
    <Path d="M0 132 Q110 112 220 128 T384 120 V184 H0 Z" fill="#C9DFA8" />
    <Path d="M0 148 Q160 134 384 150 V184 H0 Z" fill="#B1CE88" />
    {/* Tree trunk + perch */}
    <Rect x="320" y="64" width="12" height="72" rx="4" fill="#8C5E3C" />
    <Path d="M320 96 L284 86" stroke="#8C5E3C" strokeWidth="5" strokeLinecap="round" />
    {/* Parrot on branch */}
    <Path d="M276 86c0-10 5-17 11-17 5 0 7 4 7 9 0 8-5 14-11 14h-7v-6z" fill="#16A34A" />
    <Circle cx="286" cy="72" r="5" fill="#EAB308" />
    <Circle cx="287" cy="71" r="1" fill="#171714" />
    {/* Family silhouettes standing warmly */}
    {/* Grandparent */}
    <Circle cx="104" cy="74" r="11" fill="#EAC3A8" />
    <Path d="M93 70c2-8 20-8 22 0z" fill="#D6D3CD" />
    <Path d="M88 134c2-28 8-44 16-44s14 16 16 44z" fill="#6D28D9" />
    {/* Mother */}
    <Circle cx="148" cy="68" r="12" fill="#C88B65" />
    <Path d="M135 66c2-11 24-11 26 0v14h-26z" fill="#1F2937" />
    <Path d="M130 136c2-31 9-50 18-50s16 19 18 50z" fill="#0F766E" />
    {/* Father */}
    <Circle cx="196" cy="64" r="12.5" fill="#A96F4C" />
    <Path d="M184 61c3-10 21-10 24 0z" fill="#171714" />
    <Path d="M176 136c2-34 10-54 20-54s18 20 20 54z" fill="#C2410C" />
    {/* Child */}
    <Circle cx="236" cy="92" r="10" fill="#E6B89C" />
    <Path d="M222 138c2-22 6-34 14-34s12 12 14 34z" fill="#0369A1" />
    {/* Foreground Dog */}
    <Ellipse cx="78" cy="148" rx="18" ry="11" fill="#D29A6C" />
    <Circle cx="94" cy="138" r="9.5" fill="#D29A6C" />
    <Ellipse cx="99" cy="139" rx="3.5" ry="6.5" fill="#8C5230" />
    <Circle cx="96" cy="135" r="1.3" fill="#171714" />
    {/* Foreground Rabbit */}
    <Ellipse cx="182" cy="150" rx="12" ry="9" fill="#FAF9F6" stroke="#C8C1B4" strokeWidth="1.2" />
    <Ellipse cx="190" cy="134" rx="2.8" ry="8" fill="#FAF9F6" stroke="#C8C1B4" strokeWidth="1.1" />
    <Ellipse cx="195" cy="134" rx="2.8" ry="8" fill="#FAF9F6" stroke="#C8C1B4" strokeWidth="1.1" />
    <Circle cx="194" cy="144" r="7" fill="#FAF9F6" stroke="#C8C1B4" strokeWidth="1.2" />
    <Circle cx="197" cy="143" r="1.1" fill="#171714" />
    {/* Foreground Cat */}
    <Ellipse cx="268" cy="152" rx="15" ry="9" fill="#535048" />
    <Circle cx="280" cy="142" r="8" fill="#535048" />
    <Polygon points="274,136 276,129 280,135" fill="#535048" />
    <Polygon points="281,135 285,129 287,136" fill="#535048" />
    <Circle cx="283" cy="141" r="1.2" fill="#FFFFFF" />
  </Svg>
);

export const Unit05SceneBanner: React.FC<{ height?: number }> = ({ height = 184 }) => (
  <Svg width="100%" height={height} viewBox="0 0 384 184" preserveAspectRatio="xMidYMid slice">
    <Defs>
      <LinearGradient id="u5bg" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#F2EDFD" />
        <Stop offset="1" stopColor="#FAF9F6" />
      </LinearGradient>
    </Defs>
    <Rect width="384" height="184" fill="url(#u5bg)" />
    {/* Floor plane */}
    <Rect y="114" width="384" height="70" fill="#EFE8DC" />
    {/* Sunny window (FAR zone) */}
    <Rect x="226" y="18" width="96" height="74" rx="8" fill="#FFFFFF" stroke="#D5C4F8" strokeWidth="3" />
    <Path d="M274 18 V92 M226 55 H322" stroke="#D5C4F8" strokeWidth="2.5" />
    {/* Potted plant far */}
    <Rect x="336" y="88" width="22" height="24" rx="4" fill="#C2410C" />
    <Ellipse cx="347" cy="70" rx="14" ry="20" fill="#047857" />
    <Ellipse cx="338" cy="76" rx="9" ry="13" rotation={-25} origin="338, 76" fill="#0F766E" />
    {/* Far floor lamp */}
    <Path d="M196 116 V42" stroke="#535048" strokeWidth="2.5" />
    <Polygon points="178,44 214,44 206,24 186,24" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
    <Ellipse cx="196" cy="116" rx="12" ry="3.5" fill="#535048" />
    {/* Far backpack on rug */}
    <Ellipse cx="274" cy="134" rx="58" ry="14" fill="#D5C4F8" opacity={0.6} />
    <Rect x="254" y="86" width="34" height="40" rx="10" fill="#6D28D9" />
    <Rect x="261" y="102" width="20" height="14" rx="4" fill="#8B5CF6" />
    <Path d="M264 86 C264 78, 278 78, 278 86" stroke="#4C1D95" strokeWidth="3" fill="none" />
    {/* Dashed perspective cue */}
    <Path d="M158 134 H244" stroke="#6D28D9" strokeWidth="1.8" strokeDasharray="5 5" opacity={0.6} />
    {/* NEAR foreground wooden coffee table */}
    <Rect x="28" y="122" width="136" height="12" rx="5" fill="#B07D52" />
    <Rect x="42" y="134" width="8" height="42" rx="2" fill="#8C5E3C" />
    <Rect x="142" y="134" width="8" height="42" rx="2" fill="#8C5E3C" />
    {/* Mug on table */}
    <Rect x="46" y="102" width="22" height="20" rx="4" fill="#0F766E" />
    <Path d="M68 106 C76 106, 76 118, 68 118" stroke="#0F766E" strokeWidth="3" fill="none" />
    {/* Notebook & glasses on table */}
    <Rect x="82" y="112" width="44" height="10" rx="3" fill="#FFFFFF" stroke="#C8C1B4" strokeWidth="1.5" />
    <Circle cx="138" cy="116" r="5" stroke="#171714" strokeWidth="1.6" fill="none" />
    <Circle cx="151" cy="116" r="5" stroke="#171714" strokeWidth="1.6" fill="none" />
    <Path d="M143 116 H146" stroke="#171714" strokeWidth="1.5" />
  </Svg>
);
