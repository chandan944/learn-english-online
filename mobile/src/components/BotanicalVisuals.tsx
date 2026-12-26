import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Polygon,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

/** Soft sunlit mint aura behind top headers on Home & Learning Path. */
export const AmbientMintGlow: React.FC<{ height?: number }> = ({ height = 180 }) => (
  <View pointerEvents="none" style={[styles.glowWrap, { height }]}>
    <Svg width="100%" height={height} viewBox="0 0 400 180" preserveAspectRatio="none">
      <Defs>
        <RadialGradient id="gLeft" cx="15%" cy="10%" rx="60%" ry="70%">
          <Stop offset="0%" stopColor="#BBF7D0" stopOpacity="0.68" />
          <Stop offset="100%" stopColor="#F4FAF6" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="gRight" cx="85%" cy="15%" rx="55%" ry="65%">
          <Stop offset="0%" stopColor="#D9F99D" stopOpacity="0.45" />
          <Stop offset="100%" stopColor="#F4FAF6" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect width="400" height="180" fill="url(#gLeft)" />
      <Rect width="400" height="180" fill="url(#gRight)" />
    </Svg>
  </View>
);

/**
 * Original copyright-safe brand mascot: "Pip", the Mint-Teal Songbird with Sprout Crown.
 * Drawn purely with vector gradients for sharp rendering at all densities.
 */
export const PipMascotHeroSvg: React.FC<{ height?: number }> = ({ height = 290 }) => (
  <View style={{ width: '100%', height, overflow: 'hidden', backgroundColor: '#DCFCE7' }}>
    <Svg width="100%" height="100%" viewBox="0 0 380 300" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#ECFEFF" />
          <Stop offset="55%" stopColor="#D9F99D" stopOpacity="0.6" />
          <Stop offset="100%" stopColor="#86EFAC" />
        </LinearGradient>
        <LinearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#65A30D" />
          <Stop offset="100%" stopColor="#3F6212" />
        </LinearGradient>
        <LinearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#4ADE80" />
          <Stop offset="100%" stopColor="#15803D" />
        </LinearGradient>
        <LinearGradient id="pipBody" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#34D399" />
          <Stop offset="100%" stopColor="#059669" />
        </LinearGradient>
        <LinearGradient id="pedestal" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#FDE047" />
          <Stop offset="100%" stopColor="#D97706" />
        </LinearGradient>
      </Defs>

      {/* Sunlit Morning Sky & Soft Clouds */}
      <Rect width="380" height="300" fill="url(#skyGrad)" />
      <Circle cx="65" cy="48" r="22" fill="#FFFFFF" opacity={0.75} />
      <Circle cx="86" cy="52" r="16" fill="#FFFFFF" opacity={0.75} />
      <Circle cx="305" cy="42" r="24" fill="#FFFFFF" opacity={0.68} />
      <Circle cx="282" cy="48" r="15" fill="#FFFFFF" opacity={0.68} />

      {/* Rolling Meadow Hills */}
      <Path d="M-10 215 Q95 162 195 198 T395 195 L395 300 L-10 300 Z" fill="url(#hillBack)" opacity={0.85} />
      <Path d="M-10 232 Q125 182 230 220 T395 210 L395 300 L-10 300 Z" fill="url(#hillFront)" />

      {/* Stylized Meadow Trees */}
      <Rect x="28" y="176" width="8" height="36" rx="4" fill="#78350F" />
      <Circle cx="32" cy="166" r="22" fill="#22C55E" />
      <Circle cx="22" cy="174" r="14" fill="#16A34A" />
      <Rect x="336" y="164" width="9" height="44" rx="4" fill="#78350F" />
      <Circle cx="340" cy="152" r="26" fill="#22C55E" />
      <Circle cx="354" cy="164" r="16" fill="#15803D" />

      {/* Sunlit Gold Stepping Pedestal */}
      <Ellipse cx="190" cy="228" rx="54" ry="16" fill="#14532D" opacity={0.28} />
      <Rect x="144" y="206" width="92" height="22" rx="11" fill="url(#pedestal)" />
      <Ellipse cx="190" cy="208" rx="46" ry="12" fill="#FEF08A" />

      {/* Mascot "Pip" the Leaf-Crown Meadow Bird */}
      <Ellipse cx="152" cy="152" rx="14" ry="22" fill="#047857" transform="rotate(-14 152 152)" />
      <Ellipse cx="228" cy="152" rx="14" ry="22" fill="#047857" transform="rotate(14 228 152)" />
      {/* Feet */}
      <Rect x="171" y="196" width="12" height="14" rx="6" fill="#F59E0B" />
      <Rect x="197" y="196" width="12" height="14" rx="6" fill="#F59E0B" />
      {/* Chubby Songbird Torso */}
      <Circle cx="190" cy="154" r="44" fill="url(#pipBody)" />
      {/* Warm Cream Belly Badge */}
      <Ellipse cx="190" cy="168" rx="28" ry="24" fill="#ECFDF5" />
      {/* Bright Gold Scarf */}
      <Path d="M158 173 Q190 185 222 173 L218 182 Q190 192 162 182 Z" fill="#F59E0B" />
      {/* Head & Cheek Blushes */}
      <Circle cx="190" cy="126" r="36" fill="url(#pipBody)" />
      <Ellipse cx="190" cy="134" rx="28" ry="22" fill="#FFFFFF" opacity={0.94} />
      <Circle cx="169" cy="137" r="5" fill="#FDA4AF" opacity={0.65} />
      <Circle cx="211" cy="137" r="5" fill="#FDA4AF" opacity={0.65} />
      {/* Expressive Eyes & Gloss Highlights */}
      <Circle cx="177" cy="127" r="6.2" fill="#0F291E" />
      <Circle cx="203" cy="127" r="6.2" fill="#0F291E" />
      <Circle cx="179" cy="125" r="2.2" fill="#FFFFFF" />
      <Circle cx="205" cy="125" r="2.2" fill="#FFFFFF" />
      {/* Cheerful Golden Beak */}
      <Polygon points="184,134 196,134 190,143" fill="#F59E0B" />
      {/* Sprout Crown Leaf Crest */}
      <Path d="M190 90 Q174 72 164 84 Q174 96 190 92 Z" fill="#84CC16" />
      <Path d="M190 90 Q206 70 216 84 Q206 96 190 92 Z" fill="#22C55E" />
      <Circle cx="190" cy="91" r="4" fill="#FACC15" />

      {/* Floating Glossy Skill Medallions */}
      {/* Left Top Purple Star */}
      <Circle cx="86" cy="134" r="19" fill="#8B5CF6" />
      <Circle cx="86" cy="134" r="15" fill="#A78BFA" />
      <Polygon points="86,125 88.5,130.5 94.5,131 90,135 91.5,141 86,137.8 80.5,141 82,135 77.5,131 83.5,130.5" fill="#FEF08A" />

      {/* Left Upper Amber Vocabulary Wheel */}
      <Circle cx="122" cy="86" r="18" fill="#F59E0B" />
      <Circle cx="122" cy="86" r="13.5" fill="#FDE047" />
      <Path d="M116 86h12M122 80v12" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />

      {/* Top Left Play Medallion */}
      <Circle cx="68" cy="176" r="16" fill="#EC4899" />
      <Circle cx="68" cy="176" r="12.5" fill="#F472B6" />
      <Polygon points="65,171 74,176 65,181" fill="#FFFFFF" />

      {/* Right Upper Check Badge */}
      <Circle cx="262" cy="88" r="18" fill="#EAB308" />
      <Circle cx="262" cy="88" r="13.5" fill="#FEF08A" />
      <Path d="m256 88 4 4 8-8" stroke="#854D0E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Right Middle Sky Audio Bell */}
      <Circle cx="298" cy="132" r="19" fill="#3B82F6" />
      <Circle cx="298" cy="132" r="14.5" fill="#60A5FA" />
      <Path d="M293 130h3l4-3.5v11L296 134h-3z" fill="#FFFFFF" />

      {/* Right Teal Grammar Shield */}
      <Circle cx="322" cy="172" r="17" fill="#0D9488" />
      <Circle cx="322" cy="172" r="13" fill="#2DD4BF" />
      <Path d="M322 165l6 2.5v4.5c0 3.5-2.6 5.8-6 7-3.4-1.2-6-3.5-6-7v-4.5z" fill="#FFFFFF" />

      {/* Smiling Young Learner Trio tucked cleanly in lower-right foreground */}
      <Circle cx="268" cy="238" r="15" fill="#FDBA74" />
      <Path d="M254 234 Q268 218 282 234" fill="#451A03" />
      <Circle cx="263" cy="238" r="1.8" fill="#1F2937" />
      <Circle cx="273" cy="238" r="1.8" fill="#1F2937" />
      <Circle cx="295" cy="226" r="16" fill="#FDE68A" />
      <Path d="M279 222 Q295 204 311 222" fill="#78350F" />
      <Circle cx="290" cy="226" r="1.9" fill="#1F2937" />
      <Circle cx="300" cy="226" r="1.9" fill="#1F2937" />
      <Circle cx="318" cy="240" r="14" fill="#D97706" />
      <Path d="M304 235 Q318 220 332 235" fill="#111827" />
      <Circle cx="313" cy="240" r="1.7" fill="#111827" />
      <Circle cx="323" cy="240" r="1.7" fill="#111827" />

      {/* Scalloped Leaf-Wave Arch Into Deep Forest-Emerald Card */}
      <Path
        d="M0 242 Q48 224 96 244 Q142 232 190 272 Q238 232 284 244 Q332 224 380 242 L380 302 L0 302 Z"
        fill="#164E38"
        opacity={0.7}
      />
      <Path
        d="M0 256 Q48 238 96 258 Q142 246 190 284 Q238 246 284 258 Q332 238 380 256 L380 302 L0 302 Z"
        fill="#103728"
      />
    </Svg>
  </View>
);

/** Small cheerful "Pip" peeking cleanly over cards on the Home dashboard. */
export const PipPeekSvg: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Path d="M32 6 Q22 -1 16 7 Q22 14 32 10 Z" fill="#84CC16" />
    <Path d="M32 6 Q42 -1 48 7 Q42 14 32 10 Z" fill="#22C55E" />
    <Circle cx="32" cy="36" r="24" fill="#10B981" />
    <Ellipse cx="32" cy="39" rx="18" ry="15" fill="#FFFFFF" />
    <Circle cx="24" cy="35" r="3.4" fill="#0F291E" />
    <Circle cx="40" cy="35" r="3.4" fill="#0F291E" />
    <Circle cx="25.2" cy="33.8" r="1.2" fill="#FFFFFF" />
    <Circle cx="41.2" cy="33.8" r="1.2" fill="#FFFFFF" />
    <Circle cx="18.5" cy="40" r="3.2" fill="#FDA4AF" opacity={0.65} />
    <Circle cx="45.5" cy="40" r="3.2" fill="#FDA4AF" opacity={0.65} />
    <Polygon points="28,39 36,39 32,45" fill="#F59E0B" />
    <Circle cx="13" cy="52" r="5" fill="#059669" />
    <Circle cx="51" cy="52" r="5" fill="#059669" />
  </Svg>
);

/** Two English learners chatting inside the dark "Continue Learning" hero card. */
export const ContinueDialogueSvg: React.FC<{ width?: number; height?: number }> = ({
  width = 112,
  height = 84,
}) => (
  <Svg width={width} height={height} viewBox="0 0 120 90" fill="none">
    {/* Speech bubble */}
    <Rect x="42" y="4" width="38" height="22" rx="10" fill="#FFFFFF" />
    <Polygon points="54,25 48,32 62,25" fill="#FFFFFF" />
    <Circle cx="54" cy="15" r="2.2" fill="#103728" />
    <Circle cx="61" cy="15" r="2.2" fill="#103728" />
    <Circle cx="68" cy="15" r="2.2" fill="#103728" />

    {/* Learner Left */}
    <Circle cx="34" cy="50" r="16" fill="#3B2314" />
    <Circle cx="34" cy="52" r="13.5" fill="#FDE68A" />
    <Path d="M21 48 Q34 36 47 48" fill="#451A03" />
    <Circle cx="29" cy="53" r="1.8" fill="#111827" />
    <Circle cx="39" cy="53" r="1.8" fill="#111827" />
    <Path d="M30 59 Q34 62 38 59" stroke="#9A3412" strokeWidth="1.6" strokeLinecap="round" />
    <Path d="M16 90 C16 74 24 68 34 68 C44 68 52 74 52 90 Z" fill="#EC4899" />

    {/* Learner Right */}
    <Circle cx="86" cy="48" r="15" fill="#1E293B" />
    <Circle cx="86" cy="52" r="13" fill="#FED7AA" />
    <Path d="M73 47 Q86 33 99 47" fill="#1E293B" />
    <Circle cx="81" cy="53" r="1.8" fill="#111827" />
    <Circle cx="91" cy="53" r="1.8" fill="#111827" />
    <Path d="M82 59 Q86 62 90 59" stroke="#9A3412" strokeWidth="1.6" strokeLinecap="round" />
    <Path d="M68 90 C68 74 76 68 86 68 C96 68 104 74 104 90 Z" fill="#F59E0B" />
  </Svg>
);

/** Glowing treasure chest illustration for "Today's Goal" and Path checkpoints. */
export const GoalChestSvg: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Circle cx="32" cy="22" r="18" fill="#FEF08A" opacity={0.45} />
    {/* Sparkles */}
    <Polygon points="14,16 15.5,19 18.5,19.5 16,21.5 16.5,24.5 14,23 11.5,24.5 12,21.5 9.5,19.5 12.5,19" fill="#FACC15" />
    <Polygon points="50,12 51.2,14.5 53.8,15 51.8,16.8 52.2,19.4 50,18 47.8,19.4 48.2,16.8 46.2,15 48.8,14.5" fill="#FACC15" />
    {/* Lid & Chest Base */}
    <Path d="M12 28 C12 20 20 16 32 16 C44 16 52 20 52 28 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" />
    <Rect x="12" y="28" width="40" height="24" rx="5" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
    {/* Gold Trim & Lock */}
    <Rect x="14" y="25" width="36" height="6" rx="2" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
    <Rect x="27" y="27" width="10" height="11" rx="3" fill="#FDE047" stroke="#92400E" strokeWidth="1.6" />
    <Circle cx="32" cy="32.5" r="2" fill="#78350F" />
  </Svg>
);

/** Rolling sunny meadow floor along the bottom of the S-Curve Learning Path. */
export const MeadowHorizonSvg: React.FC<{ height?: number }> = ({ height = 110 }) => (
  <View pointerEvents="none" style={{ width: '100%', height }}>
    <Svg width="100%" height={height} viewBox="0 0 400 110" preserveAspectRatio="none">
      <Defs>
        <LinearGradient id="mFront" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#86EFAC" />
          <Stop offset="100%" stopColor="#16A34A" />
        </LinearGradient>
      </Defs>
      <Path d="M0 78 Q95 48 195 72 T400 62 L400 110 L0 110 Z" fill="#BBF7D0" />
      <Path d="M-10 86 Q120 62 245 84 T410 74 L410 110 L-10 110 Z" fill="url(#mFront)" />
      {/* Stylized Trees Left & Right */}
      <Rect x="28" y="64" width="6" height="24" rx="3" fill="#78350F" />
      <Circle cx="31" cy="58" r="15" fill="#22C55E" />
      <Circle cx="42" cy="64" r="11" fill="#16A34A" />

      <Rect x="346" y="46" width="9" height="36" rx="4" fill="#78350F" />
      <Circle cx="350" cy="34" r="24" fill="#4ADE80" />
      <Circle cx="364" cy="44" r="16" fill="#22C55E" />
      <Circle cx="336" cy="48" r="13" fill="#16A34A" />
    </Svg>
  </View>
);

export type PathBiomeKind =
  | 'flower_bush'
  | 'tree_mound'
  | 'signpost'
  | 'butterfly_cloud'
  | 'cozy_bench'
  | 'sun_sprout';

/** Decorative storybook biome illustrations placed along the open side of the S-curve trail. */
export const PathBiomePropSvg: React.FC<{ kind: PathBiomeKind; size?: number }> = ({
  kind,
  size = 76,
}) => {
  if (kind === 'tree_mound') {
    return (
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <Ellipse cx="40" cy="68" rx="30" ry="7" fill="#BBF7D0" />
        <Rect x="36" y="40" width="8" height="28" rx="4" fill="#78350F" />
        <Circle cx="40" cy="30" r="20" fill="#22C55E" />
        <Circle cx="26" cy="38" r="13" fill="#16A34A" />
        <Circle cx="53" cy="39" r="12" fill="#4ADE80" />
        <Circle cx="34" cy="24" r="3" fill="#FDE047" />
        <Circle cx="48" cy="32" r="2.5" fill="#FDE047" />
      </Svg>
    );
  }
  if (kind === 'signpost') {
    return (
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <Ellipse cx="40" cy="69" rx="26" ry="6" fill="#DDF0E4" />
        <Rect x="37" y="24" width="6" height="44" rx="3" fill="#92400E" />
        <Path d="M18 26 H54 L62 33 L54 40 H18 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        <Path d="M24 31 H48" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <Circle cx="22" cy="64" r="6" fill="#4ADE80" />
        <Circle cx="56" cy="63" r="7" fill="#22C55E" />
      </Svg>
    );
  }
  if (kind === 'butterfly_cloud') {
    return (
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <Circle cx="34" cy="26" r="12" fill="#FFFFFF" />
        <Circle cx="48" cy="24" r="14" fill="#FFFFFF" />
        <Circle cx="58" cy="28" r="10" fill="#FFFFFF" />
        <Ellipse cx="34" cy="54" rx="9" ry="7" fill="#F472B6" transform="rotate(-18 34 54)" />
        <Ellipse cx="48" cy="54" rx="9" ry="7" fill="#EC4899" transform="rotate(18 48 54)" />
        <Rect x="39.5" y="47" width="3" height="15" rx="1.5" fill="#1F2937" />
        <Circle cx="20" cy="64" r="3" fill="#FACC15" />
      </Svg>
    );
  }
  if (kind === 'cozy_bench') {
    return (
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <Ellipse cx="40" cy="68" rx="30" ry="6" fill="#BBF7D0" />
        <Rect x="18" y="42" width="44" height="7" rx="3" fill="#D97706" />
        <Rect x="16" y="52" width="48" height="5" rx="2.5" fill="#B45309" />
        <Rect x="22" y="40" width="4" height="26" rx="2" fill="#78350F" />
        <Rect x="54" y="40" width="4" height="26" rx="2" fill="#78350F" />
        <Circle cx="64" cy="62" r="5" fill="#4ADE80" />
        <Circle cx="16" cy="63" r="4" fill="#22C55E" />
      </Svg>
    );
  }
  if (kind === 'sun_sprout') {
    return (
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <Circle cx="44" cy="24" r="14" fill="#FDE047" />
        <Circle cx="44" cy="24" r="9" fill="#FACC15" />
        <Ellipse cx="40" cy="67" rx="24" ry="6" fill="#BBF7D0" />
        <Path d="M40 66 V46" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
        <Path d="M40 50 Q26 38 22 48 Q28 58 40 52 Z" fill="#4ADE80" />
        <Path d="M40 48 Q54 36 58 46 Q52 56 40 50 Z" fill="#22C55E" />
      </Svg>
    );
  }
  // Default: flower_bush
  return (
    <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <Ellipse cx="40" cy="68" rx="30" ry="6" fill="#BBF7D0" />
      <Circle cx="26" cy="54" r="13" fill="#4ADE80" />
      <Circle cx="52" cy="55" r="12" fill="#22C55E" />
      <Circle cx="39" cy="48" r="16" fill="#16A34A" />
      <Circle cx="31" cy="46" r="3.5" fill="#FDE047" />
      <Circle cx="48" cy="49" r="3" fill="#FDA4AF" />
      <Circle cx="39" cy="56" r="3" fill="#FFFFFF" />
    </Svg>
  );
};

const styles = StyleSheet.create({
  glowWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 0,
  },
});
