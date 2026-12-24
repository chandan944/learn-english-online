import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

interface Wave02WordSvgProps {
  svgKey: string;
  size?: number;
}

/** Shared standing torso outline helper highlighting an exact anatomical region cleanly. */
const BodyHighlightTile: React.FC<{
  size: number;
  bg: string;
  part:
    | 'neck'
    | 'shoulder'
    | 'chest'
    | 'back'
    | 'waist'
    | 'hip'
    | 'stomach'
    | 'belly_button'
    | 'thigh'
    | 'shin'
    | 'calf'
    | 'limb'
    | 'torso'
    | 'body';
}> = ({ size, bg, part }) => {
  const skin = '#CBD5E1';
  const stroke = '#64748B';
  const hi = '#E11D48';

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <Rect width="64" height="64" rx="16" fill={bg} />
      {/* Base minimalist figure silhouette */}
      <Circle cx="32" cy="12" r="5" fill={part === 'body' ? hi : skin} stroke={stroke} strokeWidth="1.4" />
      {/* Neck */}
      <Rect x="29.5" y="16.5" width="5" height="4" fill={part === 'neck' || part === 'body' ? hi : skin} />
      {/* Shoulders + Torso */}
      <Path
        d="M21 21 C24 19 40 19 43 21 L40 37 L24 37 Z"
        fill={part === 'torso' || part === 'body' ? hi : skin}
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Left & Right Arms */}
      <Path
        d="M21 21 L16 34"
        stroke={part === 'limb' || part === 'body' ? hi : skin}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <Path
        d="M43 21 L48 34"
        stroke={part === 'limb' || part === 'body' ? hi : skin}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Left & Right Legs */}
      <Path
        d="M27 37 L26 54"
        stroke={part === 'limb' || part === 'body' ? hi : skin}
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <Path
        d="M37 37 L38 54"
        stroke={part === 'limb' || part === 'body' ? hi : skin}
        strokeWidth="4.4"
        strokeLinecap="round"
      />

      {/* Exact target highlight overlays */}
      {part === 'neck' && (
        <Circle cx="32" cy="18.5" r="4.5" fill="none" stroke={hi} strokeWidth="2.2" />
      )}
      {part === 'shoulder' && (
        <>
          <Circle cx="22" cy="22" r="4.2" fill={hi} />
          <Circle cx="42" cy="22" r="4.2" fill={hi} />
        </>
      )}
      {part === 'chest' && (
        <Rect x="24.5" y="21.5" width="15" height="6.5" rx="3" fill={hi} />
      )}
      {part === 'back' && (
        <>
          <Path d="M24 22 L40 22 L38 35 L26 35 Z" fill="#FDA4AF" stroke={hi} strokeWidth="1.8" />
          <Line x1="32" y1="22" x2="32" y2="35" stroke={hi} strokeWidth="2" strokeDasharray="2 2" />
        </>
      )}
      {part === 'waist' && (
        <Rect x="23" y="30" width="18" height="4" rx="2" fill={hi} />
      )}
      {part === 'hip' && (
        <Path d="M23 35 C23 39 41 39 41 35 L39 39 L25 39 Z" fill={hi} />
      )}
      {part === 'stomach' && (
        <Ellipse cx="32" cy="31" rx="5.5" ry="4.5" fill={hi} />
      )}
      {part === 'belly_button' && (
        <>
          <Ellipse cx="32" cy="32" rx="6" ry="5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.2" />
          <Circle cx="32" cy="32.5" r="2.2" fill={hi} />
        </>
      )}
      {part === 'thigh' && (
        <>
          <Path d="M27 37 L26.5 45" fill="none" stroke={hi} strokeWidth="5.2" strokeLinecap="round" />
          <Path d="M37 37 L37.5 45" fill="none" stroke={hi} strokeWidth="5.2" strokeLinecap="round" />
        </>
      )}
      {part === 'shin' && (
        <>
          <Path d="M26.5 46 L26 53.5" fill="none" stroke={hi} strokeWidth="4.6" strokeLinecap="round" />
          <Line x1="19" y1="49" x2="24" y2="49" stroke={hi} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {part === 'calf' && (
        <>
          <Ellipse cx="25.5" cy="49" rx="2.8" ry="4.2" fill={hi} />
          <Ellipse cx="38.5" cy="49" rx="2.8" ry="4.2" fill={hi} />
        </>
      )}
    </Svg>
  );
};

/** Front-facing oval portrait with exact facial target highlighted cleanly. */
const FaceZoneTile: React.FC<{
  size: number;
  bg: string;
  zone: 'face' | 'forehead' | 'cheek' | 'jaw' | 'chin' | 'freckle' | 'wrinkle' | 'dimple';
}> = ({ size, bg, zone }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    {/* Head oval */}
    <Ellipse
      cx="32"
      cy="33"
      rx="16"
      ry="20"
      fill="#FDE6D2"
      stroke={zone === 'face' ? '#C2410C' : '#94A3B8'}
      strokeWidth={zone === 'face' ? 2.6 : 1.8}
    />
    {/* Soft hair crown */}
    <Path d="M16 28 C16 14 48 14 48 28 C42 21 22 21 16 28 Z" fill="#475569" />
    {/* Simple eyes & nose */}
    <Circle cx="26" cy="31" r="2" fill="#1E293B" />
    <Circle cx="38" cy="31" r="2" fill="#1E293B" />
    <Line x1="32" y1="32" x2="32" y2="37" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M27 42 Q32 45 37 42" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />

    {zone === 'forehead' && (
      <Path d="M20 24 Q32 19 44 24 L42 28 Q32 25 22 28 Z" fill="#EA580C" opacity={0.85} />
    )}
    {zone === 'cheek' && (
      <>
        <Circle cx="22.5" cy="37" r="4.2" fill="#F43F5E" opacity={0.8} />
        <Circle cx="41.5" cy="37" r="4.2" fill="#F43F5E" opacity={0.8} />
      </>
    )}
    {zone === 'jaw' && (
      <Path d="M17 36 C17 48 24 53 32 53 C40 53 47 48 47 36" fill="none" stroke="#C2410C" strokeWidth="3.8" strokeLinecap="round" />
    )}
    {zone === 'chin' && (
      <Ellipse cx="32" cy="50" rx="6.5" ry="3.8" fill="#EA580C" />
    )}
    {zone === 'freckle' && (
      <>
        <Circle cx="22" cy="35" r="1.2" fill="#B45309" />
        <Circle cx="25" cy="36.5" r="1.2" fill="#B45309" />
        <Circle cx="23" cy="38.5" r="1.2" fill="#B45309" />
        <Circle cx="39" cy="36.5" r="1.2" fill="#B45309" />
        <Circle cx="42" cy="35" r="1.2" fill="#B45309" />
        <Circle cx="41" cy="38.5" r="1.2" fill="#B45309" />
      </>
    )}
    {zone === 'wrinkle' && (
      <>
        <Path d="M24 23 Q32 21 40 23" fill="none" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" />
        <Path d="M25 26 Q32 24.5 39 26" fill="none" stroke="#B45309" strokeWidth="1.6" strokeLinecap="round" />
        <Path d="M19 30 L22 31 M45 30 L42 31" fill="none" stroke="#B45309" strokeWidth="1.4" strokeLinecap="round" />
      </>
    )}
    {zone === 'dimple' && (
      <>
        <Path d="M23 40 C21.5 41.5 21.5 43.5 23 45" fill="none" stroke="#BE123C" strokeWidth="2.2" strokeLinecap="round" />
        <Path d="M41 40 C42.5 41.5 42.5 43.5 41 45" fill="none" stroke="#BE123C" strokeWidth="2.2" strokeLinecap="round" />
      </>
    )}
  </Svg>
);

export const Wave02WordSvg: React.FC<Wave02WordSvgProps> = ({
  svgKey,
  size = 56,
}) => {
  switch (svgKey) {
    // =========================================================================
    // CATEGORY 04: BODY PARTS (50 bespoke vector graphics)
    // =========================================================================
    case 'c4:head':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Circle cx="32" cy="30" r="16" fill="#BE123C" />
          <Path d="M19 25 C21 15 43 15 45 25 C39 20 25 20 19 25 Z" fill="#1E293B" />
          <Path d="M26 45 H38 V52 H26 Z" fill="#E2E8F0" />
        </Svg>
      );
    case 'c4:neck':
      return <BodyHighlightTile size={size} bg="#FCEDF0" part="neck" />;
    case 'c4:shoulder':
      return <BodyHighlightTile size={size} bg="#FCEDF0" part="shoulder" />;
    case 'c4:arm':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Path d="M16 18 L28 36 L47 36" fill="none" stroke="#BE123C" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="49" cy="36" r="4.5" fill="#F43F5E" />
        </Svg>
      );
    case 'c4:elbow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M18 16 L24 38 L48 34" fill="none" stroke="#94A3B8" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="24" cy="38" r="7.5" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2.5" />
        </Svg>
      );
    case 'c4:wrist':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Rect x="12" y="27" width="22" height="10" rx="5" fill="#94A3B8" />
          <Rect x="29" y="24" width="6" height="16" rx="3" fill="#E11D48" />
          <Path d="M35 26 L50 26 L52 36 L35 38 Z" fill="#FDE6D2" stroke="#64748B" strokeWidth="1.5" />
        </Svg>
      );
    case 'c4:hand':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Rect x="21" y="28" width="22" height="22" rx="8" fill="#E11D48" />
          <Rect x="14" y="33" width="8" height="5" rx="2.5" fill="#E11D48" />
          <Rect x="21" y="13" width="4.5" height="17" rx="2.2" fill="#E11D48" />
          <Rect x="27.5" y="10" width="4.5" height="20" rx="2.2" fill="#E11D48" />
          <Rect x="34" y="12" width="4.5" height="18" rx="2.2" fill="#E11D48" />
          <Rect x="40" y="17" width="4" height="14" rx="2" fill="#E11D48" />
        </Svg>
      );
    case 'c4:palm':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Rect x="21" y="27" width="22" height="23" rx="8" fill="#CBD5E1" />
          <Rect x="22" y="12" width="4" height="16" rx="2" fill="#CBD5E1" />
          <Rect x="28" y="10" width="4" height="18" rx="2" fill="#CBD5E1" />
          <Rect x="34" y="12" width="4" height="16" rx="2" fill="#CBD5E1" />
          <Rect x="40" y="16" width="3.5" height="13" rx="1.8" fill="#CBD5E1" />
          <Circle cx="32" cy="39" r="7" fill="#E11D48" />
        </Svg>
      );
    case 'c4:finger':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Rect x="21" y="30" width="22" height="20" rx="7" fill="#CBD5E1" />
          <Rect x="23" y="10" width="7" height="25" rx="3.5" fill="#E11D48" />
          <Rect x="31" y="24" width="12" height="9" rx="4" fill="#94A3B8" />
        </Svg>
      );
    case 'c4:thumb':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="26" y="28" width="20" height="20" rx="5" fill="#94A3B8" />
          <Path d="M26 30 V16 C26 12 33 12 33 17 V28 Z" fill="#16A34A" />
          <Rect x="18" y="29" width="8" height="18" rx="3" fill="#CBD5E1" />
        </Svg>
      );
    case 'c4:fingernail':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Path d="M22 52 V24 C22 14 42 14 42 24 V52 Z" fill="#FDE6D2" stroke="#64748B" strokeWidth="1.8" />
          <Rect x="25.5" y="17" width="13" height="15" rx="6" fill="#FB7185" stroke="#BE123C" strokeWidth="1.8" />
          <Path d="M28 21 H36" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c4:fist':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Rect x="16" y="20" width="32" height="24" rx="8" fill="#BE123C" />
          <Line x1="24" y1="20" x2="24" y2="33" stroke="#FFFFFF" strokeWidth="2" />
          <Line x1="32" y1="20" x2="32" y2="33" stroke="#FFFFFF" strokeWidth="2" />
          <Line x1="40" y1="20" x2="40" y2="33" stroke="#FFFFFF" strokeWidth="2" />
          <Rect x="23" y="43" width="18" height="10" rx="4" fill="#94A3B8" />
        </Svg>
      );
    case 'c4:chest':
      return <BodyHighlightTile size={size} bg="#FCEDF0" part="chest" />;
    case 'c4:back':
      return <BodyHighlightTile size={size} bg="#FCEDF0" part="back" />;
    case 'c4:waist':
      return <BodyHighlightTile size={size} bg="#FCEDF0" part="waist" />;
    case 'c4:hip':
      return <BodyHighlightTile size={size} bg="#FCEDF0" part="hip" />;
    case 'c4:stomach':
      return <BodyHighlightTile size={size} bg="#FFF1F2" part="stomach" />;
    case 'c4:belly_button':
      return <BodyHighlightTile size={size} bg="#FFFBEB" part="belly_button" />;
    case 'c4:leg':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Path d="M25 12 L27 33 L27 49 L41 49" fill="none" stroke="#BE123C" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c4:thigh':
      return <BodyHighlightTile size={size} bg="#FCEDF0" part="thigh" />;
    case 'c4:knee':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M20 14 L38 30 L24 50" fill="none" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="38" cy="30" r="7.5" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2.5" />
        </Svg>
      );
    case 'c4:shin':
      return <BodyHighlightTile size={size} bg="#FCEDF0" part="shin" />;
    case 'c4:calf':
      return <BodyHighlightTile size={size} bg="#FCEDF0" part="calf" />;
    case 'c4:ankle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M23 12 V42 L48 44" fill="none" stroke="#94A3B8" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="24" cy="40" r="7" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2.2" />
        </Svg>
      );
    case 'c4:foot':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Path d="M22 14 V38 C16 40 16 48 24 48 H48 C52 48 52 41 44 40 L33 34 V14 Z" fill="#BE123C" />
        </Svg>
      );
    case 'c4:heel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M22 14 V38 C16 40 16 48 24 48 H48 C52 48 52 41 44 40 L33 34 V14 Z" fill="#CBD5E1" />
          <Circle cx="21" cy="43" r="6.5" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c4:toe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Ellipse cx="32" cy="37" rx="12" ry="15" fill="#CBD5E1" />
          <Circle cx="23" cy="20" r="4" fill="#E11D48" />
          <Circle cx="30" cy="18" r="2.8" fill="#E11D48" />
          <Circle cx="36" cy="19" r="2.5" fill="#E11D48" />
          <Circle cx="41" cy="22" r="2.2" fill="#E11D48" />
        </Svg>
      );
    case 'c4:toenail':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Ellipse cx="32" cy="36" rx="14" ry="18" fill="#FDE6D2" stroke="#64748B" strokeWidth="1.8" />
          <Rect x="23" y="20" width="18" height="12" rx="4" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.8" />
        </Svg>
      );
    case 'c4:skin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="14" y="18" width="36" height="10" rx="3" fill="#FDBA74" />
          <Rect x="14" y="28" width="36" height="10" rx="3" fill="#FB923C" />
          <Rect x="14" y="38" width="36" height="10" rx="3" fill="#EA580C" />
          <Path d="M26 12 V20 M38 14 V20" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c4:bone':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Circle cx="18" cy="40" r="5" fill="#F8FAFC" />
          <Circle cx="24" cy="46" r="5" fill="#F8FAFC" />
          <Circle cx="40" cy="18" r="5" fill="#F8FAFC" />
          <Circle cx="46" cy="24" r="5" fill="#F8FAFC" />
          <Line x1="21" y1="43" x2="43" y2="21" stroke="#F8FAFC" strokeWidth="7" strokeLinecap="round" />
        </Svg>
      );
    case 'c4:skeleton':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#0F172A" />
          <Circle cx="32" cy="14" r="6" fill="#F8FAFC" />
          <Line x1="32" y1="20" x2="32" y2="40" stroke="#F8FAFC" strokeWidth="3.2" />
          <Line x1="22" y1="24" x2="42" y2="24" stroke="#F8FAFC" strokeWidth="2.5" />
          <Line x1="24" y1="29" x2="40" y2="29" stroke="#F8FAFC" strokeWidth="2.5" />
          <Line x1="25" y1="34" x2="39" y2="34" stroke="#F8FAFC" strokeWidth="2.5" />
          <Line x1="27" y1="40" x2="25" y2="54" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
          <Line x1="37" y1="40" x2="39" y2="54" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c4:skull':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Path d="M18 30 A14 14 0 1 1 46 30 V40 H39 V48 H25 V40 H18 Z" fill="#F8FAFC" />
          <Circle cx="26" cy="30" r="4" fill="#1E293B" />
          <Circle cx="38" cy="30" r="4" fill="#1E293B" />
          <Path d="M32 35 L29 40 H35 Z" fill="#1E293B" />
        </Svg>
      );
    case 'c4:spine':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Rect x="25" y="10" width="14" height="6" rx="3" fill="#F8FAFC" />
          <Rect x="24" y="19" width="16" height="6" rx="3" fill="#E2E8F0" />
          <Rect x="24" y="28" width="16" height="6" rx="3" fill="#F8FAFC" />
          <Rect x="25" y="37" width="14" height="6" rx="3" fill="#E2E8F0" />
          <Rect x="26" y="46" width="12" height="6" rx="3" fill="#F8FAFC" />
          <Line x1="32" y1="10" x2="32" y2="52" stroke="#38BDF8" strokeWidth="2.5" />
        </Svg>
      );
    case 'c4:ribs':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#0F172A" />
          <Line x1="32" y1="14" x2="32" y2="48" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
          <Path d="M16 20 Q32 24 48 20" fill="none" stroke="#F8FAFC" strokeWidth="3.2" strokeLinecap="round" />
          <Path d="M14 29 Q32 33 50 29" fill="none" stroke="#F8FAFC" strokeWidth="3.2" strokeLinecap="round" />
          <Path d="M16 38 Q32 42 48 38" fill="none" stroke="#F8FAFC" strokeWidth="3.2" strokeLinecap="round" />
          <Path d="M20 46 Q32 49 44 46" fill="none" stroke="#CBD5E1" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c4:muscle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M18 46 C18 32 32 26 42 30 C46 22 44 16 38 14 C36 14 34 18 38 20 C35 28 28 32 22 24 C16 28 14 40 18 46 Z" fill="#E11D48" />
          <Path d="M26 36 Q34 32 40 36" fill="none" stroke="#FECDD3" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c4:heart':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Rect x="27" y="10" width="6" height="12" rx="2" fill="#BE123C" />
          <Rect x="36" y="13" width="5" height="9" rx="2" fill="#0284C7" />
          <Path d="M20 26 C18 38 28 50 36 48 C46 45 48 30 40 22 C34 18 22 20 20 26 Z" fill="#E11D48" />
          <Path d="M16 36 H25 L28 30 L32 41 L36 33 L39 36 H48" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c4:lungs':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Line x1="32" y1="12" x2="32" y2="28" stroke="#0369A1" strokeWidth="3.8" strokeLinecap="round" />
          <Line x1="32" y1="26" x2="23" y2="33" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          <Line x1="32" y1="26" x2="41" y2="33" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          <Path d="M28 24 C18 24 13 35 14 46 C15 50 26 50 29 44 Z" fill="#FB7185" />
          <Path d="M36 24 C46 24 51 35 50 46 C49 50 38 50 35 44 Z" fill="#F43F5E" />
        </Svg>
      );
    case 'c4:brain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M20 38 C13 38 13 24 21 22 C23 15 32 15 32 20 L32 45 C24 46 20 42 20 38 Z" fill="#F472B6" />
          <Path d="M44 38 C51 38 51 24 43 22 C41 15 32 15 32 20 L32 45 C40 46 44 42 44 38 Z" fill="#EC4899" />
          <Path d="M20 30 Q26 26 28 32 M36 28 Q42 26 44 32" fill="none" stroke="#9D174D" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c4:kidney':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M25 18 C14 18 13 46 25 46 C30 46 28 36 25 32 C28 28 30 18 25 18 Z" fill="#9F1239" />
          <Path d="M39 18 C50 18 51 46 39 46 C34 46 36 36 39 32 C36 28 34 18 39 18 Z" fill="#BE123C" />
          <Line x1="27" y1="32" x2="37" y2="32" stroke="#0284C7" strokeWidth="2.5" />
        </Svg>
      );
    case 'c4:liver':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M14 26 C18 18 38 18 50 26 C46 36 34 44 16 42 C13 38 12 31 14 26 Z" fill="#991B1B" />
          <Line x1="34" y1="21" x2="29" y2="41" stroke="#F87171" strokeWidth="2" />
        </Svg>
      );
    case 'c4:blood':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M32 12 C32 12 18 28 18 39 A14 14 0 0 0 46 39 C46 28 32 12 32 12 Z" fill="#DC2626" />
          <Path d="M25 38 A7 7 0 0 0 32 45" fill="none" stroke="#FCA5A5" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c4:vein':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M16 48 Q28 34 32 14" fill="none" stroke="#2563EB" strokeWidth="4.5" strokeLinecap="round" />
          <Path d="M26 36 L44 26" fill="none" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
          <Path d="M38 48 Q38 36 48 16" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c4:joint':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Line x1="18" y1="18" x2="31" y2="31" stroke="#F8FAFC" strokeWidth="9" strokeLinecap="round" />
          <Line x1="33" y1="33" x2="46" y2="46" stroke="#F8FAFC" strokeWidth="9" strokeLinecap="round" />
          <Circle cx="32" cy="32" r="8" fill="#0369A1" stroke="#FFFFFF" strokeWidth="2.5" />
        </Svg>
      );
    case 'c4:knuckle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCEDF0" />
          <Rect x="16" y="25" width="32" height="20" rx="6" fill="#CBD5E1" />
          <Circle cx="22" cy="24" r="4" fill="#E11D48" />
          <Circle cx="32" cy="23" r="4" fill="#E11D48" />
          <Circle cx="42" cy="24" r="4" fill="#E11D48" />
        </Svg>
      );
    case 'c4:limb':
      return <BodyHighlightTile size={size} bg="#E8F3FA" part="limb" />;
    case 'c4:torso':
      return <BodyHighlightTile size={size} bg="#FCEDF0" part="torso" />;
    case 'c4:body':
      return <BodyHighlightTile size={size} bg="#E7F4F2" part="body" />;
    case 'c4:height':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="10" width="8" height="44" rx="2" fill="#0369A1" />
          <Line x1="16" y1="18" x2="21" y2="18" stroke="#FFFFFF" strokeWidth="1.8" />
          <Line x1="16" y1="28" x2="21" y2="28" stroke="#FFFFFF" strokeWidth="1.8" />
          <Line x1="16" y1="38" x2="21" y2="38" stroke="#FFFFFF" strokeWidth="1.8" />
          <Circle cx="40" cy="20" r="6" fill="#0F766E" />
          <Rect x="34" y="28" width="12" height="24" rx="4" fill="#0F766E" />
          <Path d="M40 10 V14 M36 12 H44" fill="none" stroke="#E11D48" strokeWidth="2.2" />
        </Svg>
      );
    case 'c4:weight':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="14" y="16" width="36" height="34" rx="7" fill="#0F766E" />
          <Rect x="22" y="20" width="20" height="10" rx="3" fill="#FFFFFF" />
          <SvgText x="32" y="28" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="800">
            65kg
          </SvgText>
          <Ellipse cx="24" cy="40" rx="4" ry="7" fill="#CCFBF1" />
          <Ellipse cx="40" cy="40" rx="4" ry="7" fill="#CCFBF1" />
        </Svg>
      );
    case 'c4:shadow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Ellipse cx="36" cy="46" rx="16" ry="5" fill="#475569" opacity={0.45} />
          <Circle cx="24" cy="20" r="6" fill="#D97706" />
          <Rect x="19" y="28" width="10" height="18" rx="4" fill="#D97706" />
          <Circle cx="14" cy="14" r="5" fill="#F59E0B" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 05: FACE & SENSES (50 bespoke vector graphics)
    // =========================================================================
    case 'c5:face':
      return <FaceZoneTile size={size} bg="#FCF0E9" zone="face" />;
    case 'c5:forehead':
      return <FaceZoneTile size={size} bg="#FCF0E9" zone="forehead" />;
    case 'c5:hair':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Ellipse cx="32" cy="36" rx="13" ry="15" fill="#FDE6D2" />
          <Path d="M16 32 C14 14 50 14 48 32 C44 21 20 21 16 32 Z" fill="#1E293B" />
          <Path d="M18 16 Q32 8 46 16" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:curly_hair':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="20" cy="22" r="7" fill="#451A03" />
          <Circle cx="32" cy="17" r="8" fill="#451A03" />
          <Circle cx="44" cy="22" r="7" fill="#451A03" />
          <Circle cx="17" cy="32" r="6" fill="#451A03" />
          <Circle cx="47" cy="32" r="6" fill="#451A03" />
          <Ellipse cx="32" cy="37" rx="12" ry="14" fill="#FDE6D2" />
        </Svg>
      );
    case 'c5:beard':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Ellipse cx="32" cy="31" rx="14" ry="16" fill="#FDE6D2" />
          <Path d="M18 33 C18 49 46 49 46 33 L42 36 C38 41 26 41 22 36 Z" fill="#334155" />
          <Circle cx="26" cy="27" r="2" fill="#0F172A" />
          <Circle cx="38" cy="27" r="2" fill="#0F172A" />
        </Svg>
      );
    case 'c5:mustache':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M12 36 C16 26 28 28 32 34 C36 28 48 26 52 36 C46 41 36 40 32 36 C28 40 18 41 12 36 Z" fill="#1E293B" />
        </Svg>
      );
    case 'c5:eyebrow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M14 25 Q32 14 50 25" fill="none" stroke="#C2410C" strokeWidth="6" strokeLinecap="round" />
          <Ellipse cx="32" cy="39" rx="12" ry="7" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <Circle cx="32" cy="39" r="4.5" fill="#0F172A" />
        </Svg>
      );
    case 'c5:eyelash':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M14 36 Q32 24 50 36" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="20" y1="30" x2="17" y2="21" stroke="#BE185D" strokeWidth="2.8" strokeLinecap="round" />
          <Line x1="27" y1="27" x2="26" y2="17" stroke="#BE185D" strokeWidth="2.8" strokeLinecap="round" />
          <Line x1="36" y1="27" x2="38" y2="17" stroke="#BE185D" strokeWidth="2.8" strokeLinecap="round" />
          <Line x1="44" y1="30" x2="48" y2="21" stroke="#BE185D" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:eyelid':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Ellipse cx="32" cy="34" rx="18" ry="11" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <Path d="M14 34 C14 22 50 22 50 34 Z" fill="#FB923C" />
          <Path d="M16 34 Q32 38 48 34" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:eye':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M10 32 Q32 14 54 32 Q32 50 10 32 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          <Circle cx="32" cy="32" r="9" fill="#0284C7" />
          <Circle cx="32" cy="32" r="4" fill="#0F172A" />
          <Circle cx="35" cy="29" r="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c5:pupil':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="19" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <Circle cx="32" cy="32" r="10" fill="#0F172A" />
          <Circle cx="36" cy="28" r="2.8" fill="#FFFFFF" />
        </Svg>
      );
    case 'c5:tear':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M14 26 Q32 16 50 26 Q32 36 14 26 Z" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
          <Circle cx="32" cy="26" r="5" fill="#0F172A" />
          <Path d="M44 31 C44 31 38 40 38 44 A6 6 0 0 0 50 44 C50 40 44 31 44 31 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c5:ear':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M26 14 C40 12 46 22 44 34 C42 44 36 52 28 50 C22 48 22 42 26 40" stroke="#C2410C" strokeWidth="4.2" strokeLinecap="round" fill="#FDE6D2" />
          <Path d="M28 22 C36 22 38 31 32 35 C28 38 27 32 31 30" fill="none" stroke="#C2410C" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:nose':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M32 14 L25 38 C23 44 41 44 39 38 L34 20" stroke="#C2410C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="#FDBA74" />
          <Circle cx="28" cy="40" r="2.2" fill="#9A3412" />
          <Circle cx="36" cy="40" r="2.2" fill="#9A3412" />
        </Svg>
      );
    case 'c5:nostril':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M16 40 C16 26 48 26 48 40 C48 48 16 48 16 40 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <Ellipse cx="24" cy="41" rx="5" ry="3.5" fill="#7C2D12" stroke="#EA580C" strokeWidth="2" />
          <Ellipse cx="40" cy="41" rx="5" ry="3.5" fill="#7C2D12" stroke="#EA580C" strokeWidth="2" />
        </Svg>
      );
    case 'c5:cheek':
      return <FaceZoneTile size={size} bg="#FDF2F8" zone="cheek" />;
    case 'c5:lip':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M12 32 C18 24 27 24 32 28 C37 24 46 24 52 32 C44 35 20 35 12 32 Z" fill="#E11D48" />
          <Path d="M12 32 C20 45 44 45 52 32 C42 35 22 35 12 32 Z" fill="#BE123C" />
        </Svg>
      );
    case 'c5:mouth':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M14 26 Q32 20 50 26 C50 44 38 48 32 48 C26 48 14 44 14 26 Z" fill="#881337" stroke="#E11D48" strokeWidth="2.5" />
          <Rect x="21" y="25" width="22" height="6" rx="2" fill="#FFFFFF" />
          <Path d="M22 42 Q32 36 42 42 Q32 48 22 42 Z" fill="#FB7185" />
        </Svg>
      );
    case 'c5:tooth':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M20 16 C25 14 39 14 44 16 C48 22 46 34 42 48 C39 51 35 42 32 38 C29 42 25 51 22 48 C18 34 16 22 20 16 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
        </Svg>
      );
    case 'c5:teeth':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="14" y="22" width="36" height="20" rx="10" fill="#E11D48" />
          <Rect x="18" y="25" width="28" height="14" rx="6" fill="#FFFFFF" />
          <Line x1="25" y1="25" x2="25" y2="39" stroke="#94A3B8" strokeWidth="1.5" />
          <Line x1="32" y1="25" x2="32" y2="39" stroke="#94A3B8" strokeWidth="1.5" />
          <Line x1="39" y1="25" x2="39" y2="39" stroke="#94A3B8" strokeWidth="1.5" />
          <Line x1="18" y1="32" x2="46" y2="32" stroke="#64748B" strokeWidth="1.8" />
        </Svg>
      );
    case 'c5:tongue':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M14 26 Q32 22 50 26" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
          <Path d="M21 26 V38 C21 50 43 50 43 38 V26 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
          <Line x1="32" y1="28" x2="32" y2="41" stroke="#BE123C" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:gums':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <Path d="M14 18 H50 V34 Q42 29 36 34 Q32 29 28 34 Q22 29 14 34 Z" fill="#F43F5E" />
          <Rect x="18" y="32" width="8" height="12" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <Rect x="28" y="32" width="8" height="12" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <Rect x="38" y="32" width="8" height="12" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        </Svg>
      );
    case 'c5:jaw':
      return <FaceZoneTile size={size} bg="#FCF0E9" zone="jaw" />;
    case 'c5:chin':
      return <FaceZoneTile size={size} bg="#FCF0E9" zone="chin" />;
    case 'c5:freckle':
      return <FaceZoneTile size={size} bg="#FEF3C7" zone="freckle" />;
    case 'c5:wrinkle':
      return <FaceZoneTile size={size} bg="#FEF3C7" zone="wrinkle" />;
    case 'c5:dimple':
      return <FaceZoneTile size={size} bg="#FDF2F8" zone="dimple" />;
    case 'c5:sight':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M10 32 Q22 20 34 32 Q22 44 10 32 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Circle cx="22" cy="32" r="4" fill="#0369A1" />
          <Line x1="36" y1="30" x2="50" y2="20" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="36" y1="32" x2="52" y2="32" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="36" y1="34" x2="50" y2="44" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:hearing':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Path d="M22 18 C32 16 36 25 32 35 C29 43 24 46 21 44" fill="none" stroke="#6D28D9" strokeWidth="3.8" strokeLinecap="round" />
          <Path d="M40 24 Q45 32 40 40" fill="none" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M46 18 Q54 32 46 46" fill="none" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:smell':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M24 18 L20 34 C19 38 29 38 28 34" fill="none" stroke="#0F766E" strokeWidth="3.2" strokeLinecap="round" />
          <Path d="M36 44 Q33 36 38 30 Q43 24 38 18" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M44 44 Q41 36 46 30" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
          <Circle cx="41" cy="48" r="5" fill="#F43F5E" />
        </Svg>
      );
    case 'c5:taste':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Path d="M20 30 V42 C20 52 44 52 44 42 V30 Z" fill="#FB7185" />
          <Circle cx="32" cy="20" r="6" fill="#E11D48" />
          <Line x1="25" y1="36" x2="27" y2="36" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="37" y1="36" x2="39" y2="36" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="32" y1="42" x2="32" y2="44" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:touch':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="32" cy="22" r="10" stroke="#0F766E" strokeWidth="2" />
          <Circle cx="32" cy="22" r="4" fill="#0F766E" />
          <Rect x="28" y="24" width="8" height="24" rx="4" fill="#F59E0B" />
        </Svg>
      );
    case 'c5:sense':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F8FAFC" />
          <Circle cx="32" cy="14" r="6" fill="#0284C7" />
          <Circle cx="49" cy="27" r="6" fill="#7C3AED" />
          <Circle cx="43" cy="46" r="6" fill="#16A34A" />
          <Circle cx="21" cy="46" r="6" fill="#E11D48" />
          <Circle cx="15" cy="27" r="6" fill="#D97706" />
          <Circle cx="32" cy="32" r="6" fill="#0F172A" />
        </Svg>
      );
    case 'c5:vision':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="22" cy="32" r="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <Circle cx="42" cy="32" r="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <Line x1="32" y1="32" x2="32" y2="32" stroke="#0F172A" strokeWidth="3" />
          <Line x1="28" y1="30" x2="36" y2="30" stroke="#0F172A" strokeWidth="2.5" />
          <Circle cx="22" cy="32" r="3" fill="#0369A1" />
          <Circle cx="42" cy="32" r="3" fill="#0369A1" />
        </Svg>
      );
    case 'c5:voice':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="16" y="26" width="4" height="12" rx="2" fill="#0284C7" />
          <Rect x="24" y="18" width="4" height="28" rx="2" fill="#0369A1" />
          <Rect x="32" y="12" width="4" height="40" rx="2" fill="#0F766E" />
          <Rect x="40" y="20" width="4" height="24" rx="2" fill="#0369A1" />
          <Rect x="48" y="26" width="4" height="12" rx="2" fill="#0284C7" />
        </Svg>
      );
    case 'c5:breath':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M16 26 H40 C46 26 46 18 40 18" fill="none" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <Path d="M14 34 H46 C51 34 51 42 45 42" fill="none" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
          <Path d="M18 42 H34" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:blink':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="32" r="18" fill="#FACC15" />
          <Path d="M19 30 Q24 25 29 30" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <Path d="M35 30 Q40 25 45 30" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <Path d="M26 39 Q32 42 38 39" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:wink':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="32" r="18" fill="#FDE047" />
          <Circle cx="25" cy="28" r="2.8" fill="#0F172A" />
          <Path d="M35 28 Q40 24 44 28" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <Path d="M24 37 Q32 44 40 37" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:stare':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E2E8F0" />
          <Circle cx="23" cy="32" r="9" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <Circle cx="41" cy="32" r="9" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <Circle cx="23" cy="32" r="3" fill="#0F172A" />
          <Circle cx="41" cy="32" r="3" fill="#0F172A" />
        </Svg>
      );
    case 'c5:gaze':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="24" cy="34" r="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Circle cx="40" cy="34" r="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Circle cx="26" cy="30" r="2.8" fill="#0F172A" />
          <Circle cx="42" cy="30" r="2.8" fill="#0F172A" />
          <Circle cx="50" cy="14" r="3.5" fill="#F59E0B" />
        </Svg>
      );
    case 'c5:sniff':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M32 14 L26 32 C24 38 40 38 38 32 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <Path d="M26 48 V40 M23 43 L26 40 L29 43" fill="none" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M38 48 V40 M35 43 L38 40 L41 43" fill="none" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c5:chew':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="16" y="18" width="12" height="10" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
          <Rect x="34" y="18" width="12" height="10" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
          <Rect x="16" y="38" width="12" height="10" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
          <Rect x="34" y="38" width="12" height="10" rx="2" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
          <Rect x="18" y="30" width="26" height="6" rx="3" fill="#EF4444" />
        </Svg>
      );
    case 'c5:swallow':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="24" y="12" width="16" height="40" rx="8" fill="#FDE6D2" stroke="#64748B" strokeWidth="1.8" />
          <Circle cx="32" cy="24" r="4" fill="#0284C7" />
          <Path d="M32 32 V44 M27 39 L32 44 L37 39" fill="none" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c5:yawn':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="32" r="18" fill="#DDD6FE" />
          <Line x1="21" y1="26" x2="28" y2="26" stroke="#4C1D95" strokeWidth="2.6" strokeLinecap="round" />
          <Line x1="36" y1="26" x2="43" y2="26" stroke="#4C1D95" strokeWidth="2.6" strokeLinecap="round" />
          <Ellipse cx="32" cy="39" rx="6" ry="8" fill="#7C3AED" />
        </Svg>
      );
    case 'c5:sneeze':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M14 22 L28 32 L14 40 Z" fill="#FDBA74" />
          <Line x1="32" y1="30" x2="46" y2="22" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
          <Line x1="34" y1="33" x2="50" y2="33" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
          <Line x1="32" y1="36" x2="46" y2="44" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
          <Circle cx="51" cy="21" r="2" fill="#0EA5E9" />
          <Circle cx="51" cy="44" r="2" fill="#0EA5E9" />
        </Svg>
      );
    case 'c5:cough':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Circle cx="24" cy="24" r="9" fill="#CBD5E1" />
          <Path d="M15 48 C15 38 33 38 33 48" fill="#64748B" />
          <Path d="M36 28 Q42 32 36 36" fill="none" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
          <Path d="M43 24 Q51 32 43 40" fill="none" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:sweet':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FDF2F8" />
          <Path d="M12 24 L22 32 L12 40 Z" fill="#EC4899" />
          <Path d="M52 24 L42 32 L52 40 Z" fill="#EC4899" />
          <Circle cx="32" cy="32" r="11" fill="#F43F5E" />
          <Path d="M26 28 Q32 36 38 28" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c5:sour':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Circle cx="32" cy="32" r="16" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <Line x1="32" y1="16" x2="32" y2="48" stroke="#FEF9C3" strokeWidth="2" />
          <Line x1="16" y1="32" x2="48" y2="32" stroke="#FEF9C3" strokeWidth="2" />
          <Line x1="21" y1="21" x2="43" y2="43" stroke="#FEF9C3" strokeWidth="2" />
          <Line x1="43" y1="21" x2="21" y2="43" stroke="#FEF9C3" strokeWidth="2" />
        </Svg>
      );
    case 'c5:salty':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="22" y="18" width="20" height="24" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Path d="M22 18 C22 12 42 12 42 18 Z" fill="#64748B" />
          <Circle cx="26" cy="48" r="1.8" fill="#0369A1" />
          <Circle cx="32" cy="51" r="1.8" fill="#0369A1" />
          <Circle cx="38" cy="48" r="1.8" fill="#0369A1" />
        </Svg>
      );
    case 'c5:bitter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F5F5F4" />
          <Rect x="18" y="26" width="24" height="22" rx="4" fill="#44403C" />
          <Path d="M42 30 H48 C50 30 50 40 48 40 H42" fill="none" stroke="#44403C" strokeWidth="3" />
          <Path d="M24 22 L28 16 L24 12" fill="none" stroke="#78716C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M34 22 L38 16 L34 12" fill="none" stroke="#78716C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 06: HEALTH & CLINIC (50 bespoke vector graphics)
    // =========================================================================
    case 'c6:doctor':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="32" cy="20" r="9" fill="#FDE6D2" />
          <Path d="M16 50 C16 36 48 36 48 50 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
          <Path d="M25 38 C25 46 39 46 39 38" fill="none" stroke="#0369A1" strokeWidth="2.5" />
          <Circle cx="32" cy="45" r="2.5" fill="#0369A1" />
        </Svg>
      );
    case 'c6:nurse':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="22" y="10" width="20" height="8" rx="2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <Path d="M32 12 V16 M30 14 H34" fill="none" stroke="#E11D48" strokeWidth="2" />
          <Circle cx="32" cy="24" r="8" fill="#FDE6D2" />
          <Path d="M17 50 C17 37 47 37 47 50 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c6:dentist':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M22 18 C27 16 37 16 42 18 C45 24 43 34 39 44 L32 36 L25 44 C21 34 19 24 22 18 Z" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
          <Line x1="16" y1="50" x2="40" y2="26" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <Circle cx="42" cy="24" r="4" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.5" />
        </Svg>
      );
    case 'c6:patient':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Circle cx="32" cy="21" r="8.5" fill="#FDE6D2" />
          <Rect x="24" y="13" width="16" height="4" rx="2" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.5" />
          <Path d="M17 50 C17 37 47 37 47 50 Z" fill="#64748B" />
          <Rect x="27" y="42" width="10" height="4" rx="1.5" fill="#FFFFFF" />
        </Svg>
      );
    case 'c6:hospital':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="14" y="14" width="36" height="38" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <Path d="M32 20 V30 M27 25 H37" fill="none" stroke="#DC2626" strokeWidth="3.8" strokeLinecap="round" />
          <Rect x="20" y="36" width="8" height="6" rx="1" fill="#93C5FD" />
          <Rect x="36" y="36" width="8" height="6" rx="1" fill="#93C5FD" />
          <Rect x="28" y="42" width="8" height="10" fill="#0369A1" />
        </Svg>
      );
    case 'c6:clinic':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M12 28 L32 14 L52 28 V50 H12 Z" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <Path d="M32 25 V35 M27 30 H37" fill="none" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
          <Rect x="27" y="40" width="10" height="10" fill="#0F766E" />
        </Svg>
      );
    case 'c6:pharmacy':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="14" y="14" width="36" height="36" rx="8" fill="#16A34A" />
          <SvgText x="32" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
            Rx
          </SvgText>
        </Svg>
      );
    case 'c6:ambulance':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="24" y="15" width="8" height="4" rx="2" fill="#EF4444" />
          <Path d="M10 22 H40 L52 31 V44 H10 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <Path d="M23 27 V37 M18 32 H28" fill="none" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <Rect x="40" y="25" width="9" height="7" rx="1.5" fill="#93C5FD" />
          <Circle cx="20" cy="46" r="5" fill="#1E293B" />
          <Circle cx="44" cy="46" r="5" fill="#1E293B" />
        </Svg>
      );
    case 'c6:emergency':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M20 44 V30 A12 12 0 0 1 44 30 V44 Z" fill="#DC2626" />
          <Rect x="15" y="44" width="34" height="7" rx="3" fill="#1E293B" />
          <Line x1="32" y1="10" x2="32" y2="15" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <Line x1="16" y1="18" x2="20" y2="21" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <Line x1="48" y1="18" x2="44" y2="21" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c6:first_aid':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M24 19 V15 H40 V19" fill="none" stroke="#DC2626" strokeWidth="3" />
          <Rect x="12" y="19" width="40" height="30" rx="6" fill="#DC2626" />
          <Path d="M32 26 V42 M24 34 H40" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c6:bandage':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="10" y="23" width="44" height="18" rx="9" transform="rotate(-30 32 32)" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" />
          <Rect x="25" y="25" width="14" height="14" rx="2" transform="rotate(-30 32 32)" fill="#FEF9C3" />
          <Circle cx="30" cy="30" r="1.3" fill="#B45309" />
          <Circle cx="34" cy="34" r="1.3" fill="#B45309" />
        </Svg>
      );
    case 'c6:gauze':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="26" cy="30" r="13" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.2" />
          <Circle cx="26" cy="30" r="5" fill="#CBD5E1" />
          <Path d="M26 43 H50 V34 H36" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
        </Svg>
      );
    case 'c6:cast':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M18 14 L22 36 L44 36" fill="none" stroke="#FDE6D2" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M19 23 L22 37 L42 36" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M20 26 L38 36" fill="none" stroke="#93C5FD" strokeWidth="2" strokeDasharray="3 3" />
        </Svg>
      );
    case 'c6:crutch':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Line x1="22" y1="14" x2="42" y2="14" stroke="#0369A1" strokeWidth="5" strokeLinecap="round" />
          <Line x1="25" y1="14" x2="31" y2="50" stroke="#64748B" strokeWidth="3" />
          <Line x1="39" y1="14" x2="33" y2="50" stroke="#64748B" strokeWidth="3" />
          <Line x1="27" y1="28" x2="37" y2="28" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <Rect x="29" y="48" width="6" height="5" rx="1.5" fill="#0F172A" />
        </Svg>
      );
    case 'c6:wheelchair':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M20 16 H26 V34 H42 L48 44" fill="none" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="26" cy="39" r="11" fill="none" stroke="#1E293B" strokeWidth="3.5" />
          <Circle cx="26" cy="39" r="3" fill="#1E293B" />
          <Circle cx="46" cy="47" r="3.5" fill="#1E293B" />
        </Svg>
      );
    case 'c6:stretcher':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="10" y="28" width="44" height="7" rx="3" fill="#DC2626" />
          <Line x1="18" y1="35" x2="44" y2="47" stroke="#475569" strokeWidth="3" />
          <Line x1="44" y1="35" x2="18" y2="47" stroke="#475569" strokeWidth="3" />
          <Circle cx="18" cy="49" r="3.5" fill="#0F172A" />
          <Circle cx="46" cy="49" r="3.5" fill="#0F172A" />
        </Svg>
      );
    case 'c6:thermometer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="27" y="10" width="10" height="36" rx="5" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
          <Circle cx="32" cy="46" r="8" fill="#DC2626" />
          <Rect x="30" y="20" width="4" height="24" rx="2" fill="#DC2626" />
        </Svg>
      );
    case 'c6:stethoscope':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M18 14 V26 C18 35 34 35 34 26 V14" fill="none" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M26 33 V43 C26 49 44 49 44 42 V36" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <Circle cx="44" cy="34" r="5.5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c6:syringe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Line x1="42" y1="22" x2="52" y2="12" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          <Rect x="21" y="24" width="22" height="10" rx="2" transform="rotate(-45 32 29)" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Line x1="12" y1="52" x2="21" y2="43" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c6:vaccine':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="25" y="13" width="14" height="6" rx="2" fill="#0F766E" />
          <Rect x="22" y="20" width="20" height="30" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
          <Rect x="24" y="34" width="16" height="14" rx="2" fill="#99F6E4" />
          <Path d="M32 24 V32 M28 28 H36" fill="none" stroke="#16A34A" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c6:pill':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M18 46 A9 9 0 0 1 18 33 L32 19 L45 32 L31 46 A9 9 0 0 1 18 46 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <Path d="M32 19 L33 18 A9 9 0 0 1 46 31 L45 32 Z" fill="#DC2626" stroke="#0F172A" strokeWidth="2" />
        </Svg>
      );
    case 'c6:medicine':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="24" y="12" width="16" height="6" rx="2" fill="#1E293B" />
          <Rect x="20" y="19" width="24" height="32" rx="5" fill="#D97706" />
          <Rect x="23" y="27" width="18" height="15" rx="2" fill="#FFFFFF" />
          <Path d="M32 30 V39 M27.5 34.5 H36.5" fill="none" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c6:syrup':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="16" y="18" width="18" height="32" rx="4" fill="#7C3AED" />
          <Rect x="20" y="12" width="10" height="6" rx="2" fill="#4C1D95" />
          <Path d="M38 40 L52 40 L50 50 H40 Z" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="1.8" />
        </Svg>
      );
    case 'c6:drops':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="27" y="10" width="10" height="12" rx="4" fill="#0369A1" />
          <Path d="M29 22 H35 L33 34 H31 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.8" />
          <Path d="M32 38 C32 38 26 45 26 48 A6 6 0 0 0 38 48 C38 45 32 38 32 38 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c6:cream':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M16 14 H42 L38 42 H20 Z" fill="#0F766E" />
          <Rect x="25" y="42" width="8" height="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
          <Path d="M32 48 Q42 52 46 48" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </Svg>
      );
    case 'c6:mask':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="17" y="21" width="30" height="22" rx="6" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <Path d="M17 25 C10 25 10 39 17 39" fill="none" stroke="#0369A1" strokeWidth="2" />
          <Path d="M47 25 C54 25 54 39 47 39" fill="none" stroke="#0369A1" strokeWidth="2" />
          <Line x1="21" y1="29" x2="43" y2="29" stroke="#FFFFFF" strokeWidth="1.8" />
          <Line x1="21" y1="35" x2="43" y2="35" stroke="#FFFFFF" strokeWidth="1.8" />
        </Svg>
      );
    case 'c6:gloves':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="14" y="26" width="14" height="24" rx="5" fill="#0D9488" />
          <Rect x="15" y="14" width="3.5" height="14" rx="1.8" fill="#0D9488" />
          <Rect x="20" y="12" width="3.5" height="16" rx="1.8" fill="#0D9488" />
          <Rect x="25" y="15" width="3.5" height="13" rx="1.8" fill="#0D9488" />
          <Rect x="36" y="26" width="14" height="24" rx="5" fill="#14B8A6" />
          <Rect x="37" y="14" width="3.5" height="14" rx="1.8" fill="#14B8A6" />
          <Rect x="42" y="12" width="3.5" height="16" rx="1.8" fill="#14B8A6" />
          <Rect x="47" y="15" width="3.5" height="13" rx="1.8" fill="#14B8A6" />
        </Svg>
      );
    case 'c6:xray':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Rect x="14" y="12" width="36" height="40" rx="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.2" />
          <Line x1="32" y1="18" x2="32" y2="46" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
          <Path d="M22 24 Q32 27 42 24" fill="none" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M20 32 Q32 35 44 32" fill="none" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M22 40 Q32 43 42 40" fill="none" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c6:sling':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="30" cy="18" r="7" fill="#FDE6D2" />
          <Path d="M18 48 C18 33 42 33 42 48 Z" fill="#CBD5E1" />
          <Path d="M24 27 L42 37 L24 44 Z" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.5" />
        </Svg>
      );
    case 'c6:fever':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="28" cy="34" r="14" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2" />
          <Line x1="22" y1="31" x2="26" y2="33" stroke="#7F1D1D" strokeWidth="2.2" />
          <Line x1="34" y1="31" x2="30" y2="33" stroke="#7F1D1D" strokeWidth="2.2" />
          <Path d="M23 40 Q28 37 33 40" fill="none" stroke="#7F1D1D" strokeWidth="2.2" />
          <Rect x="45" y="16" width="6" height="24" rx="3" fill="#DC2626" />
        </Svg>
      );
    case 'c6:headache':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="36" r="14" fill="#FDE6D2" stroke="#D97706" strokeWidth="2" />
          <Path d="M16 14 L22 20 L18 22 L23 27" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M48 14 L42 20 L46 22 L41 27" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c6:toothache':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M22 20 C27 18 37 18 42 20 C45 26 43 36 39 46 L32 39 L25 46 C21 36 19 26 22 20 Z" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.5" />
          <Path d="M12 22 L17 26 L13 28 L18 32" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
          <Path d="M52 22 L47 26 L51 28 L46 32" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
        </Svg>
      );
    case 'c6:stomachache':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="20" y="16" width="24" height="34" rx="10" fill="#CBD5E1" />
          <Circle cx="32" cy="34" r="9" fill="#EF4444" opacity={0.9} />
          <Path d="M28 34 Q32 29 36 34 Q32 39 28 34" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c6:cold':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="16" y="32" width="32" height="16" rx="4" fill="#0284C7" />
          <Path d="M26 32 Q30 16 38 22 L35 32 Z" fill="#FFFFFF" />
          <Line x1="20" y1="16" x2="20" y2="24" stroke="#0284C7" strokeWidth="2" />
          <Line x1="16" y1="20" x2="24" y2="20" stroke="#0284C7" strokeWidth="2" />
        </Svg>
      );
    case 'c6:flu':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="32" r="11" fill="#7C3AED" />
          <Line x1="32" y1="14" x2="32" y2="50" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
          <Line x1="14" y1="32" x2="50" y2="32" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
          <Line x1="19" y1="19" x2="45" y2="45" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" />
          <Line x1="45" y1="19" x2="19" y2="45" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c6:allergy':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="24" cy="38" r="10" fill="#F43F5E" opacity={0.25} />
          <Circle cx="21" cy="35" r="2.2" fill="#E11D48" />
          <Circle cx="27" cy="38" r="2.2" fill="#E11D48" />
          <Circle cx="22" cy="42" r="2.2" fill="#E11D48" />
          <Circle cx="42" cy="20" r="3" fill="#F59E0B" />
          <Circle cx="48" cy="28" r="2.2" fill="#D97706" />
          <Circle cx="36" cy="25" r="2.2" fill="#F59E0B" />
        </Svg>
      );
    case 'c6:rash':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF1F2" />
          <Rect x="16" y="18" width="32" height="28" rx="8" fill="#FDE6D2" stroke="#CBD5E1" strokeWidth="1.5" />
          <Circle cx="25" cy="27" r="2.5" fill="#E11D48" />
          <Circle cx="34" cy="26" r="2" fill="#E11D48" />
          <Circle cx="39" cy="33" r="2.5" fill="#E11D48" />
          <Circle cx="29" cy="34" r="2.8" fill="#E11D48" />
          <Circle cx="24" cy="39" r="2" fill="#E11D48" />
          <Circle cx="36" cy="40" r="2.2" fill="#E11D48" />
        </Svg>
      );
    case 'c6:cut':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="14" y="20" width="36" height="24" rx="8" fill="#FDE6D2" />
          <Path d="M22 36 L42 28" fill="none" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="36" cy="36" r="2" fill="#DC2626" />
        </Svg>
      );
    case 'c6:bruise':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="16" y="18" width="32" height="28" rx="8" fill="#FDE6D2" />
          <Ellipse cx="32" cy="32" rx="10" ry="7" fill="#6D28D9" opacity={0.85} />
          <Ellipse cx="30" cy="31" rx="5" ry="3.5" fill="#4C1D95" />
        </Svg>
      );
    case 'c6:burn':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M32 12 C22 22 20 34 24 44 C26 48 38 48 40 44 C45 34 40 24 32 12 Z" fill="#EA580C" />
          <Path d="M32 25 C28 31 28 40 32 43 C36 40 36 31 32 25 Z" fill="#FACC15" />
        </Svg>
      );
    case 'c6:sprain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Path d="M24 14 V40 H44" fill="none" stroke="#94A3B8" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="24" cy="39" r="8" fill="#EF4444" opacity={0.75} />
          <Path d="M18 35 L30 43 M18 42 L30 34" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
        </Svg>
      );
    case 'c6:dizzy':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="36" r="13" fill="#CBD5E1" />
          <Ellipse cx="32" cy="18" rx="16" ry="5" stroke="#D97706" strokeWidth="2.5" fill="none" />
          <Circle cx="18" cy="17" r="2.5" fill="#F59E0B" />
          <Circle cx="46" cy="19" r="2.5" fill="#F59E0B" />
        </Svg>
      );
    case 'c6:pain':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="32" cy="32" r="16" stroke="#FCA5A5" strokeWidth="2.5" />
          <Circle cx="32" cy="32" r="10" stroke="#EF4444" strokeWidth="2.5" />
          <Path d="M32 22 L35 29 L42 32 L35 35 L32 42 L29 35 L22 32 L29 29 Z" fill="#DC2626" />
        </Svg>
      );
    case 'c6:wound':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Rect x="14" y="18" width="36" height="28" rx="6" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
          <Line x1="22" y1="32" x2="42" y2="32" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <Line x1="26" y1="27" x2="26" y2="37" stroke="#475569" strokeWidth="2" />
          <Line x1="32" y1="27" x2="32" y2="37" stroke="#475569" strokeWidth="2" />
          <Line x1="38" y1="27" x2="38" y2="37" stroke="#475569" strokeWidth="2" />
        </Svg>
      );
    case 'c6:heal':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="32" r="16" fill="#16A34A" />
          <Path d="M24 32 L30 38 L42 25" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c6:rest':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="14" y="24" width="36" height="20" rx="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Path d="M18 34 Q32 38 46 34" fill="none" stroke="#93C5FD" strokeWidth="2" />
        </Svg>
      );
    case 'c6:sleep':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Rect x="12" y="34" width="40" height="12" rx="3" fill="#38BDF8" />
          <Rect x="14" y="26" width="12" height="8" rx="3" fill="#FFFFFF" />
          <Line x1="12" y1="24" x2="12" y2="50" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="52" y1="30" x2="52" y2="50" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
          <SvgText x="40" y="22" fill="#FDE047" fontSize="11" fontWeight="800">
            Zzz
          </SvgText>
        </Svg>
      );
    case 'c6:exercise':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Line x1="18" y1="32" x2="46" y2="32" stroke="#0F172A" strokeWidth="4" />
          <Rect x="12" y="22" width="7" height="20" rx="2.5" fill="#16A34A" />
          <Rect x="45" y="22" width="7" height="20" rx="2.5" fill="#16A34A" />
        </Svg>
      );
    case 'c6:healthy':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M32 12 L48 18 V32 C48 43 38 49 32 52 C26 49 16 43 16 32 V18 Z" fill="#16A34A" />
          <Path d="M21 32 H27 L30 25 L34 38 L37 32 H43" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c6:checkup':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="17" y="13" width="30" height="38" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
          <Rect x="25" y="10" width="14" height="6" rx="2" fill="#0F766E" />
          <Path d="M32 21 V29 M28 25 H36" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M24 38 L29 43 L40 33" fill="none" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="32" cy="32" r="14" fill="#0F766E" />
        </Svg>
      );
  }
};
